export class ServiceCard extends HTMLElement {
  static observedAttributes = ["title", "description", "icon"];

  connectedCallback() {
    this.render();
    this.initMouseTracking();
  }

  render() {
    const title = this.getAttribute("title");
    const description = this.getAttribute("description");
    const icon = this.getAttribute("icon");

    this.innerHTML = `
      <div class="relative overflow-hidden max-w-lg m-2 sm:m-4 rounded-xl
        border border-gray-200 dark:border-gray-700 shadow-2xl
        shadow-gray-100 dark:shadow-white/10">
        <div
          id="highlight"
          class="pointer-events-none blur-2xl rounded-full
          bg-linear-to-r from-blue-500 via-indigo-500 to-purple-500
          w-[300px] h-[300px] absolute z-0 transition-opacity duration-500
          mix-blend-lighten opacity-0"
          style="top: -150px; left: -150px;"
        ></div>
        <div class="flex items-center gap-10 p-8 hover:p-7.5 hover:m-0.5
          transition-all rounded-[10px] bg-white dark:bg-gray-900 z-10 relative">
          <div class="bg-gray-100 dark:bg-gray-700 rounded-full">
            <img src="${icon}" alt="" class="max-w-24 bg-white dark:bg-gray-900 rounded-full m-2" />
          </div>
          <div class="flex-1">
            <h3 class="font-bold">${title}</h3>
            <p class="text-sm mt-2">${description}</p>
          </div>
        </div>
      </div>
    `;
  }

  initMouseTracking() {
    const highlight = this.querySelector("#highlight");
    const card = this.querySelector("div"); // outer div

    // show on enter, hide on leave
    card.addEventListener("mouseenter", () => {
      highlight.style.opacity = "0.7";
    });

    card.addEventListener("mouseleave", () => {
      highlight.style.opacity = "0";
    });

    // track mouse position relative to the card
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left; // mouse x relative to card
      const y = e.clientY - rect.top; // mouse y relative to card

      // center the 300x300 highlight on the cursor
      highlight.style.left = `${x - 150}px`;
      highlight.style.top = `${y - 150}px`;
    });
  }

  disconnectedCallback() {
    // event listeners on child elements are garbage collected automatically
    // when the element is removed from DOM
  }
}

customElements.define("service-card", ServiceCard);
