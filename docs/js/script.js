
/* =========================================
PORTFÓLIO - SCRIPT SENIOR CLEAN
========================================= */

/* =========================
MENU ACTIVE ON SCROLL (OTIMIZADO)
========================= */

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 200;

    if (window.scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");

    if (link.getAttribute("href").includes(current)) {
      link.classList.add("active");
    }
  });
});


/* =========================
HEADER SCROLL EFFECT (CLEAN)
========================= */

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {
  if (!header) return;
  header.classList.toggle("header-scrolled", window.scrollY > 50);
});


/* =========================
SCROLL REVEAL (SENIOR - INTERSECTION OBSERVER)
========================= */

const revealElements = document.querySelectorAll(
  ".hero-left, .hero-right, .about-content, .skills-box, .project-card, .featured-project, .contact-card"
);

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("reveal-active");
    }
  });
}, {
  threshold: 0.15
});

revealElements.forEach((el) => observer.observe(el));


/* =========================
TYPEWRITER (OTIMIZADO)
========================= */

const typingElement = document.querySelector(".hero-subtitle");

if (typingElement) {

  const words = [
    "Desenvolvedora Web",
    "Suporte Técnico",
      

  ];

  let wordIndex = 0;
  let letterIndex = 0;
  let isDeleting = false;

  function typeEffect() {

    const currentWord = words[wordIndex];

    if (isDeleting) {
      letterIndex--;
    } else {
      letterIndex++;
    }

    typingElement.textContent = currentWord.substring(0, letterIndex);

    let speed = isDeleting ? 50 : 90;

    if (!isDeleting && letterIndex === currentWord.length) {
      speed = 1200;
      isDeleting = true;
    }

    if (isDeleting && letterIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      speed = 300;
    }

    setTimeout(typeEffect, speed);
  }

  typeEffect();
}


/* =========================
CUSTOM CURSOR (SENIOR VERSION)
========================= */

const cursor = document.querySelector(".custom-cursor");

if (cursor) {
  document.addEventListener("mousemove", (e) => {
    cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
  });
}


/* Navegação da galeria em telas pequenas */
const projectGallery = document.getElementById("projectsGallery");
const galleryControls = document.querySelector(".project-gallery-controls");

if (projectGallery && galleryControls) {
  const cards = projectGallery.querySelectorAll(".project-card");
  const [previousButton, nextButton] = galleryControls.querySelectorAll("button");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (cards.length > 1) {
    projectGallery.classList.add("is-scrollable");
    galleryControls.hidden = false;

    function updateGalleryControls() {
      const maxScroll = projectGallery.scrollWidth - projectGallery.clientWidth;
      previousButton.disabled = projectGallery.scrollLeft <= 1;
      nextButton.disabled = projectGallery.scrollLeft >= maxScroll - 1;
    }

    galleryControls.addEventListener("click", (event) => {
      const button = event.target.closest("[data-project-step]");
      if (!button) return;

      const stepWidth = cards[1].getBoundingClientRect().left - cards[0].getBoundingClientRect().left;
      const currentIndex = Math.round(projectGallery.scrollLeft / stepWidth);
      const nextIndex = currentIndex + Number(button.dataset.projectStep);

      projectGallery.scrollTo({
        left: nextIndex * stepWidth,
        behavior: reducedMotion.matches ? "instant" : "smooth"
      });
    });

    projectGallery.addEventListener("scroll", updateGalleryControls, { passive: true });
    window.addEventListener("resize", updateGalleryControls);
    updateGalleryControls();
  }
}

/* Botão Flutuante */
const btn = document.querySelector(".floating-btn");
const footer = document.querySelector("footer");

if (btn && footer) {
  const observer = new IntersectionObserver((entries) => {
    const entry = entries[0];

    if (entry.isIntersecting) {
      btn.classList.remove("show"); // esconde no footer
    } else {
      if (window.scrollY > 300) {
        btn.classList.add("show"); // mostra fora do footer
      }
    }
  });

  observer.observe(footer);

  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      btn.classList.add("show");
    } else {
      btn.classList.remove("show");
    }
  });

  btn.addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}
