/* Freeze frame setleri. Her kare ekrana gelince bir kez "kurulur" (~2,5 sn):
   1) ham dikey fotoğraf, 2) arka planı ayrılmış kişi sahne renginde (varsa), 3) bitmiş kare.
   Sonra net haliyle kalır; köşedeki küçük düğmeyle yeniden oynatılabilir.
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
  var ICON = '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3M4.5 4.5v4h4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  function spec(label, v) { var s = S.pick(v); return s ? "<div><dt>" + S.esc(label) + "</dt><dd>" + S.esc(s) + "</dd></div>" : ""; }

  function frame(set, it, n) {
    var b = set.base, sc = b + "scene" + n;
    var cls = "ff" + (it.raw ? " has-raw" : "") + (it.cut ? " has-cut" : "");
    return '<figure class="' + cls + '" style="--bg:' + S.esc(it.bg || "#2C2C2C") + '">' +
      (it.raw ? '<img class="ff-raw" src="' + S.esc(b + "raw" + n + ".webp") + '" alt="" loading="lazy">' : "") +
      '<span class="ff-ground"></span>' +
      (it.cut ? '<img class="ff-cut" src="' + S.esc(b + "cut" + n + ".webp") + '" alt="" loading="lazy">' : "") +
      '<img class="ff-final" src="' + S.esc(sc + "-1920.webp") + '" srcset="' + S.esc(sc + "-1280.webp 1280w, " + sc + "-1920.webp 1920w, " + sc + "-2560.webp 2560w") + '"' +
        ' sizes="(max-width: 860px) 100vw, ' + (n === 1 ? "1200px" : "600px") + '" alt="' + S.esc(it.name || "") + '" loading="lazy">' +
      '<button class="ff-replay" type="button" aria-label="' + S.esc(S.t("fr.replay")) + '" title="' + S.esc(S.t("fr.replay")) + '">' + ICON + "</button>" +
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

  function play(f) {
    f.classList.remove("play", "done"); void f.offsetWidth;
    f.classList.add("play");
  }
  function mount(root) {
    var figs = root.querySelectorAll(".ff");
    figs.forEach(function (f) {
      var fin = f.querySelector(".ff-final");
      f.querySelector(".ff-replay").addEventListener("click", function () { S.sound.tick(); play(f); });
      fin.addEventListener("animationend", function () { f.classList.add("done"); });
    });
    if (S.reduced || !("IntersectionObserver" in window)) { figs.forEach(function (f) { f.classList.add("done", "static"); }); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        var f = e.target, imgs = f.querySelectorAll("img"), left = imgs.length;
        /* görseller yüklenince başla (en fazla 2,5 sn bekle) */
        var go = function () { if (left-- <= 1 && !f.classList.contains("play")) play(f); };
        imgs.forEach(function (im) { if (im.complete) go(); else { im.addEventListener("load", go); im.addEventListener("error", go); } });
        setTimeout(function () { if (!f.classList.contains("play")) play(f); }, 2500);
      });
    }, { threshold: 0.55 });
    figs.forEach(function (f) {
      /* tembel yüklemeyi kaldır: kare ekrana yaklaşınca tüm katmanlar hazır olsun */
      f.querySelectorAll("img").forEach(function (im) { im.loading = "eager"; });
      io.observe(f);
    });
  }

  window.Frames = {
    html: function (sets) { return (sets || []).map(html).join(""); },
    mount: function (c, sets) { (sets || []).forEach(function (s, i) { var el = c.querySelector("#frset-" + i); if (el) mount(el, s); }); }
  };
})();
