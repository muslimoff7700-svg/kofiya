/* Саноқ: sanoq("/манзил", "номи") — очилган бўлимни Яндекс Метрикага билдиради (sanoq.html, яширин iframe).
   Манзилга location.hash ни қўшма: унда ўқувчининг Telegram маълумоти бор. Фақат сайтнинг ўзида ишлайди, синовда саналмайди */
window.sanoq = (function () {
  "use strict";
  var H = "https://muslimoff7700-svg.github.io", f = null, tayyor = false, navbat = [], oxirgi = "";
  if (location.origin !== H) return function () {};
  function yubor(x) { f.contentWindow.postMessage(x, H); }
  function och() {
    f = document.createElement("iframe"); f.title = "Саноқ"; f.tabIndex = -1; f.setAttribute("aria-hidden", "true"); f.src = "/kofiya/sanoq.html";
    /* hidden ёки display:none қилма: ойна ўлчами 0×0 бўлиб, Метрика ташрифни робот деб ўйлаши мумкин */
    f.style.cssText = "position:fixed;left:0;top:0;width:100%;height:100%;border:0;visibility:hidden;pointer-events:none;z-index:-1";
    f.onload = function () { tayyor = true; navbat.splice(0).forEach(yubor); };
    document.body.appendChild(f);
  }
  return function (y, nom) {
    if (y === oxirgi) return; oxirgi = y;
    var x = { sanoq: y, nom: nom };
    if (tayyor) return yubor(x);
    if (!navbat.length) setTimeout(och, 1500); /* аввал саҳифанинг ўзи очилсин */
    navbat.push(x);
  };
})();
