
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav-links");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const opened = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(opened));
    });
  }
  const form = document.querySelector("#lead-form");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const data = Object.fromEntries(new FormData(form).entries());
      const leads = JSON.parse(localStorage.getItem("vivaLeads") || "[]");
      leads.push({...data, enviadoEm: new Date().toISOString()});
      localStorage.setItem("vivaLeads", JSON.stringify(leads));
      document.querySelector("#form-success").classList.add("show");
      form.reset();
    });
  }
});
