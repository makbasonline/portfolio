/* Story setleri gösterimi: çizgi telefon çerçevesi + yelpaze gibi açılan kart destesi.
   Kullanım (data/projects.js): stories: [{ title: {tr, en}, items: [{ src, thumb, title }] }]
   Her grup ayrı bir gösterim olarak çıkar; yeni grup eklemek için listeye yenisini ekleyin. */
(function () {
  var S = window.Site;
  var DUR = 5000;
  S.addText({
    tr: { "st.hint": "İlerlemek için dokunun ya da desteden birini seçin.", "st.prev": "Önceki", "st.next": "Sonraki" },
    en: { "st.hint": "Tap to move on, or pick one from the deck.", "st.prev": "Previous", "st.next": "Next" }
  });

  function html(g, gi) {
    var items = g.items || [];
    var bars = items.map(function () { return '<span class="st-bar"><i></i></span>'; }).join("");
    var cards = items.map(function (it, i) {
      return '<button class="st-card" type="button" style="--i:' + i + ";--n:" + items.length + '" data-i="' + i + '" aria-label="' + S.esc(S.pick(it.title) || "") + '">' +
        '<img src="' + S.esc(S.url(it.thumb || it.src)) + '" alt="" loading="lazy"></button>';
    }).join("");
    return '<section class="st-group reveal" id="set-' + gi + '">' +
      (S.pick(g.title) ? '<h2 class="sub-title st-title">' + S.esc(S.pick(g.title)) + "</h2>" : "") +
      '<div class="st-wrap">' +
        '<div class="st-phone">' +
          '<svg class="st-frame" viewBox="0 0 300 560" preserveAspectRatio="none" aria-hidden="true"><g filter="url(#rough)">' +
            '<rect x="2" y="2" width="296" height="556" rx="38"/><path d="M128 20 H172"/></g></svg>' +
          '<div class="st-screen">' +
            '<div class="st-bars">' + bars + "</div>" +
            '<img class="st-img" alt="">' +
            '<button class="st-tap prev" type="button" aria-label="' + S.esc(S.t("st.prev")) + '"></button>' +
            '<button class="st-tap next" type="button" aria-label="' + S.esc(S.t("st.next")) + '"></button>' +
          "</div>" +
        "</div>" +
        '<div class="st-side"><div class="st-deck">' + cards + '</div><p class="st-hint">' + S.esc(S.t("st.hint")) + "</p></div>" +
      "</div></section>";
  }

  function mount(root, g) {
    var items = g.items || [];
    if (!items.length) return;
    var img = root.querySelector(".st-img"), bars = root.querySelectorAll(".st-bar");
    var cards = root.querySelectorAll(".st-card"), screen = root.querySelector(".st-screen");
    var cur = 0, t0 = 0, elapsed = 0, raf = 0, visible = false, hold = false;
    var auto = !S.reduced;

    function show(i) {
      cur = (i + items.length) % items.length;
      img.src = S.url(items[cur].src);
      img.alt = S.pick(items[cur].title) || "";
      bars.forEach(function (b, k) {
        b.classList.toggle("done", k < cur);
        b.firstChild.style.transform = "scaleX(" + (k < cur ? 1 : 0) + ")";
      });
      cards.forEach(function (c, k) { c.classList.toggle("on", k === cur); });
      elapsed = 0; t0 = performance.now();
      /* bir sonrakini önceden yükle */
      var nx = new Image(); nx.src = S.url(items[(cur + 1) % items.length].src);
    }
    function tick(now) {
      raf = 0;
      if (!auto || !visible || hold || document.hidden) { t0 = now; return; }
      elapsed += now - t0; t0 = now;
      var p = Math.min(1, elapsed / DUR);
      bars[cur].firstChild.style.transform = "scaleX(" + p + ")";
      if (p >= 1) show(cur + 1);
      loop();
    }
    function loop() { if (!raf) raf = requestAnimationFrame(tick); }

    root.querySelector(".st-tap.prev").addEventListener("click", function () { show(cur - 1); loop(); });
    root.querySelector(".st-tap.next").addEventListener("click", function () { show(cur + 1); loop(); });
    cards.forEach(function (c) {
      c.addEventListener("click", function () {
        show(+c.getAttribute("data-i")); loop();
        if (matchMedia("(max-width: 860px)").matches) screen.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    });
    /* basılı tutunca durur (Instagram gibi), fare üzerindeyken de durur */
    screen.addEventListener("pointerdown", function () { hold = true; });
    ["pointerup", "pointercancel", "pointerleave"].forEach(function (e) {
      screen.addEventListener(e, function () { if (hold) { hold = false; t0 = performance.now(); loop(); } });
    });
    /* telefonda sağa / sola kaydırma */
    var sx = null;
    screen.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
    screen.addEventListener("touchend", function (e) {
      if (sx === null) return;
      var dx = e.changedTouches[0].clientX - sx; sx = null;
      if (Math.abs(dx) > 40) { show(cur + (dx < 0 ? 1 : -1)); loop(); }
    }, { passive: true });
    document.addEventListener("visibilitychange", loop);
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (es) { visible = es[0].isIntersecting; if (visible) { t0 = performance.now(); loop(); } }, { threshold: 0.35 }).observe(screen);
    } else visible = true;
    show(0); loop();
  }

  window.Stories = {
    html: function (groups) { return (groups || []).map(html).join(""); },
    mount: function (container, groups) {
      (groups || []).forEach(function (g, gi) {
        var el = container.querySelector("#set-" + gi);
        if (el) mount(el, g);
      });
    }
  };
})();
