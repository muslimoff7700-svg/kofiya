/* Тил, матн, хотира, Telegram, ёрдамчилар */
(function () {
"use strict";
const A = AK;
A.DARS = {}; A.ROYXAT = {};

/* ---------- маълумотни рўйхатга олиш ---------- */
A.royxat = (k, r) => { A.ROYXAT[k] = r; };
A.w = (id, s, l, e, n, q) => Object.assign({ id, s, l, e: typeof e === "string" ? [[s, e]] : e,
  n: (n || "").split(" ").filter(Boolean).map(x => { const [k, t] = x.split(">"); return { k, t }; }), p: "" }, q || {});
A.dars = (kalit, d) => {
  d.k = kalit; d.G = {};
  d.masala.forEach((m, i) => {
    m.i = i; m.misol = m.misol || [];
    m.gap.concat(m.misol).forEach(g => { g.m = i; g.d = kalit; g.W = {}; g.w.forEach(t => { t.g = g.id; g.W[t.id] = t; }); d.G[g.id] = g; });
  });
  d.mashq.forEach(x => { x.d = kalit; x.id = kalit + "#" + xesh([x.t, x.g, x.w, x.x, x.l, x.z, x.n, x.a, x.s && x.s[0]].join("|")); });
  /* es — саволнинг олдинги матни: ўзгарган машқнинг натижаси янги калитга ўтади */
  d.mashq.forEach(x => { if (!x.es) return; const e = kalit + "#" + xesh([x.t, x.g, x.w, x.x, x.l, x.z, x.n, x.a, x.es].join("|")), M = (A.S || {}).m; if (M && M[e] && !M[x.id]) { M[x.id] = M[e]; delete M[e]; } });
  A.DARS[kalit] = d;
};
function xesh(s) { let h = 5381; for (const c of s) h = (h * 33 ^ c.codePointAt(0)) >>> 0; return h.toString(36); }
/* Нишон: "id" ёки "гап:id" */
A.nishon = (g, t) => { const [a, b] = t.includes(":") ? t.split(":") : [g.id, t]; const G = A.DARS[g.d].G[a]; return G && G.W[b] ? { g: G, w: G.W[b] } : null; };

const yuk = {};
A.skript = (src, ok, yoq) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = yoq || ok; document.head.append(s); };
const darsYukla = kalit => A.DARS[kalit] ? Promise.resolve(A.DARS[kalit]) : yuk[kalit] || (yuk[kalit] = new Promise((ok, no) => {
  const [k, d] = kalit.split("/");
  A.skript("data/" + k + "/" + d.padStart(3, "0") + ".js?v=" + A.V, () => A.DARS[kalit] ? ok(A.DARS[kalit]) : no(kalit), () => { delete yuk[kalit]; no(kalit); });
}));
/* Қирғизча: til/ky/umumiy.js ва дарсники. Калит — ўзбекча матннинг ўзи (A.TJ) */
A.TJ = {}; A.tj = o => { Object.assign(A.TJ, o); };
const tjY = {}, tjFayl = f => tjY[f] || (tjY[f] = new Promise(ok => A.skript("til/" + f + ".js?v=" + A.V, () => ok(), () => { tjY[f] = null; ok(); })));
/* Дарс шу тилда борми: йўқ бўлса, ўзбекча чиқади */
A.tilBor = kalit => !A.TIL_DARS[S.til] || A.TIL_DARS[S.til].includes(kalit);
A.tilYukla = kalit => { const t = S.til; return !A.TIL_DARS[t] ? Promise.resolve() : Promise.all([tjFayl(t + "/umumiy")].concat((kalit ? [kalit] : Object.keys(A.DARS)).filter(A.tilBor).map(k => { const [b, d] = k.split("/"); return tjFayl(t + "/" + b + "/" + d.padStart(3, "0")); }))); };
A.yukla = kalit => Promise.all([darsYukla(kalit), A.tilYukla(kalit)]).then(r => r[0]);
A.royxatlar = () => Promise.all(A.KITOB.map(b => A.ROYXAT[b.k] ? 0 : new Promise(ok => A.skript("data/" + b.k + "/royxat.js?v=" + A.V, ok))));
A.darslar = k => (A.ROYXAT[k] || []).filter(x => x.d);
/* kt — китоб калити: берилса, фақат шу китоб дарслари */
A.tayyor = kt => A.KITOB.filter(b => !kt || b.k === kt).flatMap(b => A.darslar(b.k).filter(x => x.t).map(x => b.k + "/" + x.d));
A.hammasi = kt => Promise.all(A.tayyor(kt).map(A.yukla));
A.band = kalit => { const [k, d] = kalit.split("/"); return A.darslar(k).find(x => String(x.d) === d); };
A.kitob = k => A.KITOB.find(b => b.k === k);

/* ---------- хотира ---------- */
const HK = "arkitob.v1";
const S = A.S = { til: "uz", mavzu: "auto", olcham: 30, tezlik: 0.8, h: 1, e: 0, tj: 1, s: {}, m: {}, u: 0 };
const oqi = j => { try { return JSON.parse(j) || {}; } catch (e) { return {}; } };
let yangiQ = true, bulutOq = false; /* yangiQ: бу қурилмада ҳали созлама йўқ; bulutOq: булут ўқиб бўлинди */
function qosh(y, ustun) { /* энг янгиси қолади */
  ["s", "m"].forEach(q => { for (const k in y[q] || {}) if (!S[q][k] || (y[q][k].t || 0) > (S[q][k].t || 0)) S[q][k] = y[q][k]; });
  if (ustun || (y.u || 0) >= S.u) for (const k in y) if (k !== "s" && k !== "m") S[k] = y[k];
}
try { const j = localStorage.getItem(HK); yangiQ = !j; qosh(oqi(j)); } catch (e) { }
let bt;
A.saqla = () => {
  S.u = Date.now(); const j = JSON.stringify(S);
  try { localStorage.setItem(HK, j); } catch (e) { }
  clearTimeout(bt); bt = setTimeout(() => bulut(j), 1500);
};
const CS = () => A.tg && A.tg.isVersionAtLeast && A.tg.isVersionAtLeast("6.9") && A.tg.CloudStorage;
/* Булут: 4000 белгилик бўлаклар. Аввал бўлаклар, охирида сони: ярим ёзилган нусха ўқилмайди */
const BOLAK = 4000;
function bulut(j) {
  const c = CS(); if (!c || !bulutOq) return; /* ўқилмаган булут устига ёзилмайди */
  const a = j.replace(/[\u0080-\uffff]/g, x => "\\u" + x.charCodeAt(0).toString(16).padStart(4, "0")).match(new RegExp(".{1," + BOLAK + "}", "g")) || [];
  const nv = (S_nav = S_nav ? 0 : 1) ? "a" : "b"; let q = a.length, xato = 0;
  a.forEach((x, i) => c.setItem("arkitob_" + nv + i, x, er => { xato += er ? 1 : 0; if (!--q && !xato) c.setItem("arkitob_n", nv + a.length); }));
}
let S_nav = 0;
function buluttan() {
  const c = CS(); if (!c) return;
  c.getItem("arkitob_n", (er, n) => {
    if (er) return; if (!n) { bulutOq = true; return; } S_nav = n[0] === "a" ? 1 : 0;
    const k = Array.from({ length: +n.slice(1) }, (_, i) => "arkitob_" + n[0] + i);
    c.getItems(k, (er2, r) => { if (er2) return; qosh(oqi(k.map(x => r[x] || "").join("")), yangiQ); if (A.tilT) { S.til = A.tilT; S.tl = 1; } /* ҳозиргина танлангани қолади */ bulutOq = true; A.saqla(); A.tilYukla().then(() => { A.korinish(); A.qayta && A.qayta(); }); });
  });
}

/* ---------- Telegram ---------- */
A.skript("https://telegram.org/js/telegram-web-app.js", () => {
  const t = window.Telegram && Telegram.WebApp; if (!t || !t.initData) return;
  A.tg = t; t.ready(); t.expand();
  t.BackButton.onClick(() => A.orqaga());
  t.onEvent("themeChanged", A.korinish);
  A.korinish(); A.tgOrqa && A.tgOrqa(); buluttan();
}, () => { });
A.havola = u => { if (A.tg) A.tg.openLink(u); else window.open(u, "_blank", "noopener"); };
A.titra = ok => { try { A.tg && A.tg.HapticFeedback.notificationOccurred(ok ? "success" : "error"); } catch (e) { } };
A.korinish = () => {
  const r = document.documentElement, tun = S.mavzu === "tun" || (S.mavzu === "auto" && (A.tg ? A.tg.colorScheme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches));
  r.dataset.mavzu = tun ? "tun" : "kun"; r.style.setProperty("--ar", S.olcham + "px");
  r.lang = (A.TILLAR.find(x => x[0] === S.til) || A.TILLAR[0])[2];
  document.title = T(A.NOM.n);
  if (A.tg) try { const f = getComputedStyle(r).getPropertyValue("--fon").trim(); A.tg.setHeaderColor(f); A.tg.setBackgroundColor(f); } catch (e) { }
};
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => A.korinish());

