
document.addEventListener("DOMContentLoaded", () => {

  // =====================================
  // EMAILJS CONFIGURATION
  // =====================================

  const EMAILJS_PUBLIC_KEY = "zeUeti74Fsc6XHFsZ";
  const EMAILJS_SERVICE_ID = "service_8zplh1f";
  const EMAILJS_TEMPLATE_ID = "template_0fhmbon";

  // AUTOMATIC COPYRIGHT YEAR
  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // =====================================
  // MOBILE MENU TOGGLE
  // =====================================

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

  // =====================================
  // CONTACT FORM - EMAILJS
  // =====================================

  const form = document.getElementById("contact-form");

  if (!form) return;

  const status = document.getElementById("form-status");
  const button = form.querySelector('button[type="submit"]');

  if (!button || !status) return;

  form.addEventListener("submit", async event => {

    event.preventDefault();

    if (!form.reportValidity()) return;

    const originalButton = button.innerHTML;

    button.disabled = true;
    button.textContent = "SENDING...";

    status.className = "form-status";
    status.textContent = "Sending your inquiry...";

    try {

      if (!window.emailjs) {
        throw new Error("Email service is unavailable. Please refresh and try again.");
      }

      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        form,
        {
          publicKey: EMAILJS_PUBLIC_KEY
        }
      );

      form.reset();

      status.className = "form-status success";
      status.textContent =
        "Thank you! Your inquiry has been sent successfully. We'll be in touch soon.";

    } catch (error) {

      console.error("EmailJS submission error:", error);

      status.className = "form-status error";
      status.textContent =
        "Sorry, we couldn't send your inquiry. Please try again or contact us directly.";

    } finally {

      button.disabled = false;
      button.innerHTML = originalButton;

    }

  });

});
