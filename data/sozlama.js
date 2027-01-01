/* Илова номи фақат шу ерда ёзилади. Ҳали танланмаган: вақтинчалик ном. */
var AK = window.AK || {};
/* Бош саҳифадаги «орқага» шу ерга қайтаради (бот тугмаси очадиган саҳифа). Бўш бўлса, тугма чиқмайди */
AK.UY = "tanlov.html";
/* Тиллар: [калити, номи, html lang]. Қирғизчанинг матни til/ky/ да, фақат шу тилни танлаганда юкланади.
   TIL_DARS — ўша тилга таржима қилинган дарслар (til/ky/<китоб>/001.js); қолгани ўзбекча чиқади */
AK.TILLAR = [["uz", "Ўзбекча", "uz-Cyrl"], ["lat", "Oʻzbekcha", "uz-Latn"], ["ru", "Русский", "ru"], ["ky", "Кыргызча", "ky"]];
/* UZB — ҳозирча фақат ўзбекча ёзиладиган китоблар: русчаси "" бўлса, ўзбекчаси чиқади (қирғизчада ҳам) */
AK.UZB = ["manor"];
AK.TIL_DARS = { ky: ["kofiya/1", "kofiya/2", "kofiya/3", "kofiya/4", "kofiya/5", "kofiya/6", "kofiya/7", "kofiya/8", "kofiya/9", "kofiya/10", "kofiya/11", "kofiya/12", "kofiya/13", "kofiya/14", "kofiya/15", "kofiya/16", "kofiya/17", "kofiya/18", "kofiya/19", "kofiya/20", "kofiya/21", "kofiya/22", "kofiya/23", "kofiya/24", "kofiya/25", "kofiya/26", "kofiya/27", "kofiya/28", "kofiya/29", "kofiya/30", "kofiya/31", "kofiya/32", "kofiya/33", "kofiya/34", "kofiya/35", "kofiya/36", "kofiya/37", "kofiya/38", "kofiya/39", "kofiya/40", "kofiya/41", "kofiya/42", "kofiya/43", "kofiya/44", "kofiya/45", "kofiya/46", "kofiya/47", "kofiya/48", "kofiya/49", "kofiya/50", "kofiya/51", "kofiya/52", "kofiya/53", "kofiya/54", "kofiya/55", "kofiya/56", "kofiya/57"] };
AK.NOM = { ar: "كُتُبُ الْعَرَبِيَّةِ", n: ["Араб тили китоблари", "Книги по арабскому языку"] };
/* Ҳамма китобда учрайдиган машқ мавзулари (дарсга хоси дарс файлида, mavzu да) */
AK.MAVZU = {
  irob: ["Эъроб ва омил", "Иъраб и управляющее"], harakat: ["Ҳаракат қўйиш", "Огласовка"], tarjima: ["Таржима", "Перевод"],
  tartib: ["Сўз тартиби", "Порядок слов"], tuslash: ["Феъл туслаш", "Спряжение"], yod: ["Ёдлаш", "Заучивание"],
};
