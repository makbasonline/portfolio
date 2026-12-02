/* ÖNİZLEME: ana sayfa sunum tarzları. Yalnızca adreste ?tarz=... varsa çalışır;
   yoksa ana sayfa hiç değişmez. Karar verilince bu dosya silinecek. */
(function () {
  var m = /[?&]tarz=([a-z-]+)/.exec(location.search);
  if (!m) return;
  var S = Site, P = window.PROJECTS || [];
  var STYLES = [
    ["dergi", "Dergi düzeni"], ["iki-sutun", "İki sütun"], ["dizin", "Dizin listesi"],
    ["yatay", "Yatay şerit"], ["kartlar", "Üst üste kartlar"], ["bento", "Bento ızgara"]
  ];
  var cur = m[1];
  if (!STYLES.some(function (s) { return s[0] === cur; })) cur = "dergi";

  var SHORT = {
    "elder-rapor": { tr: "Elder Sektör Raporu 2025", en: "Elder Sector Report 2025", h: { tr: "Elektrik dağıtımının bir yılı, 89 sayfada", en: "A year of electricity distribution, in 89 pages" } },
    "cop31": { tr: "Elder · COP31 Standı", en: "Elder · COP31 Stand", h: { tr: "Elder için COP31 fuar standı", en: "Elder's stand at COP31" } },
    "tugiad-sunum": { tr: "TÜGİAD · Merkez Bankası Sunumu", en: "TÜGİAD · Central Bank Presentation", h: { tr: "TÜGİAD'ın Merkez Bankası sunumu", en: "TÜGİAD's Central Bank presentation" } },
    "kiosk": { tr: "COP31 İnteraktif Kiosk", en: "COP31 Interactive Kiosk", h: { tr: "Fuar için dokunmatik kiosk", en: "A touchscreen kiosk for the fair" } },
    "infografik": { tr: "İnfografik ve Harita Seçkisi", en: "Infographics and Maps", h: { tr: "Haritalar ve veri görselleri", en: "Maps and data graphics" } },
    "zirve": { tr: "TÜGİAD · Ekonomi Zirvesi", en: "TÜGİAD · Economy Summit", h: { tr: "Ekonomi Zirvesi'nin sahnesi ve basılı işleri", en: "Stage and print for the Economy Summit" } },
    "kolaj": { tr: "Kolaj Seçkisi", en: "Collage Selection", h: { tr: "Haber için kolajlar", en: "Collages for news" } },
    "creative-agency": { tr: "Freeze Frame · Creative Agency", en: "Freeze Frame · Creative Agency", h: { tr: "Freeze Frame serisi", en: "Freeze Frame series" } }
  };
  var IDS = ["elder-rapor", "cop31", "tugiad-sunum", "kiosk", "infografik", "zirve", "kolaj", "creative-agency"];
  var W = IDS.map(function (id) {
    var p = P.filter(function (x) { return x.id === id; })[0];
    if (!p) return null;
    var c = S.category(p.category) || {};
    return { id: id, href: "/isler/" + id, img: S.url(p.cover), title: S.pick(SHORT[id]), head: S.pick(SHORT[id].h), cat: S.pick(c), year: p.year || "", sum: S.pick(p.summary) };
  }).filter(Boolean);
  var e = S.esc;

  function im(w, cls) { return '<span class="tz-im ' + (cls || "") + '"><img src="' + e(w.img) + '" alt="" loading="lazy"></span>'; }
  function meta(w) { return e(w.cat) + (w.year ? " · " + w.year : ""); }

  var R = {
    dergi: function () {
      var a = W[0], side = W.slice(1, 4), low = W.slice(4, 7);
      return '<div class="tz-dergi">' +
        '<a class="tz-lead" href="' + a.href + '">' + im(a) + '<span class="tz-kick">' + e(a.cat) + '</span><h3>' + e(a.head) + '</h3><p>' + e(a.title) + '</p></a>' +
        '<div class="tz-side">' + side.map(function (w) { return '<a href="' + w.href + '">' + im(w) + '<span><span class="tz-kick">' + e(w.cat) + '</span><h4>' + e(w.head) + '</h4></span></a>'; }).join("") + '</div>' +
        '<div class="tz-low">' + low.map(function (w) { return '<a href="' + w.href + '">' + im(w) + '<span class="tz-kick">' + e(w.cat) + '</span><h4>' + e(w.head) + '</h4></a>'; }).join("") + '</div></div>';
    },
    "iki-sutun": function () {
      return '<div class="tz-iki">' + W.slice(0, 6).map(function (w) { return '<a href="' + w.href + '">' + im(w) + '<span class="tz-cap"><b>' + e(w.title) + '</b><span>' + meta(w) + '</span></span></a>'; }).join("") + '</div>';
    },
    dizin: function () {
      return '<div class="tz-dizin">' + W.map(function (w) { return '<a href="' + w.href + '" data-img="' + e(w.img) + '"><span class="tz-th"><img src="' + e(w.img) + '" alt="" loading="lazy"></span><b>' + e(w.title) + '</b><span>' + e(w.cat) + '</span><span>' + w.year + '</span></a>'; }).join("") + '<span class="tz-prev"><img alt=""></span></div>';
    },
    yatay: function () {
      return '<div class="tz-yatay"><div class="tz-strip">' + W.map(function (w) { return '<a href="' + w.href + '" draggable="false">' + im(w) + '<span class="tz-cap"><b>' + e(w.title) + '</b><span>' + e(w.cat) + '</span></span></a>'; }).join("") + '</div>' +
        '<div class="tz-ctrl"><button class="tz-ar" data-d="-1" aria-label="Geri">←</button><button class="tz-ar" data-d="1" aria-label="İleri">→</button><span class="tz-bar"><i></i></span></div></div>';
    },
    kartlar: function () {
      return '<div class="tz-kartlar">' + W.slice(0, 6).map(function (w, i) { return '<a class="tz-k" href="' + w.href + '" style="top:calc(84px + ' + (i * 18) + 'px)"><span class="tz-kh"><b>' + e(w.title) + '</b><span>' + meta(w) + '</span></span><span class="tz-kb"><span class="tz-kt"><h3>' + e(w.head) + '</h3><p>' + e(w.sum) + '</p><em>' + (S.lang() === "en" ? "Open project" : "Projeyi aç") + '</em></span>' + im(w) + '</span></a>'; }).join("") + '</div>';
    },
    bento: function () {
      var cls = ["b-a", "b-b", "", "", "b-txt", "", "", ""];
      return '<div class="tz-bento">' + W.slice(0, 7).map(function (w, i) {
        var box = '<a class="' + cls[i] + '" href="' + w.href + '">' + im(w) + '<span class="tz-pill">' + e(w.title) + '</span></a>';
        if (i === 4) box = '<div class="b-txt"><h3>Mehmet <em>Akbaş</em></h3><p>' + e(S.t("title")) + '. Ankara.</p></div>' + box;
        return box;
      }).join("") + '</div>';
    }
  };

  function render() {
    var g = document.getElementById("featured");
    if (!g) return;
    g.className = "tz-wrap";
    g.innerHTML = R[cur]();
    wire(g);
  }

  function wire(g) {
    var d = g.querySelector(".tz-dizin");
    if (d) {
      var pv = d.querySelector(".tz-prev"), pi = pv.querySelector("img");
      d.querySelectorAll("a").forEach(function (a) {
        a.addEventListener("mouseenter", function () { pi.src = a.getAttribute("data-img"); pv.classList.add("on"); });
        a.addEventListener("mouseleave", function () { pv.classList.remove("on"); });
      });
      d.addEventListener("mousemove", function (ev) { var r = d.getBoundingClientRect(); pv.style.transform = "translate(" + (ev.clientX - r.left + 28) + "px," + (ev.clientY - r.top - 120) + "px) rotate(2deg)"; });
    }
    var st = g.querySelector(".tz-strip");
    if (st) {
      var bar = g.querySelector(".tz-bar i");
      function upd() { var max = st.scrollWidth - st.clientWidth; bar.style.left = (max ? st.scrollLeft / max * 78 : 0) + "%"; }
      st.addEventListener("scroll", upd, { passive: true }); upd();
      g.querySelectorAll(".tz-ar").forEach(function (b) { b.addEventListener("click", function () { st.scrollBy({ left: +b.dataset.d * st.clientWidth * 0.6, behavior: "smooth" }); if (S.sound && S.sound.click) S.sound.click(); }); });
      var down = false, sx = 0, sl = 0, moved = false;
      st.addEventListener("mousedown", function (ev) { down = true; moved = false; sx = ev.clientX; sl = st.scrollLeft; st.classList.add("drag"); });
      window.addEventListener("mousemove", function (ev) { if (!down) return; var dx = ev.clientX - sx; if (Math.abs(dx) > 4) moved = true; st.scrollLeft = sl - dx; });
      window.addEventListener("mouseup", function () { down = false; st.classList.remove("drag"); });
      st.addEventListener("click", function (ev) { if (moved) { ev.preventDefault(); moved = false; } }, true);
    }
  }

  /* Tarz seçici şerit */
  var bar = document.createElement("nav");
  bar.className = "tz-switch";
  bar.innerHTML = '<span>Önizleme</span>' + STYLES.map(function (s) { return '<a href="/?tarz=' + s[0] + '#one-cikan"' + (s[0] === cur ? ' class="on"' : "") + '>' + s[1] + '</a>'; }).join("");
  document.body.appendChild(bar);
  document.body.classList.add("tz-on");

  S.onLang(render);
  render();
})();
