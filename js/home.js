/* Ana sayfa: öne çıkan işler (ilk 4; proje yoksa kategori çizimleri) */
(function () {
  var S = Site, projects = window.PROJECTS || [];
  S.addText({
    tr: { "home.featured": "Öne çıkan <em>işler</em>", "work.live": "Canlı", "hero.hintMouse": "Çizmek için tıklayıp sürükleyin", "hero.hintTouch": "Çizmek için basılı tutup sürükleyin" },
    en: { "home.featured": "Featured <em>work</em>", "work.live": "Live", "hero.hintMouse": "Click and drag to draw", "hero.hintTouch": "Press, hold and drag to draw" }
  });
  /* Öne çıkarılacak projeler: projects.js'de featured: true olanlar, yoksa ilk projeler */
  function render() {
    var list = projects.filter(function (p) { return p.featured; });
    if (!list.length) list = projects.slice(0, 4);
    var html = list.slice(0, 4).map(function (p) {
      var cat = S.category(p.category);
      var media = p.cover ? '<img src="' + S.esc(S.url(p.cover)) + '" alt="" loading="lazy">' : S.artFor(cat);
      return '<a class="card is-project reveal" href="/isler/' + S.esc(p.id) + '"><div class="card-media"' + (p.coverRatio ? ' style="aspect-ratio:' + S.esc(p.coverRatio) + '"' : "") + ">" + media +
        (p.embed ? '<span class="badge">' + S.esc(S.t("work.live")) + "</span>" : "") + "</div>" +
        '<div class="card-body"><div>' + S.tag(cat) + '<h3>' + S.esc(S.pick(p.title)) + "</h3>" + (S.pick(p.summary) ? "<p>" + S.esc(S.pick(p.summary)) + "</p>" : "") + "</div>" +
        (p.year ? '<span class="year">' + S.esc(p.year) + "</span>" : "") + "</div></a>";
    });
    /* eksik kalan yerleri boş kategorilerin çizimleriyle doldur */
    var used = list.map(function (p) { return p.category; });
    S.CATEGORIES.forEach(function (c) {
      if (html.length >= 4 || used.indexOf(c.key) >= 0) return;
      html.push('<a class="card is-placeholder reveal" href="/isler#' + c.key + '"><div class="card-media">' + S.artFor(c) + "</div>" +
        '<div class="card-body"><div><h3>' + S.esc(c[S.lang()]) + '</h3><p class="cap">' + S.esc(S.pick(c.cap)) + "</p></div></div></a>");
    });
    var g = document.getElementById("featured");
    g.innerHTML = html.join("");
    S.observe(g.querySelectorAll(".reveal"));
  }
  S.onLang(function () { document.title = "Mehmet Akbaş · " + S.t("title"); render(); });
  S.init();
})();
