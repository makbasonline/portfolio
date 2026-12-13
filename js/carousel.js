/* Karuseller: her karusel, sayfaları aralıksız yan yana dizilmiş yatay bir şerit.
   Sayfalar birbirine bağlı tasarlandığı için arada boşluk yok; panorama bütün olarak okunur.
   Parmakla/trackpad'le kaydırılır, oklarla sayfa sayfa ilerler (tık sesiyle), sayfaya tıklayınca tam ekran büyür.
   Kullanım (data/projects.js): carousels: [{ title: "...", base: "/projects/karusel/01/", n: 10, w: 1080, h: 1350 }]
   Görseller: <base>01.webp ... (sayfa sırası dosya adındaki sırayla aynı) ve <base>01-full.webp (büyütme). */
(function () {
  var S = window.Site;
  S.addText({
    tr: { "cr.prev": "Önceki sayfa", "cr.next": "Sonraki sayfa", "cr.pages": "sayfa", "cr.hint": "Yana kaydırın ya da oklara tıklayın; büyütmek için sayfaya tıklayın.", "cr.hintM": "Yana kaydırın; büyütmek için sayfaya dokunun." },
    en: { "cr.prev": "Previous page", "cr.next": "Next page", "cr.pages": "pages", "cr.hint": "Swipe sideways or use the arrows; click a page to enlarge it.", "cr.hintM": "Swipe sideways; tap a page to enlarge it." }
  });
  function pad(i) { return (i < 9 ? "0" : "") + (i + 1); }

  function html(list) {
    return '<p class="gr-hint reveal">' + S.esc(S.t(window.matchMedia && matchMedia("(max-width: 700px)").matches ? "cr.hintM" : "cr.hint")) + "</p>" + list.map(function (c, k) {
      var pages = "";
      for (var i = 0; i < c.n; i++) {
        pages += '<button class="cr-page" type="button" data-i="' + i + '"><img ' + (k === 0 && i < 2 ? "src" : "data-src") + '="' + S.esc(c.base + pad(i) + ".webp") + '" alt="" ' +
          'decoding="async" draggable="false" width="' + (c.w || 1080) + '" height="' + (c.h || 1350) + '"></button>';
      }
      return '<section class="cr reveal" data-k="' + k + '" style="--r:' + ((c.w || 1080) / (c.h || 1350)).toFixed(4) + '">' +
        '<div class="cr-head"><h3>' + S.esc(S.pick(c.title)) + '</h3><span class="cr-count">' + c.n + " " + S.esc(S.t("cr.pages")) + "</span></div>" +
        '<div class="cr-wrap"><div class="cr-strip">' + pages + "</div>" +
        '<button class="cr-arrow prev" type="button" aria-label="' + S.esc(S.t("cr.prev")) + '">' + S.arrow("l") + '</button>' +
        '<button class="cr-arrow next" type="button" aria-label="' + S.esc(S.t("cr.next")) + '">' + S.arrow("r") + '</button></div></section>';
    }).join("");
  }

  function mount(container, list) {
    container.querySelectorAll(".cr").forEach(function (sec) {
      var c = list[+sec.getAttribute("data-k")];
      var strip = sec.querySelector(".cr-strip"), prev = sec.querySelector(".cr-arrow.prev"), next = sec.querySelector(".cr-arrow.next");
      function pageW() { var p = strip.querySelector(".cr-page"); return p ? p.getBoundingClientRect().width : 300; }
      function state() {
        var max = strip.scrollWidth - strip.clientWidth - 2;
        prev.disabled = strip.scrollLeft <= 2; next.disabled = strip.scrollLeft >= max;
        sec.classList.toggle("fits", max <= 0);
      }
      function go(d) { S.sound.tick(); strip.scrollBy({ left: d * pageW(), behavior: S.reduced ? "auto" : "smooth" }); }
      prev.addEventListener("click", function () { go(-1); });
      next.addEventListener("click", function () { go(1); });
      /* sayfalar sırası gelince yüklenir: karusel ekrana yaklaşınca ilk sayfalar,
         kaydırdıkça görünen sayfalar ve sonraki 2 sayfa */
      var imgs = strip.querySelectorAll("img"), near = false;
      function warm() {
        if (!near) return;
        var w = pageW() || 300, from = Math.floor(strip.scrollLeft / w), to = Math.ceil((strip.scrollLeft + strip.clientWidth) / w) + 2;
        for (var i = Math.max(0, from); i < Math.min(imgs.length, to); i++) {
          var src = imgs[i].getAttribute("data-src");
          if (src) { imgs[i].src = src; imgs[i].removeAttribute("data-src"); }
        }
      }
      if ("IntersectionObserver" in window) {
        var io = new IntersectionObserver(function (es) {
          if (es[0].isIntersecting) { near = true; warm(); io.disconnect(); }
        }, { rootMargin: "600px 0px" });
        io.observe(sec);
      } else { near = true; warm(); }
      strip.addEventListener("scroll", function () { requestAnimationFrame(function () { state(); warm(); }); }, { passive: true });
      strip.addEventListener("pointerenter", function () { near = true; warm(); });
      window.addEventListener("resize", state);
      /* farenin sürüklemesiyle kaydırma (dokunmatikte tarayıcı zaten kaydırır) */
      var drag = null;
      strip.addEventListener("pointerdown", function (e) {
        if (e.pointerType !== "mouse" || e.button !== 0) return;
        drag = { x: e.clientX, left: strip.scrollLeft, moved: false };
      });
      window.addEventListener("pointermove", function (e) {
        if (!drag) return;
        var dx = e.clientX - drag.x;
        if (Math.abs(dx) > 5) { drag.moved = true; strip.classList.add("dragging"); }
        if (drag.moved) strip.scrollLeft = drag.left - dx;
      });
      window.addEventListener("pointerup", function () {
        if (!drag) return;
        var moved = drag.moved; drag = null; strip.classList.remove("dragging");
        if (moved) { strip.dataset.justDragged = "1"; setTimeout(function () { delete strip.dataset.justDragged; }, 50); }
      });
      strip.addEventListener("click", function (e) {
        var b = e.target.closest(".cr-page"); if (!b || strip.dataset.justDragged) return;
        if (!window.Grid) return;
        S.sound.tick();
        var items = []; for (var i = 0; i < c.n; i++) items.push([c.fw || 2160, c.fh || 2700]);
        window.Grid.open({ base: c.base, items: items }, +b.getAttribute("data-i"));
      });
      state();
    });
  }

  window.Carousels = { html: html, mount: mount };
})();
