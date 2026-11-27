// Shared JavaScript for navigation, theme, project filtering and form validation.
document.addEventListener("DOMContentLoaded", () => {
  // 1. Keep the footer year current.
  document.querySelectorAll("[data-year]").forEach((element) => {
    element.textContent = new Date().getFullYear();
  });

  // 2. Accessible mobile navigation.
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".site-nav");
  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      const isOpen = navigation.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.textContent = isOpen ? "Close" : "Menu";
    });
  }

  // 3. Light/dark theme toggle.
  const themeButton = document.querySelector(".theme-toggle");
  if (themeButton) {
    themeButton.addEventListener("click", () => {
      const isLight = document.documentElement.classList.toggle("light-theme");
      themeButton.setAttribute("aria-label", isLight ? "Switch to dark theme" : "Switch to light theme");
      themeButton.textContent = isLight ? "☾" : "☼";
    });
  }

  // 4. Project category filtering.
  const filterButtons = document.querySelectorAll(".filter-button");
  const projectCards = document.querySelectorAll(".project-card[data-category]");
  const filterStatus = document.querySelector("#filter-status");
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selected = button.dataset.filter;
      filterButtons.forEach((item) => {
        const active = item === button;
        item.classList.toggle("active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      let visibleCount = 0;
      projectCards.forEach((card) => {
        const show = selected === "all" || card.dataset.category === selected;
        card.hidden = !show;
        if (show) visibleCount++;
      });
      if (filterStatus) filterStatus.textContent = `${visibleCount} projects shown.`;
    });
  });

  // 5. Client-side contact form validation (does not send or store data).
  const form = document.querySelector("#contact-form");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const fields = {
        name: document.querySelector("#name"),
        email: document.querySelector("#email"),
        message: document.querySelector("#message")
      };
      const errors = {
        name: document.querySelector("#name-error"),
        email: document.querySelector("#email-error"),
        message: document.querySelector("#message-error")
      };
      const status = document.querySelector("#form-status");
      Object.values(errors).forEach((node) => node.textContent = "");
      status.textContent = "";

      let valid = true;
      if (fields.name.value.trim().length < 2) {
        errors.name.textContent = "Please enter at least 2 characters.";
        valid = false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.value.trim())) {
        errors.email.textContent = "Please enter a valid email address.";
        valid = false;
      }
      if (fields.message.value.trim().length < 10) {
        errors.message.textContent = "Please enter at least 10 characters.";
        valid = false;
      }
      if (valid) {
        status.textContent = "Your entries are valid. This demo form does not send messages.";
        form.reset();
      } else {
        status.textContent = "Please correct the highlighted fields.";
      }
    });
  }
});
