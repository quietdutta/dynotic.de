/* ════════════════════════════════════════════════════════════════
   DAS PORTFOLIO — book pagination
   Sections are pages; navigation turns them like Apple Books.
   Without JS the pages simply stack (body never gets .book-mode).
   ════════════════════════════════════════════════════════════════ */

(function () {
  "use strict";

  var book = document.querySelector(".book");
  if (!book) return;
  var pages = [].slice.call(book.querySelectorAll(".book-page"));
  if (pages.length < 2) return;

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.body.classList.add("book-mode");

  var prevBtn = document.getElementById("page-prev");
  var nextBtn = document.getElementById("page-next");
  var indicator = document.getElementById("page-indicator");
  var titleKeys = ["book.t1", "book.t2", "book.t3", "book.t4"];

  var current = 0;
  var busy = false;

  // deep link: open on the page that contains the hash target
  if (location.hash) {
    try {
      var target = document.querySelector(location.hash);
      pages.forEach(function (p, i) {
        if (target && p.contains(target)) current = i;
      });
    } catch (e) { /* invalid selector in hash */ }
  }

  pages.forEach(function (p, i) {
    p.classList.toggle("active", i === current);
  });

  function dict() {
    var lang = document.documentElement.lang || "en";
    return (typeof I18N !== "undefined" && I18N[lang]) || {};
  }

  function updateControls() {
    prevBtn.disabled = current === 0;
    nextBtn.disabled = current === pages.length - 1;
    var title = dict()[titleKeys[current]] || "";
    indicator.textContent = "p. " + (current + 1) + " / " + pages.length + " — " + title;
    document.querySelectorAll(".section-index a[data-page]").forEach(function (a) {
      a.classList.toggle("current-page", Number(a.getAttribute("data-page")) === current);
    });
  }

  function measure(p) {
    var h;
    p.style.visibility = "hidden";
    p.style.display = "block";
    h = p.offsetHeight;
    p.style.display = "";
    p.style.visibility = "";
    return h;
  }

  function focusPage(p) {
    p.setAttribute("tabindex", "-1");
    p.focus({ preventScroll: true });
  }

  function goTo(n) {
    if (busy || n === current || n < 0 || n >= pages.length) return;

    var out = pages[current];
    var inn = pages[n];
    var forward = n > current;
    current = n;
    updateControls();
    window.scrollTo(0, 0);

    // the incoming page should be readable the moment it is uncovered
    inn.querySelectorAll(".reveal").forEach(function (el) {
      el.classList.add("visible");
    });

    if (reduced || document.hidden || !window.PageFlip) {
      out.classList.remove("active");
      inn.classList.add("active");
      focusPage(inn);
      return;
    }

    busy = true;
    var height = Math.max(out.offsetHeight, measure(inn), Math.round(window.innerHeight * 0.5));
    book.style.height = height + "px";
    book.classList.add("flipping");
    inn.classList.add("active");

    // forward: the current sheet peels away to the left, revealing the next;
    // backward: the previous sheet lays back down over the current one.
    var turning = forward ? out : inn;

    var done = false;
    function finish() {
      if (done) return;
      done = true;
      out.classList.remove("active");
      book.classList.remove("flipping");
      book.style.height = "";
      busy = false;
      focusPage(inn);
    }

    var flip = PageFlip.peel({
      page: turning,
      container: book,
      width: book.clientWidth,
      height: height,
      reverse: !forward,
      duration: forward ? 950 : 850,
      zBase: 10,
      onDone: finish
    });

    setTimeout(function () {
      if (!done) flip.cancel(); // safety net (cancel also fires onDone)
    }, 2200);
  }

  /* ── controls ─────────────────────────────────────────────── */

  prevBtn.addEventListener("click", function () { goTo(current - 1); });
  nextBtn.addEventListener("click", function () { goTo(current + 1); });

  document.querySelectorAll(".section-index a[data-page]").forEach(function (a) {
    a.addEventListener("click", function (ev) {
      ev.preventDefault();
      try { history.replaceState(null, "", a.getAttribute("href")); } catch (e) {}
      goTo(Number(a.getAttribute("data-page")));
    });
  });

  window.addEventListener("keydown", function (ev) {
    if (ev.altKey || ev.metaKey || ev.ctrlKey) return;
    if (ev.key === "ArrowRight") goTo(current + 1);
    if (ev.key === "ArrowLeft") goTo(current - 1);
  });

  // keep the indicator in the current language
  window.addEventListener("langChanged", updateControls);

  updateControls();
})();