/* ---------- тил ---------- */
const LAT = { а: "a", б: "b", в: "v", г: "g", д: "d", ё: "yo", ж: "j", з: "z", и: "i", й: "y", к: "k", л: "l", м: "m", н: "n", о: "o", п: "p", р: "r", с: "s", т: "t", у: "u", ф: "f", х: "x", ц: "s", ч: "ch", ш: "sh", щ: "sh", ъ: "ʼ", ы: "i", ь: "", э: "e", ю: "yu", я: "ya", ў: "oʻ", қ: "q", ғ: "gʻ", ҳ: "h" };
A.lat = s => s.replace(/[А-Яа-яЁёЎўҚқҒғҲҳ]/g, (c, i) => {
  const k = c.toLowerCase(), o = s[i - 1] || " "; let r = LAT[k];
  if (k === "е") r = /[А-Яа-яЁёЎўҚқҒғҲҳ]/.test(o) && !/[аеёиоуэюяўъьАЕЁИОУЭЮЯЎЪЬ]/.test(o) ? "e" : "ye";
  if (r === undefined) return c;
  if (c === k) return r;
  const kat = /[А-ЯЁЎҚҒҲ]/.test(s[i + 1] || "") ; return kat ? r.toUpperCase() : r.charAt(0).toUpperCase() + r.slice(1);
});
/* Қирғизча: ёнида ёзилгани (js/ даги матнлар), бўлмаса til/ky даги, у ҳам йўқ бўлса ўзбекчаси */
A.ky = x => x[2] || A.TJ[x[0]] || x[0];
const T = A.T = x => x == null ? "" : typeof x === "string" ? x : S.til === "ru" ? x[1] || x[0] : S.til === "ky" ? A.ky(x) : S.til === "lat" ? A.lat(x[0]) : x[0];
/* Русчаси ёзилмаган сўз (AK.UZB китоблариники) ўзакдошлар ва қидирувда фақат ўзбекчада чиқади */
A.tarj = x => x[1] !== "" || S.til === "uz" || S.til === "lat";
const esc = A.esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const AR = "\\u0600-\\u06FF";
/* Кетма-кет арабча сўзлар (، ← = /) битта бўлак: ўнгдан чапга ўқилади */
const ARQ = new RegExp("[" + AR + "](?:[" + AR + " .…←=/]*[" + AR + "…])?", "g");
A.ar = (s, c) => `<bdi class="a${c ? " " + c : ""}" dir="rtl" lang="ar">${esc(s)}</bdi>`;
/* Матн: арабча бўлаклар ажратилади, **қалин**, [манба калити] */
A.H = (x, manbasiz) => esc(T(x)).split(/(\[[a-z]+_[a-z0-9_]+\])/i).map(b => {
  const m = /^\[([a-z]+_[a-z0-9_]+)\]$/i.exec(b);
  if (m) return manbasiz ? "" : A.manbaTugma(m[1]);
  return b.replace(ARQ, z => `<bdi class="a" dir="rtl" lang="ar">${z}</bdi>`).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
}).join("");
A.manbaTugma = k => { const q = A.MN[k], b = A.MK[q.k]; return `<button class="mnb" data-manba="${k}">${esc(T(b.q))}, ${q.b}</button>`; };

