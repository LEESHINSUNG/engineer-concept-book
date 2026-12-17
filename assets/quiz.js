/* 엔지니어 개념서 — 챕터 확인 퀴즈 엔진
   문제 형식
   - { type: "mc", id, concept, q, choices: [4개], answer: 정답 인덱스, explain }
   - { type: "order", id, concept, q, items: [정답 순서], explain }
   - { type: "calc", id, concept, gen: "bcast" | "network" | "hosts" }  ← 풀 때마다 숫자가 바뀜
*/
(function () {
  const NUM = ["①", "②", "③", "④", "⑤", "⑥"];
  const PASS = 0.8;
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
  };
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const el = (tag, attrs = {}, html) => { const e = document.createElement(tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (html != null) e.innerHTML = html; return e; };

  /* ---------- 오답 노트 ---------- */
  const wrongKey = (book) => `quiz:wrong:${book.key}`;
  const getWrong = (book) => { try { return JSON.parse(store.get(wrongKey(book)) || "[]"); } catch (e) { return []; } };
  const setWrong = (book, arr) => store.set(wrongKey(book), JSON.stringify([...new Set(arr)]));
  const bestKey = (book, chId) => `quiz:best:${book.key}:${chId}`;
  window.QUIZ_STATS = {
    best(book, chId) { const v = store.get(bestKey(book, chId)); return v == null ? null : JSON.parse(v); },
    wrongCount(book, chId) { return getWrong(book).filter((w) => !chId || w.startsWith(chId + ":")).length; },
  };

  /* ---------- 계산형 문제 생성 (서브넷) ---------- */
  const toIp = (n) => [24, 16, 8, 0].map((s) => (n >>> s) & 255).join(".");
  const maskOf = (p) => (p === 0 ? 0 : (0xffffffff << (32 - p)) >>> 0);
  function genCalc(q) {
    const uniq = (correct, cands) => {
      const out = [correct];
      cands.forEach((c) => { if (out.length < 4 && !out.includes(c)) out.push(c); });
      let k = 1; while (out.length < 4) { const c = typeof correct === "number" ? correct + k * 7 : correct + "(" + k + ")"; if (!out.includes(c)) out.push(c); k++; }
      return out;
    };
    if (q.gen === "hosts") {
      const p = rnd(22, 30), n = 2 ** (32 - p);
      const ch = uniq(`${(n - 2).toLocaleString()}대`, [`${n.toLocaleString()}대`, `${(n - 1).toLocaleString()}대`, `${(n / 2 - 2).toLocaleString()}대`, `${(n * 2 - 2).toLocaleString()}대`]);
      return { ...q, type: "mc", q: `/${p} 서브넷 하나에서 기기에 줄 수 있는 IP(사용 가능한 호스트)는 몇 개일까요?`, choices: ch, answer: 0,
        explain: `호스트 비트 = 32 − ${p} = ${32 - p}비트 → 주소 2^${32 - p} = ${n.toLocaleString()}개. 네트워크 주소와 브로드캐스트 주소 2개를 빼면 <b>${(n - 2).toLocaleString()}대</b>예요.` };
    }
    const p = rnd(25, 29);
    const ip = ((rnd(10, 10) << 24) | (rnd(0, 30) << 16) | (rnd(0, 250) << 8) | rnd(1, 254)) >>> 0;
    const m = maskOf(p), net = (ip & m) >>> 0, bc = (net | (~m >>> 0)) >>> 0, size = 2 ** (32 - p);
    const mOther = maskOf(p + 1), netO = (ip & mOther) >>> 0, bcO = (netO | (~mOther >>> 0)) >>> 0;
    const explain = `/${p}의 블록 크기는 2^${32 - p} = <b>${size}</b>. 마지막 칸 ${ip & 255}를 ${size}의 배수로 내리면 네트워크 주소 <b>${toIp(net)}</b>, 다음 블록 직전이 브로드캐스트 <b>${toIp(bc)}</b>예요.`;
    if (q.gen === "network") {
      return { ...q, type: "mc", q: `<code>${toIp(ip)}/${p}</code>가 속한 <b>네트워크 주소</b>는?`,
        choices: uniq(toIp(net), [toIp(net + 1), toIp(bc), toIp(netO), toIp((net - size) >>> 0)]), answer: 0, explain };
    }
    return { ...q, type: "mc", q: `<code>${toIp(ip)}/${p}</code>가 속한 서브넷의 <b>브로드캐스트 주소</b>는?`,
      choices: uniq(toIp(bc), [toIp(bc - 1), toIp(net), toIp(bcO), toIp((bc + size) >>> 0)]), answer: 0, explain };
  }

  /* ---------- 퀴즈 화면 ---------- */
  function renderQuiz() {
    const body = document.body, book = window.BOOK, chId = body.dataset.chapter;
    const ch = book.chapters.find((c) => c.id === chId);
    const bank = (window.QUIZ || {})[chId] || [];
    const conceptOf = (id) => (ch.concepts || []).find((c) => c.id === id);
    document.title = `챕터 ${ch.no} 확인 퀴즈 · ${book.engineer}`;

    body.append(el("header", { class: "topbar" }, `<div class="wrap">
      <a class="brand" href="../../../index.html">📘 엔지니어 개념서</a>
      <span class="crumb">› <a href="../index.html">${book.engineer}</a> › ${ch.no}. ${ch.title} › 퀴즈</span>
      <span class="spacer"></span><span class="prog qz-prog"></span></div>`));
    const main = el("main", { class: "wrap" });
    body.append(main);

    function start(onlyWrong) {
      const wrong = getWrong(book);
      let pool = bank;
      if (onlyWrong) pool = bank.filter((q) => wrong.includes(`${chId}:${q.id}`));
      if (!pool.length) pool = bank;
      const qs = shuffle(pool).map((q) => {
        const g = q.type === "calc" ? genCalc(q) : q;
        if (g.type === "mc") {
          const order = shuffle(g.choices.map((_, i) => i));
          return { ...g, shown: order.map((i) => g.choices[i]), correct: order.indexOf(g.answer) };
        }
        return { ...g };
      });
      run(qs, onlyWrong);
    }

    function run(qs, onlyWrong) {
      let i = 0;
      const results = [];
      const prog = document.querySelector(".qz-prog");
      main.innerHTML = "";
      main.append(el("section", { class: "hero" },
        `<span class="chip">챕터 ${ch.no} · ${ch.title}</span><h1>${onlyWrong ? "틀린 문제 다시 풀기" : `챕터 ${ch.no} 확인 퀴즈`}</h1>
         <p class="summary">${qs.length}문제 · ${Math.ceil(qs.length * PASS)}문제 이상 맞히면 통과 · 틀리면 해설과 개념 페이지 링크가 나와요</p>`));
      const bar = el("div", { class: "bar qz-bar" }, `<i style="width:0%"></i>`);
      const card = el("section", { class: "sec qz-card" });
      main.append(bar, card);

      const show = () => {
        const q = qs[i];
        prog.textContent = `${i + 1} / ${qs.length}`;
        bar.firstChild.style.width = `${(i / qs.length) * 100}%`;
        card.innerHTML = "";
        const c = conceptOf(q.concept);
        card.append(el("div", { class: "qz-meta" }, `문제 ${i + 1}${c ? ` · <span>${c.title}</span>` : ""}${q.type === "order" ? " · <b>순서 맞추기</b>" : ""}`));
        card.append(el("div", { class: "qz-q" }, q.q));
        const fb = el("div", { class: "qz-fb" });
        const next = el("button", { class: "btn primary qz-next" }, i === qs.length - 1 ? "결과 보기 ▶" : "다음 문제 ▶");
        next.style.display = "none";
        next.onclick = () => { i++; i < qs.length ? show() : finish(); };

        const done = (ok, yourText) => {
          results.push({ q, ok });
          const w = getWrong(book), key = `${chId}:${q.id}`;
          setWrong(book, ok ? w.filter((x) => x !== key) : w.concat(key));
          fb.className = "qz-fb " + (ok ? "ok" : "ng");
          fb.innerHTML = `<div class="qz-verdict">${ok ? "✅ 정답!" : "❌ 아쉬워요"}</div>${yourText || ""}<p>${q.explain || ""}</p>` +
            (c ? `<a class="qz-link" href="${c.file.split("/").pop()}" target="_blank">📖 「${c.title}」 다시 보기 ↗</a>` : "");
          next.style.display = "";
          next.focus();
        };

        if (q.type === "mc") {
          const list = el("div", { class: "qz-choices" });
          q.shown.forEach((t, k) => {
            const b = el("button", { class: "qz-choice" }, `<span class="qz-num">${NUM[k]}</span><span>${t}</span>`);
            b.onclick = () => {
              [...list.children].forEach((x, j) => { x.disabled = true; if (j === q.correct) x.classList.add("right"); });
              if (k !== q.correct) b.classList.add("wrong");
              done(k === q.correct, k === q.correct ? "" : `<p>정답은 <b>${NUM[q.correct]} ${q.shown[q.correct]}</b></p>`);
            };
            list.append(b);
          });
          card.append(list);
        } else if (q.type === "order") {
          const picked = [];
          const slots = el("div", { class: "qz-slots" });
          const pool = el("div", { class: "qz-pool" });
          const ctr = el("div", { class: "controls" });
          const reset = el("button", { class: "btn" }, "↺ 다시 고르기");
          const check = el("button", { class: "btn primary" }, "확인");
          check.disabled = true;
          const items = shuffle(q.items);
          const drawSlots = () => {
            slots.innerHTML = q.items.map((_, k) => `<div class="qz-slot ${picked[k] ? "filled" : ""}"><b>${k + 1}</b>${picked[k] || "&nbsp;"}</div>`).join("");
            check.disabled = picked.length !== q.items.length;
          };
          items.forEach((t) => {
            const b = el("button", { class: "qz-chip" }, t);
            b.onclick = () => { picked.push(t); b.disabled = true; drawSlots(); };
            pool.append(b);
          });
          reset.onclick = () => { picked.length = 0; [...pool.children].forEach((b) => (b.disabled = false)); drawSlots(); };
          check.onclick = () => {
            const ok = picked.every((t, k) => t === q.items[k]);
            [...pool.children].forEach((b) => (b.disabled = true)); reset.disabled = true; check.disabled = true;
            slots.innerHTML = q.items.map((t, k) => `<div class="qz-slot filled ${picked[k] === t ? "right" : "wrong"}"><b>${k + 1}</b>${picked[k]}${picked[k] === t ? "" : ` <small>→ ${t}</small>`}</div>`).join("");
            done(ok, ok ? "" : `<p>정답 순서: <b>${q.items.join(" → ")}</b></p>`);
          };
          ctr.append(reset, check);
          card.append(el("p", { class: "qz-hint" }, "아래 항목을 <b>순서대로</b> 눌러 주세요."), slots, pool, ctr);
          drawSlots();
        }
        card.append(fb, next);
      };

      const finish = () => {
        const score = results.filter((r) => r.ok).length, total = results.length, pass = score / total >= PASS;
        bar.firstChild.style.width = "100%";
        prog.textContent = "결과";
        if (!onlyWrong) {
          const prev = window.QUIZ_STATS.best(book, chId);
          if (!prev || score / total > prev.score / prev.total) store.set(bestKey(book, chId), JSON.stringify({ score, total, at: Date.now() }));
        }
        const wrongLeft = window.QUIZ_STATS.wrongCount(book, chId);
        card.innerHTML = `
          <div class="qz-result ${pass ? "pass" : "fail"}">
            <div class="qz-score">${score} <small>/ ${total}</small></div>
            <div class="qz-badge">${pass ? "🎉 통과! 이 챕터의 핵심을 잘 기억하고 있어요" : "📚 조금만 더! 틀린 개념을 다시 보고 도전해 보세요"}</div>
          </div>
          <h3 class="qz-h">문제별 결과</h3>
          <ul class="qz-review">${results.map((r, k) => {
            const c = conceptOf(r.q.concept);
            return `<li class="${r.ok ? "ok" : "ng"}"><span>${r.ok ? "✅" : "❌"}</span><span class="t">${k + 1}. ${r.q.q.replace(/<[^>]+>/g, "")}</span>${c ? `<a href="${c.file.split("/").pop()}">${c.title}</a>` : ""}</li>`;
          }).join("")}</ul>`;
        const ctr = el("div", { class: "controls qz-end" });
        const again = el("button", { class: "btn primary" }, "↻ 처음부터 다시");
        again.onclick = () => start(false);
        ctr.append(again);
        if (wrongLeft) {
          const w = el("button", { class: "btn" }, `❌ 틀린 문제만 다시 풀기 (${wrongLeft})`);
          w.onclick = () => start(true);
          ctr.append(w);
        }
        ctr.append(el("a", { class: "btn", href: "../index.html" }, "목차로"));
        card.append(ctr);
      };
      show();
    }

    start(new URLSearchParams(location.search).get("wrong") === "1");
  }

  window.addEventListener("DOMContentLoaded", () => {
    if (document.body.dataset.view === "quiz") renderQuiz();
  });
})();
