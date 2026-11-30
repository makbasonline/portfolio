/* Telefon çerçevesinde dikey işler (Reels kapakları vb.) + yelpaze gibi açılan kart destesi.
   Kullanım (data/projects.js): stories: [{ title: {tr, en}, items: [{ src, thumb, title }] }]
   Her grup ayrı bir gösterim olarak çıkar; yeni grup için listeye bir blok daha ekleyin. */
(function () {
  var S = window.Site;
  S.addText({
    tr: { "st.hint": "Sıradakine geçmek için dokunun ya da desteden birini seçin.", "st.prev": "Önceki", "st.next": "Sonraki" },
    en: { "st.hint": "Tap for the next one, or pick one from the deck.", "st.prev": "Previous", "st.next": "Next" }
  });
  /* Reels ekranını andıran sade çizgi simgeler */
  var UI = '<svg class="st-ui" viewBox="0 0 90 160" preserveAspectRatio="xMaxYMax meet" aria-hidden="true"><g>' +
    '<path d="M75 92c-2.2-2.6-6.4-2-6.9 1.6-.4 3 2.7 5.4 6.9 8.4 4.2-3 7.3-5.4 6.9-8.4-.5-3.6-4.7-4.2-6.9-1.6z"/>' +
    '<path d="M69 113.5a6.2 6.2 0 1 1 3 5.3l-3.4 1 1-3.1a6.2 6.2 0 0 1-.6-3.2z"/>' +
    '<path d="M68.5 131l13.5-5.5-5.5 13.5-2.2-5.8z"/>' +
    "</g></svg>";
  var PLAY = '<svg class="st-play" viewBox="0 0 40 40" aria-hidden="true"><path d="M15 11.5v17l14-8.5z"/></svg>';

  function html(g, gi) {
    var items = g.items || [];
    var cards = items.map(function (it, i) {
      return '<button class="st-card" type="button" style="--i:' + i + ";--n:" + items.length + '" data-i="' + i + '" aria-label="' + S.esc(S.pick(it.title) || "") + '">' +
        '<img src="' + S.esc(S.url(it.thumb || it.src)) + '" alt="" loading="lazy"></button>';
    }).join("");
    return '<section class="st-group reveal" id="set-' + gi + '">' +
      (S.pick(g.title) ? '<h2 class="sub-title st-title">' + S.esc(S.pick(g.title)) + "</h2>" : "") +
      '<div class="st-wrap">' +
        '<div class="st-phone">' +
          '<svg class="st-frame" viewBox="0 0 300 560" preserveAspectRatio="none" aria-hidden="true"><g filter="url(#rough)">' +
            '<rect x="2" y="2" width="296" height="556" rx="38"/><path d="M128 20 H172"/></g></svg>' +
          '<div class="st-screen">' +
            '<img class="st-img" alt="">' + PLAY + UI +
            '<button class="st-tap prev" type="button" aria-label="' + S.esc(S.t("st.prev")) + '"></button>' +
            '<button class="st-tap next" type="button" aria-label="' + S.esc(S.t("st.next")) + '"></button>' +
          "</div>" +
        "</div>" +
        '<div class="st-side"><div class="st-deck">' + cards + "</div></div>" +
      "</div></section>";
  }

  function mount(root, g) {
    var items = g.items || [];
    if (!items.length) return;
    var img = root.querySelector(".st-img"), cards = root.querySelectorAll(".st-card"), screen = root.querySelector(".st-screen");
    var cur = 0;
    function show(i, quiet) {
      if (!quiet) S.sound.flip();
      cur = (i + items.length) % items.length;
      img.classList.remove("in"); void img.offsetWidth;
      img.src = S.url(items[cur].src);
      img.alt = S.pick(items[cur].title) || "";
      img.classList.add("in");
      cards.forEach(function (c, k) { c.classList.toggle("on", k === cur); });
      var nx = new Image(); nx.src = S.url(items[(cur + 1) % items.length].src);
    }
    root.querySelector(".st-tap.prev").addEventListener("click", function () { show(cur - 1); });
    root.querySelector(".st-tap.next").addEventListener("click", function () { show(cur + 1); });
    cards.forEach(function (c) {
      c.addEventListener("click", function () {
        show(+c.getAttribute("data-i"));
        if (matchMedia("(max-width: 860px)").matches) screen.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    });
    var sx = null;
    screen.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
    screen.addEventListener("touchend", function (e) {
      if (sx === null) return;
      var dx = e.changedTouches[0].clientX - sx; sx = null;
      if (Math.abs(dx) > 40) show(cur + (dx < 0 ? 1 : -1));
    }, { passive: true });
    show(0, true);
  }

  /* row: { base, n } → kapaklar tek satırda yan yana; tıklayınca yakınlaştırılabilir tam ekran (Grid.open) */
  function pad2(i) { return (i < 9 ? "0" : "") + (i + 1); }
  function rowHtml(g, gi) {
    var r = g.row, cells = "";
    for (var i = 0; i < r.n; i++) cells += '<button class="st-rcard" type="button" data-i="' + i + '"><img src="' + S.esc(S.url(r.base + pad2(i) + "-th.webp")) + '" alt="" loading="lazy"></button>';
    return '<section class="st-group st-rowgrp reveal" id="set-' + gi + '">' +
      (S.pick(g.title) ? '<h2 class="sub-title st-title">' + S.esc(S.pick(g.title)) + "</h2>" : "") +
      '<div class="st-rowwrap"><button class="st-rnav prev" type="button" aria-label="' + S.esc(S.t("st.prev")) + '">' + S.arrow("l") + '</button>' +
      '<div class="st-row">' + cells + '</div><button class="st-rnav next" type="button" aria-label="' + S.esc(S.t("st.next")) + '">' + S.arrow("r") + '</button></div></section>';
  }
  function rowMount(el, g) {
    var items = []; for (var i = 0; i < g.row.n; i++) items.push([1080, 1920]);
    var gg = { base: g.row.base, items: items };
    var row = el.querySelector(".st-row");
    function step(d) { var c = row.querySelector(".st-rcard"); S.sound.tick(); row.scrollBy({ left: d * (c ? c.offsetWidth + 14 : 200), behavior: "smooth" }); }
    el.querySelector(".st-rnav.prev").addEventListener("click", function () { step(-1); });
    el.querySelector(".st-rnav.next").addEventListener("click", function () { step(1); });
    /* fareyle sürükleyerek kaydırma */
    var dx = null, sl = 0, moved = false;
    row.addEventListener("pointerdown", function (e) { if (e.pointerType !== "mouse") return; dx = e.clientX; sl = row.scrollLeft; moved = false; row.classList.add("drag"); });
    window.addEventListener("pointermove", function (e) { if (dx === null) return; var d = e.clientX - dx; if (Math.abs(d) > 4) moved = true; row.scrollLeft = sl - d; });
    window.addEventListener("pointerup", function () { if (dx === null) return; dx = null; row.classList.remove("drag"); });
    row.addEventListener("click", function (e) { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
    /* açılışta ortadaki kartlardan biri ortada dursun, iki yanı dolu görünsün */
    requestAnimationFrame(function () { var c = row.querySelector(".st-rcard"); if (c) row.scrollLeft = Math.min(2, g.row.n - 1) * (c.offsetWidth + 14); });
    row.addEventListener("click", function (e) {
      var b = e.target.closest(".st-rcard"); if (!b || !window.Grid) return;
      S.sound.tick(); window.Grid.open(gg, +b.getAttribute("data-i"));
    });
  }

  window.Stories = {
    html: function (groups) {
      groups = groups || [];
      var rows = groups.map(function (g, gi) { return g.row ? rowHtml(g, gi) : ""; }).join("");
      var sets = groups.map(function (g, gi) { return g.row ? "" : html(g, gi); }).join("");
      return rows + '<div class="st-sets">' + sets + '</div><p class="st-hint">' + S.esc(S.t("st.hint")) + "</p>";
    },
    mount: function (container, groups) {
      (groups || []).forEach(function (g, gi) { var el = container.querySelector("#set-" + gi); if (el) (g.row ? rowMount : mount)(el, g); });
    }
  };
})();
