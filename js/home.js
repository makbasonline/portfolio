/* Ana sayfa: öne çıkan işler (ilk 4; proje yoksa kategori çizimleri) */
(function () {
  var S = Site, projects = window.PROJECTS || [];
  S.addText({
    tr: { "home.featured": "Seçili <em>işler</em>", "home.bycat": "Kategoriye göre", "home.all": "Tüm işler", "home.cats": "Kategoriler", "work.live": "Canlı", "hero.hintMouse": "Çizmek için tıklayıp sürükleyin", "hero.hintTouch": "Çizmek için basılı tutup sürükleyin" },
    en: { "home.featured": "Selected <em>work</em>", "home.bycat": "By category", "home.all": "All work", "home.cats": "Categories", "work.live": "Live", "hero.hintMouse": "Click and drag to draw", "hero.hintTouch": "Press, hold and drag to draw" }
  });
  /* Öne çıkan işler: tek tıkla işin kendisine gider (siyasi içerik yok) */
  var FEAT = ["elder-rapor", "cop31", "kiosk", "bulusma", "infografik", "creative-agency"];
  function feat(p) {
    var cat = S.category(p.category);
    var fit = p.coverRatio ? " contain" : "";
    return '<a class="feat reveal" href="/isler/' + S.esc(p.id) + '"><div class="feat-media' + fit + '"><img src="' + S.esc(S.url(p.cover)) + '" alt="" loading="lazy"></div>' +
      '<div class="feat-body"><span class="feat-cat">' + S.esc(cat ? cat[S.lang()] : "") + '</span><h3>' + S.esc(S.pick(p.title)) + "</h3></div></a>";
  }
  function render() {
    var f = document.getElementById("featured");
    f.innerHTML = FEAT.map(function (id) { return projects.filter(function (p) { return p.id === id; })[0]; }).filter(Boolean).map(feat).join("");
    var g = document.getElementById("cats");
    g.innerHTML = S.liveCats().map(S.catCard).join("");
    S.observe(f.querySelectorAll(".reveal")); S.observe(g.querySelectorAll(".reveal"));
  }
  S.onLang(function () { document.title = "Mehmet Akbaş · " + S.t("title"); render(); });
  S.init();
})();
