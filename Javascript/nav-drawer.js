document.addEventListener("DOMContentLoaded", function () {
  var menuToggle = document.querySelector(".menu-toggle");
  var sidebar = document.querySelector(".navbar");
  var overlay = document.querySelector(".nav-overlay");
  var navLinks = document.querySelectorAll(".topnav a");
  var mobileBreakpoint = window.matchMedia("(max-width: 768px)");

  if (!menuToggle || !sidebar || !overlay) {
    return;
  }

  function setOpenState(isOpen) {
    document.body.classList.toggle("nav-open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );
  }

  function closeDrawer() {
    setOpenState(false);
  }

  function toggleDrawer() {
    setOpenState(!document.body.classList.contains("nav-open"));
  }

  menuToggle.addEventListener("click", toggleDrawer);
  overlay.addEventListener("click", closeDrawer);

  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      if (mobileBreakpoint.matches) {
        closeDrawer();
      }
    });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeDrawer();
    }
  });

  mobileBreakpoint.addEventListener("change", function (event) {
    if (!event.matches) {
      closeDrawer();
    }
  });

  closeDrawer();
});
