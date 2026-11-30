/* İşler sayfası: kategori filtreleri ve proje kartları */
(function () {
  var S = Site, projects = window.PROJECTS || [];
  S.addText({
    tr: { "work.heading": "Seçili <em>işler</em>", "work.lead": "Kategoriye göre göz atın. Sıralama yok; dilediğiniz yerden başlayın.", "work.all": "Tümü", "work.live": "Canlı", "work.pdf": "PDF portfolyo indir" },
    en: { "work.heading": "Selected <em>work</em>", "work.lead": "Browse by category. No ranking; start wherever you like.", "work.all": "All", "work.live": "Live", "work.pdf": "Download PDF portfolio" }
  });

  var keys = S.CATEGORIES.map(function (c) { return c.key; });
  var active = (location.hash || "").slice(1);
  if (keys.indexOf(active) < 0) active = "all";

  function renderTabs() {
    var tabs = document.getElementById("tabs");
    var list = [{ key: "all", tr: S.t("work.all"), en: S.t("work.all") }].concat(S.CATEGORIES);
    tabs.innerHTML = list.map(function (c) {
      return '<button class="tab" role="tab" type="button" data-key="' + c.key + '" aria-selected="' + (c.key === active) + '">' + S.esc(c[S.lang()]) + "</button>";
    }).join("");
    tabs.querySelectorAll(".tab").forEach(function (b) {
      b.addEventListener("click", function () {
        active = b.getAttribute("data-key"); S.sound.tick();
        try { history.replaceState(null, "", active === "all" ? location.pathname : "#" + active); } catch (e) {}
        renderTabs(); renderGrid();
      });
    });
  }

  function cardFor(p, cat) {
    var media = p.cover ? '<img src="' + S.esc(S.url(p.cover)) + '" alt="" loading="lazy">' : S.artFor(cat);
    return '<a class="card is-project reveal" href="/isler/' + S.esc(p.id) + '">' +
      '<div class="card-media"' + (p.coverRatio ? ' style="aspect-ratio:' + S.esc(p.coverRatio) + '"' : "") + ">" + media + (p.embed ? '<span class="badge">' + S.esc(S.t("work.live")) + "</span>" : "") + "</div>" +
      '<div class="card-body"><div>' + S.tag(cat) + '<h3>' + S.esc(S.pick(p.title)) + "</h3><p>" + S.esc(S.pick(p.summary) || cat[S.lang()]) + "</p></div>" +
      (p.year ? '<span class="year">' + S.esc(p.year) + "</span>" : "") + "</div></a>";
  }
  function placeholderFor(cat) {
    return '<article class="card is-placeholder reveal">' +
      '<div class="card-media">' + S.artFor(cat) + "</div>" +
      '<div class="card-body"><div><h3>' + S.esc(cat[S.lang()]) + '</h3><p class="cap">' + S.esc(S.pick(cat.cap)) + "</p></div></div></article>";
  }
  function renderGrid() {
    var grid = document.getElementById("grid");
    var cats = active === "all" ? S.CATEGORIES : S.CATEGORIES.filter(function (c) { return c.key === active; });
    var html = "";
    cats.forEach(function (cat) {
      /* Tümü: yalnızca ana başlıklar (alt işler ana kartın içinde). Kategori seçiliyken alt işler kendi türü altında tek tek görünür, ana kart gizlenir. */
      var items = projects.filter(function (p) {
        if (p.category !== cat.key) return false;
        if (active === "all") return !p.parent;
        return !projects.some(function (x) { return x.parent === p.id; });
      });
      if (!items.length) { html += placeholderFor(cat); return; }
      if (active === "all") { html += items.map(function (p) { return cardFor(p, cat); }).join(""); return; }
      /* Tek kategori seçiliyken işler türlerine göre alt başlıklarla gruplanır */
      var fmts = (S.FORMATS[cat.key] || []).concat([{ key: "" }]);
      fmts.forEach(function (f) {
        var list = items.filter(function (p) { return f.key ? p.format === f.key : !S.format(cat.key, p.format); });
        if (!list.length) return;
        if (f.key) html += '<h2 class="fmt-title reveal">' + S.esc(f[S.lang()]) + "</h2>";
        var cards = list.map(function (p) { return cardFor(p, cat); }).join("");
        html += f.cols === 2 ? '<div class="sub-grid two">' + cards + "</div>" : cards;
      });
    });
    grid.innerHTML = html;
    S.observe(grid.querySelectorAll(".reveal"));
  }

  window.addEventListener("hashchange", function () {
    var h = (location.hash || "").slice(1);
    active = keys.indexOf(h) < 0 ? "all" : h;
    renderTabs(); renderGrid();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* PDF portfolyo hazır olunca yolunu buraya yazın, ör. "/files/mehmet-akbas-portfolyo.pdf" */
  var PORTFOLIO_PDF = "";
  if (PORTFOLIO_PDF) { var pb = document.getElementById("pdfBtn"); pb.href = PORTFOLIO_PDF; pb.hidden = false; }

  S.onLang(function () { document.title = S.t("nav.work") + " · Mehmet Akbaş"; renderTabs(); renderGrid(); });
  S.init();
})();
