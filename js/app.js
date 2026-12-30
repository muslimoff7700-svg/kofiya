/* Йўллар, бош саҳифа, созлама, умумий босишлар */
(function () {
"use strict";
const A = AK, S = A.S, { $, $$, el, H, T, z, ar, esc } = A, sah = $("#sahifa");

/* ---------- йўл: ST — очиқ саҳифалар ва варақлар ---------- */
const ST = []; const oxirgi = () => ST[ST.length - 1], sahifa = () => [...ST].reverse().find(x => x.n);
function chiz(p) {
  A.jim(); const f = () => { sah.className = "p-" + p.n; A["sahifa_" + p.n](sah, p); scrollTo(0, p.y || 0); };
  const k = [p.k].filter(Boolean); if (k.length && !A.DARS[p.k]) { sah.innerHTML = `<p class="bosh2">…</p>`; A.yukla(p.k).then(() => sahifa() === p && f(), () => { sah.innerHTML = `<header class="bosh"><button class="orq" aria-label="${z("orqa")}">‹</button></header><p class="bosh2">${T(["Дарс юкланмади. Интернетни текшириб, қайта очинг.", "Урок не загрузился. Проверьте интернет и откройте снова.", "Сабак жүктөлгөн жок. Интернетти текшерип, кайра ачыңыз."])}</p>`; }); } else f();
  A.tgOrqa();
  const bl = /^(bosh|dars)$/.test(p.n) ? "" : p.n; /* саноқ (Метрика): китоб/дарс/бўлим */
  if (window.sanoq) sanoq(location.pathname.replace(/[^/]*$/, "") + [p.k, bl].filter(Boolean).join("/"), [(A.kitob((p.k || "").split("/")[0]) || A.kitob(p.kt) || A.KITOB[0]).qi[0], p.k && p.k.split("/")[1] + "-дарс", bl].filter(Boolean).join(" · "));
}
const eslab = () => { const p = sahifa(); if (p) p.y = scrollY; };
A.bor = (n, a) => { while (ST.length && oxirgi().p) { oxirgi().p.remove(); ST.pop(); } document.body.classList.remove("qulf"); eslab(); const p = Object.assign({ n }, a); ST.push(p); history.pushState({ c: ST.length }, ""); chiz(p); return p; };
A.kir_varaq = p => { ST.push({ p }); history.pushState({ c: ST.length }, ""); A.tgOrqa(); };
function tush(c) { /* c та саҳифа/варақ қолгунча ёпади */
  if (c >= ST.length) return;
  let sahifami = false; while (ST.length > c) { const x = ST.pop(); if (x.p) x.p.remove(); else sahifami = true; }
  if (!ST.some(x => x.p)) document.body.classList.remove("qulf"); if (sahifami) chiz(sahifa()); A.tgOrqa();
}
addEventListener("popstate", e => tush((e.state && e.state.c) || 1));
/* Ҳамма «орқага» ва «ёпиш» шу ердан ўтади. Бош саҳифадан — A.UY га. Тарих жавоб бермаса, ўзи қайтаради */
A.orqaga = () => {
  if (ST.length < 2) { if (A.UY) location.replace(A.UY + (/tgWebApp/.test(location.hash) ? location.hash : "")); return; }
  const o = oxirgi(); history.back(); setTimeout(() => { if (oxirgi() === o) tush(ST.length - 1); }, 400);
};
A.tgOrqa = () => { if (A.tg) ST.length > 1 || A.UY ? A.tg.BackButton.show() : A.tg.BackButton.hide(); };
A.qayta = () => { const p = sahifa();
  if (tlv && tlv.isConnected && !tilKerak()) { tlv = null; A["sahifa_" + p.n](sah, p); return A.orqaga(); } /* тил булутда аллақачон танланган */
  if (!p || !ST.length || oxirgi().p || p.n === "mashq" || p.n === "sinovda") return; p.y = scrollY; chiz(p); };
/* "китоб/дарс|элемент" жойини очади */
A.joyga = j => { const [k, id] = j.split("|"); const p = A.bor("dars", { k, v: "matn" }); A.yukla(k).then(() => requestAnimationFrame(() => {
  const e = $("#" + id); if (!e || sahifa() !== p) return; for (let d = e.closest("details"); d; d = d.parentElement.closest("details")) d.open = true;
  const y = e.closest(".tjy"); if (y) y.classList.add("och2"); /* таржима ўчиқ бўлса ҳам қидирилган шарҳ кўринади */
  e.scrollIntoView({ block: "center" }); e.classList.add("yon"); setTimeout(() => e.classList.remove("yon"), 2200);
})); };

/* ---------- умумий босишлар ---------- */
document.addEventListener("click", e => {
  const t = e.target.closest("[data-manba],[data-farq],[data-lug],[data-dars],[data-joy],.orq,.szl,.s,.lq"); if (!t) return;
  if (t.dataset.manba) return A.manbaOch(t.dataset.manba);
  if (t.dataset.farq) { const p = sahifa(); return A.varaq(`<h2>${z("farq")}</h2>` + A.farqHtml(A.DARS[p.k].farq[+t.dataset.farq])); }
  if (t.dataset.lug) return A.kartochka(null, null, t.dataset.lug);
  if (t.dataset.dars) { S.ox = t.dataset.dars; S.ok = Object.assign({}, S.ok, { [S.ox.split("/")[0]]: S.ox }); A.saqla(); return A.bor("dars", { k: t.dataset.dars }); }
  if (t.dataset.joy) return A.joyga(t.dataset.joy);
  if (t.classList.contains("orq")) return A.orqaga();
  if (t.classList.contains("szl")) return sozlama();
  const g = A.DARS[t.dataset.d].G[t.dataset.g], w = g.W[t.dataset.s];
  if (t.classList.contains("s") && !S.h && !t.classList.contains("och")) { t.classList.add("och"); A.sozYoz(t, w, 0); A.olcha(t); return; }
  A.kartochka(g, w, null, S.e && t.classList.contains("s") ? "nahv" : "mano");
});
document.addEventListener("keydown", e => { if (e.key === "Escape" && ST.length && oxirgi().p) A.orqaga(); if ((e.key === "Enter" || e.key === " ") && e.target.matches && e.target.matches(".s")) { e.preventDefault(); e.target.click(); } });

/* ---------- созлама ---------- */
const TILLAR = A.TILLAR;
function sozlama() {
  const qt = (k, n, v) => `<h3>${z(n)}</h3><div class="tn" data-k="${k}">${v.map(([x, y]) => `<button data-x="${x}" aria-pressed="${String(S[k]) === String(x)}">${y}</button>`).join("")}</div>`;
  const p = A.varaq(`<h2>${z("sozlama")}</h2>${qt("til", "til", TILLAR)}${qt("mavzu", "mavzu", [["auto", z("auto")], ["kun", z("kun")], ["tun", z("tun")]])}
    ${qt("olcham", "olcham", [[26, "26"], [30, "30"], [34, "34"], [40, "40"]])}<p class="ar nam" dir="rtl" lang="ar">بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيمِ</p>${qt("tezlik", "tezlik", [[0.6, "0,6"], [0.8, "0,8"], [1, "1"]])}
    <button class="ik yq2">${T(["Йўл кўрсатгични очиш", "Открыть путеводитель", "Колдонуу жолун көрүү"])}</button>`, "soz");
  $$(".tn button", p).forEach(b => b.onclick = () => { const k = b.parentElement.dataset.k, x = b.dataset.x; S[k] = isNaN(x) ? x : +x; if (k === "til") S.tl = 1; A.saqla(); $$("button", b.parentElement).forEach(y => y.setAttribute("aria-pressed", y === b)); A.tilYukla().then(() => { A.korinish(); const s = sahifa(); s.y = scrollY; if (s.n !== "mashq" && s.n !== "sinovda") { A["sahifa_" + s.n](sah, s); scrollTo(0, s.y); } }); });
  $(".yq2", p).onclick = () => { A.orqaga(); setTimeout(() => yol(), 80); };
}
/* ---------- биринчи очилиш ---------- */
/* Тил бир марта сўралади (S.tl), кейин созламада ўзгаради. Созламада бошқа тилни танлаб бўлган ўқувчидан сўралмайди */
let tlv = null; const tilKerak = () => !S.tl && S.til === "uz";
function tilSor() {
  const p = tlv = A.varaq(`<h2><span lang="uz-Cyrl">Тилни танланг</span><span lang="uz-Latn">Tilni tanlang</span><span lang="ru">Выберите язык</span><span lang="ky">Тилди тандаңыз</span></h2>${TILLAR.map(([k, n]) => `<button class="ik" data-x="${k}">${n}</button>`).join("")}`, "tlq");
  $$("[data-x]", p).forEach(b => b.onclick = () => {
    S.til = A.tilT = b.dataset.x; S.tl = 1; A.saqla(); tlv = null; A.tilYukla().then(() => { A.korinish(); const s = sahifa(); A["sahifa_" + s.n](sah, s);
    if (!S.yo) return yol(p); A.orqaga(); A.xabar(["Тилни созламада ўзгартириш мумкин.", "Язык можно изменить в настройках.", "Тилди жөндөөлөрдөн өзгөртүүгө болот."]); });
  });
}
function yol(v) { /* v — очиқ варақ: тил танловидан кейин шунинг ичида чиқади */
  const q = [[["Сўзни босинг", "Нажмите на слово", "Сөздү басыңыз"], ["Маъноси, эъроби ва сарфи пастдан чиқади. Стрелка сўз нимага боғланганини кўрсатади.", "Снизу откроются значение, иъраб и сарф. Стрелка показывает, с чем связано слово.", "Мааниси, иърабы жана сарфы төмөндөн чыгат. Жебе сөз эмнеге байланганын көрсөтөт."]],
    [["Матн устидаги тўртта тугма", "Четыре кнопки над текстом", "Текст үстүндөгү төрт баскыч"], ["Тинглаш, ҳаракатни яшириш, эъробни ранг билан кўрсатиш, таржима ва шарҳни ёпиш.", "Слушать, скрыть огласовки, показать иъраб цветом, убрать перевод и пояснения.", "Угуу, харакатты жашыруу, иърабды түс менен көрсөтүү, котормо жана түшүндүрмөнү жабуу."]],
    [["Манба тугмаси", "Кнопка источника", "Булак баскычы"], ["Изоҳ охиридаги «Жомий, 25» каби ёзув китобдан иқтибосни ва саҳифасини очади.", "Надпись вроде «Джами, 25» в конце пояснения открывает цитату и страницу книги.", "Түшүндүрмөнүн аягындагы «Жами, 25» сыяктуу жазуу китептен үзүндүнү жана барагын ачат."]],
    [["Кейин машқ ва такрор", "Затем упражнения и повторение", "Андан кийин көнүгүү жана кайталоо"], ["Машқлар ҳар дарснинг ичида. Луғатдан қўшган сўзларингиз бош саҳифада қайта сўралади.", "Упражнения — внутри урока. Слова, добавленные из словаря, повторяются на главной.", "Көнүгүүлөр ар бир сабактын ичинде. Сөздүктөн кошкон сөздөрүңүз башкы бетте кайра суралат."]],
    [["Созлама тугмаси", "Кнопка настроек", "Жөндөөлөр баскычы"], ["Тил, мавзу, ҳарф ўлчами ва ўқиш тезлиги бош саҳифанинг юқорисида ўзгартирилади.", "Язык, тема, размер шрифта и скорость чтения меняются вверху главной страницы.", "Тил, тема, тамга өлчөмү жана окуу ылдамдыгы башкы беттин жогорусунда өзгөртүлөт."]]];
  const h = `<h2>${T(["Иловадан фойдаланиш", "Как пользоваться", "Тиркемени колдонуу"])}</h2><ol class="yk">${q.map(x => `<li><b>${H(x[0])}</b><br>${H(x[1])}</li>`).join("")}</ol><button class="tm">${z("boshla")}</button>`, p = v || A.varaq(h);
  if (v) { const q = $(".vq", v); $(".vi", v).innerHTML = h; q.classList.remove("tlq"); $(".yq", v).setAttribute("aria-label", z("yop")); q.scrollTop = 0; q.focus({ preventScroll: true }); }
  $(".tm", p).onclick = () => A.orqaga(); S.yo = 1; A.saqla();
}

/* ---------- бош саҳифа ---------- */
A.sahifa_bosh = (joy, q) => {
  const k = q.kt || (S.ox && S.ox.split("/")[0]) || A.KITOB[0].k, b = A.kitob(k) || A.KITOB[0], nv = A.navbat().length;
  /* «Давом эттириш» — шу китобнинг охирги очилган дарси, очилмаган бўлса биринчи тайёри */
  const ox1 = (S.ok && S.ok[b.k]) || (S.ox && S.ox.startsWith(b.k + "/") && S.ox), bor = ox1 && (A.band(ox1) || {}).t, ox = bor ? ox1 : A.tayyor().find(x => x.startsWith(b.k + "/")), od = ox && A.band(ox);
  joy.innerHTML = `<header class="bosh bb">${A.UY ? `<button class="orq" aria-label="${z("orqa")}">‹</button>` : ""}<div><p class="nar" dir="rtl" lang="ar">${esc(A.NOM.ar)}</p><h1>${H(A.NOM.n)}</h1></div><button class="szl" aria-label="${z("sozlama")}">${A.B.soz}</button></header>
    <button class="qt">${z("qidir")}: ${T(["сўз, қоида, машқ", "слово, правило, упражнение", "сөз, эреже, көнүгүү"])}</button>
    ${od ? `<button class="dv" data-dars="${ox}"><span class="xr">${z(bor ? "davom" : "boshla")}</span>${ar(od.ar)}<span>${H(A.kitob(ox.split("/")[0]).qi)}, ${A.darsN(od.d)}: ${H(od.n)}</span></button>` : ""}
    <ul class="mv uch"><li><button data-n="takror"><span>${z("takror")}</span><span class="nat${nv ? " bor" : ""}">${nv || ""}</span></button></li><li><button data-n="sinov"><span>${z("sinov")}</span></button></li><li><button data-n="xato"><span>${z("xatolar")}</span></button></li></ul>
    <section class="kt"><h2><bdi class="a" dir="rtl" lang="ar">${esc(b.ar)}</bdi>${H(b.n)}</h2><p class="xr">${H(b.mu)}</p>
      ${A.ROYXAT[b.k].map(x => x.bob ? `<h3>${H(x.bob)}</h3>` : `<button class="ds" ${x.t ? `data-dars="${b.k}/${x.d}"` : "disabled"}><span class="rq">${x.d}</span><span>${H(x.n)}</span>${ar(x.ar)}</button>`).join("")}</section>
    <nav class="ktp" aria-label="${T(["Китоблар", "Книги", "Китептер"])}">${A.KITOB.map(x => `<button data-kt="${x.k}" aria-pressed="${x === b}">${ar(x.ar)}<span>${H(x.qi)}</span></button>`).join("")}</nav>`;
  $(".qt", joy).onclick = () => A.bor("qidiruv", {}); $$("[data-n]", joy).forEach(x => x.onclick = () => { const kt = x.dataset.n === "takror" ? undefined : b.k; A.hammasi(kt).then(() => A.bor(x.dataset.n, { kt })); });
  $$("[data-kt]", joy).forEach(x => x.onclick = () => { q.kt = x.dataset.kt; A.sahifa_bosh(joy, q); scrollTo(0, 0); });
};

A.korinish(); history.scrollRestoration = "manual"; history.replaceState({ c: 1 }, "");
Promise.all([A.royxatlar(), A.tilYukla()]).then(() => { ST.push({ n: "bosh", kt: (A.kitob(new URLSearchParams(location.search).get("kitob")) || {}).k }); chiz(ST[0]); if (tilKerak()) tilSor(); else if (!S.yo) yol(); A.nusxa(true); });
})();
