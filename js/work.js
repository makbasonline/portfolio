/* İşler sayfası: kategori filtreleri ve proje kartları */
(function () {
  var S = Site, projects = window.PROJECTS || [];
  S.addText({
    tr: { "work.heading": "Seçili <em>işler</em>", "work.lead": "Kategoriye göre göz atın. Sıralama yok; dilediğiniz yerden başlayın.", "work.all": "Tümü", "work.live": "Canlı", "work.pdf": "PDF portfolyo indir" },
    en: { "work.heading": "Selected <em>work</em>", "work.lead": "Browse by category. No ranking; start wherever you like.", "work.all": "All", "work.live": "Live", "work.pdf": "Download PDF portfolio" }
  });

  /* Geri dönüşte tarayıcının eski kaydırma konumunu yeni içeriğe uygulamasını engelle */
  try { if ("scrollRestoration" in history) history.scrollRestoration = "manual"; } catch (e) {}
  var keys = S.liveCats().map(function (c) { return c.key; });
  function fromHash() { var h = (location.hash || "").slice(1); h = S.OLD_CATS[h] || h; return keys.indexOf(h) < 0 ? "all" : h; }
  var active = fromHash();
  if (active !== "all") { var h0 = S.catHref(S.category(active)); if (h0.indexOf("#") < 0) location.replace(h0); }

  function renderTabs() {
    var tabs = document.getElementById("tabs");
    var list = [{ key: "all", tr: S.t("work.all"), en: S.t("work.all") }].concat(S.liveCats());
    tabs.innerHTML = list.map(function (c) {
      return '<button class="tab" role="tab" type="button" data-key="' + c.key + '" aria-selected="' + (c.key === active) + '">' + S.esc(c[S.lang()]) + "</button>";
    }).join("");
    tabs.querySelectorAll(".tab").forEach(function (b) {
      b.addEventListener("click", function () {
        var k = b.getAttribute("data-key"); S.sound.tick();
        /* tek işi olan kategori doğrudan o işi açar */
        if (k !== "all") { var href = S.catHref(S.category(k)); if (href.indexOf("#") < 0) { location.href = href; return; } }
        active = k;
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
  /* Kategori listesinde doğrudan oynayan dikey videolar (ör. Bağımsız İşler > Reels) */
  function inlineFor(p) {
    return '<section class="inline-set reveal"><h3 class="inline-title">' + S.esc(S.pick(p.title)) + "</h3>" +
      '<div class="inline-videos">' + (p.videos || []).map(function (v) {
        return '<video src="' + S.esc(S.url(v.src)) + '" poster="' + S.esc(S.url(v.poster || "")) + '" controls playsinline preload="none"></video>';
      }).join("") + "</div></section>";
  }
  function placeholderFor(cat) {
    return '<article class="card is-placeholder reveal">' +
      '<div class="cat-frame"><div class="card-media">' + (cat.cover ? '<img src="' + S.esc(S.url(cat.cover)) + '" alt="" loading="lazy">' : S.artFor(cat)) + "</div>" + S.CAT_RING + "</div>" +
      '<div class="card-body"><div><h3>' + S.esc(cat[S.lang()]) + '</h3><p class="cap">' + S.esc(S.pick(cat.cap)) + "</p></div></div></article>";
  }
  /* Tümü: kategori kutuları. Bir kategori seçiliyse o kategorinin işleri (alt işler kendi ana kutusunun içinde). */
  function renderGrid() {
    var grid = document.getElementById("grid");
    var html;
    if (active === "all") html = S.liveCats().map(S.catCard).join("");
    else {
      var cat = S.category(active);
      var cards = projects.filter(function (p) { return p.category === cat.key && !p.parent; }).map(function (p) { return p.inline ? inlineFor(p) : cardFor(p, cat); }).join("");
      if (!cards) cards = placeholderFor(cat);
      html = cat.cols === 2 ? '<div class="sub-grid two">' + cards + "</div>" : cards;
    }
    grid.innerHTML = html;
    S.observe(grid.querySelectorAll(".reveal"));
  }

  var allY = 0;
  window.addEventListener("hashchange", function () {
    var was = active;
    if (was === "all") allY = window.scrollY;
    active = fromHash();
    renderTabs(); renderGrid();
    /* Anında başa: kayarken yapılan dokunuş yanlış kutuyu açmasın */
    window.scrollTo(0, active === "all" && was !== "all" ? allY : 0);
  });

  /* PDF portfolyo hazır olunca yolunu buraya yazın, ör. "/files/mehmet-akbas-portfolyo.pdf" */
  var PORTFOLIO_PDF = "";
  if (PORTFOLIO_PDF) { var pb = document.getElementById("pdfBtn"); pb.href = PORTFOLIO_PDF; pb.hidden = false; }

  S.onLang(function () { document.title = S.t("nav.work") + " · Mehmet Akbaş"; renderTabs(); renderGrid(); });
  S.init();
})();
