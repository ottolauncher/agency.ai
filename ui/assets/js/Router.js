import { Routes } from "./Routes.js";

export const Router = {
  currentRoute: null,
  isNavigating: false,
  init: () => {
    window.addEventListener("popstate", (e) => {
      const path = e.state?.path || location.pathname + location.search;
      Router.go(path, false);
    });

    window.addEventListener("navigate", (e) => {
      Router.go(e.detail.path);
    });

    Router.go(location.pathname + location.search);
  },

  go: (route, addToHistory = true) => {
    if (addToHistory) history.pushState({ path: route }, "", route);

    const routePath = route.includes("?") ? route.split("?")[0] : route;

    const root = document.querySelector("#root");
    root.innerHTML = "";

    let matchedRoute = null;
    let pageElement = null;
    let matched = false;

    for (const r of Routes) {
      if (typeof r.path === "string" && r.path === routePath) {
        matchedRoute = r;
        pageElement = new r.component();
        break;
      } else if (r.path instanceof RegExp) {
        const match = r.path.exec(routePath);
        if (match) {
          matched = true;
          matchedRoute = r;
          pageElement = new r.component();
          pageElement.params = match.slice(1);
          break;
        }
      }
    }

    if (!matchedRoute) {
      root.innerHTML = "<h1>404 - Not Found</h1>";
      return;
    }

    if (pageElement === null) {
      pageElement = document.createElement("h1");
      pageElement.textContent = "Page not found";
    } else {
      const root = document.querySelector("#root");
      root.innerHTML = "";
      root.appendChild(pageElement);
    }

    Router.currentRoute = matchedRoute;
  },
};
