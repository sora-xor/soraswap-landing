const root = document.documentElement;
const hero = document.querySelector(".hero");
const heroVisual = document.querySelector(".hero__visual");
const story = document.querySelector(".story");
const storyPin = document.querySelector(".story__pin");
const storySteps = [...document.querySelectorAll(".story-step")];
const storyLayers = [...document.querySelectorAll(".story-layer")];
const revealTargets = [...document.querySelectorAll("[data-reveal]")];
const liquidButtons = [...document.querySelectorAll(".action-button")];
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const hotspotMargin = 56;
let lavaLampId = 0;

const sharedSeed = {
  timingScale: 0.92 + Math.random() * 0.22,
};

const lavaSvgTemplate = `
  <svg class="lava-lamp__svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="lava-__ID__" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#f45878">
          <animate attributeName="stop-color" values="#f45878;#ff7e98;#f45878" dur="7s" repeatCount="indefinite" />
        </stop>
        <stop offset="52%" stop-color="#d81c4e">
          <animate attributeName="stop-color" values="#d81c4e;#f13f68;#d81c4e" dur="7s" repeatCount="indefinite" />
        </stop>
        <stop offset="100%" stop-color="#a40522">
          <animate attributeName="stop-color" values="#a40522;#c10b2d;#a40522" dur="7s" repeatCount="indefinite" />
        </stop>
      </linearGradient>
      <filter id="goo-__ID__" x="-30%" y="-40%" width="160%" height="180%">
        <feGaussianBlur in="SourceGraphic" stdDeviation="2.4" result="blur" />
        <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -9" result="goo" />
        <feComposite in="SourceGraphic" in2="goo" operator="atop" />
      </filter>
    <filter id="glow-__ID__" x="-40%" y="-50%" width="180%" height="200%">
      <feGaussianBlur stdDeviation="6" result="coloredBlur" />
      <feMerge>
        <feMergeNode in="coloredBlur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
    <filter id="ripples-__ID__" x="-20%" y="-20%" width="140%" height="140%">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="8" result="noise">
        <animate attributeName="baseFrequency" values="0.8;1.1;0.85" dur="9s" repeatCount="indefinite" />
      </feTurbulence>
      <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.2" xChannelSelector="R" yChannelSelector="G">
        <animate attributeName="scale" values="1.8;2.6;2;2.4;1.8" dur="12s" repeatCount="indefinite" />
      </feDisplacementMap>
    </filter>
      <linearGradient id="sheen-__ID__" x1="-120" y1="0" x2="120" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="rgba(255,255,255,0)" />
        <stop offset="42%" stop-color="rgba(255,232,238,0.26)" />
        <stop offset="50%" stop-color="rgba(255,255,255,0.58)" />
        <stop offset="58%" stop-color="rgba(255,210,220,0.3)" />
        <stop offset="100%" stop-color="rgba(255,255,255,0)" />
        <animateTransform attributeName="gradientTransform" type="translate" values="-120 0;120 0;-120 0" dur="6s" repeatCount="indefinite" />
      </linearGradient>
    </defs>
    <rect x="0" y="0" width="100" height="60" rx="30" ry="30" fill="url(#lava-__ID__)" opacity="0.16" />
    <rect x="-10" y="-10" width="120" height="80" rx="40" ry="40" fill="rgba(208,34,67,0.24)" filter="url(#glow-__ID__)" opacity="0.48" />
    <g filter="url(#goo-__ID__)">
      <g filter="url(#ripples-__ID__)">
        <circle cx="20" cy="52" r="20" fill="url(#lava-__ID__)">
          <animate attributeName="cy" values="52;18;52" keyTimes="0;0.48;1" dur="7.2s" calcMode="spline" keySplines="0.42 0 0.58 1;0.42 0 0.58 1" repeatCount="indefinite" />
          <animate attributeName="cx" values="18;36;28;20" keyTimes="0;0.35;0.7;1" dur="8.1s" repeatCount="indefinite" />
          <animate attributeName="r" values="20;28;20" keyTimes="0;0.5;1" dur="7.2s" calcMode="spline" keySplines="0.42 0 0.58 1;0.42 0 0.58 1" repeatCount="indefinite" />
        </circle>
        <circle cx="84" cy="14" r="18" fill="url(#lava-__ID__)" opacity="0.94">
          <animate attributeName="cy" values="14;48;14" keyTimes="0;0.5;1" dur="6.8s" calcMode="spline" keySplines="0.42 0 0.58 1;0.42 0 0.58 1" repeatCount="indefinite" />
          <animate attributeName="cx" values="84;66;92;84" keyTimes="0;0.3;0.72;1" dur="7.6s" repeatCount="indefinite" />
          <animate attributeName="r" values="18;25;18" keyTimes="0;0.5;1" dur="6.8s" calcMode="spline" keySplines="0.42 0 0.58 1;0.42 0 0.58 1" repeatCount="indefinite" />
        </circle>
        <circle cx="52" cy="30" r="16" fill="url(#lava-__ID__)" opacity="0.9">
          <animate attributeName="cy" values="30;44;22;30" keyTimes="0;0.3;0.7;1" dur="8.6s" calcMode="spline" keySplines="0.42 0 0.58 1;0.25 0.1 0.25 1;0.42 0 0.58 1" repeatCount="indefinite" />
          <animate attributeName="cx" values="52;44;60;52" keyTimes="0;0.3;0.7;1" dur="8.8s" repeatCount="indefinite" />
          <animate attributeName="r" values="16;22;16" keyTimes="0;0.5;1" dur="8.6s" calcMode="spline" keySplines="0.42 0 0.58 1;0.42 0 0.58 1" repeatCount="indefinite" />
        </circle>
        <circle cx="72" cy="56" r="14" fill="url(#lava-__ID__)" opacity="0.88">
          <animate attributeName="cy" values="56;24;56" keyTimes="0;0.5;1" dur="7.9s" calcMode="spline" keySplines="0.42 0 0.58 1;0.42 0 0.58 1" repeatCount="indefinite" />
          <animate attributeName="cx" values="72;86;62;72" keyTimes="0;0.3;0.72;1" dur="9.2s" repeatCount="indefinite" />
          <animate attributeName="r" values="14;20;14" keyTimes="0;0.5;1" dur="7.9s" calcMode="spline" keySplines="0.42 0 0.58 1;0.42 0 0.58 1" repeatCount="indefinite" />
        </circle>
        <circle cx="10" cy="60" r="0" fill="url(#lava-__ID__)" opacity="0.85">
          <animate attributeName="cy" values="60;38;18;60" keyTimes="0;0.3;0.55;1" dur="6.4s" calcMode="spline" keySplines="0.42 0 0.58 1;0.42 0 0.58 1;0.42 0 0.58 1" repeatCount="indefinite" />
          <animate attributeName="r" values="0;9;0;0" keyTimes="0;0.35;0.55;1" dur="6.4s" calcMode="spline" keySplines="0.42 0 0.58 1;0.42 0 0.58 1;0.42 0 0.58 1" repeatCount="indefinite" />
        </circle>
      </g>
    </g>
    <ellipse cx="24" cy="10" rx="16" ry="6" fill="rgba(255,238,244,0.28)">
      <animate attributeName="opacity" values="0.28;0.1;0.28" dur="4.6s" repeatCount="indefinite" />
    </ellipse>
    <ellipse cx="78" cy="38" rx="12" ry="5" fill="rgba(255,228,236,0.22)">
      <animate attributeName="opacity" values="0.22;0.08;0.22" dur="5.2s" repeatCount="indefinite" />
    </ellipse>
    <g style="mix-blend-mode:screen">
      <rect x="-120" y="0" width="240" height="60" rx="30" ry="30" fill="url(#sheen-__ID__)" opacity="0.58" />
    </g>
  </svg>
`;

