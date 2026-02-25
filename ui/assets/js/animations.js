// animations.js

// ── Lenis smooth scroll setup ────────────────────────────────
export function initLenis() {
  const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smooth: true,
  });

  // Hook Lenis into GSAP's ticker so ScrollTrigger stays in sync
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  return lenis;
}

// ── Navbar entrance animation ────────────────────────────────
export function animateNavbar(navbarEl) {
  gsap.from(navbarEl, {
    y: -80,
    opacity: 0,
    duration: 0.8,
    ease: "power3.out",
  });
}

// ── Hero section animation ───────────────────────────────────
export function animateHero(selector) {
  gsap.from(selector, {
    y: 40,
    opacity: 0,
    duration: 1,
    stagger: 0.15,
    ease: "power3.out",
    delay: 0.3,
  });
}

// ── Scroll triggered fade in ─────────────────────────────────
export function animateOnScroll(selector) {
  gsap.from(selector, {
    scrollTrigger: {
      trigger: selector,
      start: "top 85%",
    },
    y: 30,
    opacity: 0,
    duration: 0.8,
    stagger: 0.1,
    ease: "power2.out",
  });
}
