/* Mobile navigation toggle — the only JavaScript used on the page. */
(function () {
  "use strict";

  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("primary-navigation");

  if (!header || !toggle || !nav) return;

  var icon = toggle.querySelector("i");

  function setMenu(open) {
    header.classList.toggle("is-nav-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    if (icon) {
      icon.classList.toggle("fa-bars", !open);
      icon.classList.toggle("fa-xmark", open);
    }
  }

  toggle.addEventListener("click", function () {
    setMenu(toggle.getAttribute("aria-expanded") !== "true");
  });

  // Close the menu after choosing a link.
  nav.addEventListener("click", function (event) {
    if (event.target.closest("a")) setMenu(false);
  });

  // Close on Escape and return focus to the toggle.
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && header.classList.contains("is-nav-open")) {
      setMenu(false);
      toggle.focus();
    }
  });

  // Close when clicking outside the header.
  document.addEventListener("click", function (event) {
    if (header.classList.contains("is-nav-open") && !header.contains(event.target)) {
      setMenu(false);
    }
  });

  // Reset the menu when resizing back to the desktop layout.
  window.addEventListener("resize", function () {
    if (window.innerWidth > 991 && header.classList.contains("is-nav-open")) setMenu(false);
  });
})();