function parseSvgMarkup(markup) {
  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(markup, "image/svg+xml");
    const svg = doc.querySelector("svg");
    if (!svg) return null;
    svg.querySelectorAll("script, foreignObject").forEach((node) => node.remove());
    return document.importNode(svg, true);
  } catch {
    return null;
  }
}

function buildLavaLamp() {
  const lamp = document.createElement("span");
  lamp.className = "lava-lamp";
  lamp.setAttribute("aria-hidden", "true");

  const id = ++lavaLampId;
  const timingScale = sharedSeed.timingScale * (0.9 + Math.random() * 0.24);
  const turbulenceSeed = Math.floor(1 + Math.random() * 9000);

  let svg = lavaSvgTemplate.replace(/__ID__/g, String(id));
  svg = svg.replace(/seed="8"/g, `seed="${turbulenceSeed}"`);
  svg = svg.replace(/dur="([0-9.]+)s"/g, (_match, duration) => {
    const jitter = 0.92 + Math.random() * 0.2;
    const scaled = (Number.parseFloat(duration) * timingScale * jitter).toFixed(2);
    return `dur="${scaled}s"`;
  });

  let animationIndex = 0;
  svg = svg.replace(/<(animate(?:Transform)?)(\s)/g, (_match, tag, spacing) => {
    const offset = -(Math.random() * 4 + animationIndex * 0.12).toFixed(2);
    animationIndex += 1;
    return `<${tag} begin="${offset}s"${spacing}`;
  });

  const svgNode = parseSvgMarkup(svg);
  if (svgNode) lamp.appendChild(svgNode);
  return lamp;
}

