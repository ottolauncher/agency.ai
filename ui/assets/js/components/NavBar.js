import {
  arrow_icon,
  close_icon,
  menu_icon_dark,
  menu_icon,
  sun_icon,
  moon_icon,
} from "/assets/js/assets.js";
import store from "/assets/js/store.js";
import { logo } from "/assets/js/utils/logo.js";
import { animateNavbar } from "/assets/js/animations.js";

export class Navbar extends HTMLElement {
  constructor() {
    super();
    this.initialized = false;
  }

  toggleSidebar() {
    store.set("sidebarOpen", !store.get("sidebarOpen"));
  }

  resetTheme() {
    localStorage.removeItem("theme");
    const systemTheme = window.matchMedia("(prefers-color-scheme: dark)")
      .matches
      ? "dark"
      : "light";
    store.set("theme", systemTheme);
    document.documentElement.classList.toggle("dark", systemTheme === "dark");
  }

  toggleTheme() {
    const next = store.get("theme") === "light" ? "dark" : "light";
    store.set("theme", next);
    localStorage.setItem("theme", next);
    document.documentElement.classList.toggle("dark", next === "dark");
  }

  async render() {
    const theme = store.get("theme");
    const sidebarOpen = store.get("sidebarOpen");

    const currentLogo = logo(this.getAttribute("theme"));

    const menu_icon_set =
      store.get("theme") === "light" ? menu_icon : menu_icon_dark;

    const themeIcon = store.get("theme") === "light" ? moon_icon : sun_icon;

    const navDrawer = !sidebarOpen ? "w-60 pl-10" : "w-0 overflow-hidden";

    if (!this.initialized) {
      this.innerHTML = `
    <div class="flex justify-between items-center px-4 sm:px-12
      lg:px-24 xl:px-40 py-4 sticky top-0 z-20 backdrop-blur-xl font-medium
      bg-white/50 dark:bg-gray-900/70">
     <img src=${currentLogo} alt="Agency.AI - Logo" class="w-32 sm:w-40" />
     <div class="fixed top-0 bottom-0 right-0 ${navDrawer} pt-20 min-h-screen
        h-full flex-col bg-primary text-white  sm:relative sm:top-auto sm:bottom-auto
        sm:right-auto sm:w-auto sm:pl-0 sm:min-h-0 sm:h-auto sm:flex-row
        sm:bg-transparent sm:text-gray-700 sm:pt-0  dark:sm:text-white flex items-center
        gap-5 transition-all"
        id="nav-drawer"
     >
     <img src="${close_icon}"
       alt="close-icon"
       id="sidebar-toggle"
       class="w-5 absolute right-4 top-4 sm:hidden"
     />
       <a href="#" class="sm:hover:border-b">Home</a>
       <a href="#services" class="sm:hover:border-b">Services</a>
       <a href="#our-work" class="sm:hover:border-b">Our Work</a>
       <a href="#contact-us" class="sm:hover:border-b">Contact Us</a>
    </div>

    <div class="flex items-center gap-2 sm:gap-4">
      <button id="theme-toggle" class="cursor-pointer">
          <img id="theme-icon" src="${themeIcon}" class="size-8.5 p-1.5 border border-gray-500 text-gray-500 rounded-full" alt="toggle theme" />
      </button>
      <img src="${menu_icon_set}" alt="menu_icon" id="menu-toggle" class="w-8 sm:hidden" />
         <a class="hidden sm:flex items-center gap-2
            bg-primary text-white px-6 py-2 rounded-full
            cursor-pointer hover:scale-105 transition-all
            "
            href="#contact-us"
         >
            Connect <img src="${arrow_icon}" class="w-3.5" alt="" />
         </a>
    </div>
    `;

      this.querySelector("#sidebar-toggle").addEventListener("click", () =>
        this.toggleSidebar(),
      );

      this.querySelector("#menu-toggle").addEventListener("click", () =>
        this.toggleSidebar(),
      );

      this.querySelector("#theme-toggle").addEventListener("click", () =>
        this.toggleTheme(),
      );

      this.initialized = true;

      // animate navbar entrance after it's in the DOM
      animateNavbar(this.querySelector("div"));
    }

    const drawer = this.querySelector("#nav-drawer");
    if (sidebarOpen) {
      drawer.classList.remove("w-0", "pl-0", "overflow-hidden");
      drawer.classList.add("w-60", "pl-10");
    } else {
      drawer.classList.remove("w-60", "pl-10");
      drawer.classList.add("w-0", "pl-0", "overflow-hidden");
    }
  }
  connectedCallback() {
    this.render();
  }
  disconnectedCallback() {}
}

customElements.define("nav-bar", Navbar);
