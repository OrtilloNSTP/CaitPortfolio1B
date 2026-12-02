const navbar = document.querySelector(".navbar");
const navLinks = document.querySelector(".nav-links");
const main = document.querySelector("main");

if (main && !main.id) {
  main.id = "main-content";
}

if (!document.querySelector(".skip-link")) {
  const skipLink = document.createElement("a");
  skipLink.className = "skip-link";
  skipLink.href = "#main-content";
  skipLink.textContent = "Skip to main content";
  document.body.prepend(skipLink);
}

if (navbar && navLinks) {
  let menuToggle = navbar.querySelector(".menu-toggle");

  if (!menuToggle) {
    menuToggle = document.createElement("button");
    menuToggle.type = "button";
    menuToggle.className = "menu-toggle";
    menuToggle.setAttribute("aria-label", "Open navigation menu");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-controls", "primary-navigation");
    menuToggle.innerHTML = '<span aria-hidden="true">☰</span>';
    navbar.insertBefore(menuToggle, navLinks);
  }

  navLinks.id = "primary-navigation";

  const closeMenu = () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navLinks.classList.contains("open")) {
      closeMenu();
      menuToggle.focus();
    }
  });
}

const currentFile = (window.location.pathname.split("/").pop() || "index.html").toLower();
document.querySelectorAll(".nav-links a").forEach((link) => {
  const linkFile = (link.getAttribute("href") || "").split("#")[0].toLower();
  if (linkFile === currentFile) {
    link.classList.add("active");
    link.setAttribute("aria-current", "page");
  } else {
    link.classList.remove("active");
    link.removeAttribute("aria-current");
  }
});
