/* Freeze frame setleri: büyük sahne (kareler yavaşça birbirine geçer) + altında film şeridi.
   Kullanım (data/projects.js): frames: [{ title, kicker: {tr,en}, desc: {tr,en}, specs: {...}, items: [{ src, thumb, title }] }]
   Her set sayfada ayrı bir bölüm olarak alt alta çıkar (en fazla ~6 set). */
(function () {
  var S = window.Site, DUR = 4200;
  S.addText({
    tr: { "fr.prev": "Önceki kare", "fr.next": "Sonraki kare", "fr.layers": "Katman", "fr.res": "Çözünürlük", "fr.soft": "Yazılım", "fr.role": "Rol", "fr.year": "Yıl" },
    en: { "fr.prev": "Previous frame", "fr.next": "Next frame", "fr.layers": "Layers", "fr.res": "Resolution", "fr.soft": "Software", "fr.role": "Role", "fr.year": "Year" }
  });
  function spec(label, v) { var s = S.pick(v); return s ? "<div><dt>" + S.esc(label) + "</dt><dd>" + S.esc(s) + "</dd></div>" : ""; }

  function html(set, si) {
    var items = set.items || [], sp = set.specs || {};
    var strip = items.map(function (it, i) {
      return '<button class="fr-thumb" type="button" data-i="' + i + '" aria-label="' + S.esc(S.pick(it.title) || "") + '"><img src="' + S.esc(S.url(it.thumb || it.src)) + '" alt="" loading="lazy"></button>';
    }).join("");
    var specs = spec(S.t("fr.layers"), sp.layers) + spec(S.t("fr.res"), sp.resolution) + spec(S.t("fr.soft"), sp.software) + spec(S.t("fr.role"), sp.role) + spec(S.t("fr.year"), sp.year);
    return '<section class="fr-set reveal" id="frset-' + si + '">' +
      '<div class="fr-stage">' +
        '<img class="fr-img a" alt=""><img class="fr-img b" alt="">' +
        '<button class="fr-nav prev" type="button" aria-label="' + S.esc(S.t("fr.prev")) + '"><span>←</span></button>' +
        '<button class="fr-nav next" type="button" aria-label="' + S.esc(S.t("fr.next")) + '"><span>→</span></button>' +
        '<span class="fr-line"><i></i></span>' +
      "</div>" +
      '<div class="fr-strip">' + strip + "</div>" +
      '<div class="fr-info">' +
        '<div class="fr-text">' +
          (S.pick(set.kicker) ? '<p class="fr-kicker">' + S.esc(S.pick(set.kicker)) + "</p>" : "") +
          '<h2 class="sub-title">' + S.esc(S.pick(set.title)) + "</h2>" +
          (S.pick(set.desc) ? '<p class="fr-desc">' + S.esc(S.pick(set.desc)) + "</p>" : "") +
        "</div>" +
        (specs ? '<dl class="pm-specs fr-specs">' + specs + "</dl>" : "") +
      "</div></section>";
  }

  function mount(root, set) {
    var items = set.items || [];
    if (!items.length) return;
    var imgs = root.querySelectorAll(".fr-img"), line = root.querySelector(".fr-line i");
    var thumbs = root.querySelectorAll(".fr-thumb"), strip = root.querySelector(".fr-strip"), stage = root.querySelector(".fr-stage");
    var cur = -1, front = 0, elapsed = 0, t0 = 0, raf = 0, visible = false, hover = false, auto = !S.reduced;

    function show(i, manual) {
      i = (i + items.length) % items.length;
      if (i === cur) return;
      if (manual) S.sound.tick();
      cur = i;
      var next = imgs[1 - front];
      next.onload = function () { next.classList.add("on"); imgs[front].classList.remove("on"); front = 1 - front; };
      next.src = S.url(items[i].src); next.alt = S.pick(items[i].title) || "";
      if (next.complete && next.naturalWidth) next.onload();
      thumbs.forEach(function (t, k) { t.classList.toggle("on", k === i); });
      var th = thumbs[i];
      strip.scrollTo({ left: th.offsetLeft - (strip.clientWidth - th.offsetWidth) / 2, behavior: "smooth" });
      elapsed = 0; t0 = performance.now(); line.style.transform = "scaleX(0)";
      var pre = new Image(); pre.src = S.url(items[(i + 1) % items.length].src);
    }
    function tick(now) {
      raf = 0;
      if (!auto || !visible || hover || document.hidden) { t0 = now; return; }
      elapsed += now - t0; t0 = now;
      var p = Math.min(1, elapsed / DUR);
      line.style.transform = "scaleX(" + p + ")";
      if (p >= 1) show(cur + 1);
      loop();
    }
    function loop() { if (!raf) raf = requestAnimationFrame(tick); }

    root.querySelector(".fr-nav.prev").addEventListener("click", function (e) { e.stopPropagation(); show(cur - 1, true); loop(); });
    root.querySelector(".fr-nav.next").addEventListener("click", function (e) { e.stopPropagation(); show(cur + 1, true); loop(); });
    stage.addEventListener("click", function () { show(cur + 1, true); loop(); });
    thumbs.forEach(function (t) { t.addEventListener("click", function () { show(+t.getAttribute("data-i"), true); loop(); }); });
    stage.addEventListener("mouseenter", function () { hover = true; });
    stage.addEventListener("mouseleave", function () { hover = false; t0 = performance.now(); loop(); });
    var sx = null;
    stage.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
    stage.addEventListener("touchend", function (e) {
      if (sx === null) return; var dx = e.changedTouches[0].clientX - sx; sx = null;
      if (Math.abs(dx) > 40) { e.preventDefault(); show(cur + (dx < 0 ? 1 : -1), true); loop(); }
    });
    document.addEventListener("visibilitychange", loop);
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (es) { visible = es[0].isIntersecting; if (visible) { t0 = performance.now(); loop(); } }, { threshold: 0.4 }).observe(stage);
    } else visible = true;
    show(0); loop();
  }

  window.Frames = {
    html: function (sets) { return (sets || []).map(html).join(""); },
    mount: function (c, sets) { (sets || []).forEach(function (s, i) { var el = c.querySelector("#frset-" + i); if (el) mount(el, s); }); }
  };
})();