const HAR = /[\u064B-\u0652\u0670\u0640]/g, HAR1 = /[\u064B-\u0652\u0670]/;
A.yalang = s => s.replace(/\u0671/g, "ا").replace(HAR, "");
/* Эъроб белгиси: { i: сўздаги ўрни, p: бўлаги, k: бўлакдаги ўрни, h: ҳолати, x: 1 — белги ҳарф }. Мабний сўзда белги йўқ */
A.belgi = t => {
  let bosh = 0;
  for (let p = 0; p < t.e.length; p++) {
    const s = t.e.length > 1 ? t.e[p][0] : t.s, ks = t.e[p][1].split("+"), kb = ks.find(k => A.IR[k].b);
    if (kb) {
      const b = A.IR[kb].b, h = ks.map(k => A.IR[k].h).find(Boolean), L = [...s]; let k, q = p, d = 0;
      const oxirgi = f => { for (let i = L.length - 1; i >= 0; i--) if (f(L[i])) return i; return -1; }, harf = c => /[\u0621-\u063A\u0641-\u064A]/.test(c);
      if (b === "h") k = oxirgi(c => /[\u064B-\u0650\u0652]/.test(c));
      else if (b === "t") k = oxirgi(harf);
      else if (b === "l") { k = oxirgi(c => /[\u064B-\u0650]/.test(c)); while (k > 0 && !harf(L[k])) k--; }
      else if (b === "yy" || (b === "ي" && !s.includes("ي") && t.e[p + 1])) { q = p + 1; d = s.length; k = t.e[q][0].indexOf("ي"); }
      else k = s.lastIndexOf(b);
      return k < 0 ? null : { i: bosh + d + k, p: q, k, h, x: b === "h" ? 0 : 1 };
    }
    bosh += s.length;
  }
  return null;
};
/* Сўзда фақат эъроб белгиси рангли. Арабча ҳарфлар узилмаслиги учун сўз бўлинмайди, устига иккинчи қават қўйилади:
   ҳаракатда — рангли сўз устида ўша ҳаракатсиз қора сўз; ҳарфда — қора сўз устида рангли сўзнинг шу ҳарфга кесилгани (ёнидаги ҳаракатнинг учи бўялмасин деб у олиб ташланади) */
