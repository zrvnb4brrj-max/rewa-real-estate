const intro = document.getElementById("intro");
const introVideo = document.getElementById("introVideo");
const enterSite = document.getElementById("enterSite");
const skipIntro = document.getElementById("skipIntro");
const menuToggle = document.getElementById("menuToggle");
const nav = document.querySelector(".main-nav");
let introClosed = false;

function closeIntro() {
  if (introClosed) return;
  introClosed = true;
  intro.classList.add("is-hidden");
  document.body.classList.remove("intro-playing");
  if (introVideo) introVideo.pause();
}
enterSite.addEventListener("click", closeIntro);
skipIntro.addEventListener("click", closeIntro);

// If an AI-generated construction video is added, use it. Otherwise the CSS-built tower remains visible.
introVideo.addEventListener("canplay", () => introVideo.classList.add("ready"));
introVideo.addEventListener("ended", closeIntro);
introVideo.addEventListener("error", () => introVideo.classList.remove("ready"));
const videoSource = introVideo.querySelector("source");
if (videoSource) {
  introVideo.load();
  introVideo.play().catch(() => {});
}
// The cinematic intro is intentionally shown on every fresh page load.
// The visitor can enter immediately with either button.

menuToggle.addEventListener("click", () => {
  nav.classList.toggle("open");
});
nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => nav.classList.remove("open"));
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

const countObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = Number(el.dataset.count);
    const start = performance.now();
    const duration = 1300;
    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      el.textContent = Math.floor(target * (1 - Math.pow(1 - progress, 3))).toLocaleString("en-US");
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
    countObserver.unobserve(el);
  });
}, { threshold: 0.5 });
document.querySelectorAll("[data-count]").forEach(el => countObserver.observe(el));

const form = document.getElementById("contactForm");
const toast = document.getElementById("toast");
form.addEventListener("submit", event => {
  event.preventDefault();
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 4200);
  form.reset();
});
