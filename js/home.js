/* Ana sayfa: öne çıkan işler (ilk 4; proje yoksa kategori çizimleri) */
(function () {
  var S = Site, projects = window.PROJECTS || [];
  S.addText({
    tr: { "home.featured": "Seçili <em>işler</em>", "home.bycat": "Kategoriye göre", "work.live": "Canlı", "hero.hintMouse": "Çizmek için tıklayıp sürükleyin", "hero.hintTouch": "Çizmek için basılı tutup sürükleyin" },
    en: { "home.featured": "Selected <em>work</em>", "home.bycat": "By category", "work.live": "Live", "hero.hintMouse": "Click and drag to draw", "hero.hintTouch": "Press, hold and drag to draw" }
  });
  /* Ana sayfada İşler > Tümü ile aynı: kategori kutuları (içi boş olanlar görünmez) */
  function render() {
    var html = S.liveCats().map(S.catCard);
    var g = document.getElementById("featured");
    g.innerHTML = html.join("");
    S.observe(g.querySelectorAll(".reveal"));
  }
  S.onLang(function () { document.title = "Mehmet Akbaş · " + S.t("title"); render(); });
  S.init();
})();

/* Ana sayfa canlılık: aşağı kaydırınca giriş (portre + isim) yukarı kayıp kaybolur,
   kategoriler yukarı gelir. Kaydırma yarıda bırakılırsa sayfa yumuşakça
   kategorilere ya da başa yerleşir. Yukarı kaydırınca giriş geri gelir. */
(function () {
  var hero = document.getElementById("hero"), next = document.getElementById("one-cikan");
  if (!hero || !next) return;
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var parts = [].slice.call(hero.querySelectorAll(".me-hero, h1, .hero-title, .sketch-hint, .scroll-cue"));
  var touching = false;
  window.addEventListener("touchstart", function () { touching = true; }, { passive: true });
  window.addEventListener("touchend", function () { touching = false; if (timer) clearTimeout(timer); timer = setTimeout(settle, 180); }, { passive: true });
  var ticking = false, lastY = window.scrollY, dir = 0, snapping = false, timer = null;

  function heroH() { return hero.offsetHeight; }
  function target() { var h = next.querySelector(".section-head") || next; return Math.max(0, Math.round(h.getBoundingClientRect().top + window.scrollY - 104)); }

  function paint() {
    ticking = false;
    var p = Math.min(1, Math.max(0, window.scrollY / (heroH() * 0.7)));
    if (reduce) return;
    parts.forEach(function (el, i) {
      var k = 1 + i * 0.18; /* üstteki parçalar biraz daha hızlı gider: katmanlı his */
      el.style.transition = "none";
      el.style.transform = p ? "translate3d(0," + (-p * 110 * k).toFixed(1) + "px,0) scale(" + (1 - p * 0.06).toFixed(3) + ")" : "";
      el.style.opacity = p ? Math.max(0, 1 - p * 1.5).toFixed(3) : "";
    });
  }

  /* Dokunmatik ekranda otomatik yerleştirme yok: kayan sayfada dokunuş yanlış kutuya gidebiliyor */
  var touchDevice = window.matchMedia && matchMedia("(hover: none), (pointer: coarse)").matches;
  /* Sayfa kendiliğinden kayarken tıklamaları yut, yanlış kutu açılmasın */
  document.addEventListener("click", function (e) {
    if (snapping && e.target.closest && e.target.closest("a")) { e.preventDefault(); e.stopPropagation(); }
  }, true);
  function settle() {
    timer = null;
    if (touchDevice) return;
    if (touching) return;
    if (snapping) { snapping = false; return; }
    var y = window.scrollY, t = target();
    if (y <= 2 || y >= t - 2) return;            /* zaten başta ya da kategorilerde */
    if (y > t) return;                            /* kategorilerin altında: dokunma */
    snapping = true;
    window.scrollTo({ top: dir >= 0 ? t : 0, behavior: reduce ? "auto" : "smooth" });
  }

  window.addEventListener("scroll", function () {
    var y = window.scrollY;
    if (y !== lastY) dir = y > lastY ? 1 : -1;
    lastY = y;
    if (!ticking) { ticking = true; requestAnimationFrame(paint); }
    if (timer) clearTimeout(timer);
    timer = setTimeout(settle, 140);              /* kaydırma durunca yerleştir */
  }, { passive: true });
  window.addEventListener("resize", paint);
  paint();
})();
