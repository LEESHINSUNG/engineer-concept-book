/* 엔지니어 개념서 — 공통 엔진
   - 개념 페이지 렌더링 (비유 / 단계 애니메이션 / 설명 / 실무 / 표)
   - 엔지니어별 목차, 전체 홈 렌더링
*/
(function () {
  const NS = "http://www.w3.org/2000/svg";
  const W = 800, H = 360;
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
    del(k) { try { localStorage.removeItem(k); } catch (e) {} },
  };
  const el = (tag, attrs = {}, html) => {
    const e = document.createElement(tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (html != null) e.innerHTML = html;
    return e;
  };
  const sv = (tag, attrs = {}) => {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    return e;
  };
  const ids = (s) => (Array.isArray(s) ? s : String(s || "").split(/\s+/)).filter(Boolean);
  const COLORS = {
    blue: ["#e8f0ff", "#2f6fed"], orange: ["#fff1e6", "#ff8a3d"], green: ["#e5f6ee", "#1f9d6b"],
    purple: ["#f0ecff", "#7a5af8"], red: ["#ffeceb", "#e5484d"], gray: ["#f1efe9", "#8a8478"],
    yellow: ["#fff8db", "#c99a06"],
  };
  const col = (c) => COLORS[c] || COLORS.blue;

  /* ---------------- 본문 속 코드 태그 보호 ----------------
     데이터 문자열에 쓴 <template>, <div onClick> 같은 '설명용 태그'가
     실제 HTML로 해석되지 않도록, 서식 태그(b·i·code 등) 외의 '<'는 &lt;로 바꾼다.
     (애니메이션 scene·do 는 SVG textContent로 그리므로 제외) */
  const OK_TAG = /^<\/?(b|i|em|strong|code|br|small|sub|sup|u|span|kbd)\s*\/?>/i;  // 속성 없는 서식 태그만 허용
  const safeHtml = (s) => s.replace(/<(?=\/?[A-Za-z])/g, (m, off, str) => (OK_TAG.test(str.slice(off)) ? "<" : "&lt;"));
  const sanitize = (v, key) => {
    if (key === "scene" || key === "do") return v;
    if (typeof v === "string") return safeHtml(v);
    if (Array.isArray(v)) { for (let i = 0; i < v.length; i++) v[i] = sanitize(v[i]); return v; }
    if (v && typeof v === "object") { for (const k in v) v[k] = sanitize(v[k], k); }
    return v;
  };
  if (window.BOOK && window.BOOK.chapters) window.BOOK.chapters.forEach((ch) => { if (ch.concepts) sanitize(ch.concepts); });
  if (window.QUIZ) sanitize(window.QUIZ);

  /* ---------------- 단계 애니메이션 ---------------- */
  function Stage(root, scene, steps) {
    this.root = root; this.scene = scene; this.steps = steps; this.i = 0; this.timer = null; this.raf = [];
    this.build();
  }
  Stage.prototype.build = function () {
    const r = this.root;
    r.innerHTML = "";
    const stage = el("div", { class: "stage" });
    this.svg = sv("svg", { viewBox: `0 0 ${W} ${this.scene.height || H}`, role: "img" });
    stage.appendChild(this.svg);
    const panel = el("div", { class: "step-panel" });
    this.titleEl = el("p", { class: "step-title" });
    this.textEl = el("p", { class: "step-text" });
    const ctr = el("div", { class: "controls" });
    this.prevB = el("button", { class: "btn" }, "◀ 이전");
    this.nextB = el("button", { class: "btn primary" }, "다음 ▶");
    this.replayB = el("button", { class: "btn" }, "↻ 다시 보기");
    this.autoB = el("button", { class: "btn" }, "▶ 자동 재생");
    this.dots = el("div", { class: "dots" });
    this.steps.forEach((_, k) => {
      const d = el("button", { class: "dot", "aria-label": `${k + 1}단계` });
      d.onclick = () => { this.stopAuto(); this.go(k); };
      this.dots.appendChild(d);
    });
    ctr.append(this.prevB, this.nextB, this.replayB, this.autoB, this.dots);
    panel.append(this.titleEl, this.textEl, ctr, el("div", { class: "kbd-hint" }, "키보드 ← → 로도 넘길 수 있어요"));
    r.append(stage, panel);
    this.prevB.onclick = () => { this.stopAuto(); this.go(this.i - 1); };
    this.nextB.onclick = () => { this.stopAuto(); this.go(this.i + 1); };
    this.replayB.onclick = () => this.go(this.i);
    this.autoB.onclick = () => (this.timer ? this.stopAuto() : this.startAuto());
    document.addEventListener("keydown", (e) => {
      if (e.target.closest && e.target.closest("input,textarea")) return;
      if (e.key === "ArrowRight") { this.stopAuto(); this.go(this.i + 1); }
      if (e.key === "ArrowLeft") { this.stopAuto(); this.go(this.i - 1); }
    });
    this.go(0);
  };
  Stage.prototype.startAuto = function () {
    if (this.i >= this.steps.length - 1) this.go(0);
    this.autoB.textContent = "⏸ 멈춤";
    this.timer = setInterval(() => {
      if (this.i >= this.steps.length - 1) return this.stopAuto();
      this.go(this.i + 1);
    }, 4200);
  };
  Stage.prototype.stopAuto = function () {
    clearInterval(this.timer); this.timer = null; this.autoB.textContent = "▶ 자동 재생";
  };
  // 누적 상태 계산
  Stage.prototype.stateAt = function (n) {
    const st = { vis: {}, sub: {}, notes: {}, text: {}, color: {} };
    const sc = this.scene;
    (sc.nodes || []).forEach((o) => (st.vis[o.id] = !o.hidden));
    (sc.links || []).forEach((o) => (st.vis[o.id || o.from + "-" + o.to] = !o.hidden));
    for (let k = 0; k <= n; k++) {
      (this.steps[k].do || []).forEach((a) => {
        if (a.show) ids(a.show).forEach((x) => (st.vis[x] = true));
        if (a.hide) ids(a.hide).forEach((x) => (st.vis[x] = false));
        if (a.sub) Object.assign(st.sub, a.sub);
        if (a.text) Object.assign(st.text, a.text);
        if (a.color) Object.assign(st.color, a.color);
        if (a.note) [].concat(a.note).forEach((nt) => { st.notes[nt.id] = nt; st.vis[nt.id] = true; });
        if (a.clearNotes) Object.keys(st.notes).forEach((x) => (st.vis[x] = false));
      });
    }
    return st;
  };
  Stage.prototype.nodeById = function (id) { return (this.scene.nodes || []).find((o) => o.id === id); };
  Stage.prototype.center = function (id) {
    const o = this.nodeById(id);
    if (!o) return { x: 0, y: 0 };
    if (o.kind === "box" || o.kind === "zone") return { x: o.x + (o.w || 120) / 2, y: o.y + (o.h || 40) / 2 };
    return { x: o.x, y: o.y };
  };
  Stage.prototype.go = function (n) {
    n = Math.max(0, Math.min(this.steps.length - 1, n));
    const prev = this.i === n ? this.stateAt(n - 1) : this.stateAt(this.i);
    const firstRender = !this.rendered; this.rendered = true;
    this.i = n;
    const st = this.stateAt(n);
    const step = this.steps[n];
    this.raf.forEach(cancelAnimationFrame); this.raf = [];
    const svg = this.svg; svg.innerHTML = "";
    const isNew = (id) => !firstRender && st.vis[id] && !(prev.vis || {})[id];
    const isNewAny = (id) => (n === 0 && firstRender) ? false : isNew(id);
    const hl = new Set();
    (step.do || []).forEach((a) => a.hl && ids(a.hl).forEach((x) => hl.add(x)));
    const sc = this.scene;
    const gZone = sv("g"), gLink = sv("g"), gNode = sv("g"), gNote = sv("g"), gPkt = sv("g");
    svg.append(gZone, gLink, gNode, gPkt, gNote);

    // zones & boxes & devices
    (sc.nodes || []).forEach((o) => {
      if (!st.vis[o.id]) return;
      const g = sv("g", { "data-id": o.id });
      const c = col(st.color[o.id] || o.color);
      const label = st.text[o.id] != null ? st.text[o.id] : o.label;
      if (o.kind === "zone") {
        g.setAttribute("class", "n-zone");
        g.append(sv("rect", { x: o.x, y: o.y, width: o.w, height: o.h, rx: 16, stroke: c[1], fill: c[0], "fill-opacity": .45 }));
        const t = sv("text", { x: o.x + 14, y: o.y + 22, fill: c[1] }); t.textContent = label || ""; g.append(t);
        gZone.append(g);
      } else if (o.kind === "box") {
        g.setAttribute("class", "n-box");
        g.append(sv("rect", { x: o.x, y: o.y, width: o.w || 120, height: o.h || 40, rx: 10, fill: c[0], stroke: c[1] }));
        const t = sv("text", { x: o.x + (o.w || 120) / 2, y: o.y + (o.h || 40) / 2, fill: c[1] });
        t.textContent = label || ""; g.append(t);
        gNode.append(g);
      } else {
        g.setAttribute("class", "n-dev");
        const s = o.size || 64;
        g.append(sv("rect", { class: "card", x: o.x - s / 2, y: o.y - s / 2, width: s, height: s, rx: 16 }));
        const ic = sv("text", { class: "icon", x: o.x, y: o.y + 1 }); ic.textContent = o.icon || "💻"; g.append(ic);
        const lb = sv("text", { class: "n-label", x: o.x, y: o.y + s / 2 + 18 }); lb.textContent = label || ""; g.append(lb);
        const subT = st.sub[o.id] != null ? st.sub[o.id] : o.sub;
        if (subT) { const sb = sv("text", { class: "n-sub", x: o.x, y: o.y + s / 2 + 35 }); sb.textContent = subT; g.append(sb); }
        gNode.append(g);
      }
      if (hl.has(o.id)) g.classList.add("hl");
      if (isNewAny(o.id)) g.classList.add("enter");
    });
    // links
    (sc.links || []).forEach((l) => {
      const id = l.id || l.from + "-" + l.to;
      if (!st.vis[id]) return;
      const a = this.center(l.from), b = this.center(l.to);
      const line = sv("line", { x1: a.x, y1: a.y, x2: b.x, y2: b.y, class: "link" + (l.dashed ? " dashed" : "") });
      if (l.color) line.style.stroke = col(l.color)[1];
      const g = sv("g"); g.append(line);
      if (l.label) { const t = sv("text", { class: "link-label", x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 - 8 }); t.textContent = l.label; g.append(t); }
      if (isNewAny(id)) g.classList.add("enter");
      if (hl.has(id)) { line.style.stroke = "#ff8a3d"; line.style.strokeWidth = 4; }
      gLink.append(g);
    });
    // notes (말풍선)
    Object.values(st.notes).forEach((nt) => {
      if (!st.vis[nt.id]) return;
      const g = sv("g", { class: "note" });
      const lines = String(nt.text).split("\n");
      const w = Math.max(...lines.map((s) => s.length)) * 13 + 24, h = lines.length * 20 + 14;
      const x = Math.min(Math.max(nt.x - w / 2, 4), W - w - 4);
      const bg = sv("rect", { x, y: nt.y, width: w, height: h, rx: 8 });
      if (nt.color) bg.style.fill = col(nt.color)[1];
      g.append(bg);
      lines.forEach((s, k) => { const t = sv("text", { x: x + 12, y: nt.y + 17 + k * 20 }); t.textContent = s; g.append(t); });
      if (isNewAny(nt.id)) g.classList.add("enter");
      gNote.append(g);
    });
    // packets
    (step.do || []).forEach((a) => a.move && [].concat(a.move).forEach((m) => this.animate(gPkt, m)));

    this.titleEl.innerHTML = `<span class="n">${n + 1} / ${this.steps.length}</span>${step.title || ""}`;
    this.textEl.innerHTML = step.text || "";
    this.prevB.disabled = n === 0;
    this.nextB.disabled = n === this.steps.length - 1;
    [...this.dots.children].forEach((d, k) => { d.className = "dot" + (k === n ? " on" : k < n ? " done" : ""); });
  };
  Stage.prototype.animate = function (layer, m) {
    const pts = ids(m.path).map((id) => this.center(id));
    if (pts.length < 2) return;
    const label = m.label || "📦";
    const c = col(m.color || "orange")[1];
    const w = Math.max(36, label.length * 13 + 18);
    const g = sv("g", { class: "pkt", opacity: 0 });
    g.append(sv("rect", { x: -w / 2, y: -14, width: w, height: 28, fill: c }));
    const t = sv("text", { x: 0, y: 1 }); t.textContent = label; g.append(t);
    layer.append(g);
    const segs = []; let total = 0;
    for (let k = 1; k < pts.length; k++) { const d = Math.hypot(pts[k].x - pts[k - 1].x, pts[k].y - pts[k - 1].y); segs.push(d); total += d; }
    const dur = m.dur || Math.max(1100, total * 3.2);
    const delay = m.delay || 0;
    const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    const place = (p) => {
      let d = p * total, k = 0;
      while (k < segs.length - 1 && d > segs[k]) { d -= segs[k]; k++; }
      const r = segs[k] ? d / segs[k] : 1;
      const x = pts[k].x + (pts[k + 1].x - pts[k].x) * r, y = pts[k].y + (pts[k + 1].y - pts[k].y) * r;
      const cx = Math.min(Math.max(x, w / 2 + 2), W - w / 2 - 2);
      g.setAttribute("transform", `translate(${cx},${y})`);
    };
    if (reduce) { place(1); g.setAttribute("opacity", 1); return; }
    let start = null;
    const tick = (ts) => {
      if (start == null) start = ts;
      const e = ts - start - delay;
      if (e < 0) { this.raf.push(requestAnimationFrame(tick)); return; }
      const p = Math.min(1, e / dur);
      const ease = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      place(ease);
      if (p < 1) {
        g.setAttribute("opacity", m.stay === false && p > .9 ? (1 - p) * 10 : 1);
        this.raf.push(requestAnimationFrame(tick));
      } else if (m.stay === false) {
        g.setAttribute("opacity", 0);
      } else if (m.stay !== true) {
        // 도착 후 잠시 보여 주고 서서히 사라지게 (아래 라벨이 가려지지 않도록)
        const after = e - dur;
        g.setAttribute("opacity", after < 1400 ? 1 : Math.max(0, 1 - (after - 1400) / 500));
        if (after < 1900) this.raf.push(requestAnimationFrame(tick));
      }
    };
    this.raf.push(requestAnimationFrame(tick));
  };

  /* ---------------- 개념 페이지 ---------------- */
  function renderConcept() {
    const body = document.body;
    const book = window.BOOK, chId = body.dataset.chapter, cId = body.dataset.concept;
    const ch = (book.chapters || []).find((c) => c.id === chId);
    if (!ch || !ch.concepts) { body.innerHTML = "<p style='padding:40px'>데이터를 찾을 수 없어요.</p>"; return; }
    const idx = ch.concepts.findIndex((c) => c.id === cId);
    const c = ch.concepts[idx];
    document.title = `${c.title} · ${book.engineer}`;
    const key = `done:${book.key}:${c.id}`;

    const top = el("header", { class: "topbar" }, `<div class="wrap">
      <a class="brand" href="../../../index.html">📘 엔지니어 개념서</a>
      <span class="crumb">› <a href="../index.html">${book.engineer}</a> › ${ch.no}. ${ch.title}</span>
      <span class="spacer"></span><span class="prog">${idx + 1} / ${ch.concepts.length}</span></div>`);
    const main = el("main", { class: "wrap" });
    const rmTopics = (window.ROADMAP || []).filter((r) => r.c === c.id && r.ch === ch.no).map((r) => r.t);
    main.append(el("section", { class: "hero" },
      `<span class="chip">챕터 ${ch.no} · ${ch.title}</span><h1>${c.title}</h1><p class="summary">${c.summary}</p>` +
      (rmTopics.length ? `<div class="rm-tags"><span>roadmap.sh 토픽</span>${rmTopics.map((t) => `<em>${t}</em>`).join("")}</div>` : "")));

    if (c.analogy) main.append(el("section", { class: "sec analogy" },
      `<h2><span class="ico">💡</span>일상 비유 — ${c.analogy.title}</h2><span class="big">${c.analogy.icon || "🏠"}</span>${para(c.analogy.text)}`));

    if (c.scene && c.steps) {
      const s = el("section", { class: "sec stage-sec" });
      s.append(el("div", { class: "stage-head" }, `<h2><span class="ico">🎬</span>움직임으로 보기</h2><p style="margin:0;color:var(--sub)">'다음'을 눌러 한 단계씩 따라가 보세요.</p>`));
      const holder = el("div"); s.append(holder); main.append(s);
      new Stage(holder, c.scene, c.steps);
    }
    [].concat(c.widget || []).forEach((w) => {
      if (!window.WIDGETS || !window.WIDGETS[w]) return;
      const s = el("section", { class: "sec widget" }, `<h2><span class="ico">🧮</span>직접 해 보기</h2>`);
      const holder = el("div"); s.append(holder); main.append(s);
      window.WIDGETS[w](holder);
    });
    if (c.explain) main.append(el("section", { class: "sec" }, `<h2><span class="ico">📖</span>개념 설명</h2>${para(c.explain)}`));
    if (c.points) main.append(el("section", { class: "sec" },
      `<h2><span class="ico">📌</span>꼭 기억할 것</h2><ul class="points">${c.points.map((p) => `<li>${p}</li>`).join("")}</ul>`));
    if (c.practice) main.append(el("section", { class: "sec" },
      `<h2><span class="ico">🛠️</span>내 실무에서는</h2><div class="practice">${c.practice.map((p) =>
        `<div class="pr-item"><span class="pr-tag">${p.tag}</span><p>${p.text}</p></div>`).join("")}</div>`));
    (c.tables || []).forEach((t) => main.append(el("section", { class: "sec" },
      `<h2><span class="ico">📊</span>${t.title}</h2><div class="tbl-wrap"><table><thead><tr>${t.head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${t.rows.map((r) => `<tr>${r.map((d) => `<td>${d}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`)));
    if (c.terms) main.append(el("section", { class: "sec" },
      `<h2><span class="ico">🔤</span>용어 정리</h2><div class="tbl-wrap"><table class="terms"><thead><tr><th>용어</th><th>쉬운 설명</th></tr></thead><tbody>${c.terms.map((r) => `<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join("")}</tbody></table></div>`));

    const done = el("div", { class: "done-box" }, `<label><input type="checkbox"> 이 개념, 이해했어요</label>`);
    const cb = done.querySelector("input"); cb.checked = store.get(key) === "1";
    cb.onchange = () => (cb.checked ? store.set(key, "1") : store.del(key));
    main.append(done);

    const p = ch.concepts[idx - 1], nx = ch.concepts[idx + 1];
    const pager = el("nav", { class: "pager" });
    pager.append(p ? el("a", { href: p.file.split("/").pop() }, `<div class="lbl">◀ 이전 개념</div><div class="ttl">${p.title}</div>`) :
      el("a", { href: "../index.html" }, `<div class="lbl">◀</div><div class="ttl">목차로</div>`));
    pager.append(nx ? el("a", { class: "next", href: nx.file.split("/").pop() }, `<div class="lbl">다음 개념 ▶</div><div class="ttl">${nx.title}</div>`) :
      ((window.QUIZ || {})[ch.id]
        ? el("a", { class: "next quiz-next", href: "quiz.html" }, `<div class="lbl">챕터 ${ch.no} 끝 ▶</div><div class="ttl">📝 확인 퀴즈 풀기</div>`)
        : el("a", { class: "next", href: "../index.html" }, `<div class="lbl">챕터 ${ch.no} 끝 ▶</div><div class="ttl">목차로 돌아가기</div>`)));
    main.append(pager);
    body.append(top, main);
  }
  function para(t) { return [].concat(t).map((x) => `<p>${x}</p>`).join(""); }

  /* ---------------- 챕터 퀴즈 항목 ---------------- */
  function quizItem(ch) {
    const bank = (window.QUIZ || {})[ch.id];
    if (!bank || !window.QUIZ_STATS) return "";
    const best = window.QUIZ_STATS.best(window.BOOK, ch.id);
    const wrong = window.QUIZ_STATS.wrongCount(window.BOOK, ch.id);
    const pass = best && best.score / best.total >= 0.8;
    const stat = best ? `최고 ${best.score}/${best.total}${pass ? " · ✅ 통과" : ""}` : `${bank.length}문제 · 아직 안 풀었어요`;
    return `<li class="quiz-li"><a href="${ch.id}/quiz.html"><span class="no">📝</span><span><span class="t">챕터 ${ch.no} 확인 퀴즈</span><span class="s">${stat}${wrong ? ` · 오답 ${wrong}개` : ""}</span></span><span class="ck">${pass ? "🏅" : "▶"}</span></a>` +
      (wrong ? `<a class="quiz-wrong" href="${ch.id}/quiz.html?wrong=1">❌ 틀린 문제만 다시 풀기 (${wrong})</a>` : "") + `</li>`;
  }

  /* ---------------- 엔지니어별 목차 ---------------- */
  function renderBook() {
    const book = window.BOOK, body = document.body;
    document.title = `${book.engineer} · 엔지니어 개념서`;
    let total = 0, done = 0;
    const main = el("main", { class: "wrap" });
    main.append(el("section", { class: "idx-hero" },
      `<span class="chip">${book.category} › ${book.engineer}</span><h1>${book.icon || ""} ${book.engineer}</h1><p>${book.intro}</p>`));
    main.append(el("div", { class: "howto" }, `
      <div><b>💡</b>비유로 먼저 감 잡기</div><div><b>🎬</b>단계별로 움직임 보기</div>
      <div><b>🛠️</b>내 실무에 연결하기</div><div><b>📊</b>표로 정리하기</div>`));
    const prog = el("div"); main.append(prog);
    const foldKey = (ch) => `fold:${book.key}:${ch.id}`;
    const tools = el("div", { class: "fold-tools" }, `<button type="button" data-all="open">모두 펼치기</button><button type="button" data-all="close">모두 접기</button>`);
    main.append(tools);
    const boxes = [];
    /* 기본: 펼침, 퀴즈 통과 챕터는 자동으로 접힘. 직접 접고 편 상태는 '그때의 통과 여부'와 함께 저장해
       통과 여부가 바뀌면(새로 통과) 다시 기본 규칙(접힘)을 따른다 */
    const chPassed = (ch) => {
      if (!window.QUIZ_STATS || !(window.QUIZ || {})[ch.id]) return false;
      const b = window.QUIZ_STATS.best(book, ch.id);
      return !!(b && b.score / b.total >= 0.8);
    };
    const showFold = (box, closed) => {
      box.classList.toggle("collapsed", closed);
      const hd = box.querySelector(".ch-head"); if (hd) hd.setAttribute("aria-expanded", closed ? "false" : "true");
    };
    const setFold = (box, ch, closed) => {
      showFold(box, closed);
      store.set(foldKey(ch), (closed ? "c" : "o") + (chPassed(ch) ? "1" : "0"));
    };
    const initFold = (box, ch) => {
      const pass = chPassed(ch), v = store.get(foldKey(ch)) || "";
      const manual = v.length === 2 && v[1] === (pass ? "1" : "0");
      showFold(box, manual ? v[0] === "c" : pass);
    };
    tools.addEventListener("click", (e) => {
      const b = e.target.closest("button[data-all]"); if (!b) return;
      boxes.forEach(([bx, c]) => setFold(bx, c, b.dataset.all === "close"));
    });
    book.chapters.forEach((ch) => {
      const box = el("section", { class: "chapter" + (ch.concepts ? "" : " locked") });
      let cd = 0;
      const list = ch.concepts ? ch.concepts.map((c, k) => {
        const ok = store.get(`done:${book.key}:${c.id}`) === "1"; if (ok) cd++;
        return `<li><a href="${c.file}"><span class="no">${ch.no}-${k + 1}</span><span><span class="t">${c.title}</span><span class="s">${c.summary}</span></span><span class="ck">${ok ? "✅" : "⬜"}</span></a></li>`;
      }).join("") + quizItem(ch) : "";
      if (ch.concepts) { total += ch.concepts.length; done += cd; }
      const rm = (window.ROADMAP || []).filter((r) => r.ch === ch.no);
      const rmHtml = rm.length ? `<div class="rm-tags ch-rm"><span>roadmap.sh 토픽 ${rm.length}개</span>${rm.map((r) =>
        `<em class="${r.c && ch.concepts ? "ok" : ""}">${r.t}</em>`).join("")}</div>` : "";
      box.innerHTML = `<div class="ch-head"><div class="ch-no">${ch.no}</div><div><h2>${ch.title}</h2><p>${ch.desc}</p></div>
        <span class="ch-prog">${ch.concepts ? `${chPassed(ch) ? "🏅 퀴즈 통과 · " : ""}${cd} / ${ch.concepts.length} 이해` : "🔒 준비 중"}</span><span class="ch-fold" aria-hidden="true">▾</span></div>${rmHtml}${list ? `<ul class="c-list">${list}</ul>` : ""}`;
      const head = box.querySelector(".ch-head");
      head.setAttribute("role", "button"); head.setAttribute("tabindex", "0");
      head.title = "클릭해서 접기 / 펼치기";
      const toggle = () => setFold(box, ch, !box.classList.contains("collapsed"));
      head.addEventListener("click", toggle);
      head.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); } });
      initFold(box, ch);
      boxes.push([box, ch]);
      main.append(box);
    });
    const pct = total ? Math.round((done / total) * 100) : 0;
    const rmAll = window.ROADMAP || [];
    const rmDone = rmAll.filter((r) => r.c && (book.chapters.find((c) => c.no === r.ch) || {}).concepts).length;
    prog.innerHTML = `<div style="font-size:14px;color:var(--sub)">내 이해 진도: ${done} / ${total} 개념 (${pct}%)</div><div class="bar"><i style="width:${pct}%"></i></div>` +
      (rmAll.length ? `<div style="font-size:14px;color:var(--sub);margin-top:10px">로드맵 반영: ${rmDone} / ${rmAll.length} 토픽 작성 완료${rmDone === rmAll.length ? " · ✅ 전체 토픽 반영 완료" : " · 나머지는 각 챕터에 배정됨"}</div><div class="bar"><i style="width:${Math.round(rmDone / rmAll.length * 100)}%;background:var(--accent)"></i></div>` : "");
    body.append(el("header", { class: "topbar" }, `<div class="wrap"><a class="brand" href="../../index.html">📘 엔지니어 개념서</a><span class="crumb">› ${book.category} › ${book.engineer}</span></div>`), main);
  }

  /* ---------------- 전체 홈 (엔지니어 종류 → 엔지니어) ---------------- */
  function renderHome() {
    const cat = window.CATALOG, body = document.body;
    const main = el("main", { class: "wrap" });
    main.append(el("section", { class: "idx-hero" }, `<h1>📘 엔지니어 개념서</h1><p>${cat.intro}</p>`));
    cat.categories.forEach((g) => {
      const box = el("section", { class: "chapter" + (g.engineers.some((e) => e.href) ? "" : " locked") });
      const list = g.engineers.map((e) => e.href
        ? `<li><a href="${e.href}"><span class="no" style="font-size:24px">${e.icon}</span><span><span class="t">${e.name}</span><span class="s">${e.desc}</span></span><span class="ck">▶</span></a></li>`
        : `<li><a style="cursor:default;opacity:.55"><span class="no" style="font-size:24px">${e.icon}</span><span><span class="t">${e.name}</span><span class="s">${e.desc}</span></span><span class="ck" style="font-size:13px">준비 중</span></a></li>`).join("");
      box.innerHTML = `<div class="ch-head"><div class="ch-no">${g.icon}</div><div><h2>${g.name}</h2><p>${g.desc}</p></div></div><ul class="c-list">${list}</ul>`;
      main.append(box);
    });
    body.append(el("header", { class: "topbar" }, `<div class="wrap"><span class="brand">📘 엔지니어 개념서</span></div>`), main);
  }

  window.addEventListener("DOMContentLoaded", () => {
    const v = document.body.dataset.view;
    if (v === "concept") renderConcept();
    else if (v === "book") renderBook();
    else if (v === "home") renderHome();
  });
})();
