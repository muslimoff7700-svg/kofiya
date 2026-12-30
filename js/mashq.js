/* Машқлар: турлари, синов, хатолар таҳлили */
(function () {
"use strict";
const A = AK, S = A.S, { $, $$, el, H, T, z, ar, esc } = A;
const gap = (x, id) => A.DARS[x.d].G[id || x.g];
const mavzu = x => { const d = A.DARS[x.d]; return (d && d.mavzu && d.mavzu[x.m]) || A.MAVZU[x.m]; };
const bor = v => typeof v === "string" ? ar(v) : H(v);

/* Машқ турлари. Ҳар бири {s: савол, joy: (жой, жавоб) } қайтаради; жавоб(тўғрими, изоҳ html) бир марта чақирилади */
const TUR = {};
function variantlar(joy, v, jav, izoh) { /* v: [кўриниш, 1 | сабаб] */
  const u = el(`<div class="vt"></div>`); A.aral(v).forEach(([x, s]) => {
    const b = el(`<button>${bor(x)}</button>`); b._s = s; b.onclick = () => {
      $$("button", u).forEach(y => { y.disabled = true; if (y._s === 1) y.classList.add("tg"); }); if (s !== 1) b.classList.add("xt");
      jav(s === 1, (s === 1 ? "" : `<p>${H(s)}</p>`) + (izoh && (s === 1 || H(izoh) !== H(s)) ? `<p>${H(izoh)}</p>` : ""));
    }; u.append(b);
  }); joy.append(u);
}
TUR.var = x => ({ s: H(x.s), q: (j, k) => variantlar(j, x.v, k, x.i) });
TUR.omil = x => {
  const g = gap(x), t = g.W[x.w];
  return { s: T(["Белгиланган сўзнинг омилини топиб, босинг.", "Найдите и нажмите управляющее выделенного слова.", "Белгиленген сөздүн амилин таап, басыңыз."]), q: (j, k) => {
    const p = el(`<p class="ar bos" dir="rtl" lang="ar">${g.w.filter(w => !w.mz).map(w => `<button data-w="${w.id}" class="${w === t ? "sq" : ""}" ${w === t ? "disabled" : ""}>${esc(w.s)}</button>`).join(" ")}</p>`); j.append(p);
    $$("button", p).forEach(b => b.onclick = () => { const ok = x.x.includes(b.dataset.w), w = g.W[b.dataset.w]; $$("button", p).forEach(y => { y.disabled = true; if (x.x.includes(y.dataset.w)) y.classList.add("tg"); }); if (!ok) b.classList.add("xt");
      const o = g.W[x.x[0]], e = A.asos(t); k(ok, (ok ? "" : `<p>${T(["Бу сўз омил эмас:", "Это слово не управляет выделенным:", "Бул сөз амил эмес:"])} ${H(A.irobT(A.asos(w)[1]))}.</p>`) + `<p>${ar(t.s)} — ${H(A.irobT(e[1]))}. ${T(["Омили", "Управляющее", "Амили"])}: ${ar(o.s)}.</p>`); });
  } };
};
const HR = ["\u064E", "\u0650", "\u064F", "\u0652", "\u064B", "\u064D", "\u064C", "\u0651"];
const bolak = s => (s.match(/[\u0621-\u064A][\u064B-\u0652\u0670]*/g) || []).map(b => [b[0], [...b.slice(1)].sort().join("")]);
TUR.har = x => {
  const ja = x.a.map(bolak), h = ja[0], hol = h.map(() => "");
  return { s: T(["Ҳаракатларини қўйинг", "Расставьте огласовки", "Харакаттарын коюңуз"]) + (x.s ? ` <span class="xr">(${H(x.s)})</span>` : ""), q: (j, k) => {
    let f = 0; const p = el(`<div class="hr"><p class="hrs" dir="rtl" lang="ar"></p><div class="hrk" dir="rtl">${HR.map(c => `<button data-c="${c}" lang="ar">ـ${c}</button>`).join("")}<button data-c="">✕</button></div><button class="tm">${z("tekshir")}</button></div>`); j.append(p);
    const kor = () => { $(".hrs", p).innerHTML = h.map((b, i) => `<button class="${i === f ? "sq" : ""}" data-i="${i}">${b[0]}${hol[i]}</button>`).join(""); $$(".hrs button", p).forEach(b => b.onclick = () => { f = +b.dataset.i; kor(); }); }; kor();
    $$(".hrk button", p).forEach(b => b.onclick = () => { const c = b.dataset.c, eski = hol[f]; if (!c) hol[f] = ""; else if (c === "\u0651") hol[f] = eski.includes(c) ? eski.replace(c, "") : eski + c; else { hol[f] = (eski.includes("\u0651") ? "\u0651" : "") + c; if (f < h.length - 1) f++; } hol[f] = [...hol[f]].sort().join(""); kor(); });
    $(".tm", p).onclick = () => { if (hol.every(c => !c)) return; const mos = ja.find(a => a.every((b, i) => b[1] === hol[i])), ok = !!mos; $$("button", p).forEach(b => b.disabled = true);
      const xi = h.map((b, i) => b[1] === hol[i] ? "" : b[0]).filter(Boolean); k(ok, ok ? "" : `<p>${T(["Фарқ шу ҳарфларда", "Расхождение в буквах", "Айырма ушул тамгаларда"])}: ${ar(xi.join(" "))}. ${z("javob")}: ${x.a.map(s => ar(s)).join(" / ")}</p>`); };
  } };
};
const KL = ["ض ص ث ق ف غ ع ه خ ح ج د", "ش س ي ب ل ا ت ن م ك ط", "ئ ء ؤ ر ى ة و ز ظ ذ إ أ"];
TUR.tar = x => ({ s: T(["Арабчага ўгиринг", "Переведите на арабский", "Арабчага которуңуз"]) + `: <b>${H(x.s)}</b>`, q: (j, k) => {
  const p = el(`<div class="tr"><textarea rows="2" dir="rtl" lang="ar" inputmode="none" aria-label="${z("javob")}"></textarea><div class="kl" dir="rtl">${KL.map(q => `<div>${q.split(" ").map(c => `<button lang="ar">${c}</button>`).join("")}</div>`).join("")}<div><button data-k="bos">␣</button><button data-k="och">${z("ochir")}</button></div></div><button class="tm">${z("tekshir")}</button></div>`); j.append(p);
  const t = $("textarea", p), qo = (c, o) => { const a = t.selectionStart, b = t.selectionEnd; t.value = t.value.slice(0, o && a === b ? Math.max(0, a - 1) : a) + c + t.value.slice(b); const n = (o && a === b ? Math.max(0, a - 1) : a) + c.length; t.focus(); t.setSelectionRange(n, n); };
  $$(".kl button", p).forEach(b => { b.onpointerdown = e => e.preventDefault(); b.onclick = () => b.dataset.k === "och" ? qo("", 1) : qo(b.dataset.k ? " " : b.textContent); });
  $(".tm", p).onclick = () => { const v = A.tekis(t.value); if (!v) return; $$("button", p).forEach(b => b.disabled = true); t.readOnly = true; const ok = x.j.some(y => A.tekis(y) === v), js = A.tekis(x.j[0]).split(" "), vs = v.split(" ");
    const yo = js.filter(w => !vs.includes(w)), or = vs.filter(w => !js.includes(w));
    k(ok, (ok ? "" : `<p>${yo.length ? T(["Жавобда йўқ", "Не хватает", "Жоопто жок"]) + ": " + ar(yo.join(" ")) + ". " : ""}${or.length ? T(["Ортиқча ёки бошқача ёзилган", "Лишнее или написано иначе", "Ашыкча же башкача жазылган"]) + ": " + ar(or.join(" ")) + ". " : ""}${!yo.length && !or.length ? T(["Сўзлар тўғри, тартиби бошқача.", "Слова верные, порядок другой.", "Сөздөр туура, тартиби башкача."]) : ""}</p>`) + `<p>${T(["Калит", "Ключ", "Ачкыч"])}: ${x.j.map(s => ar(s)).join(" / ")}</p>`); };
} });
TUR.tart = x => ({ s: H(x.s), q: (j, k) => {
  const tan = [], p = el(`<div class="td"><p class="tds ar" dir="rtl" lang="ar"></p><p class="tdq" dir="rtl" lang="ar"></p><button class="tm" disabled>${z("tekshir")}</button></div>`); j.append(p); let ar0 = A.aral(x.w.map((s, i) => i)); if (ar0.every((v, i) => v === i)) ar0.reverse();
  const kor = () => { $(".tds", p).innerHTML = tan.map(i => `<button data-i="${i}">${x.w[i]}</button>`).join(" ") || "&nbsp;"; $(".tdq", p).innerHTML = ar0.filter(i => !tan.includes(i)).map(i => `<button data-i="${i}">${x.w[i]}</button>`).join(" ");
    $$(".tds button", p).forEach(b => b.onclick = () => { tan.splice(tan.indexOf(+b.dataset.i), 1); kor(); }); $$(".tdq button", p).forEach(b => b.onclick = () => { tan.push(+b.dataset.i); kor(); }); $(".tm", p).disabled = tan.length < x.w.length; }; kor();
  $(".tm", p).onclick = () => { const v = tan.map(i => x.w[i]).join(" "), t = [x.w].concat(x.h || []).map(a => a.join(" ")), ok = t.includes(v); $$("button", p).forEach(b => b.disabled = true); const n = tan.findIndex((i, q) => x.w[i] !== x.w[q]); k(ok, ok ? "" : `<p>${T([`${n + 1}-ўринда`, `На месте ${n + 1} должно быть`, `${n + 1}-орунда`])} ${ar(x.w[n])}${T([" туриши керак", "", " туруш керек"])}. ${z("javob")}: ${ar(t[0])}</p>`); };
} });
TUR.xato = x => ({ s: T(["Битта сўзда хато бор. Ўша сўзни босинг.", "В одном слове ошибка. Нажмите на него.", "Бир сөздө ката бар. Ошол сөздү басыңыз."]), q: (j, k) => {
  const p = el(`<div><p class="ar bos" dir="rtl" lang="ar">${x.w.map((s, i) => `<button data-i="${i}">${s}</button>`).join(" ")}</p></div>`); j.append(p); let xt = "";
  $$(".bos button", p).forEach(b => b.onclick = () => { const i = +b.dataset.i; if (i !== x.x) xt = `<p>${ar(x.w[i])}: ${H(x.r[i])}</p>`; $$(".bos button", p).forEach(y => { y.disabled = true; if (+y.dataset.i === x.x) y.classList.add("sq"); }); if (xt) b.classList.add("xt");
    p.append(el(`<p>${T(["Тўғриси қайси?", "Как правильно?", "Туурасы кайсы?"])}</p>`)); variantlar(p, x.v, (ok, h) => k(ok && !xt, xt + h), x.i); });
} });
const ZM = { m: "mozi", z: "muz", a: "amr" };
TUR.tus = x => { const l = A.LG[x.l], f = l.tz[x.z].split(" "), tg = f[x.n], u = [...new Set(f)].filter(s => s !== tg); return { s: `${ar(l.a)}: ${z(ZM[x.z])}, ${ar(A.TS[x.n])}`, q: (j, k) => variantlar(j, [[tg, 1]].concat(A.aral(u).slice(0, 3).map(s => { const n = A.TS.filter((q, i) => f[i] === s); return [s, [`Бу шакл: ${[...new Set(n)].join(", ")}`, `Это форма: ${[...new Set(n)].join(", ")}`, `Бул форма: ${[...new Set(n)].join(", ")}`]]; })), k) }; };
TUR.yod = x => { const g = gap(x), t = g.W[x.w]; return { s: T(["Матнда қайси сўз туради?", "Какое слово стоит в тексте?", "Текстте кайсы сөз турат?"]) + `<p class="ar" dir="rtl" lang="ar">${g.w.filter(w => !w.mz).map(w => (w === t ? "……" : esc(w.s)) + w.p).join(" ")}</p>`, q: (j, k) => variantlar(j, [[A.yalang(t.s), 1]].concat(x.v.map(l => [A.yalang(shakl(t, A.LG[l])), [`Бу сўз «${A.LG[l].m[0]}» дегани. Матнда ${t.s} турибди.`, `Это слово значит «${A.LG[l].m[1]}». В тексте стоит ${t.s}.`, `Бул сөз «${A.ky(A.LG[l].m)}» дегенди билдирет. Текстте ${t.s} турат.`]])), k) }; };
const shakl = (t, l) => { const q = A.yalang(t.s), b = /^(ب)?ال/.exec(q); return (b ? b[0] : "") + A.yalang(l.a).replace(/^ال/, ""); };
const boshi = g => g.w.filter(w => !w.mz).map(w => w.s + w.p).join(" ");
TUR.davom = x => { const g = gap(x); return { s: T(["Кейин нима келади?", "Что идёт дальше?", "Андан кийин эмне келет?"]) + `<p class="ar" dir="rtl" lang="ar">${boshi(g)}</p>`, q: (j, k) => variantlar(j, x.v.map(i => [boshi(gap(x, i)), i === x.x ? 1 : [`Бу бошқа жойда: ${A.DARS[x.d].masala[gap(x, i).m].n[0]}, ${gap(x, i).t[0]}`, `Это в другом месте: ${A.DARS[x.d].masala[gap(x, i).m].n[1]}, ${gap(x, i).t[1]}`, `Бул башка жерде: ${A.ky(A.DARS[x.d].masala[gap(x, i).m].n)}, ${A.ky(gap(x, i).t)}`]]), k) }; };
/* Ажратиш: r — [нарса, тоифа рақами, сабаб], q — тоифалар. Ҳар бири босилганда дарров текширилади */
TUR.ajrat = x => ({ s: H(x.s), q: (j, k) => {
  let qol = x.r.length, tg = 0; const xt = [], p = el(`<ul class="ajr">${x.r.map(r => `<li><p>${bor(r[0])}</p><div>${x.q.map((q, i) => `<button data-i="${i}">${H(q)}</button>`).join("")}</div></li>`).join("")}</ul>`); j.append(p);
  $$("li", p).forEach((l, n) => $$("button", l).forEach(b => b.onclick = () => {
    const r = x.r[n], ok = +b.dataset.i === r[1]; $$("button", l).forEach(y => { y.disabled = true; if (+y.dataset.i === r[1]) y.classList.add("tg"); }); if (ok) tg++; else { b.classList.add("xt"); xt.push(1); }
    l.append(el(`<p class="ajs">${H(r[2])}</p>`)); if (!--qol) k(!xt.length, `<p>${tg} / ${x.r.length}${xt.length ? ". " + T(["Адашганингизнинг сабаби ўша қатор остида.", "Причина ошибки указана под строкой.", "Катаңыздын себеби ошол саптын астында."]) : ""}</p>`);
  }));
} });
A.TUR_M = TUR;

/* Битта машқ */
A.mashq = (x, joy, keyin) => {
  const t = TUR[x.t](x); let boldi = false;
  joy.innerHTML = `<div class="mq"><p class="mqu"><span>${H(mavzu(x))}</span><span class="yo">${z("yoq")}</span></p><div class="mqs">${t.s}</div><div class="mqj"></div><div class="mqn" aria-live="polite"></div></div>`;
  t.q($(".mqj", joy), (ok, h) => {
    if (boldi) return; boldi = true; const e = S.m[x.id] || { x: 0 }; S.m[x.id] = { j: ok ? 1 : 0, x: e.x + (ok ? 0 : 1), t: Date.now() }; A.saqla(); A.titra(ok);
    const n = $(".mqn", joy); n.className = "mqn " + (ok ? "tg" : "xt"); n.innerHTML = `<b>${z(ok ? "togri" : "xato")}</b>${h || ""}<button class="tm">${z("keyin")}</button>`; $(".tm", n).onclick = () => keyin(ok); n.scrollIntoView({ block: "nearest", behavior: "smooth" });
  });
};

/* Дарсдаги «Машқлар» варағи: мавзулар */
A.mashqVaraq = (ich, d) => {
  const m = [...new Set(d.mashq.map(x => x.m))];
  ich.innerHTML = `<p class="xr izz">${T(["Бу китобда машқ йўқ, ҳаммасини ўзимиз туздик.", "В этой книге нет упражнений, все составлены нами.", "Бул китепте көнүгүү жок, баарын өзүбүз түздүк."])}</p><ul class="mv">${m.map(k => { const a = d.mashq.filter(x => x.m === k), b = a.filter(x => S.m[x.id] && S.m[x.id].j).length; return `<li><button data-m="${k}"><span>${H(mavzu(a[0]))}</span><span class="nat${b === a.length ? " tl" : ""}">${b} / ${a.length}</span></button></li>`; }).join("")}</ul><button class="tm hm">${T([`Ҳаммаси: ${d.mashq.length} та`, `Все: ${d.mashq.length}`, `Баары: ${d.mashq.length}`])}</button>`;
  $$(".mv button", ich).forEach(b => b.onclick = () => A.bor("mashq", { k: d.k, m: b.dataset.m }));
  $(".hm", ich).onclick = () => A.bor("mashq", { k: d.k });
};
function oyin(joy, sarl, r) {
  let i = 0, tg = 0; const kor = () => {
    joy.innerHTML = `<header class="bosh"><button class="orq" aria-label="${z("orqa")}">‹</button><div><p class="ust">${Math.min(i + 1, r.length)} / ${r.length}</p><h1>${sarl}</h1></div></header><div class="yl"><i style="width:${100 * i / r.length}%"></i></div><div class="mj"></div>`;
    const mj = $(".mj", joy);
    if (i >= r.length) { mj.innerHTML = `<div class="nt"><p class="ntr">${tg} / ${r.length}</p><p>${T(["тўғри жавоб", "верных ответов", "туура жооп"])}</p><button class="tm">${z("orqa")}</button></div>`; $(".tm", mj).onclick = () => A.orqaga(); return; }
    A.mashq(r[i], mj, ok => { tg += ok ? 1 : 0; i++; kor(); scrollTo(0, 0); });
  }; kor();
}
A.sahifa_mashq = (joy, q) => { const d = A.DARS[q.k]; let r = q.x ? d.mashq.filter(x => x.id === q.x) : d.mashq.filter(x => !q.m || x.m === q.m); const yo = r.filter(x => !(S.m[x.id] && S.m[x.id].j)); r = yo.concat(r.filter(x => !yo.includes(x))); oyin(joy, H(q.m || q.x ? mavzu(r[0]) : A.Z.mashqlar), r); };

/* Синов ва хатолар ҳар китобда алоҳида: q.kt — китоб калити, бошқа китобнинг саволи аралашмайди */
const ust = q => q.kt ? `<p class="ust">${H(A.kitob(q.kt).qi)}</p>` : "";
/* Синовлар: тайёр дарслардан аралаш 10 та */
A.sahifa_sinov = (joy, q) => {
  const h = A.tayyor(q.kt), tan = new Set(q.tan || h); q.tan = [...tan];
  joy.innerHTML = `<header class="bosh"><button class="orq" aria-label="${z("orqa")}">‹</button><div>${ust(q)}<h1>${z("sinov")}</h1></div></header><p class="xr izz">${T(["Танланган дарслардан аралаш 10 та савол.", "10 вопросов вперемешку из выбранных уроков.", "Тандалган сабактардан аралаш 10 суроо."])}</p>
    <ul class="mv">${h.map(k => { const b = A.band(k); return `<li><label><input type="checkbox" value="${k}" ${tan.has(k) ? "checked" : ""}><span>${q.kt ? "" : H(A.kitob(k.split("/")[0]).qi) + ", "}${b.d}. ${H(b.n)}</span></label></li>`; }).join("")}</ul><button class="tm">${z("boshla")}</button>`;
  $$("input", joy).forEach(i => i.onchange = () => { i.checked ? tan.add(i.value) : tan.delete(i.value); q.tan = [...tan]; $(".tm", joy).disabled = !tan.size; });
  $(".tm", joy).onclick = () => Promise.all([...tan].map(A.yukla)).then(d => A.bor("sinovda", { r: A.aral(d.flatMap(x => x.mashq)).slice(0, 10) }));
};
A.sahifa_sinovda = (joy, q) => oyin(joy, z("sinov"), q.r);

/* Хатолар таҳлили: мавзу бўйича */
A.sahifa_xato = (joy, q) => {
  const b = Object.values(A.DARS).filter(d => !q.kt || d.k.startsWith(q.kt + "/")).flatMap(d => d.mashq).filter(x => S.m[x.id]), g = {}; b.forEach(x => { const n = mavzu(x), k = n[0]; (g[k] = g[k] || { n, j: 0, xt: 0, r: [] }); g[k].j++; g[k].xt += S.m[x.id].x; if (!S.m[x.id].j) g[k].r.push(x); });
  const m = Object.values(g).filter(x => x.xt).sort((a, c) => c.r.length - a.r.length || c.xt - a.xt);
  joy.innerHTML = `<header class="bosh"><button class="orq" aria-label="${z("orqa")}">‹</button><div>${ust(q)}<h1>${z("xatolar")}</h1></div></header>` + (m.length ? `<p class="xr izz">${T(["Энг кўп адашган мавзулар юқорида.", "Сверху темы, где ошибок больше всего.", "Эң көп жаңылган темалар жогоруда."])}</p><ul class="mv">${m.map((x, i) => `<li><button data-i="${i}" ${x.r.length ? "" : "disabled"}><span>${H(x.n)}<small>${T([`жами хато: ${x.xt}`, `всего ошибок: ${x.xt}`, `бардык ката: ${x.xt}`])}</small></span><span class="nat${x.r.length ? "" : " tl"}">${x.r.length ? T([`${x.r.length} та қайта`, `повторить: ${x.r.length}`, `кайталоо: ${x.r.length}`]) : z("togri")}</span></button></li>`).join("")}</ul>` : `<p class="bosh2">${T(["Ҳали хато йўқ. Машқ ечсангиз, адашган мавзуларингиз шу ерда чиқади.", "Ошибок пока нет. Здесь появятся темы, в которых вы ошиблись.", "Азырынча ката жок. Көнүгүү иштесеңиз, жаңылган темаларыңыз ушул жерде чыгат."])}</p>`);
  $$(".mv button", joy).forEach(b => b.onclick = () => A.bor("sinovda", { r: m[+b.dataset.i].r.slice() }));
};
})();
