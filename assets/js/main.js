// Theme toggle: remembers the choice in this browser, otherwise follows the system setting.
(function () {
  var root = document.documentElement;
  var toggle = document.querySelector(".theme-toggle");

  function label() {
    var dark = root.dataset.theme === "dark";
    toggle.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
  }

  if (toggle) {
    label();
    toggle.addEventListener("click", function () {
      root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
      try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
      label();
    });
  }
})();

// Mobile menu: opens and closes the nav links, and closes after a link is chosen.
(function () {
  var button = document.querySelector(".nav-toggle");
  var links = document.getElementById("nav-links");
  if (!button || !links) return;

  function setOpen(open) {
    links.classList.toggle("open", open);
    button.setAttribute("aria-expanded", String(open));
    button.querySelector(".visually-hidden").textContent = open ? "Close menu" : "Open menu";
  }

  button.addEventListener("click", function () {
    setOpen(button.getAttribute("aria-expanded") !== "true");
  });

  links.addEventListener("click", function (event) {
    if (event.target.closest("a")) setOpen(false);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") setOpen(false);
  });
})();
