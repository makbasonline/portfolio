/* Ana sayfa: öne çıkan işler (ilk 4; proje yoksa kategori çizimleri) */
(function () {
  var S = Site, projects = window.PROJECTS || [];
  S.addText({
    tr: { "home.featured": "Seçili <em>işler</em>", "home.bycat": "Kategoriye göre", "work.live": "Canlı", "hero.hintMouse": "Çizmek için tıklayıp sürükleyin", "hero.hintTouch": "Çizmek için basılı tutup sürükleyin" },
    en: { "home.featured": "Selected <em>work</em>", "home.bycat": "By category", "work.live": "Live", "hero.hintMouse": "Click and drag to draw", "hero.hintTouch": "Press, hold and drag to draw" }
  });
  /* Ana sayfada İşler > Tümü ile aynı liste: tüm ana başlıklar (alt işler kendi ana kartının içinde) */
  function render() {
    var html = [];
    S.CATEGORIES.forEach(function (cat) {
      projects.filter(function (p) { return p.category === cat.key && !p.parent; }).forEach(function (p) {
        var media = p.cover ? '<img src="' + S.esc(S.url(p.cover)) + '" alt="" loading="lazy">' : S.artFor(cat);
        html.push('<a class="card is-project reveal" href="/isler/' + S.esc(p.id) + '"><div class="card-media"' + (p.coverRatio ? ' style="aspect-ratio:' + S.esc(p.coverRatio) + '"' : "") + ">" + media +
          (p.embed ? '<span class="badge">' + S.esc(S.t("work.live")) + "</span>" : "") + "</div>" +
          '<div class="card-body"><div>' + S.tag(cat) + '<h3>' + S.esc(S.pick(p.title)) + "</h3>" + (S.pick(p.summary) ? "<p>" + S.esc(S.pick(p.summary)) + "</p>" : "") + "</div>" +
          (p.year ? '<span class="year">' + S.esc(p.year) + "</span>" : "") + "</div></a>");
      });
    });
    var g = document.getElementById("featured");
    g.innerHTML = html.join("");
    S.observe(g.querySelectorAll(".reveal"));
  }
  S.onLang(function () { document.title = "Mehmet Akbaş · " + S.t("title"); render(); });
  S.init();
})();
