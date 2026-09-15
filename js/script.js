/* =============================================================
   PEARLS ACADEMY - Premium English Language Institute Website
   js/script.js
   -------------------------------------------------------------
   Features:
   01. Site config (WhatsApp, email, socials)
   02. Navbar scroll effect + sticky
   03. Mobile menu close on click
   04. Active navigation highlighting
   05. Smooth scrolling
   06. Scroll reveal animations
   07. Scroll progress indicator
   08. Counter animation
   09. Skill ring animation
   10. Gallery lightbox
   11. Back-to-top button
   12. Toast notifications
   13. Enquiry form validation + WhatsApp submission
   14. Lazy loading images
   ============================================================= */

(function () {
  "use strict";

  /* ---------- 01. Site Config ---------- */
  const SITE = {
    whatsappNumber: "94772726066",
    whatsappDisplay: "+94 77 272 6066",
    email: "pearlsacademy351@gmail.com",
    instagram: "https://www.instagram.com/pearlsacademy30?igsi=MTllcXFodGpqeWs2cg==",
    facebook: "https://www.facebook.com/share/1BnuLtBo1L/",
    defaultMessage: "Hello Pearls Academy, I would like to know more about your English classes."
  };

  /* Build WhatsApp links dynamically */
  function whatsappLink(message) {
    const text = encodeURIComponent(message || SITE.defaultMessage);
    return "https://wa.me/" + SITE.whatsappNumber + "?text=" + text;
  }

  /* ---------- 12. Toast Notifications ---------- */
  let toastContainer = null;
  function ensureToastContainer() {
    if (!toastContainer) {
      toastContainer = document.createElement("div");
      toastContainer.className = "toast-container-own";
      document.body.appendChild(toastContainer);
    }
    return toastContainer;
  }

  window.PearlsToast = function (message, type) {
    const container = ensureToastContainer();
    const toast = document.createElement("div");
    toast.className = "toast-own " + (type === "error" ? "error" : "success");
    const icon = type === "error" ? "bi-exclamation-circle-fill" : "bi-check-circle-fill";
    toast.innerHTML = '<i class="bi ' + icon + '"></i><span>' + escapeHtml(message) + "</span>";
    container.appendChild(toast);
    requestAnimationFrame(function () {
      toast.classList.add("show");
    });
    setTimeout(function () {
      toast.classList.remove("show");
      setTimeout(function () {
        toast.remove();
      }, 400);
    }, 3500);
  };

  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  /* ---------- 02. Navbar Scroll Effect ---------- */
  const navbar = document.getElementById("navbar");
  const backToTop = document.getElementById("backToTop");
  const scrollProgress = document.getElementById("scrollProgress");

  window.addEventListener("scroll", function () {
    const y = window.scrollY;
    if (navbar) {
      navbar.classList.toggle("scrolled", y > 60);
    }
    if (backToTop) {
      backToTop.classList.toggle("show", y > 500);
    }
    if (scrollProgress) {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const p = h > 0 ? (y / h) * 100 : 0;
      scrollProgress.style.width = p + "%";
    }
  }, { passive: true });

  /* ---------- 03. Mobile menu close on click ---------- */
  const navbarCollapse = document.getElementById("navbarNav");
  if (navbarCollapse) {
    document.querySelectorAll("#navbarNav .nav-link, #navbarNav .btn").forEach(function (link) {
      link.addEventListener("click", function () {
        const bsCollapse = window.bootstrap && bootstrap.Collapse.getInstance(navbarCollapse);
        if (bsCollapse && navbarCollapse.classList.contains("show")) {
          bsCollapse.hide();
        }
      });
    });
  }

  /* ---------- 04. Active Navigation Highlighting ---------- */
  function initActiveNav() {
    const sections = document.querySelectorAll("section[id], header[id]");
    if (!sections.length) return;
    const navLinks = document.querySelectorAll("#navbarNav .nav-link");
    if (!navLinks.length) return;

    window.addEventListener("scroll", function () {
      let current = "";
      const pos = window.scrollY + 130;
      sections.forEach(function (sec) {
        const top = sec.offsetTop;
        const height = sec.offsetHeight;
        if (pos >= top && pos < top + height) {
          current = sec.getAttribute("id");
        }
      });
      navLinks.forEach(function (link) {
        const target = link.getAttribute("href");
        link.classList.toggle("active", target === "#" + current);
      });
    }, { passive: true });
  }

  /* ---------- 05. Smooth Scrolling (native handles it via CSS) ---------- */

  /* ---------- 06. Scroll Reveal Animations ---------- */
  function initReveal() {
    const items = document.querySelectorAll("[data-aos]");
    if (!items.length) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      items.forEach(function (el) { el.classList.add("aos-animated"); });
      return;
    }
    const obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("aos-animated");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach(function (el) { obs.observe(el); });
  }

  /* ---------- 08. Counter Animation ---------- */
  function initCounters() {
    const counters = document.querySelectorAll("[data-count]");
    if (!counters.length) return;
    const run = function (el) {
      const target = parseFloat(el.getAttribute("data-count"));
      const duration = 1600;
      const start = performance.now();
      const step = function (now) {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased);
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    const obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          run(entry.target);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { obs.observe(el); });
  }

  /* ---------- 09. Skill Ring Animation ---------- */
  function initSkillRings() {
    const rings = document.querySelectorAll(".skill-ring");
    const circles = document.querySelectorAll(".skill-ring .circle-val");
    if (!circles.length) return;

    // Store offsets
    circles.forEach(function (circle) {
      const val = parseFloat(circle.getAttribute("data-value") || "0");
      const circumference = 2 * Math.PI * 54;
      const offset = circumference * (1 - val / 100);
      circle.style.strokeDasharray = circumference;
      circle.style.strokeDashoffset = circumference;
      circle.parentElement.style.setProperty("--circ", circumference + "px");
      circle.style.setProperty("--offset", offset + "px");
    });

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.querySelectorAll(".skill-item").forEach(function (el) {
        el.classList.add("in-view");
      });
      circles.forEach(function (c) {
        const val = parseFloat(c.getAttribute("data-value") || "0");
        const circumference = 2 * Math.PI * 54;
        c.style.strokeDashoffset = circumference * (1 - val / 100);
      });
      return;
    }

    const obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.closest(".skill-item").classList.add("in-view");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    rings.forEach(function (ring) { obs.observe(ring); });
  }

  /* ---------- 10. Gallery Lightbox ---------- */
  function initLightbox() {
    const items = document.querySelectorAll(".gallery-item[data-full]");
    if (!items.length) return;

    const lightbox = document.createElement("div");
    lightbox.className = "lightbox";
    lightbox.setAttribute("role", "dialog");
    lightbox.setAttribute("aria-modal", "true");
    lightbox.innerHTML =
      '<button class="lightbox-close" aria-label="Close image preview"><i class="bi bi-x-lg"></i></button>' +
      '<button class="lightbox-nav lightbox-prev" aria-label="Previous image"><i class="bi bi-chevron-left"></i></button>' +
      '<button class="lightbox-nav lightbox-next" aria-label="Next image"><i class="bi bi-chevron-right"></i></button>' +
      '<div class="lightbox-content"><img src="" alt="" /><p class="lightbox-caption"></p></div>';
    document.body.appendChild(lightbox);

    const lbImg = lightbox.querySelector("img");
    const lbCaption = lightbox.querySelector(".lightbox-caption");
    const lbClose = lightbox.querySelector(".lightbox-close");
    const lbPrev = lightbox.querySelector(".lightbox-prev");
    const lbNext = lightbox.querySelector(".lightbox-next");
    let currentIndex = 0;
    let imageStack = [];

    function buildStack() {
      imageStack = [];
      items.forEach(function (item) {
        const link = item.getAttribute("data-full");
        if (link) {
          imageStack.push({ src: link, caption: item.getAttribute("data-caption") || "" });
        }
      });
    }

    function show(index) {
      currentIndex = index;
      const item = imageStack[currentIndex];
      lbImg.src = item.src;
      lbImg.alt = item.caption;
      lbCaption.textContent = item.caption;
      lightbox.classList.add("open");
      document.body.classList.add("locked");
    }

    function close() {
      lightbox.classList.remove("open");
      document.body.classList.remove("locked");
    }

    items.forEach(function (item, idx) {
      item.addEventListener("click", function () {
        buildStack();
        const realIndex = imageStack.findIndex(function (im) {
          return im.src === item.getAttribute("data-full");
        });
        show(realIndex >= 0 ? realIndex : idx);
      });
    });

    lbClose.addEventListener("click", close);
    lbPrev.addEventListener("click", function (e) {
      e.stopPropagation();
      show((currentIndex - 1 + imageStack.length) % imageStack.length);
    });
    lbNext.addEventListener("click", function (e) {
      e.stopPropagation();
      show((currentIndex + 1) % imageStack.length);
    });
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) close();
    });
    document.addEventListener("keydown", function (e) {
      if (!lightbox.classList.contains("open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") show((currentIndex - 1 + imageStack.length) % imageStack.length);
      if (e.key === "ArrowRight") show((currentIndex + 1) % imageStack.length);
    });
  }

  /* ---------- 11. Back-to-top ---------- */
  if (backToTop) {
    backToTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------- 13. Enquiry Form Validation + WhatsApp ---------- */
  function initForm() {
    const form = document.getElementById("enquiryForm");
    if (!form) return;

    const fields = form.querySelectorAll("[data-validate]");

    function setValid(input) {
      input.classList.remove("is-invalid");
      input.classList.add("is-valid");
      const fb = form.querySelector(".invalid-feedback[data-for=\"" + input.name + "\"]");
      if (fb) fb.textContent = "";
    }

    function setInvalid(input, message) {
      input.classList.remove("is-valid");
      input.classList.add("is-invalid");
      let fb = form.querySelector('.invalid-feedback[data-for="' + input.name + '"]');
      if (!fb) {
        fb = document.createElement("div");
        fb.className = "invalid-feedback";
        fb.setAttribute("data-for", input.name);
        input.closest(".mb-3, .col, .col-12").appendChild(fb);
      }
      fb.textContent = message;
    }

    function validateField(input) {
      const val = input.value.trim();
      const rules = input.getAttribute("data-validate").split(" ");
      if (rules.indexOf("required") !== -1 && !val) {
        setInvalid(input, "This field is required.");
        return false;
      }
      if (rules.indexOf("phone") !== -1) {
        // Accept international formats, e.g. +9477..., 077..., 0760 562 969
        const phoneRe = /^[+]?[0-9\s\-()]{7,16}$/;
        if (val && !phoneRe.test(val.replace(/\s/g, ""))) {
          setInvalid(input, "Please enter a valid phone number.");
          return false;
        }
      }
      if (rules.indexOf("email") !== -1) {
        const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (val && !emailRe.test(val)) {
          setInvalid(input, "Please enter a valid email address.");
          return false;
        }
      }
      setValid(input);
      return true;
    }

    function buildMessage() {
      const data = {};
      fields.forEach(function (f) { data[f.name] = f.value.trim(); });
      const lines = [
        "Hello Pearls Academy, I would like to make an enquiry.",
        "",
        "*Full Name:* " + (data.fullName || "-"),
        "*Phone Number:* " + (data.phone || "-"),
        "*WhatsApp Number:* " + (data.whatsapp || "-"),
        "*Learner Category:* " + (data.category || "-"),
        "*Program:* " + (data.program || "-"),
        "*Class Type:* " + (data.classType || "-"),
        "",
        "*Message:* " + (data.message || "-")
      ];
      return lines.join("\n");
    }

    fields.forEach(function (input) {
      input.addEventListener("blur", function () { validateField(input); });
      input.addEventListener("input", function () {
        if (input.classList.contains("is-invalid")) validateField(input);
      });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      let valid = true;
      fields.forEach(function (f) {
        if (!validateField(f)) valid = false;
      });
      if (!valid) {
        if (window.PearlsToast) window.PearlsToast("Please fix the highlighted fields.", "error");
        return;
      }
      const msg = buildMessage();
      window.open(whatsappLink(msg), "_blank");
      if (window.PearlsToast) window.PearlsToast("Opening WhatsApp with your enquiry...");
      form.reset();
      fields.forEach(function (f) {
        f.classList.remove("is-valid", "is-invalid");
      });
    });
  }

  /* ---------- 14. Lazy Loading ---------- */
  function initLazy() {
    const imgs = document.querySelectorAll("[data-src]");
    if (imgs.length && "IntersectionObserver" in window) {
      const obs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.getAttribute("data-src");
            img.removeAttribute("data-src");
            obs.unobserve(img);
          }
        });
      }, { rootMargin: "200px" });
      imgs.forEach(function (img) { obs.observe(img); });
    } else {
      imgs.forEach(function (img) {
        img.src = img.getAttribute("data-src");
        img.removeAttribute("data-src");
      });
    }
  }

  /* ---------- Bootstrap FAQ: no extra JS needed, handled by Bootstrap ---------- */

  /* ---------- Init all on DOM ready ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    initActiveNav();
    initReveal();
    initCounters();
    initSkillRings();
    initLightbox();
    initForm();
    initLazy();
  });

  // Expose WhatsApp config for global use
  window.PearlsWhatsApp = function (customMessage) {
    window.open(whatsappLink(customMessage), "_blank");
  };
})();


// Disable right click
document.addEventListener("contextmenu", function(e){
    e.preventDefault();
});

// Disable developer shortcuts
document.addEventListener("keydown", function(e){

    // F12
    if(e.key === "F12"){
        e.preventDefault();
    }

    // Ctrl + Shift + I (Inspect)
    if(e.ctrlKey && e.shiftKey && e.key === "I"){
        e.preventDefault();
    }

    // Ctrl + Shift + J (Console)
    if(e.ctrlKey && e.shiftKey && e.key === "J"){
        e.preventDefault();
    }

    // Ctrl + U (View Source)
    if(e.ctrlKey && e.key === "u"){
        e.preventDefault();
    }

});
