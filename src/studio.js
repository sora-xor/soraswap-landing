/*
 * The 3D product scenes. One WebGL context renders them all, and each finished
 * frame is copied into the 2D canvas that sits in the layout.
 */

const RED = [0.93, 0.13, 0.2];
const EMBER = [1, 0.42, 0.31];
const PAPER = [1, 0.95, 0.92];
const NIGHT = [0.1, 0.03, 0.045];
const WINE = [0.36, 0.04, 0.09];

/* The bins chart is steered from main.js. `at` follows `goal`: 15.5 is the middle of bin 15. */
const pool = { bins: 31, goal: 15.5, at: 15.5, coins: [] };

/** A growing list of points that is refilled every frame. */
class Cloud {
  constructor(room) {
    this.data = new Float32Array(room * 4);
    this.size = 0;
  }

  clear() {
    this.size = 0;
    return this;
  }

  add(x, y, z, tone) {
    if (this.size * 4 >= this.data.length) return;
    this.data.set([x, y, z, tone], this.size * 4);
    this.size += 1;
  }
}

const studio = (() => {
  const canvas = document.createElement("canvas");
  const gl = canvas.getContext("webgl2", { alpha: true, antialias: true, powerPreference: "high-performance" });
  const FOV = 0.5;

  const meshVertex = `
    layout(location = 0) in vec3 spot;
    layout(location = 1) in vec3 facing;
    layout(location = 2) in vec2 at;
    layout(location = 3) in vec3 move;
    layout(location = 4) in vec3 stretch;
    layout(location = 5) in vec4 paint;
    uniform mat4 model, view, lens;
    uniform float post;
    out vec3 place, normal;
    out vec2 map;
    out vec4 tint;

    void main() {
      // Posts keep round ends at any height: at.y says which end a vertex belongs to.
      vec3 p = post > 0.5
        ? vec3(spot.x * stretch.x, at.y * stretch.y + spot.y * stretch.x, spot.z * stretch.z)
        : spot * stretch;
      vec4 world = model * vec4(p + move, 1.0);
      place = world.xyz;
      normal = mat3(model) * (post > 0.5 ? facing : facing / stretch);
      map = at;
      tint = paint;
      gl_Position = lens * view * world;
    }
  `;

  /* A dark studio: a paper-white softbox above, an ember strip on the right, a red one behind. */
  const meshFragment = `
    in vec3 place, normal;
    in vec2 map;
    in vec4 tint;
    uniform vec3 eye, ink;
    uniform float metal, rough, marked, ground;
    uniform sampler2D mark;
    out vec4 pixel;

    float panel(vec3 ray, vec3 aim, vec2 size, float soft) {
      vec3 side = normalize(cross(vec3(0.0, 1.0, 0.0), aim));
      float front = dot(ray, aim);
      vec2 q = abs(vec2(dot(ray, side), dot(ray, cross(aim, side))) / max(front, 0.001)) - size;
      return step(0.0, front) * smoothstep(soft, -soft, max(q.x, q.y));
    }

    vec3 room(vec3 ray) {
      float soft = 0.04 + rough * 0.9;
      vec3 light = mix(vec3(0.05, 0.008, 0.014), vec3(0.11, 0.035, 0.045), ray.y * 0.5 + 0.5);
      light += vec3(1.0, 0.93, 0.9) * 3.4 * panel(ray, normalize(vec3(-0.5, 0.8, 0.5)), vec2(0.5, 0.2), soft);
      light += vec3(1.0, 0.36, 0.24) * 2.6 * panel(ray, normalize(vec3(1.0, 0.12, 0.2)), vec2(0.12, 0.9), soft);
      light += vec3(0.95, 0.1, 0.18) * 2.0 * panel(ray, normalize(vec3(-1.0, -0.1, -0.35)), vec2(0.2, 0.8), soft);
      return light + vec3(0.5, 0.04, 0.08) * smoothstep(0.1, -1.0, ray.y);
    }

    void main() {
      if (place.y < ground) discard;
      vec3 n = normalize(normal);
      vec3 v = normalize(eye - place);
      vec3 base = pow(tint.rgb, vec3(2.2));

      if (marked > 0.5) {
        float raised = texture(mark, map).r;
        n = normalize(n - 0.8 * (normalize(dFdx(place)) * dFdx(raised) + normalize(dFdy(place)) * dFdy(raised)));
        base = mix(base, pow(ink, vec3(2.2)), raised);
      }

      float front = max(dot(n, v), 0.0);
      float key = max(dot(n, normalize(vec3(-0.5, 0.8, 0.5))), 0.0);
      float side = max(dot(n, normalize(vec3(1.0, 0.12, 0.2))), 0.0);
      float shine = mix(0.09, 0.7, metal);
      shine += (1.0 - shine) * pow(1.0 - front, 4.0) * (1.0 - rough * 0.6);

      // Light falls off quickly toward the floor, so round things read as round.
      vec3 color = base * (0.05 + 1.15 * key * key + 0.25 * key + vec3(0.7, 0.2, 0.12) * side * side);
      color *= (1.0 - metal * 0.8) * mix(0.6, 1.0, front);
      color += room(reflect(-v, n)) * shine * mix(vec3(1.0), base * 1.7 + 0.06, metal);
      color += base * tint.a;
      color /= 1.0 + color * 0.3;
      pixel = vec4(pow(color, vec3(1.0 / 2.2)), 1.0);
    }
  `;

  const dotVertex = `
    layout(location = 0) in vec4 spot;
    uniform mat4 model, view, lens;
    uniform float light;
    out vec3 color;
    out float soft;
    ${paletteSource}
    ${grainSource}

    void main() {
      vec4 seen = view * model * vec4(spot.xyz, 1.0);
      gl_Position = lens * seen;
      color = palette(spot.w) * expose(max(-seen.z, 0.05), 1.0, soft) * light;
    }
  `;

  if (!gl) return null;
  let meshes;
  let dots;
  try {
    meshes = createProgram(gl, meshVertex, meshFragment);
    dots = createProgram(gl, dotVertex, grainFragment);
  } catch (error) {
    console.warn("The product scenes could not start.", error);
    return null;
  }

  /* Geometry */

  function geometry(rings, columns, vertexAt) {
    const vertices = [];
    const indexes = [];
    let base = 0;
    for (const ring of rings) {
      ring.forEach((entry, row) => {
        for (let column = 0; column <= columns; column += 1) vertices.push(...vertexAt(entry, column / columns));
        if (!row) return;
        for (let column = 0; column < columns; column += 1) {
          const a = base + (row - 1) * (columns + 1) + column;
          const b = a + columns + 1;
          indexes.push(a, b, a + 1, a + 1, b, b + 1);
        }
      });
      base += ring.length * (columns + 1);
    }
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertices), gl.STATIC_DRAW);
    [3, 3, 2].forEach((size, place) => {
      gl.enableVertexAttribArray(place);
      gl.vertexAttribPointer(place, size, gl.FLOAT, false, 32, [0, 12, 24][place]);
    });
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(indexes), gl.STATIC_DRAW);
    gl.bindVertexArray(null);
    return { vao, length: indexes.length };
  }

  /** Spin a profile around y. Entries are radius, height and the normal's two parts. */
  const lathe = (profile, columns, mapAt) =>
    geometry(profile, columns, ([radius, y, nr, ny, extra], turn) => {
      const [c, s] = [Math.cos(turn * TAU), Math.sin(turn * TAU)];
      return [radius * c, y, radius * s, nr * c, ny, nr * s, ...mapAt(radius * c, y, radius * s, extra)];
    });

  const arc = (steps, from, to, make) =>
    Array.from({ length: steps + 1 }, (_, index) => {
      const angle = mix(from, to, index / steps) * TAU;
      return make(Math.sin(angle), Math.cos(angle));
    });

  const ball = lathe([arc(40, 0, 0.5, (s, c) => [s, c, s, c])], 56, (x, y) => [x * 0.5 + 0.5, 0.5 - y * 0.5]);

  const coin = (() => {
    const h = 0.13;
    const half = [
      [[0, h - 0.03, 0, 1], [0.78, h - 0.03, 0, 1]],
      [[0.78, h - 0.03, -0.7, 0.7], [0.82, h, -0.7, 0.7]],
      [[0.82, h, 0, 1], [0.95, h, 0, 1]],
      arc(6, 0, 0.25, (s, c) => [0.95 + 0.05 * s, h - 0.05 + 0.05 * c, s, c]),
    ];
    const below = half.map((ring) => ring.map(([r, y, nr, ny]) => [r, -y, nr, -ny]).reverse()).reverse();
    const side = [[1, h - 0.05, 1, 0], [1, 0.05 - h, 1, 0]];
    return lathe([...half, side, ...below], 64, (x, y, z) => [(y > 0 ? x : -x) * 0.5 + 0.5, z * 0.5 + 0.5]);
  })();

  const post = lathe(
    [
      [
        ...arc(8, 0, 0.25, (s, c) => [s, c, s, c, 1]),
        ...arc(8, 0.25, 0.5, (s, c) => [s, c, s, c, 0]),
      ],
    ],
    24,
    (x, y, z, end) => [0, end],
  );

  const hoop = lathe([arc(20, 0, 1, (s, c) => [1 + 0.07 * s, 0.07 * c, s, c])], 88, () => [0, 0]);

  /** A round tube along a curve in the xy plane. */
  function tube(curve, steps, radius) {
    const spine = Array.from({ length: steps + 1 }, (_, index) => {
      const x = mix(-3.3, 3.3, index / steps);
      const slope = (curve(x + 0.01) - curve(x - 0.01)) / 0.02;
      const size = Math.hypot(1, slope);
      return [x, curve(x), -slope / size, 1 / size];
    });
    return geometry([spine], 14, ([x, y, nx, ny], turn) => {
      const [c, s] = [Math.cos(turn * TAU), Math.sin(turn * TAU)];
      return [x + nx * c * radius, y + ny * c * radius, s * radius, nx * c, ny * c, s, 0, 0];
    });
  }

  /* Raised marks, drawn as white on black. */

  const marks = new Map();
  function addMark(name, draw) {
    const sheet = document.createElement("canvas");
    sheet.width = sheet.height = 512;
    const pen = sheet.getContext("2d");
    pen.fillRect(0, 0, 512, 512);
    pen.fillStyle = "#fff";
    draw(pen);
    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, sheet);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    marks.set(name, texture);
  }

  function addMarks() {
    const word = (name, size) =>
      addMark(name, (pen) => {
        pen.font = `700 ${size}px Sora, sans-serif`;
        pen.textAlign = "center";
        pen.textBaseline = "middle";
        pen.fillText(name, 256, 262);
      });
    word("USDT", 118);
    word("USDC", 118);
    word("KUSD", 118);
    word("n3x", 150);
    addMark("XOR", (pen) => {
      pen.translate(46, 46);
      pen.scale(2.1, 2.1);
      pen.arc(100, 100, 99, 0, TAU);
      pen.fill();
      pen.fillStyle = "#000";
      pen.fill(new Path2D("M52.4 188c14.2 7.7 30.4 12 47.6 12s33.5-4.4 47.6-12L100 117z"));
      pen.fill(
        new Path2D(
          "M38.9 99.9V83.4h52.9V66.5H38.9V50.1h122.3v16.4h-52.9v16.9h52.9v16.4h-52.9l53.1 79.1c23.5-18.3 38.7-46.9 38.7-79C200 44.8 155.2 0 100 0S0 44.8 0 100c0 32.1 15.1 60.7 38.7 79l53.1-79.1z",
        ),
      );
    });
  }

  /* Drawing */

  const copyBuffer = gl.createBuffer();
  const dotBuffer = gl.createBuffer();
  const dotVao = gl.createVertexArray();
  gl.bindVertexArray(dotVao);
  gl.bindBuffer(gl.ARRAY_BUFFER, dotBuffer);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0);
  gl.bindVertexArray(null);
  const cast = {};

  const pen = {
    tags: [],

    mesh(shape, { at, turn, size, copies, tint = RED, glow = 0, rough = 0.2, metal = 0, mark, ink = PAPER, ground = -99, share = 1 }) {
      meshes.use();
      gl.disable(gl.BLEND);
      gl.depthMask(true);
      meshes.set({
        ...cast,
        model: mat.place(at, turn, size),
        post: shape === post ? 1 : 0,
        rough,
        metal,
        ink,
        ground,
        marked: mark ? 1 : 0,
      });
      if (mark) gl.bindTexture(gl.TEXTURE_2D, marks.get(mark));
      gl.bindVertexArray(shape.vao);
      const length = Math.floor((shape.length * share) / 84) * 84 || shape.length;
      if (copies) {
        gl.bindBuffer(gl.ARRAY_BUFFER, copyBuffer);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(copies.flat()), gl.DYNAMIC_DRAW);
        [3, 3, 4].forEach((width, index) => {
          gl.enableVertexAttribArray(3 + index);
          gl.vertexAttribPointer(3 + index, width, gl.FLOAT, false, 40, [0, 12, 24][index]);
          gl.vertexAttribDivisor(3 + index, 1);
        });
        gl.drawElementsInstanced(gl.TRIANGLES, shape.length, gl.UNSIGNED_SHORT, 0, copies.length);
        for (const place of [3, 4, 5]) gl.disableVertexAttribArray(place);
      } else {
        gl.vertexAttrib3f(3, 0, 0, 0);
        gl.vertexAttrib3f(4, 1, 1, 1);
        gl.vertexAttrib4f(5, ...tint, glow);
        gl.drawElements(gl.TRIANGLES, share < 1 ? length : shape.length, gl.UNSIGNED_SHORT, 0);
      }
      gl.bindVertexArray(null);
    },

    dots(cloud, { at, turn, size, light = 1, grain = 0.052, aperture = 0.05 } = {}) {
      if (!cloud.size) return;
      dots.use();
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE);
      gl.depthMask(false);
      dots.set({ ...cast, model: mat.place(at, turn, size), light, grain, aperture });
      gl.bindVertexArray(dotVao);
      gl.bindBuffer(gl.ARRAY_BUFFER, dotBuffer);
      gl.bufferData(gl.ARRAY_BUFFER, cloud.data.subarray(0, cloud.size * 4), gl.DYNAMIC_DRAW);
      gl.drawArrays(gl.POINTS, 0, cloud.size);
      gl.bindVertexArray(null);
    },

    /** Pin one of the scene's text labels to a place in 3D. */
    tag(index, text, [x, y, z], on = true) {
      const label = pen.tags[index];
      if (!label) return;
      if (label.textContent !== text) label.textContent = text;
      label.classList.toggle("on", on);
      const m = mat.multiply(cast.lens, cast.view);
      const w = m[3] * x + m[7] * y + m[11] * z + m[15];
      const left = ((m[0] * x + m[4] * y + m[8] * z + m[12]) / w) * 50 + 50;
      const top = 50 - ((m[1] * x + m[5] * y + m[9] * z + m[13]) / w) * 50;
      label.style.left = `${left.toFixed(2)}%`;
      label.style.top = `${top.toFixed(2)}%`;
    },
  };

  /** Hook a scene up to a `.art` element with a canvas and optional labels. */
  function exhibit(element, scene) {
    const sheet = element.querySelector("canvas");
    const paper = sheet.getContext("2d");
    const tags = [...element.querySelectorAll(".tag")];
    const hand = { x: 0, y: 0, warm: 0, goal: [0, 0, 0] };
    const area = element.closest(".card") || element;
    area.addEventListener("pointermove", (event) => {
      if (event.pointerType === "touch") return;
      const box = element.getBoundingClientRect();
      hand.goal = [((event.clientX - box.left) / box.width) * 2 - 1, ((event.clientY - box.top) / box.height) * 2 - 1, 1];
    });
    area.addEventListener("pointerleave", () => (hand.goal = [0, 0, 0]));

    clock.add(
      element,
      (time, dt) => {
        const box = element.getBoundingClientRect();
        if (!fitCanvas(sheet, box.width, box.height, Math.min(window.devicePixelRatio || 1, clock.slow ? 1 : 2))) return;
        const still = clock.isStill();
        const goal = still ? [0, 0, 0] : hand.goal;
        hand.x = chase(hand.x, goal[0], 5, dt);
        hand.y = chase(hand.y, clamp(goal[1], -1, 1), 5, dt);
        hand.warm = chase(hand.warm, goal[2], 5, dt);
        // The view tips as the scene crosses the screen, which gives it depth while you scroll.
        const drift = still ? 0 : clamp((box.top + box.height / 2) / window.innerHeight - 0.5, -0.7, 0.7);

        const { width, height } = sheet;
        if (canvas.width < width) canvas.width = width;
        if (canvas.height < height) canvas.height = height;
        gl.viewport(0, 0, width, height);
        gl.enable(gl.SCISSOR_TEST);
        gl.scissor(0, 0, width, height);
        gl.enable(gl.DEPTH_TEST);
        gl.depthMask(true);
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

        const aim = scene.aim || [0, 0, 0];
        const [ex, ey, ez] = typeof scene.eye === "function" ? scene.eye(width / height) : scene.eye;
        const eye = [ex + hand.x * 1.1, ey - hand.y * 0.7 + drift * 2.6, ez];
        Object.assign(cast, {
          eye,
          view: mat.look(eye, aim),
          lens: mat.perspective(FOV, width / height, 0.5, 60),
          tall: height,
          focus: Math.hypot(eye[0] - aim[0], eye[1] - aim[1], eye[2] - aim[2]),
        });
        pen.tags = tags;
        scene.draw(pen, time, dt, hand);

        paper.clearRect(0, 0, width, height);
        paper.drawImage(canvas, 0, canvas.height - height, width, height, 0, 0, width, height);
      },
      { still: scene.still },
    );
  }

  /* Scenes */

  const random = seeded(7);
  const around = (size) => (random() - 0.5) * 2 * size;
  const bump = (from, to, value) => Math.sin(clamp((value - from) / (to - from)) * Math.PI);

  /** Loose points that fill the space around a subject. */
  function mist(amount, [w, h, d]) {
    const cloud = new Cloud(amount);
    for (let index = 0; index < amount; index += 1) cloud.add(around(w), around(h), around(d), random() ** 2);
    return cloud;
  }

  function globe(amount) {
    const cloud = new Cloud(amount);
    for (let index = 0; index < amount; index += 1) {
      const [x, y, z] = onSphere(index);
      const land = Math.sin(x * 4.1 + 1) * Math.sin(y * 3.3 + z * 2.2) + 0.35 * Math.sin(z * 8);
      cloud.add(x, y, z, land > 0.05 ? 0.5 + 0.4 * random() : 0.1);
    }
    return cloud;
  }

  const scenes = {
    /* Three coins circle the basket and stream into it. */
    basket: (() => {
      const names = ["USDT", "USDC", "KUSD"];
      const air = mist(170, [4.6, 2.6, 3]);
      const orbit = new Cloud(260);
      for (let index = 0; index < 260; index += 1) {
        const angle = (index / 260) * TAU;
        orbit.add(Math.cos(angle) * 2.85, 0.3, Math.sin(angle) * 1.8, 0.25);
      }
      const stream = new Cloud(420);
      const spread = Array.from({ length: 140 }, () => [around(0.2), around(0.2), around(0.2)]);
      return {
        still: 2.9,
        eye: [0, 1.9, 9.4],
        draw(pen, t) {
          let thump = 0;
          stream.clear();
          names.forEach((mark, index) => {
            const angle = t * 0.4 + (index * TAU) / 3 - 0.6;
            const at = [Math.cos(angle) * 2.85, 0.3 + Math.sin(t * 0.9 + index * 2) * 0.12, Math.sin(angle) * 1.8];
            const turn = [1.32 + Math.sin(t * 0.7 + index) * 0.16, Math.sin(t * 0.55 + index * 2) * 0.5, 0];
            pen.mesh(coin, { at, turn, size: 0.8, tint: NIGHT, mark, metal: 0.35, rough: 0.16 });
            thump += bump(0, 0.3, fract(t * 0.55 + index / 3));
            spread.forEach(([sx, sy, sz], n) => {
              const u = fract(n / 140 + t * 0.2);
              const loose = 1 - u * 0.8;
              stream.add(
                at[0] * (1 - u * 0.62) + sx * loose,
                mix(at[1], -0.1, u) + Math.sin(u * Math.PI) * 0.55 + sy * loose,
                at[2] * (1 - u * 0.62) + sz * loose,
                0.35 + u * 0.6,
              );
            });
          });
          pen.mesh(ball, {
            at: [0, -0.2, 0],
            turn: [-0.2, Math.sin(t * 0.5) * 0.2, 0],
            size: 1.42 + thump * 0.025,
            mark: "n3x",
            glow: 0.12 + thump * 0.12,
            rough: 0.12,
          });
          pen.dots(orbit, { light: 1 });
          pen.dots(stream, { light: 1.5, grain: 0.06 });
          pen.dots(air, { light: 0.6, turn: [0, t * 0.05, 0] });
        },
      };
    })(),

    /* An option's value as a surface: time to expiry runs into the page, price runs across it. */
    payoff: (() => {
      const sheet = new Cloud(110 * 40 + 400);
      const strike = 0.1;
      const loss = 0.62;
      const value = (x, w) => Math.log1p(Math.exp((x - strike) / w)) * w * 0.8 - loss;
      let price = 0.6;
      return {
        still: 2.2,
        eye: [2.4, 3.1, 8.4],
        aim: [0.1, 0.35, -0.2],
        draw(pen, t, dt, hand) {
          const auto = 0.35 + Math.sin(t * 0.55) * 1.9 + Math.sin(t * 1.31) * 0.35;
          price = chase(price, mix(auto, clamp(hand.x * 3, -2.7, 2.7), hand.warm), 6, dt);
          sheet.clear();
          for (let row = 0; row < 40; row += 1) {
            const depth = row / 39;
            const z = mix(1.5, -2.4, depth);
            const w = 0.05 + depth * 0.95;
            for (let column = 0; column < 110; column += 1) {
              const x = mix(-3.1, 3.1, column / 109);
              const y = value(x, w) + Math.sin(x * 2 + t * 1.3 + row * 0.4) * 0.025 * depth;
              const near = Math.exp(-((x - price) ** 2) * 9);
              sheet.add(x, y, z, clamp(0.24 + (y + loss) * 0.36 + near * 0.45));
            }
          }
          for (let index = 0; index < 90; index += 1) {
            const x = mix(-3, 3, index / 89);
            sheet.add(x, 0, 1.5, 0.05);
            const y = (x - strike) * 0.8;
            if (Math.abs(y) < 1.7) sheet.add(x, y, 2.2, 0.75);
          }
          const optionAt = [price, value(price, 0.05), 1.5];
          const perpAt = [clamp(price, strike - 2, strike + 2), (clamp(price, strike - 2, strike + 2) - strike) * 0.8, 2.2];
          for (let index = 1; index < 16; index += 1) sheet.add(price, (optionAt[1] * index) / 16, 1.5, 1);
          pen.mesh(ball, { at: [optionAt[0], optionAt[1] + 0.2, 1.5], size: 0.23, glow: 0.35, rough: 0.12 });
          pen.mesh(ball, { at: perpAt, size: 0.14, tint: PAPER, rough: 0.25 });
          pen.dots(sheet, { light: 1.5, grain: 0.055 });
          pen.tag(0, "Option", [optionAt[0], optionAt[1] + 0.72, 1.5]);
          pen.tag(1, "Perp", [perpAt[0], perpAt[1] - 0.42, 2.2], Math.abs(price - strike) > 0.7);
        },
      };
    })(),

    /* A sale fills a rising ball. One round reaches the goal, the next one misses and refunds. */
    launch: (() => {
      const sea = new Cloud(76 * 34);
      const trail = new Cloud(500);
      const air = mist(120, [4.6, 2.4, 3]);
      const round = 9;
      let level = 1;
      return {
        still: 5.4,
        eye: [0, 1.7, 9.4],
        aim: [0, 0.25, 0],
        draw(pen, t, dt) {
          const now = t % round;
          const wins = Math.floor(t / round) % 2 === 0;
          const buys = wins ? 6 : 3;
          const paid = clamp((now - 0.9) / 0.55, 0, buys);
          const over = now > (wins ? 4.3 : 4.6);
          const goal = now > 7.4 || (!wins && over) ? 0 : paid / 6;
          level = chase(level, goal, 3.4, dt);
          const won = wins && over && now < 7.6;
          const y = mix(-2.35, 0.72, level);

          trail.clear();
          for (let index = 0; index < buys; index += 1) {
            const back = !wins && over;
            const u = back ? 1 - clamp((now - 4.7 - index * 0.18) / 0.9) : clamp((now - 0.3 - index * 0.55) / 0.85);
            const side = index % 2 ? 1 : -1;
            const from = [side * (3.4 + (index % 3) * 0.25), 0.4 + (index % 3) * 0.7, 0.8 - index * 0.35];
            const spot = (v) => [from[0] * (1 - v), mix(from[1], y, v) + Math.sin(v * Math.PI) * 0.8, from[2] * (1 - v)];
            if (u <= 0 || u >= 1) continue;
            pen.mesh(coin, { at: spot(u), turn: [1.4, t * 5 + index, 0], size: 0.24 * bump(-0.3, 1.25, u), mark: "XOR", metal: 0.3 });
            for (let n = 1; n < 26; n += 1) {
              const [x, h, z] = spot(clamp(u - (back ? -1 : 1) * n * 0.012));
              trail.add(x, h, z, 1 - n / 30);
            }
          }

          pen.mesh(ball, { at: [0, y, 0], size: 0.98, glow: 0.2 + (won ? 0.5 : 0), rough: 0.14, ground: -1.25 });
          pen.mesh(hoop, {
            at: [0, 0.72, 0],
            turn: [Math.sin(t * 0.6) * 0.1, 0, Math.sin(t * 0.45) * 0.08],
            size: won ? 1.42 + bump(4.3, 5.1, now) * 0.16 : 1.42,
            tint: won ? EMBER : [0.4, 0.3, 0.3],
            glow: won ? 0.9 : 0,
            metal: 0.8,
            rough: 0.2,
          });

          sea.clear();
          for (let row = 0; row < 34; row += 1) {
            for (let column = 0; column < 76; column += 1) {
              const x = mix(-4.4, 4.4, column / 75);
              const z = mix(2.6, -4.2, row / 33);
              const far = Math.hypot(x, z);
              const wave = Math.sin(far * 4.2 - t * 2.6) * 0.08 * Math.exp(-far * 0.35) * (0.4 + level) + Math.sin(x * 1.3 + t) * 0.03;
              sea.add(x, -1.25 + wave, z, 0.16 + 0.66 * Math.exp(-far * 0.5) * level + wave * 2.2);
            }
          }
          pen.dots(sea, { light: 1.7, grain: 0.056 });
          pen.dots(trail, { light: 1 });
          pen.dots(air, { light: 0.5, turn: [0, t * 0.04, 0] });
          pen.tag(0, won ? "Goal met" : !wins && over ? "Goal missed, buyers refunded" : "Goal", [0, 2.02, 0], won || (!wins && over));
        },
      };
    })(),

    /* A quick dip under the barrier passes. A long one fills up and pays. */
    cover: (() => {
      const curve = (x) =>
        0.35 +
        0.95 * Math.cos((x + 3.4) * 2.6) * ramp(-0.3, -1, x) -
        1.65 * ramp(-0.9, 0.3, x) +
        0.13 * Math.sin(x * 5.2) * ramp(-0.4, 0.2, x) +
        1.9 * ramp(1.7, 3, x);
      const steps = 220;
      const line = tube(curve, steps, 0.055);
      const barrier = new Cloud(64 * 12);
      for (let row = 0; row < 12; row += 1) {
        for (let column = 0; column < 64; column += 1) barrier.add(mix(-3.4, 3.4, column / 63), 0, mix(1.3, -1.8, row / 11), 0.28);
      }
      const well = new Cloud(5200);
      const seeds = Array.from({ length: 5200 }, () => [random(), random(), around(0.42)]);
      const air = mist(110, [4.6, 2.4, 3]);
      return {
        still: 6.4,
        eye: [-1.2, 1.5, 9.2],
        aim: [0, -0.1, 0],
        draw(pen, t) {
          const now = t % 10;
          const head = mix(-3.3, 3.3, clamp((now - 0.2) / 6.6));
          const fade = 1 - ramp(9, 9.9, now);
          const pays = now > 4.8 && now < 9.6;
          well.clear();
          for (const [a, b, z] of seeds) {
            const x = mix(-3.3, 3.3, a);
            const y = curve(x);
            if (x > head || y > 0) continue;
            const long = x > -0.8;
            const age = long ? 1 : 1 - ramp(0.1, 1, head - x - 0.5);
            if (age < 0.02) continue;
            const rise = pays && long ? ramp(4.8, 5.6, now) * 0.16 * Math.sin(b * 9 + t * 5) : 0;
            well.add(x, y * b + rise, z, clamp((long ? 0.3 + b * 0.25 + (pays ? 0.35 : 0) : 0.2) * age));
          }
          pen.mesh(line, { tint: PAPER, rough: 0.2, glow: 0.15 * fade, share: clamp((head + 3.3) / 6.6, 0.01, 0.999) });
          pen.mesh(ball, { at: [head, curve(head), 0], size: 0.17, glow: 0.6 });
          pen.dots(barrier, { light: 1.3 });
          pen.dots(well, { light: fade * 1.4, grain: 0.046 });
          pen.dots(air, { light: 0.45, turn: [0, t * 0.04, 0] });
          pen.tag(0, "Barrier", [-2.75, 0.24, 1.3]);
          pen.tag(1, "Cover pays", [1.05, 0.42, 0], pays);
        },
      };
    })(),

    /* Stacks grow as rewards build up. They rise toward the pointer. */
    farm: (() => {
      const air = mist(150, [4.6, 2.6, 3.4]);
      return {
        still: 3.5,
        eye: [0, 4.2, 9.7],
        aim: [0, -0.45, 0],
        draw(pen, t, dt, hand) {
          const copies = [];
          for (let row = 0; row < 6; row += 1) {
            for (let column = 0; column < 8; column += 1) {
              const x = (column - 3.5) * 0.82 + (row % 2) * 0.41 - 0.2;
              const z = (row - 2.5) * 0.8;
              const wave = Math.sin(x * 0.75 + z * 0.9 - t * 1.1);
              const near = Math.exp(-((x - hand.x * 3.6) ** 2 + (z - hand.y * 2.2) ** 2) * 0.55) * hand.warm;
              const level = clamp(3.4 + wave * 2.5 + near * 4.5, 0.4, 10);
              for (let index = 0; index < level; index += 1) {
                const part = Math.min(1, level - index);
                const heat = clamp(index / 7);
                const paint = heat < 0.5 ? mixAll(WINE, RED, heat * 2) : mixAll(RED, EMBER, heat * 2 - 1);
                const size = 0.33 * (0.6 + 0.4 * part);
                copies.push([x, -1.1 + index * 0.115 + (1 - part) * 0.7, z, size, size * 1.15, size, ...paint, heat * 0.12 + near * 0.35]);
              }
            }
          }
          pen.mesh(coin, { copies, rough: 0.16, metal: 0.12, mark: "XOR" });
          pen.dots(air, { light: 0.65, at: [0, 0.6, 0], turn: [0, t * 0.05, 0] });
        },
      };
    })(),

    /* XOR crosses between two worlds of points. */
    bridge: (() => {
      const [near, far] = [globe(2600), globe(2600)];
      const paths = new Cloud(900);
      const air = mist(150, [4.6, 2.6, 3]);
      const homes = [[-2.35, -0.55, 0], [2.35, -0.55, 0]];
      const lane = (u, k) => [
        mix(homes[0][0], homes[1][0], u),
        -0.45 + Math.sin(u * Math.PI) * (1.55 - Math.abs(k) * 0.32),
        Math.sin(u * Math.PI) * k * 0.7,
      ];
      return {
        still: 2.4,
        eye: [0, 1.3, 9.4],
        aim: [0, 0.05, 0],
        draw(pen, t) {
          homes.forEach((at, index) => {
            const turn = [0.3, t * (index ? -0.3 : 0.3), 0.2];
            pen.mesh(ball, { at, size: 1.08, tint: [0.035, 0.01, 0.018], rough: 0.24 });
            pen.dots(index ? far : near, { at, turn, size: 1.13, light: 1.5, grain: 0.05 });
          });
          paths.clear();
          for (const k of [-1, 0, 1]) {
            for (let index = 0; index < 150; index += 1) {
              const u = fract(index / 150 + t * 0.03 * (k ? -1 : 1));
              const pulse = Math.exp(-((fract(u - t * 0.3 + k * 0.3) - 0.5) ** 2) * 90);
              paths.add(...lane(u, k), 0.2 + pulse * 0.8);
            }
          }
          pen.dots(paths, { light: 1.6, grain: 0.06 });
          for (const [offset, k, size] of [[0, 0, 0.4], [0.5, 1, 0.22]]) {
            const u = fract(t * 0.13 + offset);
            const way = k ? 1 - u : u;
            pen.mesh(coin, { at: lane(way, k), turn: [1.45, t * 2.2 + offset * 5, 0], size: size * bump(-0.12, 1.12, u), mark: "XOR", glow: 0.15 });
          }
          pen.dots(air, { light: 0.5, turn: [0, t * 0.04, 0] });
          pen.tag(0, "SORA Nexus", [-2.35, -1.95, 0]);
          pen.tag(1, "Another chain", [2.35, -1.95, 0]);
        },
      };
    })(),

    /* The liquidity chart. Each column is one price bin. */
    bins: (() => {
      const floor = new Cloud(1400);
      const lifts = Array.from({ length: pool.bins }, () => ({ at: 0, speed: 0 }));
      const height = (index) => {
        const away = (index - 15) / 9;
        return 3.1 * (0.2 + 0.68 * Math.exp(-away * away) + 0.06 * Math.sin(index * 2.4));
      };
      const reach = 3.35;
      return {
        still: 9,
        eye: (aspect) => [0, 1.5, reach / (Math.tan(FOV / 2) * aspect)],
        aim: [0, 0, 0],
        reach,
        draw(pen, t, dt) {
          const speed = clock.isStill() ? 50 : 9;
          pool.at = chase(pool.at, pool.goal, speed, dt);
          const copies = [];
          const crest = [];
          for (let index = 0; index < pool.bins; index += 1) {
            const lift = lifts[index];
            const hot = Math.exp(-(((index + 0.5 - pool.at) / 0.85) ** 2));
            const pull = (hot - lift.at) * 190 - lift.speed * 9;
            lift.speed = dt > 1 ? 0 : lift.speed + pull * dt;
            lift.at = dt > 1 ? hot : lift.at + lift.speed * dt;

            const grown = clamp((t * 1.3 - Math.abs(index - 15) * 0.05) / 0.9);
            const spring = 1 - (1 - grown) ** 3 * Math.cos(grown * 7);
            const x = (index - 15) * 0.2;
            const wide = 0.074 * (1 + lift.at * 0.42);
            const tall = Math.max(0.02, height(index) * spring * (1 + lift.at * 0.1));
            const z = lift.at * 0.5;
            const filled = clamp(pool.at - index);
            const split = tall * filled;
            const base = -1.75;
            if (filled > 0.02) copies.push([x, base, z, wide, Math.max(0.01, split - wide), wide, ...PAPER, lift.at * 0.25]);
            if (filled < 0.98) {
              const from = filled > 0.02 ? split + wide * 1.3 : 0;
              copies.push([x, base + from, z, wide, Math.max(0.01, tall - from - wide), wide, ...RED, 0.1 + lift.at * 0.9]);
            }
            crest.push(base + tall);
          }
          pen.mesh(post, { copies, rough: 0.18 });

          pool.coins = pool.coins.filter((drop) => (drop.age += Math.min(dt, 0.05)) < 0.62);
          for (const { age, mark } of pool.coins) {
            const u = age / 0.62;
            const x = (pool.at - 15.5) * 0.2;
            const top = crest[clamp(Math.floor(pool.at), 0, pool.bins - 1)];
            const pale = mark === "USDT";
            pen.mesh(coin, {
              at: [x, mix(top + 1.5, top - 0.1, u * u), 0.55],
              turn: [1.4, age * 9, 0],
              size: 0.25 * bump(-0.25, 1.1, u),
              mark,
              tint: pale ? PAPER : RED,
              ink: pale ? WINE : PAPER,
            });
          }

          floor.clear();
          for (let row = 0; row < 14; row += 1) {
            for (let column = 0; column < 100; column += 1) {
              const x = mix(-4.2, 4.2, column / 99);
              const z = mix(1.6, -2.2, row / 13);
              const hot = Math.exp(-(((x - (pool.at - 15.5) * 0.2) / 0.5) ** 2) - z * z * 0.6);
              floor.add(x, -1.86 + Math.sin(x * 2 + z * 2 + t * 1.2) * 0.02, z, 0.06 + hot * 0.7);
            }
          }
          pen.dots(floor, { light: 1.5 });
        },
      };
    })(),

    /* The spinning token on the phone screen. */
    orb: (() => {
      const shell = globe(1500);
      return {
        still: 0.35,
        eye: [0, 0.4, 7.4],
        draw(pen, t) {
          pen.mesh(coin, { at: [0.55, 0.05, 0], turn: [1.4, t * 0.9 - 0.4, 0.12], size: 0.92, mark: "XOR", metal: 0.15, glow: 0.12 });
          pen.dots(shell, { at: [0.55, 0.05, 0], turn: [0.4, t * 0.25, 0.3], size: 1.75, light: 0.85 });
        },
      };
    })(),
  };

  async function start(elements) {
    const pause = new Promise((resolve) => setTimeout(resolve, 1500));
    await Promise.race([document.fonts.load("700 96px Sora", "USDTn3x"), pause]).catch(() => {});
    addMarks();
    gl.clearColor(0, 0, 0, 0);
    for (const element of elements) exhibit(element, scenes[element.dataset.scene]);
  }

  return { start, scenes };
})();
