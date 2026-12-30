const $ = (selector, from = document) => from.querySelector(selector);
const $$ = (selector, from = document) => [...from.querySelectorAll(selector)];

const write = (element, text) => {
  if (element.textContent !== text) element.textContent = text;
};

root.classList.add("js");

/* Layout and pointer readings, shared by everything that moves. */

const page = {
  width: 0,
  height: 0,
  wide: true,
  scroll: 0,
  speed: 0, // Scroll speed in pixels a second, smoothed.
  pointer: { x: 0, y: 0, warm: 0 },
  birth: clock.isStill() ? 1 : 0, // Runs from 0 to 1 as the cloud gathers on arrival.
  place: 0, // Which shape the cloud is in. Whole numbers are shapes, the rest is on the way.
  stage: { x: 0, y: 0, radius: 300 },
  ride: 0,
  travel: 0,
  through: 0,
  signing: 0,
  ending: 0,
  sun: [0, 0, 1, 0], // The far sun on screen: x, y, radius and strength. Set by world.js.
  flash: 99, // Seconds since the phone finished a swap.
};

const stage = $(".stage");
const steps = $$(".steps li");
const floaters = $$("[data-depth]").map((element) => ({ element, depth: Number(element.dataset.depth), middle: 0 }));
const nav = $(".nav");
const links = $$("a", nav);
const menuButton = $(".menu-button");
const spots = {};

/** Distance from the top of the page, without transforms. */
function pageTop(element) {
  let top = 0;
  for (let node = element; node; node = node.offsetParent) top += node.offsetTop;
  return top;
}

function measure() {
  page.width = window.innerWidth;
  page.height = window.innerHeight;
  page.wide = page.width > 960;
  for (const name of ["pools", "products", "signing", "testnet"]) {
    const element = document.getElementById(name);
    spots[name] = { top: pageTop(element), height: element.offsetHeight };
  }
  spots.steps = pageTop(steps[0]);
  const box = stage.getBoundingClientRect();
  spots.stage = { x: box.left + box.width / 2, y: box.top + window.scrollY + box.height / 2, size: Math.min(box.width, box.height) };
  spots.end = document.documentElement.scrollHeight - page.height;
  for (const floater of floaters) floater.middle = pageTop(floater.element) + floater.element.offsetHeight / 2;
  for (const link of links) link.span = [link.offsetLeft, link.offsetWidth];
  readScroll();
}

function readScroll() {
  const { height } = page;
  const y = window.scrollY;
  const still = clock.isStill();
  page.scroll = y;

  const arrive = ({ top }) => ramp(top - height * 0.95, top - height * 0.3, y);
  const place = page.birth + arrive(spots.pools) + arrive(spots.products) + arrive(spots.signing) + arrive(spots.testnet);
  page.place = still ? Math.round(place) : place;

  page.stage = {
    x: (spots.stage.x / page.width) * 2 - 1,
    y: 1 - ((spots.stage.y - y * (still ? 1 : 0.72)) / height) * 2,
    radius: spots.stage.size * (page.wide ? 0.47 : 0.44),
  };
  const across = ({ top, height: size }) => clamp((y - top + height) / (size + height));
  const gate = spots.testnet;
  const gateEnd = gate.top + gate.height - height;
  page.ride = still ? 0.5 : across(spots.pools);
  page.travel = still ? 0.5 : across(spots.products);
  page.through = still ? 0.12 : clamp((y - gate.top + height * 0.3) / Math.max(1, gate.height - height * 0.7));
  page.signing = still ? 0.5 : across(spots.signing);
  page.ending = clamp((y - gateEnd) / Math.max(1, spots.end - gateEnd));

  for (const { element, depth, middle } of floaters) {
    const shift = still || !page.wide ? 0 : (middle - y - height / 2) * depth;
    element.style.setProperty("--shift", `${shift.toFixed(1)}px`);
  }

  // The line between the steps draws itself as they come up the screen.
  const go = still ? 9 : clamp((height * 0.84 - (spots.steps - y)) / (height * 0.46)) * 2.1;
  steps.forEach((step, index) => {
    step.style.setProperty("--part", clamp(go - index).toFixed(3));
    step.classList.toggle("lit", go >= index + 0.02);
  });

  markSection(y + height * 0.45);
}

