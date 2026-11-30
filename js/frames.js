/* Freeze frame setleri: açıklama + teknik bilgiler, altında kareler (ilk kare büyük, diğerleri ikili).
   Kullanım (data/projects.js):
   frames: [{ title, kicker, desc, specs: { layers, resolution, software, role, year },
              base: "/projects/freeze-frame/<set>/",
              items: [{ name, bg: "#hex", raw: true, cut: true }] }]
   Dosya adları: scene<N>-1280/1920/2560.webp, raw<N>.webp, cut<N>.webp (N = sıra, 1'den başlar). */
(function () {
  var S = window.Site;
  S.addText({
    tr: { "fr.replay": "Yeniden oynat", "fr.layers": "Katman", "fr.res": "Çözünürlük", "fr.soft": "Yazılım", "fr.role": "Rol", "fr.year": "Yıl" },
    en: { "fr.replay": "Replay", "fr.layers": "Layers", "fr.res": "Resolution", "fr.soft": "Software", "fr.role": "Role", "fr.year": "Year" }
  });
  function spec(label, v) { var s = S.pick(v); return s ? "<div><dt>" + S.esc(label) + "</dt><dd>" + S.esc(s) + "</dd></div>" : ""; }

  /* Kareler sabit ve net gösterilir (kurulma animasyonu kaldırıldı). */
  function frame(set, it, n) {
    var sc = set.base + "scene" + n;
    return '<figure class="ff static done reveal">' +
      '<img class="ff-final" src="' + S.esc(sc + "-1920.webp") + '" srcset="' + S.esc(sc + "-1280.webp 1280w, " + sc + "-1920.webp 1920w, " + sc + "-2560.webp 2560w") + '"' +
        ' sizes="(max-width: 860px) 100vw, ' + (n === 1 ? "1200px" : "600px") + '" alt="' + S.esc(it.name || "") + '" loading="lazy">' +
      "</figure>";
  }

  function html(set, si) {
    var sp = set.specs || {};
    var specs = spec(S.t("fr.layers"), sp.layers) + spec(S.t("fr.res"), sp.resolution) + spec(S.t("fr.soft"), sp.software) + spec(S.t("fr.role"), sp.role) + spec(S.t("fr.year"), sp.year);
    return '<section class="fr-set" id="frset-' + si + '">' +
      '<div class="fr-info reveal">' +
        '<div class="fr-text">' +
          (S.pick(set.kicker) ? '<p class="fr-kicker">' + S.esc(S.pick(set.kicker)) + "</p>" : "") +
          '<h2 class="sub-title">' + S.esc(S.pick(set.title)) + "</h2>" +
          (S.pick(set.desc) ? '<p class="fr-desc">' + S.esc(S.pick(set.desc)) + "</p>" : "") +
        "</div>" +
        (specs ? '<dl class="pm-specs fr-specs">' + specs + "</dl>" : "") +
      "</div>" +
      '<div class="fr-grid">' + (set.items || []).map(function (it, i) { return frame(set, it, i + 1); }).join("") + "</div>" +
      "</section>";
  }

  function mount() {}

  window.Frames = {
    html: function (sets) { return (sets || []).map(html).join(""); },
    mount: function (c, sets) { (sets || []).forEach(function (s, i) { var el = c.querySelector("#frset-" + i); if (el) mount(el, s); }); }
  };
})();
