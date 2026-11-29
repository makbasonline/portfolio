(function () {
  /* ---------- Kategoriler (sıralama yok) ---------- */
  var CATEGORIES = [
    { key: "kurumsal-yayin", tr: "Kurumsal Yayın", en: "Corporate Publishing", cap: { tr: "Sayfalar dizgide.", en: "Pages in layout." } },
    { key: "etkinlik", tr: "Etkinlik Tasarımı", en: "Event Design", cap: { tr: "Sahne kuruluyor.", en: "Setting the stage." } },
    { key: "fuar-stand", tr: "Fuar & Stand", en: "Fair & Stand", cap: { tr: "Stand kuruluyor.", en: "Stand under construction." } },
    { key: "interaktif", tr: "İnteraktif / Yapay Zekâ", en: "Interactive / AI", cap: { tr: "Dokunmatik deneyim hazırlanıyor.", en: "Touch experience in progress." } },
    { key: "infografik", tr: "İnfografik", en: "Infographics", cap: { tr: "Veriler şekilleniyor.", en: "Data taking shape." } },
    { key: "harita", tr: "Harita", en: "Maps", cap: { tr: "Rota çiziliyor.", en: "Plotting the route." } },
    { key: "freeze-frame", tr: "Freeze Frame", en: "Freeze Frame", cap: { tr: "Kare donduruluyor.", en: "Freezing the frame." } },
    { key: "kolaj", tr: "Editoryal Kolaj", en: "Editorial Collage", cap: { tr: "Parçalar bir araya geliyor.", en: "Pieces coming together." } },
    { key: "branding", tr: "Branding", en: "Branding", cap: { tr: "Kimlik şekilleniyor.", en: "Identity taking shape." } },
    { key: "sosyal-medya", tr: "Sosyal Medya", en: "Social Media", cap: { tr: "Hikâyeler hazırlanıyor.", en: "Stories in the making." } },
    { key: "illustrasyon", tr: "İllüstrasyon", en: "Illustration", cap: { tr: "Çizim sürüyor.", en: "Drawing in progress." } }
  ];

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
    "etkinlik":
      '<path class="i" d="M44 28 L156 30 L155 86 L45 84 Z"/>' +
      '<path class="t" d="M58 70 Q74 48 90 62 T124 56 T142 60"/>' +
      '<circle class="gf" cx="138" cy="42" r="4.5"/>' +
      '<path class="i" d="M24 124 Q100 117 176 124"/>' +
      '<path class="i" d="M86 123 L91 99 L113 99 L118 123 M86 99 L118 99"/>' +
      '<path class="i" d="M108 99 L112 91"/>' +
      '<path class="i thin" d="M60 86 L52 120 M140 86 L148 120"/>',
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
    "freeze-frame":
      '<path class="i" d="M38 34 L162 34 L162 116 L38 116 Z"/>' +
      '<path class="i thin" d="M48 26 L56 26 M68 26 L76 26 M88 26 L96 26 M108 26 L116 26 M128 26 L136 26 M148 26 L156 26 M48 124 L56 124 M68 124 L76 124 M88 124 L96 124 M108 124 L116 124 M128 124 L136 124 M148 124 L156 124"/>' +
      '<circle class="tf" cx="114" cy="72" r="10"/>' +
      '<path class="i" d="M62 66 L94 66 M56 76 L92 76 M68 86 L96 86"/>' +
      '<path class="g" d="M132 46 L144 46 L144 58 M56 104 L56 92 M56 104 L68 104"/>',
    "kolaj":
      '<path class="i" d="M48 42 L118 34 L126 96 L56 104 Z"/>' +
      '<path class="t" d="M94 60 L160 66 L154 120 L88 114 Z"/>' +
      '<circle class="gf" cx="146" cy="40" r="7"/>' +
      '<path class="i thin" d="M58 56 L104 50 M60 66 L98 62"/>' +
      '<circle class="i" cx="38" cy="120" r="6"/>' +
      '<circle class="i" cx="54" cy="128" r="6"/>' +
      '<path class="i" d="M42 115 L78 92 M58 123 L78 100"/>',
    "branding":
      '<path class="i" d="M36 50 L128 44 L132 106 L40 112 Z"/>' +
      '<circle class="t" cx="68" cy="76" r="12"/>' +
      '<path class="g" d="M88 70 L102 70 L102 84 L88 84 Z"/>' +
      '<path class="i thin" d="M58 98 L110 95"/>' +
      '<path class="i" d="M146 112 L156 52 L170 56 L154 114 Z"/>' +
      '<path class="i" d="M150 112 L148 124 M161 62 L158 82"/>',
    "sosyal-medya":
      '<path class="i" d="M76 14 L124 14 Q131 14 131 21 L131 129 Q131 136 124 136 L76 136 Q69 136 69 129 L69 21 Q69 14 76 14 Z"/>' +
      '<path class="t" d="M78 24 L97 24"/>' +
      '<path class="i thin" d="M101 24 L122 24"/>' +
      '<circle class="i" cx="82" cy="35" r="4"/>' +
      '<path class="i thin" d="M90 35 L106 35"/>' +
      '<circle class="gf" cx="112" cy="62" r="7"/>' +
      '<path class="i" d="M77 100 L94 76 L106 90 L114 82 L124 100"/>' +
      '<path class="tf" d="M90 124 C84 118 80 114 84 110 C87 107 90 110 90 112 C90 110 93 107 96 110 C100 114 96 118 90 124 Z"/>',
    "illustrasyon":
      '<path class="i" d="M132 28 L152 48 L96 104 L74 110 L80 88 Z"/>' +
      '<path class="i" d="M80 88 L96 104 M124 36 L144 56"/>' +
      '<path class="t" d="M28 112 Q46 78 60 98 T76 109"/>' +
      '<path class="g" d="M150 92 L150 110 M141 101 L159 101"/>'
  };

  function artFor(key) {
    var inner = (ART[key] || "").replace(/<(path|circle) class="(i|t|g)(?=[ "])/g, '<$1 pathLength="1" class="d $2');
    return '<svg class="art" viewBox="0 0 200 150" aria-hidden="true"><g filter="url(#rough)">' + inner + "</g></svg>";
  }

  /* ---------- Araç logoları (kayan şerit) ---------- */
  var LOGOS = [
    ["adobephotoshop", "Photoshop"], ["adobeillustrator", "Illustrator"], ["adobeindesign", "InDesign"],
    ["figma", "Figma"], ["adobexd", "Adobe Xd"], ["adobeaftereffects", "After Effects"], ["canva", "Canva"],
    ["claude", "Claude"], ["openai", "ChatGPT"], ["miro", "Miro"], ["jira", "Jira"], ["trello", "Trello"],
    ["slack", "Slack"], ["loom", "Loom"], ["notion", "Notion"], ["mailchimp", "Mailchimp"], ["apple", "macOS"]
  ];

  /* ---------- Metinler ---------- */
  var TEXT = {
    tr: {
      "nav.projects": "Projeler", "nav.cv": "CV", "nav.tools": "Araçlar", "nav.contact": "İletişim",
      "hero.title": "Art Director / Grafik Tasarımcı",
      "hero.meta": "Kurumsal yayın · Etkinlik · Fuar · İnfografik — Ankara",
      "hero.hintMouse": "Çizmek için tıklayıp sürükleyin", "hero.hintTouch": "Çizmek için basılı tutup sürükleyin",
      "projects.heading": "Seçili <em>işler</em>",
      "projects.lead": "Kategoriye göre göz atın. Sıralama yok; dilediğiniz yerden başlayın.",
      "projects.all": "Tümü",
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
      "contact.heading": "İletişim", "contact.location": "Konum",
      "footer.top": "Başa dön ↑",
      "project.live": "Canlı", "project.hint": "Sunum burada çalışıyor; dokunarak ya da tıklayarak gezinebilirsiniz.",
      "project.full": "Tam ekran", "project.page": "Ayrı sayfada aç", "project.close": "Kapat",
      "spec.client": "Müşteri", "spec.role": "Rol", "spec.software": "Araçlar", "spec.size": "Format", "spec.date": "Tarih"
    },
    en: {
      "nav.projects": "Work", "nav.cv": "CV", "nav.tools": "Tools", "nav.contact": "Contact",
      "hero.title": "Art Director / Graphic Designer",
      "hero.meta": "Corporate publishing · Events · Fairs · Infographics — Ankara",
      "hero.hintMouse": "Click and drag to draw", "hero.hintTouch": "Press, hold and drag to draw",
      "projects.heading": "Selected <em>work</em>",
      "projects.lead": "Browse by category. No ranking; start wherever you like.",
      "projects.all": "All",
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
      "contact.heading": "Contact", "contact.location": "Location",
      "footer.top": "Back to top ↑",
      "project.live": "Live", "project.hint": "The presentation runs right here; tap or click to explore.",
      "project.full": "Full screen", "project.page": "Open in new page", "project.close": "Close",
      "spec.client": "Client", "spec.role": "Role", "spec.software": "Tools", "spec.size": "Format", "spec.date": "Date"
    }
  };

  var root = document.documentElement;
  var lang = root.getAttribute("lang") === "en" ? "en" : "tr";
  var active = "all";
  var projects = window.PROJECTS || [];
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function save(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function t(k) { var d = TEXT[lang]; return (d && d[k] != null) ? d[k] : (TEXT.tr[k] || ""); }
  function pick(v) { return v && typeof v === "object" ? (v[lang] || v.tr || "") : (v || ""); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  /* ---------- Dil ---------- */
  function applyLang() {
    root.setAttribute("lang", lang);
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var v = t(el.getAttribute("data-i18n"));
      if (v) el.textContent = v;
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var v = t(el.getAttribute("data-i18n-html"));
      if (v) el.innerHTML = v;
    });
    document.title = "Mehmet Akbaş · " + t("hero.title");
    if (openId) renderProject();
    renderTabs();
    renderGrid();
  }
  document.getElementById("langBtn").addEventListener("click", function () {
    lang = lang === "tr" ? "en" : "tr";
    save("lang", lang);
    applyLang();
  });

  /* ---------- Tema ---------- */
  document.getElementById("themeBtn").addEventListener("click", function () {
    var cur = root.getAttribute("data-theme") ||
      (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    var next = cur === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    save("theme", next);
  });

  /* ---------- Mobil menü ---------- */
  var menuBtn = document.getElementById("menuBtn");
  function setMenu(open) {
    document.body.classList.toggle("menu-open", open);
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
  }
  menuBtn.addEventListener("click", function () { setMenu(!document.body.classList.contains("menu-open")); });
  document.querySelectorAll(".nav a").forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });

  /* ---------- Sekmeler ---------- */
  function renderTabs() {
    var tabs = document.getElementById("tabs");
    var list = [{ key: "all", tr: t("projects.all"), en: t("projects.all") }].concat(CATEGORIES);
    tabs.innerHTML = list.map(function (c) {
      return '<button class="tab" role="tab" type="button" data-key="' + c.key + '" aria-selected="' + (c.key === active) + '">' + esc(c[lang]) + "</button>";
    }).join("");
    tabs.querySelectorAll(".tab").forEach(function (b) {
      b.addEventListener("click", function () {
        active = b.getAttribute("data-key");
        renderTabs();
        renderGrid();
      });
    });
  }

  /* ---------- Kartlar ---------- */
  function cardFor(p, cat) {
    var media = p.cover
      ? '<img src="' + esc(p.cover) + '" alt="' + esc(pick(p.title)) + '" loading="lazy">'
      : artFor(cat.key);
    return '<article class="card is-project reveal" tabindex="0" role="button" data-id="' + esc(p.id) + '">' +
      '<div class="card-media">' + media + (p.embed ? '<span class="badge">' + esc(t("project.live")) + "</span>" : "") + "</div>" +
      '<div class="card-body"><div><h3>' + esc(pick(p.title)) + "</h3><p>" + esc(pick(p.summary) || cat[lang]) + "</p></div>" +
      (p.year ? '<span class="year">' + esc(p.year) + "</span>" : "") + "</div></article>";
  }
  function placeholderFor(cat) {
    return '<article class="card is-placeholder reveal">' +
      '<div class="card-media">' + artFor(cat.key) + "</div>" +
      '<div class="card-body"><div><h3>' + esc(cat[lang]) + '</h3><p class="cap">' + esc(pick(cat.cap)) + "</p></div></div></article>";
  }
  function renderGrid() {
    var grid = document.getElementById("grid");
    var cats = active === "all" ? CATEGORIES : CATEGORIES.filter(function (c) { return c.key === active; });
    var html = "";
    cats.forEach(function (cat) {
      var items = projects.filter(function (p) { return p.category === cat.key; });
      html += items.length ? items.map(function (p) { return cardFor(p, cat); }).join("") : placeholderFor(cat);
    });
    grid.innerHTML = html;
    observe(grid.querySelectorAll(".reveal"));
    grid.querySelectorAll(".is-project").forEach(function (c) {
      c.addEventListener("click", function () { openProject(c.getAttribute("data-id")); });
      c.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openProject(c.getAttribute("data-id")); } });
    });
  }

  /* ---------- Proje detayı (açılır pencere) ---------- */
  var modal = document.getElementById("project");
  var openId = null, lastFocus = null;
  function specRow(label, v) { return v ? "<div><dt>" + esc(label) + "</dt><dd>" + esc(pick(v)) + "</dd></div>" : ""; }
  function renderProject() {
    var p = projects.filter(function (x) { return x.id === openId; })[0];
    if (!p) return;
    var sp = p.specs || {};
    var cat = CATEGORIES.filter(function (c) { return c.key === p.category; })[0];
    var html = '<div class="pm-head"><p class="pm-cat">' + esc(cat ? cat[lang] : "") + (p.year ? ' · <em>' + esc(p.year) + "</em>" : "") + "</p>" +
      "<h2>" + esc(pick(p.title)) + "</h2><p class=\"pm-sum\">" + esc(pick(p.summary)) + "</p></div>";
    if (p.embed) {
      html += '<div class="pm-embed"><iframe src="' + esc(p.embed) + '" title="' + esc(pick(p.title)) + '" allow="fullscreen" loading="lazy"></iframe></div>' +
        '<div class="pm-actions"><p class="pm-hint">' + esc(t("project.hint")) + '</p><div class="pm-btns">' +
        '<a class="pm-page" href="' + esc(p.embed) + '" target="_blank" rel="noopener">' + esc(t("project.page")) + ' ↗</a>' +
        '<button class="pm-open" type="button" data-fs="' + esc(p.embed) + '">' + esc(t("project.full")) + "</button></div></div>";
    } else if (p.cover) {
      html += '<div class="pm-embed"><img src="' + esc(p.cover) + '" alt=""></div>';
    }
    html += '<dl class="pm-specs">' + specRow(t("spec.client"), sp.client) + specRow(t("spec.role"), sp.role) +
      specRow(t("spec.software"), sp.software) + specRow(t("spec.size"), sp.size) + specRow(t("spec.date"), sp.date) + "</dl>";
    var body = modal.querySelector(".pm-body");
    var old = body.querySelector("iframe");
    if (old && p.embed) {
      /* dil değişince canlı sunumu yeniden yükleme */
      var keep = old.parentNode; keep.parentNode.removeChild(keep);
      body.innerHTML = html;
      var slot = body.querySelector(".pm-embed"); slot.parentNode.replaceChild(keep, slot);
    } else body.innerHTML = html;
    modal.querySelector(".pm-close").setAttribute("aria-label", t("project.close"));
  }
  function openProject(id, fromHash) {
    openId = id; lastFocus = document.activeElement;
    modal.querySelector(".pm-body").innerHTML = "";
    renderProject();
    modal.hidden = false;
    requestAnimationFrame(function () { modal.classList.add("on"); });
    document.body.classList.add("modal-open");
    if (!fromHash) try { history.replaceState(null, "", "#proje/" + id); } catch (e) {}
    modal.querySelector(".pm-close").focus();
  }
  function closeProject() {
    if (!openId) return;
    openId = null;
    modal.classList.remove("on");
    document.body.classList.remove("modal-open");
    setTimeout(function () { if (!openId) { modal.hidden = true; modal.querySelector(".pm-body").innerHTML = ""; } }, 300);
    try { history.replaceState(null, "", "#projeler"); } catch (e) {}
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  /* Gerçek tam ekran: tarayıcı çubukları kalkar. Desteklemeyen cihazda (iPhone) sunum ayrı sayfada açılır. */
  modal.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-fs]");
    if (!b) return;
    var box = modal.querySelector(".pm-embed");
    var req = box && (box.requestFullscreen || box.webkitRequestFullscreen);
    if (req && (document.fullscreenEnabled || document.webkitFullscreenEnabled)) {
      try {
        var r = req.call(box);
        if (r && r.catch) r.catch(function () { window.open(b.getAttribute("data-fs"), "_blank", "noopener"); });
      } catch (x) { window.open(b.getAttribute("data-fs"), "_blank", "noopener"); }
    } else {
      window.open(b.getAttribute("data-fs"), "_blank", "noopener");
    }
  });
  modal.querySelector(".pm-close").addEventListener("click", closeProject);
  modal.addEventListener("click", function (e) { if (e.target === modal) closeProject(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !(document.fullscreenElement || document.webkitFullscreenElement)) closeProject(); });

  /* ---------- Logo şeridi ---------- */
  function renderMarquee() {
    var one = LOGOS.map(function (l) {
      return '<span class="m-item"><span class="m-icon" style="--src:url(images/logos/' + l[0] + '.svg)"></span>' + esc(l[1]) + "</span>";
    }).join("");
    document.getElementById("marquee").innerHTML = reduced ? one : one + one;
  }

  /* ---------- Kaydırınca belirme ---------- */
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }) : null;
  function observe(nodes) {
    nodes.forEach(function (n, i) {
      if (!io) { n.classList.add("in"); return; }
      if (n.closest(".grid")) n.style.transitionDelay = (i % 3) * 0.08 + "s";
      io.observe(n);
    });
  }

  renderMarquee();
  applyLang();
  var hm = /^#proje\/(.+)$/.exec(location.hash);
  if (hm && projects.some(function (x) { return x.id === hm[1]; })) openProject(hm[1], true);
  observe(document.querySelectorAll("main > section .reveal:not(.card)"));
})();