window.addEventListener("scroll", readScroll, { passive: true });
window.addEventListener("resize", measure);
new ResizeObserver(measure).observe(document.body);

window.addEventListener("pointermove", (event) => {
  if (event.pointerType === "touch" || clock.isStill()) return;
  page.pointer = { x: (event.clientX / page.width) * 2 - 1, y: (event.clientY / page.height) * 2 - 1, warm: 1 };
});
root.addEventListener("pointerleave", () => (page.pointer = { ...page.pointer, warm: 0 }));

/* Navigation: a pill marks the section you are in, and small screens get a menu. */

function markSection(line) {
  const current = links.findLast((link) => spots[link.hash.slice(1)].top <= line);
  for (const link of links) {
    if (link === current) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  }
  nav.classList.toggle("placed", Boolean(current));
  if (!current) return;
  nav.style.setProperty("--pill-x", `${current.span[0]}px`);
  nav.style.setProperty("--pill-w", `${current.span[1]}px`);
}

function openMenu(open) {
  root.classList.toggle("menu-open", open);
  menuButton.setAttribute("aria-expanded", String(open));
  for (const part of [$("main"), $(".site-footer")]) part.inert = open;
}

menuButton.addEventListener("click", () => openMenu(!root.classList.contains("menu-open")));
nav.addEventListener("click", (event) => event.target.closest("a") && openMenu(false));
window.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || !root.classList.contains("menu-open")) return;
  openMenu(false);
  menuButton.focus();
});
window.matchMedia("(min-width: 961px)").addEventListener("change", () => openMenu(false));

/* Headings rise word by word. The label keeps them whole for screen readers. */

for (const heading of $$("[data-words]")) {
  const words = heading.textContent.trim().split(/\s+/);
  heading.setAttribute("aria-label", words.join(" "));
  heading.replaceChildren(
    ...words.flatMap((text, index) => {
      const word = document.createElement("span");
      const inner = document.createElement("b");
      word.className = "word";
      word.setAttribute("aria-hidden", "true");
      inner.style.setProperty("--n", index);
      inner.textContent = text;
      word.append(inner);
      return [word, " "];
    }),
  );
}

const reveal = new IntersectionObserver(
  (entries) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      target.classList.add("seen");
      reveal.unobserve(target);
    }
  },
  { rootMargin: "0px 0px -8%", threshold: 0.1 },
);
$$("[data-reveal]").forEach((target) => reveal.observe(target));

/* Aurora: slow red light behind the cloud, drawn small because it is soft. */

