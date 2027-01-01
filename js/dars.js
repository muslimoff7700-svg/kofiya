/* Дарс саҳифаси: матн, луғат, машқлар варақлари */
(function () {
"use strict";
const A = AK, S = A.S, { $, $$, el, H, T, z, ar, esc } = A;

/* Сўзнинг асосий эъроби — охирги бўлакдаги замир эмас, луғатдаги сўзники: жарр ҳарфи ва замирлар четлаб ўтилади */
A.asos = t => t.e.find(p => t.l && A.yalang(p[0]) && !/^(va_|fa_|bi$|li$|li_t$|ka$|z_i|z_j|z_ta|z_niy|z_an)/.test(p[1])) || t.e.find(p => !/^(va_|fa_)/.test(p[1])) || t.e[0];

/* Матндаги сўз. «Эъроб» режимида фақат эъроб белгиси рангли */
A.sozYoz = (x, t, yal) => { const b = S.e && A.belgi(t); if (b) x.innerHTML = A.bezak(t.s, b.i, b, yal); else x.textContent = yal ? A.yalang(t.s) : t.s; };
/* Яширин замир (mz: 2) матнда чиқмайди: эъроби феълининг карточкасида */
A.soz = (t, g) => {
  if (t.mz === 2) return "";
  return `<span class="s${t.mz ? " mz" : ""}" role="button" tabindex="0" data-g="${g.id}" data-s="${t.id}" data-d="${g.d}">${esc(t.s)}</span>` +
    (t.p ? `<span class="tb">${t.p}</span>` : "") + (t.f != null ? `<button class="yul" data-farq="${t.f}" aria-label="${esc(z("farq"))}">✱</button>` : "") + " ";
};
A.gap = (g, c) => `<p class="ar${c ? " " + c : ""}" dir="rtl" lang="ar" data-gap="${g.id}">${g.w.map(t => A.soz(t, g)).join("")}</p>`;

const parda = (nom, ich) => ich ? `<details class="prd"><summary>${typeof nom === "string" ? z(nom) : H(nom)}</summary><div class="pi">${ich}</div></details>` : "";
/* o: 1 — жадвал ўнгдан бошланади, катак ичидаги матн ўз йўналишида қолади */
const jadval = A.jadval = j => { if (!j) return ""; const K = x => j.o ? `<bdi dir="ltr">${H(x)}</bdi>` : H(x); return `<div class="jd tjy"${j.o ? ' dir="rtl"' : ""}><table><thead><tr>${j.b.map(x => `<th>${K(x)}</th>`).join("")}</tr></thead><tbody>${j.q.map(q => `<tr>${q.map((x, i) => i ? `<td>${K(x)}</td>` : `<th>${K(x)}</th>`).join("")}</tr>`).join("")}</tbody></table></div>`; };
A.farqHtml = f => `<div class="fq">${ar(f.s, "kat")}<dl><dt>${z("kitobda")}</dt><dd>${H(f.k)}</dd><dt>${z("ilovada")}</dt><dd>${H(f.i)}</dd><dt>${z("sabab")}</dt><dd>${H(f.n)}</dd></dl></div>`;

function masala(m, d) {
  const mis = g => `<div class="ms" id="g-${g.id}">${A.gap(g, "kich")}<p class="tj tj2">${H(g.t)}</p>${g.iz ? `<p class="iz tj">${H(g.iz)}</p>` : ""}</div>`;
  return `<section class="mas" id="m-${m.i}">
    <h2><span class="rq">${m.i + 1}</span>${H(m.n)}</h2>
    <div class="asl">${m.gap.map(g => `<div id="g-${g.id}">${A.gap(g)}<p class="tj">${H(g.t)}</p>${g.iz ? `<p class="iz tj">${H(g.iz)}</p>` : ""}</div>`).join("")}</div>
    <div class="shr tjy">${m.sharh.map(x => `<p>${H(x)}</p>`).join("")}</div>
    ${A.korgazma(m)}${jadval(m.jadval)}
    ${parda(m.qn || "qayd", m.qayd && `<dl class="qd">${m.qayd.map(q => `<dt>${ar(q.a)}</dt><dd>${H(q.t)}</dd>`).join("")}</dl>`)}
    ${parda("misol", m.misol.length ? m.misol.map(mis).join("") : "")}
    ${parda("ixtilof", m.ixtilof && m.ixtilof.map(x => `<h3>${H(x.s)}</h3><ul class="ix">${x.q.map(q => `<li><b>${H(q[0])}</b> — ${H(q[1])} ${A.manbaTugma(q[2])}</li>`).join("")}</ul><p>${H(x.i)}</p>`).join(""))}
    ${parda("chuqur", m.chuqur && m.chuqur.map(x => `<p>${H(x)}</p>`).join(""))}
  </section>`;
}
const tahlil = d => d.masala.map(m => `<h3>${m.i + 1}. ${H(m.n)}</h3><ul class="th">${m.gap.map(g => g.j.map(j => `<li><p dir="rtl" lang="ar">${esc(j[0])}</p><p dir="rtl" lang="ar">${esc(A.JM[j[1]].a)}</p><p class="tj">${H(A.JM[j[1]].t)}</p></li>`).join("")).join("")}</ul>`).join("");
const boglik = d => `<ul class="bg">${d.boglik.map(k => { const b = A.band(k); return b ? `<li>${A.darsHavola(k)}</li>` : ""; }).join("")}</ul>`;
A.darsHavola = k => { const b = A.band(k); if (!b) return ""; const kt = A.kitob(k.split("/")[0]); return b.t ? `<button class="hv" data-dars="${k}">${H(kt.qi)}, ${A.darsN(b.d)}: ${H(b.n)}</button>` : `<span class="hvy">${H(kt.qi)}, ${A.darsN(b.d)}: ${H(b.n)} <i>(${z("tayyorlan")})</i></span>`; };

/* Дарс сўзлари: луғат калитлари матндаги тартибда */
A.sozlari = d => { const k = []; d.masala.forEach(m => m.gap.concat(m.misol).forEach(g => g.w.forEach(t => { if (!t.mz && t.l && !k.includes(t.l)) k.push(t.l); }))); return k; };
A.birinchi = (d, l) => { for (const m of d.masala) for (const g of m.gap.concat(m.misol)) for (const t of g.w) if (t.l === l && !t.mz) return { g, t }; };

A.sahifa_dars = (joy, q) => {
  const d = A.DARS[q.k], b = A.band(q.k), kt = A.kitob(q.k.split("/")[0]), v = q.v || "matn";
  joy.innerHTML = `<header class="bosh"><button class="orq" aria-label="${z("orqa")}">‹</button><div><p class="ust">${H(kt.qi)} · ${A.darsN(b.d)} · ${A.betN(b.p)}</p><h1>${H(b.n)}</h1></div><button class="szl" aria-label="${z("sozlama")}">${A.B.soz}</button></header>
    <p class="sar" dir="rtl" lang="ar">${esc(b.ar)}</p>
    <nav class="vr" role="tablist">${["matn", "lugat", "mashqlar"].map(x => `<button role="tab" data-v="${x}" aria-selected="${x === v}">${z(x)}</button>`).join("")}</nav><div class="ich"></div>`;
  const ich = $(".ich", joy);
  $$(".vr button", joy).forEach(x => x.onclick = () => { q.vy = q.vy || {}; q.vy[q.v || "matn"] = scrollY; q.v = x.dataset.v; A.jim(); A.sahifa_dars(joy, q); scrollTo(0, q.vy[q.v] || 0); });
  if (A.S.til === "ru" && !d.masala[0].n[1]) ich.before(el(`<p class="xr izz">Урок пока не переведён на русский, показан на узбекском.</p>`));
  if (!A.tilBor(q.k)) ich.before(el(`<p class="xr izz">Бул сабак кыргызчага азырынча которула элек, өзбекче көрсөтүлөт.</p>`));
  if (v === "matn") matnVaraq(ich, d); else if (v === "lugat") lugatVaraq(ich, d); else A.mashqVaraq(ich, d);
};

function matnVaraq(ich, d) {
  const tg = (k, n) => `<button data-o="${k}" aria-pressed="${!!S[k]}">${z(n)}</button>`;
  ich.innerHTML = `<div class="asb"><button data-o="ting" aria-pressed="false">${z("tingla")}</button>${tg("h", "harakat")}${tg("e", "irob")}${tg("tj", "tarjima")}</div>
    <p class="rng" hidden>${["r:raf", "n:nasb", "j:jarr", "z:jazm"].map(x => { const [h, n] = x.split(":"); return `<span data-h="${h}">${z(n)}</span>`; }).join("")}<span class="mz">${ar("( )")} ${T(["матнда айтилмаган", "не названо в тексте", "текстте айтылган эмес"])}</span></p>
    ${d.masala.map(m => masala(m, d)).join("")}
    <div class="ox">${parda("tahlil", tahlil(d))}${parda("farq", d.farq.map(A.farqHtml).join(""))}${parda("boglik", boglik(d))}</div>`;
  const korsat = () => {
    ich.classList.toggle("hy", !S.h); ich.classList.toggle("er", !!S.e); ich.classList.toggle("ty", !S.tj);
    $(".rng", ich).hidden = !S.e;
    $$(".s", ich).forEach(x => { const t = d.G[x.dataset.g].W[x.dataset.s]; const o = !S.h && !x.classList.contains("och"); A.sozYoz(x, t, o); }); if (S.e) A.olcha(ich);
  };
  korsat();
  $$(".asb button", ich).forEach(b => b.onclick = () => {
    const o = b.dataset.o;
    if (o === "ting") return tingla(b, d);
    S[o] = S[o] ? 0 : 1; b.setAttribute("aria-pressed", !!S[o]); if (o === "h") $$(".och", ich).forEach(x => x.classList.remove("och")); if (o === "tj") $$(".och2", ich).forEach(x => x.classList.remove("och2")); A.saqla(); korsat();
  });
}
let tq = 0;
function tingla(b, d) {
  const g = d.masala.flatMap(m => m.gap); const yoq = () => { tq++; A.jim(); b.setAttribute("aria-pressed", "false"); $$(".oq").forEach(x => x.classList.remove("oq")); };
  if (b.getAttribute("aria-pressed") === "true") return yoq();
  const men = ++tq; let i = g.findIndex(x => { const e = $("#g-" + x.id); return e && e.getBoundingClientRect().bottom > 120; }); if (i < 0) i = 0;
  const kel = () => {
    if (men !== tq) return; $$(".oq").forEach(x => x.classList.remove("oq")); if (i >= g.length) return yoq();
    const e = $("#g-" + g[i].id); if (!e) return yoq(); e.classList.add("oq"); if (i) e.scrollIntoView({ block: "center", behavior: "smooth" });
    const x = g[i++]; if (!A.ayt(x.w.filter(t => !t.mz).map(t => t.s + t.p).join(" "), kel)) yoq();
  };
  b.setAttribute("aria-pressed", "true"); kel();
}

function lugatVaraq(ich, d) {
  const k = A.sozlari(d), hf = x => ["hf"].includes(A.LG[x].t), ro = a => `<ul class="lg">${a.map(x => { const l = A.LG[x], b = A.birinchi(d, x); return `<li><button data-g="${b.g.id}" data-s="${b.t.id}" data-d="${d.k}" class="lq">${ar(l.a)}<span>${H(l.m)}</span></button></li>`; }).join("")}</ul>`;
  const yo = k.filter(x => A.LG[x].t !== "hf" && (!S.s[x] || S.s[x].o));
  ich.innerHTML = `<p class="amal"><button class="tm" ${yo.length ? "" : "disabled"}>${yo.length ? T([`${yo.length} та сўзни такрорга қўшиш`, `Добавить в повторение: ${yo.length}`, `${yo.length} сөздү кайталоого кошуу`]) : T(["Ҳамма сўз такрорда", "Все слова уже в повторении", "Бардык сөз кайталоодо"])}</button></p>
    ${ro(k.filter(x => !hf(x)))}<h2 class="kh">${T(["Ҳарфлар", "Частицы", "Харфтар"])}</h2>${ro(k.filter(hf))}`;
  $(".tm", ich).onclick = () => { yo.forEach(x => { S.s[x] = { q: 0, k: A.kun(), t: Date.now() }; }); A.saqla(); lugatVaraq(ich, d); A.xabar(["Қўшилди. Бош саҳифадаги «Сўз такрорлаш»да чиқади.", "Добавлено. Слова появятся в «Повторении слов» на главной.", "Кошулду. Башкы беттеги «Сөз кайталоодо» чыгат."]); };
}
A.B = { soz: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M4 7h9M17 7h3M4 17h3M11 17h9" /><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/></svg>' };
})();
