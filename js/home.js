/* Ana sayfa · Versiyon 3
   Kaydırmaya bağlı sahneler (GSAP ScrollTrigger + Lenis, js/vendor içinde):
   açılış · etkinlik ve fuar · bütün işler halkası · büyük kelimeler · iletişim.
   Geri dönmek için: GitHub'daki v2 dalı. */
(function () {
  var S = Site;
  S.addText({
    tr: { "home.about": "Kurumsal yayınlar, etkinlik ve fuar tasarımı, infografik ve kolaj. Ankara.", "home.evTitle": "Etkinlik ve <i>fuar</i>", "home.evText": "Elder ve TÜGİAD için stant, sahne, basılı ve dijital tasarımlar.", "home.seeAll": "Tümünü gör", "home.allTitle": "Bütün <i>işler</i>", "home.seeEvery": "Hepsini gör", "home.allText": "Kurumsal yayından kolaja, {n} başlık altında.", "home.view": "İncele", "home.write": "Bana ulaşın", "w.harita": "Harita", "w.kolaj": "Kolaj", "w.cizim": "Çizim", "hero.hintMouse": "Çizmek için tıklayıp sürükleyin", "hero.hintTouch": "Çizmek için basılı tutup sürükleyin" },
    en: { "home.about": "Corporate publications, event and trade fair design, infographics and collage. Ankara.", "home.evTitle": "Events and <i>fairs</i>", "home.evText": "Stands, stages, print and digital design for Elder and TÜGİAD.", "home.seeAll": "See all", "home.allTitle": "All <i>work</i>", "home.seeEvery": "See all work", "home.allText": "From corporate publications to collage, in {n} categories.", "home.view": "View", "home.write": "Get in touch", "w.harita": "Maps", "w.kolaj": "Collage", "w.cizim": "Drawing", "hero.hintMouse": "Click and drag to draw", "hero.hintTouch": "Press, hold and drag to draw" }
  });
  var P = window.PROJECTS || [];
  function proj(id) { for (var i = 0; i < P.length; i++) if (P[i].id === id) return P[i]; return null; }
  function count(id) { var p = proj(id); return p && p.grid ? p.grid.items.length : 0; }

  /* Etkinlik sütunları: [görsel, proje] */
  var EV = [
    [["cop01", "cop31"], ["zir03", "zirve"]],
    [["bul01", "bulusma"], ["cop02", "cop31"]],
    [["cop04", "cop31"], ["bul07", "bulusma"]]
  ];
  /* Büyük kelimeler: kelime, ton, proje, kategori, görseller [dosya, sol %, genişlik vw, telefonda vw, hız, ön/arka] */
  var WORDS = [
    ["w.harita", "light", "infografik", "infografik", [["inf03", 6, 22, 40, 1.0, "b"], ["inf06", 56, 32, 60, 1.35, "f"], ["inf31", 30, 20, 38, 0.8, "f"], ["inf04", 62, 30, 56, 1.15, "b"], ["inf16", 4, 28, 54, 1.2, "f"], ["inf18", 64, 26, 50, 0.9, "b"]]],
    ["w.kolaj", "tint", "kolaj", "kolaj", [["kol03", 5, 30, 62, 1.25, "f"], ["kol16", 60, 30, 58, 0.95, "b"], ["kol34", 34, 26, 50, 1.4, "f"]]],
    ["w.cizim", "light", "ankara", "illustrasyon", [["ank01", 8, 15, 34, 1.1, "f"], ["ank02", 70, 16, 36, 0.9, "b"], ["ank03", 40, 14, 30, 1.35, "f"], ["ank04", 76, 13, 28, 1.2, "f"]]]
  ];

  var cols = document.getElementById("cols");
  cols.innerHTML = EV.map(function (c) {
    return '<div class="h3-col">' + c.map(function (e) {
      return '<a class="h3-it" href="/isler/' + e[1] + '"><img src="/img/home/' + e[0] + '.webp" alt="" width="1000" height="563" loading="lazy" decoding="async"><span data-pt="' + e[1] + '"></span></a>';
    }).join("") + "</div>";
  }).join("");

  var cats = S.liveCats().filter(function (c) { return c.cover; });
  var ring = document.getElementById("ring");
  ring.innerHTML = cats.map(function (c) {
    return '<a class="h3-cc" href="' + S.catHref(c) + '"><img src="' + S.esc(c.cover) + '" alt="" width="1448" height="1086" loading="lazy" decoding="async"><span data-cat="' + c.key + '"></span></a>';
  }).join("");

  document.getElementById("words").innerHTML = WORDS.map(function (w, n) {
    var href = "/isler/" + w[2];
    return '<section class="h3-wd" id="w' + n + '" data-tone="' + w[1] + '"><h2 data-w="' + w[0] + '"' + (n === 1 ? ' data-it="1"' : "") + "></h2>" +
      w[4].map(function (g) {
        return '<a class="h3-fl ' + g[5] + '" href="' + href + '" tabindex="-1" data-l="' + g[1] + '" data-w="' + g[2] + '" data-m="' + g[3] + '" data-s="' + g[4] + '"><img src="/img/home/' + g[0] + '.webp" alt="" decoding="async"></a>';
      }).join("") +
      '<div class="h3-cap"><div><div class="k" data-wc="' + w[3] + '" data-n="' + count(w[2]) + '"></div><h3 data-pt="' + w[2] + '"></h3></div><a class="h3-btn" href="' + href + '"><span data-i18n="home.view">İncele</span> <b>→</b></a></div></section>';
  }).join("");

  function texts() {
    document.querySelectorAll("[data-pt]").forEach(function (el) { var p = proj(el.getAttribute("data-pt")); el.textContent = p ? S.pick(p.title) : ""; });
    document.querySelectorAll("[data-cat]").forEach(function (el) { var c = S.CATEGORIES.filter(function (x) { return x.key === el.getAttribute("data-cat"); })[0]; el.textContent = c ? S.pick(c) : ""; });
    document.querySelectorAll("[data-wc]").forEach(function (el) {
      var c = S.CATEGORIES.filter(function (x) { return x.key === el.getAttribute("data-wc"); })[0], n = +el.getAttribute("data-n");
      el.textContent = (c ? S.pick(c) : "") + (n ? " · " + n + " " + S.t(n === 1 ? "cat.one" : "cat.many") : "");
    });
    document.querySelectorAll("h2[data-w]").forEach(function (el) { var v = S.t(el.getAttribute("data-w")); el.innerHTML = el.hasAttribute("data-it") ? "<i>" + S.esc(v) + "</i>" : S.esc(v); });
    document.getElementById("orbText").textContent = S.t("home.allText").replace("{n}", S.liveCats().length);
  }
  S.onLang(function () { document.title = "Mehmet Akbaş · " + S.t("title"); texts(); if (window.ScrollTrigger) ScrollTrigger.refresh(); });
  S.init();

  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = matchMedia("(pointer: fine)").matches;
  var lenis = null;
  if (fine && !reduce && window.Lenis) {
    lenis = new Lenis({ lerp: 0.1 });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
    document.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest('a[href^="#"]');
      if (!a) return;
      var id = a.getAttribute("href"), el = id.length > 1 && document.querySelector(id);
      if (el) { e.preventDefault(); lenis.scrollTo(el === document.getElementById("site-header") ? 0 : el); }
    });
  }
  function mob() { return innerWidth < 760; }

  /* açılış yazıları kaydırınca hafifçe yukarı kayar */
  gsap.to("#hero .h3-top, #hero .h3-row", { y: function () { return -innerHeight * 0.12; }, opacity: 0.15, ease: "none",
    scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: true, invalidateOnRefresh: true } });

  /* etkinlik sütunları farklı hızlarda akar */
  gsap.utils.toArray(".h3-col").forEach(function (c, i) {
    var k = [0.04, -0.06, 0.08][i];
    gsap.fromTo(c, { y: function () { return innerHeight * k; } }, { y: function () { return -innerHeight * k * 1.6; }, ease: "none",
      scrollTrigger: { trigger: "#cols", start: "top bottom", end: "bottom top", scrub: true, invalidateOnRefresh: true } });
  });

  /* halka: kategori kapakları ortadaki başlığın çevresinde döner */
  var cards = gsap.utils.toArray(".h3-cc"), N = cards.length, R = 0, cw = 0, KY = 0.82;
  var TILT = [-8, 6, -4, 9, -7, 4, -10, 7, -5, 8];
  function layRing() {
    var W = innerWidth, H = innerHeight, m = W < 760;
    cw = m ? Math.round(W * 0.22) : Math.round(Math.min(W * 0.16, 260));
    /* telefonda halka ekrana tam sığar: kartlar kenara taşmaz */
    R = m ? W / 2 - cw / 2 - 12 : Math.min(W * 0.36, H * 0.58);
    KY = m ? Math.max(1, Math.min(1.9, (H / 2 - cw * 0.75 / 2 - 64) / R)) : 0.82;
    ring.style.setProperty("--cw", cw + "px");
  }
  function placeRing(rot) {
    var ky = KY;
    cards.forEach(function (c, i) {
      var a = i / N * Math.PI * 2 - Math.PI / 2 + rot * Math.PI / 180;
      gsap.set(c, { x: Math.cos(a) * R - cw / 2, y: Math.sin(a) * R * ky - cw * 0.42, rotation: TILT[i % TILT.length] + Math.sin(a) * 6 });
    });
  }
  var spin = { r: 0 };
  layRing(); placeRing(0);
  ScrollTrigger.addEventListener("refreshInit", layRing);
  ScrollTrigger.addEventListener("refresh", function () { placeRing(spin.r); });
  ScrollTrigger.create({ trigger: "#orb", start: "top top", end: function () { return "+=" + innerHeight * 1.6; }, pin: true, anticipatePin: 1, invalidateOnRefresh: true,
    animation: gsap.fromTo(spin, { r: 0 }, { r: -135, ease: "none", onUpdate: function () { placeRing(spin.r); } }), scrub: reduce ? true : 0.8 });
  gsap.fromTo("#ring", { scale: 0.86, opacity: 0.4 }, { scale: 1, opacity: 1, ease: "none", scrollTrigger: { trigger: "#orb", start: "top bottom", end: "top top", scrub: true } });

  /* büyük kelimeler: işler kelimenin önünden ve arkasından geçer */
  gsap.utils.toArray(".h3-wd").forEach(function (sec) {
    var fls = sec.querySelectorAll(".h3-fl");
    function size() {
      fls.forEach(function (f) {
        var m = mob(), w = +(m ? f.dataset.m : f.dataset.w), l = +f.dataset.l;
        f.style.width = w + "vw";
        f.style.left = (m && l > 50 ? 100 - w - 4 : l) + "%";
      });
    }
    size(); ScrollTrigger.addEventListener("refreshInit", size);
    var tl = gsap.timeline({ defaults: { ease: "none" } });
    fls.forEach(function (f, i) {
      var s = +f.dataset.s;
      tl.fromTo(f, { y: function () { return innerHeight * (0.62 + i * 0.16) * s; } }, { y: function () { return -f.offsetHeight * 0.6 - innerHeight * 0.18 * s; }, duration: 1 }, i * 0.08);
    });
    tl.fromTo(sec.querySelector("h2"), { scale: 0.92 }, { scale: 1.04, duration: 1.3 }, 0);
    ScrollTrigger.create({ trigger: sec, start: "top top", end: function () { return "+=" + innerHeight * (1.1 + fls.length * 0.1); }, pin: true, anticipatePin: 1, invalidateOnRefresh: true, scrub: reduce ? true : 0.6, animation: tl });
  });

  gsap.fromTo(".h3-big", { yPercent: 30 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: ".h3-big", start: "top bottom", end: "bottom bottom", scrub: true } });

  /* zemin: ekranın ortasındaki bölümün tonu (sabitlenen sahnelerden sonra kurulur) */
  var bg = document.getElementById("hbg"), root = document.documentElement, current = "light";
  function dark() { return root.getAttribute("data-theme") === "dark"; }
  function color(tone) {
    var d = dark();
    return tone === "dark" ? (d ? "#1E1E1D" : "#2C2C2C") : tone === "tint" ? (d ? "#3A2D27" : "#F0E0D8") : (d ? "#2C2C2C" : "#FAF9F6");
  }
  function apply(tone, now) {
    current = tone;
    document.body.classList.toggle("hd", tone === "dark");
    gsap.to(bg, { backgroundColor: color(tone), duration: now ? 0 : 0.7, ease: "power2.out", overwrite: true });
  }
  document.querySelectorAll("main [data-tone]").forEach(function (sec) {
    ScrollTrigger.create({ trigger: sec, start: "top 55%", end: "bottom 55%", onToggle: function (self) { if (self.isActive) apply(sec.getAttribute("data-tone")); } });
  });
  apply("light", true);
  new MutationObserver(function () { apply(current, true); }).observe(root, { attributes: true, attributeFilter: ["data-theme"] });

  var ready = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  ready.then(function () { ScrollTrigger.refresh(); });
  addEventListener("load", function () { ScrollTrigger.refresh(); });
})();
