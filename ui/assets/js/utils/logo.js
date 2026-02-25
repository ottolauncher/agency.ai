import { logo as logo_default, logo_dark } from "/assets/js/assets.js";
import store from "/assets/js/store.js";

export function logo(theme) {
  return theme === "dark" ? logo_dark : logo_default;
}
