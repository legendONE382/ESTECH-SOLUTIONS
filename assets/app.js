/* ESTECH — interactions. Progressive enhancement: all content is
   visible without JS; animations only add motion. */
(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js");

  /* ---------- Year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Header state ---------- */
  var header = document.querySelector(".site-header");
  var onScroll = function () {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 12);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Mobile menu ---------- */
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("siteNav");
  if (toggle && nav) {
    var setMenu = function (open) {
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      document.body.classList.toggle("menu-open", open);
      if (open) {
        var first = nav.querySelector("a, button");
        if (first) first.focus();
      } else {
        toggle.focus();
      }
    };
    toggle.addEventListener("click", function () {
      setMenu(!nav.classList.contains("is-open"));
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        setMenu(false);
        toggle.focus();
      }
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 1080 && nav.classList.contains("is-open")) setMenu(false);
    });
  }

  /* ---------- Active nav ---------- */
  var path = window.location.pathname.split("/").pop() || "index.html";
  var pageMap = {
    "index.html": "index.html",
    "ai-for-logistics-companies.html": "ai-for-logistics-companies.html",
  };
  var links = document.querySelectorAll(".site-nav a[href]");
  links.forEach(function (link) {
    var href = link.getAttribute("href");
    if (!href) return;
    var clean = href.split("?")[0].split("#")[0];
    if (clean === path || (path === "" && clean === "index.html")) {
      link.setAttribute("aria-current", "page");
    }
  });

  /* ---------- Reveal on scroll ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- Safety net: never leave content hidden ---------- */
  window.addEventListener("load", function () {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  });
  setTimeout(function () {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }, 2000);

  /* ---------- Signature: the task leak ---------- */
  var leak = document.querySelector("[data-leak]");
  if (leak) {
    var modeButtons = leak.querySelectorAll("[data-mode-btn]");
    var hoursEl = leak.querySelector("[data-hours]");
    var pctEl = leak.querySelector("[data-recovered]");
    var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    var STATES = {
      manual: { hours: 20, recovered: 0, fill: 100 },
      automated: { hours: 7, recovered: 13, fill: 35 },
    };

    function setMode(mode) {
      leak.setAttribute("data-mode", mode);
      modeButtons.forEach(function (btn) {
        btn.setAttribute("aria-pressed", String(btn.getAttribute("data-mode-btn") === mode));
      });
      var target = STATES[mode];
      if (!hoursEl) return;
      var start = Number(hoursEl.getAttribute("data-current") || 0);
      var from = start;
      var to = target.hours;
      hoursEl.setAttribute("data-current", String(to));
      if (pctEl) pctEl.textContent = String(target.recovered);
      if (reduced) {
        hoursEl.textContent = String(to);
        return;
      }
      var t0 = null;
      var duration = 550;
      function step(ts) {
        if (!t0) t0 = ts;
        var p = Math.min((ts - t0) / duration, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        hoursEl.textContent = String(Math.round(from + (to - from) * eased));
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }

    modeButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        setMode(btn.getAttribute("data-mode-btn"));
      });
    });
    setMode("manual");
  }
})();