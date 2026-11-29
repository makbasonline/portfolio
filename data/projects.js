/*
  PROJELER
  --------
  Yeni proje eklemek için aşağıdaki listeye bir blok kopyalayıp doldurmanız yeterli.
  "category" alanı şu anahtarlardan biri olmalı:
    kurumsal-yayin, etkinlik, fuar-stand, interaktif, infografik, harita,
    freeze-frame, kolaj, branding, sosyal-medya, illustrasyon

  Örnek:
  {
    id: "ornek-proje",
    category: "kurumsal-yayin",
    year: 2025,
    cover: "images/ornek-proje/kapak.jpg",
    title: { tr: "Proje adı", en: "Project title" },
    summary: { tr: "Tek cümlelik açıklama.", en: "One-line description." },
    specs: {
      role: { tr: "Sanat Yönetimi & Tasarım", en: "Art Direction & Design" },
      software: "InDesign, Illustrator",
      size: "A4, 100 sayfa",
      date: "2025"
    },
    // İsteğe bağlı: canlı açılan HTML işler için
    embed: "projects/ornek-proje/sunum.html"
  },
*/
window.PROJECTS = [
  {
    id: "elder-cop31-kiosk",
    category: "interaktif",
    year: 2026,
    cover: "projects/elder-cop31-kiosk/cover.jpg",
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
    embed: "projects/elder-cop31-kiosk/kiosk.html"
  }
  // Boş kategoriler sitede çizimli kart olarak görünür.
];
