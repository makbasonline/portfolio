/* Sayfaları çevrilebilen kitapçık (kendi kodumuz, kütüphane yok).
   Masaüstünde çift sayfa açılır; telefonda tek sayfa. Sayfayı köşesinden sürükleyerek,
   tıklayarak, oklarla ya da klavyeyle çevirin. Çevirirken yumuşak bir kâğıt sesi çıkar (ses düğmesine bağlı).
   Kullanım (data/projects.js): book: { base: "/projects/x/", lang: true, pages: [1, 4, 5, ...], ratio: 297 / 210 }
   Görseller: <base>/<tr|en>/p<N>-1200.webp ve -700.webp (lang: false ise doğrudan <base>/p<N>-...). */
(function () {
  var S = window.Site;
  S.addText({
    tr: { "bk.prev": "Önceki sayfa", "bk.next": "Sonraki sayfa", "bk.hint": "Sayfayı köşesinden tutup çevirin ya da oklara tıklayın." },
    en: { "bk.prev": "Previous page", "bk.next": "Next page", "bk.hint": "Drag a page corner to turn it, or use the arrows." }
  });

  function src(b, n, w) { return b.base + (b.lang ? S.lang() + "/" : "") + "p" + n + "-" + w + ".webp"; }
  function face(b, n, cls) {
    if (n == null) return '<div class="bk-face ' + cls + ' blank"></div>';
    return '<div class="bk-face ' + cls + '"><img src="' + S.esc(src(b, n, 1200)) + '" srcset="' + S.esc(src(b, n, 700) + " 700w, " + src(b, n, 1200) + " 1200w") + '" sizes="(max-width: 720px) 92vw, 600px" alt="" loading="lazy" draggable="false"></div>';
  }

  function html() {
    return '<div class="bk reveal"><div class="bk-stage"><div class="bk-book"></div></div>' +
      '<div class="bk-ctrl"><button class="bk-btn prev" type="button" aria-label="' + S.esc(S.t("bk.prev")) + '">←</button>' +
      '<span class="bk-count"></span>' +
      '<button class="bk-btn next" type="button" aria-label="' + S.esc(S.t("bk.next")) + '">→</button></div>' +
      '<p class="bk-hint">' + S.esc(S.t("bk.hint")) + "</p></div>";
  }

  function mount(root, b) {
    var stage = root.querySelector(".bk-stage"), book = root.querySelector(".bk-book");
    var count = root.querySelector(".bk-count");
    var pages = b.pages, single, leaves = [], cur = 0, busy = false;

    function build() {
      single = matchMedia("(max-width: 720px)").matches;
      root.classList.toggle("single", single);
      var pairs = [];
      if (single) pages.forEach(function (n) { pairs.push([n, null]); });
      else for (var i = 0; i < pages.length; i += 2) pairs.push([pages[i], pages[i + 1] != null ? pages[i + 1] : null]);
      book.innerHTML = pairs.map(function (p, i) {
        return '<div class="bk-leaf" data-i="' + i + '">' + face(b, p[0], "front") + face(b, p[1], "back") + '<span class="bk-shade"></span></div>';
      }).join("");
      leaves = [].slice.call(book.children);
      cur = Math.min(cur, leaves.length);
      layout(false);
    }
    function layout(anim) {
      leaves.forEach(function (l, i) {
        var flipped = i < cur;
        l.style.transition = anim ? "" : "none";
        var z = flipped ? i + 1 : leaves.length - i;
        l.style.zIndex = z;
        l.style.transform = "translateZ(" + (z * 0.4) + "px) rotateY(" + (flipped ? -180 : 0) + "deg)";
        l.classList.toggle("flipped", flipped);
      });
      /* kapalıyken kitap ortada dursun */
      var shift = single ? 0 : cur === 0 ? -25 : cur === leaves.length ? 25 : 0;
      book.style.transform = "translateX(" + shift + "%)";
      var shown = single ? (cur + 1) + " / " + leaves.length : (function () {
        var a = cur * 2, l = Math.min(pages.length, a + 1);
        return (cur === 0 ? "1" : a === pages.length ? String(a) : a + "–" + l) + " / " + pages.length;
      })();
      count.textContent = shown;
      root.querySelector(".bk-btn.prev").disabled = cur === 0;
      root.querySelector(".bk-btn.next").disabled = cur >= leaves.length - (single ? 1 : 0);
      if (!anim) requestAnimationFrame(function () { leaves.forEach(function (l) { l.style.transition = ""; }); });
    }
    function go(d) {
      var n = cur + d;
      if (n < 0 || n > leaves.length - (single ? 1 : 0) || busy) return;
      var leaf = leaves[d > 0 ? cur : cur - 1];
      S.sound.page();
      cur = n; layout(true);
      leaf.style.zIndex = 100;
      leaf.style.transform = leaf.style.transform.replace(/translateZ\([^)]*\)/, "translateZ(30px)");
      busy = true; setTimeout(function () { busy = false; layout(false); }, 720);
    }

    /* sürükleyerek çevirme */
    var drag = null;
    stage.addEventListener("pointerdown", function (e) {
      if (busy) return;
      var r = book.getBoundingClientRect();
      var fwd = e.clientX > r.left + r.width / 2;
      var idx = fwd ? cur : cur - 1;
      if (idx < 0 || idx >= leaves.length || (single && fwd && cur >= leaves.length - 1)) return;
      drag = { x: e.clientX, fwd: fwd, leaf: leaves[idx], w: single ? r.width : r.width / 2, moved: false, a: fwd ? 0 : -180 };
      drag.leaf.style.transition = "none"; drag.leaf.style.zIndex = 100;
      stage.setPointerCapture(e.pointerId);
    });
    stage.addEventListener("pointermove", function (e) {
      if (!drag) return;
      var dx = e.clientX - drag.x;
      if (Math.abs(dx) > 4) drag.moved = true;
      var a = drag.fwd ? Math.max(-180, Math.min(0, dx / (drag.w * 1.6) * 180)) : Math.max(-180, Math.min(0, -180 + dx / (drag.w * 1.6) * 180));
      drag.a = a;
      drag.leaf.style.transform = "translateZ(30px) rotateY(" + a + "deg)";
      drag.leaf.style.setProperty("--bend", String(Math.sin(-a * Math.PI / 180)));
    });
    function end() {
      if (!drag) return;
      var d = drag; drag = null;
      d.leaf.style.transition = ""; d.leaf.style.removeProperty("--bend");
      if (!d.moved) { go(d.fwd ? 1 : -1); return; }
      var done = d.fwd ? d.a < -60 : d.a > -120;
      if (done) go(d.fwd ? 1 : -1); else layout(true);
    }
    stage.addEventListener("pointerup", end);
    stage.addEventListener("pointercancel", end);
    root.querySelector(".bk-btn.prev").addEventListener("click", function () { go(-1); });
    root.querySelector(".bk-btn.next").addEventListener("click", function () { go(1); });
    root.tabIndex = -1;
    root.addEventListener("keydown", function (e) { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); });
    var mq = matchMedia("(max-width: 720px)");
    (mq.addEventListener ? mq.addEventListener.bind(mq, "change") : mq.addListener.bind(mq))(function () {
      /* görünüm değişince aynı sayfada kal */
      var nowSingle = mq.matches; if (nowSingle === single) return;
      cur = nowSingle ? Math.min(pages.length - 1, Math.max(0, cur * 2 - 1)) : Math.floor((cur + 1) / 2);
      build();
    });
    stage.style.setProperty("--ratio", String(b.ratio || 297 / 210));
    build();
  }

  window.Book = {
    html: html,
    mount: function (c, b) { var el = c.querySelector(".bk"); if (el) mount(el, b); }
  };
})();