A.bezak = (s, k, b, yal) => {
  const L = [...s]; let e = k + 1; while (b.x && e < L.length && HAR1.test(L[e])) e++;
  const bir = (a, z) => L.slice(a, z).map((c, i) => yal && (b.x || a + i !== k) ? A.yalang(c) : c).join("");
  const o = bir(0, k), m = bir(k, e), y = bir(e);
  /* Amiri: لَمُ каби сўз охирида «мим» шакли ҳаракатга боғлиқ, шунинг учун қора сўз устида рангли сўзнинг ҳаракат турган бурчаги (ebm).
     رِك да ҳарф оралиғи ҳаракатга боғлиқ (ebk). «با» ҳаракатсиз бўлса лигатура бўлиб торайди (ebl), ҳикоя қилинган يَا да ҳам.
     صِحَّ да ҳарф чўзилади (касра ва ташдид учун), ҳаракатлар олинса қисқариб қолади: тўлиқ сўз қўйилади */
  const mim = !b.x && !y && (/[\u0650\u064D]/.test(m) ? /[لك]\u0650\u0651?م$/ : /[لك]([\u064E\u064F\u0652]\u0651?|\u0650\u0651)م$/).test(o), kaf = y[0] === "ك" && /[دذرزو]$/.test(A.yalang(o)) ? " ebk" : /^[\u064B\u064E]$/.test(m) && y === "ا" && /(^|[اأإدذرزو])[بتثنيئ]$/.test(A.yalang(o)) ? " ebl" : "";
  return b.x ? `<span class="eb ebx${y === "ا" && /^[بتثنيئ][\u064B-\u0650]/.test(m) && /(^|[اأإدذرزو])$/.test(A.yalang(o)) ? " ebl" : ""}" data-h="${b.h}" data-u="${esc(/\u0650$/.test(o) && /^[جحخ][\u064B-\u0650]?\u0651/.test(m) ? o + m + y : (L[k] === "ا" && !/ل[\u064B-\u0652]*$/.test(o) ? o : o.replace(/[\u064B-\u0652]+$/, "")) + A.yalang(m) + y)}" data-j="${o.length},${o.length + m.length}">${esc(o + m + y)}</span>`
    : `<span class="eb ${mim ? "ebm" + (m === "\u0650" || m === "\u064D" ? " ebp" : "") : "ebh" + kaf}" data-h="${b.h}" data-u="${esc(mim ? o + m : o + y)}">${esc(o + m + y)}</span>`;
};
/* Ҳарфнинг сўздаги ўрни (em да): шрифт юкланганда бир марта ўлчанади */
const joyi = {}; let shrift;
A.olcha = r => {
  const x = A.$$(".ebx", r); if (!x.length) return;
  shrift = shrift || (document.fonts ? document.fonts.load("100px Amiri", "با").catch(() => { }) : Promise.resolve());
  shrift.then(() => {
    let q = A.$(".olch"); if (!q) { q = A.el('<span class="olch" dir="rtl" lang="ar" aria-hidden="true"></span>'); document.body.append(q); }
    x.forEach(e => {
      const s = e.textContent, kl = s + e.dataset.j;
      if (!joyi[kl]) {
        q.textContent = s; const [a, z] = e.dataset.j.split(",").map(Number), g = document.createRange(); g.setStart(q.firstChild, a); g.setEnd(q.firstChild, z);
        const w = q.getBoundingClientRect(), c = g.getBoundingClientRect();
        joyi[kl] = [a ? (w.right - c.right) / 100 : -.5, z < s.length ? (c.left - w.left) / 100 : -.5].map(n => n.toFixed(3) + "em");
      }
      e.style.setProperty("--o", joyi[kl][0]); e.style.setProperty("--c", joyi[kl][1]);
    });
    q.textContent = "";
  });
};
/* Қидирув ва жавоб солиштириш учун */
A.tekis = s => A.yalang(s).replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/[ؤ]/g, "و").replace(/ئ/g, "ي").replace(/[^\u0621-\u064A ]/g, " ").replace(/ +/g, " ").trim();
A.kir = s => s.toLowerCase().replace(/ҳ/g, "х").replace(/қ/g, "к").replace(/ғ/g, "г").replace(/ў/g, "у").replace(/ё/g, "е").replace(/ө/g, "о").replace(/ү/g, "у").replace(/ң/g, "н").replace(/[ʻʼ'‘’`ъь]/g, "");

/* Арабчани кирилл ёзувида ўқиш (карточкада) */
const UN = { ب: "б", ت: "т", ث: "с", ج: "ж", ح: "ҳ", خ: "х", د: "д", ذ: "з", ر: "р", ز: "з", س: "с", ش: "ш", ص: "с", ض: "з", ط: "т", ظ: "з", ع: "ъ", غ: "ғ", ف: "ф", ق: "қ", ك: "к", ل: "л", م: "м", ن: "н", ه: "ҳ", و: "в", ي: "й", ة: "т" };
const UNR = { ج: "дж", ح: "х", ض: "д", غ: "г", ق: "к", ه: "х" };
const UNK = { ح: "х", غ: "г", ق: "к", ه: "х" };
A.oqil = a => {
  if (/\s/.test(a)) return a.split(/\s+/).map(A.oqil).join(" ");
  const ru = S.til === "ru", ky = S.til === "ky", O = ru ? "а" : ky ? "аа" : "о", h = c => (ru && UNR[c]) || (ky && UNK[c]) || UN[c]; let r = "";
  if (/^الله/.test(A.yalang(a))) return ru ? "Аллах" : T(["Аллоҳ", "", "Аллах"]);
  let s = a, bosh = "";
  if (/^ال(?![\u064B-\u0651])/.test(s)) { const q = s.slice(2).replace(/^\u0652/, ""), m = /^(.)([\u064B-\u0652]*)/.exec(q), sh = m[2].includes("\u0651"); bosh = "а" + (sh ? h(q[0]) : "л") + "-"; s = m[1] + m[2].replace("\u0651", "") + q.slice(m[0].length); }
  const L = [...s];
  for (let i = 0; i < L.length; i++) {
    const c = L[i]; let j = i + 1, m = ""; while (j < L.length && /[\u064B-\u0652\u0670]/.test(L[j])) m += L[j++];
    const old = i ? r : "", v = m.replace("\u0651", "").replace("\u0652", ""), ik = m.includes("\u0651");
    const V = { "\u064E": "а", "\u0650": "и", "\u064F": "у", "\u064B": "ан", "\u064D": "ин", "\u064C": "ун", "\u0670": O };
    const uv = [...v].map(x => V[x] || "").join("").replace("а" + O, O);
    if (c === "آ") r += O;
    else if (c === "ا" || c === "ى") { if (!i) r += uv || (/^ال/.test(s) ? "а" : "и"); else if (!v) { if (/ан$/.test(old)) { } else r = old.replace(/а$/, "") + O; } else r += uv; }
    else if (/[ءأإؤئ]/.test(c)) r += (i ? "ъ" : "") + uv;
    else if (c === "و" && !m && /у$/.test(old)) { if (ky) r += "у"; } /* қирғизчада чўзиқ унли икки ҳарф: аа, ии, уу */
    else if (ky && c === "ي" && !m && /и$/.test(old)) r += "и";
    else r += h(c) + (ik ? h(c) : "") + uv;
    i = j - 1;
  }
  r = bosh + r; return S.til === "lat" ? A.lat(r) : r;
};

/* ---------- DOM ---------- */
A.$ = (s, r) => (r || document).querySelector(s);
A.$$ = (s, r) => [...(r || document).querySelectorAll(s)];
A.el = (h) => { const t = document.createElement("template"); t.innerHTML = h.trim(); return t.content.firstElementChild; };
A.aral = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
let xt; A.xabar = x => { A.$$(".xabar").forEach(e => e.remove()); const e = A.el(`<div class="xabar" role="status">${A.H(x)}</div>`); document.body.append(e); clearTimeout(xt); xt = setTimeout(() => e.remove(), 3200); };
A.kun = () => { const d = new Date(); return Math.floor((d - d.getTimezoneOffset() * 6e4) / 864e5); };

/* ---------- тинглаш ---------- */
const SS = window.speechSynthesis;
A.ayt = (s, tugadi) => {
  if (!SS) { A.xabar(["Бу қурилмада овоз йўқ.", "На этом устройстве нет озвучивания.", "Бул түзмөктө үн жок."]); return false; }
  const ov = SS.getVoices(), v = ov.find(x => /^ar/i.test(x.lang));
  if (ov.length && !v) { A.xabar(["Қурилмада арабча овоз ўрнатилмаган.", "На устройстве не установлен арабский голос.", "Түзмөктө арабча үн орнотулган эмес."]); return false; }
  SS.cancel(); const u = new SpeechSynthesisUtterance(s); u.lang = "ar-SA"; if (v) u.voice = v; u.rate = S.tezlik; u.onend = tugadi || null; SS.speak(u); return true;
};
A.jim = () => SS && SS.cancel();

/* ---------- нусха текшируви ---------- */
A.nusxa = ochilish => A.skript("nusxa.js?t=" + Date.now(), () => {
  const n = window.AK_NUSXA; if (!n || n === A.V) return;
  let bor = null; try { bor = sessionStorage.getItem("arkitob_v"); } catch (e) { bor = n; }
  const yangila = () => { try { sessionStorage.setItem("arkitob_v", n); } catch (e) { } const u = new URL(location.href); u.searchParams.set("v", n); location.replace(u); };
  if (ochilish && bor !== n) return yangila();
  if (!A.$(".yangi")) { const b = A.el(`<button class="yangi">${T(A.Z.yangila)}</button>`); b.onclick = yangila; document.body.append(b); }
}, () => { });
document.addEventListener("visibilitychange", () => { if (!document.hidden) A.nusxa(false); else A.jim(); });

/* ---------- интерфейс сўзлари ---------- */
A.Z = {
  matn: ["Матн", "Текст", "Текст"], lugat: ["Луғат", "Словарь", "Сөздүк"], mashqlar: ["Машқлар", "Упражнения", "Көнүгүүлөр"],
  tingla: ["Тинглаш", "Слушать", "Угуу"], harakat: ["Ҳаракат", "Огласовка", "Харакат"], irob: ["Эъроб", "Иъраб", "Иъраб"], tarjima: ["Таржима", "Перевод", "Котормо"],
  qayd: ["Таъриф қайдлари", "Условия определения", "Аныктаманын кайддары"], misol: ["Мисоллар эъроби билан", "Примеры с иърабом", "Иърабы менен мисалдар"], ixtilof: ["Ихтилоф: ким нима деган", "Разногласие: кто что сказал", "Талаш: ким эмне деген"], chuqur: ["Батафсил", "Подробнее", "Кененирээк"], jadval: ["Жадвал", "Таблица", "Таблица"],
  tahlil: ["Таҳлил: жумлалар ва ўрни", "Разбор: предложения и их место", "Талдоо: жумлалар жана орду"], farq: ["Китобдан фарқлар", "Отличия от книги", "Китептен айырмалары"], boglik: ["Боғлиқ дарслар", "Связанные уроки", "Байланыштуу сабактар"],
  mano: ["Маъно", "Значение", "Мааниси"], nahv: ["Наҳв", "Нахв", "Нахв"], sarf: ["Сарф", "Сарф", "Сарф"],
  koplik: ["Кўплиги", "Множ. число", "Көптүгү"], oqilish: ["Ўқилиши", "Чтение", "Окулушу"], uzakdosh: ["Шу ўзакдан", "Того же корня", "Ушул уңгудан"], uchraydi: ["Матнда учрайди", "Встречается в тексте", "Текстте кездешет"], matnda: ["Матндаги шакли", "Форма в тексте", "Тексттеги формасы"],
  uzak: ["Ўзак", "Корень", "Уңгусу"], vazn: ["Вазн", "Модель", "Вазны"], turi: ["Тури", "Вид", "Түрү"], yasal: ["Ясалиши", "Образование", "Жасалышы"], tus: ["Тусланиши", "Спряжение", "Жакталышы"], mozi: ["Мозий", "Прошедшее", "Мазий"], muz: ["Музореъ", "Мудариъ", "Музари"], amr: ["Амр", "Повеление", "Амр"],
  jumla: ["Жумланинг ўрни", "Место предложения", "Жумланын орду"], ikk: ["Бошқача эъроби", "Другой вариант иъраба", "Башкача иърабы"], bog: ["Боғланиш", "Связи", "Байланышы"], qoida: ["Қоидаси", "Правило", "Эрежеси"], izoh: ["Изоҳ", "Пояснение", "Түшүндүрмө"],
  mahzuf: ["маҳзуф: матнда айтилмаган", "опущено: в тексте не названо", "махзуф: текстте айтылган эмес"], yashirin: ["яширин замир", "скрытое местоимение", "жашыруун замир"],
  kitobda: ["Китобда", "В книге", "Китепте"], ilovada: ["Иловада", "В приложении", "Тиркемеде"], sabab: ["Сабаби", "Причина", "Себеби"],
  manba: ["Манба", "Источник", "Булак"], och: ["Саҳифани очиш", "Открыть страницу", "Баракты ачуу"], yop: ["Ёпиш", "Закрыть", "Жабуу"], orqa: ["Орқага", "Назад", "Артка"],
  yoq: ["китобда йўқ", "нет в книге", "китепте жок"], tekshir: ["Текшириш", "Проверить", "Текшерүү"], keyin: ["Кейингиси", "Далее", "Кийинкиси"], togri: ["Тўғри", "Верно", "Туура"], xato: ["Нотўғри", "Неверно", "Туура эмес"], javob: ["Жавоб", "Ответ", "Жооп"], ochir: ["Ўчириш", "Стереть", "Өчүрүү"],
  tayyorlan: ["ҳали тайёр эмас", "ещё не готов", "азырынча даяр эмес"], davom: ["Давом эттириш", "Продолжить", "Улантуу"], boshla: ["Бошлаш", "Начать", "Баштоо"],
  takror: ["Сўз такрорлаш", "Повторение слов", "Сөз кайталоо"], sinov: ["Синовлар", "Тесты", "Сыноолор"], xatolar: ["Хатолар таҳлили", "Разбор ошибок", "Каталарды талдоо"], qidir: ["Қидириш", "Поиск", "Издөө"], sozlama: ["Созлама", "Настройки", "Жөндөөлөр"],
  til: ["Тил", "Язык", "Тил"], mavzu: ["Мавзу", "Тема", "Тема"], kun: ["Кундузги", "Светлая", "Жарык"], tun: ["Тунги", "Тёмная", "Караңгы"], auto: ["Қурилмадагидек", "Как на устройстве", "Түзмөктөгүдөй"], olcham: ["Арабча ҳарф ўлчами", "Размер арабского шрифта", "Арабча тамганын өлчөмү"], tezlik: ["Ўқиш тезлиги", "Скорость чтения", "Окуу ылдамдыгы"],
  yangila: ["Янги нусха чиқди. Янгилаш", "Вышла новая версия. Обновить", "Жаңы нускасы чыкты. Жаңыртуу"], raf: ["рафъ", "раф", "раф"], nasb: ["насб", "насб", "насб"], jarr: ["жарр", "джарр", "жарр"], jazm: ["жазм", "джазм", "жазм"],
};
A.z = k => T(A.Z[k]);
A.darsN = d => T([`${d}-дарс`, `урок ${d}`, `${d}-сабак`]); A.betN = b => T([`${b}-бет`, `с. ${b}`, `${b}-бет`]);
})();
