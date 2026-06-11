/* ════════════════════════════════════════════════════════════════
   DAS PORTFOLIO — opening sheet
   Types the masthead letter by letter, then turns the page.
   ════════════════════════════════════════════════════════════════ */

(function () {
  "use strict";

  var loader = document.getElementById("page-loader");
  if (!loader) return;

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var textEl = document.getElementById("loader-text");
  var dateEl = document.getElementById("loader-dateline");
  var sheet = loader.querySelector(".loader-sheet");
  var TITLE = "Das Portfolio";
  var done = false;
  var timers = [];

  var lang = "en";
  try {
    lang = localStorage.getItem("lang") ||
      ((navigator.language || "").toLowerCase().indexOf("de") === 0 ? "de" : "en");
  } catch (e) { /* private mode */ }

  dateEl.textContent = "Hamburg · " + new Date().toLocaleDateString(
    lang === "de" ? "de-DE" : "en-GB",
    { day: "numeric", month: "long", year: "numeric" }
  );

  function finish() {
    if (done) return;
    done = true;
    timers.forEach(clearTimeout);
    document.body.classList.remove("loading");
    window.dispatchEvent(new Event("pageRevealed"));

    var cleaned = false;
    function cleanup() {
      if (!cleaned && loader.parentNode) {
        cleaned = true;
        loader.parentNode.removeChild(loader);
      }
    }

    if (reduced || document.hidden || !window.PageFlip) {
      loader.classList.add("turn"); // reduced-motion: gentle fade (see CSS)
      sheet.addEventListener("transitionend", cleanup, { once: true });
      setTimeout(cleanup, 1700);
      return;
    }

    loader.classList.add("peeling");
    PageFlip.peel({
      page: sheet,
      container: loader,
      width: window.innerWidth,
      height: window.innerHeight,
      reverse: false,
      duration: 1050,
      zBase: 5,
      onDone: cleanup
    });
    setTimeout(cleanup, 2200); // safety net
  }

  // the impatient may skip
  loader.addEventListener("click", finish);
  loader.addEventListener("touchstart", finish, { passive: true });
  window.addEventListener("keydown", function onKey() {
    window.removeEventListener("keydown", onKey);
    finish();
  });

  if (reduced) {
    textEl.textContent = TITLE;
    dateEl.classList.add("show");
    timers.push(setTimeout(finish, 350));
    return;
  }

  var i = 0;
  (function type() {
    if (done) return;
    textEl.textContent = TITLE.slice(0, i);
    if (i < TITLE.length) {
      i++;
      timers.push(setTimeout(type, 62));
      return;
    }
    dateEl.classList.add("show");
    timers.push(setTimeout(finish, 650));
  })();
})();
