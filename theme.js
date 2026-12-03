
(function () {
  const KEY = "veloaxis-theme";
  const root = document.documentElement;

  const saved = localStorage.getItem(KEY);
  const preferred = window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: light)").matches
      ? "light"
      : "dark";

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    localStorage.setItem(KEY, theme);

    const button = document.getElementById("velo-theme-toggle");
    if (button) {
      button.textContent = theme === "dark"
        ? "☀️ Light mode"
        : "🌙 Dark mode";
      button.setAttribute(
        "aria-label",
        theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
      );
    }
  }

  const stylesheet = document.createElement("link");
  stylesheet.rel = "stylesheet";
  stylesheet.href = "/theme.css";
  document.head.appendChild(stylesheet);

  applyTheme(saved || preferred);

  function addToggle() {
    if (document.getElementById("velo-theme-toggle")) return;

    const button = document.createElement("button");
    button.id = "velo-theme-toggle";
    button.type = "button";

    button.addEventListener("click", function () {
      const current = root.getAttribute("data-theme");
      applyTheme(current === "dark" ? "light" : "dark");
    });

    const nav = document.querySelector("nav, header");
    if (nav) {
      nav.appendChild(button);
    } else {
      button.style.position = "fixed";
      button.style.top = "15px";
      button.style.right = "15px";
      document.body.appendChild(button);
    }

    applyTheme(root.getAttribute("data-theme") || "dark");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", addToggle);
  } else {
    addToggle();
  }
})();
