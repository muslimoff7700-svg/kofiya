/* Экран текшируви: node tests/ekran.js [скриншот папкаси]. DARS="isoguji/1[2-7]" — фақат шу дарслар (тузатгандан кейин тез қайта текшириш учун). 390px, telegram.org блокланган */
"use strict";
const { chromium } = require("playwright"), path = require("path"), fs = require("fs"), http = require("http");
const R = path.join(__dirname, ".."), sur = process.argv[2]; if (sur) fs.mkdirSync(sur, { recursive: true });
const TP = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".woff2": "font/woff2" };
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split("?")[0]), f = path.join(R, u === "/" ? "index.html" : u); if (!f.startsWith(R) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { "content-type": TP[path.extname(f)] || "text/plain" }); fs.createReadStream(f).pipe(r); });
const xato = []; const X = s => { xato.push(s); };
(async () => {
  await new Promise(o => srv.listen(0, o)); const uy = `http://localhost:${srv.address().port}/`;
  const br = await chromium.launch();
  const yangi = async (til, mavzu, url) => {
    const c = await br.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: sur ? 2 : 1, hasTouch: true }); await c.route(/telegram\.org/, r => r.abort());
    await c.addInitScript(([t, m]) => { if (!localStorage.getItem("arkitob.v1")) localStorage.setItem("arkitob.v1", JSON.stringify({ til: t, mavzu: m, yo: 1, tl: 1, u: 1 })); }, [til, mavzu]);
    const p = await c.newPage(); p.setDefaultTimeout(6000); p.on("pageerror", e => X(`JS хатоси (${til}): ${e.message}`)); p.on("console", m => { if (m.type() === "error" && !/telegram|ERR_FAILED/.test(m.text())) X("консоль: " + m.text()); });
    await p.goto(url || uy); await p.waitForSelector(".kt"); return p;
  };
  const ens = async (p, j) => { const d = await p.evaluate(() => { const w = document.documentElement.clientWidth, y = []; if (document.documentElement.scrollWidth > w) document.querySelectorAll("#sahifa *, .vq *").forEach(e => { const r = e.getBoundingClientRect(); if ((r.right > w + 1 || r.left < -1) && !e.closest(".jd,.ktp")) y.push(e.tagName + "." + e.className); }); const v = document.querySelector(".vq"); if (v && v.scrollWidth > v.clientWidth) y.push("варақ " + v.scrollWidth); return y.slice(0, 3); }); if (d.length) X(`ён томонга сурилади (${j}): ${d.join(", ")}`); };
  const surat = async (p, n) => { if (sur) { await p.waitForTimeout(250); await p.screenshot({ path: path.join(sur, n + ".png") }); } };
  const kichik = async (p, j) => { const d = await p.evaluate(() => [...document.querySelectorAll("button")].filter(b => { const r = b.getBoundingClientRect(); return r.width && r.height < 43.5 && !b.matches(".mnb,.yul"); }).map(b => b.className + ":" + b.textContent.slice(0, 12))); if (d.length) X(`44px дан кичик тугма (${j}): ${d.slice(0, 4).join(", ")}`); };
  let kart = 0, mq = 0;
  /* дарслар ҳар тилда икки саҳифага бўлинади: ҳаммаси текширилади, вақти қисқаради */
  await Promise.all([Promise.all([["uz", "kun"], ["ru", "tun"], ["lat", "kun"], ["ky", "kun"]].flatMap(a => [[...a, 0], [...a, 1]]).map(async ([til, mavzu, qism]) => {
    const p = await yangi(til, mavzu); await ens(p, "бош"); await kichik(p, "бош"); await surat(p, til + "-bosh");
    const dl = (await p.evaluate(() => AK.tayyor())).filter(k => !process.env.DARS || new RegExp(process.env.DARS).test(k));
    for (const k of dl.filter((_, i) => i % 2 === qism)) {
      const [kt] = k.split("/"); await p.evaluate(k => AK.bor("dars", { k }), k); await p.waitForSelector(".mas"); await ens(p, k); await kichik(p, k); if (til !== "lat") await surat(p, til + "-matn");
      /* қирғизча: таржима қилинган дарсда ўзбекча қолмайди, қилинмаганида огоҳлантириш бор */
      if (til === "ky") { const bor = await p.evaluate(k => AK.tilBor(k), k), t = await p.evaluate(() => { document.querySelectorAll("details").forEach(d => d.open = true); return document.querySelector("#sahifa").innerText; }); if (/азырынча которула элек/.test(t) === bor) X("қирғизча огоҳлантириш: " + k); const m = bor && /.{0,20}[ўқғҳ].{0,20}/i.exec(t); if (m) X(`қирғизчада ўзбекча матн (${k}): ${m[0]}`); }
      await p.evaluate(() => document.querySelectorAll("details").forEach(d => d.open = true)); await ens(p, k + " пардалар очиқ");
      if (til === "uz" && sur) await p.screenshot({ path: path.join(sur, "uz-toliq.png"), fullPage: true });
      const bosh = await p.evaluate(() => document.querySelector("#sahifa").innerText.match(/undefined|\[object|NaN|\*\*|\[[a-z]+_/)); if (bosh) X("нотўғри матн: " + bosh[0]);
      /* o: 1 жадвали экранда ўнгдан: биринчи устун энг ўнгда */
      (await p.evaluate(k => { const y = []; AK.DARS[k].masala.forEach((m, i) => { if (!m.jadval) return; const c = [...document.querySelectorAll(`#m-${i} .jd thead th`)].filter(e => !e.closest(".kz")).map(e => e.getBoundingClientRect().left); if (c.length < 2 || c.some((x, n) => n && (m.jadval.o ? x >= c[n - 1] : x <= c[n - 1]))) y.push(`жадвал йўналиши: ${k} ${i + 1}`); }); return y; }, k)).forEach(X);
      /* ҳар сўз карточкаси, ҳамма варағи */
      const n = await p.evaluate(async ([til, k]) => { const y = [], kut = () => new Promise(o => addEventListener("popstate", o, { once: true })); let n = 0;
        for (const d of [AK.DARS[k]]) for (const g of Object.values(d.G)) for (const t of g.w) { const q = AK.kartochka(g, t, null, "nahv"); n++; for (const b of q.querySelectorAll(".vr button")) { b.click(); const s = q.querySelector(".ki").innerText; if (!s.trim() || /undefined|NaN|\[object/.test(s) || (til === "ky" && AK.tilBor(k) && /[ўқғҳ]/i.test(s))) y.push(d.k + " " + g.id + ":" + t.id + " " + b.dataset.v); const v = q.querySelector(".vq"); if (v.scrollWidth > v.clientWidth) y.push("энли: " + g.id + ":" + t.id + " " + b.dataset.v); if (b.dataset.v === "nahv") { const c = q.querySelector(".cz"); if (c && JSON.parse(c.dataset.uz).length * 2 !== c.querySelectorAll("path").length) y.push("стрелка: " + g.id + ":" + t.id); } } const w = kut(); history.back(); await w; }
        return [n, y]; }, [til, k]); kart += n[0]; n[1].forEach(X);
      await p.evaluate(() => scrollTo(0, 0));
      /* режимлар */
      for (const o of ["h", "e", "tj"]) { await p.click(`[data-o=${o}]`); await ens(p, "режим " + o); } if (til === "uz") { const y = await p.textContent(".asl .s:not(.mz)"); if (/[\u064B-\u0652].*[\u064B-\u0652]/.test(y)) X("ҳаракат яширилмади"); /* эъроб режимида фақат эъроб ҳаракати қолади */ await p.click(".asl .s:not(.mz)"); if (await p.$(".qop")) X("биринчи босиш карточка очди"); await p.click(".asl .s:not(.mz)"); if (!await p.$(".qop")) X("иккинчи босиш карточка очмади"); await p.goBack(); }
      /* таржима ўчиқ: матн, шарҳ, жадвал, мисол ва таҳлилда таржима қолмайди (пардалар очиқ) */
      const qol = await p.evaluate(() => [...document.querySelectorAll(".asl, .shr, .jd, .ms, .th li")].filter(e => e.getClientRects().length && /[А-яЎўҚқҒғҲҳA-Za-z]/.test(e.innerText)).map(e => e.className + ": " + e.innerText.replace(/[\u0600-\u06FF\s]+/g, " ").slice(0, 60))); if (qol.length) X(`таржима ўчиқ, лекин ${qol.length} жойда қолди (${til}, ${k}): ${qol[0]}`);
      await p.click("[data-o=h]"); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(60);
      /* эъроб режими: ранг фақат эъроб белгисида, икки қават устма-уст, ҳарф ўрни ўлчанган */
      (await p.evaluate(k => { const y = [], d = AK.DARS[k], q = document.createElement("span"); q.className = "olch"; q.dir = "rtl"; q.lang = "ar"; document.body.append(q); const en = (s, n, l) => { q.style.fontKerning = n ? "none" : "auto"; q.style.fontFeatureSettings = l ? '"rlig" 0' : "normal"; q.textContent = s; return q.getBoundingClientRect().width; };
        document.querySelectorAll("#sahifa .s").forEach(x => { const t = d.G[x.dataset.g].W[x.dataset.s], b = AK.belgi(t), e = x.querySelector(".eb"); if (!!b !== !!e) return y.push("ранг: " + t.s); if (x.textContent !== t.s) y.push("сўз ўзгарди: " + t.s); if (!e) return; if (getComputedStyle(x).color === getComputedStyle(e, e.matches(".ebh") ? null : "::after").color) y.push("рангсиз: " + t.s); if (Math.abs(en(t.s, e.matches(".ebk"), e.matches(".ebl")) - en(e.dataset.u, e.matches(".ebk"), e.matches(".ebl"))) > .5) y.push("қаватлар тенг эмас: " + t.s); { const r = e.getBoundingClientRect().width / parseFloat(getComputedStyle(e).fontSize) * 100; if (Math.abs(r - en(e.dataset.u, e.matches(".ebk"), e.matches(".ebl"))) > 2) y.push("қават сурилган (олдинги сўз билан керн): " + t.s); } if (b.x && !/em$/.test(e.style.getPropertyValue("--o"))) y.push("ўлчанмаган: " + t.s); });
        q.remove(); return y; }, k)).forEach(X);
      /* яширин замир матнда йўқ, эъроби феълининг карточкасида; маҳзуф сўз кўринади */
      (await p.evaluate(k => { const y = [], d = AK.DARS[k]; for (const g of Object.values(d.G)) for (const t of g.w) { const e = document.querySelector(`#sahifa .s[data-g="${g.id}"][data-s="${t.id}"]`); if (t.mz !== 2) { if (!e) y.push("сўз матнда йўқ: " + g.id + ":" + t.id); else if (t.mz && getComputedStyle(e).display === "none") y.push("маҳзуф сўз кўринмайди: " + g.id + ":" + t.id); continue; } if (e) y.push("яширин замир матнда: " + g.id + ":" + t.id); if (g.w.filter(x => AK.yashirin(g, x).includes(t)).length !== 1) y.push("яширин замир карточкада йўқ: " + g.id + ":" + t.id); } return y.map(s => k + " " + s); }, k)).forEach(X);
      await surat(p, til + "-irob"); await p.click("[data-o=e]"); await p.click("[data-o=tj]");
      /* луғат */
      await p.click("[data-v=lugat]"); await ens(p, "луғат"); await kichik(p, "луғат"); await surat(p, til + "-lugat"); await p.click(".lq"); await p.waitForSelector(".qop"); await p.goBack(); if (await p.$(".qop")) X("варақ ёпилмади"); if (!await p.$(".lg")) X("орқага: варақ ўрни йўқолди");
      await p.click("[data-v=mashqlar]"); await ens(p, "машқлар"); await kichik(p, "машқлар"); await surat(p, til + "-mashqlar");
      /* ҳар машқ: тўғри жавоб қабул қилинади, нотўғрисида сабаб чиқади */
      const m = await p.evaluate(async k => { const y = []; let n = 0; const j = document.createElement("div"); document.querySelector("#sahifa").append(j);
        const TX = s => s.replace(/\s+/g, " ").trim();
        for (const d of [AK.DARS[k]]) for (const x of d.mashq) for (const togri of [1, 0]) { n++; AK.mashq(x, j, () => { }); const $$ = s => [...j.querySelectorAll(s)], nom = d.k + " " + x.t + " " + (x.g || x.l || (x.s && x.s[0]) || ""); if (/undefined|NaN/.test(j.innerText)) y.push("матн: " + nom);
          if (document.documentElement.scrollWidth > innerWidth) y.push("энли: " + nom);
          if (["var", "tus", "yod", "davom"].includes(x.t)) { const b = $$(".vt button"); b.find(e => (e._s === 1) === !!togri).click(); }
          else if (x.t === "omil") $$(".bos button").find(e => !e.disabled && x.x.includes(e.dataset.w) === !!togri).click();
          else if (x.t === "xato") { $$(".bos button").find(e => (+e.dataset.i === x.x) === !!togri).click(); $$(".vt button").find(e => e._s === 1).click(); }
          else if (x.t === "tar") { j.querySelector("textarea").value = togri ? x.j[0] : "كلمة"; $$(".tr > .tm")[0].click(); }
          else if (x.t === "tart") { const w = togri ? x.w.slice() : x.w.slice().reverse(); w.forEach(s => $$(".tdq button").find(b => TX(b.textContent) === s).click()); $$(".td > .tm")[0].click(); }
          else if (x.t === "har") { const a = (togri ? x.a[x.a.length - 1] : x.a[0]).match(/[\u0621-\u064A][\u064B-\u0652\u0670]*/g); a.forEach((b, i) => { $$(".hrs button")[i].click(); [...b.slice(1)].filter(c => c !== "\u0651").concat(b.includes("\u0651") ? ["\u0651"] : []).forEach(c => { $$(".hrs button")[i].click(); $$(".hrk button").find(e => e.dataset.c === (togri ? c : "\u0652")).click(); }); }); $$(".hr > .tm")[0].click(); }
          else if (x.t === "ajrat") $$(".ajr li").forEach((l, i) => [...l.querySelectorAll("button")].find(b => (+b.dataset.i === x.r[i][1]) === (!!togri || i > 0)).click());
          const r = j.querySelector(".mqn"); if (!r.classList.contains(togri ? "tg" : "xt")) y.push((togri ? "тўғри жавоб қабул қилинмади: " : "нотўғри жавоб ўтиб кетди: ") + nom); else if (!togri && !r.querySelector("p")) y.push("сабаб йўқ: " + nom); if (/undefined|NaN/.test(r.innerText)) y.push("изоҳ матни: " + nom); }
        j.remove(); return [n, y]; }, k); mq += m[0]; m[1].forEach(X);
    }
    if (qism) return p.context().close(); await p.evaluate(() => AK.hammasi());
    /* эъроб ранги: ҳаракатсиз қават ҳарф шаклини ўзгартирмайди (акс ҳолда ҳарфнинг ўзи ҳам рангли чиқади) */
    if (til === "uz") (await p.evaluate(async () => {
      await document.fonts.load("80px Amiri", "با"); const W = 900, k = document.createElement("canvas"); k.width = W; k.height = 320; const x = k.getContext("2d", { willReadFrequently: true }), bor = new Set(), y = [];
      const r = (s, n) => { x.font = "80px Amiri"; x.fontKerning = n ? "none" : "auto"; x.direction = "rtl"; x.textAlign = "right"; x.clearRect(0, 0, W, 320); x.fillText(s, W - 60, 180); return x.getImageData(0, 0, W, 320).data; };
      for (const d of Object.values(AK.DARS)) for (const g of Object.values(d.G)) for (const t of g.w) { const b = AK.belgi(t); if (b) for (const yal of [0, 1]) { const e = AK.el(AK.bezak(t.s, b.i, b, yal)), f = e.textContent, u = e.dataset.u; if (bor.has(f + u) || e.matches(".ebl")) continue; /* .ebl лигатурасиз чизилади, canvas буни билмайди: кенглиги юқорида текширилади */ bor.add(f + u); const n = e.matches(".ebk"), a = r(f, n).slice(), c = r(u, n); let q = 0; for (let i = 3; i < a.length; i += 4) if (c[i] > 160 && a[i] < 60) q++; if (q > 12) y.push("ҳарф шакли ўзгаради: " + f); } }
      return y; })).forEach(X);
    /* таржима ўчиқ бўлса ҳам қидирувдан очилган шарҳ кўринади, тугма уни яна ёпади */
    { const yon = p.waitForFunction(() => { const e = document.querySelector("#m-1 .shr.yon"); return e && e.getClientRects().length; }, null, { polling: 50 }); /* белги 2 сония туради: кутиш босишдан олдин бошланади */ await Promise.all([yon, p.evaluate(k => { AK.S.tj = 0; AK.joyga(k + "|m-1 .shr"); }, dl[0])]); const s = () => p.evaluate(() => [0, 1].map(i => document.querySelector(`#m-${i} .shr`).getClientRects().length > 0).join()); if (await s() !== "false,true") X("қидирилган шарҳ: " + await s());
      await p.click("[data-o=tj]"); if (await s() !== "true,true") X("таржима ёқилмади"); await p.click("[data-o=tj]"); if (await s() !== "false,false") X("шарҳ ёпилмади"); await p.click("[data-o=tj]"); await p.goBack(); }
    /* қолган саҳифалар */
    for (const s of ["takror", "sinov", "xato", "qidiruv"]) { await p.evaluate(s => AK.hammasi().then(() => AK.bor(s, {})), s); await p.waitForTimeout(60); await ens(p, s); await kichik(p, s); if (til !== "lat") await surat(p, til + "-" + s); }
    if (til === "uz") for (const [s, k] of [["معنى", 3], ["الكلام", 3], ["феъл", 3], ["ҳарф", 2], ["харф", 2], ["musnad", 1], ["استعان", 1]]) { await p.fill("[type=search]", s); const n = await p.locator(".qr li").count(); if (n < k) X(`қидирув «${s}»: ${n}`); }
    if (til === "uz") { await p.fill("[type=search]", "муҳмал"); await surat(p, "uz-qidiruv2"); await p.locator("[data-q*=joy]").first().click(); await p.waitForSelector(".yon"); const b = await p.locator(".yon").boundingBox(); if (!b || b.y < 0 || b.y > 844) X("қидирув жойни очмади"); await p.goBack(); if (await p.inputValue("[type=search]") !== "муҳмал") X("қидирувга қайтганда сўз йўқолди"); }
    await p.evaluate(() => { const s = AK.S; s.s.lafz = { q: 0, k: AK.kun(), t: 1 }; AK.bor("takror", {}); }); await p.click(".och"); await surat(p, til + "-takror2"); await p.click("[data-b='1']"); const q = await p.evaluate(() => AK.S.s.lafz); if (q.q !== 1 || q.k - await p.evaluate(() => AK.kun()) !== 1) X("такрор куни нотўғри");
    if (sur && til !== "lat") for (const [n, g, s, v] of [["1", "2a", "mufrad", "nahv"], ["2", "3a", "an", "nahv"], ["3", "4b", "yataatta", "sarf"], ["4", "2a", "lafz", "mano"]]) { await p.evaluate(([g, s, v]) => { const d = Object.values(AK.DARS)[0], G = d.G[g]; AK.kartochka(G, G.W[s], null, v); }, [g, s, v]); await surat(p, `${til}-kart${n}`); await p.goBack(); }
    if (sur && til === "uz") { for (const [n, t] of [["omil", "omil"], ["har", "har"], ["tar", "tar"], ["var", "var"], ["tart", "tart"]]) { await p.evaluate(t => { const d = Object.values(AK.DARS)[0]; AK.bor("sinovda", { r: [d.mashq.find(x => x.t === t)] }); }, t); if (n === "var") await p.locator(".vt button").nth(1).click(); await surat(p, "uz-mashq-" + n); await p.goBack(); } }
    await p.context().close();
  })),
  /* синов ва хатолар: ҳар китобда фақат ўзиники */
  (async () => { const p = await yangi("uz", "kun"), kt = await p.evaluate(() => AK.KITOB.map(b => b.k)); await p.evaluate(() => AK.hammasi().then(() => Object.values(AK.DARS).forEach(d => { AK.S.m[d.mashq[0].id] = { j: 0, x: 1, t: 1 }; })));
    for (const k of kt) { await p.click(`[data-kt=${k}]`); await p.click("[data-n=sinov]"); await p.waitForSelector(".p-sinov input"); const b = await p.$$eval("input", a => a.map(i => i.value)); if (!b.length || b.some(x => !x.startsWith(k + "/"))) X("синовда бошқа китоб: " + k); await ens(p, "синов " + k); await surat(p, "sinov-" + k);
      await p.click(".tm"); await p.waitForSelector(".p-sinovda .mq"); await p.goBack(); await p.waitForSelector(".p-sinov"); await p.goBack(); await p.waitForSelector(".kt");
      const n = await p.evaluate(k => new Set(AK.tayyor(k).map(x => { const d = AK.DARS[x], m = d.mashq[0].m; return ((d.mavzu || {})[m] || AK.MAVZU[m])[0]; })).size, k); await p.click("[data-n=xato]"); await p.waitForSelector(".p-xato .mv button"); if (await p.locator(".mv button").count() !== n) X("хатоларда бошқа китоб: " + k); await surat(p, "xato-" + k); await p.goBack(); await p.waitForSelector(".kt"); }
    await p.context().close(); })(),
  /* file:// ва биринчи очилиш */
  (async () => { const p = await yangi("uz", "kun", "file://" + path.join(R, "index.html")); await p.click(".dv"); await p.waitForSelector(".mas"); await p.context().close(); })(),
  (async () => { const c = await br.newContext({ viewport: { width: 390, height: 844 } }); await c.route(/telegram\.org/, r => r.abort()); const p = await c.newPage(); await p.goto(uy); await p.waitForSelector(".tlq"); await ens(p, "тил танлаш"); await kichik(p, "тил танлаш"); await surat(p, "uz-til"); await p.click(".tlq [data-x=uz]"); await p.waitForSelector(".yk"); await surat(p, "uz-yol"); await p.click(".vq .tm"); await p.waitForSelector(".qop", { state: "detached" });
    await p.reload(); await p.waitForSelector(".kt"); await p.waitForTimeout(200); if (await p.$(".qop")) X("тил ёки йўл кўрсатгич иккинчи марта чиқди");
    await p.click(".szl"); await p.waitForSelector(".soz"); await surat(p, "uz-sozlama"); await p.click(".soz [data-x=lat]"); if (await p.evaluate(() => AK.S.til) !== "lat") X("созламада тил ўзгармади"); await c.close(); })(),
  /* танланган тил дарров қўлланади */
  ...["lat", "ru", "ky"].map(async t => { const c = await br.newContext({ viewport: { width: 390, height: 844 } }); await c.route(/telegram\.org/, r => r.abort()); const p = await c.newPage(); p.on("pageerror", e => X("тил танлаш: " + e.message)); await p.goto(uy); await p.click(`.tlq [data-x=${t}]`); await p.waitForSelector(".yk"); await surat(p, t + "-yol");
    if (await p.evaluate(() => AK.S.til) !== t || !(await p.textContent("#sahifa .qt")).includes({ ru: "Поиск", lat: "Qidirish", ky: "Издөө" }[t]) || !(await p.textContent(".vq .tm")).includes({ ru: "Начать", lat: "Boshlash", ky: "Баштоо" }[t])) X("танланган тил қўлланмади: " + t); await c.close(); }),
  /* эски ўқувчидан ҳам бир марта сўралади; созламада бошқа тил танлаб бўлганидан сўралмайди */
  ...[[{ yo: 1, u: 1 }, true], [{ yo: 1, u: 1, til: "ru" }, false]].map(async ([s, kerak]) => { const c = await br.newContext({ viewport: { width: 390, height: 844 } }); await c.route(/telegram\.org/, r => r.abort()); const p = await c.newPage(); p.on("pageerror", e => X("тил танлаш: " + e.message)); await p.goto(uy + "nusxa.js"); await p.evaluate(s => localStorage.setItem("arkitob.v1", JSON.stringify(s)), s); await p.goto(uy); await p.waitForSelector(".kt"); await p.waitForTimeout(200);
    if (!!(await p.$(".tlq")) !== kerak) X("эски ўқувчида тил танлаш: " + JSON.stringify(s));
    else if (kerak) { await p.click(".tlq [data-x=ru]"); await p.waitForSelector(".qop", { state: "detached" }); await p.waitForSelector(".xabar"); await surat(p, "ru-til-keyin"); if (await p.$(".yk")) X("эски ўқувчига йўл кўрсатгич қайта чиқди"); } await c.close(); }),
  /* янги нусха: бир марта ўзи янгиланади */
  (async () => { const c = await br.newContext(); await c.route(/telegram\.org/, r => r.abort()); await c.route(/nusxa\.js/, r => r.fulfill({ contentType: "text/javascript", body: 'window.AK_NUSXA="999"' })); const p = await c.newPage(); let n = 0; p.on("request", r => { if (r.isNavigationRequest()) n++; }); await p.goto(uy); await p.waitForSelector(".yangi", { timeout: 5000 }).catch(() => X("«Янгилаш» тугмаси чиқмади")); if (n !== 2 || !p.url().includes("v=999")) X("нусха янгиланиши: " + n + " " + p.url()); await c.close(); })(),
  /* Telegram: орқага тугмаси, булутга сақлаш ва тиклаш (сохта WebApp) */
  (async () => { const c = await br.newContext({ viewport: { width: 390, height: 844 } }); let ombor = {}, tugma = "";
    await c.route(/telegram\.org/, r => r.fulfill({ contentType: "text/javascript", body: `window.Telegram={WebApp:{initData:"x",colorScheme:"dark",ready(){},expand(){},isVersionAtLeast(){return true},setHeaderColor(){},setBackgroundColor(){},onEvent(){},openLink(u){window.__l=u},HapticFeedback:{notificationOccurred(){}},BackButton:{onClick(f){window.__b=f},show(){window.__t("1")},hide(){window.__t("0")}},CloudStorage:{setItem(k,v,f){if(v.length>4096)throw Error("узун");window.__s(k,v).then(()=>f&&f(null,true))},getItem(k,f){window.__o(k).then(v=>f(null,v))},getItems(a,f){Promise.all(a.map(window.__o)).then(v=>f(null,Object.fromEntries(a.map((k,i)=>[k,v[i]]))))}}}}` }));
    await c.exposeFunction("__s", (k, v) => { ombor[k] = v; }); await c.exposeFunction("__o", k => ombor[k] || ""); await c.exposeFunction("__t", x => { tugma = x; });
    const p = await c.newPage(); p.on("pageerror", e => X("Telegram, JS хатоси: " + e.message)); await p.goto(uy); await p.click(".tlq [data-x=uz]"); await p.click(".vq .tm"); await p.click(".dv"); await p.waitForSelector(".mas"); if (tugma !== "1") X("Telegram орқага тугмаси чиқмади");
    if (await p.evaluate(() => document.documentElement.dataset.mavzu) !== "tun") X("Telegram мавзуси олинмади");
    await p.evaluate(() => { for (let i = 0; i < 300; i++) AK.S.m["sinov/1#" + i] = { j: 1, x: 0, t: 5 }; AK.S.til = "ru"; AK.saqla(); }); await p.waitForTimeout(2000); if (!ombor.arkitob_n || Object.keys(ombor).some(k => !k.startsWith("arkitob_"))) X("булут калитлари: " + Object.keys(ombor)); if (Object.keys(ombor).length < 4) X("булут бўлинмади");
    await p.evaluate(() => window.__b()); await p.waitForSelector(".kt"); if (tugma !== "1") X("бош саҳифада орқага тугмаси йўқ");
    /* тарих жавоб бермаса ҳам қайтади */
    await p.click(".dv"); await p.waitForSelector(".mas"); await p.evaluate(() => { history.back = () => { }; window.__b(); }); await p.waitForSelector(".kt").catch(() => X("тарихсиз орқага қайтмади"));
    /* бош саҳифадан «Дарслар»га: Telegram тугмаси ва саҳифадаги ‹ */
    await p.evaluate(() => window.__b()); await p.waitForURL(/tanlov\.html/).catch(() => X("Telegram тугмаси «Дарслар»га қайтармади")); await p.waitForFunction(() => document.querySelector(".kitob")); if (tugma !== "0") X("«Дарслар»да орқага тугмаси қолди");
    await p.goto(uy); await p.click(".orq"); await p.waitForURL(/tanlov\.html/).catch(() => X("‹ «Дарслар»га қайтармади")); await p.goto(uy); await p.waitForSelector(".kt");
    await p.evaluate(() => localStorage.clear()); await p.reload(); await p.waitForTimeout(800); const t = await p.evaluate(() => [AK.S.til, Object.keys(AK.S.m).length, Object.keys(localStorage)]); if (t[0] !== "ru" || t[1] < 300) X("булутдан тикланмади: " + t); if (await p.$(".qop")) X("булутда тил бор, лекин яна сўралди"); if (!/Повторение слов/.test(await p.textContent("#sahifa"))) X("булутдан келган тил саҳифага қўлланмади"); await c.close(); })(),
  ]);
  await br.close(); srv.close();
  console.log(`Карточка ${kart}, машқ синови ${mq}`); [...new Set(xato)].forEach(s => console.log("  ✗", s)); console.log(xato.length ? "ХАТО: " + xato.length : "Экран: ҳаммаси жойида"); process.exit(xato.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
