/* Пастдан чиқадиган варақлар: сўз карточкаси, манба, фарқ */
(function () {
"use strict";
const A = AK, S = A.S, { $, $$, el, H, T, z, ar, esc } = A;

A.varaq = (html, c) => { /* ёзувни қайтаради; ёпиш app.js даги тарих орқали */
  const p = el(`<div class="qop"><div class="vq ${c || ""}" role="dialog" aria-modal="true" tabindex="-1"><button class="yq" aria-label="${z("yop")}">×</button><div class="vi">${html}</div></div></div>`);
  p.onclick = e => { if (e.target === p) A.orqaga(); }; $(".yq", p).onclick = () => A.orqaga();
  document.body.append(p); document.body.classList.add("qulf"); A.kir_varaq(p); $(".vq", p).focus({ preventScroll: true }); return p;
};
A.manbaOch = k => { const q = A.MN[k], b = A.MK[q.k];
  const p = A.varaq(`<h2>${z("manba")}</h2><p class="mk">${H(b.n)}, ${A.betN(q.b)}</p><blockquote class="iq" dir="rtl" lang="ar">${esc(q.ar)}</blockquote><p>${H(q.t)}</p>${q.up || !b.h ? `<p class="xr">${q.up ? T(["Бу нашр онлайн йўқ. Тугма бошқа нашрнинг ўша жойини очади.", "Этого издания нет онлайн. Кнопка откроет то же место в другом издании.", "Бул басылма онлайн жок. Баскыч башка басылманын ошол жерин ачат."]) : T(["Бу нашр онлайн йўқ, матни босма саҳифадан олинди.", "Этого издания нет онлайн, текст взят с печатной страницы.", "Бул басылма онлайн жок, тексти басма беттен алынды."])}</p>` : ""}${b.h ? `<button class="tm">${q.up ? T(["Бошқа нашрда очиш", "Открыть в другом издании", "Башка басылмада ачуу"]) : z("och")}</button>` : ""}`);
  if (b.h) $(".tm", p).onclick = () => A.havola(b.h(q.up || q.b));
};

/* Эъроб матни: "mub+r1" → арабча ва таржима */
A.irobAr = e => e.split("+").map(k => A.IR[k].a).join("، ");
A.irobT = e => e.split("+").map(k => T(A.IR[k].t)).join("; ");
/* Вазн: ф-ъ-л қора, қўшимчалар қизил */
const vaznHtml = w => `<bdi class="a kat" dir="rtl" lang="ar">${esc(w).replace(/([\u0621-\u064A])([\u064B-\u0652\u0670]*)/g, (m, c) => "فعل".includes(c) ? m : `<i class="qz">${m}</i>`)}</bdi>`;

/* Стрелкали чизма: гап сўзлари ва танланган сўзнинг боғланишлари */
function chizma(g, t) {
  const uz = [];
  t.n.forEach(n => { const x = A.nishon(g, n.t); if (x) uz.push({ k: n.k, dan: t, ga: x.w, bg: x.g !== g && x.g }); });
  g.w.forEach(x => x.n.forEach(n => { if (x !== t && n.t === t.id) uz.push({ k: n.k, dan: x, ga: t }); }));
  if (!uz.length) return "";
  const kerak = new Set([t.id]); uz.forEach(u => { if (!u.bg) { kerak.add(u.dan.id); kerak.add(u.ga.id); } });
  return `<div class="cz" data-uz='${esc(JSON.stringify(uz.filter(u => !u.bg).map(u => [u.dan.id, u.ga.id, u.dan === t ? 1 : 0])))}'><p dir="rtl" lang="ar">${g.w.map(x => x.mz && !kerak.has(x.id) ? "" : `<span data-c="${x.id}" class="${x === t ? "bu" : kerak.has(x.id) ? "al" : ""}${x.mz ? " mz" : ""}">${esc(x.s)}</span>`).join(" ")}</p><svg aria-hidden="true"></svg></div>
    <ul class="uz">${uz.map(u => `<li><span class="ot">${H(A.BG[u.k].t)}</span><bdi class="a" dir="rtl" lang="ar">«${esc(u.dan.s)}» ${esc(A.BG[u.k].a.replace(/ـ$/, "ـ"))} «${esc(u.ga.s)}»</bdi></li>`).join("")}</ul>`;
}
function chiz(joy) {
  const c = $(".cz", joy); if (!c || !c.offsetWidth) return;
  const svg = $("svg", c), R = c.getBoundingClientRect(), o = id => { const r = $(`[data-c="${id}"]`, c).getBoundingClientRect(); return { x: r.left - R.left + r.width / 2, y: r.top - R.top, p: r.bottom - R.top, w: r.width }; };
  svg.setAttribute("viewBox", `0 0 ${R.width} ${R.height}`); svg.setAttribute("width", R.width); svg.setAttribute("height", R.height);
  svg.innerHTML = JSON.parse(c.dataset.uz).map(([a, b, bu], i) => {
    const p = o(a), q = o(b); let x1 = p.x, x2 = q.x, y1, y2, d;
    if (Math.abs(p.y - q.y) < 8) { const s = Math.sign(x2 - x1) || 1; x1 += s * 5 * (bu ? 1 : -1); y1 = p.y + 4; y2 = q.y; const h = Math.min(26, 12 + Math.abs(x2 - x1) / 9); d = `M${x1} ${y1}C${x1} ${y1 - h} ${x2} ${y2 - h} ${x2} ${y2}`; }
    else if (p.y > q.y) { y1 = p.y + 8; y2 = q.p - 4; d = `M${x1} ${y1}C${x1} ${y1 - 18} ${x2} ${y2 + 18} ${x2} ${y2}`; }
    else { y1 = p.p - 6; y2 = q.y + 5; d = `M${x1} ${y1}C${x1} ${y1 + 18} ${x2} ${y2 - 18} ${x2} ${y2}`; }
    const u = p.y > q.y + 8 ? 1 : -1;
    return `<path class="${bu ? "" : "kl"}" d="${d}"/><path class="uc${bu ? "" : " kl"}" d="M${x2 - 4} ${y2 + u * 6}L${x2} ${y2}L${x2 + 4} ${y2 + u * 6}"/>`;
  }).join("");
}

function mano(lk, t) {
  const l = A.LG[lk]; if (!l) return "";
  const ud = l.r ? Object.keys(A.LG).filter(x => x !== lk && A.LG[x].r === l.r && A.tarj(A.LG[x].m)) : [];
  const uch = []; Object.values(A.DARS).forEach(d => Object.values(d.G).forEach(g => g.w.forEach(x => { if (x.l === lk && !x.mz) uch.push([g, x]); })));
  return `<p class="mn">${H(l.m)}</p><dl class="kv">
    <dt>${z("oqilish")}</dt><dd>${esc(l.oq ? T(l.oq) : A.oqil(l.a))}</dd>
    ${l.k ? `<dt>${z("koplik")}</dt><dd>${ar(l.k)}</dd>` : ""}
    ${ud.length ? `<dt>${z("uzakdosh")}</dt><dd>${ud.map(x => `<button class="hv" data-lug="${x}">${ar(A.LG[x].a)}</button> ${H(A.LG[x].m)}`).join("<br>")}</dd>` : ""}
    ${!t && uch.length ? `<dt>${z("uchraydi")}</dt><dd>${uch.slice(0, 12).map(([g, x]) => `<button class="hv" data-joy="${g.d}|g-${g.id}">${ar(x.s)} <small>${g.m + 1}</small></button>`).join(" ")}</dd>` : ""}
  </dl>`;
}
/* Феълда яширинган замирлар: матнда кўринмайди, эъроби шу ерда */
A.yashirin = (g, t) => g.w.filter(x => x.mz === 2 && x.n.some(n => n.k !== "rj" && n.t === t.id));
const yashirin = (g, x) => `<div class="yz"><p class="mzx">${z("yashirin")}</p><p class="irs" dir="rtl">${ar(x.s, "kat")}</p><p class="ira" dir="rtl" lang="ar">${esc(A.irobAr(x.e[0][1]))}</p><p class="irt">${H(A.irobT(x.e[0][1]))}</p>${x.n.filter(n => n.k === "rj").map(n => { const y = A.nishon(g, n.t); return y ? `<p class="irt">${H(A.BG.rj.t)}: ${ar(y.w.s)}</p>` : ""; }).join("")}${x.ix ? `<p class="iz">${H(x.ix)}</p>` : ""}</div>`;
function nahv(g, t) {
  const b = A.belgi(t), j = g.j[t.j || 0], yz = A.yashirin(g, t), qd = [...new Set(t.e.concat(...yz.map(x => x.e)).flatMap(p => p[1].split("+")).map(k => A.IR[k].q).filter(Boolean))].filter(k => A.band(k) && k !== g.d);
  return `${t.mz ? `<p class="mzx">${z(t.mz === 1 ? "mahzuf" : "yashirin")}</p>` : ""}
    <div class="ir">${t.e.map((p, i) => `<div><p class="irs" dir="rtl">${b && b.p === i && p[1].split("+").some(k => A.IR[k].b) ? `<bdi class="a kat" dir="rtl" lang="ar">${A.bezak(p[0], b.k, b)}</bdi>` : ar(p[0], "kat")}</p><p class="ira" dir="rtl" lang="ar">${esc(A.irobAr(p[1]))}</p><p class="irt">${H(A.irobT(p[1]))}</p></div>`).join("")}${yz.map(x => yashirin(g, x)).join("")}</div>
    ${t.ix ? `<p class="iz">${H(t.ix)}</p>` : ""}
    <h3>${z("bog")}</h3>${chizma(g, t) || `<p class="xr">${T(["Бу сўз бошқа сўзга боғланмаган.", "Это слово ни к чему не привязано.", "Бул сөз башка сөзгө байланган эмес."])}</p>`}
    <h3>${z("jumla")}</h3><p class="jl a1" dir="rtl" lang="ar">${esc(j[0])}</p><p class="ira" dir="rtl" lang="ar">${esc(A.JM[j[1]].a)}</p><p class="irt">${H(A.JM[j[1]].t)}</p>
    ${t.ikk ? `<h3>${z("ikk")}</h3>${t.ikk.map(i => { const n = (i.n || "").split(">"), x = n[1] && A.nishon(g, n[1]); return `<div class="ikk"><p dir="rtl">${ar(i.a, "kat")}</p><p class="ira" dir="rtl" lang="ar">${esc(A.irobAr(i.e))}${x ? ` (${esc(A.BG[n[0]].a)} «${esc(x.w.s)}»)` : ""}</p><p class="irt">${H(A.irobT(i.e))}</p><p>${H(i.s)}</p></div>`; }).join("")}` : ""}
    ${qd.length ? `<h3>${z("qoida")}</h3><ul class="bg">${qd.map(k => `<li>${A.darsHavola(k)}</li>`).join("")}</ul>` : ""}`;
}
const TS = ["هُوَ", "هُمَا", "هُمْ", "هِيَ", "هُمَا", "هُنَّ", "أَنْتَ", "أَنْتُمَا", "أَنْتُمْ", "أَنْتِ", "أَنْتُمَا", "أَنْتُنَّ", "أَنَا", "نَحْنُ"];
A.TS = TS;
function sarf(lk) {
  const l = A.LG[lk]; if (!l) return "";
  const m = l.tz && l.tz.m.split(" "), mz = l.tz && l.tz.z.split(" "), a = l.tz && l.tz.a.split(" ");
  return `<dl class="kv"><dt>${z("turi")}</dt><dd>${H(A.TUR[l.t])}</dd>
    ${l.r ? `<dt>${z("uzak")}</dt><dd>${ar(l.r)}</dd>` : ""}${l.w ? `<dt>${z("vazn")}</dt><dd>${vaznHtml(l.w)}</dd>` : ""}
    ${l.y ? `<dt>${z("yasal")}</dt><dd>${H(l.y)}</dd>` : ""}</dl>
    ${m ? `<h3>${z("tus")}</h3><table class="ts" dir="rtl"><thead><tr><th></th><th>${z("mozi")}</th><th>${z("muz")}</th><th>${z("amr")}</th></tr></thead><tbody>${TS.map((x, i) => `<tr><th lang="ar">${x}</th><td lang="ar">${m[i]}</td><td lang="ar">${mz[i]}</td><td lang="ar">${({ 6: a[0], 7: a[1], 8: a[2], 9: a[3], 11: a[4] })[i] || ""}</td></tr>`).join("")}</tbody></table>` : ""}`;
}

/* g, t — матндаги сўз; ёки фақат луғат калити */
A.kartochka = (g, t, lk, v0) => {
  let l = t ? t.l : lk; if (t && !l) l = (t.e.map(p => A.IR[p[1].split("+")[0]].l).filter(Boolean).pop());
  const bor = t ? ["mano", "nahv", "sarf"] : ["mano", "sarf"]; let v = v0 || "mano";
  const L = A.LG[l], qo = L && S.s[l] && !S.s[l].o;
  const p = A.varaq(`<header class="kb"><p class="kbs" dir="rtl" lang="ar">${esc(t ? t.s : L.a)}</p><p class="kbl">${t && L && A.yalang(L.a) !== A.yalang(t.s) ? ar(L.a) : ""}</p>
      <div class="kba"><button class="ov" aria-label="${z("tingla")}"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9zM16.5 8.5a5 5 0 0 1 0 7M19 6a9 9 0 0 1 0 12"/></svg></button>${L && !["hf"].includes(L.t) ? `<button class="tkr" aria-pressed="${!!qo}">${T(qo ? ["Такрорда", "В повторении", "Кайталоодо"] : ["Такрорга қўшиш", "В повторение", "Кайталоого кошуу"])}</button>` : ""}</div></header>
    <nav class="vr" role="tablist">${bor.map(x => `<button role="tab" data-v="${x}">${z(x)}</button>`).join("")}</nav><div class="ki"></div>`, "kr");
  const ki = $(".ki", p), och = x => { v = x; $$(".vr button", p).forEach(b => b.setAttribute("aria-selected", b.dataset.v === x)); ki.innerHTML = x === "mano" ? mano(l, t) : x === "nahv" ? nahv(g, t) : sarf(l); $(".vq", p).scrollTop = 0; if (x === "nahv") { A.olcha(ki); chiz(ki); document.fonts && document.fonts.ready.then(() => chiz(ki)); } };
  $$(".vr button", p).forEach(b => b.onclick = () => och(b.dataset.v)); och(v);
  $(".ov", p).onclick = () => A.ayt(t ? t.s : L.a);
  const tk = $(".tkr", p); if (tk) tk.onclick = () => { if (S.s[l] && !S.s[l].o) { S.s[l] = { o: 1, t: Date.now() }; } else S.s[l] = { q: 0, k: A.kun(), t: Date.now() }; const b = !S.s[l].o; A.saqla(); tk.setAttribute("aria-pressed", b); tk.textContent = T(b ? ["Такрорда", "В повторении", "Кайталоодо"] : ["Такрорга қўшиш", "В повторение", "Кайталоого кошуу"]); };
  return p;
};
})();
