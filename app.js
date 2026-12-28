
"use strict";

/* =================================
   REWA — CINEMATIC INTRO
================================= */

const intro = document.getElementById("intro");
const introVideo = document.getElementById("introVideo");
const enterSite = document.getElementById("enterSite");
const skipIntro = document.getElementById("skipIntro");

let introClosed = false;
let savedScrollPosition = 0;

function lockPage() {
  savedScrollPosition = window.scrollY || window.pageYOffset || 0;

  document.documentElement.style.overflow = "hidden";
  document.documentElement.style.height = "100%";

  document.body.classList.add("intro-playing");

  document.body.style.position = "fixed";
  document.body.style.top = `-${savedScrollPosition}px`;
  document.body.style.left = "0";
  document.body.style.right = "0";
  document.body.style.width = "100%";
  document.body.style.overflow = "hidden";
}

function unlockPage() {
  document.body.classList.remove("intro-playing");

  document.body.style.position = "";
  document.body.style.top = "";
  document.body.style.left = "";
  document.body.style.right = "";
  document.body.style.width = "";
  document.body.style.overflow = "";

  document.documentElement.style.overflow = "";
  document.documentElement.style.height = "";

  window.scrollTo(0, savedScrollPosition);
}

function closeIntro() {
  if (!intro || introClosed) return;

  introClosed = true;

  intro.classList.add("is-hidden");

  if (introVideo) {
    introVideo.pause();
  }

  unlockPage();
}

if (intro) {
  lockPage();

  intro.addEventListener("wheel", event => {
    event.preventDefault();
  }, { passive: false });

  intro.addEventListener("touchmove", event => {
    event.preventDefault();
  }, { passive: false });
}

enterSite?.addEventListener("click", closeIntro);
skipIntro?.addEventListener("click", closeIntro);

if (introVideo) {
  introVideo.muted = true;
  introVideo.autoplay = true;
  introVideo.playsInline = true;
  introVideo.controls = false;

  introVideo.addEventListener("canplay", () => {
    introVideo.classList.add("ready");
  });

  introVideo.addEventListener("ended", closeIntro);

  introVideo.addEventListener("error", () => {
    introVideo.classList.remove("ready");
  });

  const videoSource = introVideo.querySelector("source");

  if (videoSource) {
    introVideo.load();

    const playPromise = introVideo.play();

    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        // تبقى المقدمة ظاهرة حتى يختار الزائر الدخول.
      });
    }
  }
}

/* =================================
   MOBILE NAVIGATION
================================= */

const menuToggle = document.getElementById("menuToggle");
const nav = document.querySelector(".main-nav");

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("click", event => {
    if (
      nav.classList.contains("open") &&
      !nav.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {
      nav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });
}

/* =================================
   REVEAL ANIMATIONS
================================= */

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    });
  }, {
    threshold: 0.12
  });

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });
} else {
  revealElements.forEach(element => {
    element.classList.add("visible");
  });
}

/* =================================
   ANIMATED STATISTICS
================================= */

const countElements = document.querySelectorAll("[data-count]");

function animateCounter(element) {
  const target = Number(element.dataset.count);

  if (!Number.isFinite(target)) return;

  const duration = 1300;
  const startTime = performance.now();

  function updateCounter(currentTime) {
    const progress = Math.min(
      (currentTime - startTime) / duration,
      1
    );

    const easedProgress = 1 - Math.pow(1 - progress, 3);
    const currentValue = Math.floor(target * easedProgress);

    element.textContent = currentValue.toLocaleString("en-US");

    if (progress < 1) {
      requestAnimationFrame(updateCounter);
    } else {
      element.textContent = target.toLocaleString("en-US");
    }
  }

  requestAnimationFrame(updateCounter);
}

if ("IntersectionObserver" in window) {
  const countObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      animateCounter(entry.target);
      countObserver.unobserve(entry.target);
    });
  }, {
    threshold: 0.5
  });

  countElements.forEach(element => {
    countObserver.observe(element);
  });
} else {
  countElements.forEach(animateCounter);
}

/* =================================
   CONTACT FORM
================================= */

const form = document.getElementById("contactForm");
const toast = document.getElementById("toast");

let toastTimer;

if (form) {
  form.addEventListener("submit", event => {
    event.preventDefault();

    if (toast) {
      toast.classList.add("show");

      clearTimeout(toastTimer);

      toastTimer = setTimeout(() => {
        toast.classList.remove("show");
      }, 4200);
    }

    form.reset();
  });
}
