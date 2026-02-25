import { ServiceTitle } from "/assets/js/components/Title.js";
import { teamData } from "/assets/js/assets.js";

export class Teams extends HTMLElement {
  async render() {
    const teamTitle = {
      title: "Meet the team",
      description:
        "A passionate team of digital experts dedicated to your brands sucess.",
    };

    this.innerHTML = `
    <div class="flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24
    xl:px-40 pt-30 text-gray-800 dark:text-white">
           ${ServiceTitle(teamTitle)}
           <div class="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5">
             ${teamData
               .map(
                 (t) =>
                   `<div class="flex max-sm:flex-col items-center gap-5 p-4 rounded-xl border
                         border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-900
                         shadow-xl shadow-gray-100 dark:shadow-white/5 hover:scale-103
                         transition-all duration-400"
                   >
                         <img src="${t.image}" class="w-12 h-12 rounded-xl" alt="${t.name}" />
                         <div class="flex-1">
                         <h3 class="font-bold text-sm">${t.name}</h3>
                         <p class="text-xs opacity-60 w-5/6">${t.title}</p>
                         </div>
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

customElements.define("team-list", Teams);
