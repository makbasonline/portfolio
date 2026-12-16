/*
  PROJELER
  --------
  Her proje kendi sayfasında açılır: www.akbasmehmet.com/isler/<id>
  Yeni proje eklemek için aşağıdaki şablonu kopyalayıp doldurun. Boş bıraktığınız alanlar sitede görünmez.
  Görselleri /projects/<id>/ klasörüne koyun.

  "category" şu anahtarlardan biri olmalı (sıra ve adlar js/common.js > CATEGORIES):
    kurumsal, sosyal-medya, kolaj, illustrasyon, infografik, marka, etkinlik, freeze-frame, bagimsiz
  İçinde iş olmayan kategori sitede görünmez.
  "parent": bir ana kutunun içinde listelenecek alt işler için (ör. story setleri → parent: "story").

  Şablon:
  {
    id: "ornek-proje",                         // adreste görünür: /isler/ornek-proje
    category: "editoryal-tasarim",                // kategorinin içindeki alt grup (aşağıdaki listeye bakın)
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
    id: "cop31",
    category: "etkinlik",
    year: 2026,
    cover: "/projects/cop31/cover.webp",
    title: { tr: "Elder · COP31 Standı", en: "Elder · COP31 Stand" },
    summary: {
      tr: "Elder'in COP31 Antalya'daki (9–20 Kasım 2026) standı için hazırlanan görsel iletişim: stant grafikleri, ekran içerikleri, interaktif kiosk, ziyaretçi sunumları ve maskotlar.",
      en: "Visual communication for Elder's stand at COP31 Antalya (9–20 November 2026): stand graphics, screen content, an interactive kiosk, visitor presentations and mascots."
    },
    specs: {
      client: "Elder — Elektrik Dağıtım Hizmetleri Derneği",
      role: { tr: "Tasarım yönetimi, ekip arkadaşımla birlikte", en: "Design lead, together with a teammate" },
      size: { tr: "Veri kartları ve animasyonlu ekran içerikleri, kiosk sunumu, TR/EN ziyaretçi sunumları, üç büyük baskı, maskot fotoğraf bloğu, duyurular", en: "Data cards and animated screen content, kiosk presentation, TR/EN visitor presentations, three large-format prints, mascot photo stand, announcements" },
      date: { tr: "Kasım 2026", en: "November 2026" }
    },
    approach: {
      tr: "Elder, COP31'de Türkiye elektrik dağıtım sektörünü resmi gözlemci kuruluş olarak temsil etti. Stant için ekranda dönen veri kartları ve animasyonlu ekran içerikleri, dokunmatik kiosktaki interaktif sunum, ziyaretçilere yapılan Türkçe ve İngilizce sunumlar, stant duvarları için üç büyük baskı, Kıvılcım ve Volkan maskotlarıyla fotoğraf bloğu ve duyuru görselleri hazırlandı.\n\nİşi ekip arkadaşımla birlikte yürüttük; tasarım tarafını ben yönettim.",
      en: "At COP31, Elder represented Türkiye's electricity distribution sector as an official observer. For the stand we produced data cards and animated content for the screens, the interactive presentation on the touchscreen kiosk, Turkish and English presentations for visitors, three large-format wall prints, a photo stand with the Kıvılcım and Volkan mascots, and the announcement visuals.\n\nI worked on this with a teammate and led the design side."
    },
    link: { href: "/isler/kiosk", tr: "İnteraktif kiosk sunumunu açın →", en: "Open the interactive kiosk presentation →" },
    grids: [
      { title: { tr: "Stant", en: "The stand" }, base: "/projects/cop31/stant/", max: 2, items: [[1600, 900], [1669, 942], [1289, 725], [1289, 725], [2400, 1350]], captions: { 1: { tr: "Stant tasarımı, genel görünüm", en: "Stand design, overall view" }, 2: { tr: "Stant, kuşbakışı", en: "Stand, aerial view" }, 3: { tr: "Uzun cephe: duvar baskıları ve ekran", en: "Long side: wall prints and screen" }, 4: { tr: "Kısa cephe ve kiosk", en: "Short side and kiosk" }, 5: { tr: "Yerleşim planı", en: "Floor layout" } } },
      { title: { tr: "Stanttaki işler", en: "On the stand" }, base: "/projects/cop31/mockup/", max: 1, items: [[1920, 1080], [1920, 1080], [1920, 1080], [1920, 1080], [1920, 1080]], captions: { 1: { tr: "Stant ekranındaki veri kartları", en: "Data cards on the stand screen" }, 2: { tr: "Stant duvarları için üç büyük baskı", en: "Three large-format wall prints" }, 3: { tr: "Kıvılcım ve Volkan maskotlarıyla fotoğraf bloğu", en: "Photo stand with the K\u0131v\u0131lc\u0131m and Volkan mascots" }, 4: { tr: "Ziyaretçilere yapılan sunumlar", en: "Presentations for visitors" }, 5: { tr: "Türkçe ve İngilizce duyurular", en: "Announcements in Turkish and English" } } }
    ],
    books: [{ title: { tr: "Ziyaretçi sunumu", en: "Visitor presentation" }, base: "/projects/cop31/sunum/", ratio: 841.92 / 594.96, maxWidth: 1000, pages: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13] }]
  },
  {
    id: "bulusma",
    category: "etkinlik",
    year: 2026,
    cover: "/projects/bulusma/cover.webp",
    title: { tr: "TÜGİAD Ankara · Ekonomi Buluşması", en: "TÜGİAD Ankara · Economy Meeting" },
    summary: {
      tr: "TÜGİAD Ankara'nın 6 Kasım 2026'da JW Marriott Ankara'da düzenlediği Ekonomi Buluşması için sahne ekranından kürsülere, panolardan yaka kartlarına kadar etkinliğin bütün görsel uygulamaları.",
      en: "The complete visual rollout for TÜGİAD Ankara's Economy Meeting at JW Marriott Ankara on 6 November 2026, from the stage screen and lecterns to the walls and name badges."
    },
    specs: {
      client: { tr: "TÜGİAD Ankara Şubesi", en: "TÜGİAD Ankara Branch" },
      role: { tr: "Etkinlik tasarımı: LED sahne ekranı, fotoğraf ve basın panoları, kayıt masası, roll-up, kürsü, yaka kartı, davetiye, sosyal medya, sponsorluk dosyası", en: "Event design: LED stage screen, photo and press walls, registration desk, roll-up, lecterns, name badges, invitation, social media, sponsorship deck" },
      date: { tr: "Kasım 2026", en: "November 2026" }
    },
    grid: { base: "/projects/bulusma/mockup/", max: 1, items: [[1920, 1080], [1920, 1080], [1920, 1080], [1920, 1080], [1920, 1080], [1920, 1080], [1920, 1080], [1920, 1080], [1920, 1080]], captions: { 1: { tr: "Ana sahne: LED ekran ve kürsü giydirmesi", en: "Main stage: LED screen and lectern wrap" }, 2: { tr: "Fotoğraf ve sponsor panosu", en: "Photo and sponsor wall" }, 3: { tr: "Kayıt masası ve arka pano", en: "Registration desk and backdrop" }, 4: { tr: "Basın panosu ve roll-up", en: "Press wall and roll-up" }, 5: { tr: "Konuşmacıya özel kürsü giydirmeleri", en: "Speaker-specific lectern wraps" }, 6: { tr: "Salon içi yatay ekran", en: "In-room landscape screen" }, 7: { tr: "Yaka kartları: üye, protokol, misafir, görevli", en: "Name badges: member, protocol, guest, staff" }, 8: { tr: "Davetiye ve program akışı", en: "Invitation and programme" }, 9: { tr: "Sosyal medya duyuruları", en: "Social media announcements" } } },
    books: [{ title: { tr: "Sponsorluk dosyası", en: "Sponsorship deck" }, base: "/projects/bulusma/sponsor/", ratio: 841.89 / 595.276, maxWidth: 1000, pages: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14] }],
    photos: { title: { tr: "Etkinlikten fotoğraflar", en: "Photos from the event" }, base: "/projects/bulusma/foto/", items: [[2400, 1600], [2400, 1600], [2400, 1600], [2400, 1600], [2400, 1600], [2400, 1600], [2400, 1600], [2400, 1600]] }
  },
  {
    id: "zirve",
    category: "etkinlik",
    year: 2026,
    cover: "/projects/zirve/cover.webp",
    title: { tr: "TÜGİAD Ankara · Ekonomi Zirvesi", en: "TÜGİAD Ankara · Economy Summit" },
    summary: {
      tr: "TÜGİAD Ankara ve Yatırım Finansman'ın 12 Mayıs 2026'daki Ekonomi Zirvesi için davetiyeden sahne ekranlarına, backdrop'tan yaka kartlarına kadar etkinliğin bütün görsel uygulamaları.",
      en: "The complete visual rollout for the Economy Summit held by TÜGİAD Ankara and Yatırım Finansman on 12 May 2026, from the invitation and stage screens to the backdrop and name badges."
    },
    specs: {
      client: { tr: "TÜGİAD Ankara Şubesi · Yatırım Finansman", en: "TÜGİAD Ankara Branch · Yatırım Finansman" },
      role: { tr: "Etkinlik tasarımı: LED sahne ekranları, backdrop, yönlendirme, kürsü, yaka kartı, davetiye, sponsorluk dosyası", en: "Event design: LED stage screens, backdrop, wayfinding, lectern, name badges, invitation, sponsorship deck" },
      date: { tr: "Mayıs 2026", en: "May 2026" }
    },
    grid: { base: "/projects/zirve/mockup/", max: 1, items: [[1920, 1080], [1920, 1080], [1920, 1080], [1920, 1080], [1920, 1080], [1920, 1080], [1920, 1080]], captions: { 1: { tr: "Ana sahne: LED ekran ve kürsü giydirmesi", en: "Main stage: LED screen and lectern wrap" }, 2: { tr: "Karşılama alanı: backdrop ve ayaklı yönlendirme", en: "Welcome area: backdrop and floor-standing sign" }, 3: { tr: "Konuşmacı tanıtım ekranları", en: "Speaker introduction screens" }, 4: { tr: "Oturum ekranı ve konuşmacıya özel kürsü", en: "Session screen and speaker-specific lectern" }, 5: { tr: "Yaka kartları: üye, yönetim ve misafir", en: "Name badges: member, board and guest" }, 6: { tr: "Basılı uygulamalar ve davetiye", en: "Print pieces and invitation" }, 7: { tr: "Dijital davet ve kayıt formu", en: "Digital invitation and registration form" } } },
    books: [{ title: { tr: "Sponsorluk dosyası", en: "Sponsorship deck" }, base: "/projects/zirve/sponsor/", ratio: 841.89 / 595.276, maxWidth: 1000, pages: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] }]
  },
  {
    id: "kiosk",
    category: "etkinlik",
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
    category: "kurumsal",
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
    id: "elder-biyocesitlilik",
    category: "kurumsal",
    year: 2026,
    cover: "/projects/elder-rehber/cover-biyocesitlilik.webp",
    title: { tr: "Elder · Biyoçeşitlilik Yönetimi Rehberi", en: "Elder · Biodiversity Management Guide" },
    summary: {
      tr: "Elektrik dağıtım şebekelerinde biyoçeşitlilik yönetimi üzerine 123 sayfalık sektörel rehber.",
      en: "A 123-page sector guide on biodiversity management in electricity distribution networks."
    },
    specs: {
      client: "Elder — Elektrik Dağıtım Hizmetleri Derneği",
      size: { tr: "A4 dikey", en: "Portrait A4" },
      pages: { tr: "123 sayfa", en: "123 pages" },
      date: "2026"
    },
    /* Seçilmiş sayfalar çevrilen kitapta; altta PDF'in tamamı yeni sekmede */
    book: { base: "/projects/elder-rehber/biyocesitlilik/", ratio: 210 / 297, widths: [700, 1200], maxWidth: 860, total: 123, full: "/files/elder-biyocesitlilik.pdf", pages: [1, 3, 9, 10, 13, 24, 49, 50, 54, 56, 57, 59, 60, 61, 68, 69, 77, 88, 89, 123] }
  },
  {
    id: "elder-iklim",
    category: "kurumsal",
    year: 2026,
    cover: "/projects/elder-rehber/cover-iklim.webp",
    title: { tr: "Elder · İklim Risk ve Fırsatları Kılavuzu", en: "Elder · Climate Risks and Opportunities Guide" },
    summary: {
      tr: "Elektrik dağıtım sektörü için iklim risk ve fırsatlarını değerlendirme üzerine 123 sayfalık kılavuz.",
      en: "A 123-page guide to assessing climate risks and opportunities for the electricity distribution sector."
    },
    specs: {
      client: "Elder — Elektrik Dağıtım Hizmetleri Derneği",
      size: { tr: "A4 dikey", en: "Portrait A4" },
      pages: { tr: "123 sayfa", en: "123 pages" },
      date: "2026"
    },
    book: { base: "/projects/elder-rehber/iklim/", ratio: 210 / 297, widths: [700, 1200], maxWidth: 860, total: 123, full: "/files/elder-iklim.pdf", pad: "end", padColor: "#20335E", pages: [1, 3, 6, 12, 13, 16, 18, 26, 38, 42, 48, 53, 58, 64, 65, 66, 74, 86, 98, 100, 102] }
  },
  {
    id: "elder-egitim",
    category: "kurumsal",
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
    category: "kurumsal",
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
    category: "kurumsal",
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
    category: "kurumsal",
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
    id: "creative-agency",
    category: "freeze-frame",
    cover: "/projects/freeze-frame-creative-agency/cover.webp",
    coverRatio: "1616 / 1264",
    title: "Creative Agency",
    summary: { tr: "Freeze Frame Serisi · Vol. 01", en: "Freeze Frame Series · Vol. 01" },
    long: { base: "/projects/freeze-frame-creative-agency/", tiles: 4 }  // Behance sunum görseli, 1400 px parçalar
  },
  {
    id: "fashion-magazine",
    category: "freeze-frame",
    cover: "/projects/freeze-frame-fashion-magazine/cover.webp",
    coverRatio: "1616 / 1264",
    title: "Fashion Magazine",
    summary: { tr: "Freeze Frame Serisi · Vol. 02", en: "Freeze Frame Series · Vol. 02" },
    long: { base: "/projects/freeze-frame-fashion-magazine/", tiles: 4 }  // Behance sunum görseli, 1400 px parçalar
  },
  {
    id: "weekly-magazine",
    category: "freeze-frame",
    cover: "/projects/freeze-frame-weekly-magazine/cover.webp",
    coverRatio: "1616 / 1264",
    title: "Weekly Magazine",
    summary: { tr: "Freeze Frame Serisi · Vol. 03", en: "Freeze Frame Series · Vol. 03" },
    long: { base: "/projects/freeze-frame-weekly-magazine/", tiles: 4 }  // Behance sunum görseli, 1400 px parçalar
  },
  {
    id: "esports-team",
    category: "freeze-frame",
    cover: "/projects/freeze-frame-esports-team/cover.webp",
    coverRatio: "1616 / 1264",
    title: "E-Sports Team",
    summary: { tr: "Freeze Frame Serisi · Vol. 04", en: "Freeze Frame Series · Vol. 04" },
    long: { base: "/projects/freeze-frame-esports-team/", tiles: 4 }  // Behance sunum görseli, 1400 px parçalar
  },
  {
    id: "newspaper-staff",
    category: "freeze-frame",
    cover: "/projects/freeze-frame-newspaper-staff/cover.webp",
    coverRatio: "1616 / 1264",
    title: "Newspaper Staff",
    summary: { tr: "Freeze Frame Serisi · Vol. 06", en: "Freeze Frame Series · Vol. 06" },
    long: { base: "/projects/freeze-frame-newspaper-staff/", tiles: 4 }  // Behance sunum görseli, 1400 px parçalar
  },
  {
    id: "apparel-brand",
    category: "freeze-frame",
    cover: "/projects/freeze-frame-apparel-brand/cover.webp",
    coverRatio: "1616 / 1264",
    title: "Apparel Brand",
    summary: { tr: "Freeze Frame Serisi · Vol. 08", en: "Freeze Frame Series · Vol. 08" },
    long: { base: "/projects/freeze-frame-apparel-brand/", tiles: 4 }  // Behance sunum görseli, 1400 px parçalar
  },
  {
    id: "post",
    category: "sosyal-medya",
    cover: "/projects/post/cover.webp",
    title: { tr: "Postlar", en: "Posts" },
    summary: { tr: "Sosyal medya için hazırladığım haber, veri ve kampanya postları.", en: "News, data and campaign posts for social media." },
    grid: {
      base: "/projects/post/",
      items: [[2250, 2812], [4200, 2100], [2250, 2812], [4500, 1500], [6000, 1500], [1080, 1350], [2200, 1467], [2160, 2700], [4200, 4200], [3360, 4200], [3360, 4200], [3360, 4200], [2160, 2700], [2250, 2812], [2160, 2160], [2250, 2812], [2160, 2700], [2200, 1467], [3360, 4200], [3360, 4200], [2250, 2812]]
    }
  },
  {
    id: "karusel",
    category: "sosyal-medya",
    cover: "/projects/karusel/cover.webp",
    title: { tr: "Karuseller", en: "Carousels" },
    summary: { tr: "Instagram için hazırladığım çok sayfalı karuseller. Sayfalar birbirine bağlı, yan yana tek bir akış olarak okunuyor.", en: "Multi-page Instagram carousels. The pages connect and read as one continuous strip." },
    /* Sıra: klasör numarası. Sayfa sırası dosya adlarındaki sırayla aynı, karıştırmayın. */
    carousels: [
      { title: "Close Calls between India and Pakistan", base: "/projects/karusel/01/", n: 10 },
      { title: "Two Eras, One Frame", base: "/projects/karusel/02/", n: 6 },
      { title: "Düzenin Kırıldığı Yerde: Hieronymus Bosch", base: "/projects/karusel/03/", n: 6 },
      { title: "7 Unique Turkish Words", base: "/projects/karusel/04/", n: 8 },
      { title: "9 Underrated Turkish Museums", base: "/projects/karusel/05/", n: 10 },
      { title: "Türkiye'de Aile Çiftçiliği", base: "/projects/karusel/06/", n: 10 },
      { title: "Who Owns the British Museum's Collection?", base: "/projects/karusel/07/", n: 5 },
      { title: "Tulips", base: "/projects/karusel/08/", n: 7 },
      { title: "SETBİR Aylık Sektör Bülteni · Haziran 2026", base: "/projects/karusel/09/", n: 5 },
      { title: "World's Oldest Cult Centers and Temples", base: "/projects/karusel/10/", n: 10 },
      { title: "Istanbul's Vibrant Streets", base: "/projects/karusel/11/", n: 10 },
      { title: "Ulusal Su Planı 2026–2035", base: "/projects/karusel/12/", n: 6 }
    ]
  },
  {
    /* Ana kart: story setleri bunun içinde listelenir (alt işlerde parent: "story") */
    id: "story",
    category: "sosyal-medya",
    cover: "/projects/story/cover.webp",
    title: { tr: "Story Setleri", en: "Story Sets" },
    summary: { tr: "Editoryal Instagram story setlerinden altı örnek.", en: "Six editorial Instagram story sets." }
  },
  {
    id: "life-in-timeline",
    parent: "story",
    category: "sosyal-medya",
    cover: "/projects/story-life-in-timeline/cover.webp",
    coverRatio: "1616 / 1264",
    title: "Life in Timeline",
    summary: { tr: "Editoryal Instagram Story Seti · Vol. 01", en: "Editorial Instagram Stories · Vol. 01" },
    long: { base: "/projects/story-life-in-timeline/", tiles: 4, last: 500 }
  },
  {
    id: "nuclear-dilemma",
    parent: "story",
    category: "sosyal-medya",
    cover: "/projects/story-nuclear-dilemma/cover.webp",
    coverRatio: "1616 / 1264",
    title: "Nuclear Dilemma",
    summary: { tr: "Editoryal Instagram Story Seti · Vol. 03", en: "Editorial Instagram Stories · Vol. 03" },
    long: { base: "/projects/story-nuclear-dilemma/", tiles: 4, last: 500 }
  },
  {
    id: "engines-of-war",
    parent: "story",
    category: "sosyal-medya",
    cover: "/projects/story-engines-of-war/cover.webp",
    coverRatio: "1616 / 1264",
    title: "Engines of War",
    summary: { tr: "Editoryal Instagram Story Seti · Vol. 04", en: "Editorial Instagram Stories · Vol. 04" },
    long: { base: "/projects/story-engines-of-war/", tiles: 4, last: 500 }
  },
  {
    id: "rise-of-ai",
    parent: "story",
    category: "sosyal-medya",
    cover: "/projects/story-rise-of-ai/cover.webp",
    coverRatio: "1616 / 1264",
    title: "Rise of AI",
    summary: { tr: "Editoryal Instagram Story Seti · Vol. 05", en: "Editorial Instagram Stories · Vol. 05" },
    long: { base: "/projects/story-rise-of-ai/", tiles: 4, last: 500 }
  },
  {
    id: "campus-voices",
    parent: "story",
    category: "sosyal-medya",
    cover: "/projects/story-campus-voices/cover.webp",
    coverRatio: "1616 / 1264",
    title: "Campus Voices",
    summary: { tr: "Editoryal Instagram Story Seti · Vol. 07", en: "Editorial Instagram Stories · Vol. 07" },
    long: { base: "/projects/story-campus-voices/", tiles: 4, last: 500 }
  },
  {
    id: "art-culture-journal",
    parent: "story",
    category: "sosyal-medya",
    cover: "/projects/story-art-culture-journal/cover.webp",
    coverRatio: "1616 / 1264",
    title: "Art & Culture Journal",
    summary: { tr: "Editoryal Instagram Story Seti · Vol. 09", en: "Editorial Instagram Stories · Vol. 09" },
    long: { base: "/projects/story-art-culture-journal/", tiles: 4, last: 500 }
  },
  {
    id: "reels",
    category: "sosyal-medya",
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
        title: { tr: "Harita", en: "Maps" },
        row: { base: "/projects/reels-kapaklari/map/", n: 10 }
      },
      {
        title: { tr: "Teknoloji ve Savunma", en: "Technology & Defence" },
        items: [
          { src: "/projects/reels-kapaklari/politics/kaan.webp", thumb: "/projects/reels-kapaklari/politics/kaan-th.webp", title: "KAAN's global debut" },
          { src: "/projects/reels-kapaklari/life/teknofest2025.webp", thumb: "/projects/reels-kapaklari/life/teknofest2025-th.webp", title: "Teknofest2025" },
          { src: "/projects/reels-kapaklari/life/teknofest.webp", thumb: "/projects/reels-kapaklari/life/teknofest-th.webp", title: "Teknofest" },
          { src: "/projects/reels-kapaklari/life/google.webp", thumb: "/projects/reels-kapaklari/life/google-th.webp", title: "Google" },
          { src: "/projects/reels-kapaklari/life/discord.webp", thumb: "/projects/reels-kapaklari/life/discord-th.webp", title: "Discord" },
          { src: "/projects/reels-kapaklari/life/dark-net.webp", thumb: "/projects/reels-kapaklari/life/dark-net-th.webp", title: "Dark net" },
          { src: "/projects/reels-kapaklari/life/spotify.webp", thumb: "/projects/reels-kapaklari/life/spotify-th.webp", title: "Spotify" },
          { src: "/projects/reels-kapaklari/soft/astronaut.webp", thumb: "/projects/reels-kapaklari/soft/astronaut-th.webp", title: "Astronaut" }
        ]
      },
      {
        title: { tr: "Ekonomi", en: "Economy" },
        items: [
          { src: "/projects/reels-kapaklari/politics/inflation.webp", thumb: "/projects/reels-kapaklari/politics/inflation-th.webp", title: "Inflation: a timeless struggle" },
          { src: "/projects/reels-kapaklari/life/blamon.webp", thumb: "/projects/reels-kapaklari/life/blamon-th.webp", title: "Blamon" },
          { src: "/projects/reels-kapaklari/politics/china.webp", thumb: "/projects/reels-kapaklari/politics/china-th.webp", title: "Is China fooling Türkiye?" },
          { src: "/projects/reels-kapaklari/life/hotel.webp", thumb: "/projects/reels-kapaklari/life/hotel-th.webp", title: "Hotel" },
          { src: "/projects/reels-kapaklari/life/university.webp", thumb: "/projects/reels-kapaklari/life/university-th.webp", title: "University" },
          { src: "/projects/reels-kapaklari/life/sustainable.webp", thumb: "/projects/reels-kapaklari/life/sustainable-th.webp", title: "Sustainable" },
          { src: "/projects/reels-kapaklari/life/cars.webp", thumb: "/projects/reels-kapaklari/life/cars-th.webp", title: "Cars" }
        ]
      },
      {
        title: { tr: "Türkiye'de Yaşam", en: "Life in Türkiye" },
        items: [
          { src: "/projects/reels-kapaklari/life/street-foods.webp", thumb: "/projects/reels-kapaklari/life/street-foods-th.webp", title: "Street foods" },
          { src: "/projects/reels-kapaklari/life/camlica.webp", thumb: "/projects/reels-kapaklari/life/camlica-th.webp", title: "Camlica" },
          { src: "/projects/reels-kapaklari/soft/culture.webp", thumb: "/projects/reels-kapaklari/soft/culture-th.webp", title: "Culture" },
          { src: "/projects/reels-kapaklari/soft/turkish.webp", thumb: "/projects/reels-kapaklari/soft/turkish-th.webp", title: "Turkish" },
          { src: "/projects/reels-kapaklari/soft/snacks.webp", thumb: "/projects/reels-kapaklari/soft/snacks-th.webp", title: "Snacks" },
          { src: "/projects/reels-kapaklari/life/layover.webp", thumb: "/projects/reels-kapaklari/life/layover-th.webp", title: "Layover" },
          { src: "/projects/reels-kapaklari/life/ghost.webp", thumb: "/projects/reels-kapaklari/life/ghost-th.webp", title: "Ghost" },
          { src: "/projects/reels-kapaklari/life/k9.webp", thumb: "/projects/reels-kapaklari/life/k9-th.webp", title: "K9" },
          { src: "/projects/reels-kapaklari/life/dog-gym.webp", thumb: "/projects/reels-kapaklari/life/dog-gym-th.webp", title: "Dog gym" },
          { src: "/projects/reels-kapaklari/life/angora-cat.webp", thumb: "/projects/reels-kapaklari/life/angora-cat-th.webp", title: "Angora cat" },
          { src: "/projects/reels-kapaklari/life/abaci.webp", thumb: "/projects/reels-kapaklari/life/abaci-th.webp", title: "Abacı" },
          { src: "/projects/reels-kapaklari/soft/yaren.webp", thumb: "/projects/reels-kapaklari/soft/yaren-th.webp", title: "Yaren" }
        ]
      },
      {
        title: { tr: "Dünya ve Gündem", en: "World & Current Affairs" },
        items: [
          { src: "/projects/reels-kapaklari/life/us-dream.webp", thumb: "/projects/reels-kapaklari/life/us-dream-th.webp", title: "US dream" },
          { src: "/projects/reels-kapaklari/politics/assad.webp", thumb: "/projects/reels-kapaklari/politics/assad-th.webp", title: "Life under the Assad regime" },
          { src: "/projects/reels-kapaklari/life/climate.webp", thumb: "/projects/reels-kapaklari/life/climate-th.webp", title: "Climate" },
          { src: "/projects/reels-kapaklari/life/tryellow.webp", thumb: "/projects/reels-kapaklari/life/tryellow-th.webp", title: "TRyellow" },
          { src: "/projects/reels-kapaklari/life/squid.webp", thumb: "/projects/reels-kapaklari/life/squid-th.webp", title: "Squid" },
          { src: "/projects/reels-kapaklari/life/sengun-allstar.webp", thumb: "/projects/reels-kapaklari/life/sengun-allstar-th.webp", title: "Sengun allstar" },
          { src: "/projects/reels-kapaklari/life/sengun.webp", thumb: "/projects/reels-kapaklari/life/sengun-th.webp", title: "Sengun" }
        ]
      },
      {
        title: { tr: "Tarih", en: "History" },
        items: [
          { src: "/projects/reels-kapaklari/history/rocketman.webp", thumb: "/projects/reels-kapaklari/history/rocketman-th.webp", title: "World's 1st rocketman!" },
          { src: "/projects/reels-kapaklari/history/japan.webp", thumb: "/projects/reels-kapaklari/history/japan-th.webp", title: "Japan's forgotten plan to crown an Ottoman prince" },
          { src: "/projects/reels-kapaklari/history/mehmed.webp", thumb: "/projects/reels-kapaklari/history/mehmed-th.webp", title: "Mehmed the Conqueror: Caesar in East" },
          { src: "/projects/reels-kapaklari/history/tobacco.webp", thumb: "/projects/reels-kapaklari/history/tobacco-th.webp", title: "Turks & tobacco" },
          { src: "/projects/reels-kapaklari/life/tobacco.webp", thumb: "/projects/reels-kapaklari/life/tobacco-th.webp", title: "Tobacco" },
          { src: "/projects/reels-kapaklari/life/brands.webp", thumb: "/projects/reels-kapaklari/life/brands-th.webp", title: "Brands" }
        ]
      },
      {
        title: { tr: "Kültür Mirası", en: "Heritage" },
        items: [
          { src: "/projects/reels-kapaklari/heritage/amphora.webp", thumb: "/projects/reels-kapaklari/heritage/amphora-th.webp", title: "1,100-year-old amphora found in Antalya" },
          { src: "/projects/reels-kapaklari/heritage/sultanahmet.webp", thumb: "/projects/reels-kapaklari/heritage/sultanahmet-th.webp", title: "Sultanahmet's ancient stone legacy" },
          { src: "/projects/reels-kapaklari/heritage/antiphellos.webp", thumb: "/projects/reels-kapaklari/heritage/antiphellos-th.webp", title: "Antiphellos Theater: Sea meets stone" },
          { src: "/projects/reels-kapaklari/heritage/curtain.webp", thumb: "/projects/reels-kapaklari/heritage/curtain-th.webp", title: "When curtains rise, history speaks" },
          { src: "/projects/reels-kapaklari/heritage/diggers.webp", thumb: "/projects/reels-kapaklari/heritage/diggers-th.webp", title: "Women dig up 12,000 years" },
          { src: "/projects/reels-kapaklari/life/aspendos.webp", thumb: "/projects/reels-kapaklari/life/aspendos-th.webp", title: "Aspendos" },
          { src: "/projects/reels-kapaklari/history/sumela.webp", thumb: "/projects/reels-kapaklari/history/sumela-th.webp", title: "Secrets of Sumela unlocked" },
          { src: "/projects/reels-kapaklari/politics/lebanon.webp", thumb: "/projects/reels-kapaklari/politics/lebanon-th.webp", title: "Lebanon's ancient treasures under threat" }
        ]
      }
    ]
  },
  {
    id: "kolaj",
    category: "kolaj",
    cover: "/projects/kolaj/cover.webp",
    title: { tr: "Kolaj Seçkisi", en: "Selected Collages" },
    summary: { tr: "Türkiye Today için haber ve analizlere hazırladığım editoryal kolajlar.", en: "Editorial collages made for Türkiye Today news and analysis pieces." },
    grid: { base: "/projects/kolaj/", items: [[2200, 1467], [2200, 1467], [2200, 1467], [2200, 1467], [2200, 1467], [2200, 1467], [2200, 1467], [2200, 1467], [2200, 1467], [2200, 1467], [2200, 1467], [2200, 1467], [2200, 1467], [2200, 1467], [2200, 1467], [2200, 1467], [2200, 1467], [2200, 1467], [2200, 1467], [2200, 1467], [2200, 1467], [2200, 1467], [2200, 1467], [2200, 1467], [2200, 1467], [2200, 1467], [2200, 1467], [2200, 1467], [2200, 1467], [2200, 1467], [2200, 1467], [2200, 1467], [2200, 1467], [2200, 1467], [2200, 1467], [2200, 1467], [2200, 1467], [2200, 1467], [2200, 1467], [2200, 1467], [2200, 1467]] }
  },
  {
    id: "trump",
    category: "kolaj",
    cover: "/projects/trump/01.webp",
    title: { tr: "Trump Serisi", en: "Trump Series" },
    summary: { tr: "Aynı görsel dille hazırlanmış dört kolajlık seri.", en: "A four-piece collage series in a shared visual language." },
    grid: { base: "/projects/trump/", items: [[2400, 1714], [2400, 1714], [2400, 1714], [2400, 1714]] }
  },
  {
    id: "trump-wins",
    category: "kolaj",
    cover: "/projects/trump-wins/01.webp",
    title: { tr: "Trump Wins Serisi", en: "Trump Wins Series" },
    summary: { tr: "Aynı kurguyla hazırlanmış dört kolajlık ikinci seri.", en: "A second four-piece collage series built on one layout." },
    grid: { base: "/projects/trump-wins/", items: [[2200, 1467], [2200, 1467], [2200, 1467], [2200, 1467]] }
  },
  {
    id: "turkiye-siyaseti",
    category: "kolaj",
    cover: "/projects/turkiye-siyaseti/01.webp",
    title: { tr: "Türkiye Siyaseti Serisi", en: "Turkish Politics Series" },
    summary: { tr: "Meclisteki partileri ve siyasi blokları anlatan sekiz kolajlık seri.", en: "An eight-piece series on the parties and political blocs in parliament." },
    grid: { base: "/projects/turkiye-siyaseti/", items: [[2200, 1467], [2200, 1467], [2200, 1467], [2200, 1467], [2200, 1467], [2200, 1467], [2200, 1467], [2200, 1467]] }
  },






  {
    id: "ankara",
    category: "illustrasyon",
    cover: "/projects/ankara-kareler/cover.webp",
    title: { tr: "Ankara", en: "Ankara" },
    summary: { tr: "Şehrin simge yapıları, metro durakları ve gündelik görüntüleri.", en: "The city's landmarks, metro stations and everyday scenes." },
    grid: { base: "/projects/ankara-kareler/", items: [[1920, 2400], [1920, 2400], [1920, 2400], [1920, 2400], [1920, 2400], [1920, 2400], [1920, 2400], [1920, 2400], [1920, 2400]] }
  },  {
    id: "karakalem",
    category: "illustrasyon",
    cover: "/projects/karakalem/cover.webp",
    title: { tr: "Karakalem", en: "Pencil" },
    summary: { tr: "Resim kursunda yaptığım karakalem natürmort, figür ve portre çalışmaları.", en: "Still life, figure and portrait studies in pencil from an art course." },
    grid: { base: "/projects/karakalem/", items: [[1500, 2000], [2000, 1449], [2000, 1500], [2000, 1500], [1500, 2000], [2000, 1500], [1500, 2000], [1500, 2000], [1500, 2000], [2000, 1500]] }
  },  {
    id: "dijital-cizim",
    category: "illustrasyon",
    cover: "/projects/dijital-cizimler/cover.webp",
    title: { tr: "Dijital", en: "Digital" },
    summary: { tr: "Portre ve nesne çalışmaları.", en: "Portrait and object studies." },
    grid: { base: "/projects/dijital-cizimler/", items: [[638, 797], [2000, 2000], [1250, 1250], [2000, 2400], [1500, 1500], [2400, 2400], [1200, 1300], [1800, 2400], [1723, 1897], [1440, 2400], [2400, 2400], [2400, 2400]] }
  },  {
    id: "tabela",
    category: "illustrasyon",
    cover: "/projects/tabelalar/cover.webp",
    title: { tr: "Tabela", en: "Signs" },
    summary: { tr: "Ankara sokaklarından cadde ve yön tabelaları.", en: "Street and direction signs from the streets of Ankara." },
    grid: { base: "/projects/tabelalar/", max: 5, items: [[1920, 2400], [1920, 2400], [1920, 2400], [1920, 2400], [1920, 2400], [1920, 2400], [1920, 2400], [1920, 2400], [1920, 2400]] }
  },  {
    id: "balkon",
    category: "illustrasyon",
    cover: "/projects/balkon/cover.webp",
    title: { tr: "Balkon", en: "Balconies" },
    summary: { tr: "Ankara apartmanlarının balkon korkuluklarından yola çıkan dijital illüstrasyon serisi.", en: "A digital illustration series based on the balcony railings of Ankara apartment blocks." },
    grid: { base: "/projects/balkon/", max: 4, items: [[1920, 2400], [1920, 2400], [1920, 2400], [1920, 2400], [1920, 2400], [1920, 2400], [1920, 2400], [1920, 2400], [1920, 2400], [1920, 2400], [1920, 2400], [1920, 2400], [1920, 2400], [1920, 2400], [1920, 2400], [1920, 2400]] }
  },  {
    id: "kapi-pencere",
    category: "illustrasyon",
    cover: "/projects/kapi-pencere/cover.webp",
    title: { tr: "Kapı ve Pencereler", en: "Doors & Windows" },
    summary: { tr: "Aynı dille çizilmiş apartman kapıları ve pencereleri.", en: "Apartment doors and windows drawn in the same visual language." },
    grid: { base: "/projects/kapi-pencere/", max: 5, items: [[1920, 2400], [1920, 2400], [1920, 2400], [1920, 2400], [1920, 2400], [1920, 2400], [1920, 2400], [1920, 2400], [1920, 2400], [1920, 2400]] }
  },  {
    id: "infografik",
    category: "infografik",
    cover: "/projects/infografik/cover.webp",
    title: { tr: "İnfografik ve Harita Seçkisi", en: "Selected Infographics & Maps" },
    summary: { tr: "Türkiye Today ve Elder için hazırladığım haritalar, veri görselleri ve infografikler.", en: "Maps, data visuals and infographics made for Türkiye Today and Elder." },
    /* Sıra dosya numaralarına göre; görsellere tıklayınca büyür ve yakınlaştırılır */
    grid: {
      base: "/projects/infografik/",
      captions: { 1: { tr: "Elder · Elektrik Dağıtım Şebekeleri Yatırımları. Bakanlık ziyaretinde sunulan iki sayfalık bilgi notu.", en: "Elder · Electricity Distribution Network Investments. A two-page briefing note presented during a ministry visit." } },
      items: [[4200, 2970], [4500, 1500], [2250, 2812], [3600, 1500], [4200, 2625], [4200, 2100], [2200, 1467], [3508, 2480], [3360, 4200], [4200, 2801], [4200, 2625], [2250, 2250], [2250, 2812], [3360, 4200], [4200, 2940], [4200, 2625], [2250, 2812], [4200, 2625], [2160, 2700], [2250, 2812], [3360, 4200], [4800, 1500], [4200, 2100], [3360, 4200], [2160, 2700], [2160, 2700], [2160, 2700], [4200, 2102], [2200, 1467], [4200, 2625], [2250, 2250]]
    }
  },
  {
    id: "gazze",
    category: "bagimsiz",
    year: 2026,
    cover: "/projects/gazze/cover.webp",
    title: { tr: "Üç Yılda Gazze'de Çocuklar", en: "Children in Gaza Over Three Years" },
    summary: {
      tr: "7 Ekim 2023'ten bu yana Gazze'deki çocukların durumunu BM, UNICEF ve Gazze Sağlık Bakanlığı verileriyle anlatan interaktif veri hikâyesi.",
      en: "An interactive data story on children in Gaza since 7 October 2023, built on UN, UNICEF and Gaza Ministry of Health data."
    },
    specs: {
      role: { tr: "Veri derleme, görselleştirme ve etkileşim kurgusu", en: "Data research, visualisation and interaction" },
      software: { tr: "HTML, CSS, JavaScript · yapay zekâ destekli geliştirme", en: "HTML, CSS, JavaScript · AI-assisted development" },
      size: { tr: "Tam ekran interaktif sunum, dokunmatik ve telefon uyumlu (Türkçe)", en: "Full-screen interactive presentation, touch and phone friendly (in Turkish)" },
      date: "2026"
    },
    approach: {
      tr: "Kişisel bir çalışma. Her ekranda yalnızca kaynaklı rakamlar, haritalar ve grafikler var; yorum ve fotoğraf yok. Kaynakların tam listesi son ekranda.",
      en: "A personal project. Every screen shows only sourced figures, maps and charts; no commentary and no photographs. The full source list is on the last screen."
    },
    embed: "/projects/gazze/gazze.html",
    embedTall: true
  },
  {
    id: "videolar",
    category: "bagimsiz",
    inline: true,
    cover: "/projects/sunu/v2.jpg",
    title: { tr: "Reels", en: "Reels" },
    summary: { tr: "Kendi markam Sunu için iki Reels ve Ankara çizimlerimden hazırladığım Ankara Vektör Reels'ı.", en: "Two Reels for my own brand Sunu, and the Ankara Vektör Reels made from my Ankara drawings." },
    specs: {
      size: { tr: "1080 × 1920, dikey video", en: "1080 × 1920, vertical video" }
    },
    videos: [
      { src: "/projects/sunu/v2.mp4", poster: "/projects/sunu/v2.jpg" },
      { src: "/projects/sunu/v1.mp4", poster: "/projects/sunu/v1.jpg" },
      { src: "/projects/ankara-vektor/reels.mp4", poster: "/projects/ankara-vektor/reels.jpg" }
    ]
  },


  // Boş kategoriler sitede çizimli kart olarak görünür.
];
