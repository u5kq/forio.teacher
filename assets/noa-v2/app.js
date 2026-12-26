/**
 * NOA v2 foundation
 * Entry point only. Feature modules will be added in later steps.
 */
const year = document.querySelector("#year");
if (year) year.textContent = String(new Date().getFullYear());

// Keep navigation feedback local to the shell until real routes are introduced.
document.querySelectorAll(".nav-link, .mobile-nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    const target = link.getAttribute("href");
    if (!target || !target.startsWith("#")) return;
    document.querySelectorAll(".nav-link, .mobile-nav-link").forEach((item) => {
      item.classList.toggle("is-active", item.getAttribute("href") === target);
    });
  });
});
