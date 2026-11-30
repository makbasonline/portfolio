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
    long: { base: "/projects/ornek-proje/", tiles: 4 },  // uzun sunum görseli: p1-1400.webp, p1-900.webp ...
    stories: [ { title: { tr: "Grup adı", en: "Group name" }, items: [ { src: "...webp", thumb: "...-th.webp", title: "Başlık" } ] } ]  // telefon çerçevesinde gösterilen dikey işler (Reels kapakları vb.)
  },
*/
window.PROJECTS = [
  {
    id: "kiosk",
    featured: true,
    category: "dijital-tasarim",
    format: "interaktif",
    year: 2026,
    cover: "/projects/elder-cop31-kiosk/cover.jpg",
    title: { tr: "Elder · COP31 İnteraktif Kiosk Arayüzü", en: "Elder · COP31 Interactive Kiosk Interface" },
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
    id: "elder-rapor",
    featured: true,
    category: "editoryal-tasarim",
    format: "kurumsal-dokuman",
    year: 2025,
    cover: "/projects/elder-sektor-raporu/cover.webp",
    title: { tr: "Elder · Elektrik Dağıtımı Sektör Raporu 2025", en: "Elder · Electricity Distribution Sector Report 2025" },
    summary: {
      tr: "Elektrik dağıtım sektörünün 2025 verilerini harita, grafik ve infografiklerle anlatan 89 sayfalık rapor.",
      en: "An 89-page report presenting the electricity distribution sector's 2025 data through maps, charts and infographics."
    },
    specs: {
      client: "Elder — Elektrik Dağıtım Hizmetleri Derneği",
      role: { tr: "Sanat Yönetimi ve Tasarım", en: "Art Direction & Design" },
      software: "Adobe Illustrator",
      size: { tr: "A4 yatay basılı kitapçık", en: "Landscape A4 printed booklet" },
      pages: { tr: "89 sayfa · Türkçe ve İngilizce", en: "89 pages · Turkish and English" },
      date: "2025"
    },
    /* Sayfaları çevrilebilen kitapçık: seçilmiş 32 sayfa, dile göre TR / EN */
    book: { base: "/projects/elder-sektor-raporu/", lang: true, ratio: 297 / 210, total: 89, pages: [1, 4, 5, 6, 7, 8, 9, 10, 11, 14, 15, 16, 17, 28, 29, 36, 37, 44, 45, 52, 53, 56, 57, 62, 63, 64, 65, 74, 75, 80, 81, 89] },
    download: { tr: "/files/elder-rapor-tr.pdf", en: "/files/elder-rapor-en.pdf" },
    downloadSize: { tr: "PDF · 15 MB", en: "PDF · 9 MB" }
  },
  {
    id: "elder-egitim",
    category: "editoryal-tasarim",
    format: "kurumsal-dokuman",
    year: 2026,
    cover: "/projects/elder-egitim/cover.webp",
    title: { tr: "Elder Akademi · Eğitim Dokümanları", en: "Elder Academy · Training Documents" },
    summary: {
      tr: "Elder Akademi'nin 2027 eğitim programı kitapçığı ve aynı tasarım dilindeki eğitim duyuruları.",
      en: "Elder Academy's 2027 training programme booklet and training announcements in the same design language."
    },
    specs: {
      client: "Elder — Elektrik Dağıtım Hizmetleri Derneği",
      role: { tr: "Grafik Tasarım", en: "Graphic Design" },
      software: "Adobe Illustrator",
      size: { tr: "A4 dikey", en: "Portrait A4" },
      date: "2026"
    },
    /* Üç kitapçık alt alta. Ödeme (IBAN) ve eğitmen sayfaları gösterilmiyor. */
    books: [
      { title: { tr: "2027 Eğitim Programı", en: "2027 Training Programme" }, base: "/projects/elder-egitim/program/", ratio: 210 / 297, widths: [700, 1200], maxWidth: 860, pages: [1, 2, 3, 4, 5, 6, 7, 8, 9] },
      { title: { tr: "Enerji Nakil Hatları Proje Eğitimi", en: "Power Transmission Lines Project Training" }, base: "/projects/elder-egitim/nakil/", ratio: 210 / 297, widths: [700, 1200], maxWidth: 860, pages: [1, 2, 5, 6, 7, 8] },
      { title: { tr: "Lisanssız GES Mevzuatı ve Proje Onayı Eğitimi", en: "Unlicensed Solar Plant Regulation and Project Approval Training" }, base: "/projects/elder-egitim/ges/", ratio: 210 / 297, widths: [700, 1200], maxWidth: 860, pages: [1, 2, 5, 6] }
    ]
  },
  {
    id: "tugiad-sunum",
    category: "editoryal-tasarim",
    format: "kurumsal-dokuman",
    year: 2026,
    cover: "/projects/tugiad-sunum/cover.webp",
    title: { tr: "TÜGİAD Ankara · Merkez Bankası Sunumu", en: "TÜGİAD Ankara · Central Bank Presentation" },
    summary: {
      tr: "TÜGİAD Ankara Şubesi'nin Merkez Bankası ziyaretinde kendini ve genç iş dünyasının ekonomik görünümünü anlattığı, broşür biçiminde hazırlanmış sunum.",
      en: "A brochure-style presentation in which TÜGİAD's Ankara Branch introduced itself and the young business community's economic outlook during its visit to the Central Bank of Türkiye."
    },
    specs: {
      client: { tr: "TÜGİAD Ankara Şubesi", en: "TÜGİAD Ankara Branch" },
      role: { tr: "Grafik Tasarım", en: "Graphic Design" },
      software: "Adobe Illustrator",
      size: { tr: "A4 dikey", en: "Portrait A4" },
      pages: { tr: "11 sayfa", en: "11 pages" },
      date: "2026"
    },
    book: { base: "/projects/tugiad-sunum/", ratio: 210 / 297, widths: [700, 1200], maxWidth: 860, pad: "end", padColor: "#182B48", pages: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] }
  },
  {
    id: "katalog",
    category: "editoryal-tasarim",
    format: "kurumsal-dokuman",
    year: 2024,
    cover: "/projects/tt-dijital-katalog/cover.webp",
    title: { tr: "Türkiye Today · Dijital Katalog", en: "Türkiye Today · Digital Catalogue" },
    summary: {
      tr: "Türkiye Today'i tanıtan, e-postayla gönderilen dikey dijital katalog.",
      en: "A vertical digital catalogue introducing Türkiye Today, sent by email."
    },
    specs: {
      client: "Türkiye Today",
      role: { tr: "Grafik Tasarım", en: "Graphic Design" },
      size: { tr: "390 × 1500 px, e-posta kataloğu", en: "390 × 1500 px, email catalogue" },
      date: "2024"
    },
    long: { base: "/projects/tt-dijital-katalog/", tiles: 4, widths: [800, 1200], max: 600, last: 115 }
  },
  {
    id: "kilim",
    category: "editoryal-tasarim",
    format: "kurumsal-dokuman",
    year: 2024,
    cover: "/projects/kilim-brosur/cover.webp",
    title: { tr: "Kilimlerin Dili · Broşür", en: "Language of Kilims · Brochure" },
    summary: {
      tr: "Anadolu kilim motiflerini ve anlamlarını anlatan, Türkiye Today için hazırlanmış basılı broşür.",
      en: "A printed brochure for Türkiye Today on Anatolian kilim motifs and their meanings."
    },
    specs: {
      client: "Türkiye Today",
      role: { tr: "Grafik Tasarım", en: "Graphic Design" },
      software: "Adobe Illustrator",
      size: { tr: "A5 kitapçık (A4 baskı tabakası)", en: "A5 booklet (printed on A4 sheets)" },
      pages: { tr: "8 sayfa", en: "8 pages" },
      date: "2024"
    },
    gallery: [
      { src: "/projects/kilim-brosur/mockup2.webp" },
      { src: "/projects/kilim-brosur/mockup3.webp" }
    ]
  },
  {
    /* Ana kart: Freeze Frame setleri bunun içinde listelenir (alt işlerde parent: "freeze-frame") */
    id: "freeze-frame",
    featured: true,
    category: "gorsel-hikaye",
    format: "freeze-frame",
    year: 2025,
    cover: "/projects/freeze-frame/cover.webp",
    coverRatio: "1628 / 886",
    title: { tr: "Freeze Frame Serisi", en: "Freeze Frame Series" },
    summary: { tr: "Serinin altı seti. Her birine tıklayıp tamamını görebilirsiniz.", en: "Six sets from the series. Open any of them to see it in full." }
  },
  {
    id: "creative-agency",
    parent: "freeze-frame",
    category: "gorsel-hikaye",
    format: "freeze-frame",
    cover: "/projects/freeze-frame-creative-agency/cover.webp",
    coverRatio: "1616 / 1264",
    title: "Creative Agency",
    summary: { tr: "Freeze Frame Serisi · Vol. 01", en: "Freeze Frame Series · Vol. 01" },
    long: { base: "/projects/freeze-frame-creative-agency/", tiles: 4 }  // Behance sunum görseli, 1400 px parçalar
  },
  {
    id: "fashion-magazine",
    parent: "freeze-frame",
    category: "gorsel-hikaye",
    format: "freeze-frame",
    cover: "/projects/freeze-frame-fashion-magazine/cover.webp",
    coverRatio: "1616 / 1264",
    title: "Fashion Magazine",
    summary: { tr: "Freeze Frame Serisi · Vol. 02", en: "Freeze Frame Series · Vol. 02" },
    long: { base: "/projects/freeze-frame-fashion-magazine/", tiles: 4 }  // Behance sunum görseli, 1400 px parçalar
  },
  {
    id: "weekly-magazine",
    parent: "freeze-frame",
    category: "gorsel-hikaye",
    format: "freeze-frame",
    cover: "/projects/freeze-frame-weekly-magazine/cover.webp",
    coverRatio: "1616 / 1264",
    title: "Weekly Magazine",
    summary: { tr: "Freeze Frame Serisi · Vol. 03", en: "Freeze Frame Series · Vol. 03" },
    long: { base: "/projects/freeze-frame-weekly-magazine/", tiles: 4 }  // Behance sunum görseli, 1400 px parçalar
  },
  {
    id: "esports-team",
    parent: "freeze-frame",
    category: "gorsel-hikaye",
    format: "freeze-frame",
    cover: "/projects/freeze-frame-esports-team/cover.webp",
    coverRatio: "1616 / 1264",
    title: "E-Sports Team",
    summary: { tr: "Freeze Frame Serisi · Vol. 04", en: "Freeze Frame Series · Vol. 04" },
    long: { base: "/projects/freeze-frame-esports-team/", tiles: 4 }  // Behance sunum görseli, 1400 px parçalar
  },
  {
    id: "newspaper-staff",
    parent: "freeze-frame",
    category: "gorsel-hikaye",
    format: "freeze-frame",
    cover: "/projects/freeze-frame-newspaper-staff/cover.webp",
    coverRatio: "1616 / 1264",
    title: "Newspaper Staff",
    summary: { tr: "Freeze Frame Serisi · Vol. 06", en: "Freeze Frame Series · Vol. 06" },
    long: { base: "/projects/freeze-frame-newspaper-staff/", tiles: 4 }  // Behance sunum görseli, 1400 px parçalar
  },
  {
    id: "apparel-brand",
    parent: "freeze-frame",
    category: "gorsel-hikaye",
    format: "freeze-frame",
    cover: "/projects/freeze-frame-apparel-brand/cover.webp",
    coverRatio: "1616 / 1264",
    title: "Apparel Brand",
    summary: { tr: "Freeze Frame Serisi · Vol. 08", en: "Freeze Frame Series · Vol. 08" },
    long: { base: "/projects/freeze-frame-apparel-brand/", tiles: 4 }  // Behance sunum görseli, 1400 px parçalar
  },
  {
    /* Ana kart: story setleri bunun içinde listelenir (alt işlerde parent: "story") */
    id: "story",
    category: "dijital-tasarim",
    format: "story",
    cover: "/projects/story/cover.webp",
    coverRatio: "1628 / 886",
    title: { tr: "Story Setleri", en: "Story Sets" },
    summary: { tr: "Editoryal Instagram story setlerinden altı örnek.", en: "Six editorial Instagram story sets." }
  },
  {
    id: "life-in-timeline",
    parent: "story",
    category: "dijital-tasarim",
    format: "story",
    cover: "/projects/story-life-in-timeline/cover.webp",
    coverRatio: "1616 / 1264",
    title: "Life in Timeline",
    summary: { tr: "Editoryal Instagram Story Seti · Vol. 01", en: "Editorial Instagram Stories · Vol. 01" },
    long: { base: "/projects/story-life-in-timeline/", tiles: 4, last: 500 }
  },
  {
    id: "nuclear-dilemma",
    parent: "story",
    category: "dijital-tasarim",
    format: "story",
    cover: "/projects/story-nuclear-dilemma/cover.webp",
    coverRatio: "1616 / 1264",
    title: "Nuclear Dilemma",
    summary: { tr: "Editoryal Instagram Story Seti · Vol. 03", en: "Editorial Instagram Stories · Vol. 03" },
    long: { base: "/projects/story-nuclear-dilemma/", tiles: 4, last: 500 }
  },
  {
    id: "engines-of-war",
    parent: "story",
    category: "dijital-tasarim",
    format: "story",
    cover: "/projects/story-engines-of-war/cover.webp",
    coverRatio: "1616 / 1264",
    title: "Engines of War",
    summary: { tr: "Editoryal Instagram Story Seti · Vol. 04", en: "Editorial Instagram Stories · Vol. 04" },
    long: { base: "/projects/story-engines-of-war/", tiles: 4, last: 500 }
  },
  {
    id: "rise-of-ai",
    parent: "story",
    category: "dijital-tasarim",
    format: "story",
    cover: "/projects/story-rise-of-ai/cover.webp",
    coverRatio: "1616 / 1264",
    title: "Rise of AI",
    summary: { tr: "Editoryal Instagram Story Seti · Vol. 05", en: "Editorial Instagram Stories · Vol. 05" },
    long: { base: "/projects/story-rise-of-ai/", tiles: 4, last: 500 }
  },
  {
    id: "campus-voices",
    parent: "story",
    category: "dijital-tasarim",
    format: "story",
    cover: "/projects/story-campus-voices/cover.webp",
    coverRatio: "1616 / 1264",
    title: "Campus Voices",
    summary: { tr: "Editoryal Instagram Story Seti · Vol. 07", en: "Editorial Instagram Stories · Vol. 07" },
    long: { base: "/projects/story-campus-voices/", tiles: 4, last: 500 }
  },
  {
    id: "art-culture-journal",
    parent: "story",
    category: "dijital-tasarim",
    format: "story",
    cover: "/projects/story-art-culture-journal/cover.webp",
    coverRatio: "1616 / 1264",
    title: "Art & Culture Journal",
    summary: { tr: "Editoryal Instagram Story Seti · Vol. 09", en: "Editorial Instagram Stories · Vol. 09" },
    long: { base: "/projects/story-art-culture-journal/", tiles: 4, last: 500 }
  },
  {
    id: "reels",
    featured: true,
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
