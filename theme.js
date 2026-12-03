(function () {
  "use strict";

  const STORAGE_KEY = "veloaxis-theme";

  const savedTheme = localStorage.getItem(STORAGE_KEY);
  const systemPrefersLight = window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: light)").matches;

  let currentTheme = savedTheme ||
    (systemPrefersLight ? "light" : "dark");

  function applyTheme(theme) {
    currentTheme = theme;

    document.documentElement.setAttribute("data-theme", theme);

    const themeColor = document.querySelector(
      'meta[name="theme-color"]'
    );

    if (themeColor) {
      themeColor.setAttribute(
        "content",
        theme === "light" ? "#f5f6f8" : "#08090b"
      );
    }

    updateToggle();
  }

  function updateToggle() {
    const button = document.getElementById("themeToggle");

    if (!button) return;

    const isLight = currentTheme === "light";

    button.innerHTML = isLight
      ? '<span class="theme-icon">☾</span><span>Dark mode</span>'
      : '<span class="theme-icon">☀</span><span>Light mode</span>';

    button.setAttribute(
      "aria-label",
      isLight ? "Switch to dark mode" : "Switch to light mode"
    );

    button.setAttribute("aria-pressed", String(isLight));
  }

  function createThemeButton() {
    if (document.getElementById("themeToggle")) return;

    const nav = document.querySelector(".nav");
    const menuButton = document.getElementById("menuBtn");

    if (!nav) return;

    const button = document.createElement("button");

    button.id = "themeToggle";
    button.type = "button";
    button.className = "theme-toggle";

    button.addEventListener("click", function () {
      const nextTheme =
        currentTheme === "dark" ? "light" : "dark";

      localStorage.setItem(STORAGE_KEY, nextTheme);
      applyTheme(nextTheme);
    });

    if (menuButton && menuButton.parentNode === nav) {
      nav.insertBefore(button, menuButton);
    } else {
      nav.appendChild(button);
    }

    updateToggle();
  }

  function loadThemeStylesheet() {
    if (document.getElementById("veloaxis-theme-styles")) return;

    const stylesheet = document.createElement("link");

    stylesheet.id = "veloaxis-theme-styles";
    stylesheet.rel = "stylesheet";
    stylesheet.href = "/theme.css";

    document.head.appendChild(stylesheet);
  }

  function addFaqLink() {
    const navLinks = document.getElementById("navlinks");

    if (!navLinks) return;

    const existingFaq = Array.from(
      navLinks.querySelectorAll("a")
    ).some(function (link) {
      return link.textContent.trim().toLowerCase() === "faq";
    });

    if (!existingFaq) {
      const faqLink = document.createElement("a");

      faqLink.href = "#faq";
      faqLink.textContent = "FAQ";

      navLinks.appendChild(faqLink);
    }
  }

  function initialiseTheme() {
    applyTheme(currentTheme);
    loadThemeStylesheet();
    createThemeButton();
    addFaqLink();
  }

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      initialiseTheme
    );
  } else {
    initialiseTheme();
  }

})();
