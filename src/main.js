const root = document.documentElement;
const calm = window.matchMedia("(prefers-reduced-motion: reduce)");

/* Aurora: slow red light behind the whole page. */

const auroraFragment = `
  precision highp float;
  uniform vec2 size;
  uniform float time;
  uniform float scroll;

  vec2 slope(vec2 p) {
    p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
    return 2.0 * fract(sin(p) * 43758.5453) - 1.0;
  }

  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p), u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
    return mix(
      mix(dot(slope(i), f), dot(slope(i + vec2(1, 0)), f - vec2(1, 0)), u.x),
      mix(dot(slope(i + vec2(0, 1)), f - vec2(0, 1)), dot(slope(i + 1.0), f - 1.0), u.x),
      u.y
    );
  }

  void main() {
    vec2 p = gl_FragCoord.xy / size.y;
    p.y -= scroll;
    float bend = noise(p * 0.9 + vec2(time * 0.03, 4.0));
    float veil = noise(p * vec2(0.8, 1.25) + bend * 1.3 + vec2(-time * 0.022, time * 0.014));
    float core = noise(p * 1.5 - bend + vec2(9.0, time * 0.02));
    float light = smoothstep(-0.14, 0.5, veil);
    vec3 color = vec3(0.02, 0.004, 0.008);
    color += vec3(0.6, 0.035, 0.08) * light;
    color += vec3(0.5, 0.13, 0.08) * light * smoothstep(0.05, 0.6, core);
    color.r /= 1.0 + 0.55 * color.r; // Keeps body text readable over the brightest folds.
    float grain = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
    gl_FragColor = vec4(color + grain / 160.0, 1.0);
  }
`;

function startAurora(canvas) {
  const gl = canvas.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power" });
  if (!gl) return;

  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, "attribute vec2 at; void main() { gl_Position = vec4(at, 0, 1); }"],
    [gl.FRAGMENT_SHADER, auroraFragment],
  ]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.bindAttribLocation(program, 0, "at");
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  const size = gl.getUniformLocation(program, "size");
  const time = gl.getUniformLocation(program, "time");
  const scroll = gl.getUniformLocation(program, "scroll");
  let frame = 0;
  let last = 0;

  function draw(now) {
    gl.uniform1f(time, calm.matches ? 40 : 40 + now / 1000);
    gl.uniform1f(scroll, window.scrollY / window.innerHeight / 3);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  // The light is soft, so half resolution at 30 frames a second is plenty.
  function loop(now) {
    frame = requestAnimationFrame(loop);
    if (now - last < 32) return;
    last = now;
    draw(now);
  }

  function resize() {
    canvas.width = Math.ceil(window.innerWidth / 2);
    canvas.height = Math.ceil(window.innerHeight / 2);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(size, canvas.width, canvas.height);
    draw(performance.now());
  }

  function sync() {
    cancelAnimationFrame(frame);
    if (!document.hidden && !calm.matches) frame = requestAnimationFrame(loop);
  }

  window.addEventListener("resize", resize);
  window.addEventListener("scroll", () => calm.matches && draw(0), { passive: true });
  document.addEventListener("visibilitychange", sync);
  calm.addEventListener("change", sync);
  resize();
  sync();
}

startAurora(document.querySelector(".aurora"));

/* The phone and sun lean toward the pointer. */

const hero = document.querySelector(".hero");
const stage = document.querySelector(".stage");

hero.addEventListener("pointermove", (event) => {
  if (event.pointerType === "touch" || calm.matches) return;
  const box = hero.getBoundingClientRect();
  stage.style.setProperty("--px", (((event.clientX - box.left) / box.width) * 2 - 1).toFixed(3));
  stage.style.setProperty("--py", (((event.clientY - box.top) / box.height) * 2 - 1).toFixed(3));
});

/* Price bins */

const chart = document.querySelector(".bins__chart");
const range = document.querySelector("#bins-range");
const price = document.querySelector("#bins-price");
const start = Number(range.defaultValue);
const binStep = 0.005;

const bins = Array.from({ length: Number(range.max) + 1 }, (_, index) => {
  const bin = document.createElement("i");
  const distance = (index - start) / 9;
  bin.style.setProperty("--size", `${22 + 66 * Math.exp(-distance * distance) + 6 * Math.sin(index * 2.4)}%`);
  chart.append(bin);
  return bin;
});

function showPrice() {
  const active = Number(range.value);
  const change = ((1 + binStep) ** (active - start) - 1) * 100;
  const label = active === start ? "Starting price" : `Price ${change > 0 ? "+" : "−"}${Math.abs(change).toFixed(1)}%`;
  bins.forEach((bin, index) => {
    bin.className = index === active ? "active" : index < active ? "below" : "";
  });
  price.textContent = label;
  range.setAttribute("aria-valuetext", label);
  range.style.setProperty("--at", `${(active / Number(range.max)) * 100}%`);
}

range.addEventListener("input", showPrice);
showPrice();

/* Farm art: a seigaiha wave pattern, back row first. */

const farm = document.querySelector("#farm-art");
const rings = [
  [60, "#5d0a16"],
  [45, "#a81022"],
  [30, "#ee2233"],
  [15, "#ff8a6e"],
];

for (let row = 0; row < 7; row += 1) {
  for (let column = -1; column < 5; column += 1) {
    const wave = document.createElementNS("http://www.w3.org/2000/svg", "g");
    wave.style.setProperty("--delay", `${-(row * 0.7 + column * 0.45)}s`);
    for (const [radius, fill] of rings) {
      const ring = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      ring.setAttribute("cx", column * 120 + (row % 2) * 60);
      ring.setAttribute("cy", 84 + row * 40);
      ring.setAttribute("r", radius);
      ring.setAttribute("fill", fill);
      wave.append(ring);
    }
    farm.append(wave);
  }
}

/* Reveal sections once, and pause decorative loops that are off screen. */

root.classList.add("js");

const reveal = new IntersectionObserver(
  (entries) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      target.classList.add("seen");
      reveal.unobserve(target);
    }
  },
  { rootMargin: "0px 0px -10%", threshold: 0.12 },
);
document.querySelectorAll("[data-reveal]").forEach((target) => reveal.observe(target));

const loops = new IntersectionObserver((entries) => {
  for (const { isIntersecting, target } of entries) target.classList.toggle("idle", !isIntersecting);
});
document.querySelectorAll(".stage, .marquee, .card, .gate").forEach((target) => loops.observe(target));

customElements.whenDefined("iroha-connect").then(() => {
  document.querySelector(".wallet-connect").strings = {
    trigger: "Connect",
    triggerLabel: "Connect Fearless on Minamoto mainnet",
    openWallet: "Open Fearless",
    ledeAwaiting: "Open Fearless on this Mac or scan the QR code to connect on Minamoto mainnet.",
  };
});
