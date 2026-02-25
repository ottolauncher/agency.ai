import { ServiceTitle } from "/assets/js/components/Title.js";
import {
  work_mobile_app,
  work_dashboard_management,
  work_fitness_app,
} from "/assets/js/assets.js";

export class OurWork extends HTMLElement {
  async render() {
    const workData = [
      {
        title: "Mobile app marketing",
        description:
          "We turn bold ideas into powerful digital solutions that connect, engage...",
        image: work_mobile_app,
      },
      {
        title: "Dashboard management",
        description: "We help you execute your plan and deliver results.",
        image: work_dashboard_management,
      },
      {
        title: "Fitness app promotion",
        description:
          "We help you create a marketing strategy that drives results.",
        image: work_fitness_app,
      },
    ];

    const workTitle = {
      title: "Our latest work",
      description:
        "From strategy to execution, we craft digital solutions that move your business forward.",
    };

    this.innerHTML = `
      <div id="our-work" class="flex flex-col items-center
            gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30
            text-gray-700 dark:text-white">
               ${ServiceTitle(workTitle)}
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              ${workData
                .map(
                  (w) =>
                    `<div class="hover:scale-102 duration-500 transition-all cursor-pointer">
                     <img src="${w.image}" class="w-full rounded-xl" alt="" />
                     <h3 class="mt-3 mb-2 text-lg font-semibold">${w.title}</h3>
                     <p class="text-sm opacity-60 w-5/6">${w.description}</p>
                  </div>`,
                )
                .join("")}
          </div>
      </div>
        `;
  }

  connectedCallback() {
    this.render();
  }
}

customElements.define("our-works", OurWork);
