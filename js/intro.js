/* Giriş animasyonu (deneme): "Akbaş" kalemle yazılıyormuş gibi çizilir,
   altına ince kirli bir çizgi çekilir, sonra sayfa açılır. ~2 sn.
   Kaldırmak için: bu dosyayı ve index.html'deki "intro-pending" satırını silin. */
(function () {
  var root = document.documentElement;
  if (!root.classList.contains("intro-pending")) return;
  try { sessionStorage.setItem("introSeen", "1"); } catch (e) {}

  var ov = document.createElement("div");
  ov.className = "intro";
  ov.setAttribute("aria-hidden", "true");
  ov.innerHTML =
    '<svg viewBox="0 0 600 260" class="intro-svg">' +
      '<text x="300" y="165" text-anchor="middle" class="intro-word">Akbaş</text>' +
      '<path class="intro-line" pathLength="1" filter="url(#rough)" d="M150 205 Q230 196 300 201 T452 197"/>' +
    "</svg>";
  document.body.appendChild(ov);

  var done = false;
  function finish() {
    if (done) return; done = true;
    ov.classList.add("out");
    root.classList.remove("intro-pending");
    setTimeout(function () { if (ov.parentNode) ov.parentNode.removeChild(ov); }, 700);
  }
  function start() {
    root.classList.remove("intro-pending");
    ov.classList.add("go");
    setTimeout(finish, 2300);
  }
  ov.addEventListener("click", finish);
  document.addEventListener("keydown", finish, { once: true });

  var timer = setTimeout(start, 900); /* yazı tipi geç gelirse beklemeden başla */
  if (document.fonts && document.fonts.load) {
    document.fonts.load('italic 300 160px "Newsreader"').then(function () { clearTimeout(timer); start(); }, function () {});
  }
})();
