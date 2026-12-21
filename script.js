
document.addEventListener("DOMContentLoaded", () => {

  // Automatic copyright year
  const copyright = document.querySelector(".copyright");

  if (copyright) {
    copyright.textContent =
      `© ${new Date().getFullYear()} DRISS NOIR. ALL RIGHTS RESERVED.`;
  }

  // Active navigation
  const links = document.querySelectorAll(".navigation a");

  const sections = document.querySelectorAll(
    ".hero, .content-section"
  );

  function updateNavigation() {
    let currentSection = "home";

    sections.forEach(section => {
      const position = section.getBoundingClientRect().top;

      if (position <= 180) {
        currentSection = section.id;
      }
    });

    links.forEach(link => {
      const active = link.getAttribute("href") === `#${currentSection}`;

      link.style.color = active ? "#F3F1ED" : "#777777";
    });
  }

  window.addEventListener("scroll", updateNavigation);

  updateNavigation();

});
