/* ════════════════════════════════════════════════════════════════
   fig. 1 — ASCII robot arm, after a1k0n's donut.c
   Parametric surface points → rotate → z-buffer → luminance ramp.
   ════════════════════════════════════════════════════════════════ */

(function () {
  "use strict";

  var pre = document.getElementById("ascii-arm");
  if (!pre) return;

  var W = 110, H = 38;
  var RAMP = ".,-~:;=!*#$@";          // dark → bright, à la donut.c
  var K1 = 125, K2 = 40;              // projection: screen = K1 * p / (z + K2)
  var Y_SHIFT = 1.5;                  // raise the model toward frame center
  var Y_SQUASH = 0.52;                // character cells are ~2x taller than wide
  var LX = 0.25, LY = 0.66, LZ = -0.70; // light direction (towards viewer, from above)

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ── scene: an articulated arm posed in the XY plane ────────── */

  var pts = [];

  function addCylinder(ox, oy, angle, len, rad, nLen, nCirc) {
    var ca = Math.cos(angle), sa = Math.sin(angle);
    for (var i = 0; i <= nLen; i++) {
      var l = (len * i) / nLen;
      for (var j = 0; j < nCirc; j++) {
        var ph = (2 * Math.PI * j) / nCirc;
        var cp = Math.cos(ph), sp = Math.sin(ph);
        // axis u=(ca,sa,0), ring basis v=(-sa,ca,0), w=(0,0,1)
        pts.push(
          ox + ca * l - sa * rad * cp,
          oy + sa * l + ca * rad * cp,
          rad * sp,
          -sa * cp, ca * cp, sp
        );
      }
    }
  }

  function addSphere(ox, oy, rad, nA, nB) {
    for (var i = 1; i < nA; i++) {
      var th = (Math.PI * i) / nA;
      var st = Math.sin(th), ct = Math.cos(th);
      for (var j = 0; j < nB; j++) {
        var ph = (2 * Math.PI * j) / nB;
        var nx = st * Math.cos(ph), ny = ct, nz = st * Math.sin(ph);
        pts.push(ox + rad * nx, oy + rad * ny, rad * nz, nx, ny, nz);
      }
    }
  }

  function buildScene(t) {
    pts.length = 0;

    // base plinth
    addCylinder(0, -10, Math.PI / 2, 2.6, 4.6, 4, 30);

    // shoulder + upper arm
    var sy = -7.2;
    addSphere(0, sy, 2.3, 9, 16);
    var th1 = 1.12 + 0.24 * Math.sin(t * 0.6);
    var L1 = 10;
    addCylinder(0, sy, th1, L1, 1.55, 15, 18);

    // elbow + forearm
    var ex = Math.cos(th1) * L1, ey = sy + Math.sin(th1) * L1;
    addSphere(ex, ey, 1.95, 8, 15);
    var th2 = th1 - (1.15 + 0.55 * Math.sin(t * 0.85 + 1.2));
    var L2 = 8.5;
    addCylinder(ex, ey, th2, L2, 1.3, 13, 16);

    // wrist + gripper fingers, opening and closing
    var wx = ex + Math.cos(th2) * L2, wy = ey + Math.sin(th2) * L2;
    addSphere(wx, wy, 1.55, 7, 13);
    var open = 0.38 + 0.22 * Math.sin(t * 1.4);
    addCylinder(wx, wy, th2 + open, 3.4, 0.6, 7, 9);
    addCylinder(wx, wy, th2 - open, 3.4, 0.6, 7, 9);
  }

  /* ── render one frame ───────────────────────────────────────── */

  var zbuf = new Float32Array(W * H);
  var cells = new Array(W * H);

  function render(t) {
    buildScene(t);

    var A = t * 0.65;                       // spin about Y
    var B = -0.28 + 0.12 * Math.sin(t * 0.35); // gentle tilt about X
    var cA = Math.cos(A), sA = Math.sin(A);
    var cB = Math.cos(B), sB = Math.sin(B);

    zbuf.fill(0);
    for (var k = 0; k < W * H; k++) cells[k] = " ";

    for (var i = 0; i < pts.length; i += 6) {
      var x = pts[i], y = pts[i + 1], z = pts[i + 2];
      var nx = pts[i + 3], ny = pts[i + 4], nz = pts[i + 5];

      // rotate about Y, then X — points and normals alike
      var x1 = x * cA + z * sA, z1 = -x * sA + z * cA;
      var y2 = y * cB - z1 * sB, z2 = y * sB + z1 * cB;

      var nx1 = nx * cA + nz * sA, nz1 = -nx * sA + nz * cA;
      var ny2 = ny * cB - nz1 * sB, nz2 = ny * sB + nz1 * cB;

      var depth = z2 + K2;
      if (depth < 1) continue;
      var ooz = 1 / depth;

      var xp = (W / 2 + K1 * ooz * x1) | 0;
      var yp = (H / 2 - K1 * Y_SQUASH * ooz * (y2 + Y_SHIFT)) | 0;
      if (xp < 0 || xp >= W || yp < 0 || yp >= H) continue;

      var idx = yp * W + xp;
      if (ooz <= zbuf[idx]) continue;
      zbuf[idx] = ooz;

      var lum = nx1 * LX + ny2 * LY + nz2 * LZ;
      if (lum <= 0) { cells[idx] = "."; continue; }
      cells[idx] = RAMP[(lum * (RAMP.length - 1)) | 0];
    }

    var rows = new Array(H);
    for (var r = 0; r < H; r++) {
      rows[r] = cells.slice(r * W, (r + 1) * W).join("");
    }
    pre.textContent = rows.join("\n");
  }

  /* ── sizing: fit W columns into the figure width ────────────── */

  function measureAdvance() {
    // actual glyph advance of the resolved monospace font, in em
    var probe = document.createElement("span");
    probe.style.cssText =
      "position:absolute;visibility:hidden;white-space:pre;font-size:100px;" +
      "font-family:" + getComputedStyle(pre).fontFamily + ";";
    probe.textContent = "##########";
    document.body.appendChild(probe);
    var adv = probe.getBoundingClientRect().width / 10 / 100;
    document.body.removeChild(probe);
    return adv > 0 ? adv : 0.602;
  }

  var advance = null;
  var lastFitW = 0;

  function fit() {
    var box = pre.parentElement;
    var w = box.clientWidth
      - parseFloat(getComputedStyle(box).paddingLeft)
      - parseFloat(getComputedStyle(box).paddingRight);
    if (w <= 0 || Math.abs(w - lastFitW) < 1) return; // guard refit loops
    lastFitW = w;
    if (advance === null) advance = measureAdvance();
    var fs = w / (W * advance);
    pre.style.fontSize = fs + "px";
    pre.style.lineHeight = fs + "px";
  }

  /* ── loop: ~30 fps, only while on screen ────────────────────── */

  var rafId = null;
  var last = 0;

  function tick(ms) {
    if (ms - last > 33) {
      last = ms;
      render(ms / 1000);
    }
    rafId = requestAnimationFrame(tick);
  }

  function start() { if (rafId === null) rafId = requestAnimationFrame(tick); }
  function stop() { if (rafId !== null) { cancelAnimationFrame(rafId); rafId = null; } }

  fit();
  window.addEventListener("resize", fit);
  if ("ResizeObserver" in window) {
    new ResizeObserver(fit).observe(pre.parentElement);
  }
  render(1.8); // first frame immediately (also the only frame if reduced motion)

  if (!reduced) {
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        entries[0].isIntersecting ? start() : stop();
      }, { threshold: 0.05 }).observe(pre);
    } else {
      start();
    }
  }
})();
