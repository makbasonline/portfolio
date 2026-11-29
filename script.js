(function () {
  var CATEGORIES = [
    { key: "kurumsal-yayin", tr: "Kurumsal Yayın", en: "Corporate Publishing" },
    { key: "etkinlik", tr: "Etkinlik Tasarımı", en: "Event Design" },
    { key: "fuar-stand", tr: "Fuar & Stand", en: "Fair & Stand" },
    { key: "interaktif", tr: "İnteraktif / Yapay Zeka", en: "Interactive / AI" },
    { key: "infografik", tr: "İnfografik", en: "Infographics" },
    { key: "harita", tr: "Harita", en: "Maps" },
    { key: "freeze-frame", tr: "Freeze Frame", en: "Freeze Frame" },
    { key: "kolaj", tr: "Editoryal Kolaj", en: "Editorial Collage" },
    { key: "branding", tr: "Branding", en: "Branding" },
    { key: "sosyal-medya", tr: "Sosyal Medya", en: "Social Media" },
    { key: "illustrasyon", tr: "İllüstrasyon", en: "Illustration" }
  ];

  var TEXT = {
    tr: {
      "nav.projects": "Projeler", "nav.cv": "CV", "nav.contact": "İletişim",
      "hero.title": "Art Director / Grafik Tasarımcı",
      "hero.meta": "Kurumsal yayın · Etkinlik · Fuar · İnfografik — Ankara",
      "projects.heading": "Projeler", "projects.lead": "Kategoriye göre göz atın.",
      "projects.all": "Tümü", "projects.soon": "Yakında", "projects.soonTitle": "Proje eklenecek",
      "cv.heading": "CV", "cv.e1.when": "2026 — Günümüz", "cv.e1.role": "Art Director / Grafik Tasarımcı",
      "cv.e2.role": "Grafik Tasarımcı", "cv.e3.when": "2023 — Günümüz",
      "cv.e3.role": "Serbest Grafik Tasarımcı", "cv.e3.org": "Serbest",
      "cv.note": "Tam CV ve PDF indirme bağlantısı yakında.",
      "contact.heading": "İletişim", "contact.email": "E-posta",
      "footer.top": "Başa dön ↑"
    },
    en: {
      "nav.projects": "Work", "nav.cv": "CV", "nav.contact": "Contact",
      "hero.title": "Art Director / Graphic Designer",
      "hero.meta": "Corporate publishing · Events · Fairs · Infographics — Ankara",
      "projects.heading": "Work", "projects.lead": "Browse by category.",
      "projects.all": "All", "projects.soon": "Coming soon", "projects.soonTitle": "Project to be added",
      "cv.heading": "CV", "cv.e1.when": "2026 — Present", "cv.e1.role": "Art Director / Graphic Designer",
      "cv.e2.role": "Graphic Designer", "cv.e3.when": "2023 — Present",
      "cv.e3.role": "Freelance Graphic Designer", "cv.e3.org": "Freelance",
      "cv.note": "Full CV and PDF download coming soon.",
      "contact.heading": "Contact", "contact.email": "Email",
      "footer.top": "Back to top ↑"
    }
  };

  var root = document.documentElement;
  var lang = root.getAttribute("lang") === "en" ? "en" : "tr";
  var active = "all";
  var projects = window.PROJECTS || [];

  function save(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function t(k) { return (TEXT[lang] && TEXT[lang][k]) || TEXT.tr[k] || ""; }
  function pick(v) { return v && typeof v === "object" ? (v[lang] || v.tr || "") : (v || ""); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  /* Language */
  function applyLang() {
    root.setAttribute("lang", lang);
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var v = t(el.getAttribute("data-i18n"));
      if (v) el.textContent = v;
    });
    document.title = "Mehmet Akbaş · " + t("hero.title");
    renderTabs();
    renderGrid();
  }
  document.getElementById("langBtn").addEventListener("click", function () {
    lang = lang === "tr" ? "en" : "tr";
    save("lang", lang);
    applyLang();
  });

  /* Theme */
  document.getElementById("themeBtn").addEventListener("click", function () {
    var cur = root.getAttribute("data-theme") ||
      (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    var next = cur === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    save("theme", next);
  });

  /* Mobile menu */
  var menuBtn = document.getElementById("menuBtn");
  function setMenu(open) {
    document.body.classList.toggle("menu-open", open);
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
  }
  menuBtn.addEventListener("click", function () { setMenu(!document.body.classList.contains("menu-open")); });
  document.querySelectorAll(".nav a").forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });

  /* Tabs */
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

  /* Grid */
  function cardFor(p, cat) {
    var media = p.cover
      ? '<img src="' + esc(p.cover) + '" alt="' + esc(pick(p.title)) + '" loading="lazy">'
      : '<span class="ph">' + esc(cat[lang]) + "</span>";
    return '<article class="card reveal">' +
      '<div class="card-media">' + media + "</div>" +
      '<div class="card-body"><div><h3>' + esc(pick(p.title)) + "</h3><p>" + esc(pick(p.summary) || cat[lang]) + "</p></div>" +
      (p.year ? '<span class="year">' + esc(p.year) + "</span>" : "") + "</div></article>";
  }
  function placeholderFor(cat) {
    return '<article class="card is-placeholder reveal">' +
      '<div class="card-media"><span class="ph">' + esc(t("projects.soon")) + "</span></div>" +
      '<div class="card-body"><div><h3>' + esc(t("projects.soonTitle")) + "</h3><p>" + esc(cat[lang]) + "</p></div></div></article>";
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
  }

  /* Scroll reveal */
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

  applyLang();
  observe(document.querySelectorAll("main > section .reveal:not(.card)"));
})();
