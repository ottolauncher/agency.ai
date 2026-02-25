export function ServiceCard({ title, description, icon }) {
  return `
  <div class="service-card relative overflow-hidden max-w-lg m-2
    sm:m-4 rounded-xl border border-gray-200
    dark:border-gray-700 shadow-2xl shadow-gray-100
    dark:shadow-white/10">
    <div class="card-glow pointer-events-none blur-2xl
      rounded-full bg-linear-to-r from-blue-500
      via-indigo-500 to-purple-500 w-[300px] h-[300px]
      absolute z-0 transition-all duration-300 mix-blend-lighten
      opacity-70"
      style="top: -150px; left: -150px;">
    </div>
    <div class="flex items-center gap-10 p-8 hover:p-7.5 hover:m-0.5
      transition-all rounded-[10px] bg-white dark:bg-gray-900 z-10 relative">
      <div class="bg-gray-100 dark:bg-gray-700 rounded-full">
        <img src=${icon} alt="" class="max-w-24 bg-white dark:bg-gray-900 rounded-full m-2" />
      </div>
      <div class="flex-1">
        <h3 class="font-bold">${title}</h3>
        <p class="text-sm mt-2">${description}</p>
      </div>
    </div>
  </div>
  `;
}
