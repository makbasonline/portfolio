/* Sayfaları çevrilebilen kitapçık.
   Sayfa kıvrılması StPageFlip ile çiziliyor (js/vendor/page-flip.browser.js, MIT).
   Kapak ve arka kapak sert karton gibi döner, iç sayfalar kâğıt gibi kıvrılır;
   köşeden tutup sürükleyince sayfa imleci izler. Masaüstünde çift sayfa, telefonda tek sayfa.
   Kullanım (data/projects.js): book: { base: "/projects/x/", lang: true, pages: [1, 4, 5, ...], ratio: 297 / 210 }
   Görseller: <base>/<tr|en>/p<N>-700|1200|1600.webp (lang: false ise doğrudan <base>/p<N>-...). */
(function () {
  var S = window.Site, live = null;
  S.addText({
    tr: { "bk.prev": "Önceki sayfa", "bk.next": "Sonraki sayfa", "bk.hint": "Sayfayı köşesinden tutup çevirin ya da oklara tıklayın.", "bk.pages": "sayfa", "bk.shown": "Raporun tamamı {t} sayfa. Bu önizlemede {n} sayfa var; tamamı aşağıdaki PDF'te." },
    en: { "bk.prev": "Previous page", "bk.next": "Next page", "bk.hint": "Drag a page corner to turn it, or use the arrows.", "bk.pages": "pages", "bk.shown": "The full report runs to {t} pages. This preview shows {n} of them; the complete PDF is below." }
  });

  function src(b, n, w) { return b.base + (b.lang ? S.lang() + "/" : "") + "p" + n + "-" + w + ".webp"; }

  function html(b) {
    return '<div class="bk reveal"><div class="bk-stage"><div class="bk-book">' +
      '<span class="bk-bed"></span><span class="bk-edge l"></span><span class="bk-edge r"></span>' +
      '<div class="bk-flip"></div></div></div>' +
      '<div class="bk-ctrl"><button class="bk-btn prev" type="button" aria-label="' + S.esc(S.t("bk.prev")) + '">←</button>' +
      '<span class="bk-count"></span>' +
      '<button class="bk-btn next" type="button" aria-label="' + S.esc(S.t("bk.next")) + '">→</button></div>' +
      '<p class="bk-hint">' + S.esc(S.t("bk.hint")) + "</p>" +
      (b && b.total ? '<div class="bk-total"><span class="bk-total-n">' + b.total + '</span><span class="bk-total-l">' + S.esc(S.t("bk.pages")) + "</span>" +
        '<p class="bk-total-s">' + S.esc(S.t("bk.shown").replace("{t}", b.total).replace("{n}", b.pages.length)) + "</p></div>" : "") + "</div>";
  }

  function mount(root, b) {
    if (live) { try { live.destroy(); } catch (x) {} live = null; }
    var book = root.querySelector(".bk-book"), flipEl = root.querySelector(".bk-flip");
    var count = root.querySelector(".bk-count"), prev = root.querySelector(".bk-btn.prev"), next = root.querySelector(".bk-btn.next");
    var pages = b.pages, N = pages.length, ratio = b.ratio || 297 / 210;
    root.style.setProperty("--ratio", String(ratio));

    if (!window.St || !window.St.PageFlip) { root.style.display = "none"; return; }

    flipEl.innerHTML = pages.map(function (n, i) {
      var side = i === 0 ? "cover" : i % 2 ? "left" : "right";
      var hard = i === 0 || i === N - 1;
      return '<div class="bk-page ' + side + '"' + (hard ? ' data-density="hard"' : "") + ">" +
        '<img data-src="' + S.esc(src(b, n, 1200)) + '" data-srcset="' + S.esc(src(b, n, 700) + " 700w, " + src(b, n, 1200) + " 1200w, " + src(b, n, 1600) + " 1600w") +
        '" sizes="(max-width: 720px) 92vw, 560px" alt="" draggable="false" decoding="async"></div>';
    }).join("");

    var W = 600, H = Math.round(W / ratio);
    var pf = new St.PageFlip(flipEl, {
      width: W, height: H, size: "stretch",
      minWidth: 260, maxWidth: 1000, minHeight: Math.round(260 / ratio), maxHeight: Math.round(1000 / ratio),
      showCover: true, drawShadow: true, maxShadowOpacity: 0.5,
      flippingTime: S.reduced ? 1 : 1000, usePortrait: true,
      mobileScrollSupport: true, swipeDistance: 30, showPageCorners: true
    });
    live = pf;
    /* görseller yalnızca açık sayfanın çevresinde yüklenir (sayfa hafif kalsın) */
    var imgs = [].slice.call(flipEl.querySelectorAll("img"));
    function loadAround(i) {
      for (var k = Math.max(0, i - 2); k <= Math.min(N - 1, i + 5); k++) {
        var im = imgs[k]; if (!im || im.getAttribute("srcset")) continue;
        im.setAttribute("srcset", im.getAttribute("data-srcset")); im.setAttribute("src", im.getAttribute("data-src"));
      }
    }
    loadAround(0);
    pf.loadFromHTML(flipEl.querySelectorAll(".bk-page"));

    function update() {
      var i = pf.getCurrentPageIndex(); loadAround(i);
      var portrait = pf.getOrientation() === "portrait";
      root.classList.toggle("single", portrait);
      /* kapalıyken (kapak ya da arka kapak) kitap ortada dursun */
      var state = portrait ? "" : i === 0 ? "closed-front" : i >= N - 1 && N % 2 === 0 ? "closed-back" : "";
      book.classList.toggle("closed-front", state === "closed-front");
      book.classList.toggle("closed-back", state === "closed-back");
      /* sayfa kalınlığı: çevrilen sayfalar sola, kalanlar sağa yığılır */
      var left = portrait ? 0 : i, right = N - 1 - (portrait ? i : Math.min(N - 1, i + (i === 0 ? 0 : 1)));
      book.style.setProperty("--lw", Math.min(7, left * 0.45).toFixed(2) + "px");
      book.style.setProperty("--rw", Math.min(7, Math.max(0, right) * 0.45).toFixed(2) + "px");
      /* sayaç raporun gerçek sayfa numaralarını gösterir: 4–5 / 89 */
      var shown, total = b.total || pages[N - 1];
      if (portrait || i === 0 || (i === N - 1 && N % 2 === 0)) shown = String(pages[i]);
      else shown = pages[i] + "–" + pages[Math.min(N - 1, i + 1)];
      count.textContent = shown + " / " + total;
      prev.disabled = i === 0;
      next.disabled = portrait ? i >= N - 1 : i >= N - (N % 2 === 0 ? 1 : 2);
    }

    pf.on("flip", update);
    pf.on("changeOrientation", update);
    pf.on("changeState", function (e) {
      if (e.data === "flipping" || e.data === "user_fold") loadAround(pf.getCurrentPageIndex());
      if (e.data === "flipping") S.sound.page();
    });
    prev.addEventListener("click", function () { pf.flipPrev("top"); });
    next.addEventListener("click", function () { pf.flipNext("top"); });
    root.tabIndex = -1;
    root.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") pf.flipNext("top");
      if (e.key === "ArrowLeft") pf.flipPrev("top");
    });
    update();
  }

  window.Book = {
    html: html,
    mount: function (c, b) { var el = c.querySelector(".bk"); if (el) mount(el, b); }
  };
})();
