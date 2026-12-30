/* Кўргазма: дарс масаласидаги kz рўйхати (docs/format.md). Ранглар: r: 0–3 — тоифа ранги, ҳамма турида бир хил */
(function () {
"use strict";
const A = AK, { H, T, z } = A;
const rg = r => r == null ? "" : ` c${r}`;

/* doira: маъно — доира. h: toliq — ҳаммаси, bolak — бир бўлаги, tashqi — ундан ташқаридаги, лекин боғлиқ нарса */
const SHAKL = {
  toliq: `<circle class="tl" cx="50" cy="34" r="26"/>`,
  bolak: `<circle cx="50" cy="34" r="26"/><path class="tl" d="M50 34V8a26 26 0 0 1 22.5 39z"/>`,
  tashqi: `<circle cx="34" cy="34" r="26"/><path d="M62 34h14m-5-5 5 5-5 5"/><circle class="tl" cx="88" cy="34" r="7"/>`,
};
const TR = {
  doira: k => `<ul class="dr">${k.q.map(q => `<li class="${rg(q.r)}"><svg viewBox="0 0 100 68" aria-hidden="true">${SHAKL[q.h]}</svg><b>${H(q.n)}</b><span>${H(q.i)}</span></li>`).join("")}</ul>`,
  daraxt: k => { const y = d => `<li class="${rg(d.r)}"><div><b>${H(d.n)}</b>${d.i ? `<span>${H(d.i)}</span>` : ""}</div>${d.b ? `<ul>${d.b.map(y).join("")}</ul>` : ""}</li>`; return `<ul class="dx">${y(k.d)}</ul>`; },
  /* q: [савол, «ҳа» бўлса жавоби, ранги]; «йўқ» — кейинги қадам, охиргисида k.y */
  qadam: k => `<ol class="qdm">${k.q.map((q, i) => `<li><p>${H(q[0])}</p><p class="ha${rg(q[2])}"><i>${T(["Ҳа", "Да", "Ооба"])}</i> ${H(q[1])}</p>${i === k.q.length - 1 && k.y ? `<p class="yq3"><i>${T(["Йўқ", "Нет", "Жок"])}</i> ${H(k.y)}</p>` : ""}</li>`).join("")}</ol>`,
  /* b: устун номлари [биринчиси мисолнинг ўзи], r: уларнинг ранги, q: қаторлар */
  oson: k => `<ul class="osn">${k.q.map(q => `<li><b>${H(q[0])}</b><dl>${q.slice(1).map((x, i) => `<div class="${rg(k.r && k.r[i])}"><dt>${H(k.b[i])}</dt><dd>${H(x)}</dd></div>`).join("")}</dl></li>`).join("")}</ul>`,
  jadval: k => A.jadval(k),
};
A.korgazma = m => (m.kz || []).map((k, i) => `<figure class="kz kz${i} tjy"><figcaption><span>${H(k.s)}</span>${k.oz ? `<small class="yo">${z("ozmis")}</small>` : ""}</figcaption>${TR[k.t](k)}</figure>`).join("");
})();
