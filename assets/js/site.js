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
