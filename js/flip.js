/* ════════════════════════════════════════════════════════════════
   DAS PORTFOLIO — page-peel engine (Apple-Books-style)

   A sheet peels off (or lays back onto) the surface beneath it.
   The fold line sweeps across the page; the part beyond the fold
   is shown folded over — the page's own content, mirrored about
   the fold and washed out like the back of translucent paper —
   with a crease highlight and a cast shadow that track the fold.

   Geometry, per frame (page coords, fold at x = F, tilt k):
     fold line       top (F+k, 0) → bottom (F−k, H)
     front visible   [0 … mirror(W)]          (clip-path polygon)
     flap (back)     [mirror(W) … fold]       (clip-path polygon)
     mirror(x)       reflection about the fold line (CSS matrix)
   ════════════════════════════════════════════════════════════════ */

(function () {
  "use strict";

  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  /**
   * opts:
   *   page      element being turned (absolutely positioned in container)
   *   container positioned element that receives the flap/shadow layers
   *   width     page width (px)
   *   height    page/stage height (px)
   *   reverse   false: peel away (forward) · true: lay back on (backward)
   *   duration  ms
   *   zBase     z-index floor for the layers
   *   onDone    callback after cleanup
   *   freezeAt  debug: render a single frame at this progress and stop
   */
  function peel(opts) {
    var page = opts.page;
    var container = opts.container;
    var W = opts.width;
    var H = opts.height;
    var reverse = !!opts.reverse;
    var dur = opts.duration || 950;
    var z = opts.zBase || 10;

    // ── layers ──────────────────────────────────────────────────
    var shadow = document.createElement("div");
    shadow.style.cssText =
      "position:absolute;top:-60px;height:" + (H + 120) + "px;width:140px;" +
      "pointer-events:none;z-index:" + (z + 1) + ";transform-origin:0 0;opacity:0;" +
      "background:linear-gradient(to right, rgba(44,42,38,0.30), rgba(44,42,38,0.12) 40%, rgba(44,42,38,0) 100%);";

    var flap = document.createElement("div");
    flap.style.cssText =
      "position:absolute;top:0;left:0;width:" + W + "px;height:" + H + "px;" +
      "overflow:hidden;pointer-events:none;z-index:" + (z + 3) + ";will-change:clip-path;";

    var clone = page.cloneNode(true);
    clone.removeAttribute("id");
    clone.querySelectorAll("[id]").forEach(function (n) { n.removeAttribute("id"); });
    clone.setAttribute("aria-hidden", "true");
    clone.style.cssText =
      "position:absolute;top:0;left:0;width:" + W + "px;min-height:" + H + "px;" +
      "margin:0;display:block;transform-origin:0 0;will-change:transform;clip-path:none;";

    var wash = document.createElement("div");
    wash.style.cssText =
      "position:absolute;inset:0;background:rgba(252,249,241,0.87);";

    flap.appendChild(clone);
    flap.appendChild(wash);

    var crease = document.createElement("div");
    crease.style.cssText =
      "position:absolute;top:-60px;height:" + (H + 120) + "px;width:110px;" +
      "pointer-events:none;z-index:" + (z + 4) + ";transform-origin:100% 0;opacity:0;" +
      "background:linear-gradient(to left, rgba(255,255,255,0.8), rgba(44,42,38,0.12) 12%, rgba(44,42,38,0.05) 30%, rgba(44,42,38,0) 65%);";

    container.appendChild(shadow);
    container.appendChild(flap);
    container.appendChild(crease);

    var prevZ = page.style.zIndex;
    page.style.zIndex = String(z + 2);
    page.style.willChange = "clip-path";

    // ── one frame ───────────────────────────────────────────────
    function render(p) {
      var e = easeInOutCubic(p);
      var lift = Math.sin(Math.PI * e);             // 0 → 1 → 0 over the turn
      var F = reverse ? W * e : W * (1 - e);        // fold position
      var k = Math.min(48, H * 0.03) * lift;        // fold tilt (px offset top/bottom)

      var ftx = F + k, fbx = F - k;                 // fold x at top / bottom
      var etx = 2 * ftx - W, ebx = 2 * fbx - W;     // mirrored right edge

      page.style.clipPath =
        "polygon(0 0," + etx + "px 0," + ebx + "px " + H + "px,0 " + H + "px)";
      flap.style.clipPath =
        "polygon(" + etx + "px 0," + ftx + "px 0," + fbx + "px " + H + "px," + ebx + "px " + H + "px)";

      // reflect the clone about the tilted fold line
      var alpha = Math.atan2(H, fbx - ftx);         // fold direction angle
      var phi = 2 * alpha;
      var a = Math.cos(phi), b = Math.sin(phi);
      var cx = F, cy = H / 2;
      var me = cx - (a * cx + b * cy);
      var mf = cy - (b * cx - a * cy);
      clone.style.transform =
        "matrix(" + a + "," + b + "," + b + "," + (-a) + "," + me + "," + mf + ")";

      // strips hug the fold
      var deg = (Math.atan2(fbx - ftx, H) * 180) / Math.PI;
      shadow.style.left = ftx + "px";
      shadow.style.transform = "rotate(" + deg + "deg)";
      shadow.style.opacity = String(Math.min(1, lift * 1.15));
      crease.style.left = (ftx - 110) + "px";
      crease.style.transform = "rotate(" + deg + "deg)";
      crease.style.opacity = String(Math.min(1, lift * 1.3));
    }

    // ── cleanup ─────────────────────────────────────────────────
    var finished = false;
    var rafId = null;

    function cleanup() {
      if (finished) return;
      finished = true;
      if (rafId !== null) cancelAnimationFrame(rafId);
      [shadow, flap, crease].forEach(function (n) {
        if (n.parentNode) n.parentNode.removeChild(n);
      });
      page.style.clipPath = "";
      page.style.willChange = "";
      page.style.zIndex = prevZ;
    }

    if (typeof opts.freezeAt === "number") {
      render(opts.freezeAt);
      return { cancel: cleanup };
    }

    var t0 = null;
    function frame(ts) {
      if (finished) return;
      if (t0 === null) t0 = ts;
      var p = Math.min(1, (ts - t0) / dur);
      render(p);
      if (p < 1) {
        rafId = requestAnimationFrame(frame);
      } else {
        cleanup();
        if (opts.onDone) opts.onDone();
      }
    }
    rafId = requestAnimationFrame(frame);

    return {
      cancel: function () {
        cleanup();
        if (opts.onDone) opts.onDone();
      }
    };
  }

  window.PageFlip = { peel: peel };
})();
