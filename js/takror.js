/* Оралиқли такрор: 0, 1, 3, 7, 16, 35, 80 кун */
(function () {
"use strict";
const A = AK, S = A.S, { $, $$, H, T, z, ar } = A, KUN = [0, 1, 3, 7, 16, 35, 80];
A.navbat = () => { const b = A.kun(); return Object.keys(S.s).filter(k => A.LG[k] && !S.s[k].o && S.s[k].k <= b); };
A.sahifa_takror = joy => {
  const hammasi = Object.keys(S.s).filter(k => A.LG[k] && !S.s[k].o), nv = A.aral(A.navbat()); let i = 0;
  const bosh = `<header class="bosh"><button class="orq" aria-label="${z("orqa")}">‹</button><div><p class="ust">${T(["Жами", "Всего", "Баары"])}: ${hammasi.length}</p><h1>${z("takror")}</h1></div></header>`;
  const kor = () => {
    if (!hammasi.length) { joy.innerHTML = bosh + `<p class="bosh2">${T(["Ҳали сўз қўшилмаган. Дарснинг «Луғат» варағида «такрорга қўшиш»ни босинг.", "Слов пока нет. Откройте вкладку «Словарь» в уроке и нажмите «Добавить в повторение».", "Азырынча сөз кошулган эмес. Сабактын «Сөздүк» барагында «кайталоого кошуу» дегенди басыңыз."])}</p>`; return; }
    if (i >= nv.length) { const k = Math.min(...hammasi.map(x => S.s[x].k)) - A.kun(); joy.innerHTML = bosh + `<p class="bosh2">${T(k > 0 ? [`Бугунга такрор тугади. Кейингиси ${k} кундан кейин.`, `На сегодня всё. Следующее повторение через ${k} дн.`, `Бүгүнкү кайталоо бүттү. Кийинкиси ${k} күндөн кийин.`] : ["Бугунга такрор тугади.", "На сегодня всё.", "Бүгүнкү кайталоо бүттү."])}</p>`; return; }
    const k = nv[i], l = A.LG[k];
    joy.innerHTML = bosh + `<p class="sn">${i + 1} / ${nv.length}</p><div class="tk"><p class="tka" dir="rtl" lang="ar">${l.a}</p><div class="tkj" hidden><p class="mn">${H(l.m)}</p>${l.k ? `<p>${z("koplik")}: ${ar(l.k)}</p>` : ""}<button class="hv" data-lug="${k}">${T(["Карточкани очиш", "Открыть карточку", "Карточканы ачуу"])}</button></div></div>
      <div class="tkt"><button class="tm och">${T(["Маъносини кўрсатиш", "Показать значение", "Маанисин көрсөтүү"])}</button></div>`;
    $(".och", joy).onclick = () => {
      $(".tkj", joy).hidden = false;
      $(".tkt", joy).innerHTML = `<button class="ik" data-b="0">${T(["Билмадим", "Не знал", "Билбедим"])}</button><button class="tm" data-b="1">${T(["Билдим", "Знал", "Билдим"])}</button>`;
      $$(".tkt button", joy).forEach(b => b.onclick = () => {
        const s = S.s[k], q = +b.dataset.b ? Math.min((s.q || 0) + 1, KUN.length - 1) : 0;
        S.s[k] = { q, k: A.kun() + (+b.dataset.b ? KUN[q] : 1), t: Date.now() }; A.saqla(); i++; kor();
      });
    };
  };
  kor();
};
})();
