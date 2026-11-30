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
    id: "freeze-frame",
    category: "gorsel-hikaye",
    format: "freeze-frame",
    year: 2025,
    cover: "/projects/freeze-frame/cover.webp",
    title: { tr: "Freeze Frame Serisi", en: "Freeze Frame Series" },
    summary: {
      tr: "Katmanlı tipografi, doku ve kesik kelimelerle kurulan, hareketli videoya da dönüşebilen freeze frame setleri.",
      en: "Freeze frame sets built from layered typography, textures and cut-out words, ready to come alive in motion."
    },
    /* Her set ayrı bir bölüm: büyük sahne + film şeridi + açıklama + teknik bilgiler. Yeni set için bir blok daha ekleyin. */
    frames: [
      {
        title: "Creative Agency",
        kicker: { tr: "Freeze Frame Serisi · Vol. 01", en: "Freeze Frame Series · Vol. 01" },
        desc: {
          tr: "Canlı bir kreatif ajansı anlatan 9 karelik bir freeze frame serisi. Her kare bir ekip üyesini cesur tipografi, denim dokuları, bilet koçanları ve kesilmiş kelimelerle tanıtıyor; gençliği, bireyselliği ve özgürlüğü yansıtıyor.",
          en: "A 9-frame freeze frame series portraying a vibrant creative agency. Each frame introduces a team member through bold typography, denim-inspired textures, ticket stubs and cut-out words, reflecting youth, individuality and freedom."
        },
        specs: {
          layers: { tr: "Sahne başına 25–30 katman (toplam ~250)", en: "25–30 per scene (~250 in total)" },
          resolution: "3840 × 2160 (4K UHD)",
          software: "Adobe Photoshop, Adobe Illustrator",
          role: { tr: "Sanat Yönetimi ve Tasarım", en: "Art Direction & Design" },
          year: "2025"
        },
        items: [
          { src: "/projects/freeze-frame/creative-agency/jodie-frozer.webp", thumb: "/projects/freeze-frame/creative-agency/jodie-frozer-th.webp", title: "Jodie Frozer" },
          { src: "/projects/freeze-frame/creative-agency/tomas-roland.webp", thumb: "/projects/freeze-frame/creative-agency/tomas-roland-th.webp", title: "Tomas Roland" },
          { src: "/projects/freeze-frame/creative-agency/adams-turner.webp", thumb: "/projects/freeze-frame/creative-agency/adams-turner-th.webp", title: "Adams Turner" },
          { src: "/projects/freeze-frame/creative-agency/mariah-kocher.webp", thumb: "/projects/freeze-frame/creative-agency/mariah-kocher-th.webp", title: "Mariah Kocher" },
          { src: "/projects/freeze-frame/creative-agency/milton-parsons.webp", thumb: "/projects/freeze-frame/creative-agency/milton-parsons-th.webp", title: "Milton Parsons" },
          { src: "/projects/freeze-frame/creative-agency/mateo-quinn.webp", thumb: "/projects/freeze-frame/creative-agency/mateo-quinn-th.webp", title: "Mateo Quinn" },
          { src: "/projects/freeze-frame/creative-agency/justin-hampton.webp", thumb: "/projects/freeze-frame/creative-agency/justin-hampton-th.webp", title: "Justin Hampton" },
          { src: "/projects/freeze-frame/creative-agency/steven-hansen.webp", thumb: "/projects/freeze-frame/creative-agency/steven-hansen-th.webp", title: "Steven Hansen" },
          { src: "/projects/freeze-frame/creative-agency/susan-daniels.webp", thumb: "/projects/freeze-frame/creative-agency/susan-daniels-th.webp", title: "Susan Daniels" }
        ]
      }
    ]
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
    /* Her grup bir telefon + kart destesi. Masaüstünde yan yana ikişer dizilir. Grup adları ve sırası geçici; blokların yerini değiştirerek sıralayın. */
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
      },
      {
        title: { tr: "Kültür Mirası", en: "Heritage" },
        items: [
          { src: "/projects/reels-kapaklari/heritage/amphora.webp", thumb: "/projects/reels-kapaklari/heritage/amphora-th.webp", title: "1,100-year-old amphora found in Antalya" },
          { src: "/projects/reels-kapaklari/heritage/curtain.webp", thumb: "/projects/reels-kapaklari/heritage/curtain-th.webp", title: "When curtains rise, history speaks" },
          { src: "/projects/reels-kapaklari/heritage/antiphellos.webp", thumb: "/projects/reels-kapaklari/heritage/antiphellos-th.webp", title: "Antiphellos Theater: Sea meets stone" },
          { src: "/projects/reels-kapaklari/heritage/diggers.webp", thumb: "/projects/reels-kapaklari/heritage/diggers-th.webp", title: "Women dig up 12,000 years" },
          { src: "/projects/reels-kapaklari/heritage/sultanahmet.webp", thumb: "/projects/reels-kapaklari/heritage/sultanahmet-th.webp", title: "Sultanahmet's ancient stone legacy" }
        ]
      },
      {
        title: { tr: "Tarih", en: "History" },
        items: [
          { src: "/projects/reels-kapaklari/history/japan.webp", thumb: "/projects/reels-kapaklari/history/japan-th.webp", title: "Japan's forgotten plan to crown an Ottoman prince" },
          { src: "/projects/reels-kapaklari/history/mehmed.webp", thumb: "/projects/reels-kapaklari/history/mehmed-th.webp", title: "Mehmed the Conqueror: Caesar in East" },
          { src: "/projects/reels-kapaklari/history/rocketman.webp", thumb: "/projects/reels-kapaklari/history/rocketman-th.webp", title: "World's 1st rocketman!" },
          { src: "/projects/reels-kapaklari/history/sumela.webp", thumb: "/projects/reels-kapaklari/history/sumela-th.webp", title: "Secrets of Sumela unlocked" },
          { src: "/projects/reels-kapaklari/history/tobacco.webp", thumb: "/projects/reels-kapaklari/history/tobacco-th.webp", title: "Turks & tobacco" }
        ]
      }
    ]
  }
  // Boş kategoriler sitede çizimli kart olarak görünür.
];
