/* =========================================================
   Ortak: menü, tema, dil, kaydırınca belirme, kategoriler.
   Her sayfada <body> açılır açılmaz yüklenir; menüyü hemen çizer.
   ========================================================= */
(function () {
  var root = document.documentElement;
  var lang = root.getAttribute("lang") === "en" ? "en" : "tr";
  var page = document.body.getAttribute("data-page") || "";

  /* ---------- Kategoriler: içerik türüne göre, bu sırayla gösterilir ----------
     İçinde iş olmayan kategori menüde ve listelerde görünmez. cover: kategori kutusunun görseli. cols: 2 ise işler ikişerli dizilir. */
  var CATEGORIES = [
    { key: "kurumsal", cover: "/projects/kapak2/kurumsal.webp", art: "kurumsal-yayin", tr: "Kurumsal Yayınlar", en: "Corporate Publications", cap: { tr: "Sayfalar dizgide.", en: "Pages in layout." } },
    { key: "sosyal-medya", cover: "/projects/kapak2/sosyal-medya.webp", art: "sosyal", tr: "Sosyal Medya", en: "Social Media", cap: { tr: "Akış hazırlanıyor.", en: "Feed in progress." } },
    { key: "kolaj", cover: "/projects/kapak2/kolaj.webp", art: "kolaj", tr: "Kolaj", en: "Collage", cap: { tr: "Parçalar bir araya geliyor.", en: "Pieces coming together." } },
    { key: "illustrasyon", cover: "/projects/kapak2/illustrasyon.webp", always: true, art: "cizim", tr: "Çizim ve İllüstrasyon", en: "Drawing & Illustration", cap: { tr: "Yakında.", en: "Coming soon." } },
    { key: "infografik", cover: "/projects/kapak2/infografik.webp", art: "harita", tr: "İnfografik ve Harita", en: "Infographics & Maps", cap: { tr: "Veriler şekilleniyor.", en: "Data taking shape." } },
    { key: "marka", art: "branding", tr: "Marka ve Kimlik", en: "Brand & Identity", cap: { tr: "Kimlik şekilleniyor.", en: "Identity taking shape." } },
    { key: "etkinlik", cover: "/projects/kapak2/etkinlik.webp", art: "interaktif", tr: "Etkinlik ve İnteraktif", en: "Events & Interactive", cap: { tr: "Stand kuruluyor.", en: "Stand under construction." } },
    { key: "freeze-frame", cover: "/projects/kapak2/freeze-frame.webp", art: "kare", tr: "Freeze Frame'ler", en: "Freeze Frames", cols: 2, cap: { tr: "Sahne kuruluyor.", en: "Scene being set." } },
    { key: "bagimsiz", cover: "/projects/kapak2/bagimsiz.webp", art: "sosyal", tr: "Bağımsız İşler", en: "Independent Work", cap: { tr: "Yakında.", en: "Coming soon." } }
  ];
  /* eski kategori adresleri (#editoryal-tasarim gibi) yenisine çevrilir */
  var OLD_CATS = { "editoryal-tasarim": "kurumsal", "gorsel-kimlik": "marka", "etkinlik-mekansal": "etkinlik", "gorsel-hikaye": "freeze-frame", "dijital-tasarim": "sosyal-medya" };
  function filled(c) { if (c.always) return true; var ps = window.PROJECTS; return !ps || ps.some(function (p) { return p.category === c.key; }); }
  function liveCats() { return CATEGORIES.filter(filled); }
  /* Kategoride tek iş varsa doğrudan o işin sayfası açılır */
  function catHref(c) {
    var ps = (window.PROJECTS || []).filter(function (p) { return p.category === c.key && !p.parent; });
    return ps.length === 1 ? "/isler/" + ps[0].id : "/isler#" + c.key;
  }
  /* Menüdeki kalemle çizilmiş noktalar: her biri farklı, elle karalanmış gibi */
  var DOTS = ["M5.9 0.7 L5.8 1.6 6.6 2.0 7.2 2.8 7.4 3.7 7.7 4.5 7.5 5.4 7.7 6.4 7.0 7.0 6.4 7.5 5.8 8.0 5.0 8.0 4.3 7.5 3.5 7.4 3.0 6.6 2.4 6.0 2.5 5.0 2.5 4.3 2.8 3.6 2.8 2.7 3.4 2.3 4.0 1.9 4.7 2.1 5.4 1.9 6.0 2.3 6.5 2.8 6.5 3.7 7.2 4.2 7.3 4.9 7.0 5.6 6.6 6.1 6.3 6.6 5.7 6.7 5.2 6.8 4.7 7.1 4.2 6.8 3.6 6.5 3.6 5.7 3.3 5.3 3.0 4.7 3.4 4.2 3.4 3.7 3.7 3.3 4.2 3.2 4.5 2.7 4.9 2.8 5.3 3.1 5.8 3.2 6.2 3.5 6.0 4.2 6.5 4.5 6.1 5.0 6.1 5.4 5.8 5.6 5.5 5.7 5.3 6.1 5.0 5.8 4.6 6.0 4.3 6.0 4.0 5.6 4.2 5.1 4.1 4.9 3.7 4.5 4.0 4.3 3.9 3.9 4.4 4.0 4.6 3.8 4.8 3.9 5.0 4.1 5.2 4.0 5.4 4.1 5.4 4.4 5.8 4.5 5.6 4.7 5.3 4.8 5.1 4.9 5.1 4.9 5.0 5.0 4.9 4.9 4.9 4.8 4.7 5.2 4.8 4.9","M4.2 2.0 L3.8 2.8 4.5 1.9 5.4 1.6 6.3 1.5 7.2 1.7 7.4 2.8 7.8 3.5 8.0 4.5 7.8 5.5 7.2 6.3 6.6 7.2 5.8 7.6 5.1 7.9 4.3 7.7 3.7 7.4 3.2 6.9 2.8 6.2 2.8 5.3 3.0 4.3 3.8 3.7 4.3 3.1 4.9 2.5 5.6 2.5 6.4 2.1 6.8 2.8 7.4 3.2 7.5 4.0 7.5 4.8 6.8 5.5 6.8 6.4 6.2 6.9 5.5 6.8 4.9 7.4 4.5 6.8 3.8 6.9 3.6 6.2 3.5 5.6 3.8 4.9 3.7 4.2 4.2 3.8 4.6 3.1 5.2 3.3 5.7 3.2 6.1 3.3 6.4 3.6 6.4 4.2 6.4 4.6 6.4 5.1 6.5 5.6 6.2 6.2 5.6 6.0 5.3 6.5 4.9 6.4 4.5 6.3 4.3 6.1 4.1 5.7 4.0 5.2 4.2 4.8 4.5 4.4 4.7 4.1 5.0 3.9 5.3 4.1 5.7 3.6 5.9 4.0 6.0 4.3 6.3 4.4 6.2 4.8 5.9 5.1 5.8 5.4 5.5 5.4 5.4 5.5 5.2 5.6 5.0 5.6 4.9 5.5 4.7 5.5 4.9 5.1 4.6 5.0 5.0 4.9 5.2 4.9 5.2 4.8 5.2 4.3","M6.9 8.5 L7.1 7.6 6.1 7.7 5.2 7.9 4.3 7.7 3.3 7.5 2.5 7.0 1.9 6.3 1.9 5.5 1.8 4.8 2.2 4.2 2.3 3.5 3.0 3.1 3.6 2.6 4.4 2.5 5.3 2.9 6.0 3.4 6.7 3.7 7.5 4.1 7.4 4.9 7.6 5.5 7.5 6.1 7.0 6.5 6.6 7.0 6.0 7.2 5.3 7.1 4.6 7.1 3.9 6.8 3.2 6.7 3.0 6.0 2.7 5.5 2.7 5.0 2.5 4.4 3.0 4.0 3.2 3.6 3.9 3.5 4.5 3.4 5.1 3.6 5.5 3.9 6.0 4.1 6.4 4.5 6.9 4.9 6.9 5.3 6.7 5.7 6.3 6.0 6.1 6.3 5.7 6.5 5.3 6.7 4.8 6.3 4.3 6.4 4.1 5.9 3.5 5.9 3.5 5.5 3.7 5.1 3.5 4.8 3.8 4.6 4.0 4.4 4.2 4.1 4.7 4.4 4.9 4.4 5.4 4.1 5.7 4.3 5.5 4.9 5.6 5.0 5.8 5.2 6.0 5.5 5.5 5.5 5.3 5.6 5.4 5.9 5.0 5.6 4.9 6.0 4.6 5.9 4.6 5.5 4.6 5.3 4.2 5.4 4.1 5.2 4.3 5.1 4.2 4.9 4.3 4.7 4.8 5.0 4.9 5.1 4.9 5.1","M1.9 5.6 L2.2 4.7 2.5 3.9 3.1 3.4 3.4 2.5 4.2 2.1 5.1 2.0 5.9 2.1 6.6 2.8 7.1 3.4 7.9 3.8 7.8 4.7 7.7 5.4 7.9 6.2 7.4 6.8 7.0 7.4 6.2 7.8 5.4 7.8 4.8 7.3 4.1 7.1 3.5 6.7 3.1 6.1 3.2 5.4 3.0 4.8 3.4 4.2 3.3 3.4 3.9 3.1 4.6 3.0 5.2 2.8 5.8 2.9 6.4 3.3 6.6 3.9 7.0 4.3 7.3 4.8 7.0 5.4 6.9 5.8 6.6 6.2 6.4 6.8 5.9 7.0 5.3 6.6 4.9 6.5 4.4 6.5 4.0 6.2 3.8 5.7 3.8 5.3 4.0 4.9 3.8 4.4 4.1 4.1 4.6 4.0 4.9 3.9 5.3 3.8 5.7 3.7 5.9 4.1 6.0 4.4 6.2 4.7 6.3 5.0 6.3 5.3 6.3 5.6 6.3 6.0 5.9 6.0 5.6 6.0 5.3 6.3 5.1 5.8 4.9 5.7 4.8 5.5 4.7 5.3 4.7 5.1 4.4 4.9 4.6 4.7 4.7 4.5 4.8 4.2 5.1 4.5 5.3 4.4 5.5 4.4 5.5 4.7 5.8 4.7 5.8 4.9 5.5 5.1 6.0 5.2 5.8 5.3 5.4 5.2 5.6 5.6","M3.6 7.5 L2.8 7.1 2.4 6.1 2.0 5.0 2.4 3.8 2.8 2.8 3.3 2.0 4.0 1.5 4.8 1.3 5.6 1.4 6.2 2.3 6.7 3.0 6.9 4.0 7.2 5.0 7.1 6.1 6.5 6.9 5.8 7.3 5.2 7.9 4.4 8.1 3.8 7.5 3.3 6.8 2.7 6.1 2.6 5.1 2.6 4.1 3.1 3.4 3.6 2.7 4.1 2.3 4.7 1.9 5.3 2.3 5.9 2.6 6.5 3.0 6.7 3.9 6.4 4.8 6.3 5.5 6.0 6.1 5.8 6.9 5.2 6.9 4.6 7.2 4.1 7.0 3.7 6.4 3.5 5.7 3.2 5.1 3.1 4.4 3.4 3.7 3.9 3.4 4.1 2.8 4.6 2.6 5.0 3.3 5.5 3.2 5.8 3.5 6.1 4.0 5.9 4.7 5.7 5.1 5.5 5.5 5.5 6.2 5.1 6.3 4.8 6.4 4.5 5.8 4.0 6.0 3.8 5.5 3.9 5.0 4.0 4.6 3.9 4.2 4.3 4.1 4.3 3.5 4.7 4.0 4.9 4.0 5.0 4.1 5.2 4.3 5.2 4.5 5.4 4.7 5.3 4.9 5.3 5.2 5.2 5.5 5.0 5.6 4.8 5.2 4.6 5.4 4.6 5.1 4.4 5.1 4.7 4.8 4.4 4.7 4.5 4.6","M8.1 1.9 L7.9 2.8 8.1 3.6 8.9 4.1 8.4 4.9 8.4 5.6 8.0 6.4 7.2 6.9 6.5 7.4 5.6 7.8 4.7 7.8 4.0 7.5 3.1 7.4 2.5 7.0 2.2 6.4 2.4 5.7 2.7 5.0 2.9 4.5 3.3 3.9 3.8 3.4 4.6 3.2 5.4 2.8 6.1 2.9 6.9 2.9 7.1 3.6 7.8 3.8 7.6 4.5 7.4 5.0 7.5 5.5 7.2 6.1 6.9 6.6 6.2 6.9 5.5 7.0 4.8 7.3 4.3 6.8 3.6 6.9 3.6 6.2 3.3 5.9 3.5 5.5 3.3 5.1 3.6 4.6 4.0 4.3 4.4 4.1 4.8 3.5 5.3 3.7 5.8 3.8 6.3 3.7 6.7 4.0 6.7 4.4 7.0 4.7 7.1 5.1 6.5 5.4 6.4 5.7 6.3 6.2 5.7 6.1 5.3 6.1 5.0 6.4 4.8 6.0 4.3 6.1 4.1 5.9 4.2 5.6 4.1 5.3 4.1 5.1 4.3 4.9 4.7 4.8 4.8 4.6 5.0 4.4 5.3 4.2 5.5 4.7 5.7 4.6 5.8 4.7 6.3 4.7 6.1 5.0 5.7 5.1 5.6 5.2 5.8 5.4 5.5 5.4 5.4 5.4 5.3 5.7 5.1 5.7 5.2 5.2 5.0 5.4","M5.5 9.5 L5.5 8.6 4.7 8.0 4.0 7.8 3.5 7.2 2.8 6.8 2.6 6.1 2.2 5.3 2.3 4.5 2.9 3.9 2.9 3.0 3.7 2.8 4.3 2.6 4.9 2.2 5.6 2.3 6.2 2.5 6.6 3.2 7.1 3.7 7.1 4.4 7.3 5.0 7.4 5.7 7.2 6.2 6.9 6.8 6.4 7.2 5.8 7.3 5.3 7.7 4.8 7.2 4.3 7.1 3.7 6.9 3.4 6.4 3.0 5.8 3.0 5.2 3.4 4.7 3.7 4.3 3.9 3.9 4.1 3.4 4.6 3.4 5.0 3.1 5.5 3.2 5.8 3.6 6.3 3.7 6.6 4.1 6.7 4.6 6.7 5.1 6.7 5.5 6.6 6.0 6.3 6.3 5.8 6.2 5.7 6.8 5.2 6.7 4.9 6.4 4.6 6.3 4.3 6.1 4.2 5.7 3.9 5.5 4.2 5.1 3.9 4.8 4.0 4.4 4.5 4.5 4.6 4.2 4.8 3.9 5.1 4.3 5.3 4.1 5.6 4.1 5.5 4.7 5.6 4.8 6.0 4.8 6.0 5.1 5.9 5.4 5.8 5.5 5.4 5.4 5.4 5.6 5.3 5.8 5.1 5.6 5.1 5.5 4.9 5.7 5.0 5.3 4.9 5.3 4.9 5.2 4.8 5.1 4.6 5.0 4.8 4.9","M7.6 3.4 L7.7 4.3 8.1 5.4 7.9 6.4 7.4 7.1 7.0 7.8 6.3 8.2 5.6 8.1 4.8 8.4 4.2 7.6 3.6 6.9 3.3 6.1 2.9 5.2 2.9 4.2 3.0 3.3 3.6 2.8 4.1 2.3 4.8 2.6 5.4 2.1 6.1 2.4 6.6 3.2 7.1 3.8 7.3 4.7 7.3 5.5 7.2 6.3 6.8 6.8 6.5 7.5 6.0 7.7 5.4 7.5 4.8 7.4 4.4 6.7 3.9 6.3 3.7 5.6 3.7 4.9 3.6 4.3 3.8 3.7 4.3 3.5 4.7 3.4 5.1 3.2 5.5 3.3 5.9 3.6 6.3 3.8 6.6 4.4 6.9 5.0 6.5 5.5 6.4 5.9 6.5 6.6 6.0 6.8 5.6 6.5 5.2 6.7 4.9 6.2 4.6 6.1 4.3 5.7 4.5 5.2 4.2 4.9 4.1 4.3 4.2 3.9 4.6 3.7 4.9 3.8 5.2 4.0 5.5 4.1 5.6 4.4 5.7 4.6 5.9 4.9 6.2 5.1 5.8 5.3 5.9 5.7 5.6 5.5 5.7 6.2 5.4 5.8 5.2 5.8 5.1 5.6 4.8 5.6 5.0 5.2 4.7 5.1 4.8 4.9 4.9 4.8 5.0 4.7 5.0 4.4 5.1 4.4 5.3 4.7 5.3 4.9","M5.2 8.5 L4.9 7.7 4.0 8.0 3.3 7.5 2.8 6.8 2.3 6.2 2.2 5.4 1.9 4.7 2.0 3.9 2.6 3.3 3.0 2.8 3.5 2.2 4.2 2.2 4.9 2.0 5.6 2.2 6.1 2.6 6.7 2.9 7.3 3.2 7.4 4.0 7.3 4.6 7.1 5.2 6.9 5.8 7.0 6.6 6.3 6.9 5.7 7.0 5.1 7.1 4.4 7.2 4.0 6.5 3.4 6.5 3.0 6.0 3.0 5.3 2.7 4.8 3.0 4.3 3.0 3.8 3.5 3.5 3.9 3.2 4.2 2.6 4.8 3.0 5.2 3.0 5.6 3.2 6.1 3.3 6.2 3.8 6.3 4.2 6.5 4.5 6.5 5.0 6.2 5.2 6.4 5.9 5.7 5.8 5.5 6.1 5.2 6.4 4.7 6.3 4.3 6.2 4.0 6.0 3.8 5.6 3.7 5.2 3.7 4.9 3.9 4.6 3.6 4.2 4.0 4.0 4.2 3.7 4.6 3.9 4.8 3.9 5.0 3.7 5.4 3.5 5.4 4.0 5.5 4.2 5.7 4.4 6.0 4.5 5.6 4.8 5.6 4.9 5.6 5.2 5.3 5.1 5.2 5.3 5.0 5.1 4.9 5.5 4.9 5.0 4.8 4.9 4.6 5.0 4.4 5.0 4.4 4.8 4.3 4.7 4.7 4.6","M5.7 8.4 L5.1 7.8 4.3 7.8 3.5 7.5 3.2 6.7 2.7 6.2 2.6 5.5 2.5 4.9 2.5 4.3 2.8 3.7 2.9 3.0 3.7 2.8 4.4 2.9 5.0 2.6 5.7 2.6 6.2 3.2 6.9 3.5 7.2 4.0 7.7 4.5 7.5 5.1 7.6 5.7 7.4 6.3 7.3 6.9 6.5 6.9 6.1 7.1 5.6 7.5 5.0 7.1 4.3 7.2 4.0 6.5 3.4 6.4 3.5 5.7 2.9 5.3 3.0 4.8 3.3 4.4 3.6 4.1 4.1 3.9 4.3 3.6 4.7 3.3 5.2 3.6 5.6 3.7 6.2 3.6 6.6 3.9 6.7 4.4 7.0 4.8 7.0 5.3 6.6 5.6 6.3 5.8 6.4 6.3 5.9 6.3 5.7 6.7 5.3 6.4 5.0 6.1 4.6 6.3 4.4 6.0 4.0 5.8 4.3 5.4 4.1 5.1 4.1 4.9 4.2 4.7 4.4 4.5 4.7 4.5 4.8 4.4 5.0 4.2 5.2 4.5 5.5 4.4 5.5 4.7 5.7 4.8 5.8 4.9 5.9 5.1 5.8 5.2 6.1 5.5 5.7 5.5 5.6 5.6 5.6 5.8 5.3 5.7 5.2 5.6 5.0 5.8 4.9 5.5 5.1 5.2 4.9 5.3 4.9 5.2 5.2 5.1"];
  function dotSvg(i) { return '<svg class="drop-dot" viewBox="0 0 10 10" aria-hidden="true"><path d="' + DOTS[i % DOTS.length] + '"/></svg>'; }
  /* Koyu temada kategori kutusunun etrafında ince, elle çizilmiş kalem çerçeve */
  var CAT_RING = '<svg class="cat-ring" viewBox="0 0 100 75" preserveAspectRatio="none" aria-hidden="true"><path d="M3.50 0.60 L19.57 0.72 L35.67 0.81 L51.62 0.75 L67.10 0.38 L83.73 0.45 L99.40 0.30 L99.73 12.40 L99.48 24.86 L99.58 37.45 L99.26 49.57 L99.50 62.42 L99.70 74.50 L83.34 74.30 L66.81 74.31 L50.13 74.34 L33.15 74.89 L16.75 74.47 L0.40 74.70 L0.75 62.94 L0.29 50.99 L0.48 38.77 L0.26 26.94 L0.62 14.94 L0.50 2.60" vector-effect="non-scaling-stroke"/></svg>';
  /* Kategori kutusu (ana sayfa ve İşler > Tümü): görsel, ad, içindeki iş sayısı */
  function catCard(c) {
    var ps = (window.PROJECTS || []).filter(function (p) { return p.category === c.key && !p.parent; });
    var img = c.cover || (ps[0] && ps[0].cover);
    var n = ps.reduce(function (a, p) { return a + Math.max(1, (window.PROJECTS || []).filter(function (x) { return x.parent === p.id; }).length, p.grid && p.grid.max !== 1 ? p.grid.items.length : 0, p.videos ? p.videos.length : 0, p.carousels ? p.carousels.length : 0, p.stories ? p.stories.reduce(function (a, g) { return a + (g.items ? g.items.length : 0) + (g.row ? g.row.n : 0); }, 0) : 0); }, 0);
    return '<a class="card is-project is-cat reveal" href="' + catHref(c) + '"><div class="cat-frame"><div class="card-media">' +
      (img ? '<img src="' + esc(url(img)) + '" alt="" loading="lazy">' : artFor(c)) + "</div>" + CAT_RING + "</div>" +
      '<div class="card-body"><div><h3>' + esc(c[lang]) + "</h3><p>" + esc(n ? (n > ps.length && ps.length > 1 ? ps.length + " " + t("cat.subs") + " · " : "") + n + " " + t(n === 1 ? "cat.one" : "cat.many") : t("cat.soon")) + "</p></div></div></a>";
  }

  /* ---------- Kategori çizimleri (tek çizgi, el çizimi tarzı) ----------
     i = siyah/beyaz çizgi, t = kiremit, g = yeşil, tf/gf = dolgu */
  var ART = {
    "kurumsal-yayin":
      '<path class="i" d="M40 45 Q70 37 100 48 Q130 37 160 45 L160 112 Q130 104 100 115 Q70 104 40 112 Z"/>' +
      '<path class="i" d="M100 48 L100 115"/>' +
      '<path class="i thin" d="M52 60 L88 63 M52 70 L88 73 M52 80 L88 83 M52 90 L76 92"/>' +
      '<path class="t bold" d="M118 92 L118 80 M129 92 L129 68 M140 92 L140 75"/>' +
      '<path class="g" d="M112 99 L150 96"/>' +
      '<circle class="gf" cx="148" cy="60" r="3.5"/>',
    "fuar-stand":
      '<path class="i" d="M38 28 L162 28 L162 40 L38 40 Z"/>' +
      '<path class="g" d="M56 34 L96 34"/>' +
      '<circle class="gf" cx="48" cy="34" r="2.5"/>' +
      '<path class="i" d="M42 40 L42 116 M158 40 L158 116"/>' +
      '<path class="i" d="M28 118 Q100 114 172 118"/>' +
      '<path class="i" d="M56 117 L56 94 L104 94 L104 117"/>' +
      '<path class="i thin" d="M66 104 L94 104"/>' +
      '<path class="t" d="M116 74 Q137 69 156 71 Q160 72 156 74 Q137 77 116 74 Z"/>' +
      '<path class="t" d="M134 72 L128 86 L136 86 L144 73 M120 73 L116 64 L121 64 L127 71"/>' +
      '<path class="i" d="M138 78 L138 98 M128 98 L148 98"/>',
    "interaktif":
      '<path class="i" d="M70 20 L130 20 Q133 20 133 23 L133 89 Q133 92 130 92 L70 92 Q67 92 67 89 L67 23 Q67 20 70 20 Z"/>' +
      '<path class="i" d="M94 92 L90 122 M106 92 L110 122"/>' +
      '<path class="i" d="M76 124 Q100 120 124 124"/>' +
      '<circle class="t" cx="100" cy="54" r="7"/>' +
      '<circle class="t thin" cx="100" cy="54" r="15"/>' +
      '<path class="g" d="M78 80 L90 80 M95 80 L107 80"/>' +
      '<path class="i" d="M164 116 L112 64"/>' +
      '<path class="i" d="M112 64 Q108 60 111 57 Q114 55 117 59"/>',
    "infografik":
      '<path class="i" d="M38 28 L38 118 L166 118"/>' +
      '<path class="t bold" d="M56 117 L56 82 M74 117 L74 62 M92 117 L92 90"/>' +
      '<circle class="i" cx="134" cy="62" r="22"/>' +
      '<path class="gf" d="M134 62 L134 40 A22 22 0 0 1 155 69 Z"/>' +
      '<path class="i thin" d="M112 104 L156 104 M112 111 L144 111"/>',
    "harita":
      '<path class="i" d="M28 40 L74 30 L126 42 L172 32 L172 112 L126 122 L74 110 L28 120 Z"/>' +
      '<path class="i thin" d="M74 30 L74 110 M126 42 L126 122"/>' +
      '<path class="t dash" d="M50 98 Q88 44 142 60"/>' +
      '<circle class="gf" cx="50" cy="98" r="4"/>' +
      '<path class="g" d="M50 98 L50 110"/>' +
      '<path class="i" d="M142 60 L154 54 L150 62 L156 70 L142 64 Z"/>',
    "kolaj":
      '<path class="i" d="M48 42 L118 34 L126 96 L56 104 Z"/>' +
      '<path class="t" d="M94 60 L160 66 L154 120 L88 114 Z"/>' +
      '<circle class="gf" cx="146" cy="40" r="7"/>' +
      '<path class="i thin" d="M58 56 L104 50 M60 66 L98 62"/>' +
      '<circle class="i" cx="38" cy="120" r="6"/>' +
      '<circle class="i" cx="54" cy="128" r="6"/>' +
      '<path class="i" d="M42 115 L78 92 M58 123 L78 100"/>',
    "sosyal":
      '<path class="i" d="M76 18 L124 18 Q130 18 130 24 L130 126 Q130 132 124 132 L76 132 Q70 132 70 126 L70 24 Q70 18 76 18 Z"/>' +
      '<path class="i thin" d="M92 26 L108 26"/>' +
      '<path class="t" d="M100 96 Q86 84 86 74 Q86 66 93 66 Q98 66 100 72 Q102 66 107 66 Q114 66 114 74 Q114 84 100 96 Z"/>' +
      '<path class="g" d="M80 112 L98 112"/>' +
      '<circle class="gf" cx="116" cy="112" r="3"/>',
    "cizim":
      '<path class="i" d="M40 108 Q70 60 100 82 Q128 102 160 50"/>' +
      '<path class="t" d="M140 30 L168 58 L120 106 L104 110 L108 94 Z"/>' +
      '<path class="i thin" d="M108 94 L120 106"/>' +
      '<circle class="gf" cx="46" cy="118" r="3"/>',
    "kare":
      '<path class="i" d="M36 34 L164 34 L164 116 L36 116 Z"/>' +
      '<path class="i thin" d="M36 46 L164 46 M36 104 L164 104"/>' +
      '<path class="i thin" d="M46 34 L46 46 M60 34 L60 46 M74 34 L74 46 M126 104 L126 116 M140 104 L140 116 M154 104 L154 116"/>' +
      '<circle class="t" cx="96" cy="66" r="9"/>' +
      '<path class="t" d="M96 75 L94 92 M95 80 L112 72 M95 80 L80 88 M94 92 L108 100 M94 92 L84 102"/>' +
      '<path class="g" d="M54 98 L146 98"/>',
    "branding":
      '<path class="i" d="M36 50 L128 44 L132 106 L40 112 Z"/>' +
      '<circle class="t" cx="68" cy="76" r="12"/>' +
      '<path class="g" d="M88 70 L102 70 L102 84 L88 84 Z"/>' +
      '<path class="i thin" d="M58 98 L110 95"/>' +
      '<path class="i" d="M146 112 L156 52 L170 56 L154 114 Z"/>' +
      '<path class="i" d="M150 112 L148 124 M161 62 L158 82"/>'
  };
  function artFor(cat) {
    var key = cat && cat.art ? cat.art : cat;
    var inner = (ART[key] || "").replace(/<(path|circle) class="(i|t|g)(?=[ "])/g, '<$1 pathLength="1" class="d $2');
    return '<svg class="art" viewBox="0 0 200 150" aria-hidden="true"><g filter="url(#rough)">' + inner + "</g></svg>";
  }

  /* ---------- Ortak metinler ---------- */
  var TEXT = {
    tr: {
      "nav.work": "Seçili İşler", "nav.about": "Hakkımda", "nav.contact": "İletişim", "nav.home": "Ana sayfa", "nav.allWork": "Tüm işler", "cat.one": "iş", "cat.many": "iş", "cat.soon": "Yakında", "cat.subs": "alt kategori",
      "title": "Görsel İletişim Tasarımcısı & Direktörü",
      "footer.top": "Başa dön ↑", "footer.lang": "English"
    },
    en: {
      "nav.work": "Selected Work", "nav.about": "About", "nav.contact": "Contact", "nav.home": "Home", "nav.allWork": "All work", "cat.one": "piece", "cat.many": "pieces", "cat.soon": "Coming soon", "cat.subs": "sub-categories",
      "title": "Visual Communication Designer & Director",
      "footer.top": "Back to top ↑", "footer.lang": "Türkçe"
    }
  };
  function addText(extra) {
    ["tr", "en"].forEach(function (l) { for (var k in (extra[l] || {})) TEXT[l][k] = extra[l][k]; });
  }

  function save(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function t(k) { var d = TEXT[lang]; return (d && d[k] != null) ? d[k] : (TEXT.tr[k] || ""); }
  function pick(v) { return v && typeof v === "object" ? (v[lang] || v.tr || "") : (v == null ? "" : String(v)); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function url(p) { return !p ? "" : (/^(https?:)?\/\//.test(p) || p.charAt(0) === "/") ? p : "/" + p; }
  /* Kategorinin içindeki alt gruplar. Şimdilik kullanılmıyor (kategoriler zaten türe göre). */
  var FORMATS = {};
  var FORMATS_OLD = {
    "editoryal-tasarim": [{ key: "kurumsal-dokuman", tr: "Kurumsal Dokümanlar", en: "Corporate Documents" }],
    "gorsel-kimlik": [{ key: "logo", tr: "Logo ve Kimlik", en: "Logo & Identity" }],
    "etkinlik-mekansal": [{ key: "fuar-etkinlik", tr: "Fuar ve Etkinlik", en: "Fairs & Events" }],
    "infografik": [{ key: "harita", tr: "Haritalar", en: "Maps" }, { key: "infografik", tr: "İnfografikler", en: "Infographics" }],
    "gorsel-hikaye": [{ key: "kolaj", tr: "Kolajlar", en: "Collages" }, { key: "freeze-frame", tr: "Freeze Frame", en: "Freeze Frames", cols: 2 }, { key: "cizim", tr: "Çizimler", en: "Drawings" }],
    "dijital-tasarim": [{ key: "reels", tr: "Reels Kapakları", en: "Reels Covers" }, { key: "karusel", tr: "Karuseller", en: "Carousels" }, { key: "story", tr: "Story Setleri", en: "Story Sets", cols: 2 }, { key: "interaktif", tr: "İnteraktif İşler", en: "Interactive Work" }]
  };
  function format(catKey, key) { return (FORMATS[catKey] || []).filter(function (f) { return f.key === key; })[0]; }
  function category(key) { return CATEGORIES.filter(function (c) { return c.key === key; })[0]; }
  /* Küçük kategori etiketi */
  function num(cat) { var i = CATEGORIES.indexOf(cat); return i < 0 ? "" : (i < 9 ? "0" : "") + (i + 1); }
  function tag(cat, extra) {
    if (!cat) return "";
    return '<span class="tag">' + esc(cat[lang]) + (extra ? " · <em>" + esc(extra) + "</em>" : "") + "</span>";
  }

  /* ---------- Menü ---------- */
  var ICON_MOON = '<svg class="i-moon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>';
  var ICON_SUN = '<svg class="i-sun" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';
  var ICON_SND = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path class="snd-on" d="M15.5 9.5a3.5 3.5 0 0 1 0 5M18 7.5a6.5 6.5 0 0 1 0 9" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path class="snd-off" d="M16 10l4 4M20 10l-4 4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';

  /* ---------- Editoryal sesler: çok kısa, yumuşak "tık" (Web Audio ile üretilir, dosya yok) ----------
     Kullanım: Site.sound.tick() / Site.sound.flip(). Sağ üstteki hoparlör simgesi sesi açar / kapatır. */
  var sound = (function () {
    var ctx = null, on;
    try { var v = localStorage.getItem("sound"); on = v === null ? !(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) : v === "on"; } catch (e) { on = true; }
    function ac() {
      var C = window.AudioContext || window.webkitAudioContext;
      if (!C) return null;
      if (!ctx) ctx = new C();
      if (ctx.state === "suspended") ctx.resume();
      return ctx;
    }
    /* Bilgisayar faresi tıklaması: çok kısa, keskin, alçak sesli "klik" (önceden hazırlanmış küçük ses arabelleği) */
    var clickBuf = null;
    function makeClick(c) {
      var sr = c.sampleRate, n = Math.floor(sr * 0.03), buf = c.createBuffer(1, n, sr), d = buf.getChannelData(0);
      for (var i = 0; i < n; i++) {
        var t = i / sr;
        d[i] = Math.exp(-t / 0.0009) * Math.sin(2 * Math.PI * 5200 * t) * 0.55 +
               Math.exp(-t / 0.0022) * Math.sin(2 * Math.PI * 1900 * t) * 0.35 +
               (t < 0.0006 ? (Math.random() * 2 - 1) * 0.35 * (1 - t / 0.0006) : 0);
      }
      return buf;
    }
    function play(kind) {
      if (!on) return;
      var c = ac(); if (!c) return;
      if (!clickBuf) clickBuf = makeClick(c);
      var src = c.createBufferSource(), hp = c.createBiquadFilter(), g = c.createGain();
      src.buffer = clickBuf; src.playbackRate.value = kind === "flip" ? 0.94 : 1.04;
      hp.type = "highpass"; hp.frequency.value = 700;
      g.gain.value = 0.16;
      src.connect(hp); hp.connect(g); g.connect(c.destination); src.start();
    }
    /* Kâğıt sayfa çevirme: kısa, yumuşak bir hışırtı (alçak sesli, filtreli) */
    function page() {
      if (!on) return;
      var c = ac(); if (!c) return;
      var sr = c.sampleRate, n = Math.floor(sr * 0.42), buf = c.createBuffer(1, n, sr), d = buf.getChannelData(0), last = 0;
      for (var i = 0; i < n; i++) {
        var t = i / n, env = Math.pow(Math.sin(Math.PI * Math.min(1, t * 1.15)), 1.6) * (1 - t * 0.4);
        last = last * 0.55 + (Math.random() * 2 - 1) * 0.45;
        d[i] = last * env;
      }
      var src = c.createBufferSource(); src.buffer = buf;
      var f = c.createBiquadFilter(); f.type = "bandpass"; f.Q.value = 0.6;
      var now = c.currentTime;
      f.frequency.setValueAtTime(900, now); f.frequency.exponentialRampToValueAtTime(2600, now + 0.3);
      var lp = c.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 5000;
      var g = c.createGain(); g.gain.value = 0.22;
      src.connect(f); f.connect(lp); lp.connect(g); g.connect(c.destination); src.start();
    }
    return {
      page: page,
      tick: function () { play("tick"); }, flip: function () { play("flip"); },
      isOn: function () { return on; },
      set: function (v) { on = !!v; try { localStorage.setItem("sound", on ? "on" : "off"); } catch (e) {} if (on) play("tick"); }
    };
  })();

  var header = document.getElementById("site-header");
  if (header) {
    header.className = "site-header";
    header.innerHTML =
      '<a class="logo" href="/">Mehmet <em>Akbaş</em></a>' +
      '<nav class="nav" id="nav">' +
        '<div class="nav-item has-drop">' +
          '<a href="/isler"' + (page === "work" || page === "project" ? ' aria-current="page"' : "") + ' data-i18n="nav.work">' + t("nav.work") + "</a>" +
          '<div class="drop" id="navDrop"></div>' +
        "</div>" +
        '<a href="/hakkimda"' + (page === "about" ? ' aria-current="page"' : "") + ' data-i18n="nav.about">' + t("nav.about") + "</a>" +
        '<a href="/iletisim"' + (page === "contact" ? ' aria-current="page"' : "") + ' data-i18n="nav.contact">' + t("nav.contact") + "</a>" +
      "</nav>" +
      '<div class="controls">' +
        '<button class="lang-btn" id="langBtn" type="button" aria-label="Dil / Language"><span data-lang="tr">TR</span><span class="sep">/</span><span data-lang="en">EN</span></button>' +
        '<button class="icon-btn snd-btn" id="soundBtn" type="button" aria-label="Ses / Sound" aria-pressed="false">' + ICON_SND + "</button>" +
        '<button class="icon-btn" id="themeBtn" type="button" aria-label="Tema / Theme">' + ICON_MOON + ICON_SUN + "</button>" +
        '<button class="icon-btn menu-btn" id="menuBtn" type="button" aria-label="Menü" aria-expanded="false" aria-controls="nav"><span></span><span></span></button>' +
      "</div>";
  }

  /* ---------- El çizimi filtresi (çizimler için) ---------- */
  var defs = document.createElement("div");
  defs.innerHTML = '<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><filter id="rough" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="1" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="1.6"/></filter></svg>';
  document.body.insertBefore(defs.firstChild, document.body.firstChild);

  /* ---------- İşler açılır menüsü: kategoriler ve küçük çizimleri ---------- */
  function renderDrop() {
    var d = document.getElementById("navDrop");
    if (!d) return;
    d.innerHTML = liveCats().map(function (c, i) {
      return '<a class="drop-link" href="' + catHref(c) + '">' + dotSvg(i) + '<span>' + esc(c[lang]) + "</span></a>";
    }).join("") + '<a class="drop-all" href="/isler">' + esc(t("nav.allWork")) + " →</a>";
  }

  /* ---------- Dil ---------- */
  var langHooks = [renderDrop];
  function onLang(fn) { langHooks.push(fn); }
  function applyLang() {
    root.setAttribute("lang", lang);
    document.querySelectorAll("[data-i18n]").forEach(function (el) { var v = t(el.getAttribute("data-i18n")); if (v) el.textContent = v; });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) { var v = t(el.getAttribute("data-i18n-html")); if (v) el.innerHTML = v; });
    langHooks.forEach(function (fn) { fn(lang); });
  }

  /* ---------- Kaydırınca belirme ---------- */
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }) : null;
  function observe(nodes) {
    Array.prototype.forEach.call(nodes, function (n, i) {
      if (!io) { n.classList.add("in"); return; }
      if (n.closest(".grid")) n.style.transitionDelay = (i % 3) * 0.08 + "s";
      io.observe(n);
    });
  }

  function init() {
    var footer = document.getElementById("site-footer");
    if (footer) {
      footer.className = "site-footer";
      footer.innerHTML =
        '<div class="f-main"><a class="f-mail" href="mailto:makbasonline@gmail.com">makbasonline@gmail.com</a>' +
        '<span class="f-links"><a href="https://www.linkedin.com/in/akbasmehmet" target="_blank" rel="noopener">LinkedIn ↗</a>' +
        '<a href="https://www.behance.net/akbasmehmet" target="_blank" rel="noopener">Behance ↗</a></span></div>' +
        '<div class="f-sub"><span>© 2026 Mehmet Akbaş</span><span class="f-links">' +
        '<button type="button" class="f-lang" id="fLang" data-i18n="footer.lang">' + t("footer.lang") + "</button>" +
        '<a href="#site-header" data-i18n="footer.top">' + t("footer.top") + "</a></span></div>";
      document.getElementById("fLang").addEventListener("click", function () { document.getElementById("langBtn").click(); });
    }
    document.getElementById("langBtn").addEventListener("click", function () {
      lang = lang === "tr" ? "en" : "tr"; save("lang", lang); applyLang();
    });
    var sb = document.getElementById("soundBtn");
    var syncSnd = function () { sb.setAttribute("aria-pressed", String(sound.isOn())); sb.classList.toggle("is-on", sound.isOn()); };
    syncSnd();
    sb.addEventListener("click", function () { sound.set(!sound.isOn()); syncSnd(); });
    document.getElementById("themeBtn").addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      root.setAttribute("data-theme", next); save("tema", next);
    });
    var menuBtn = document.getElementById("menuBtn");
    function setMenu(open) { document.body.classList.toggle("menu-open", open); menuBtn.setAttribute("aria-expanded", open ? "true" : "false"); }
    menuBtn.addEventListener("click", function () { setMenu(!document.body.classList.contains("menu-open")); });
    document.querySelectorAll(".nav").forEach(function (n) { n.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); }); });
    /* Dokunmatik geniş ekran (tablet): İşler'e ilk dokunuş menüyü açar, ikinci dokunuş sayfaya gider */
    var drop = document.querySelector(".has-drop");
    if (drop) drop.firstChild.addEventListener("click", function (e) {
      if (window.matchMedia("(hover: none) and (min-width: 801px)").matches && !drop.classList.contains("open")) { e.preventDefault(); drop.classList.add("open"); }
    });
    document.addEventListener("click", function (e) { if (drop && !e.target.closest(".has-drop")) drop.classList.remove("open"); });
    applyLang();
    observe(document.querySelectorAll("main .reveal:not(.card)"));
  }

  window.Site = {
    CATEGORIES: CATEGORIES, liveCats: liveCats, catCard: catCard, CAT_RING: CAT_RING, catHref: catHref, OLD_CATS: OLD_CATS, FORMATS: FORMATS, format: format, sound: sound, category: category, num: num, tag: tag, artFor: artFor,
    t: t, pick: pick, esc: esc, url: url, addText: addText, onLang: onLang, observe: observe,
    lang: function () { return lang; }, init: init,
    reduced: !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)
  };
})();
