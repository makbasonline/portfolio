/* Sol kenarda el çizimi perde ipi: sayfa kaydıkça aşağı çekilir.
   Tutulan noktaya ileride el çizimi gelecek. Kaldırmak için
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
        '<g class="cord-pull">' +
          /* stor perde çekme kolu: ipin ucunda yatay, elle çizilmiş küçük çubuk */
          '<path class="cord-knot" d="M-1.2 -1.5 C-1.6 0.2 1.4 0.4 1.1 -1.4"/>' +
          '<path class="cord-handle" d="M-9.2 1.2 C-6 0.6 5.8 0.9 9.1 1.5 C10.3 1.9 10.1 5.6 8.8 6 C5.5 6.5 -5.8 6.2 -9 5.8 C-10.4 5.4 -10.2 1.6 -9.2 1.2 Z"/>' +
          '<path class="cord-handle-mark" d="M-5.5 3.6 C-2 3.3 2.5 3.5 5.6 3.7"/>' +
        "</g>" +
      "</g>" +
    "</svg>";
  document.body.appendChild(wrap);

  var svg = wrap.firstChild;
  var line = svg.querySelector(".cord-line");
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
    pull.setAttribute("transform", "translate(" + X + " " + y.toFixed(1) + ") scale(1.45)");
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