let scrollY = window.scrollY;
let ticking = false;
let viewportHeight = window.innerHeight;
let headerOffset = 0;
let storyTop = 0;
let storyTravel = 1;

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function smoothstep(value) {
  const t = clamp(value, 0, 1);
  return t * t * (3 - 2 * t);
}

function readHeaderOffset() {
  const value = Number.parseFloat(window.getComputedStyle(root).getPropertyValue("--header-height"));
  return Number.isFinite(value) ? value : 0;
}

function measureScrollSections() {
  viewportHeight = window.innerHeight;
  headerOffset = readHeaderOffset();

  if (story) {
    const rect = story.getBoundingClientRect();
    const pinnedViewport = storyPin
      ? Math.min(storyPin.offsetHeight, Math.max(viewportHeight - headerOffset, 1))
      : Math.max(viewportHeight - headerOffset, 1);
    storyTop = rect.top + (window.scrollY || window.pageYOffset);
    storyTravel = Math.max(story.offsetHeight - pinnedViewport, 1);
  }
}

function updateScrollState() {
  scrollY = window.scrollY || window.pageYOffset;
  const reduced = reducedMotion.matches;

  root.style.setProperty("--hero-field-y", `${reduced ? 0 : scrollY * -0.08}px`);

  if (hero) {
    const rect = hero.getBoundingClientRect();
    const heroProgress = clamp((0 - rect.top) / Math.max(rect.height * 0.82, 1), 0, 1);
    root.style.setProperty("--hero-board-scroll-y", `${reduced ? 0 : heroProgress * -88}px`);
    root.style.setProperty("--hero-board-scroll-tilt", `${reduced ? 0 : heroProgress * -2.4}deg`);
  }

  if (story) {
    const progress = clamp((scrollY - storyTop + headerOffset) / storyTravel, 0, 1);
    const easedProgress = smoothstep(progress);
    const parallaxProgress = reduced ? 0 : easedProgress;

    root.style.setProperty("--story-progress", progress.toFixed(4));
    root.style.setProperty("--story-phone-x", `${reduced ? 0 : (parallaxProgress - 0.5) * 34}px`);
    root.style.setProperty("--story-phone-y", `${reduced ? 0 : 28 - parallaxProgress * 92}px`);
    root.style.setProperty("--story-phone-scale", `${reduced ? 1 : (0.965 + parallaxProgress * 0.055).toFixed(3)}`);
    root.style.setProperty("--story-phone-tilt-y", `${reduced ? 0 : parallaxProgress * 7}deg`);
    root.style.setProperty("--story-phone-tilt-z", `${reduced ? 0 : parallaxProgress * -4.5}deg`);
    root.style.setProperty("--story-meter", `${22 + progress * 78}%`);
    root.style.setProperty("--story-meter-px", `${220 + progress * 560}px`);

    const activeStep = clamp(Math.floor(progress * storySteps.length), 0, storySteps.length - 1);
    storySteps.forEach((step, index) => {
      step.classList.toggle("is-active", index === activeStep);
    });

    storyLayers.forEach((layer) => {
      const dx = Number(layer.dataset.dx || 0);
      const dy = Number(layer.dataset.dy || 0);
      layer.style.setProperty("--tx", `${dx * parallaxProgress * 1.35}px`);
      layer.style.setProperty("--ty", `${dy * parallaxProgress * 1.35}px`);
    });
  }

  ticking = false;
}

