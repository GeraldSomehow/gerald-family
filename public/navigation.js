"use strict";
(() => {
  if (window.location.pathname !== "/") return;
  const nav = document.getElementById("family-navigation");
  if (!nav) return;
  const links = Array.from(nav.querySelectorAll('a[href^="/#"]'));
  const sync = () => {
    for (const link of links) {
      if (link.getAttribute("href") === "/" + window.location.hash) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    }
  };
  window.addEventListener("hashchange", sync);
  sync();
})();
