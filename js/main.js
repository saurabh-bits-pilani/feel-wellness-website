/**
 * FEEL WELLNESS SPA — Main JS
 * Intentionally minimal: scroll reveal, nav state,
 * scroll progress bar, stat counters, mobile menu.
 * No heavy theatrics.
 */

const qs  = (sel, ctx = document) => ctx.querySelector(sel);
const qsa = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

/* ── Scroll Progress Bar ─────────────────────── */
function initScrollProgress() {
  const bar = qs(".scroll-progress");
  if (!bar) return;
  window.addEventListener("scroll", () => {
    const max      = document.body.scrollHeight - window.innerHeight;
    const progress = max > 0 ? window.scrollY / max : 0;
    bar.style.transform = `scaleX(${progress})`;
  }, { passive: true });
}

/* ── Nav: opaque on scroll ───────────────────── */
function initNavScroll() {
  const nav = qs(".nav");
  if (!nav) return;
  const update = () => nav.classList.toggle("is-scrolled", window.scrollY > 60);
  update();
  window.addEventListener("scroll", update, { passive: true });
}

/* ── Scroll Reveal ───────────────────────────── */
function initScrollReveal() {
  const targets = qsa("[data-reveal], .divider-gold");
  if (!targets.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -32px 0px" });

  targets.forEach((el) => observer.observe(el));
}

/* ── Stat Counters ───────────────────────────── */
function initCounters() {
  const stats = qsa("[data-count]");
  if (!stats.length) return;

  const easeOut = (t) => 1 - Math.pow(1 - t, 3);

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el       = entry.target;
      const target   = parseFloat(el.dataset.count);
      const suffix   = el.dataset.suffix || "";
      const duration = 1400;
      const start    = performance.now();

      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const value    = target * easeOut(progress);
        el.textContent = (Number.isInteger(target) ? Math.floor(value) : value.toFixed(1)) + suffix;
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  stats.forEach((el) => observer.observe(el));
}

/* ── Mobile Menu ─────────────────────────────── */
function initMobileMenu() {
  const toggle  = qs(".mobile-menu-toggle");
  const menu    = qs("#mobile-menu");
  const overlay = qs(".mobile-menu-overlay");
  if (!toggle || !menu) return;

  const open = () => {
    menu.classList.add("is-open");
    overlay?.classList.add("is-open");
    document.body.style.overflow = "hidden";
    toggle.setAttribute("aria-expanded", "true");
  };
  const close = () => {
    menu.classList.remove("is-open");
    overlay?.classList.remove("is-open");
    document.body.style.overflow = "";
    toggle.setAttribute("aria-expanded", "false");
  };

  toggle.addEventListener("click", () =>
    menu.classList.contains("is-open") ? close() : open()
  );
  overlay?.addEventListener("click", close);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });

  // Close on nav link click (mobile)
  qsa("#mobile-menu a").forEach((a) => a.addEventListener("click", close));
}

/* ── Init ────────────────────────────────────── */
document.addEventListener("DOMContentLoaded", () => {
  initScrollProgress();
  initNavScroll();
  initScrollReveal();
  initCounters();
  initMobileMenu();
});
