const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const ambientCanvas = document.createElement("canvas");
ambientCanvas.className = "ambient-canvas";
ambientCanvas.setAttribute("aria-hidden", "true");
document.body.prepend(ambientCanvas);

const ambientContext = ambientCanvas.getContext("2d");
if (ambientContext) {
  const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
  const particles = [];
  const colors = [
    [48, 76, 107],
    [84, 119, 111],
    [159, 133, 96],
  ];
  let width = 0;
  let height = 0;
  let animationFrame = null;
  let pointerX = null;
  let pointerY = null;

  const drawParticles = () => {
    ambientContext.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i += 1) {
      const particle = particles[i];
      if (!motionPreference.matches && !document.hidden) {
        particle.x += particle.vx;
        particle.y += particle.vy;
        if (particle.x < -12) particle.x = width + 12;
        if (particle.x > width + 12) particle.x = -12;
        if (particle.y < -12) particle.y = height + 12;
        if (particle.y > height + 12) particle.y = -12;
      }

      const [red, green, blue] = colors[particle.color];
      for (let j = i + 1; j < particles.length; j += 1) {
        const other = particles[j];
        const distance = Math.hypot(particle.x - other.x, particle.y - other.y);
        if (distance > 145) continue;

        ambientContext.strokeStyle = `rgba(${red}, ${green}, ${blue}, ${(1 - distance / 145) * 0.16})`;
        ambientContext.lineWidth = 1;
        ambientContext.beginPath();
        ambientContext.moveTo(particle.x, particle.y);
        ambientContext.lineTo(other.x, other.y);
        ambientContext.stroke();
      }

      ambientContext.fillStyle = `rgba(${red}, ${green}, ${blue}, 0.48)`;
      ambientContext.beginPath();
      ambientContext.arc(particle.x, particle.y, 1.5, 0, Math.PI * 2);
      ambientContext.fill();
    }

    if (pointerX !== null && pointerY !== null) {
      for (const particle of particles) {
        const distance = Math.hypot(particle.x - pointerX, particle.y - pointerY);
        if (distance > 110) continue;

        const [red, green, blue] = colors[particle.color];
        ambientContext.strokeStyle = `rgba(${red}, ${green}, ${blue}, ${(1 - distance / 110) * 0.3})`;
        ambientContext.beginPath();
        ambientContext.moveTo(pointerX, pointerY);
        ambientContext.lineTo(particle.x, particle.y);
        ambientContext.stroke();
      }
    }
  };

  const animateParticles = () => {
    drawParticles();
    if (!motionPreference.matches && !document.hidden) {
      animationFrame = window.requestAnimationFrame(animateParticles);
    }
  };

  const refreshParticles = () => {
    if (animationFrame !== null) {
      window.cancelAnimationFrame(animationFrame);
      animationFrame = null;
    }
    animateParticles();
  };

  const resizeCanvas = () => {
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    ambientCanvas.width = Math.round(width * pixelRatio);
    ambientCanvas.height = Math.round(height * pixelRatio);
    ambientContext.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

    const particleCount = Math.min(78, Math.max(28, Math.round((width * height) / 18000)));
    particles.length = 0;
    for (let i = 0; i < particleCount; i += 1) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        color: Math.floor(Math.random() * colors.length),
      });
    }
    refreshParticles();
  };

  window.addEventListener("pointermove", (event) => {
    if (event.pointerType === "touch") return;
    pointerX = event.clientX;
    pointerY = event.clientY;
    if (motionPreference.matches || document.hidden) drawParticles();
  }, { passive: true });
  window.addEventListener("pointerleave", () => {
    pointerX = null;
    pointerY = null;
    if (motionPreference.matches || document.hidden) drawParticles();
  });
  window.addEventListener("resize", resizeCanvas, { passive: true });
  document.addEventListener("visibilitychange", refreshParticles);
  motionPreference.addEventListener("change", refreshParticles);
  resizeCanvas();
}

