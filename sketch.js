/* Ana sayfa: fare / parmakla kurşun kalem tarzı çizim.
   Geçici stil; ileride Mehmet'in kendi çizim tarzıyla değiştirilecek. */
(function () {
  var hero = document.getElementById("hero");
  var canvas = document.getElementById("sketch");
  var hint = document.getElementById("sketchHint");
  if (!hero || !canvas || !canvas.getContext) return;
  var ctx = canvas.getContext("2d");
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var dpr = 1, W = 0, H = 0;
  var drawing = false, last = null, lastTime = 0, idleSince = 0, inked = false, raf = 0;
  var holdTimer = 0, touchStart = null, pointerId = null;
  var HOLD_MS = 220, FADE_AFTER = 2600;

  function resize() {
    var r = hero.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = r.width; H = r.height;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    inked = false;
  }
  window.addEventListener("resize", resize);
  resize();

  function color() { return getComputedStyle(document.documentElement).getPropertyValue("--draw").trim() || "#C67A60"; }
  function pos(e) { var r = hero.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
  function rnd(a) { return (Math.random() - 0.5) * a; }

  /* Pürüzlü, kirli kalem çizgisi: birkaç titrek ince çizgi + grafit tozu */
  function segment(a, b, t) {
    var dx = b.x - a.x, dy = b.y - a.y, dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < 0.5) return;
    var speed = dist / Math.max(t, 1);
    var w = Math.max(0.8, Math.min(3.2, 3.4 - speed * 1.2));
    ctx.strokeStyle = color(); ctx.fillStyle = ctx.strokeStyle;
    ctx.lineCap = "round"; ctx.lineJoin = "round";
    for (var i = 0; i < 4; i++) {
      ctx.globalAlpha = 0.18 + Math.random() * 0.35;
      ctx.lineWidth = w * (0.35 + Math.random() * 0.6);
      ctx.beginPath();
      ctx.moveTo(a.x + rnd(w * 1.2), a.y + rnd(w * 1.2));
      var mx = (a.x + b.x) / 2 + rnd(w * 1.6), my = (a.y + b.y) / 2 + rnd(w * 1.6);
      ctx.quadraticCurveTo(mx, my, b.x + rnd(w * 1.2), b.y + rnd(w * 1.2));
      ctx.stroke();
    }
    var dots = Math.ceil(dist / 3);
    for (var j = 0; j < dots; j++) {
      var k = Math.random();
      ctx.globalAlpha = 0.1 + Math.random() * 0.3;
      ctx.fillRect(a.x + dx * k + rnd(w * 4), a.y + dy * k + rnd(w * 4), Math.random() * 1.4, Math.random() * 1.4);
    }
    ctx.globalAlpha = 1;
    inked = true;
  }

  /* Bir süre çizilmeyince yavaşça silinir */
  function tick(now) {
    raf = 0;
    if (!inked) return;
    if (!drawing && now - idleSince > FADE_AFTER) {
      if (reduced) { ctx.clearRect(0, 0, W, H); inked = false; return; }
      ctx.globalCompositeOperation = "destination-out";
      ctx.globalAlpha = 0.035;
      ctx.fillRect(0, 0, W, H);
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
      if (now - idleSince > FADE_AFTER + 6000) { ctx.clearRect(0, 0, W, H); inked = false; return; }
    }
    raf = requestAnimationFrame(tick);
  }
  function kick() { if (!raf) raf = requestAnimationFrame(tick); }

  function begin(e) {
    drawing = true; last = pos(e); lastTime = e.timeStamp;
    if (hint) hint.classList.add("gone");
    kick();
  }
  function move(e) {
    if (!drawing) return;
    var p = pos(e);
    segment(last, p, e.timeStamp - lastTime);
    last = p; lastTime = e.timeStamp;
  }
  function end() {
    clearTimeout(holdTimer); touchStart = null;
    if (!drawing) return;
    drawing = false; pointerId = null; idleSince = performance.now(); kick();
  }
  function onInteractive(e) { return e.target.closest && e.target.closest("a, button"); }

  hero.addEventListener("pointerdown", function (e) {
    if (onInteractive(e) || e.button > 0) return;
    pointerId = e.pointerId;
    if (e.pointerType === "mouse" || e.pointerType === "pen") { e.preventDefault(); begin(e); return; }
    /* Dokunmatik: kaydırma bozulmasın diye kısa basılı tutunca çizim başlar */
    touchStart = { x: e.clientX, y: e.clientY, ev: e };
    clearTimeout(holdTimer);
    holdTimer = setTimeout(function () {
      if (touchStart) { begin(touchStart.ev); if (navigator.vibrate) try { navigator.vibrate(8); } catch (x) {} }
    }, HOLD_MS);
  });
  hero.addEventListener("pointermove", function (e) {
    if (e.pointerId !== pointerId) return;
    if (touchStart && !drawing) {
      var dx = e.clientX - touchStart.x, dy = e.clientY - touchStart.y;
      if (dx * dx + dy * dy > 64) { clearTimeout(holdTimer); touchStart = null; }
      else touchStart.ev = e;
      return;
    }
    var list = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
    (list.length ? list : [e]).forEach(move);
  });
  ["pointerup", "pointercancel", "pointerleave"].forEach(function (n) {
    hero.addEventListener(n, function (e) { if (e.pointerId === pointerId) end(); });
  });
  /* Çizerken sayfa kaymasın */
  hero.addEventListener("touchmove", function (e) { if (drawing) e.preventDefault(); }, { passive: false });
  hero.addEventListener("contextmenu", function (e) { if (drawing || touchStart) e.preventDefault(); });

  if (hint) setTimeout(function () { hint.classList.add("show"); }, 1800);
})();
