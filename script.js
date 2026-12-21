
document.addEventListener("DOMContentLoaded", () => {

  // =====================================
  // DRISS NOIR — INTERACTIVE EXPERIENCE
  // BEYOND THE VISIBLE.
  // =====================================


  // 01. PRELOADER
  const preloader = document.getElementById("preloader");

  window.addEventListener("load", () => {
    if (preloader) {
      preloader.classList.add("hidden");
    }
  });

  // Fallback in case loading takes too long
  setTimeout(() => {
    if (preloader) {
      preloader.classList.add("hidden");
    }
  }, 3500);


  // 02. MOBILE NAVIGATION
  const menuToggle = document.getElementById("menuToggle");
  const navigation = document.getElementById("navigation");

  if (menuToggle && navigation) {

    menuToggle.addEventListener("click", () => {

      const isOpen = navigation.classList.toggle("open");

      menuToggle.classList.toggle("active", isOpen);

      menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
      );

    });

    // Close menu after clicking a link
    navigation.querySelectorAll("a").forEach(link => {

      link.addEventListener("click", () => {

        navigation.classList.remove("open");
        menuToggle.classList.remove("active");

        menuToggle.setAttribute(
          "aria-expanded",
          "false"
        );

      });

    });

  }


  // 03. HEADER SCROLL EFFECT
  const header = document.getElementById("header");

  function updateHeader() {

    if (!header) return;

    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }

  }

  window.addEventListener("scroll", updateHeader, {
    passive: true
  });

  updateHeader();


  // 04. SCROLL REVEAL ANIMATIONS
  const revealElements = document.querySelectorAll(
    ".section-heading, " +
    ".about-content, " +
    ".book-card, " +
    ".art-card, " +
    ".video-card, " +
    ".contact-inner, " +
    ".section-intro, " +
    ".section-footer"
  );

  if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

          }

        });

      },
      {
        threshold: 0.12
      }
    );

    revealElements.forEach(element => {

      element.classList.add("reveal");
      revealObserver.observe(element);

    });

  } else {

    revealElements.forEach(element => {
      element.classList.add("visible");
    });

  }


  // 05. ACTIVE NAVIGATION
  const navLinks = document.querySelectorAll(
    "#navigation a"
  );

  const pageSections = document.querySelectorAll(
    "main section[id]"
  );

  function updateActiveNavigation() {

    let currentSection = "home";

    pageSections.forEach(section => {

      const sectionTop =
        section.getBoundingClientRect().top;

      if (sectionTop <= 160) {
        currentSection = section.id;
      }

    });

    navLinks.forEach(link => {

      const isActive =
        link.getAttribute("href") === `#${currentSection}`;

      link.classList.toggle("active", isActive);

    });

  }

  window.addEventListener(
    "scroll",
    updateActiveNavigation,
    { passive: true }
  );

  updateActiveNavigation();


  // 06. AUTOMATIC COPYRIGHT YEAR
  const copyright = document.querySelector(
    ".copyright"
  );

  if (copyright) {

    copyright.textContent =
      `© ${new Date().getFullYear()} DRISS NOIR. ALL RIGHTS RESERVED.`;

  } else {

    const footerText = document.querySelector(
      ".footer-bottom span:first-child"
    );

    if (footerText) {

      footerText.textContent =
        `© ${new Date().getFullYear()} DRISS NOIR. ALL RIGHTS RESERVED.`;

    }

  }


  // 07. BACK TO TOP
  const backToTop = document.querySelector(
    ".back-top"
  );

  if (backToTop) {

    backToTop.addEventListener("click", event => {

      event.preventDefault();

      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });

    });

  }


  // 08. PREVENT EMPTY PLACEHOLDER LINKS
  document.querySelectorAll('a[href="#"]').forEach(link => {

    link.addEventListener("click", event => {
      event.preventDefault();
    });

  });


  // 09. CONSOLE BRAND SIGNATURE
  console.log(
    "%c DRISS NOIR ",
    "background:#101010;color:#8B1726;font-size:22px;font-weight:bold;padding:12px;"
  );

  console.log(
    "%c BEYOND THE VISIBLE.",
    "color:#777;font-size:12px;letter-spacing:4px;"
  );

});
