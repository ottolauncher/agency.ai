import { initLenis, animateNavbar } from "./animations.js";
import { Navbar } from "/assets/js/components/NavBar.js";
import { Hero } from "/assets/js/components/Hero.js";
import { HomePage } from "/assets/js/components/HomePage.js";
import { TrustedBy } from "/assets/js/components/TrustedBy.js";
import { OurWork } from "/assets/js/components/OurWork.js";
import { Teams } from "/assets/js/components/Teams.js";
import { Services } from "/assets/js/components/Services.js";
import { ContactUs } from "/assets/js/components/ContactUs.js";
import { ServiceCard } from "/assets/js/components/ServiceCard.js";
import { Router } from "./Router.js";
import store from "/assets/js/store.js";

function initTheme() {
  const savedTheme = localStorage.getItem("theme");

  const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";

  const theme = savedTheme ?? systemTheme;
  store.set("theme", theme);
  document.documentElement.classList.toggle("dark", theme === "dark");
}

// ── Listen for system theme changes ─────────────────────────
function watchSystemTheme() {
  window
    .matchMedia("(prefers-color-scheme: dark)")
    .addEventListener("change", (e) => {
      // only follow system changes if user hasn't set a preference
      if (!localStorage.getItem("theme")) {
        const theme = e.matches ? "dark" : "light";
        store.set("theme", theme);
        document.documentElement.classList.toggle("dark", e.matches);
      }
    });
}

window.app = {
  Router,
};

window.addEventListener("DOMContentLoaded", async (e) => {
  try {
    initTheme();
    watchSystemTheme();

    // init smooth scroll globally
    // window.app.lenis = initLenis();

    // register ScrollTrigger plugin
    // gsap.registerPlugin(ScrollTrigger);
    app.Router.init();
  } catch (err) {
    console.error("App initialization failed: ", err);
    showErrorState(err);
  }
});

function showErrorState(error) {
  const preloader = document.getElementById("app-preloader");
  if (preloader) {
    preloader.innerHTML = `
      <div class="text-center">
        <svg class="mx-auto h-12 w-12 text-error" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
        </svg>
        <h3 class="mt-4 text-lg font-medium">Failed to Load</h3>
        <p class="mt-2 text-sm text-slate-600">${error.message}</p>
        <button onclick="location.reload()"
                class="mt-4 btn bg-primary text-white px-4 py-2 rounded-lg">
          Reload Page
        </button>
      </div>
    `;
  }
}
