import { ServiceTitle } from "/assets/js/components/Title.js";
import { ServiceCard } from "/assets/js/components/ServiceCard.js";
import {
  ads_icon,
  bgImage2,
  content_icon,
  marketing_icon,
  social_icon,
  work_mobile_app,
  work_dashboard_management,
  work_fitness_app,
} from "/assets/js/assets.js";

export class Services extends HTMLElement {
  async render() {
    const serviceData = [
      {
        title: "Advertising",
        description:
          "We turn bold ideas into powerful digital solutions that connect, engage...",
        icon: ads_icon,
      },
      {
        title: "Content marketing",
        description: "We help you execute your plan and deliver results.",
        icon: marketing_icon,
      },
      {
        title: "Content writing",
        description:
          "We help you cretae a marketing strategy that drives results.",
        icon: content_icon,
      },
      {
        title: "Social media",
        description:
          "We help you build a strong social media presence and engage with your audience.",
        icon: social_icon,
      },
    ];

    const title = {
      title: "How can we help?",
      description:
        "From strategy to execution, we craft digital solutions that move your business forward.",
    };

    this.innerHTML = `
    <div id="services" class="relative flex flex-col items-center gap-7 px-4 sm:px-12  lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white">
      <img src=${bgImage2} alt="" class="absolute -top-110 -left-70 -z-1 dark:hidden" />
      <div id="our-work" class="flex flex-col items-center
        gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30
        text-gray-700 dark:text-white">
           ${ServiceTitle(title)}
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          ${serviceData.map((s) => ServiceCard(s)).join("")}
      </div>
    </div>
    `;

    this.querySelectorAll(".service-card").forEach((c) => {
      const glow = c.querySelector(".card-glow");
      c.addEventListener("mouseenter", () => {
        glow.style.opacity = "0.7";
      });

      c.addEventListener("mouseleave", () => {
        glow.style.opacity = "0";
      });

      c.addEventListener("mousemove", (e) => {
        // get mouse position relative to the card
        const rect = c.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        // center the 300x300 glow on the cursor (equivalent to x-150, y-150)
        glow.style.left = `${x - 150}px`;
        glow.style.top = `${y - 150}px`;
      });
    });
  }
  connectedCallback() {
    this.render();
  }
  disconnectedCallback() {}
}
customElements.define("service-list", Services);