function startAurora(canvas) {
  const gl = canvas.getContext("webgl2", { alpha: false, antialias: false, powerPreference: "low-power" });
  if (!gl) return;
  let program;
  try {
    program = createProgram(
      gl,
      "layout(location = 0) in vec2 at; void main() { gl_Position = vec4(at, 0.0, 1.0); }",
      `
      uniform vec2 size;
      uniform float time, scroll, dim;
      uniform vec4 sun;
      out vec4 pixel;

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
        float bend = noise(p * 0.7 + vec2(time * 0.03, 4.0));
        float veil = noise(p * vec2(0.6, 0.95) + bend * 1.3 + vec2(-time * 0.022, time * 0.014));
        float light = smoothstep(-0.1, 0.55, veil);
        vec3 color = vec3(0.016, 0.003, 0.007) + vec3(0.4, 0.02, 0.055) * light * dim;
        vec2 off = (gl_FragCoord.xy / size * 2.0 - 1.0 - sun.xy) * vec2(size.x / size.y, 1.0) / sun.z;
        float reach = length(off * vec2(0.8, 1.0));
        color += sun.w * (vec3(0.5, 0.05, 0.05) * exp(-reach * reach * 0.9) + vec3(0.26, 0.012, 0.03) * exp(-reach * 0.9));
        float grain = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
        pixel = vec4(color + grain / 160.0, 1.0);
      }
    `,
    );
  } catch (error) {
    console.warn("The aurora could not start.", error);
    return;
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  program.use();

  clock.add(
    document.body,
    (time) => {
      if (!fitCanvas(canvas, page.width, page.height, 0.4)) return;
      gl.viewport(0, 0, canvas.width, canvas.height);
      program.set({
        size: [canvas.width, canvas.height],
        time: time + 40,
        scroll: page.scroll / page.height / 3,
        dim: 1 - page.sun[3] * 0.6,
        sun: page.sun,
      });
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    { rate: 30 },
  );
}

/* The phone plays a full swap: type, approve, settle, then flip the pair and go again. */

const phone = $(".phone");
const panels = { XOR: $(".panel--xor"), USDT: $(".panel--usdt") };
const [quote, minimum] = $$(".terms dd", phone);
const deals = [
  { from: "XOR", to: "USDT", amount: 100, rate: 1.0248 },
  { from: "USDT", to: "XOR", amount: 250, rate: 0.9758 },
];
const roundTime = 9.6;

for (let deep = 2; deep <= 20; deep += 2) {
  const slice = $(".phone__side").cloneNode();
  slice.style.setProperty("--deep", deep);
  $(".phone__side").after(slice);
}

function playPhone(time) {
  const now = time % roundTime;
  const side = Math.floor(time / roundTime) % 2;
  const turning = ramp(8, 9.2, now);
  const late = turning > 0.5;
  const deal = deals[late ? 1 - side : side];
  const over = mix(side, 1 - side, turning);
  const arc = Math.sin(turning * Math.PI);

  panels.XOR.style.setProperty("--hop", over.toFixed(4));
  panels.XOR.style.setProperty("--pop", (arc * 70).toFixed(2));
  panels.USDT.style.setProperty("--hop", (-over).toFixed(4));
  panels.USDT.style.setProperty("--pop", (arc * -26).toFixed(2));

  const whole = String(deal.amount);
  const typed = late ? "" : whole.slice(0, Math.floor(clamp((now - 0.2) / 0.8) * whole.length + 0.001));
  const total = deal.amount * deal.rate;
  const received = late ? 0 : total * (1 - (1 - clamp((now - 0.6) / 1.1)) ** 3);
  write($("small", panels[deal.from]), "You pay");
  write($("small", panels[deal.to]), "You receive");
  write($("strong", panels[deal.from]), typed || "0");
  write($("strong", panels[deal.to]), received.toFixed(2));
  write(quote, `1 ${deal.from} = ${deal.rate} ${deal.to}`);
  write(minimum, `${(Math.floor(total * 99.5) / 100).toFixed(2)} ${deal.to}`);

  phone.dataset.step = now < 3.2 || now > 7.9 ? "ready" : now < 5.2 ? "sign" : "done";
  const fly = clamp((now - 4.6) / 0.95);
  const moves = {
    "--press": Math.sin(clamp((now - 3) / 0.4) * Math.PI).toFixed(3),
    "--spin": `${(-over * 180).toFixed(1)}deg`,
    "--fly": fly.toFixed(3),
    "--fly-on": fly > 0 && fly < 1 ? 1 : 0,
    "--fly-up": Math.sin(fly * Math.PI).toFixed(3),
    "--fly-turn": `${(fly * 540 + (deal.from === "XOR" ? 0 : 180)).toFixed(1)}deg`,
  };
  for (const name in moves) phone.style.setProperty(name, moves[name]);
  page.flash = now > 5.3 ? now - 5.3 : 99;
}

clock.add(stage, playPhone, { still: 2.4, start: 1.2 });

/* The phone leans toward the pointer and turns away as you scroll past it. */

const lean = { x: 0, y: 0 };
clock.add(stage, (time, dt) => {
  const still = clock.isStill();
  lean.x = chase(lean.x, still ? 0 : page.pointer.x, 4, dt);
  lean.y = chase(lean.y, still ? 0 : page.pointer.y, 4, dt);
  stage.style.setProperty("--px", lean.x.toFixed(4));
  stage.style.setProperty("--py", lean.y.toFixed(4));
  stage.style.setProperty("--out", still ? 0 : clamp(page.scroll / page.height).toFixed(4));
});

/* The marquee picks up speed and slant from the scroll. */

const track = $(".marquee__track");
let slide = 0;
let lastScroll = window.scrollY;
clock.add($(".marquee"), (time, dt) => {
  const now = window.scrollY;
  page.speed = chase(page.speed, dt > 1 ? 0 : clamp((now - lastScroll) / dt, -4000, 4000), 7, dt);
  lastScroll = now;
  const half = track.scrollWidth / 2;
  if (!half) return;
  slide = clock.isStill() ? 0 : (((slide + (70 + page.speed * 0.55) * dt) % half) + half) % half;
  const slant = clamp(page.speed / -160, -14, 14);
  track.style.transform = `translate3d(${-slide.toFixed(1)}px, 0, 0) skewX(${slant.toFixed(2)}deg)`;
});

/* The pool: drag the price, or send a swap through it bin by bin. */

const chart = $(".bins__chart");
const range = $("#bins-range");
const price = $("#bins-price");
const swapButtons = $$("[data-swap]");
const swapLength = 3.4;
let swap = null;
let touched = false;

function showPrice() {
  const active = Math.min(pool.bins - 1, Math.floor(pool.goal));
  const change = (1.005 ** (active - 15) - 1) * 100;
  const label = active === 15 ? "Starting price" : `Price ${change > 0 ? "+" : "−"}${Math.abs(change).toFixed(1)}%`;
  write(price, label);
  range.setAttribute("aria-valuetext", label);
  range.style.setProperty("--at", `${(pool.goal / pool.bins) * 100}%`);
  for (const button of swapButtons) {
    button.disabled = button.dataset.swap === "USDT" ? pool.goal >= pool.bins - 0.02 : pool.goal <= 0.02;
  }
}

function movePrice(value) {
  pool.goal = clamp(value, 0, pool.bins);
  range.value = pool.goal;
  showPrice();
  clock.refresh();
}

/** The visitor took over, so the opening demo and any running swap stop. */
function takeOver() {
  swap = null;
  touched = true;
  price.setAttribute("aria-live", "polite");
}

function setPrice(value) {
  takeOver();
  movePrice(value);
}

/** USDT buys XOR out of the bins and pushes the price up. XOR does the opposite. */
function sendSwap(mark) {
  const way = mark === "USDT" ? 1 : -1;
  if (clock.isStill()) movePrice(pool.goal + way * swapLength);
  else swap = { mark, way, left: swapLength, next: 0 };
}

for (const button of swapButtons) {
  button.addEventListener("click", () => {
    takeOver();
    sendSwap(button.dataset.swap);
  });
}

range.addEventListener("input", () => setPrice(Number(range.value)));
range.addEventListener("keydown", (event) => {
  const way = { ArrowRight: 0.5, ArrowUp: 0.5, ArrowLeft: -0.5, ArrowDown: -0.5 }[event.key];
  if (!way) return;
  event.preventDefault();
  setPrice(pool.goal + way);
});

function dragPrice(event) {
  const box = chart.getBoundingClientRect();
  const across = ((event.clientX - box.left) / box.width) * 2 - 1;
  setPrice((across * studio.scenes.bins.reach) / 0.2 + 15.5);
}
chart.addEventListener("pointerdown", (event) => {
  if (event.button) return;
  chart.setPointerCapture(event.pointerId);
  dragPrice(event);
});
chart.addEventListener("pointermove", (event) => chart.hasPointerCapture(event.pointerId) && dragPrice(event));

price.setAttribute("aria-live", "off"); // The opening demo should not talk over the page.
clock.add(chart, (time, dt) => {
  if (clock.isStill()) return;
  if (!touched && time > 2.4) {
    touched = true;
    sendSwap("USDT");
  }
  if (!swap) return;
  const step = Math.min(swap.left, dt * 1.35);
  swap.left -= step;
  swap.next -= dt;
  if (swap.next <= 0 && swap.left > 0.4) {
    swap.next = 0.36;
    pool.coins.push({ age: 0, mark: swap.mark });
  }
  movePrice(pool.goal + step * swap.way);
  if (swap.left <= 0 || pool.goal <= 0 || pool.goal >= pool.bins) swap = null;
});

/* Cards catch the light where the pointer is. */

for (const card of $$(".card, .bins")) {
  card.addEventListener("pointermove", (event) => {
    const box = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${event.clientX - box.left}px`);
    card.style.setProperty("--my", `${event.clientY - box.top}px`);
  });
}

/* The wordmark breathes through the font's weight axis and swells near the pointer. */

const wordmark = $(".wordmark");
const letters = [...wordmark.textContent].map((text) => {
  const letter = document.createElement("span");
  letter.textContent = text;
  return letter;
});
wordmark.replaceChildren(...letters);
const weights = letters.map(() => 700);
clock.add(
  wordmark,
  (time, dt) => {
    letters.forEach((letter, index) => {
      const middle = ((index + 0.5) / letters.length) * 2 - 1;
      const near = page.pointer.warm * Math.exp(-((page.pointer.x - middle) ** 2) * 9);
      const goal = clock.isStill() ? 700 : 520 + 170 * Math.sin(time * 1.1 - index * 0.55) + near * 280;
      weights[index] = chase(weights[index], clamp(goal, 250, 800), 6, dt);
      letter.style.fontWeight = weights[index].toFixed(0);
    });
  },
  { rate: 30 },
);

/* Motion switch */

const motionButton = $(".motion");

function showMotion() {
  const still = clock.isStill();
  $("use", motionButton).setAttribute("href", still ? "#i-play" : "#i-pause");
  write($("span", motionButton), still ? "Play motion" : "Pause motion");
}

function setMotion(on) {
  root.classList.toggle("still", !on);
  if (!on) page.birth = 1;
  page.pointer = { x: 0, y: 0, warm: 0 };
  swap = null;
  showMotion();
  measure();
  clock.wake();
}

motionButton.addEventListener("click", () => {
  const on = clock.isStill();
  setMotion(on);
  try {
    localStorage.setItem("soraswap-motion", on ? "on" : "off");
  } catch {}
});
window.matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change", (event) => setMotion(!event.matches));
motionButton.hidden = false;
showMotion();

/* Start */

showPrice();
measure();
startAurora($(".aurora"));
root.classList.toggle("no-world", !world.start($(".world"), page));
if (studio) studio.start($$(".art"));
else root.classList.add("no-studio");

clock.add(document.body, (time) => {
  if (page.birth >= 1) return;
  page.birth = clock.isStill() ? 1 : ramp(0.1, 2.3, time);
  readScroll();
});

customElements.whenDefined("iroha-connect").then(() => {
  $(".wallet-connect").strings = {
    trigger: "Connect",
    triggerLabel: "Connect Fearless on Minamoto mainnet",
    openWallet: "Open Fearless",
    ledeAwaiting: "Open Fearless on this Mac or scan the QR code to connect on Minamoto mainnet.",
  };
});
