// 페이지 생성기: data/*.js 를 읽어 개념 HTML과 목차를 다시 만든다
const fs = require("fs"), path = require("path");
let n = 0, problems = 0;
for (const rel of ["infra/network-engineer", "infra/aws", "infra/linux", "dev/server-engineer", "dev/frontend-engineer", "dev/ai-engineer", "dev/python", "dev/django"]) {
const base = path.join(__dirname, rel);
if (!fs.existsSync(path.join(base, "data"))) continue;
Object.keys(require.cache).forEach((k) => { if (k.startsWith(base)) delete require.cache[k]; });
const dataFiles = fs.readdirSync(path.join(base, "data")).filter((f) => f.endsWith(".js"));
// 로드 순서: book → roadmap → chN (숫자순) → chN-extra
const order = (f) => f === "book.js" ? 0 : f === "roadmap.js" ? 1 : 2;
const chNum = (f) => parseInt((f.match(/^ch(\d+)/) || [0, 0])[1]);
dataFiles.sort((a, b) => order(a) - order(b) || chNum(a) - chNum(b) || a.length - b.length);
global.window = {};
dataFiles.forEach((f) => require(path.join(base, "data", f)));
const scripts = (pre) => dataFiles.map((f) => `<script src="${pre}data/${f}"></script>`).join("\n");
fs.writeFileSync(path.join(base, "index.html"), `<!doctype html>
<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${window.BOOK.engineer}</title><link rel="stylesheet" href="../../assets/style.css">
${scripts("")}
<script src="../../assets/engine.js"></script>
<script src="../../assets/quiz.js"></script></head>
<body data-view="book"></body></html>
`);
for (const ch of window.BOOK.chapters) {
  if (!ch.concepts) continue;
  fs.mkdirSync(path.join(base, ch.id), { recursive: true });
  for (const c of ch.concepts) {
    fs.writeFileSync(path.join(base, c.file), `<!doctype html>
<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${c.title}</title><link rel="stylesheet" href="../../../assets/style.css">
${scripts("../")}
<script src="../../../assets/engine.js"></script>
<script src="../../../assets/quiz.js"></script></head>
<body data-view="concept" data-chapter="${ch.id}" data-concept="${c.id}"></body></html>
`);
    n++;
    const ids = new Set([...(c.scene.nodes || []).map((x) => x.id), ...(c.scene.links || []).map((l) => l.id || l.from + "-" + l.to)]);
    c.steps.forEach((s, k) => (s.do || []).forEach((a) => {
      ["show", "hide", "hl"].forEach((key) => a[key] && a[key].split(/\s+/).forEach((x) => { if (!ids.has(x)) { problems++; console.log("!!", c.id, k + 1, key, x); } }));
      a.move && [].concat(a.move).forEach((m) => m.path.split(" ").forEach((x) => { if (!ids.has(x)) { problems++; console.log("!! path", c.id, k + 1, x); } }));
    }));
  }
}
// 퀴즈 페이지 + 검증
const QUIZ = window.QUIZ || {};
for (const ch of window.BOOK.chapters) {
  const bank = QUIZ[ch.id];
  if (!bank || !ch.concepts) continue;
  fs.writeFileSync(path.join(base, ch.id, "quiz.html"), `<!doctype html>
<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>챕터 ${ch.no} 확인 퀴즈</title><link rel="stylesheet" href="../../../assets/style.css">
${scripts("../")}
<script src="../../../assets/engine.js"></script>
<script src="../../../assets/quiz.js"></script></head>
<body data-view="quiz" data-chapter="${ch.id}"></body></html>
`);
  const ids = new Set(), cids = new Set(ch.concepts.map((c) => c.id));
  bank.forEach((q) => {
    const bad = (m) => { problems++; console.log("!! quiz", ch.id, q.id, m); };
    if (ids.has(q.id)) bad("dup id"); ids.add(q.id);
    if (!cids.has(q.concept)) bad("unknown concept " + q.concept);
    if (q.type === "mc" && (!q.choices || q.choices.length !== 4 || q.answer < 0 || q.answer > 3 || new Set(q.choices).size !== 4)) bad("mc shape");
    if (q.type === "order" && (!q.items || q.items.length < 3 || new Set(q.items).size !== q.items.length)) bad("order shape");
    if (!["mc", "order", "calc"].includes(q.type)) bad("type");
  });
  console.log(`quiz ${ch.id}: ${bank.length}문제`);
}
// 로드맵 대응 확인
const written = new Set(window.BOOK.chapters.flatMap((ch) => (ch.concepts || []).map((c) => ch.no + ":" + c.id)));
(window.ROADMAP || []).forEach((r) => { if (r.c && !written.has(r.ch + ":" + r.c)) { problems++; console.log("!! roadmap→없는 개념", r.t, r.ch, r.c); } });
console.log(`[${rel}] ok`);
}
console.log(`pages: ${n}, problems: ${problems}`);
