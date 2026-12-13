/* Esnek satır galerisi + tam ekran görüntüleyici.
   Görseller en-boy oranlarını koruyarak satırlara dizilir (satırda en çok 3). Tıklayınca tam ekran açılır;
   tekerlek, çift tık, +/- düğmeleri ya da iki parmakla yakınlaştırılır, sürükleyerek gezilir.
   Kullanım (data/projects.js): grid: { base: "/projects/x/", items: [[w, h], ...], captions: { 1: { tr, en } } }
   Görseller: <base>/01.webp (önizleme) ve <base>/01-full.webp (yakınlaştırma için büyük). */
(function () {
  var S = window.Site;
  S.addText({
    tr: { "gr.close": "Kapat", "gr.prev": "Önceki", "gr.next": "Sonraki", "gr.in": "Yakınlaştır", "gr.out": "Uzaklaştır", "gr.hint": "Görsele tıklayınca büyür; yakınlaştırıp sürükleyerek inceleyebilirsiniz." },
    en: { "gr.close": "Close", "gr.prev": "Previous", "gr.next": "Next", "gr.in": "Zoom in", "gr.out": "Zoom out", "gr.hint": "Click an image to enlarge it; zoom in and drag to explore." }
  });
  function pad(i) { return (i < 9 ? "0" : "") + (i + 1); }

  function html(g) {
    return (g.title ? '<h2 class="fmt-title gr-title reveal">' + S.esc(S.pick(g.title)) + "</h2>" : "") +
      (g.hint === false ? "" : '<p class="gr-hint reveal">' + S.esc(S.t("gr.hint")) + "</p>") + '<div class="gr reveal">' + g.items.map(function (it, i) {
      var cap = g.captions && g.captions[i + 1] ? S.pick(g.captions[i + 1]) : "";
      return '<button class="gr-item" type="button" data-i="' + i + '" style="--r:' + (it[0] / it[1]).toFixed(4) + '">' +
        '<img src="' + S.esc(g.base + pad(i) + ".webp") + '" alt="' + S.esc(cap) + '" loading="lazy" decoding="async"></button>';
    }).join("") + "</div>";
  }

  /* satırları kur: hedef yükseklikte yan yana diz, satır dolunca tam genişliğe ölçekle */
  function layout(box, g) {
    var W = box.clientWidth; if (!W) return;
    var gap = W < 600 ? 8 : 14, target = W < 600 ? 170 : W < 1000 ? 230 : 300, max = g.max ? (W < 600 ? Math.min(g.max, 2) : g.max) : (W < 600 ? 2 : 3);
    var els = [].slice.call(box.children), row = [], sum = 0;
    function flush(last) {
      if (!row.length) return;
      var h = (W - gap * (row.length - 1)) / sum;
      if (!g.max) h = Math.min(h, last ? target * 1.25 : target * 1.6);
      row.forEach(function (e) { e.style.width = Math.floor(h * +e.style.getPropertyValue("--r") * 10) / 10 - 0.2 + "px"; e.style.height = h + "px"; });
      row = []; sum = 0;
    }
    els.forEach(function (e) {
      var r = +e.style.getPropertyValue("--r");
      row.push(e); sum += r;
      if (sum * target + gap * (row.length - 1) >= W || row.length >= max) flush(false);
    });
    flush(true);
    box.style.gap = gap + "px";
  }

  /* ---------- tam ekran görüntüleyici ---------- */
  var lb, img, capEl, sides, cur = 0, G = null, sc = 1, tx = 0, ty = 0, ptrs = {}, start = null, busy = false;
  var GAP = 24;
  function build() {
    lb = document.createElement("div");
    lb.className = "lb"; lb.hidden = true; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-modal", "true");
    lb.innerHTML = '<div class="lb-stage"><img class="lb-side" alt="" draggable="false"><img class="lb-img" alt="" draggable="false"><img class="lb-side" alt="" draggable="false"></div>' +
      '<p class="lb-cap"></p>' +
      '<div class="lb-bar"><button type="button" class="lb-b lb-out" aria-label="' + S.esc(S.t("gr.out")) + '">−</button>' +
      '<button type="button" class="lb-b lb-in" aria-label="' + S.esc(S.t("gr.in")) + '">+</button>' +
      '<button type="button" class="lb-b lb-x" aria-label="' + S.esc(S.t("gr.close")) + '">✕</button></div>' +
      '<button type="button" class="lb-nav prev" aria-label="' + S.esc(S.t("gr.prev")) + '">' + S.arrow("l") + '</button>' +
      '<button type="button" class="lb-nav next" aria-label="' + S.esc(S.t("gr.next")) + '">' + S.arrow("r") + '</button>';
    document.body.appendChild(lb);
    img = lb.querySelector(".lb-img"); capEl = lb.querySelector(".lb-cap"); sides = lb.querySelectorAll(".lb-side");
    var stage = lb.querySelector(".lb-stage");
    lb.querySelector(".lb-x").onclick = close;
    lb.querySelector(".lb-in").onclick = function () { zoom(1.6); };
    lb.querySelector(".lb-out").onclick = function () { zoom(1 / 1.6); };
    lb.querySelector(".lb-nav.prev").onclick = function () { slide(-1); };
    lb.querySelector(".lb-nav.next").onclick = function () { slide(1); };
    document.addEventListener("keydown", function (e) {
      if (lb.hidden) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") slide(1);
      if (e.key === "ArrowLeft") slide(-1);
      if (e.key === "+" || e.key === "=") zoom(1.6);
      if (e.key === "-") zoom(1 / 1.6);
    });
    stage.addEventListener("wheel", function (e) {
      e.preventDefault();
      zoom(Math.exp(-e.deltaY * 0.0022), e.clientX, e.clientY);
    }, { passive: false });
    stage.addEventListener("dblclick", function (e) { if (sc > 1.05) reset(); else zoom(2.5, e.clientX, e.clientY); });
    stage.addEventListener("pointerdown", function (e) {
      if (busy) return;
      stage.setPointerCapture(e.pointerId);
      ptrs[e.pointerId] = { x: e.clientX, y: e.clientY };
      start = snap(); start.moved = false; start.t = Date.now();
    });
    stage.addEventListener("pointermove", function (e) {
      if (!ptrs[e.pointerId]) return;
      ptrs[e.pointerId] = { x: e.clientX, y: e.clientY };
      var ids = Object.keys(ptrs);
      if (ids.length === 2) {
        var a = ptrs[ids[0]], b = ptrs[ids[1]], d = Math.hypot(a.x - b.x, a.y - b.y);
        var mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
        if (!start.d) { start = snap(); start.d = d; start.mx = mx; start.my = my; }
        var k = Math.max(1, Math.min(maxZoom(), start.sc * d / start.d)) / start.sc;
        var c = center();
        sc = start.sc * k;
        tx = mx - c.x - (start.mx - c.x - start.tx) * k;
        ty = my - c.y - (start.my - c.y - start.ty) * k;
        start.moved = true; apply();
      } else if (ids.length === 1) {
        var p = ptrs[ids[0]], dx = p.x - start.px, dy = p.y - start.py;
        if (Math.abs(dx) + Math.abs(dy) > 4) start.moved = true;
        if (sc > 1.01) { tx = start.tx + dx; ty = start.ty + dy; apply(); }
        else if (G.items.length > 1) {
          /* yakınlaştırılmamışken görsel parmağı izler; yanındaki görsel kenardan girer */
          if (start.swipe == null && Math.abs(dx) + Math.abs(dy) > 6) start.swipe = Math.abs(dx) > Math.abs(dy);
          if (start.swipe) { start.dx = dx; lb.classList.add("swiping"); place(dx); }
        }
      }
    });
    function up(e) {
      var only = Object.keys(ptrs).length === 1, s = start;
      delete ptrs[e.pointerId];
      if (only && s && sc <= 1.01) {
        var dx = e.clientX - s.px, v = Math.abs(dx) / Math.max(1, Date.now() - s.t);
        if (s.swipe) {
          lb.classList.remove("swiping");
          if (Math.abs(dx) > stageW() * 0.18 || (Math.abs(dx) > 30 && v > 0.45)) slide(dx < 0 ? 1 : -1, dx);
          else settle(0, null);
        } else if (!s.moved && e.target === stage) close();
      }
      start = Object.keys(ptrs).length ? snap() : null;
    }
    stage.addEventListener("pointerup", up);
    stage.addEventListener("pointercancel", up);
    function snap() { var p = ptrs[Object.keys(ptrs)[0]] || { x: 0, y: 0 }; return { sc: sc, tx: tx, ty: ty, px: p.x, py: p.y }; }
  }
  function stageW() { return lb.querySelector(".lb-stage").clientWidth; }
  /* x: ortadaki görselin yatay kayması; yan görseller bir sahne genişliği (+ boşluk) ötede */
  function place(x) {
    var w = stageW() + GAP;
    img.style.transform = "translate(" + x + "px,0)";
    sides[0].style.transform = "translate(" + (x - w) + "px,0)";
    sides[1].style.transform = "translate(" + (x + w) + "px,0)";
  }
  function settle(x, done) {
    busy = true; lb.classList.add("settling"); place(x);
    setTimeout(function () { lb.classList.remove("settling"); busy = false; if (done) done(); }, S.reduced ? 0 : 340);
  }
  function slide(d, from) {
    if (busy || !G || G.items.length < 2) return;
    if (sc > 1.01) { show(cur + d); return; }
    S.sound.tick();
    if (S.reduced) { show(cur + d); return; }
    if (from == null) place(0);
    lb.offsetWidth; // başlangıç konumunu uygula
    settle(-d * (stageW() + GAP), function () { show(cur + d); });
  }
  function center() { var r = lb.querySelector(".lb-stage").getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }
  function apply() { img.style.transform = "translate(" + tx + "px," + ty + "px) scale(" + sc + ")"; lb.classList.toggle("zoomed", sc > 1.01); }
  function reset() { sc = 1; tx = 0; ty = 0; apply(); }
  /* en fazla, büyük görselin gerçek çözünürlüğünün 1,5 katına kadar */
  function maxZoom() { var r = img.getBoundingClientRect().width / sc; var w = (G && G.items[cur] && G.items[cur][0]) || img.naturalWidth; return Math.max(2, Math.min(10, w / Math.max(1, r) * 1.5)); }
  function zoom(k, x, y) {
    var n = Math.max(1, Math.min(maxZoom(), sc * k)); k = n / sc;
    var c = center(); if (x == null) { x = c.x; y = c.y; }
    tx = x - c.x - (x - c.x - tx) * k; ty = y - c.y - (y - c.y - ty) * k; sc = n;
    if (sc === 1) { tx = 0; ty = 0; }
    apply();
  }
  function show(i) {
    var n = G.items.length; cur = (i + n) % n; reset();
    var small = G.base + pad(cur) + ".webp", big = G.base + pad(cur) + "-full.webp";
    img.src = small; img.classList.add("loading");
    var n2 = G.items.length;
    sides[0].src = G.base + pad((cur - 1 + n2) % n2) + ".webp";
    sides[1].src = G.base + pad((cur + 1) % n2) + ".webp";
    sides[0].hidden = sides[1].hidden = n2 < 2; place(0);
    var pre = new Image(); pre.onload = function () { if (img.getAttribute("data-want") === big) { img.src = big; img.classList.remove("loading"); } };
    img.setAttribute("data-want", big); pre.src = big;
    var cap = G.captions && G.captions[cur + 1] ? S.pick(G.captions[cur + 1]) : "";
    capEl.textContent = cap; capEl.hidden = !cap;
  }
  function open(g, i) {
    if (!lb) build();
    G = g; lb.hidden = false; document.documentElement.classList.add("lb-open"); show(i);
    lb.querySelector(".lb-x").focus();
  }
  function close() { lb.hidden = true; document.documentElement.classList.remove("lb-open"); img.removeAttribute("src"); sides[0].removeAttribute("src"); sides[1].removeAttribute("src"); }

  function mount(container, g) {
    var box = container.querySelector(".gr"); if (!box) return;
    layout(box, g);
    if (window.ResizeObserver) new ResizeObserver(function () { layout(box, g); }).observe(box);
    else window.addEventListener("resize", function () { layout(box, g); });
    box.addEventListener("click", function (e) {
      var b = e.target.closest(".gr-item"); if (!b) return;
      S.sound.tick(); open(g, +b.getAttribute("data-i"));
    });
  }

  window.Grid = { html: html, mount: mount, open: open };
})();