const hero = document.querySelector(".hero");
const reducedHeroMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
if (hero) {
  const canvas = document.createElement("canvas");
  canvas.className = "hero-wave-canvas";
  canvas.setAttribute("aria-hidden", "true");
  hero.prepend(canvas);
  const context = canvas.getContext("2d");
  const base = document.createElement("canvas");
  const baseContext = base.getContext("2d");
  const photo = new Image();
  photo.src = new URL("../figures/site/Background.jpg", document.currentScript.src).href;
  const surface = document.createElement("canvas");
  const surfaceContext = surface.getContext("2d");
  let ripples = [];
  let visible = true;
  let frame = null;
  let lastFrame = 0;
  const wavePadding = 24;
  const rippleDuration = 1600;

  const resizeHero = () => {
    if (!context || !baseContext || !photo.complete || !photo.naturalWidth) return;
    const rect = hero.getBoundingClientRect();
    canvas.width = Math.max(1, Math.min(480, Math.round(rect.width / 2.5)));
    canvas.height = Math.max(1, Math.round(canvas.width * rect.height / rect.width));
    surface.width = canvas.width;
    surface.height = canvas.height + wavePadding * 2;
    base.width = canvas.width + wavePadding * 2;
    base.height = canvas.height + wavePadding * 2;
    const scale = Math.max(base.width / photo.naturalWidth, base.height / photo.naturalHeight);
    const width = photo.naturalWidth * scale;
    const height = photo.naturalHeight * scale;
    baseContext.drawImage(photo, (base.width - width) / 2, (base.height - height) / 2, width, height);
  };

  const drawHero = (time) => {
    frame = null;
    if (reducedHeroMotion.matches || document.hidden || !visible) return;
    if (time - lastFrame >= 33) {
      lastFrame = time;
      const phase = time * .00025;
      const { width, height } = canvas;

      // Cross two travelling waves so crests rise and fall as they move sideways.
      for (let y = 0; y < surface.height; y += 2) {
        const shift = 12 * Math.sin(y / height * 5 - phase);
        surfaceContext.drawImage(base, wavePadding + shift, y, width, 2, 0, y, width, 2);
      }
      const verticalShift = x => 14 * Math.sin(x / width * 8 - phase)
        + 4 * Math.sin(x / width * 14 + phase * .7);
      for (let x = 0; x < width; x += 2) {
        context.drawImage(surface, x, wavePadding + verticalShift(x), 2, height, x, 0, 2, height);
      }

      ripples = ripples.filter(ripple => time - ripple.start < rippleDuration);
      for (const ripple of ripples) {
        const age = Math.max(0, (time - ripple.start) / rippleDuration);
        const radius = age * 65;
        const reach = radius + 12;
        const cx = ripple.x * width;
        const cy = ripple.y * height;
        for (let x = Math.max(0, Math.floor((cx - reach) / 4) * 4); x < Math.min(width, cx + reach); x += 4) {
          const shift = verticalShift(x);
          for (let y = Math.max(0, Math.floor((cy - reach) / 4) * 4); y < Math.min(height, cy + reach); y += 4) {
            const distance = Math.hypot(x - cx, y - cy);
            const band = (distance - radius) / 12;
            if (Math.abs(band) >= 1) continue;
            const displacement = 5 * Math.sin(band * Math.PI) * (1 - band * band) * (1 - age);
            context.drawImage(surface, x, wavePadding + y + shift + displacement, 4, 4, x, y, 4, 4);
          }
        }
      }
    }
    frame = requestAnimationFrame(drawHero);
  };

  const refreshHero = () => {
    if (frame !== null) cancelAnimationFrame(frame);
    frame = null;
    if (!reducedHeroMotion.matches && !document.hidden && visible && photo.complete && photo.naturalWidth) frame = requestAnimationFrame(drawHero);
  };
  photo.addEventListener("load", () => { resizeHero(); refreshHero(); });
  if (photo.complete && photo.naturalWidth) { resizeHero(); refreshHero(); }
  hero.addEventListener("pointermove", (event) => {
    const start = performance.now();
    const last = ripples[ripples.length - 1];
    if (reducedHeroMotion.matches || (last && start - last.start < 20)) return;
    const rect = hero.getBoundingClientRect();
    ripples.push({ start, x: (event.clientX - rect.left) / rect.width, y: (event.clientY - rect.top) / rect.height });
  }, { passive: true });
  new ResizeObserver(resizeHero).observe(hero);
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; refreshHero(); }).observe(hero);
  document.addEventListener("visibilitychange", refreshHero);
  reducedHeroMotion.addEventListener("change", refreshHero);
}

let revealObserver;
if ("IntersectionObserver" in window) {
  revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.16 });
}
window.revealNewElements = (root = document) => {
  root.querySelectorAll("[data-reveal]").forEach((node) => {
    if (revealObserver) revealObserver.observe(node);
    else node.classList.add("is-visible");
  });
};
window.revealNewElements();

if (document.querySelector('.nav a[href^="#"]')) {
  const navLinks = Array.from(document.querySelectorAll('.nav a[href^="#"]'));
  const sectionMap = new Map(navLinks.map((link) => [link.getAttribute("href"), link]));
  const sections = Array.from(document.querySelectorAll("section[id]"));
  const header = document.querySelector(".site-header");

  const updateActiveNav = () => {
    const offset = (header ? header.offsetHeight : 0) + 24;
    let current = sections[0];
    for (const section of sections) {
      if (section.getBoundingClientRect().top - offset <= 0) {
        current = section;
      }
    }
    const atBottom = Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight;
    if (atBottom) current = sections[sections.length - 1];
    const active = sectionMap.get(`#${current.id}`);
    if (!active) return;
    navLinks.forEach((link) => link.classList.remove("active"));
    active.classList.add("active");
  };

  window.addEventListener("scroll", updateActiveNav, { passive: true });
  window.addEventListener("resize", updateActiveNav);
  updateActiveNav();

  if (location.hash === "#experience") location.replace("assets/pages/news.html");
}

const emailLink = document.getElementById("email-link");
const emailTooltip = document.getElementById("email-copy-tooltip");

if (emailLink && emailTooltip) {
  emailLink.addEventListener("click", () => {
    if (!navigator.clipboard) return;
    navigator.clipboard.writeText("matteotusoni@gmail.com").then(() => {
      emailTooltip.classList.add("is-visible");
      setTimeout(() => emailTooltip.classList.remove("is-visible"), 1500);
    }).catch(() => {});
  });
}

document.addEventListener("click", (event) => {
  const button = event.target.closest(".btn-cite");
  if (!button) return;
  const originalLabel = button.textContent;
  const citation = button.getAttribute("data-cite") || "";
  const keyMatch = citation.match(/@\w+\{([^,]+),/);
  const key = keyMatch ? keyMatch[1] : "citation";

  const blob = new Blob([citation], { type: "application/x-bibtex" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${key}.bib`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);

  button.textContent = "Downloaded!";
  setTimeout(() => { button.textContent = originalLabel; }, 1800);
});
