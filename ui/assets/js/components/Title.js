// Title.js
export function ServiceTitle({ title, description, icon }) {
  return `
    <div class="flex flex-col items-center gap-4">
      <h2 class="text-3xl sm:text-5xl font-medium">${title}</h2>
      <p class="max-w-lg text-center text-gray-500 dark:text-white/75 mb-6">
        ${description}
      </p>
    </div>
  `;
}