function requestScrollUpdate() {
  if (!ticking) {
    ticking = true;
    window.requestAnimationFrame(updateScrollState);
  }
}

function updatePointer(event) {
  if (!heroVisual || window.matchMedia("(pointer: coarse)").matches) return;

  const rect = heroVisual.getBoundingClientRect();
  const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
  const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;

  setPointerVars(clamp(x, -1, 1), clamp(y, -1, 1));
}

function updateButtonHotspots(event) {
  liquidButtons.forEach((button) => {
    const rect = button.getBoundingClientRect();
    const withinX = event.clientX >= rect.left - hotspotMargin && event.clientX <= rect.right + hotspotMargin;
    const withinY = event.clientY >= rect.top - hotspotMargin && event.clientY <= rect.bottom + hotspotMargin;
    if (!withinX || !withinY) return;
    button.style.setProperty("--x", `${event.clientX - rect.left}px`);
    button.style.setProperty("--y", `${event.clientY - rect.top}px`);
  });
}

function resetPointer() {
  setPointerVars(0, 0);
}

function setPointerVars(x, y) {
  root.style.setProperty("--hero-shift-x", `${x * -10}px`);
  root.style.setProperty("--hero-shift-y", `${y * -8}px`);
  root.style.setProperty("--route-back-x", `${x * 12}px`);
  root.style.setProperty("--route-back-y", `${y * 18}px`);
  root.style.setProperty("--route-front-x", `${x * -20}px`);
  root.style.setProperty("--route-front-y", `${y * -14}px`);
  root.style.setProperty("--phone-x", `${x * 16}px`);
  root.style.setProperty("--phone-y", `${y * 14}px`);
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { rootMargin: "0px 0px -12% 0px", threshold: 0.18 }
);

revealTargets.forEach((target) => revealObserver.observe(target));

liquidButtons.forEach((button) => {
  button.classList.add("lava-lamp-btn");
  button.style.setProperty("--liquid-radius", window.getComputedStyle(button).borderRadius);
  if (!button.querySelector(".lava-lamp")) {
    if (!reducedMotion.matches) {
      button.prepend(buildLavaLamp());
    }
  }
  if (!button.querySelector(".reflection")) {
    const reflection = document.createElement("span");
    reflection.className = "reflection";
    reflection.setAttribute("aria-hidden", "true");
    button.prepend(reflection);
  }
});

window.addEventListener("scroll", requestScrollUpdate, { passive: true });
window.addEventListener("resize", () => {
  measureScrollSections();
  requestScrollUpdate();
});
window.addEventListener("load", () => {
  measureScrollSections();
  requestScrollUpdate();
});
window.addEventListener("pointermove", updateButtonHotspots, { passive: true });

if (heroVisual) {
  heroVisual.addEventListener("pointermove", updatePointer);
  heroVisual.addEventListener("pointerleave", resetPointer);
}

measureScrollSections();
updateScrollState();
resetPointer();

customElements.whenDefined("iroha-connect").then(() => {
  document.querySelector(".wallet-connect").strings = {
    trigger: "Connect",
    triggerLabel: "Connect Fearless on Minamoto mainnet",
    openWallet: "Open Fearless",
    ledeAwaiting: "Open Fearless on this Mac or scan the QR code to connect on Minamoto mainnet.",
  };
});
