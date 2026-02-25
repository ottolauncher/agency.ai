import store from "/assets/js/store.js";
import { animateOnScroll } from "/assets/js/animations.js";
import { Footer } from "/assets/js/components/Footer.js";

export class HomePage extends HTMLElement {
  constructor() {
    super();
    this.unsubscribers = [];
  }

  async render() {
    this.innerHTML = "";

    const navbar = document.createElement("nav-bar");
    navbar.setAttribute("theme", store.get("theme"));
    this.appendChild(navbar);

    const hero = document.createElement("hero-section");
    this.appendChild(hero);

    const trustedBy = document.createElement("trusted-by");
    this.appendChild(trustedBy);

    const services = document.createElement("service-list");
    this.appendChild(services);

    const works = document.createElement("our-works");
    this.appendChild(works);

    const teams = document.createElement("team-list");
    this.appendChild(teams);

    const contacts = document.createElement("contact-us");
    this.appendChild(contacts);

    const footer = document.createElement("footer");
    footer.innerHTML = Footer(navbar.getAttribute("theme"));
    this.appendChild(footer);

    // Custom Cursor Ring
    const ring = document.createElement("div");
    ring.className = [
      "fixed",
      "top-0",
      "left-0",
      "h-10",
      "w-10",
      "rounded-full",
      "border",
      "border-primary",
      "pointer-events-none",
      "z-10",
    ].join(" ");
    ring.style.transition = "transform 0.1s ease-out";

    // Custom Cursor Dot
    const dot = document.createElement("div");
    dot.className = [
      "fixed",
      "top-0",
      "left-0",
      "h-3",
      "w-3",
      "rounded-full",
      "border",
      "border-primary",
      "pointer-events-none",
      "z-9",
    ].join(" ");

    this.appendChild(ring);
    this.appendChild(dot);

    this.initCursor(ring, dot);
  }

  initCursor(ring, dot) {
    // rings lags slightly behind for a smooth feel
    let ringX = 0,
      ringY = 0;
    let dotX = 0,
      dotY = 0;
    let animationID = null;

    document.addEventListener("mousemove", (e) => {
      dotX = e.clientX;
      dotY = e.clientY;
    });

    // animate ring with lerp (linear interpolation) for lag effect
    const animate = () => {
      // lerp - ring catches up to dot position smoothly
      ringX += (dotX - ringX) * 0.15;
      ringY += (dotY - ringY) * 0.15;

      // Offset by half the element size to center on cursor
      // ring.style.transform = `translate(${ringX - 20}px, ${ringY - 20}px)`;
      // dot.style.transform = `translate(${dotX - 6}px, ${dotY - 6}px)`;

      // Offset by half the element size to center on cursori using translate3d
      ring.style.transform = `translate3d(${ringX - 20}px, ${ringY - 20}px, 0)`;
      dot.style.transform = `translate3d(${dotX - 6}px, ${dotY - 6}px, 0)`;

      animationID = requestAnimationFrame(animate);
    };

    animate();

    // cleanup when component is removed
    this._cancelCursor = () => cancelAnimationFrame(animationID);
  }

  connectedCallback() {
    // apply theme on initial load
    document.documentElement.classList.toggle(
      "dark",
      store.get("theme") === "dark",
    );
    this.unsubscribers.push(
      store.subscribe("theme", () => this.render()),
      store.subscribe("sidebarOpen", () => this.render()),
    );
    this.render();
    // wait one frame for DOM to settle then animate
    requestAnimationFrame(() => {
      animateOnScroll(".hero-text");
      animateOnScroll(".service-card");
    });
  }
  deconnectedCallback() {
    // cancel animation loop when page unmounts
    if (this._cancelCursor) this._cancelCursor();

    // cleanup subscriptions whene element is removed
    this.unsubscribers.forEach((unsub) => unsub());
  }
}

customElements.define("home-page", HomePage);
