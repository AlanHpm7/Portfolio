/* ==========================================================================
   Alan Hosseinpour - Portfolio script
   1) Lightbox: click (or press Enter on)
   any photo marked with data-lightbox to see it full size.
   Close with the X button, a click anywhere, or the Escape key.
   2) YouTube walkthrough that loads only when clicked.
   3) A gentle fade-in for sections as they scroll into view.
   ========================================================================== */

(function () {
  "use strict";

  // Build the lightbox once and reuse it for every photo
  var lightbox = document.createElement("div");
  lightbox.className = "lightbox";
  lightbox.setAttribute("role", "dialog");
  lightbox.setAttribute("aria-modal", "true");
  lightbox.setAttribute("aria-label", "Enlarged photo");
  lightbox.innerHTML =
    '<button class="lightbox-close" type="button" aria-label="Close">&#x2715;</button>' +
    '<img src="" alt="">';
  document.body.appendChild(lightbox);

  var lightboxImg = lightbox.querySelector("img");
  var closeButton = lightbox.querySelector(".lightbox-close");

  function openLightbox(src, alt) {
    lightboxImg.src = src;
    lightboxImg.alt = alt || "";
    lightbox.classList.add("open");
    document.body.style.overflow = "hidden";   // stop the page scrolling behind it
    closeButton.focus();
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    document.body.style.overflow = "";
    lightboxImg.src = "";
  }

  // Wire up every photo that should open in the lightbox
  document.querySelectorAll("[data-lightbox]").forEach(function (item) {
    var img = item.querySelector("img");
    var fullSize = item.getAttribute("data-lightbox") || (img && img.src);

    item.setAttribute("tabindex", "0");
    item.setAttribute("role", "button");
    item.setAttribute("aria-label", "Enlarge photo: " + (img ? img.alt : ""));

    item.addEventListener("click", function () {
      openLightbox(fullSize, img ? img.alt : "");
    });

    item.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openLightbox(fullSize, img ? img.alt : "");
      }
    });
  });

  // Any click on the lightbox, or the Escape key, closes it
  lightbox.addEventListener("click", closeLightbox);
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && lightbox.classList.contains("open")) {
      closeLightbox();
    }
  });

  // ------------------------------------------------------------------------
  // YouTube walkthrough: show a still image first, and only load the
  // (privacy-friendly) YouTube player when someone clicks play.
  // ------------------------------------------------------------------------
  document.querySelectorAll("[data-youtube]").forEach(function (box) {
    box.addEventListener("click", function () {
      var id = box.getAttribute("data-youtube");
      var frame = document.createElement("iframe");
      frame.src = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0";
      frame.title = "PortaPill walkthrough video";
      // YouTube refuses to play embeds that don't say which site they are on
      // (Error 153), so send our site's address as the referrer.
      frame.referrerPolicy = "strict-origin-when-cross-origin";
      frame.allow = "accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen";
      frame.allowFullscreen = true;
      box.innerHTML = "";
      box.appendChild(frame);
      box.style.cursor = "default";
    }, { once: true });
  });

  // ------------------------------------------------------------------------
  // Gentle fade-in as sections scroll into view.
  // Skipped for people who ask their system for reduced motion, and for
  // older browsers without IntersectionObserver (content just shows).
  // ------------------------------------------------------------------------
  var reduceMotion = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!reduceMotion && "IntersectionObserver" in window) {
    var targets = document.querySelectorAll(
      ".facts, .tiles, .featured, .section-cards, .project-item, .step, .role, .about-grid, .info-table"
    );

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });

    targets.forEach(function (el) {
      el.classList.add("reveal");
      observer.observe(el);
    });
  }
})();
