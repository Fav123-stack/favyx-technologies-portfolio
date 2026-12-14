/* FAVYX TECHNOLOGIES — site interactions
   Reconstructed from the original README's documented behavior:
   mobile navigation, current year, and inquiry form behavior.
*/
"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".nav-links");
  const year = document.querySelector("#year");
  const inquiryForm = document.querySelector("#inquiry");
  const feedback = document.querySelector("#form-feedback");
  const contactEmail = "uxuanafavour@gmail.com";

  if (year) year.textContent = String(new Date().getFullYear());

  const closeMenu = () => {
    if (!menuButton || !navigation) return;
    navigation.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
  };

  if (menuButton && navigation) {
    menuButton.setAttribute("aria-label", "Open navigation");
    menuButton.addEventListener("click", () => {
      const isOpen = navigation.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    });
    navigation.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", event => {
      if (event.key === "Escape") closeMenu();
    });
    document.addEventListener("click", event => {
      if (navigation.classList.contains("open") &&
          !navigation.contains(event.target) &&
          !menuButton.contains(event.target)) closeMenu();
    });
  }

  if (inquiryForm) {
    inquiryForm.addEventListener("submit", event => {
      event.preventDefault();
      if (!inquiryForm.reportValidity()) return;
      const data = new FormData(inquiryForm);
      const name = String(data.get("name") || "").trim();
      const senderEmail = String(data.get("email") || "").trim();
      const service = String(data.get("service") || "").trim();
      const message = String(data.get("message") || "").trim();
      const subject = encodeURIComponent(`Project inquiry from ${name || "website visitor"}`);
      const body = encodeURIComponent([
        "Hello FAVYX TECHNOLOGIES,", "",
        `Name: ${name}`,
        `Email: ${senderEmail}`,
        `Service: ${service}`, "",
        "Project details:", message
      ].join("\n"));
      if (feedback) feedback.textContent = "Your email app should open with the inquiry prepared. Review the details and press Send.";
      window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
    });
  }
});
