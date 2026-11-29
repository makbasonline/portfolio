/* Sağ kenarda el çizimi perde ipi: sayfa kaydıkça aşağı çekilir.
   Tutulan noktada küçük manga tarzı bir "splash" çıkar. Kaldırmak için
   sayfalardaki cord.js satırını silmeniz yeterli. */
(function () {
  var NS = "http://www.w3.org/2000/svg";
  var reduced = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var wrap = document.createElement("div");
  wrap.className = "cord";
  wrap.setAttribute("aria-hidden", "true");
  wrap.innerHTML =
    '<svg xmlns="' + NS + '" width="40" height="100" preserveAspectRatio="none">' +
      '<g filter="url(#rough)">' +
        '<path class="cord-line" d=""/>' +
        '<path class="cord-beads" d=""/>' +
        '<g class="cord-pull">' +
          '<g class="cord-splash">' +
            '<path d="M0-19 L4-8 L15-12 L8-3 L19 3 L7 5 L10 17 L1 8 L-6 18 L-6 6 L-18 8 L-9-1 L-17-11 L-5-8 Z"/>' +
            '<path class="sp-l" d="M-24-14 L-29-17 M25-12 L30-15 M24 14 L29 17 M-23 15 L-28 19"/>' +
          "</g>" +
          '<path class="cord-handle" d="M0 -2 C-4.5 2 -5.5 9 -4.5 14 C-3.5 18.5 3.5 18.5 4.5 14 C5.5 9 4.5 2 0 -2 Z"/>' +
          '<path class="cord-handle-mark" d="M-1.5 6 L-1.8 13"/>' +
        "</g>" +
      "</g>" +
    "</svg>";
  document.body.appendChild(wrap);

  var svg = wrap.firstChild;
  var line = svg.querySelector(".cord-line"), beads = svg.querySelector(".cord-beads");
  var pull = svg.querySelector(".cord-pull");
  var X = 20, H = 0, last = -1, timer = 0, dragging = false, dragOff = 0;
  var jit = []; for (var i = 0; i < 40; i++) jit.push((Math.random() - 0.5) * 1.1);

  function range() {
    var top = H * 0.16, bot = H - 70;
    return [top, Math.max(top + 40, bot)];
  }
  function maxScroll() { return Math.max(0, document.documentElement.scrollHeight - innerHeight); }

  function draw() {
    var m = maxScroll();
    wrap.classList.toggle("off", m < 80);
    var p = m ? Math.min(1, Math.max(0, scrollY / m)) : 0;
    var r = range(), y = r[0] + (r[1] - r[0]) * p;
    if (Math.abs(y - last) < 0.3) return;
    last = y;
    /* hafif titrek, el çizimi ip */
    var d = "M" + X + " -4", steps = 8;
    for (var k = 1; k <= steps; k++) d += " L" + (X + (k < steps ? jit[k] : 0)).toFixed(2) + " " + (y * k / steps).toFixed(1);
    line.setAttribute("d", d);
    beads.setAttribute("d", "M" + X + " " + (y % 9) + " L" + X + " " + (y - 3).toFixed(1));
    pull.setAttribute("transform", "translate(" + X + " " + y.toFixed(1) + ")");
  }
  function resize() {
    H = innerHeight;
    svg.setAttribute("height", H);
    svg.setAttribute("viewBox", "0 0 40 " + H);
    last = -1; draw();
  }
  function tug() {
    if (reduced) return;
    wrap.classList.add("pulling");
    clearTimeout(timer);
    timer = setTimeout(function () { if (!dragging) wrap.classList.remove("pulling"); }, 420);
  }

  var raf = 0, sy = scrollY;
  addEventListener("scroll", function () {
    if (Math.abs(scrollY - sy) > 2) { sy = scrollY; tug(); }
    if (!raf) raf = requestAnimationFrame(function () { raf = 0; draw(); });
  }, { passive: true });
  addEventListener("resize", resize);
  /* içerik sonradan yüklendiğinde (görseller, projeler) yeniden hesapla */
  if (window.ResizeObserver) new ResizeObserver(function () { last = -1; draw(); }).observe(document.body);

  /* İpi tutup çekmek de sayfayı kaydırır */
  var hit = document.createElement("div");
  hit.className = "cord-hit";
  wrap.appendChild(hit);
  function place() { hit.style.transform = "translateY(" + (last - 6) + "px)"; }
  addEventListener("scroll", function () { requestAnimationFrame(place); }, { passive: true });
  hit.addEventListener("pointerdown", function (e) {
    dragging = true; dragOff = e.clientY - last;
    hit.setPointerCapture(e.pointerId);
    wrap.classList.add("pulling"); e.preventDefault();
  });
  hit.addEventListener("pointermove", function (e) {
    if (!dragging) return;
    var r = range(), p = (e.clientY - dragOff - r[0]) / (r[1] - r[0]);
    scrollTo(0, Math.min(1, Math.max(0, p)) * maxScroll());
  });
  function end() { dragging = false; wrap.classList.remove("pulling"); }
  hit.addEventListener("pointerup", end);
  hit.addEventListener("pointercancel", end);

  resize(); place();
  setTimeout(function () { last = -1; draw(); place(); }, 600);
})();
