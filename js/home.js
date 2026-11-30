/* Ana sayfa: öne çıkan işler (ilk 4; proje yoksa kategori çizimleri) */
(function () {
  var S = Site, projects = window.PROJECTS || [];
  S.addText({
    tr: { "home.featured": "Seçili <em>işler</em>", "home.bycat": "Kategoriye göre", "work.live": "Canlı", "hero.hintMouse": "Çizmek için tıklayıp sürükleyin", "hero.hintTouch": "Çizmek için basılı tutup sürükleyin" },
    en: { "home.featured": "Selected <em>work</em>", "home.bycat": "By category", "work.live": "Live", "hero.hintMouse": "Click and drag to draw", "hero.hintTouch": "Press, hold and drag to draw" }
  });
  /* Ana sayfada İşler > Tümü ile aynı: kategori kutuları (içi boş olanlar görünmez) */
  function render() {
    var html = S.liveCats().map(S.catCard);
    var g = document.getElementById("featured");
    g.innerHTML = html.join("");
    S.observe(g.querySelectorAll(".reveal"));
  }
  S.onLang(function () { document.title = "Mehmet Akbaş · " + S.t("title"); render(); });
  S.init();
})();
