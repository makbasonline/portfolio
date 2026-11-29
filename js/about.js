/* Hakkımda sayfası: CV, araçlar, iletişim */
(function () {
  /* CV PDF hazır olunca yolunu buraya yazın, ör. "/files/mehmet-akbas-cv.pdf" (telefon numarası olmadan). */
  var CV_PDF = "";

  var LOGOS = [
    ["adobephotoshop", "Photoshop"], ["adobeillustrator", "Illustrator"], ["adobeindesign", "InDesign"],
    ["figma", "Figma"], ["adobexd", "Adobe Xd"], ["adobeaftereffects", "After Effects"], ["canva", "Canva"],
    ["claude", "Claude"], ["openai", "ChatGPT"], ["miro", "Miro"], ["jira", "Jira"], ["trello", "Trello"],
    ["slack", "Slack"], ["loom", "Loom"], ["notion", "Notion"], ["mailchimp", "Mailchimp"], ["apple", "macOS"]
  ];

  Site.addText({
    tr: {
      "about.heading": "Hakkımda", "cv.pdf": "CV'yi indir (PDF)",
      "cv.heading": "Deneyim ve <em>eğitim</em>",
      "cv.about": "Çizime ve görsel tasarıma ilgim küçük yaşlarda başladı. Zamanla bu ilgimi farklı alanlarda edindiğim bilgilerle ve araştırmaya olan merakımla birleştirdim. Bugün ağırlıklı olarak kurumsal iletişim, görsel kimlik, yayın ve etkinlik tasarımı üzerine çalışıyor; tasarım ekiplerinin ve yaratıcı süreçlerin yönetiminde görev alıyorum.",
      "cv.experience": "Deneyim", "cv.education": "Eğitim",
      "cv.now": "Günümüz", "cv.ongoing": "Devam ediyor", "cv.passive": "Pasif öğrenci",
      "cv.feb": "Şubat", "cv.mar": "Mart", "cv.aug": "Ağustos", "cv.oct": "Ekim", "cv.nov": "Kasım",
      "cv.e1.role": "Art Director / Grafik Tasarımcı",
      "cv.e1.desc": "Tasarım ve video ekibine liderlik. Kurumsal kimlik, yayın, dijital iletişim ve etkinlik tasarımı; ekonomi zirveleri, 2026 Zero Waste Forum ve COP31 fuar alanı görselleri ile interaktif dijital uygulamalar.",
      "cv.e2.role": "Grafik Tasarımcı",
      "cv.e2.desc": "İngilizce yayın yapan dijital haber platformu için editoryal kolajlar, infografikler, haritalar ve veri görselleştirmeleri; sosyal medya ve e-bülten tasarımları. IDEF 2025 Uluslararası Savunma Sanayii Fuarı'na katılım.",
      "cv.e3.role": "Freelance Grafik Tasarımcı",
      "cv.e3.org": "Uluslararası pazarlara içerik üreten ajanslar",
      "cv.e3.desc": "Sosyal medya hikâye setleri, video prodüksiyonları için freeze frame tasarımları, arka planlar ve ikon setleri.",
      "cv.e4.role": "Grafik Tasarımcı, İllüstratör",
      "cv.e4.desc": "Binden fazla dijital ve basılı ürünün tasarım ve sunum süreçleri; özgün mockup, baskıya hazırlık ve uluslararası müşteri iletişimi.",
      "cv.e5.role": "İngilizce Kitap Uzmanı",
      "cv.e5.desc": "İngilizce kitapların tedarik, stok ve sipariş süreçlerinin yönetimi.",
      "cv.e6.role": "İngilizce & Matematik Öğretmeni",
      "cv.ed1": "Görsel İletişim Tasarımı", "cv.ed1.org": "Anadolu Üniversitesi",
      "cv.ed2": "İngiliz Dili ve Edebiyatı", "cv.ed2.org": "Ankara Üniversitesi",
      "cv.ed3": "Uluslararası İlişkiler", "cv.ed3.org": "Gazi Üniversitesi",
      "cv.note": "PDF olarak indirilebilir CV yakında burada.",
      "tools.heading": "Kullandığım <em>araçlar</em>",
      "tools.lead": "Tasarımdan ekip çalışmasına, her gün kullandığım programlar.",
      "tools.design": "Tasarım", "tools.ai": "Yapay zekâ", "tools.productivity": "Ekip çalışması ve üretkenlik",
      "tools.platforms": "Platformlar", "tools.language": "Dil", "tools.basic": "temel",
      "tools.english": "İngilizce", "tools.englishLevel": "profesyonel çalışma yetkinliği",
      "contact.heading": "İletişim", "contact.location": "Konum"
    },
    en: {
      "about.heading": "About", "cv.pdf": "Download CV (PDF)",
      "cv.heading": "Experience &amp; <em>education</em>",
      "cv.about": "My interest in drawing and visual design began at a young age. Over time I combined it with knowledge from different fields and a curiosity for research. Today I focus mainly on corporate communication, visual identity, publishing and event design, and I take part in leading design teams and creative processes.",
      "cv.experience": "Experience", "cv.education": "Education",
      "cv.now": "Present", "cv.ongoing": "Ongoing", "cv.passive": "On leave",
      "cv.feb": "February", "cv.mar": "March", "cv.aug": "August", "cv.oct": "October", "cv.nov": "November",
      "cv.e1.role": "Art Director / Graphic Designer",
      "cv.e1.desc": "Leading the design and video team. Corporate identity, publishing, digital communication and event design; economy summits, the 2026 Zero Waste Forum, and COP31 fair visuals and interactive digital applications.",
      "cv.e2.role": "Graphic Designer",
      "cv.e2.desc": "Editorial collages, infographics, maps and data visualisations for an English-language digital news platform; social media and e-newsletter design. Attended IDEF 2025 International Defence Industry Fair.",
      "cv.e3.role": "Freelance Graphic Designer",
      "cv.e3.org": "Agencies producing content for international markets",
      "cv.e3.desc": "Social media story sets, freeze frame designs for video productions, backgrounds and icon sets.",
      "cv.e4.role": "Graphic Designer, Illustrator",
      "cv.e4.desc": "Design and presentation of more than a thousand digital and print products; original mockups, print preparation and international client communication.",
      "cv.e5.role": "English Book Specialist",
      "cv.e5.desc": "Managed supply, stock and ordering of English-language books.",
      "cv.e6.role": "English & Mathematics Teacher",
      "cv.ed1": "Visual Communication Design", "cv.ed1.org": "Anadolu University",
      "cv.ed2": "English Language and Literature", "cv.ed2.org": "Ankara University",
      "cv.ed3": "International Relations", "cv.ed3.org": "Gazi University",
      "cv.note": "A downloadable PDF CV will be here soon.",
      "tools.heading": "Tools I <em>use</em>",
      "tools.lead": "From design to teamwork, the software I use every day.",
      "tools.design": "Design", "tools.ai": "AI", "tools.productivity": "Collaboration & productivity",
      "tools.platforms": "Platforms", "tools.language": "Language", "tools.basic": "basic",
      "tools.english": "English", "tools.englishLevel": "professional working proficiency",
      "contact.heading": "Contact", "contact.location": "Location"
    }
  });

  var one = LOGOS.map(function (l) {
    return '<span class="m-item"><span class="m-icon" style="--src:url(/images/logos/' + l[0] + '.svg)"></span>' + Site.esc(l[1]) + "</span>";
  }).join("");
  document.getElementById("marquee").innerHTML = Site.reduced ? one : one + one;

  if (CV_PDF) {
    var a = document.getElementById("cvPdf"); a.href = CV_PDF; a.hidden = false;
    var n = document.querySelector("[data-i18n='cv.note']"); if (n) n.hidden = true;
  }
  Site.onLang(function () { document.title = Site.t("about.heading") + " · Mehmet Akbaş"; });
  Site.init();
})();
