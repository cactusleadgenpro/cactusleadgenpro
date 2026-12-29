
document.addEventListener("DOMContentLoaded", () => {

  // AUTOMATIC COPYRIGHT YEAR
  const year = document.getElementById("year");
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // MOBILE MENU TOGGLE
  const menu = document.querySelector(".menu-button");
  const nav = document.querySelector(".navigation");

  if (menu && nav) {
    menu.addEventListener("click", () => {
      const open = nav.classList.toggle("open");

      menu.setAttribute("aria-expanded", String(open));
      menu.textContent = open ? "×" : "☰";
    });

    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        menu.setAttribute("aria-expanded", "false");
        menu.textContent = "☰";
      });
    });
  }

  // CONTACT FORM SUBMISSION
  const form = document.getElementById("contact-form");
  if (!form) return;

  const status = document.getElementById("form-status");

  form.addEventListener("submit", async event => {
    event.preventDefault();

    const button = form.querySelector('button[type="submit"]');
    if (!button || !status) return;

    const original = button.innerHTML;

    button.disabled = true;
    button.textContent = "SENDING...";

    status.className = "form-status";
    status.textContent = "Sending your inquiry...";

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(
          Object.fromEntries(new FormData(form).entries())
        )
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || "Unable to send your inquiry."
        );
      }

      form.reset();

      status.className = "form-status success";
      status.textContent =
        "Thank you! Your inquiry has been sent. We'll be in touch soon.";

    } catch (error) {
      status.className = "form-status error";
      status.textContent =
        error.message || "Something went wrong. Please try again.";

    } finally {
      button.disabled = false;
      button.innerHTML = original;
    }
  });

});
