/* Sayfaları çevrilebilen kitapçık.
   Sayfa kıvrılması StPageFlip ile çiziliyor (js/vendor/page-flip.browser.js, MIT).
   Kapak ve arka kapak sert karton gibi döner, iç sayfalar kâğıt gibi kıvrılır;
   köşeden tutup sürükleyince sayfa imleci izler. Masaüstünde çift sayfa, telefonda tek sayfa.
   Kullanım (data/projects.js): book: { base: "/projects/x/", lang: true, pages: [1, 4, 5, ...], ratio: 297 / 210 }
   Görseller: <base>/<tr|en>/p<N>-700|1200|1600.webp (lang: false ise doğrudan <base>/p<N>-...). */
(function () {
  var S = window.Site, live = [];
  S.addText({
    tr: { "bk.prev": "Önceki sayfa", "bk.next": "Sonraki sayfa", "bk.hint": "Sayfayı köşesinden tutup çevirin ya da oklara tıklayın.", "bk.shown": "Raporun tamamı {t} sayfa · bu önizlemede {n} sayfa var, tamamı PDF'te.", "bk.shownDoc": "Belgenin tamamı {t} sayfa · bu önizlemede {n} sayfa var.", "bk.full": "Tamamını görüntüle" },
    en: { "bk.prev": "Previous page", "bk.next": "Next page", "bk.hint": "Drag a page corner to turn it, or use the arrows.", "bk.shown": "The full report runs to {t} pages · {n} are shown here, all of them in the PDF.", "bk.shownDoc": "The full document runs to {t} pages · {n} are shown here.", "bk.full": "View the full document" }
  });

  function widths(b) { return b.widths || [700, 1200, 1600]; }
  function src(b, n, w) { return b.base + (b.lang ? S.lang() + "/" : "") + "p" + n + "-" + w + ".webp"; }

  /* b.title: kitabın üstünde küçük başlık; b.hint === false: ipucu satırı gösterilmez */
  function html(b) {
    return (b && b.title ? '<h2 class="fmt-title bk-title reveal">' + S.esc(S.pick(b.title)) + "</h2>" : "") +
      '<div class="bk reveal"' + (b && b.maxWidth ? ' style="--bk-max:' + (+b.maxWidth) + 'px"' : "") + '><div class="bk-stage"><div class="bk-book">' +
      '<span class="bk-bed"></span><span class="bk-edge l"></span><span class="bk-edge r"></span>' +
      '<div class="bk-flip"></div></div></div>' +
      '<div class="bk-ctrl"><button class="bk-btn prev" type="button" aria-label="' + S.esc(S.t("bk.prev")) + '">' + S.arrow("l") + '</button>' +
      '<span class="bk-count"></span>' +
      '<button class="bk-btn next" type="button" aria-label="' + S.esc(S.t("bk.next")) + '">' + S.arrow("r") + '</button></div>' +
      (b && b.hint === false ? "" : '<p class="bk-hint">' + S.esc(S.t("bk.hint")) + "</p>") +
      (b && b.total ? '<p class="bk-total">' + S.esc(S.t(b.full ? "bk.shownDoc" : "bk.shown").replace("{t}", b.total).replace("{n}", b.pages.length)) + "</p>" : "") +
      /* b.full: belgenin tamamı (PDF) yeni sekmede açılır */
      (b && b.full ? '<p class="p-dl bk-full"><a class="pm-open" href="' + S.esc(S.url(b.full)) + '" target="_blank" rel="noopener">' + S.esc(S.t("bk.full")) + S.arrow("r", "hd-cur") + "</a></p>" : "") + "</div>";
  }

  function mount(root, b) {
    var book = root.querySelector(".bk-book"), flipEl = root.querySelector(".bk-flip");
    var count = root.querySelector(".bk-count"), prev = root.querySelector(".bk-btn.prev"), next = root.querySelector(".bk-btn.next");
    /* tek sayıda sayfada arka kapak tek başına kapansın diye sondan önce boş bir iç sayfa eklenir */
    var pages = b.pages.slice();
    /* b.pad === "end": boş sayfa en sona (düz arka kapak olur), b.padColor ile rengi verilebilir */
    if (pages.length % 2) { if (b.pad === "end") pages.push(null); else pages.splice(pages.length - 1, 0, null); }
    var N = pages.length, real = b.pages.length, ratio = b.ratio || 297 / 210;
    root.style.setProperty("--ratio", String(ratio));

    if (!window.St || !window.St.PageFlip) { root.style.display = "none"; return; }

    flipEl.innerHTML = pages.map(function (n, i) {
      var side = i === 0 ? "cover" : i % 2 ? "left" : "right";
      var hard = i === 0 || i === N - 1;
      if (n == null) return '<div class="bk-page blank ' + side + '"' + (hard ? ' data-density="hard"' : "") + ">" + (b.padColor && i === N - 1 ? '<span class="bk-fill" style="background:' + S.esc(b.padColor) + '"></span>' : "") + "</div>";
      return '<div class="bk-page ' + side + '"' + (hard ? ' data-density="hard"' : "") + ">" +
        '<img data-src="' + S.esc(src(b, n, 1200)) + '" data-srcset="' + S.esc(widths(b).map(function (w) { return src(b, n, w) + " " + w + "w"; }).join(", ")) +
        '" sizes="(max-width: 720px) 92vw, 560px" alt="" draggable="false" decoding="async"></div>';
    }).join("");

    var W = 600, H = Math.round(W / ratio);
    var pf = new St.PageFlip(flipEl, {
      width: W, height: H, size: "stretch",
      minWidth: 260, maxWidth: 1000, minHeight: Math.round(260 / ratio), maxHeight: Math.round(1000 / ratio),
      showCover: true, drawShadow: true, maxShadowOpacity: 0.75,
      flippingTime: S.reduced ? 1 : 1000, usePortrait: true,
      mobileScrollSupport: true, swipeDistance: 30, showPageCorners: true
    });
    live.push(pf);
    /* görseller yalnızca açık sayfanın çevresinde yüklenir (sayfa hafif kalsın) */
    var imgs = [].slice.call(flipEl.querySelectorAll(".bk-page")).map(function (el) { return el.querySelector("img"); });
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
      /* b.total varsa sayaç raporun gerçek sayfa numaralarını gösterir (4–5 / 89), yoksa sırayla (2–3 / 6) */
      var num = function (k) {
        if (b.total) return pages[k] != null ? pages[k] : pages[k - 1];
        for (var c = 0, j = 0; j <= k; j++) if (pages[j] != null) c++;
        return c;
      };
      var shown, total = b.total || real;
      if (portrait || i === 0 || (i === N - 1 && N % 2 === 0)) shown = String(num(i));
      else { var a1 = num(i), a2 = num(Math.min(N - 1, i + 1)); shown = a1 === a2 ? String(a1) : a1 + "–" + a2; }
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
    /* b: tek kitap ya da kitap listesi (sayfadaki .bk sırasıyla eşleşir) */
    mount: function (c, b) {
      live.forEach(function (pf) { try { pf.destroy(); } catch (x) {} }); live = [];
      var list = [].concat(b), els = c.querySelectorAll(".bk");
      list.forEach(function (bk, i) { if (els[i]) mount(els[i], bk); });
    }
  };
})();
