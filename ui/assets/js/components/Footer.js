import {
  facebook_icon,
  twitter_icon,
  instagram_icon,
  linkedin_icon,
} from "/assets/js/assets.js";
import { logo } from "/assets/js/utils/logo.js";

export function Footer(theme) {
  const currentLogo = logo(theme);
  return `
  <div class="bg-slate-50 dark:bg-gray-900 pt-10 sm:pt-10 mt-20 sm:mt-40 px-4 sm:px-10 lg:px-24 xl:px-40">
     <!-- Footer Top -->
     <div class="flex justify-between lg:items-center max-lg:flex-col gap-10">
       <div class='space-y-5 text-sm text-gray-700 dark:text-gray-400'>
           <img src=${currentLogo} class="w-32 sm:w-44" alt="" />
           <p class="max-w-md">From strategy to execution, we craft digital solutions that move your business forward.</p>
           <ul class="flex gap-8">
             <li><a href="#hero" class="hover:text-primary">Home</a></li>
             <li><a href="#services" class="hover:text-primary">Services</a></li>
             <li><a href="#our-work" class="hover:text-primary">Our Work</a></li>
             <li><a href="#contact-us" class="hover:text-primary">Contact Us</a></li>
           </ul>
       </div>
       <div class="text-gray-600 dark:text-gray-400">
           <h3 class="font-semibold">Subscribe to our newsletter</h3>
           <p class="text-sm mt-2 mb-6">The latest news, articles, and resources, sent to your inboc weekly.</p>
           <div class="flex gap-2 text-sm">
              <input type="email" name="newsletter" pleaceholder="Enter your email"
                     class="w-full p-3 text-sm outline-none rounded dark:text-gray-200 bg-transparent border border-gray-300 dark:border-gray-500"
              />
              <button class="bg-primary text-white rounded px-6">Subscribe</button>
           </div>
       </div>
     </div>
     <hr class="border-gray-300 dark:border-gray-600 my-6" />

     <!-- Footer Bottom -->
     <div class="pb-6 text-sm text-gray-500 flex justify-center sm:justify-between gap-4 flex-wrap">
       <p>Copyright (c) ${new Date().getFullYear()} Sample Stamp. All Rights Reserved.</p>
       <div class="flex items-center justify-between gap-4">
         <img src=${facebook_icon} alt="" />
         <img src=${twitter_icon} alt="" />
         <img src=${instagram_icon} alt="" />
         <img src=${linkedin_icon} alt="" />
       </div>
     </div>
  </div>
  `;
}
