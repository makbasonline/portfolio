/* Proje (vaka çalışması) sayfası: /isler/<proje-id>
   İçerik data/projects.js dosyasından gelir; boş alanlar gösterilmez. */
(function () {
  var S = Site, projects = window.PROJECTS || [];
  S.addText({
    tr: {
      "p.back": "Tüm işler", "p.notfound": "Bu proje bulunamadı.", "p.approach": "Yaklaşım",
      "p.hint": "Sunum burada çalışıyor; dokunarak ya da tıklayarak gezinebilirsiniz.",
      "p.full": "Tam ekran", "p.download": "Raporu indir", "p.page": "Ayrı sayfada aç", "p.prev": "Önceki proje", "p.next": "Sonraki proje",
      "spec.client": "Müşteri", "spec.role": "Rol", "spec.software": "Araçlar", "spec.size": "Format",
      "spec.pages": "Sayfa / katman", "spec.date": "Tarih"
    },
    en: {
      "p.back": "All work", "p.notfound": "This project could not be found.", "p.approach": "Approach",
      "p.hint": "The presentation runs right here; tap or click to explore.",
      "p.full": "Full screen", "p.download": "Download report", "p.page": "Open in new page", "p.prev": "Previous project", "p.next": "Next project",
      "spec.client": "Client", "spec.role": "Role", "spec.software": "Tools", "spec.size": "Format",
      "spec.pages": "Pages / layers", "spec.date": "Date"
    }
  });

  var m = /^\/isler\/([^\/?#]+)/.exec(location.pathname);
  var id = m ? decodeURIComponent(m[1]) : new URLSearchParams(location.search).get("id");
  var idx = -1;
  projects.forEach(function (p, i) { if (p.id === id) idx = i; });
  var p = projects[idx];
  var main = document.getElementById("project");

  function spec(label, v) { var s = S.pick(v); return s ? "<div><dt>" + S.esc(label) + "</dt><dd>" + S.esc(s) + "</dd></div>" : ""; }
  function paras(v) {
    var s = S.pick(v); if (!s) return "";
    return s.split(/\n\s*\n/).map(function (x) { return "<p>" + S.esc(x.trim()) + "</p>"; }).join("");
  }
  function figure(g) {
    var src = typeof g === "string" ? g : g.src;
    var cap = typeof g === "string" ? "" : S.pick(g.caption);
    var cls = "pg-item" + (g.layout === "half" ? " half" : "");
    return '<figure class="' + cls + ' reveal"><img src="' + S.esc(S.url(src)) + '" alt="' + S.esc(cap) + '" loading="lazy">' +
      (cap ? "<figcaption>" + S.esc(cap) + "</figcaption>" : "") + "</figure>";
  }

  function render() {
    if (!p) {
      main.innerHTML = '<section class="section page-top"><a class="p-back" href="/isler">' + S.esc(S.t("p.back")) + '</a><h1 class="page-title">' + S.esc(S.t("p.notfound")) + "</h1></section>";
      document.title = "Mehmet Akbaş";
      return;
    }
    var cat = S.category(p.category);
    var sp = p.specs || {};
    var parent = p.parent ? projects.filter(function (x) { return x.id === p.parent; })[0] : null;
    var kids = projects.filter(function (x) { return x.parent === p.id; });
    var keepFrame = main.querySelector(".p-embed");
    var html = '<article class="section page-top p-case">' +
      (parent
        ? '<a class="p-back reveal" href="/isler/' + S.esc(parent.id) + '">' + S.arrow("l") + S.esc(S.pick(parent.title)) + "</a>"
        : '<a class="p-back reveal" href="' + (cat && S.catHref(cat) === "/isler#" + cat.key ? "/isler#" + cat.key : "/isler") + '">' + S.arrow("l") + S.esc(S.t("p.back")) + "</a>") +
      '<header class="p-head reveal"><p class="p-cat">' + S.tag(cat, p.year) + "</p>" +
      '<h1 class="page-title">' + S.esc(S.pick(p.title)) + "</h1>" +
      (S.pick(p.summary) ? '<p class="p-sum">' + S.esc(S.pick(p.summary)) + "</p>" : "") + "</header>";

    if (p.embed) {
      html += '<div class="p-embed-slot"></div>' +
        '<div class="pm-actions reveal"><p class="pm-hint">' + S.esc(S.t("p.hint")) + '</p><div class="pm-btns">' +
        '<a class="pm-page" href="' + S.esc(S.url(p.embed)) + '" target="_blank" rel="noopener">' + S.esc(S.t("p.page")) + S.arrow("ur") + "</a>" +
        '<button class="pm-open" type="button" id="fsBtn">' + S.esc(S.t("p.full")) + "</button></div></div>";
    } else if (p.cover && !kids.length && !p.stories && !p.frames && !p.long && !p.book && !p.books && !p.videos && !p.grid && !p.grids && !p.photos && !p.carousels) {
      html += '<figure class="p-cover reveal"><img src="' + S.esc(S.url(p.cover)) + '" alt=""></figure>';
    }

    /* Ana kart sayfası (Freeze Frame, Story Setleri): alt işler ikişerli kartlar halinde */
    if (kids.length) {
      html += '<div class="grid p-kids"><div class="sub-grid two">' + kids.map(function (k) {
        return '<a class="card is-project reveal" href="/isler/' + S.esc(k.id) + '"><div class="card-media"' + (k.coverRatio ? ' style="aspect-ratio:' + S.esc(k.coverRatio) + '"' : "") + ">" +
          '<img src="' + S.esc(S.url(k.cover)) + '" alt="" loading="lazy"></div>' +
          '<div class="card-body"><div><h3>' + S.esc(S.pick(k.title)) + "</h3>" + (S.pick(k.summary) ? "<p>" + S.esc(S.pick(k.summary)) + "</p>" : "") + "</div></div></a>";
      }).join("") + "</div></div>";
    }
    /* Dikey videolar yan yana; ses kullanıcı oynatınca açılır */
    if (p.videos && p.videos.length) {
      html += '<div class="p-videos reveal">' + p.videos.map(function (v) {
        return '<video src="' + S.esc(S.url(v.src)) + '" poster="' + S.esc(S.url(v.poster || "")) + '" controls playsinline preload="none"></video>';
      }).join("") + "</div>";
    }
    if (p.grid && window.Grid) html += window.Grid.html(p.grid);
    if (p.grids && window.Grid) p.grids.forEach(function (g, i) { html += '<section class="p-gsec" data-gi="' + i + '">' + window.Grid.html(Object.assign({ hint: i === 0 }, g)) + "</section>"; });
    if (p.carousels && window.Carousels) html += window.Carousels.html(p.carousels);
    if (p.stories && window.Stories) html += window.Stories.html(p.stories);
    if (p.book && window.Book) html += window.Book.html(p.book);
    if (p.books && window.Book) p.books.forEach(function (b, i) { html += window.Book.html(Object.assign({ hint: i === 0 }, b)); });
    if (p.photos && window.Grid) html += '<section class="p-gsec p-photos">' + window.Grid.html(Object.assign({ hint: false }, p.photos)) + "</section>";
    if (p.long) {
      /* Uzun sunum görseli (Behance sayfası gibi): dikey parçalar halinde, boşluksuz */
      var lg = p.long, tiles = "";
      for (var ti = 1; ti <= lg.tiles; ti++) {
        var tb = lg.base + "p" + ti, ws = lg.widths || [900, 1400], big = ws[ws.length - 1], mx = lg.max || 1400;
        tiles += '<img src="' + S.esc(tb + "-" + big + ".webp") + '" srcset="' + S.esc(ws.map(function (w) { return tb + "-" + w + ".webp " + w + "w"; }).join(", ")) + '" sizes="(max-width: ' + mx + 'px) 100vw, ' + mx + 'px" width="' + big + '" height="' + (ti === lg.tiles && lg.last ? lg.last : 1500) + '" alt="' + (ti === 1 ? S.esc(S.pick(p.title)) : "") + '"' + (ti > 1 ? ' loading="lazy"' : "") + ">";
      }
      html += '<div class="p-long reveal"' + (lg.max ? ' style="max-width:' + (+lg.max) + 'px"' : "") + ">" + tiles + "</div>";
    }

    var specs = spec(S.t("spec.client"), sp.client) + spec(S.t("spec.role"), sp.role) + spec(S.t("spec.software"), sp.software) +
      spec(S.t("spec.size"), sp.size) + spec(S.t("spec.pages"), sp.pages) + spec(S.t("spec.date"), sp.date);
    var approach = paras(p.approach);
    if (specs || approach) {
      html += '<div class="p-info' + (approach ? "" : " solo") + '">' +
        (specs ? '<dl class="pm-specs reveal">' + specs + "</dl>" : "") +
        (approach ? '<div class="p-approach reveal"><h2 class="col-title">' + S.esc(S.t("p.approach")) + "</h2>" + approach + "</div>" : "") +
        "</div>";
    }
    if (p.download && S.pick(p.download)) {
      html += '<p class="p-dl reveal"><a class="pm-open" href="' + S.esc(S.url(S.pick(p.download))) + '" download>' + S.esc(S.t("p.download")) + S.arrow("d", "hd-cur") + "</a>" +
        (S.pick(p.downloadSize) ? '<span class="p-dl-size">' + S.esc(S.pick(p.downloadSize)) + "</span>" : "") + "</p>";
    }
    if (p.link) html += '<p class="p-dl reveal"><a class="pm-open" href="' + S.esc(p.link.href) + '">' + S.esc(S.pick(p.link)) + "</a></p>";
    if (p.gallery && p.gallery.length) html += '<div class="p-gallery">' + p.gallery.map(figure).join("") + "</div>";

    /* önceki / sonraki: alt işler kendi kardeşleri arasında, diğerleri ana işler arasında döner */
    var ring = projects.filter(function (x) { return p.parent ? x.parent === p.parent : !x.parent; });
    var ri = ring.indexOf(p);
    if (ring.length > 1) {
      var prev = ring[(ri - 1 + ring.length) % ring.length], next = ring[(ri + 1) % ring.length];
      html += '<nav class="p-nav">' +
        '<a href="/isler/' + S.esc(prev.id) + '"><span>' + S.esc(S.t("p.prev")) + "</span><b>" + S.esc(S.pick(prev.title)) + "</b></a>" +
        '<a class="next" href="/isler/' + S.esc(next.id) + '"><span>' + S.esc(S.t("p.next")) + "</span><b>" + S.esc(S.pick(next.title)) + "</b></a></nav>";
    }
    html += "</article>";

    if (keepFrame) keepFrame.parentNode.removeChild(keepFrame); /* dil değişince canlı sunum baştan yüklenmesin */
    main.innerHTML = html;
    var slot = main.querySelector(".p-embed-slot");
    if (slot) {
      var box = keepFrame;
      if (!box) {
        box = document.createElement("div");
        box.className = "pm-embed p-embed reveal" + (p.embedTall ? " pm-embed-tall" : "");
        box.innerHTML = '<iframe src="' + S.esc(S.url(p.embed)) + '" title="' + S.esc(S.pick(p.title)) + '" allow="fullscreen"></iframe>';
      }
      slot.parentNode.replaceChild(box, slot);
      document.getElementById("fsBtn").addEventListener("click", function () {
        var req = box.requestFullscreen || box.webkitRequestFullscreen;
        var open = function () { window.open(S.url(p.embed), "_blank", "noopener"); };
        if (req && (document.fullscreenEnabled || document.webkitFullscreenEnabled)) {
          try { var r = req.call(box); if (r && r.catch) r.catch(open); } catch (x) { open(); }
        } else open();
      });
    }
    if (p.grid && window.Grid) window.Grid.mount(main, p.grid);
    if (p.grids && window.Grid) main.querySelectorAll(".p-gsec").forEach(function (el) { window.Grid.mount(el, p.grids[+el.getAttribute("data-gi")]); });
    if (p.carousels && window.Carousels) window.Carousels.mount(main, p.carousels);
    if (p.stories && window.Stories) window.Stories.mount(main, p.stories);
    if ((p.book || p.books) && window.Book) window.Book.mount(main, p.book || p.books);
    if (p.photos && window.Grid) { var ph = main.querySelector(".p-photos"); if (ph) window.Grid.mount(ph, p.photos); }
    S.observe(main.querySelectorAll(".reveal"));
    document.title = S.pick(p.title) + " · Mehmet Akbaş";
  }

  S.onLang(render);
  S.init();
})();
