/* Маълумот текшируви: node tests/malumot.js */
"use strict";
const fs = require("fs"), path = require("path"), R = path.join(__dirname, "..");
global.window = global; global.AK = { V: "t" }; const A = AK, xato = [], shub = [];
const X = (...a) => xato.push(a.join(" "));
global.document = { documentElement: { dataset: {}, style: { setProperty() { } } }, head: { append() { } }, createElement: () => ({}), addEventListener() { } };
global.matchMedia = () => ({ matches: false, addEventListener() { } }); global.localStorage = { getItem: () => null, setItem() { } };
const yukla = f => (0, eval)(fs.readFileSync(path.join(R, f), "utf8"));
["data/sozlama", "data/kitoblar", "data/lugat", "data/irob", "data/manba", "js/asos"].forEach(f => yukla(f + ".js"));
A.KITOB.forEach(b => { yukla(`data/${b.k}/royxat.js`); A.darslar(b.k).filter(x => x.t).forEach(x => yukla(`data/${b.k}/${String(x.d).padStart(3, "0")}.js`)); });

/* 0. Калит икки марта ёзилса, кейингиси олдингисини билинтирмай ўчиради */
["irob", "lugat", "manba"].forEach(f => fs.readFileSync(path.join(R, `data/${f}.js`), "utf8").split(/^(?=\S.*\{$)/m).forEach(blok => {
  const bor = new Set(); (blok.match(/^  \w+(?=: \{ )/gm) || []).forEach(k => { k = k.trim(); if (bor.has(k)) X(`калит икки марта: data/${f}.js ${k}`); bor.add(k); }); }));

/* 1. Ҳамма матнлар: русчаси бор, аралаш ҳарф йўқ, манба калитлари бор */
const KR = "А-Яа-яЁёЎўҚқҒғҲҳӨөҮүҢң", LT = "A-Za-z", ARB = "\\u0621-\\u0652\\u0670";
const aralash = [new RegExp(`[${KR}][${LT}]|[${LT}][${KR}]`), new RegExp(`[${ARB}][${KR}${LT}]|[${KR}${LT}][${ARB}]`)];
/* A.UZB китоблари ҳозирча фақат ўзбекча: уларнинг дарси, рўйхати ва фақат ўшаларда ишлатилган луғат, эъроб, иқтибосда таржима сўралмайди */
/* матндаги манба калитлари: [калит] ва "калит"; ҳар калитни матндан алоҳида қидиришдан анча тез */
const mnKal = s => new Set((s.match(/\[\w+(?=\])|"\w+(?=")/g) || []).map(x => x.slice(1)).filter(k => Object.hasOwn(A.MN, k)));
const BOSHQA = { LG: new Set(), IR: new Set(), MN: new Set() }, uzbK = k => A.UZB.includes(k);
Object.values(A.DARS).filter(d => !uzbK(d.k.split("/")[0])).forEach(d => { Object.values(d.G).forEach(g => g.w.forEach(t => { if (t.l) BOSHQA.LG.add(t.l); t.e.concat((t.ikk || []).map(i => [i.a, i.e])).forEach(p => p[1].split("+").forEach(k => { BOSHQA.IR.add(k); if (A.IR[k]) BOSHQA.LG.add(A.IR[k].l); })); }));
  const s = JSON.stringify({ ...d, G: 0 }); mnKal(s).forEach(k => BOSHQA.MN.add(k)); d.mashq.forEach(x => { if (x.l) BOSHQA.LG.add(x.l); if (x.t === "yod") x.v.forEach(l => BOSHQA.LG.add(l)); }); });
const uzbYol = y => { const [a, b] = y.split("."); return uzbK(a.split("/")[0]) || (a === "ROYXAT" && uzbK(b)) || (BOSHQA[a] ? !BOSHQA[a].has(b) : false); };
let juft = 0; const arab = {};
function kez(o, yol) {
  if (o == null) return;
  if (typeof o === "string") {
    const s = o.replace(/\[[a-z]+_[a-z0-9_]+\]/gi, m => { const k = m.slice(1, -1); if (!A.MN[k]) X("манба калити йўқ:", k, yol); return " "; }).replace(/https?:\S+/g, "");
    aralash.forEach(r => { const m = r.exec(s); if (m) X("аралаш ҳарф:", yol, "…" + s.slice(Math.max(0, m.index - 12), m.index + 14)); });
    if (!/\.(h|q|n|r|w|id|k)$|\.tz\./.test(yol)) (s.match(/[\u0621-\u0652\u0670]+/g) || []).forEach(w => { const y = A.yalang(w); if (/[\u064B-\u0652]/.test(w)) (arab[y] = arab[y] || {})[w] = yol; });
    return;
  }
  if (typeof o !== "object") return;
  if (Array.isArray(o) && (o.length === 2 || o.length === 3) && o.every(x => typeof x === "string") && /[а-яўқғҳ]/i.test(o[0])) { juft++; if (!o[1]) { if (!uzbYol(yol)) X("русчаси йўқ:", yol, o[0]); return; } if (o[0] === o[1] && !/^(—|[\u0600-\u06FF\s]+|мабний|насб|сарф)$/i.test(o[0]) && o[0].length > 14) shub.push("ўзбекча = русча: " + o[0]); if (/[ўқғҳ]/i.test(o[1])) X("русчада ўзбекча ҳарф:", yol, o[1]); if (/[ыщ]/i.test(o[0])) X("ўзбекчада русча ҳарф:", yol, o[0]); }
  if (o.g && o.W) return;
  for (const k in o) if (!["G", "W", "d"].includes(k)) kez(o[k], yol + "." + k);
}
const oddiy = d => ({ ...d, G: 0 });
kez(A.LG, "LG"); kez(A.IR, "IR"); kez(A.BG, "BG"); kez(A.JM, "JM"); kez(A.TUR, "TUR"); kez(A.MK, "MK"); kez(A.Z, "Z"); kez(A.ROYXAT, "ROYXAT"); kez(A.MAVZU, "MAVZU"); kez(A.KITOB, "KITOB");
for (const k in A.MN) { if (!A.MK[A.MN[k].k]) X("китоб йўқ:", k); kez(A.MN[k].t, "MN." + k); if (/[﴿﴾]|تعالى/.test(A.MN[k].ar)) X("иқтибосда оят:", k); }
Object.values(A.DARS).forEach(d => kez(oddiy(d), d.k));

/* 1г. Қирғизча: интерфейс сўзлари ва TIL_DARS даги дарсларда чиқадиган ҳамма матннинг таржимаси бор; арабчаси, манбаси, рақамлари асли билан бир хил */
{ const HAMMA = new Set(), jf = o => Array.isArray(o) && o.length === 2 && o.every(x => typeof x === "string") && /[а-яўқғҳ]/i.test(o[0]);
  const yig = (o, f, kor = new Set()) => { if (!o || typeof o !== "object" || kor.has(o)) return; kor.add(o); if (jf(o)) return f(o[0]); for (const k in o) if (k !== "G" && k !== "W") yig(o[k], f, kor); };
  [A.LG, A.IR, A.BG, A.JM, A.TUR, A.MK, A.MN, A.ROYXAT, A.MAVZU, A.KITOB, A.NOM, A.DARS].forEach(o => yig(o, s => HAMMA.add(s)));
  for (const k in A.Z) if (!A.Z[k][2]) X("қирғизчаси йўқ (A.Z):", k);
  fs.readdirSync(path.join(R, "js")).forEach(f => (fs.readFileSync(path.join(R, "js", f), "utf8").match(/\b(?:T|A\.xabar)\(\["(?:[^"\\]|\\.)*", "(?:[^"\\]|\\.)*"\]\)/g) || []).forEach(m => X("қирғизчаси йўқ:", "js/" + f, m)));
  for (const til in A.TIL_DARS) {
    /* дарс ёлғиз очилганда фақат umumiy.js ва ўз файли юкланади: бошқа дарснинг файлидаги матн унда чиқмайди */
    yukla(`til/${til}/umumiy.js`); const UM = new Set(Object.keys(A.TJ)), OZ = {};
    A.TIL_DARS[til].forEach(k => { const [b, d] = k.split("/"), bor = A.tj; OZ[k] = new Set(); A.tj = o => { Object.keys(o).forEach(s => OZ[k].add(s)); bor(o); }; yukla(`til/${til}/${b}/${d.padStart(3, "0")}.js`); A.tj = bor; });
    [A.LG, A.IR, A.BG, A.JM, A.TUR, A.MK, A.MN, A.ROYXAT, A.MAVZU, A.KITOB, A.NOM].forEach(o => yig(o, s => { if (A.TJ[s] && !UM.has(s)) X("умумий матн, umumiy.js га кўчиринг (" + til + "):", s); }));
    A.TIL_DARS[til].forEach(k => yig({ ...A.DARS[k], G: 0 }, s => { if (A.TJ[s] && !UM.has(s) && !OZ[k].has(s)) X("бошқа дарснинг файлида, umumiy.js га кўчиринг (" + k + "):", s); }));
    const kerak = new Set(), Q = o => yig(o, s => kerak.add(s)); [A.NOM, A.MAVZU, A.KITOB, A.ROYXAT, A.TUR].forEach(Q);
    A.TIL_DARS[til].forEach(k => { const d = A.DARS[k], lg = new Set(), bg = new Set(["rj"]), ir = p => p.split("+").forEach(e => { Q(A.IR[e]); lg.add(A.IR[e].l); }); Q({ ...d, G: 0 });
      Object.values(d.G).forEach(g => { g.j.forEach(j => Q(A.JM[j[1]])); g.w.forEach(t => { lg.add(t.l); t.e.forEach(p => ir(p[1])); t.n.forEach(n => bg.add(n.k)); (t.ikk || []).forEach(i => { ir(i.e); if (i.n) bg.add(i.n.split(">")[0]); }); }); });
      bg.forEach(b => Q(A.BG[b])); d.mashq.forEach(x => { if (x.l) lg.add(x.l); if (x.t === "yod") x.v.forEach(l => lg.add(l)); });
      [...lg].filter(Boolean).forEach(l => { Q(A.LG[l]); if (A.LG[l].r) Object.values(A.LG).forEach(y => { if (y.r === A.LG[l].r) Q(y.m); }); });
      const s = JSON.stringify({ ...d, G: 0 }); mnKal(s).forEach(m => { Q(A.MN[m].t); Q(A.MK[A.MN[m].k]); }); });
    const uzb = new Set(); [["LG", A.LG], ["IR", A.IR], ["MN", A.MN]].forEach(([n, o]) => Object.keys(o).forEach(k => { if (!BOSHQA[n].has(k)) yig(o[k], s => uzb.add(s)); })); A.UZB.forEach(b => yig(A.ROYXAT[b], s => uzb.add(s)));
    kerak.forEach(s => { if (!A.TJ[s] && !uzb.has(s)) X("таржимаси йўқ (" + til + "):", s); });
    const teng = r => s => (s.match(r) || []).sort().join(" "), QR = [teng(/[\u0600-\u06FF]+/g), teng(/\[[a-z]+_[a-z0-9_]+\]/gi), teng(/\d+/g), teng(/\*\*|→/g)];
    for (const s in A.TJ) { if (!HAMMA.has(s)) X("эскирган калит (" + til + "):", s); if (QR.some(q => q(s) !== q(A.TJ[s]))) X("асли билан фарқи бор (" + til + "):", s, "\n   ", A.TJ[s]); const m = /[ўқғҳ]/i.exec(A.TJ[s]); if (m) X("қирғизчада ўзбекча ҳарф:", A.TJ[s]); kez(A.TJ[s], "til." + til); }
    console.log(`Таржима ${til}: дарс ${A.TIL_DARS[til].length}, матн ${Object.keys(A.TJ).length}`);
  } }

/* 1в. Арабча кетма-кетлик ўнгдан: санаш «،», ўзгариш «←» билан; рафъ–насб–жарр жадвали o: 1 */
{ const AH = "[\\u0600-\\u06FF]", YON = [new RegExp(AH + "\\**\\s*[,→]\\s*\\**" + AH), new RegExp("،[^,;:.()А-яЎўҚқҒғҲҳ]* (ва|ҳамда|ёки|и|или) " + AH)], kor = new Set();
  const yur = (o, yol) => { if (typeof o === "string") { if (!/[А-я]/.test(o) && !/[,→]/.test(o)) return; YON.forEach(r => { const m = r.exec(o); if (m) X("арабча кетма-кетлик чапдан:", yol, "…" + o.slice(Math.max(0, m.index - 12), m.index + 24)); }); } else if (o && typeof o === "object" && !kor.has(o)) { kor.add(o); for (const k in o) yur(o[k], yol + "." + k); } };
  ["LG", "IR", "BG", "JM", "MN", "ROYXAT", "KITOB", "DARS"].forEach(k => yur(A[k], k));
  Object.values(A.DARS).forEach(d => d.masala.forEach((m, i) => { if (m.jadval && !m.jadval.o && ["рафъ", "насб", "жарр"].filter(h => m.jadval.b.some(x => x[0].includes(h))).length > 1) X("жадвал ўнгдан бошланмаган (o: 1):", d.k, i + 1); })); }

/* 1а. Ҳар масалада шарҳ бор */
Object.values(A.DARS).forEach(d => d.masala.forEach((m, i) => { if (!m.sharh || !m.sharh.length) X("шарҳ йўқ:", d.k || "", i + 1, m.n[0]); }));
/* 1а2. Кўргазма: тури маълум, сарлавҳаси бор, «осон» мисолнинг устунлари тўла */
Object.values(A.DARS).forEach(d => d.masala.forEach((m, i) => (m.kz || []).forEach((k, n) => { const J = d.k + " " + (i + 1) + " kz" + n; if (!["doira", "daraxt", "qadam", "oson", "jadval", "kvadrat"].includes(k.t)) X("кўргазма тури:", J, k.t); if (!k.s) X("кўргазма сарлавҳаси йўқ:", J); if (k.t === "oson" && k.q.some(q => q.length !== k.b.length + 1)) X("осон мисол устунлари:", J); })));
/* 1б. Ихтилофда ҳар қавлнинг манбаси бор */
Object.values(A.DARS).forEach(d => d.masala.forEach((m, i) => (m.ixtilof || []).forEach(x => x.q.forEach(q => { if (!A.MN[q[2]]) X("ихтилофда манба йўқ:", d.k || d.kalit || "", i + 1, q[0][0]); }))));

/* 2. Токенлар, нишонлар */
const son = {}; let tok = 0, rang = 0; const ish = new Set();
Object.values(A.DARS).forEach(d => Object.values(d.G).forEach(g => {
  const jo = g.d + " " + g.id;
  if (new Set(g.w.map(t => t.id)).size !== g.w.length) X("такрор id:", jo);
  g.j.forEach(j => { if (!A.JM[j[1]]) X("жумла тури йўқ:", jo, j[1]); });
  const nechta = new Set(g.w.map(t => t.j || 0)); g.j.forEach((j, i) => { if (!nechta.has(i)) X("жумлада сўз йўқ:", jo, i); });
  g.w.forEach(t => {
    tok++; const T = jo + ":" + t.id;
    if (t.l && !A.LG[t.l]) X("луғат калити йўқ:", T, t.l); if (!t.l && !t.e.some(p => (A.IR[p[1].split("+")[0]] || {}).l)) X("луғатсиз:", T);
    if (!g.j[t.j || 0]) X("жумла рақами:", T);
    if (t.e.map(p => p[0]).join("").replace(/ال?ـ/g, "") !== t.s && A.yalang(t.e.map(p => p[0]).join("")) !== A.yalang(t.s)) X("бўлаклар сўзга тенг эмас:", T);
    if (t.e.length > 1 && t.e.map(p => p[0]).join("") !== t.s) X("бўлак ҳаракати:", T, t.e.map(p => p[0]).join(""), t.s);
    /* замирнинг ҳаракати ва ўрни эъробига мос бўлсин: لَكِنَّهُ даги هُ «сукунга мабний» эмас */
    t.e.forEach(([s, k], i) => { if (!/^z_/.test(k) || !A.IR[k]) return; const a = A.IR[k].a, h = { "هُ": "الضَّمِّ", "هِ": "الْكَسْرِ", "هَا": "السُّكُونِ" }[s], q = (a.match(/«(ه[^»]+)»/) || [])[1], o = i && t.e[i - 1][1].split("+"), jr = o && /حَرْفُ جَرٍّ/.test((A.IR[o[0]] || {}).a);
      if ((h && /مَبْنِيٌّ عَلَى/.test(a) && !a.includes("عَلَى " + h)) || (q && /^ه[ُِ]/.test(s) && q[1] !== s[1]) || (o && o.includes("muz") && !/مُضَافٌ إِلَيْهِ|اسْمُ/.test(a)) || (jr && /مُضَافٌ إِلَيْهِ/.test(a))) X("замир эъроби мос эмас:", T, s, k); });
    const E = t.e.concat((t.ikk || []).map(i => [i.a, i.e])); E.forEach(p => p[1].split("+").forEach(k => { ish.add(k); if (!A.IR[k]) X("эъроб калити йўқ:", T, k); else if (A.IR[k].l && !A.LG[A.IR[k].l]) X("эъроб → луғат:", k); }));
    t.n.concat((t.ikk || []).filter(i => i.n).map(i => ({ k: i.n.split(">")[0], t: i.n.split(">")[1] }))).forEach(n => { son[n.k] = (son[n.k] || 0) + 1; if (!A.BG[n.k]) X("боғланиш тури:", T, n.k); const q = A.nishon(g, n.t); if (!q) X("нишон йўқ:", T, n.t); else if (q.w === t) X("ўзига боғланган:", T); });
    /* вазифаси боғланишни талаб қилади */
    const TAL = { ism_lk: "ii", fz_lj: "jr", kullama_z: "zf", is_kn: "ik", huno_z: "zf", xab_lz: "xl", z_xb: "xb", xabi2: "xi", mo_an: "jr", mv_njf: "nt", mf_z: "mf", hk_nf: "nf", ms_bi: "bd", ms_xk: "xk", hk_jk: "jr", mo_nfj: "nf", xabq: "xb", fz_jt: "jv", fz_js: "jz", fz_jn: "jz", hk_mff: "fo", mo_ila: "mj", hk_jl: "jr", is_xl: "xk", ms_mf: "mf", li_jh: "jr", hatta_j: "jr", kay_n: "jr", fz_ht: "ns", fz_nka: "ns", fz_ni: "ns", fz_nl: "ns", ma_mz: "zf", gayr_d: "mt", anna_mi: "mi", sh_mt: "zf", mrk_x: "xk", hk_rx: "mt", fmjv: "jv", ams: "zf", mt_jx: "mt", hk_mi: "mi", fz_jv: "jv", hk_jr: "mj", hk_tr: "mt", hk_x: "xb", is_ld: "il", mrk_mn: "mt", mrk_mf: "mf", mrk_mi: "mi", mrk_h: "mj", mt_rx: "mt", hk_mj: "mt", hk_mx: "mt", hk_mt: "mt", hk_mf: "mf", mt_jd: "mt", kn_td: "mt", kn_fk: "fo", kn_tk: "mt", kn_tj: "mt", kn_tjf: "mt", kn_is: "mi", kn_x: "xb", kn_ts: "mt", kn_tf: "mt", xabk2: "xk", kam_mm: "mm", kam_xm: "xb", kam_z: "zf", is_fk: "fo", mn_ks: "md", mo_ms: "ms", mrk_m: "mt", mt_jk: "mt", z_jnn: "nf", mv_xb: "xb", z_jni: "nf", mo_mtn: "mt", kaza_j: "mj", y_shk: "ik", iyya_b: "mf", iyya_2: "mf", iyya_ms: "mf", iyya_mt: "mt", z_fas: "fo", z_ism: "im", mo_b: "jr", an_mi: "mi", ab_r: "by", tv_r: "tk", tv_mn: "tk", tv_mj: "tk", z_tkat: "tk", xabm_z: "xm", ms_mi: "mi", is_ntj: "nt", fz_jj: "jv", z_jhu: "rj", mfmh: "my", is_mfl: "mf", zfd_m: "zf", ma_if: "mf", fz_zk: "jz", is_ann: "ia", tv_mr: "tk", mfl: "ml", iyya_m: "mf", mo_fo: "fo", fmjz: "jv", xab: "xb", xabm: "xb", xabh: "", fo: "fo", nf: "nf", mf: "mf", mm: "mm", tm: "tm", mi: "mi", mj: "mj|jr", nt_r: "nt", nt_j: "nt", nt2_j: "nt", bd_j: "bd", mt_r: "mt", mt_n: "mt", mt_j: "mt", fz_n: "ns", fz_z: "jz", fz_mt: "mt", y_fo: "fo", mo_j: "mj|jr", y_fov: "fo", y_nf: "nf", mo_x: "xb", mv_nt: "nt", is_f: "fo", is_h: "fo", z_ik: "rj", z_id: "rj", z_is: "rj", ms_x: "xb", ms_xa: "xa", bi: "jr|nf", li: "jr", jar: "jr", jarf: "jr", z_jk: "rj", z_js: "rj", z_mub: "rj", nt2_r: "nt", zf: "zf", fz_l: "jr", li_t: "jr", ka: "jr", is_mh: "", hol: "hl", xab2: "xb", bd_r: "bd", zfm: "zf", zft: "zf", iza_z: "zf", mst: "ms", isk: "ik", y_is: "ik", xabk: "xk", xabi: "xi", is_l: "il", xabl: "xl", fo_k: "fo", fz_nk: "ns", fz_zm: "jz", mo_l: "jr", mo_f: "mf", is_l1: "jr", is_s: "mj", z_anu: "rj", z_mubs: "rj", fa_j: "jv|xb|rj", anna_m: "mj", jark: "jr", z_jd: "rj", z_jh: "rj", nt_n: "nt", z_anf: "rj", foh: "fo", z_ali: "rj", z_hmf: "rj", illa_sh: "", fz_nm: "mt", ms_ms: "ms", mfh: "mf", z_tk: "tk", fz_nj: "ns", la_jr: "jr", fo_sd: "fo", fsht: "", fmj: "", ma_ib: "nt", la_ib: "", fa_x: "", anna_x: "xb", mo_al: "mj", is_mb: "", is_mz: "", ayn_x: "zf", z_hm: "rj", iza_f: "", lavla: "", la_jv: "", la_qs: "", kaza_f: "fo", kaza_m: "mf", ism_i: "ii", is_lm: "il", xab_l: "xl", xab_l2: "xl", ism_m: "im", xab_m: "xm", ism_h: "im", xab_h: "xm", z_jhm: "rj", is_mi: "mi", mv_nj: "nt", z_vof: "", mo_mi: "mi", mo_mm: "", z_mfk: "", zfd: "zf", tv_n: "tk", mf_2: "mf", mm: "mm" };
    t.e.forEach(p => p[1].split("+").forEach(k => { const q = TAL[k]; if (q && !(q === "rj" && t.ix && /\(\d+-дарс\)|матнда айтилмаган/.test(t.ix[0])) /* замир бошқа дарсдаги сўзга қайтса, изоҳида «(4-дарс)» ёзилади */ && !t.n.some(n => q.split("|").includes(n.k))) X("боғланиш керак:", T, k, "→", q); }));
    /* рафъ/насб/жарр ҳаракати матнга мосми */
    const pr = t.e.find(p => /\+?(r1|n1|j1)(\+|$)/.test(p[1])); if (pr) { const h = /(^|\+)(r1|n1|j1)(\+|$)/.exec(pr[1])[2], ox = (pr[0].match(/[\u064B-\u0650]/g) || []).pop(), ku = { r1: "\u064F\u064C", n1: "\u064E\u064B", j1: "\u0650\u064D" }[h]; if (!ku.includes(ox)) X("белги ҳаракатга мос эмас:", T, pr[0], h); }
    /* эъроб белгисининг ўрни: ҳар мўърабда бор, ҳолати маълум, замирга тушмайди */
    const bl = A.belgi(t), kb = t.e.flatMap(p => p[1].split("+")).find(k => A.IR[k] && /عَلَامَةُ/.test(A.IR[k].a)); if (kb && !A.IR[kb].b) X("эъробда b йўқ:", kb);
    if (!!kb !== !!bl) X("эъроб белгисининг ўрни топилмади:", T, t.s, kb || ""); if (bl) { rang++; if (!/^[rnjz]$/.test(bl.h || "")) X("белгининг ҳолати йўқ:", T, t.s); if (t.e.length === 1 && !bl.x && /[\u064F\u064E\u0650]هُ$/.test(t.s) && !/ه$/.test(A.yalang((A.LG[t.l] || {}).a || ""))) X("замир алоҳида бўлак эмас:", T, t.s); }
    /* наът ва бадал ҳолати мавсуфга мос */
    t.n.filter(n => ["nt", "bd", "mt"].includes(n.k)).forEach(n => { const q = A.nishon(g, n.t); if (!q) return; const hh = w => { if (w.e.some(p => /مِنْ مَحَلِّ مَا قَبْلَهُ|عَلَى مَحَلِّ اسْمِ|عَلَى الضَّمِيرِ قَبْلَهُ/.test((A.IR[p[1].split("+")[0]] || {}).a))) return []; /* маҳаллига қараб бадал: лафзи билан солиштирилмайди */ if (w.e.some(p => (n.k === "nt" ? /^فِعْلٌ/ : /^فِعْلٌ مَاضٍ/).test((A.IR[p[1].split("+")[0]] || {}).a))) return []; /* мозий феълда ҳолат йўқ, ундаги замирники ҳисобга олинмайди */ const o = w.e.map(p => p[1].split("+").map(k => A.IR[k] && A.IR[k].h).filter(Boolean)[0]).filter(Boolean); return o; }; const a = hh(t), b = hh(q.w); if (a.length && b.length && !a.some(x => b.includes(x)) ) X("ҳолати мос эмас:", T, "→", n.t, a, b); });
  });
}));
Object.keys(A.IR).forEach(k => { if (!ish.has(k)) shub.push("ишлатилмаган эъроб: " + k); if (A.IR[k].q && !A.band(A.IR[k].q)) X("қоида дарси йўқ:", k); });
const ishL = new Set(); Object.values(A.DARS).forEach(d => Object.values(d.G).forEach(g => g.w.forEach(t => { ishL.add(t.l); t.e.forEach(p => p[1].split("+").forEach(k => A.IR[k] && ishL.add(A.IR[k].l))); }))); Object.keys(A.LG).forEach(k => { if (!ishL.has(k)) shub.push("ишлатилмаган сўз: " + k); if (!A.TUR[A.LG[k].t]) X("сўз тури:", k); });
Object.values(A.DARS).forEach(d => d.boglik.forEach(k => { if (!A.band(k)) X("боғлиқ дарс йўқ:", k); }));
{ const s = JSON.stringify(Object.values(A.DARS).map(d => ({ ...d, G: 0, mashq: 0, masala: d.masala.map(m => ({ ...m })) }))) + JSON.stringify(Object.values(A.DARS).flatMap(d => d.masala)); const soz = new Set(s.match(/\w+/g)); Object.keys(A.MN).forEach(k => { if (!soz.has(k) && !s.includes(k)) shub.push("ишлатилмаган иқтибос: " + k); }); }

/* 3. Вазн: ўзак ҳарфлари ва тусланиш сони */
for (const k in A.LG) { const l = A.LG[k]; if (l.tz && (l.tz.m.split(" ").length !== 14 || l.tz.z.split(" ").length !== 14 || l.tz.a.split(" ").length !== 5)) X("тусланиш сони:", k); }

/* 4. Матн манбага тенг (ҳаракатсиз) */
A.KITOB.forEach(b => { const f = path.join(R, "docs/manba", b.k + ".json"); if (!fs.existsSync(f)) return X("манба файли йўқ:", b.k); const M = JSON.parse(fs.readFileSync(f, "utf8")).dars;
  /* қавслар ноширники: улар иловада кўрсатилмайди */
  const sof = s => A.yalang(s).replace(/(^|\s)([وفك]) ?\(/g, "$1$2").replace(/[()]/g, "").replace(/\s+/g, " ").replace(/ ([،؛:.])/g, "$1").trim();
  A.darslar(b.k).filter(x => x.t).forEach(x => { const d = A.DARS[b.k + "/" + x.d], m = M.find(y => y.id === x.d); if (d.masala.length !== m.masala.length) X("масалалар сони:", d.k); d.masala.forEach((q, i) => { let bz = sof(q.gap.map(g => g.w.filter(t => !t.mz).map(t => t.s + t.p).join(" ")).join(" ")), as = sof(m.masala[i].t); (d.tuz || []).forEach(([e, y]) => { as = as.replace(e, y); }); if (bz !== as) { let n = 0; while (bz[n] === as[n]) n++; X("матн фарқ қилади:", d.k, i + 1, "\n   илова:", bz.slice(Math.max(0, n - 15), n + 25), "\n   манба:", as.slice(Math.max(0, n - 15), n + 25)); } if (q.n[0] !== m.masala[i].uz) X("масала номи:", d.k, i + 1); }); }); });

/* أَنَّ масдарининг ўрни калитнинг ўзида: «anna» (лом билан жарр) ёнига «ms_…» қўшилса, икки ўрин чиқади */
Object.values(A.DARS).forEach(d => Object.values(d.G).forEach(g => g.w.forEach(t => { if (/"anna\w*\+ms_/.test(JSON.stringify(t))) X("масдарнинг ўрни икки марта (anna_mst каби калит керак):", d.k, g.id + ":" + t.id); })));

/* 5. Машқлар */
let msh = 0; const idlar = new Set();
Object.values(A.DARS).forEach(d => d.mashq.forEach((x, i) => { msh++; const J = d.k + " машқ " + (i + 1); if (idlar.has(x.id)) X("такрор машқ id:", J); idlar.add(x.id);
  if (!((d.mavzu || {})[x.m] || A.MAVZU[x.m])) X("мавзу йўқ:", J, x.m); const g = x.g && d.G[x.g]; if (x.g && !g) X("гап йўқ:", J);
  if (x.v && (x.t === "var" || x.t === "xato")) { if (x.v.filter(v => v[1] === 1).length !== 1) X("тўғри жавоб битта эмас:", J); x.v.forEach(v => { if (v[1] !== 1 && !(Array.isArray(v[1]) && v[1][0] && (v[1][1] || uzbYol(J)))) X("сабаб йўқ:", J, v[0]); }); const u = x.v.map(v => JSON.stringify(v[0])); if (new Set(u).size !== u.length) X("такрор вариант:", J); }
  if (x.t === "har" && x.a.some(a => a.replace(/[^\u0621-\u064A]/g, "").length > 8)) X("ҳаракат машқида сўз узун (390px га сиғмайди, кўпи 8 ҳарф):", J);
  if (x.t === "omil") { if (g.w.filter(t => !t.mz).length < 4) X("омил машқида танлов кам:", J); if (!g.W[x.w] || !x.x.every(k => g.W[k])) X("омил машқи:", J); else if (!x.x.some(k => !g.W[k].mz)) X("омил машқининг жавоби матнда кўринмайди (маҳзуф):", J); else if (!g.W[x.w].n.some(n => x.x.includes(n.t))) X("омил боғланишга мос эмас:", J); }
  if (x.t === "yod") { const t = g.W[x.w]; if (!t) X("ёд машқи:", J); x.v.forEach(l => { if (!A.LG[l]) X("ёд варианти:", J, l); if (l === (t && t.l)) X("ёд варианти тўғри жавоб билан бир хил:", J); }); }
  if (x.t === "davom" && (!x.v.includes(x.x) || !x.v.every(k => d.G[k]))) X("давом машқи:", J);
  if (x.t === "ajrat") { x.r.forEach(r => { if (!x.q[r[1]]) X("ажратиш тоифаси:", J, r[0]); if (!(Array.isArray(r[2]) && r[2][0] && (r[2][1] || uzbYol(J)))) X("сабаб йўқ:", J, r[0]); }); if (new Set(x.r.map(r => r[1])).size < 2) X("ажратишда битта тоифа:", J); if (new Set(x.r.map(r => JSON.stringify(r[0]))).size !== x.r.length) X("ажратишда такрор:", J); }
  if (x.t === "xato" && (x.r.length !== x.w.length || x.v.some(v => v[0] === x.w[x.x]))) X("хато машқи:", J);
  if (x.t === "tus") { const f = (A.LG[x.l].tz || {})[x.z]; if (!f || !f.split(" ")[x.n]) X("туслаш машқи:", J); else if (new Set(f.split(" ")).size < 4) X("туслаш варианти кам:", J); }
})); 

/* 6. Бир сўз — бир хил ҳаракат: охирги ҳаракатдан бошқа фарқлар кўрсатилади */
const RUX = JSON.parse(fs.readFileSync(path.join(__dirname, "ikki-harakat.json"), "utf8"));
for (const y in arab) { const v = [...new Set(Object.keys(arab[y]).map(w => w.replace(/[\u064B-\u0650\u0652]+$/, "").replace(/[\u064B\u064D\u064C\u064E\u064F\u0650\u0652]+(\u0651?)$/, "$1")))]; if (v.length > 1 && !RUX[y]) X("бир сўз, икки ҳаракат:", y, v.join(" / "), "—", Object.values(arab[y]).slice(0, 3).join(", ")); }

console.log(`Дарс ${Object.keys(A.DARS).length}, сўз ${tok}, луғат ${Object.keys(A.LG).length}, эъроб ${Object.keys(A.IR).length}, иқтибос ${Object.keys(A.MN).length}, машқ ${msh}, икки тилли матн ${juft}`);
console.log("Нишонлар " + Object.values(son).reduce((a, b) => a + b, 0) + ": " + Object.entries(son).map(([k, v]) => k + " " + v).join(", "));
if (process.argv[2] === "-s") shub.forEach(s => console.log("  ?", s));
xato.forEach(s => console.log("  ✗", s)); console.log(xato.length ? `ХАТО: ${xato.length}` : "Маълумот: ҳаммаси жойида"); process.exit(xato.length ? 1 : 0);
