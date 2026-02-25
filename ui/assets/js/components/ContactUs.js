import { ServiceTitle } from "/assets/js/components/Title.js";
import { person_icon, email_icon, arrow_icon } from "/assets/js/assets.js";

export class ContactUs extends HTMLElement {
  async render() {
    const title = {
      title: "Reach out to us",
      description:
        "Ready to grow your brand? Let's connect and build something exceptional together.",
    };

    this.innerHTML = `
    <div id="contact-us" class="relative flex flex-col items-center gap-7 px-4 sm:px-12  lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white">
      ${ServiceTitle(title)}
      <form class="grid sm:grid-cols-2 gap-3 sm:gap-5 max-w-2xl w-full">
            <div class="flex flex-col">
               <label for="id-name" class="mb-2 text-sm font-medium"> Your name </label>
               <div class="flex pl-3 rounded-lg border border-gray-300 dark:border-gray-600">
                 <img src=${person_icon} alt="" />
                 <input type="text"
                        name="name"
                        placeholder="Enter your name"
                        id="id-name"
                        class="w-full p-3 text-sm outline-none"
                        required
                 />
               </div>
            </div>
            <div class="flex flex-col">
               <label for="id-email"
                      class="mb-2 text-sm font-medium"
               > Email id </label>
               <div class="flex pl-3 rounded-lg border border-gray-300 dark:border-gray-600"
                   <img src=${email_icon} alt="" />
                   <input type="email"
                          placeholder="Enter your email"
                          name="email"
                          id="id-email"
                          class="w-full p-3 text-sm outline-none"
                          required

                   />
                </div>
            </div>
          <div class="flex flex-col sm:col-span-2">
               <label for="id-message"
                      class="mb-2 text-sm font-medium"
               >Message</label>
               <textarea placeholder="Enter your message"
                         name="message"
                         id="id-message"
                         rows={8}
                         class="w-full p-3 text-sm outline-none rounded-lg border borer-gray-300 dark:border-gray-600"
                         required
               ></textarea>
          </div>
          <button type="submit"
            class="w-max flex gap-2 bg-primary text-white
            text-sm px-10 py-3 rounded-full cursor-pointer hover:scale-103
            transition-all"
          >Submit <img src=${arrow_icon} alt="" class="w-3.5" /></button>
      </form>
    </div>
    `;
  }
  connectedCallback() {
    this.render();
  }
}

customElements.define("contact-us", ContactUs);
