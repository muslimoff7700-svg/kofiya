/* Очиқ китоб бўйича қидирув (kt; берилмаса — ҳамма китоб). Индекс саҳифа очилганда тузилади */
(function () {
"use strict";
const A = AK, { $, $$, H, T, z, ar, esc } = A;
const TR = { soz: ["Сўзлар", "Слова", "Сөздөр"], dars: ["Дарслар", "Уроки", "Сабактар"], matn: ["Матн", "Текст", "Текст"], izoh: ["Изоҳ ва қоидалар", "Пояснения и правила", "Түшүндүрмө жана эрежелер"], mashq: ["Машқлар", "Упражнения", "Көнүгүүлөр"] };
let IX = null, son = 0;
const toza = s => s.replace(/\[[a-z]+_[a-z0-9_]+\]|\*\*/gi, "");
function tuz(kt) {
  const DR = Object.values(A.DARS).filter(d => !kt || d.k.startsWith(kt + "/")), bor = kt && new Set(DR.flatMap(d => Object.values(d.G).flatMap(g => g.w.map(w => w.l))));
  IX = []; const q = (t, joy, arb, x, kor) => IX.push({ t, joy, a: A.tekis(arb || ""), m: x ? A.kir(toza(x[0] + " " + x[1] + (A.S.til === "ky" ? " " + A.ky(x) : ""))) : "", l: x ? A.kir(A.lat(toza(x[0])).toLowerCase()) : "", kor });
  A.KITOB.filter(b => !kt || b.k === kt).forEach(b => A.darslar(b.k).forEach(d => q("dars", d.t ? { dars: b.k + "/" + d.d } : null, d.ar, d.n, () => `${ar(d.ar)} ${d.d}. ${H(d.n)}${d.t ? "" : ` <i class="xr">(${z("tayyorlan")})</i>`}`)));
  for (const k in A.LG) { const l = A.LG[k]; if ((!bor || bor.has(k)) && A.tarj(l.m)) q("soz", { lug: k }, [l.a, l.k].filter(Boolean).join(" "), l.m, () => `${ar(l.a)} ${H(l.m)}`); }
  DR.forEach(d => {
    const iz = (joy, x) => q("izoh", { joy: d.k + "|" + joy }, (toza(x[0]).match(/[\u0600-\u06FF ]+/g) || []).join(" "), x, () => H(x, 1));
    d.masala.forEach(m => {
      const M = "m-" + m.i; iz(M, m.n);
      m.gap.concat(m.misol).forEach(g => { q("matn", { joy: d.k + "|g-" + g.id }, g.w.filter(w => !w.mz).map(w => w.s).join(" "), g.t, () => `${ar(g.w.filter(w => !w.mz).map(w => w.s + w.p).join(" "))}<br>${H(g.t)}`); if (g.iz) iz("g-" + g.id, g.iz); });
      (m.kz || []).forEach((k, i) => { const joy = M + " .kz" + i, yig = (o, f) => { if (!o || typeof o !== "object") return; if (Array.isArray(o) && typeof o[0] === "string") return f(o); Object.values(o).forEach(v => yig(v, f)); }, hm = o => { const a = []; yig(o, x => a.push(x)); return [a.map(x => x[0]).join(" · "), a.map(x => x[1]).join(" · "), a.map(A.ky).join(" · ")]; };
        iz(joy, k.s); if (k.t === "oson" || k.t === "qadam") k.q.forEach((q, n) => iz(`${joy} li:nth-child(${n + 1})`, hm(q))); else iz(joy, hm(k.q || k.d)); });
      m.sharh.forEach(x => iz(M + " .shr", x)); (m.chuqur || []).forEach((x, i) => iz(M + " .prd:last-of-type p:nth-child(" + (i + 1) + ")", x));
      (m.qayd || []).forEach((x, i) => iz(M + " .qd dd:nth-of-type(" + (i + 1) + ")", [x.a + " — " + x.t[0], x.a + " — " + x.t[1], x.a + " — " + A.ky(x.t)]));
      (m.ixtilof || []).forEach(x => iz(M + " .ix", [x.s[0] + " " + x.q.map(y => y[0][0] + ": " + y[1][0]).join(". "), x.s[1] + " " + x.q.map(y => y[0][1] + ": " + y[1][1]).join(". "), A.ky(x.s) + " " + x.q.map(y => A.ky(y[0]) + ": " + A.ky(y[1])).join(". ")]));
    });
    d.mashq.forEach(x => { (x.t === "ajrat" ? x.r : []).forEach(r => q("mashq", { mashq: x.id }, (r[0][0].match(/[\u0600-\u06FF ]+/g) || []).join(" "), [0, 1, 2].map(i => (i === 2 ? A.ky(r[0]) + " " + A.ky(r[2]) : r[0][i] + " " + r[2][i])), () => H(r[0]))); if (Array.isArray(x.s)) q("mashq", { mashq: x.id }, (x.s[0].match(/[\u0600-\u06FF ]+/g) || []).join(" ") + " " + [].concat(x.a || []).join(" "), x.s, () => H(x.s) + (x.a ? " " + ar(A.yalang(x.a[0])) : "")); });
  });
}
function top(s) {
  const a = A.tekis(s), k = A.kir(s).trim(), lot = /[a-z]/i.test(s); if (a.length < 2 && k.length < 2) return [];
  const f = x => a ? x.a.includes(a) || x.a.replace(/(^| )ال/g, "$1").includes(a.replace(/^ال/, "")) : lot ? x.l.includes(k) : x.m.includes(k);
  const bal = x => { const h = a ? x.a : lot ? x.l : x.m, n = a || k; return h === n ? 0 : (" " + h).includes(" " + n) ? 1 : 2; };
  return IX.filter(f).map(x => [bal(x), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);
}
A.top = (s, kt) => { tuz(kt); return top(s); };
A.sahifa_qidiruv = (joy, q) => {
  joy.innerHTML = `<header class="bosh"><button class="orq" aria-label="${z("orqa")}">‹</button><label class="qm"><input type="search" enterkeyhint="search" autocomplete="off" placeholder="${esc(T(["Арабча ёки маъноси", "По-арабски или значение", "Арабча же мааниси"]))}" aria-label="${z("qidir")}"></label></header><div class="qn"></div>`;
  const i = $("input", joy), n = $(".qn", joy), kor = () => {
    q.s = i.value; if (!i.value.trim()) { n.innerHTML = `<p class="bosh2">${T(["Сўз, қоида, изоҳ ва машқлардан қидиради. Арабчасини ҳаракатсиз ёзса ҳам бўлади.", "Ищет слова, правила, пояснения и упражнения. По-арабски можно без огласовок.", "Сөз, эреже, түшүндүрмө жана көнүгүүлөрдөн издейт. Арабчасын харакатсыз жазса да болот."])}</p>`; return; }
    const r = top(i.value); son = r.length; if (!r.length) { n.innerHTML = i.value.trim().length < 2 ? "" : `<p class="bosh2">${T(["Топилмади. Бошқача ёзиб кўринг ёки сўзнинг ўзагини ёзинг.", "Не найдено. Попробуйте другое написание или часть слова.", "Табылган жок. Башкача жазып көрүңүз же сөздүн уңгусун жазыңыз."])}</p>`; return; }
    n.innerHTML = Object.keys(TR).map(t => { const a = r.filter(x => x.t === t); return a.length ? `<h2 class="kh">${T(TR[t])} <small>${a.length}</small></h2><ul class="qr">${a.slice(0, 30).map(x => `<li>${x.joy ? `<button data-q='${esc(JSON.stringify(x.joy))}'>${x.kor()}</button>` : `<div>${x.kor()}</div>`}</li>`).join("")}</ul>` : ""; }).join("");
    $$("[data-q]", n).forEach(b => b.onclick = () => { const o = JSON.parse(b.dataset.q); if (o.dars) A.bor("dars", { k: o.dars }); else if (o.lug) A.kartochka(null, null, o.lug); else if (o.mashq) A.bor("mashq", { k: o.mashq.split("#")[0], x: o.mashq }); else A.joyga(o.joy); });
  };
  A.hammasi(q.kt).then(() => { tuz(q.kt); i.value = q.s || ""; kor(); if (!q.s) i.focus(); else scrollTo(0, q.y || 0); i.oninput = kor; });
};
})();
