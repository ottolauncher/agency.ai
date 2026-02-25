import { group_profile, hero_img, bgImage1} from "/assets/js/assets.js";

export class Hero extends HTMLElement {
  async render() {
    this.innerHTML = `
    <div id="hero" class="hero-text flex flex-col items-center gap-6 py-20 px-4 sm:px-12
      lg:px-24 xl:px-40 text-center w-full overflow-hidden text-gray-700 dark:text-white"
    >
      <div class="inline-flex items-center gap-2 border border-gray-300 p-1.5 pr-4 rounded-full">
        <img src="${group_profile}" alt="group-profile" class="w-20" />
        <p class="text-xs font-medium">Trusted by 10k+ people</p>
      </div>

      <h1 class="text-4xl sm:text-5xl md:text-6xl xl:text-[84px] font-medium xl:leading-[95px] max-w-5xl">Turning imagination into <span class="bg-gradient-to-r from-[#5044E5] to-[#4d8CEA] bg-clip-text text-transparent">digital</span> impact.</h1>
      <p class="text-sm sm:text-lg font-medium text-gray-500 dark:text-white/75 max-w-4/5 sm:max-w-lg pb-3">Creating meaningful connections and turning big ideas into interactive digital experiences.</p>

      <div class="relative">
         <img src="${hero_img}" alt="" class="w-full max-w-6xl" />
         <img src="${bgImage1}" alt="" class="absolute -top-40 -right-40 sm:-top-100 sm:-right-70 -z-1 dark:hidden" />
      </div>
    </div>
    `;
  }
  connectedCallback() {
    this.render();
  }
  disconnectedCallback() {}
}

customElements.define("hero-section", Hero);
