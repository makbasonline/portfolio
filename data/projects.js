/*
  PROJELER
  --------
  Her proje kendi sayfasında açılır: www.akbasmehmet.com/isler/<id>
  Yeni proje eklemek için aşağıdaki şablonu kopyalayıp doldurun. Boş bıraktığınız alanlar sitede görünmez.
  Görselleri /projects/<id>/ klasörüne koyun.

  "category" şu anahtarlardan biri olmalı:
    editoryal-tasarim, gorsel-kimlik, etkinlik-mekansal, infografik, gorsel-hikaye, dijital-tasarim

  Şablon:
  {
    id: "ornek-proje",                         // adreste görünür: /isler/ornek-proje
    category: "editoryal-tasarim",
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
    stories: [ { title: { tr: "Grup adı", en: "Group name" }, items: [ { src: "...webp", thumb: "...-th.webp", title: "Başlık" } ] } ]  // story setleri için
  },
*/
window.PROJECTS = [
  {
    id: "elder-cop31-kiosk",
    category: "dijital-tasarim",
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
    id: "story-setleri",
    category: "gorsel-hikaye",
    cover: "/projects/story-setleri/cover.webp",
    title: { tr: "Story Setleri", en: "Story Sets" },
    summary: {
      tr: "Instagram için hazırlanmış story kapakları, konularına göre gruplanmış.",
      en: "Instagram story covers, grouped by subject."
    },
    specs: {
      size: { tr: "1080 × 1920, Instagram story", en: "1080 × 1920, Instagram story" }
    },
    /* Her grup ayrı bir telefon + kart destesi olarak görünür. Yeni grup için bir blok daha ekleyin. */
    stories: [
      {
        title: { tr: "Politika", en: "Politics" },
        items: [
          { src: "/projects/story-setleri/politics/lebanon.webp", thumb: "/projects/story-setleri/politics/lebanon-th.webp", title: "Lebanon's ancient treasures under threat" },
          { src: "/projects/story-setleri/politics/assad.webp", thumb: "/projects/story-setleri/politics/assad-th.webp", title: "Life under the Assad regime" },
          { src: "/projects/story-setleri/politics/china.webp", thumb: "/projects/story-setleri/politics/china-th.webp", title: "Is China fooling Türkiye?" },
          { src: "/projects/story-setleri/politics/far-right.webp", thumb: "/projects/story-setleri/politics/far-right-th.webp", title: "Anatomy of the new far right" },
          { src: "/projects/story-setleri/politics/inflation.webp", thumb: "/projects/story-setleri/politics/inflation-th.webp", title: "Inflation: a timeless struggle" },
          { src: "/projects/story-setleri/politics/india-pakistan.webp", thumb: "/projects/story-setleri/politics/india-pakistan-th.webp", title: "Pakistan and India on the edge of nuclear conflict, again" },
          { src: "/projects/story-setleri/politics/kaan.webp", thumb: "/projects/story-setleri/politics/kaan-th.webp", title: "KAAN's global debut" },
          { src: "/projects/story-setleri/politics/us-dream.webp", thumb: "/projects/story-setleri/politics/us-dream-th.webp", title: "American Dream: Chasing Turks" }
        ]
      }
    ]
  }
  // Boş kategoriler sitede çizimli kart olarak görünür.
];
