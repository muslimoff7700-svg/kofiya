/* Кўргазма: дарс масаласидаги kz рўйхати (docs/format.md). Ранглар: r: 0–3 — тоифа ранги, ҳамма турида бир хил */
(function () {
"use strict";
const A = AK, { H, T } = A;
const rg = r => r == null ? "" : ` c${r}`;

/* doira: маъно — доира. h: toliq — ҳаммаси, bolak — бир бўлаги, tashqi — ундан ташқаридаги, лекин боғлиқ нарса; ichki, kesish, alohida — икки тушунча: бири иккинчисининг ичида, кесишган, ажралган; uch… — уч тушунча: ичма-ич (uch), кичиги ўртасида, каттаси четда (uchy), кичигининг бир қисми ўртасида (uchb), шу ҳолда каттаси четда (uchn) */
const SHAKL = {
  toliq: `<circle class="tl" cx="50" cy="34" r="26"/>`,
  bolak: `<circle cx="50" cy="34" r="26"/><path class="tl" d="M50 34V8a26 26 0 0 1 22.5 39z"/>`,
  tashqi: `<circle cx="34" cy="34" r="26"/><path d="M62 34h14m-5-5 5 5-5 5"/><circle class="tl" cx="88" cy="34" r="7"/>`,
  ichki: `<circle cx="50" cy="34" r="30"/><circle class="tl" cx="50" cy="43" r="14"/>`,
  kesish: `<circle cx="38" cy="34" r="22"/><circle cx="62" cy="34" r="22"/><path class="tl" d="M50 15.6A22 22 0 0 1 50 52.4 22 22 0 0 1 50 15.6z"/>`,
  alohida: `<circle cx="27" cy="34" r="19"/><circle class="tl" cx="73" cy="34" r="19"/>`,
  uch: `<circle cx="50" cy="34" r="32"/><circle cx="50" cy="41" r="22"/><circle class="tl" cx="50" cy="48" r="11"/>`,
  uchy: `<circle cx="31" cy="34" r="25"/><circle class="tl" cx="31" cy="42" r="12"/><circle cx="80" cy="34" r="17"/>`,
  uchb: `<circle cx="60" cy="34" r="32"/><circle cx="60" cy="38" r="19"/><circle class="tl" cx="32" cy="42" r="16"/>`,
  uchn: `<circle cx="38" cy="32" r="21"/><circle class="tl" cx="24" cy="48" r="16"/><circle cx="82" cy="34" r="16"/>`,
};
const TR = {
  doira: k => `<ul class="dr">${k.q.map(q => `<li class="${rg(q.r)}"><svg viewBox="0 0 100 68" aria-hidden="true">${SHAKL[q.h]}</svg><b>${H(q.n)}</b><span>${H(q.i)}</span></li>`).join("")}</ul>`,
  daraxt: k => { const y = d => `<li class="${rg(d.r)}"><div><b>${H(d.n)}</b>${d.i ? `<span>${H(d.i)}</span>` : ""}</div>${d.b ? `<ul>${d.b.map(y).join("")}</ul>` : ""}</li>`; return `<ul class="dx">${y(k.d)}</ul>`; },
  /* q: [савол, «ҳа» бўлса жавоби, ранги]; «йўқ» — кейинги қадам, охиргисида k.y */
  qadam: k => `<ol class="qdm">${k.q.map((q, i) => `<li><p>${H(q[0])}</p><p class="ha${rg(q[2])}"><i>${T(["Ҳа", "Да", "Ооба"])}</i> ${H(q[1])}</p>${i === k.q.length - 1 && k.y ? `<p class="yq3"><i>${T(["Йўқ", "Нет", "Жок"])}</i> ${H(k.y)}</p>` : ""}</li>`).join("")}</ol>`,
  /* b: устун номлари [биринчиси мисолнинг ўзи], r: уларнинг ранги, q: қаторлар */
  oson: k => `<ul class="osn">${k.q.map(q => `<li><b>${H(q[0])}</b><dl>${q.slice(1).map((x, i) => `<div class="${rg(k.r && k.r[i])}"><dt>${H(k.b[i])}</dt><dd>${H(x)}</dd></div>`).join("")}</dl></li>`).join("")}</ul>`,
  jadval: k => A.jadval(k),
  /* q: тўрт бурчак — тепада чап ва ўнг, пастда чап ва ўнг [номи, мисоли, ранги]; d: диагонал номи; t2, p2: тепадаги ва пастдаги жуфтнинг изоҳи */
  kvadrat: k => { const b = i => `<div class="${rg(k.q[i][2])}"><b>${H(k.q[i][0])}</b><span>${H(k.q[i][1])}</span></div>`;
    return `<div class="kvd"><p>${H(k.t2)}</p>${b(0)}${b(1)}<div class="kx"><svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true"><path d="M12 1L88 39M88 1L12 39"/></svg><i>${H(k.d)}</i></div>${b(2)}${b(3)}<p>${H(k.p2)}</p></div>`; },
};
A.korgazma = m => (m.kz || []).map((k, i) => `<figure class="kz kz${i} tjy"><figcaption>${H(k.s)}</figcaption>${TR[k.t](k)}</figure>`).join("");
})();
