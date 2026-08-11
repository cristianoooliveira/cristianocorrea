// ==========================================================================
// Menu mobile
// ==========================================================================
const navToggle = document.getElementById("navToggle");
const mobileMenu = document.getElementById("mobileMenu");

if (navToggle && mobileMenu) {
  navToggle.addEventListener("click", () => {
    const isOpen = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Abrir menu" : "Fechar menu");
    mobileMenu.classList.toggle("is-open", !isOpen);
  });

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Abrir menu");
      mobileMenu.classList.remove("is-open");
    });
  });
}

// ==========================================================================
// Reveal-on-scroll
// ==========================================================================
const revealTargets = document.querySelectorAll(".gitlog__item, .reveal");

if ("IntersectionObserver" in window && revealTargets.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
  );

  revealTargets.forEach((el) => observer.observe(el));
} else {
  revealTargets.forEach((el) => el.classList.add("is-visible"));
}

// ==========================================================================
// Nav background on scroll (kept subtle, already translucent by default)
// ==========================================================================
const nav = document.getElementById("nav");
if (nav) {
  const onScroll = () => {
    nav.style.borderBottomColor = window.scrollY > 8
      ? "rgba(255,255,255,0.14)"
      : "rgba(255,255,255,0.09)";
  };
  document.addEventListener("scroll", onScroll, { passive: true });
}
