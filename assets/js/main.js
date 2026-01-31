/* =========================================================
   Portfolio – Main JS
   - Theme toggle (saved)
   - Mobile nav toggle
   - Scroll reveal animations
   - Custom cursor (desktop only)
   ========================================================= */

(function () {
  "use strict";

  const prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const isTouchLike =
    (window.matchMedia && window.matchMedia("(pointer: coarse)").matches) ||
    (navigator.maxTouchPoints && navigator.maxTouchPoints > 0);

  function qs(sel, root = document) {
    return root.querySelector(sel);
  }

  function qsa(sel, root = document) {
    return Array.from(root.querySelectorAll(sel));
  }

  /* -------------------------
     Theme
     ------------------------- */
  const THEME_KEY = "np-theme"; // "dark" | "light"

  function getInitialTheme() {
    const stored = localStorage.getItem(THEME_KEY);
    if (stored === "dark" || stored === "light") return stored;
    const prefersDark =
      window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    return prefersDark ? "dark" : "light";
  }

  function applyTheme(theme) {
    const html = document.documentElement;
    html.classList.toggle("dark", theme === "dark");

    const btn = qs("[data-theme-toggle]");
    if (!btn) return;

    btn.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
    btn.setAttribute(
      "aria-label",
      theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
    );

    const icon = qs("[data-theme-icon]");
    if (icon) icon.textContent = theme === "dark" ? "☀" : "☾";
  }

  function initTheme() {
    applyTheme(getInitialTheme());

    const btn = qs("[data-theme-toggle]");
    if (!btn) return;

    btn.addEventListener("click", () => {
      const current = document.documentElement.classList.contains("dark")
        ? "dark"
        : "light";
      const next = current === "dark" ? "light" : "dark";
      localStorage.setItem(THEME_KEY, next);
      applyTheme(next);
    });
  }

  /* -------------------------
     Mobile Nav
     ------------------------- */
  function initMobileNav() {
    const toggle = qs("[data-nav-toggle]");
    const panel = qs("[data-mobile-nav]");
    if (!toggle || !panel) return;

    function setOpen(isOpen) {
      panel.classList.toggle("hidden", !isOpen);
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      document.body.classList.toggle("overflow-hidden", isOpen);
    }

    toggle.addEventListener("click", () => {
      const isOpen = toggle.getAttribute("aria-expanded") === "true";
      setOpen(!isOpen);
    });

    // Close on nav click
    qsa("a", panel).forEach((a) =>
      a.addEventListener("click", () => setOpen(false))
    );

    // Close on Escape
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setOpen(false);
    });

    setOpen(false);
  }

  /* -------------------------
     Active nav link (current page)
     ------------------------- */
  function initActiveNav() {
    const path = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    qsa('a[data-nav-link]').forEach((a) => {
      const href = (a.getAttribute("href") || "").toLowerCase();
      const isActive = href === path;
      a.classList.toggle("text-indigo-600", isActive);
      a.classList.toggle("font-semibold", isActive);
      if (isActive) a.setAttribute("aria-current", "page");
    });
  }

  /* -------------------------
     Scroll reveal
     ------------------------- */
  function initReveal() {
    const items = qsa("[data-reveal]");
    if (!items.length) return;

    // Initial class
    items.forEach((el) => {
      el.classList.add("np-reveal");
      const delay = el.getAttribute("data-reveal-delay");
      if (delay) el.style.setProperty("--np-reveal-delay", `${delay}ms`);
      if (prefersReducedMotion) el.classList.add("np-reveal--visible");
    });

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("np-reveal--visible"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("np-reveal--visible");
            io.unobserve(entry.target);
          }
        });
      },
      { root: null, threshold: 0.15 }
    );

    items.forEach((el) => io.observe(el));
  }

  /* -------------------------
     Smooth anchor scroll with header offset
     ------------------------- */
  function initAnchorScroll() {
    const header = qs("[data-site-header]");
    const headerOffset = () => (header ? header.getBoundingClientRect().height : 0);

    qsa('a[href^="#"]').forEach((a) => {
      a.addEventListener("click", (e) => {
        const href = a.getAttribute("href");
        if (!href || href === "#") return;

        const target = qs(href);
        if (!target) return;

        e.preventDefault();
        const top =
          window.scrollY + target.getBoundingClientRect().top - headerOffset() - 12;

        window.scrollTo({ top, behavior: prefersReducedMotion ? "auto" : "smooth" });
        history.pushState(null, "", href);
      });
    });
  }

  /* -------------------------
     Custom cursor
     ------------------------- */
  function initCursor() {
    if (prefersReducedMotion || isTouchLike) return;

    const cursor = document.createElement("div");
    cursor.className = "np-cursor";
    cursor.setAttribute("aria-hidden", "true");

    const dot = document.createElement("div");
    dot.className = "np-cursor-dot";
    dot.setAttribute("aria-hidden", "true");

    document.body.appendChild(cursor);
    document.body.appendChild(dot);

    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;
    let visible = false;

    const setPos = (el, x, y, center = false) => {
      const rect = el.getBoundingClientRect();
      const ox = center ? rect.width / 2 : 0;
      const oy = center ? rect.height / 2 : 0;
      el.style.transform = `translate3d(${x - ox}px, ${y - oy}px, 0)`;
    };

    const onMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!visible) {
        visible = true;
        cursor.classList.add("is-visible");
        dot.classList.add("is-visible");
      }
      setPos(dot, mouseX, mouseY, true);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener(
      "mouseleave",
      () => {
        cursor.classList.remove("is-visible");
        dot.classList.remove("is-visible");
        visible = false;
      },
      { passive: true }
    );

    const interactiveSelector =
      'a, button, input, textarea, select, summary, [role="button"], [data-cursor-hover]';

    const setHover = (isHover) => cursor.classList.toggle("is-hover", isHover);
    const setActive = (isActive) => cursor.classList.toggle("is-active", isActive);

    qsa(interactiveSelector).forEach((el) => {
      el.addEventListener("mouseenter", () => setHover(true), { passive: true });
      el.addEventListener("mouseleave", () => setHover(false), { passive: true });
      el.addEventListener("mousedown", () => setActive(true), { passive: true });
      el.addEventListener("mouseup", () => setActive(false), { passive: true });
    });

    function raf() {
      // lerp ring to mouse
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      setPos(cursor, ringX, ringY, true);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }

  /* -------------------------
     Init
     ------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initMobileNav();
    initActiveNav();
    initReveal();
    initAnchorScroll();
    initCursor();
  });
})();

