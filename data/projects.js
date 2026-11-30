/*
  PROJELER
  --------
  Her proje kendi sayfasında açılır: www.akbasmehmet.com/isler/<id>
  Yeni proje eklemek için aşağıdaki şablonu kopyalayıp doldurun. Boş bıraktığınız alanlar sitede görünmez.
  Görselleri /projects/<id>/ klasörüne koyun.

  "category" şu anahtarlardan biri olmalı:
    editoryal-tasarim, gorsel-kimlik, etkinlik-mekansal, infografik, gorsel-hikaye, dijital-tasarim

  "format" (alt grup) kategoriye göre:
    editoryal-tasarim: kurumsal-dokuman
    gorsel-kimlik:     logo
    etkinlik-mekansal: fuar-etkinlik
    infografik:        harita, infografik
    gorsel-hikaye:     kolaj, freeze-frame, cizim
    dijital-tasarim:   reels, karusel, story, interaktif

  Şablon:
  {
    id: "ornek-proje",                         // adreste görünür: /isler/ornek-proje
    category: "editoryal-tasarim",
    format: "kurumsal-dokuman",                // kategorinin içindeki alt grup (aşağıdaki listeye bakın)
    year: 2025,
    cover: "/projects/ornek-proje/kapak.jpg",  // kart ve sayfa kapağı
    title: { tr: "Proje adı", en: "Project title" },
    summary: { tr: "Tek cümlelik açıklama.", en: "One-line description." },
    specs: {
      client: "Müşteri adı",
      role: { tr: "Sanat Yönetimi ve Tasarım", en: "Art Direction & Design" },
      software: "InDesign, Illustrator, Photoshop",
      size: { tr: "A4, 210 × 297 mm", en: "A4, 210 × 297 mm" },
      pages: { tr: "100 sayfa", en: "100 pages" },
      date: "2025"
    },
    approach: {
      tr: "Kısa yaklaşım paragrafı.\n\nBoş satırla yeni paragraf.",
      en: "Short approach paragraph."
    },
    gallery: [
      { src: "/projects/ornek-proje/01.jpg", caption: { tr: "Açıklama", en: "Caption" } },
      { src: "/projects/ornek-proje/02.jpg", layout: "half" },   // "half": yan yana iki görsel
      { src: "/projects/ornek-proje/03.jpg", layout: "half" }
    ],
    embed: "/projects/ornek-proje/sunum.html", // yalnızca canlı HTML işler için
    stories: [ { title: { tr: "Grup adı", en: "Group name" }, items: [ { src: "...webp", thumb: "...-th.webp", title: "Başlık" } ] } ]  // telefon çerçevesinde gösterilen dikey işler (Reels kapakları vb.)
  },
*/
window.PROJECTS = [
  {
    id: "elder-cop31-kiosk",
    category: "dijital-tasarim",
    format: "interaktif",
    year: 2026,
    cover: "/projects/elder-cop31-kiosk/cover.jpg",
    title: { tr: "Elder · COP31 Kiosk Sunumu", en: "Elder · COP31 Kiosk Presentation" },
    summary: {
      tr: "COP31 fuar standı için dokunmatik ekranda çalışan, iki dilli etkileşimli sunum.",
      en: "A bilingual interactive touchscreen presentation for the COP31 fair stand."
    },
    specs: {
      client: "Elder — Elektrik Dağıtım Hizmetleri Derneği",
      role: { tr: "Tasarım ve etkileşim kurgusu", en: "Design and interaction" },
      software: { tr: "HTML, CSS, JavaScript · yapay zekâ destekli geliştirme", en: "HTML, CSS, JavaScript · AI-assisted development" },
      size: { tr: "1920 × 1080, dokunmatik kiosk ekranı", en: "1920 × 1080, touchscreen kiosk" },
      date: "2026"
    },
    embed: "/projects/elder-cop31-kiosk/kiosk.html"
  },
  {
    id: "reels-kapaklari",
    category: "dijital-tasarim",
    format: "reels",
    cover: "/projects/reels-kapaklari/cover.webp",
    title: { tr: "Reels Kapakları", en: "Reels Covers" },
    summary: {
      tr: "Instagram Reels için hazırlanmış kapaklar, konularına göre gruplanmış.",
      en: "Instagram Reels covers, grouped by subject."
    },
    specs: {
      size: { tr: "1080 × 1920, Instagram Reels", en: "1080 × 1920, Instagram Reels" }
    },
    /* Her grup ayrı bir telefon + kart destesi olarak görünür. Yeni grup için bir blok daha ekleyin. */
    stories: [
      {
        title: { tr: "Politika", en: "Politics" },
        items: [
          { src: "/projects/reels-kapaklari/politics/lebanon.webp", thumb: "/projects/reels-kapaklari/politics/lebanon-th.webp", title: "Lebanon's ancient treasures under threat" },
          { src: "/projects/reels-kapaklari/politics/kaan.webp", thumb: "/projects/reels-kapaklari/politics/kaan-th.webp", title: "KAAN's global debut" },
          { src: "/projects/reels-kapaklari/politics/china.webp", thumb: "/projects/reels-kapaklari/politics/china-th.webp", title: "Is China fooling Türkiye?" },
          { src: "/projects/reels-kapaklari/politics/inflation.webp", thumb: "/projects/reels-kapaklari/politics/inflation-th.webp", title: "Inflation: a timeless struggle" },
          { src: "/projects/reels-kapaklari/politics/assad.webp", thumb: "/projects/reels-kapaklari/politics/assad-th.webp", title: "Life under the Assad regime" }
        ]
      }
    ]
  }
  // Boş kategoriler sitede çizimli kart olarak görünür.
];
