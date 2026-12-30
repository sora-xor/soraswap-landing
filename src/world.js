/*
 * The point cloud behind the page. One set of points takes a new shape for each
 * section, and the camera travels between them as you scroll.
 */

const world = (() => {
  /* A point is x, y, z and a code: the whole part is how it moves, the rest is its tone. */
  const SOLID = 0;
  const SEA = 1;
  const DUST = 2;
  const SUN = 3;
  const RING = 4;
  const point = (x, y, z, kind, tone) => [x, y, z, kind + clamp(tone) * 0.98];

  const small = window.matchMedia("(max-width: 700px)").matches;
  const count = small ? 26000 : 62000;
  const random = seeded(20261230);
  const around = (size) => (random() - 0.5) * 2 * size;

  function build(place) {
    const points = new Float32Array(count * 4);
    for (let index = 0; index < count; index += 1) points.set(place(index, random()), index * 4);
    return points;
  }

  /* Shapes */

  const dust = (width, height, near, far) =>
    point(around(width), around(height), mix(near, far, random()), DUST, 0.1 + random() ** 3 * 0.9);

  const scatter = () => build(() => dust(11, 9, 6, -16));

  const sunAndRing = () =>
    build((index, part) => {
      if (part < 0.6) {
        const [x, y, z] = onSphere(index);
        const radius = random() < 0.9 ? 2 : 2 + random() ** 2 * 0.5;
        return point(x * radius, y * radius, z * radius, SUN, 0.34 + random() * 0.16);
      }
      if (part < 0.88) {
        const radius = 2.75 + random() ** 1.7 * 1.6;
        const angle = random() * TAU;
        const lane = Math.sin(radius * 21) * 0.5 + 0.5;
        return point(Math.cos(angle) * radius, around(0.035), Math.sin(angle) * radius, RING, 0.2 + lane * 0.5 * random() + random() ** 9);
      }
      return dust(9, 6, 5, -9);
    });

  /** Liquidity piled up around the active price. */
  const liquidity = () =>
    build((index, part) => {
      if (part > 0.93) return dust(10, 6, 5, -9);
      const x = around(9);
      const z = mix(4, -9, random());
      const row = Math.round(x * 5) / 5;
      const pile = 2.3 * Math.exp(-((row / 2.6) ** 2)) * Math.exp(-(((z + 2.5) / 3.2) ** 2));
      return point(row + around(0.018), -2.3 + pile, z, SEA, 0.12 + pile * 0.26 + random() * 0.12);
    });

  const key = () =>
    build((index, part) => {
      if (part > 0.8) return dust(9, 6, 5, -9);
      const tone = () => 0.3 + random() * 0.5;
      const slant = ([x, y, ...rest]) => [x * 0.41 + y * 0.91, y * 0.41 - x * 0.91, ...rest];
      if (part < 0.36) {
        const [turn, tube] = [random() * TAU, random() * TAU];
        const reach = 0.92 + Math.cos(tube) * 0.24;
        return slant(point(Math.cos(turn) * reach, 1.5 + Math.sin(turn) * reach, Math.sin(tube) * 0.24, SOLID, tone()));
      }
      if (part < 0.6) {
        const angle = random() * TAU;
        return slant(point(Math.cos(angle) * 0.2, mix(0.55, -2.4, random()), Math.sin(angle) * 0.2, SOLID, tone()));
      }
      const [top, long] = part < 0.7 ? [-1.35, 0.78] : [-2.02, 0.98];
      return slant(onBox([0.14 + long / 2, top, 0], [long / 2, 0.17, 0.13], tone()));
    });

  /** A point on the surface of a box. A third of them sit on its edges, which keeps it crisp. */
  function onBox([cx, cy, cz], [w, h, d], tone, bend = () => 0) {
    const size = [w, h, d];
    const at = [around(1), around(1), around(1)];
    const face = random() * (w * h + h * d + w * d);
    const axis = face < w * h ? 2 : face < w * h + h * d ? 0 : 1;
    at[axis] = Math.sign(at[axis]);
    const lit = axis === 1 ? 0.12 : axis === 0 ? -0.1 : 0;
    if (random() < 0.34) {
      const other = (axis + 1 + Math.floor(random() * 2)) % 3;
      at[other] = Math.sign(at[other]);
      return point(cx + at[0] * w, cy + at[1] * h + bend(cx + at[0] * w), cz + at[2] * size[2], SOLID, tone + 0.3);
    }
    return point(cx + at[0] * w, cy + at[1] * h + bend(cx + at[0] * w), cz + at[2] * size[2], SOLID, tone + lit);
  }

  function onGate() {
    const part = random();
    const tone = 0.26 + random() * 0.2;
    const lift = (x) => 0.26 * (Math.abs(x) / 2.75) ** 2.4;
    if (part < 0.42) {
      const side = random() < 0.5 ? -1 : 1;
      const angle = random() * TAU;
      const y = random() * 3.7;
      const foot = y < 0.42;
      const radius = foot ? 0.31 : mix(0.235, 0.19, y / 3.7);
      const x = side * mix(1.72, 1.56, y / 3.7) + Math.cos(angle) * radius;
      return point(x, y, Math.sin(angle) * radius, SOLID, foot ? 0.06 : tone + Math.cos(angle - 2.2) * 0.16);
    }
    if (part < 0.58) return onBox([0, 2.92, 0], [2.18, 0.13, 0.1], tone);
    if (part < 0.63) return onBox([0, 3.36, 0], [0.15, 0.32, 0.09], tone);
    if (part < 0.78) return onBox([0, 3.82, 0], [2.5, 0.13, 0.2], tone, lift);
    return onBox([0, 4.1, 0], [2.78, 0.13, 0.29], tone + 0.16, lift);
  }

  const gate = () =>
    build((index, part) => {
      if (part < 0.34) return onGate();
      if (part < 0.42) {
        const [x, y, z, code] = onGate();
        return point(x + around(0.09), -y * 0.92, z + 0.2 + around(0.12), SEA, fract(code) * 0.62);
      }
      if (part < 0.72) {
        const z = mix(9, -15, random() ** 0.8);
        const x = random() < 0.35 ? around(2.6) : around(13);
        const glitter = Math.exp(-((x / (1.1 + Math.max(0, z + 14) * 0.05)) ** 2));
        return point(x, 0, z, SEA, 0.12 + random() * 0.2 + glitter * 0.68 * random());
      }
      if (part < 0.93) {
        const [x, y, z] = onSphere(index);
        return point(x * 3.6, 2.7 + y * 3.6, -16 + z * 3.6, SUN, 0.5 + y * 0.22 + random() * 0.14);
      }
      return point(around(12), random() * 8, mix(9, -14, random()), DUST, random() ** 2);
    });

  const vertex = `
    layout(location = 0) in vec4 from;
    layout(location = 1) in vec4 to;
    layout(location = 2) in float seed;
    uniform mat4 view, lens;
    uniform vec3 eye, fromHeart, toHeart;
    uniform float time, blend, light, spin, warm, ratio, rush, flash, hush, low;
    uniform vec2 pointer;
    out vec3 color;
    out float soft;
    ${paletteSource}
    ${grainSource}

    vec3 turn(vec3 p, float angle) {
      float c = cos(angle), s = sin(angle);
      return vec3(c * p.x + s * p.z, p.y, c * p.z - s * p.x);
    }

    vec3 act(vec4 code, vec3 heart, out float tone, out float lit, out float bulk) {
      float kind = floor(code.w);
      vec3 p = code.xyz;
      tone = fract(code.w);
      lit = 1.0;
      bulk = 1.0;

      if (kind < 0.5) {
        p = turn(p, spin);
      } else if (kind < 1.5) {
        float swell = sin(p.x * 1.1 + time * 0.8) * sin(p.z * 0.9 - time * 0.6);
        float chop = sin(p.x * 3.7 - time * 1.4 + p.z * 1.9) * 0.5 + sin(p.z * 5.3 + time * 1.7 + p.x) * 0.5;
        p.y += swell * 0.09 + chop * 0.035;
        lit = 0.6 + 0.35 * swell + 0.45 * chop;
        bulk = 1.25;
        tone = clamp(tone + chop * 0.08, 0.0, 1.0);
      } else if (kind < 2.5) {
        p += 0.4 * sin(time * vec3(0.23, 0.19, 0.15) + seed * vec3(41.0, 73.0, 97.0));
        lit = 0.4 + 0.5 * sin(time * (0.4 + seed) + seed * 60.0);
      } else if (kind < 3.5) {
        vec3 arm = p - heart;
        float radius = length(arm);
        vec3 n = turn(arm / radius, time * 0.09);
        float boil = sin(n.x * 3.1 + time * 0.45 + 2.0 * sin(n.y * 2.7 - time * 0.3)) * sin(n.z * 3.7 - time * 0.35 + n.y * 2.0);
        float fine = sin(n.x * 9.0 + time * 0.7 + boil * 3.0) * sin(n.y * 11.0 - time * 0.6) * sin(n.z * 10.0 + boil * 2.0);
        // A finished swap sends one wave over the sphere, from the front to the back.
        float facing = dot(n, normalize(eye - heart));
        float wave = exp(-pow((facing - 1.0 + flash * 1.1) * 4.5, 2.0)) * exp(-flash * 0.9);
        p = heart + n * radius * (1.0 + boil * 0.05 + fine * 0.035 + wave * 0.13);
        tone = clamp(tone + boil * 0.24 + fine * 0.3 + wave * 0.5, 0.0, 1.0);
        float day = max(dot(n, normalize(vec3(-0.55, 0.6, 0.6))), 0.0);
        lit = smoothstep(-0.1, 0.45, facing) * (0.16 + 0.95 * day) + 0.8 * pow(1.0 - abs(facing), 3.0) + wave;
        if (heart.z < -1.0) {
          // The far sun gives light, so its whole face shines.
          lit = smoothstep(-0.05, 0.3, facing) * 0.8 + 0.7 * pow(1.0 - abs(facing), 3.0);
          bulk = 2.7;
        }
      } else {
        float radius = length(p.xz);
        p = turn(p, time * 0.9 / pow(radius, 1.5));
        float c = cos(0.42), s = sin(0.42);
        p.yz = vec2(c * p.y - s * p.z, s * p.y + c * p.z);
        c = cos(-0.3); s = sin(-0.3);
        p.xy = vec2(c * p.x - s * p.y, s * p.x + c * p.y);
        p += heart;
        lit = 0.75;
      }
      return p;
    }

    void main() {
      float toneA, toneB, litA, litB, bulkA, bulkB;
      vec3 a = act(from, fromHeart, toneA, litA, bulkA);
      vec3 b = act(to, toHeart, toneB, litB, bulkB);
      float k = smoothstep(0.0, 1.0, clamp(blend * 1.7 - seed * 0.7, 0.0, 1.0));
      vec3 p = mix(a, b, k);
      float flight = 4.0 * k * (1.0 - k);
      p += flight * 0.9 * sin(p.yzx * vec3(1.1, 0.9, 1.2) + seed * vec3(9.0, 7.0, 8.0) + time * 0.5);

      vec4 seen = view * vec4(p, 1.0);
      gl_Position = lens * seen;
      float far = max(-seen.z, 0.05);
      float bright = expose(far, mix(bulkA, bulkB, k), soft);

      // The cloud opens around the pointer. Near points move further, as they would in front of a lens.
      vec2 away = gl_Position.xy / gl_Position.w - pointer;
      away.x *= ratio;
      float push = warm * exp(-dot(away, away) * 22.0);
      vec2 shove = normalize(away + 0.0001) * push * 0.075 * clamp(focus / far, 0.4, 2.0);
      gl_Position.xy += shove * vec2(1.0 / ratio, 1.0) * gl_Position.w;

      float tone = clamp(mix(toneA, toneB, k) + push * 0.35 + rush * 0.15, 0.0, 1.0);
      // Hold the light back behind the copy: on the left when wide, at the bottom on a phone.
      float side = smoothstep(-0.25, 0.3, gl_Position.x / gl_Position.w);
      float above = smoothstep(-0.3, 0.12, gl_Position.y / gl_Position.w);
      color = palette(tone) * mix(1.0, side, hush) * mix(1.0, above, low) * max(mix(litA, litB, k), 0.0) * bright * light * (1.0 + flight * 0.35);
    }
  `;

  /*
   * Where the camera stands for each shape. `page` gives the measurements that
   * main.js reads from the layout, so a shape can line up with a column.
   */
  const still = [0, 0, 0];
  const views = [
    { make: scatter, eye: () => [0, 0, 9], light: 0.7 },
    {
      make: sunAndRing,
      // The sphere keeps the size of the stage and scrolls a little slower than the page.
      eye: (page) => [0, 0.25, page.height / (Math.tan(0.4) * page.stage.radius)],
      shift: (page) => [page.stage.x, page.stage.y],
      light: 0.95,
      hush: 0.8,
      aperture: 0.05,
    },
    { make: liquidity, eye: (page) => [0, 0.7 - page.ride * 0.9, 8.4 - page.ride * 1.6], aim: () => [0, -0.7, -2], light: 0.75, hush: 0.6 },
    { make: scatter, eye: (page) => [0, 3.4 - page.travel * 6.8, 9 - page.travel * 5], aim: (page) => [0, 3.2 - page.travel * 6.6, 0], light: 0.8 },
    {
      make: key,
      eye: (page) => [0, 0, page.wide ? 11.5 : 15],
      shift: (page) => (page.wide ? [0.46, 0.52 - (page.signing - 0.5) * 0.9] : [0.3, 0.66]),
      light: small ? 0.26 : 0.85,
      aperture: 0.05,
    },
    {
      make: gate,
      heart: [0, 2.7, -16],
      eye: (page) => [mix(-1.1, 0, page.through), mix(1.35, 2.3, page.through), mix(page.wide ? 10.5 : 14, page.wide ? -4.5 : -1.5, page.through)],
      aim: (page) => [0, mix(1.9, 2.6, page.through), -16],
      shift: (page) => (page.wide ? [mix(0.44, 0.26, page.through), -0.08] : [0, mix(0.3, 0.36, page.through)]),
      light: 1,
      hush: 0.6,
      aperture: 0.03,
      sharp: (page) => mix(10.5, 9, page.through),
    },
  ];

  function start(canvas, page) {
    const gl = canvas.getContext("webgl2", { alpha: true, antialias: false, depth: false, powerPreference: "high-performance" });
    if (!gl) return false;
    let program;
    try {
      program = createProgram(gl, vertex, grainFragment);
    } catch (error) {
      console.warn("The backdrop could not start.", error);
      return false;
    }

    const load = (data) => {
      const buffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
      return buffer;
    };
    const shapes = new Map();
    const shape = ({ make }) => {
      if (!shapes.has(make)) shapes.set(make, load(make()));
      return shapes.get(make);
    };
    const attach = (place, buffer, size) => {
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.enableVertexAttribArray(place);
      gl.vertexAttribPointer(place, size, gl.FLOAT, false, 0, 0);
    };
    attach(2, load(Float32Array.from({ length: count }, random)), 1);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE);
    program.use();

    let [leanX, leanY, warm, through] = [0, 0, 0, 0];
    let bound = -1;

    clock.add(
      document.body,
      (time, dt) => {
        const density = Math.min(window.devicePixelRatio || 1, clock.slow ? 1 : 2);
        if (!fitCanvas(canvas, window.innerWidth, window.innerHeight, density)) return;
        gl.viewport(0, 0, canvas.width, canvas.height);

        leanX = chase(leanX, page.pointer.x, 3, dt);
        leanY = chase(leanY, page.pointer.y, 3, dt);
        warm = chase(warm, page.pointer.warm, 4, dt);
        const pace = page.through - through;
        through = chase(through, page.through, 7, dt);
        const now = { ...page, through };

        const place = clamp(page.place, 0, views.length - 1);
        const index = Math.min(Math.floor(place), views.length - 2);
        const blend = place - index;
        const [a, b] = [views[index], views[index + 1]];
        if (bound !== index) {
          bound = index;
          attach(0, shape(a), 4);
          attach(1, shape(b), 4);
        }

        const read = (view, name, fallback) => (view[name] ? view[name](now) : fallback);
        const glide = ramp(0, 1, blend);
        const eye = mixAll(a.eye(now), b.eye(now), glide);
        const aim = mixAll(read(a, "aim", still), read(b, "aim", still), glide);
        const shift = mixAll(read(a, "shift", [0, 0]), read(b, "shift", [0, 0]), glide);
        const reach = Math.hypot(eye[0] - aim[0], eye[1] - aim[1], eye[2] - aim[2]);
        const sharp = mix(read(a, "sharp", reach), read(b, "sharp", reach), glide);
        eye[0] += leanX * 0.55;
        eye[1] -= leanY * 0.35;

        const view = mat.look(eye, aim);
        const lens = mat.perspective(0.8, canvas.width / canvas.height, 0.05, 80, shift);
        // The aurora glows where the far sun stands.
        const [hx, hy, hz] = views.at(-1).heart;
        const m = mat.multiply(lens, view);
        const w = m[3] * hx + m[7] * hy + m[11] * hz + m[15];
        page.sun = [
          (m[0] * hx + m[4] * hy + m[8] * hz + m[12]) / w,
          (m[1] * hx + m[5] * hy + m[9] * hz + m[13]) / w,
          3.6 / 0.4228 / w,
          index === views.length - 2 ? glide * mix(1, 0.6, page.ending) : 0,
        ];

        gl.clear(gl.COLOR_BUFFER_BIT);
        program.set({
          view,
          lens,
          eye,
          fromHeart: a.heart || still,
          toHeart: b.heart || still,
          time,
          blend,
          light: mix(a.light, b.light, glide) * mix(1, 0.62, page.ending) * (small ? 1.25 : 1),
          spin: Math.sin(time * 0.35) * 0.75 * (bound === views.length - 2 ? 1 - blend : 1),
          pointer: [page.pointer.x, -page.pointer.y],
          warm,
          ratio: canvas.width / canvas.height,
          rush: clamp(Math.abs(pace) * 6),
          flash: page.flash,
          hush: page.wide ? mix(a.hush || 0, b.hush || 0, glide) : 0,
          low: page.wide || index < views.length - 2 ? 0 : glide * 0.85,
          tall: canvas.height,
          grain: small ? 0.021 : 0.0165,
          focus: sharp,
          aperture: mix(a.aperture || 0.09, b.aperture || 0.09, glide),
        });
        gl.drawArrays(gl.POINTS, 0, clock.slow ? count >> 1 : count);
      },
      { still: 12 },
    );

    canvas.addEventListener("webglcontextlost", () => canvas.remove());
    return true;
  }

  return { start };
})();
