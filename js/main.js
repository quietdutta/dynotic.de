/* ════════════════════════════════════════════════════════════════
   DAS PORTFOLIO — language toggle, typewriter, dateline, reveals
   ════════════════════════════════════════════════════════════════ */

(function () {
  "use strict";

  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ── Language ─────────────────────────────────────────────── */

  function detectLang() {
    var saved = null;
    try { saved = localStorage.getItem("lang"); } catch (e) { /* private mode */ }
    if (saved === "en" || saved === "de") return saved;
    return (navigator.language || "").toLowerCase().indexOf("de") === 0 ? "de" : "en";
  }

  var currentLang = detectLang();
  var firstRender = true;

  function applyLang(lang) {
    var dict = I18N[lang];
    if (!dict) return;
    currentLang = lang;

    document.documentElement.lang = lang;
    try { localStorage.setItem("lang", lang); } catch (e) { /* private mode */ }

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (!(key in dict)) return;
      if (el.id === "typed-text") return; // handled by typewriter
      el.textContent = dict[key];
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-aria");
      if (key in dict) el.setAttribute("aria-label", dict[key]);
    });

    document.getElementById("lang-en").setAttribute("aria-pressed", String(lang === "en"));
    document.getElementById("lang-de").setAttribute("aria-pressed", String(lang === "de"));

    renderDate(lang);
    setHeadline(dict["hero.headline"], firstRender);
    firstRender = false;
    window.dispatchEvent(new Event("langChanged"));
  }

  function switchLang(lang) {
    if (lang === currentLang) return;
    if (reducedMotion) { applyLang(lang); return; }

    if (document.startViewTransition) {
      document.startViewTransition(function () { applyLang(lang); });
      return;
    }

    // fallback: gentle fade out, swap, fade back in
    document.body.classList.add("lang-fading");
    setTimeout(function () {
      applyLang(lang);
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          document.body.classList.remove("lang-fading");
        });
      });
    }, 260);
  }

  document.getElementById("lang-en").addEventListener("click", function () { switchLang("en"); });
  document.getElementById("lang-de").addEventListener("click", function () { switchLang("de"); });

  /* ── Live dateline ────────────────────────────────────────── */

  function renderDate(lang) {
    var el = document.getElementById("current-date");
    if (!el) return;
    var locale = lang === "de" ? "de-DE" : "en-GB";
    el.textContent = new Date().toLocaleDateString(locale, {
      weekday: "long", year: "numeric", month: "long", day: "numeric"
    });
  }

  /* ── Typewriter headline ──────────────────────────────────── */

  var typeTimer = null;
  var pendingHeadline = null;
  var waitingForReveal = !reducedMotion && document.body.classList.contains("loading");

  window.addEventListener("pageRevealed", function () {
    waitingForReveal = false;
    if (pendingHeadline !== null) {
      var t = pendingHeadline;
      pendingHeadline = null;
      setHeadline(t, true);
    }
  }, { once: true });

  // if the loader never reports back, type anyway
  setTimeout(function () {
    if (waitingForReveal) {
      waitingForReveal = false;
      if (pendingHeadline !== null) {
        var t = pendingHeadline;
        pendingHeadline = null;
        setHeadline(t, true);
      }
    }
  }, 4500);

  function setHeadline(text, animate) {
    var el = document.getElementById("typed-text");
    if (!el) return;
    if (typeTimer) { clearTimeout(typeTimer); typeTimer = null; }

    if (!animate || reducedMotion) {
      el.textContent = text;
      return;
    }

    if (waitingForReveal) {
      el.textContent = "";
      pendingHeadline = text;
      return;
    }

    el.textContent = "";
    var i = 0;
    (function tick() {
      if (i <= text.length) {
        el.textContent = text.slice(0, i);
        i++;
        typeTimer = setTimeout(tick, 42);
      }
    })();
  }

  /* ── Scroll reveals ───────────────────────────────────────── */

  function initReveals() {
    var targets = document.querySelectorAll(".reveal");
    if (reducedMotion || !("IntersectionObserver" in window)) {
      targets.forEach(function (el) { el.classList.add("visible"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    targets.forEach(function (el) { io.observe(el); });
  }

  /* ── Boot ─────────────────────────────────────────────────── */

  applyLang(currentLang);
  initReveals();
})();
