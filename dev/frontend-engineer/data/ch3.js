/* 챕터 3. JavaScript와 TypeScript */
window.BOOK.chapters.find((c) => c.id === "ch3").concepts = [
  /* ---------- 3-1 JS 핵심 ---------- */
  {
    id: "js-basics", file: "ch3/01-js-basics.html",
    title: "JavaScript 핵심: 값·스코프·클로저",
    summary: "원시값과 객체(참조)의 차이, 블록 스코프, 함수가 태어난 환경을 기억하는 클로저, this의 규칙",
    analogy: {
      icon: "🎒", title: "도시락 가방을 멘 함수",
      text: [
        "함수는 만들어질 때 주변 변수들을 <b>도시락 가방</b>에 챙겨 나가요. 나중에 어디서 실행되든 그 가방을 열어 쓸 수 있어요. 이게 <b>클로저</b>예요.",
        "객체는 <b>집 주소</b>를 건네는 것과 같아요. 주소를 복사해 줘도 집은 하나라서, 한쪽이 가구를 바꾸면 다른 쪽에서도 바뀌어 보여요(참조).",
      ],
    },
    scene: {
      nodes: [
        { id: "prim", kind: "box", label: "원시값: number · string · boolean · null · undefined · bigint · symbol", x: 20, y: 20, w: 470, h: 40, color: "blue" },
        { id: "a", kind: "box", label: "let a = { n: 1 }", x: 20, y: 90, w: 180, h: 40, color: "green" },
        { id: "b", kind: "box", label: "let b = a", x: 20, y: 160, w: 180, h: 40, color: "green" },
        { id: "heap", kind: "box", label: "힙의 객체 { n: 1 }", x: 300, y: 120, w: 190, h: 50, color: "orange" },
        { id: "fn", kind: "box", label: "function counter() { let c = 0; return () => ++c }", x: 20, y: 250, w: 470, h: 40, color: "purple", hidden: true },
        { id: "bag", kind: "box", label: "🎒 클로저: c = 0 → 1 → 2", x: 540, y: 240, w: 240, h: 60, color: "purple", hidden: true },
        { id: "sc", kind: "box", label: "const · let = 블록 스코프 / var ✗", x: 540, y: 20, w: 240, h: 40, color: "gray" },
        { id: "eq", kind: "box", label: "=== 엄격 비교 (== ✗)", x: 540, y: 90, w: 240, h: 40, color: "gray" },
      ],
      links: [{ from: "a", to: "heap" }, { from: "b", to: "heap", dashed: true, id: "lb", hidden: true }, { from: "fn", to: "bag", dashed: true, id: "lf", hidden: true }],
    },
    steps: [
      { title: "원시값과 객체", text: "원시값 7종은 <b>값 자체</b>가 복사되고 불변이에요. 나머지는 모두 <b>객체</b>(배열·함수 포함)이고, 변수에는 객체의 <b>참조(주소)</b>가 담겨요.",
        do: [{ hl: "prim a heap" }] },
      { title: "참조 공유", text: "<b>b = a</b>는 객체를 복사하지 않고 <b>같은 객체</b>를 가리켜요. b.n = 2 하면 a.n도 2. React 상태를 직접 바꾸면 안 되는 이유예요(새 객체를 만들어야 변화 감지).",
        do: [{ show: "lb" }, { hl: "b heap" }, { move: { path: "b heap", label: "b.n = 2", color: "red" } }] },
      { title: "스코프", text: "<b>const</b>(재할당 불가)를 기본으로, 바뀌는 값만 <b>let</b>. 둘 다 <b>블록 { }</b> 안에서만 보여요. 함수 스코프·호이스팅으로 사고를 부르는 <b>var</b>는 쓰지 않아요.",
        do: [{ hl: "sc eq" }] },
      { title: "클로저", text: "counter()가 끝나도 반환된 함수는 <b>c를 기억</b>해요. 호출할 때마다 1, 2, 3… React 훅, 이벤트 핸들러, 디바운스 모두 클로저 위에서 동작해요.",
        do: [{ show: "fn bag lf" }, { move: { path: "fn bag", label: "++c", color: "purple" } }] },
      { title: "this", text: "일반 함수의 <b>this는 '어떻게 호출됐나'</b>로 정해지고(obj.f()면 obj), <b>화살표 함수</b>는 자기 this가 없어 바깥 this를 그대로 써요. 콜백엔 화살표 함수가 안전해요.",
        do: [{ note: { id: "n1", x: 660, y: 170, text: "화살표 함수 = 바깥 this", color: "blue" } }] },
    ],
    explain: [
      "<b>JavaScript</b>는 ECMAScript 표준(매년 개정: ES2015=ES6 이후 해마다 ES2016…)을 따르는 동적 타입 언어로, 브라우저와 Node.js·Deno·Bun에서 실행돼요. <b>타입</b>: 원시값 7종(number, string, boolean, null, undefined, bigint, symbol)과 객체. typeof null === 'object'는 역사적 버그예요. 비교는 <b>===</b>(타입 변환 없음)를 쓰고, falsy 값(false, 0, '', null, undefined, NaN)을 기억해요. 기본값에는 <b>??</b>(null·undefined만)와 <b>?.</b>(옵셔널 체이닝)를 써요.",
      "<b>스코프와 클로저</b>: 렉시컬 스코프(코드를 <b>작성한 위치</b>로 변수 범위가 결정), const·let 블록 스코프와 TDZ(선언 전 접근 시 에러), var의 함수 스코프·호이스팅. <b>클로저</b>는 함수가 선언된 환경(렉시컬 환경)을 기억하는 것으로, 데이터 은닉·팩토리·메모이제이션·이벤트 핸들러에 쓰여요. React에서 오래된 state를 읽는 'stale closure' 문제의 원인이기도 해요.",
      "<b>객체와 함수</b>: 프로토타입 기반 상속(class 문법은 그 위의 문법적 설탕), this 바인딩 규칙(일반 호출, 메서드 호출, new, call·apply·bind, 화살표 함수의 렉시컬 this), 얕은 복사(스프레드 {...obj}, [...arr])와 깊은 복사(<b>structuredClone</b>), 불변 업데이트(map·filter·스프레드, ES2023의 toSorted·toReversed·with), 구조 분해 할당, 나머지·스프레드 매개변수, 배열 메서드(map, filter, reduce, find, some, every, flatMap), Map·Set, 예외 처리(try/catch, Error 객체, cause).",
    ],
    points: [
      "원시값은 <b>값 복사</b>, 객체는 <b>참조 공유</b>",
      "<b>const 기본</b>, 필요할 때 let, <b>var ✗</b>, 비교는 <b>===</b>",
      "<b>클로저</b> = 함수가 태어난 환경을 기억",
      "this는 <b>호출 방식</b>으로, 화살표 함수는 <b>바깥 this</b>",
      "불변 업데이트: <b>스프레드 · map · structuredClone</b>",
    ],
    practice: [
      { tag: "React", text: "setItems(items.push(x))처럼 배열을 직접 바꾸면 참조가 같아서 React가 변화를 감지하지 못해요. setItems(prev => [...prev, x])처럼 새 배열을 만들어야 해요. 함수형 업데이트(prev => …)를 쓰면 클로저에 갇힌 오래된 값 문제도 피할 수 있어요." },
      { tag: "실무", text: "API 응답의 깊은 필드를 읽을 때 res.data.user.address.zip 대신 res.data?.user?.address?.zip ?? '' 처럼 옵셔널 체이닝과 ??를 쓰면 중간 값이 없을 때 화면 전체가 깨지는 'Cannot read properties of undefined' 오류를 막아요. 단, 0이나 ''를 유효 값으로 둬야 하면 || 대신 ??를 써야 해요." },
    ],
    tables: [{
      title: "변수 선언 비교",
      head: ["", "var", "let", "const"],
      rows: [
        ["스코프", "함수", "블록", "블록"],
        ["재할당", "O", "O", "X"],
        ["재선언", "O", "X", "X"],
        ["선언 전 접근", "undefined (호이스팅)", "에러 (TDZ)", "에러 (TDZ)"],
        ["권장", "✗", "바뀌는 값", "기본"],
      ],
    }, {
      title: "|| vs ??",
      head: ["식", "결과", "이유"],
      rows: [["0 || 10", "10", "0은 falsy"], ["0 ?? 10", "0", "null·undefined만 대체"], ["'' || '없음'", "'없음'", "''는 falsy"], ["null ?? '없음'", "'없음'", "null 대체"]],
    }],
    terms: [
      ["원시값", "더 쪼갤 수 없는 불변 값 (number·string 등)"],
      ["참조", "객체가 있는 위치를 가리키는 값"],
      ["스코프", "변수가 보이는 범위"],
      ["클로저", "선언 당시의 환경을 기억하는 함수"],
      ["호이스팅", "선언이 스코프 맨 위로 끌어올려진 것처럼 동작하는 현상"],
      ["옵셔널 체이닝", "?. 로 중간 값이 없으면 undefined를 돌려주는 문법"],
    ],
  },

  /* ---------- 3-2 비동기 ---------- */
  {
    id: "js-async", file: "ch3/02-js-async.html",
    title: "비동기: 이벤트 루프·Promise·async/await",
    summary: "JS는 한 번에 한 가지 일만 한다(싱글 스레드). 기다리는 일은 브라우저에 맡기고, 끝나면 큐를 통해 돌아온다",
    analogy: {
      icon: "🍔", title: "진동벨 주는 햄버거 가게",
      text: [
        "점원(JS)은 한 명뿐이에요. 주문을 받고 <b>진동벨</b>(Promise)을 주면 손님은 자리에서 기다리고, 점원은 다음 손님을 받아요.",
        "햄버거가 다 되면(응답 도착) 벨이 울리고 <b>대기 줄</b>(큐)에 서요. 점원은 지금 하던 일을 끝낸 뒤 줄 선 순서대로 처리해요.",
      ],
    },
    scene: {
      nodes: [
        { id: "stack", kind: "box", label: "콜 스택 (JS 실행: 한 번에 하나)", x: 30, y: 40, w: 230, h: 130, color: "blue" },
        { id: "web", kind: "box", label: "Web API (fetch · 타이머)", x: 520, y: 40, w: 250, h: 130, color: "orange" },
        { id: "micro", kind: "box", label: "마이크로태스크 큐 (Promise.then · await 이후)", x: 300, y: 220, w: 470, h: 44, color: "purple" },
        { id: "macro", kind: "box", label: "태스크 큐 (setTimeout · 클릭 이벤트)", x: 300, y: 290, w: 470, h: 44, color: "green" },
        { id: "loop", icon: "🔄", label: "이벤트 루프", x: 145, y: 280, size: 46 },
      ],
      links: [{ from: "stack", to: "web" }, { from: "web", to: "micro", dashed: true }, { from: "web", to: "macro", dashed: true }, { from: "loop", to: "stack", dashed: true }],
    },
    steps: [
      { title: "싱글 스레드", text: "JS 엔진은 <b>콜 스택</b> 하나로 한 번에 한 함수만 실행해요. 여기서 무거운 계산을 오래 하면 클릭·스크롤·렌더링이 <b>멈춰요</b>.",
        do: [{ hl: "stack" }] },
      { title: "기다리는 일은 맡긴다", text: "fetch·setTimeout은 <b>브라우저(Web API)</b>에 맡기고 JS는 바로 다음 줄로 가요. 그래서 '비동기'예요.",
        do: [{ move: { path: "stack web", label: "fetch()", color: "orange" } }, { hl: "web" }] },
      { title: "끝나면 큐로", text: "응답이 오면 Promise 후속 작업은 <b>마이크로태스크 큐</b>, 타이머·이벤트 콜백은 <b>태스크 큐</b>에 들어가요.",
        do: [{ move: [{ path: "web micro", label: ".then", color: "purple" }, { path: "web macro", label: "click", color: "green", delay: 400 }] }] },
      { title: "이벤트 루프", text: "스택이 비면 이벤트 루프가 ① <b>마이크로태스크를 전부</b> ② 태스크 하나 ③ 필요하면 화면 그리기 순으로 반복해요. 그래서 Promise.then이 setTimeout(0)보다 먼저 실행돼요.",
        do: [{ hl: "loop micro" }, { move: { path: "loop stack", label: "다음 일", color: "blue" } }] },
      { title: "async/await", text: "<b>await</b>는 Promise가 끝날 때까지 그 함수만 잠시 멈추고 스레드는 양보해요. 동기 코드처럼 읽히고, 에러는 <b>try/catch</b>로 잡아요. 서로 독립된 요청은 <b>Promise.all</b>로 병렬로.",
        do: [{ note: { id: "n1", x: 390, y: 120, text: "await = 함수만 대기", color: "purple" } }] },
    ],
    explain: [
      "<b>JavaScript의 동시성 모델</b>: 메인 스레드의 JS 실행은 싱글 스레드(콜 스택 하나)이고, I/O·타이머·네트워크는 호스트 환경(브라우저·Node.js)이 처리해요. 완료된 작업의 콜백은 큐에 쌓이고 <b>이벤트 루프</b>가 스택이 비었을 때 꺼내 실행해요. 순서: 동기 코드 → <b>마이크로태스크 전부</b>(Promise 후속, queueMicrotask, MutationObserver) → 렌더링 기회(requestAnimationFrame, 스타일·레이아웃·페인트) → <b>태스크 하나</b>(setTimeout, 이벤트, 메시지) → 반복.",
      "<b>Promise</b>는 미래의 결과를 나타내는 객체로 pending → fulfilled 또는 rejected 상태를 가져요. then·catch·finally로 이어 붙이고, 조합 함수: <b>Promise.all</b>(모두 성공해야, 하나라도 실패하면 즉시 실패), <b>allSettled</b>(모두 끝날 때까지, 각각 결과), <b>race</b>(먼저 끝난 것), <b>any</b>(먼저 성공한 것). <b>async 함수</b>는 항상 Promise를 반환하고, await로 결과를 기다려요. 순서가 상관없는 요청을 for 안에서 await로 하나씩 하면 느려지는 실수(워터폴)가 흔해요.",
      "<b>실무 주의점</b>: 처리되지 않은 rejection(unhandledrejection), 요청 취소(<b>AbortController</b> — 컴포넌트가 사라졌거나 검색어가 바뀌면 이전 요청 취소), 타임아웃(AbortSignal.timeout), 경쟁 상태(늦게 온 이전 응답이 최신 결과를 덮어씀), 무거운 계산은 Web Worker로 옮기거나 쪼개기(긴 작업 50ms 이상은 INP 악화), 콜백 지옥 → Promise → async/await로의 발전.",
    ],
    points: [
      "JS 실행은 <b>싱글 스레드</b>, 오래 막으면 화면이 멈춤",
      "기다리는 일은 <b>Web API</b>에 맡기고 끝나면 <b>큐</b>로",
      "<b>마이크로태스크(Promise) 먼저</b>, 그다음 태스크(setTimeout)",
      "<b>async/await</b> + try/catch, 독립 요청은 <b>Promise.all</b>",
      "<b>AbortController</b>로 취소, 경쟁 상태 주의",
    ],
    practice: [
      { tag: "React", text: "useEffect에서 fetch할 때 const ctrl = new AbortController(); fetch(url, { signal: ctrl.signal }) 하고 cleanup에서 ctrl.abort()를 호출하면, 검색어를 빠르게 바꿀 때 늦게 도착한 이전 응답이 화면을 덮어쓰는 경쟁 상태를 막을 수 있어요. 실무에서는 TanStack Query가 이걸 대신 처리해 줘요." },
      { tag: "Django", text: "화면 하나에 사용자 정보·알림·대시보드 통계 API를 각각 await로 순서대로 부르면 응답 시간이 합쳐져요. 서로 독립이면 const [me, noti, stats] = await Promise.all([...])로 병렬로 부르세요. 반대로 DRF 쪽에서 한 화면에 필요한 데이터를 하나의 엔드포인트로 묶는 것도 방법이에요." },
    ],
    tables: [{
      title: "Promise 조합 함수",
      head: ["함수", "끝나는 시점", "실패 처리", "용도"],
      rows: [
        ["Promise.all", "모두 성공", "하나라도 실패하면 즉시 실패", "모두 필요한 병렬 요청"],
        ["Promise.allSettled", "모두 완료", "각각 결과로 반환", "일부 실패 허용"],
        ["Promise.race", "가장 먼저 완료", "먼저 끝난 게 실패면 실패", "타임아웃 경쟁"],
        ["Promise.any", "가장 먼저 성공", "모두 실패해야 실패", "여러 미러 중 빠른 것"],
      ],
    }],
    terms: [
      ["콜 스택", "실행 중인 함수가 쌓이는 곳"],
      ["이벤트 루프", "스택이 비면 큐의 작업을 꺼내 실행하는 반복"],
      ["마이크로태스크", "Promise 후속 작업처럼 태스크보다 먼저 실행되는 작업"],
      ["Promise", "비동기 작업의 미래 결과를 나타내는 객체"],
      ["async/await", "Promise를 동기 코드처럼 쓰게 하는 문법"],
      ["AbortController", "fetch 등 비동기 작업을 취소하는 API"],
    ],
  },

  /* ---------- 3-3 모듈과 모던 문법 ---------- */
  {
    id: "js-modules", file: "ch3/03-js-modules.html",
    title: "ES 모듈과 모던 JavaScript",
    summary: "import/export로 파일을 나누고 필요한 것만 가져온다. 번들러는 이 구조를 보고 안 쓰는 코드를 버린다",
    analogy: {
      icon: "🍱", title: "칸이 나뉜 도시락",
      text: [
        "예전엔 모든 반찬을 <b>한 그릇에 섞어</b>(전역 변수) 담아서 서로 맛이 섞였어요.",
        "모듈은 <b>칸 나뉜 도시락</b>이에요. 각 칸(파일)은 자기 것만 갖고, 내놓을 것만 <b>export</b>, 필요한 것만 <b>import</b>해요. 안 먹는 칸은 아예 안 싸요(트리 셰이킹).",
      ],
    },
    scene: {
      nodes: [
        { id: "utils", kind: "box", label: "utils.js — export formatDate, sum", x: 20, y: 40, w: 360, h: 50, color: "blue" },
        { id: "api", kind: "box", label: "api.js — export default client", x: 20, y: 140, w: 360, h: 50, color: "green" },
        { id: "app", kind: "box", label: "App.jsx — import { formatDate } from './utils'", x: 440, y: 90, w: 340, h: 50, color: "purple" },
        { id: "bundle", kind: "box", label: "번들: formatDate ✓ · sum ✗ (트리 셰이킹)", x: 440, y: 220, w: 340, h: 50, color: "orange", hidden: true },
        { id: "lazy", kind: "box", label: "import('./Chart') → 필요할 때 따로 로드 (코드 분할)", x: 20, y: 240, w: 360, h: 50, color: "gray", hidden: true },
      ],
      links: [{ from: "utils", to: "app" }, { from: "api", to: "app" }, { from: "app", to: "bundle", dashed: true, id: "lb", hidden: true }],
    },
    steps: [
      { title: "export", text: "파일마다 <b>자기 스코프</b>를 갖고, 밖에 내놓을 것만 <b>export</b>해요. 이름 있는 export(여러 개)와 <b>export default</b>(하나)가 있어요.",
        do: [{ hl: "utils api" }] },
      { title: "import", text: "<b>import { formatDate } from './utils'</b>로 필요한 것만 가져와요. 의존 관계가 코드에 명시돼서 도구가 분석할 수 있어요.",
        do: [{ move: { path: "utils app", label: "formatDate", color: "blue" } }, { hl: "app" }] },
      { title: "트리 셰이킹", text: "ES 모듈은 <b>정적</b>이라(최상단에서 고정된 경로) 번들러가 <b>안 쓰는 export를 제거</b>할 수 있어요. sum은 번들에서 빠져요.",
        do: [{ show: "bundle lb" }, { hl: "bundle" }] },
      { title: "동적 import", text: "<b>import()</b>는 실행 중에 모듈을 불러와요. 차트·에디터처럼 무거운 화면은 필요할 때만 받아 <b>첫 로딩을 가볍게</b> 해요(React.lazy).",
        do: [{ show: "lazy" }, { hl: "lazy" }] },
      { title: "모던 문법", text: "구조 분해, 스프레드, 템플릿 리터럴, 옵셔널 체이닝, 클래스 private 필드(#), top-level await… 대부분 브라우저가 지원하고, 번들러가 대상 브라우저에 맞게 변환해요.",
        do: [{ note: { id: "n1", x: 610, y: 300, text: "ES2015+ · 매년 개정", color: "blue" } }] },
    ],
    explain: [
      "<b>ES 모듈(ESM)</b>은 ES2015에서 표준화된 JavaScript 공식 모듈 시스템이에요. 파일 단위 스코프, export(이름 있는·default)·import(이름·별칭 as·네임스페이스 * as), <b>정적 구조</b>(트리 셰이킹 가능), 엄격 모드 기본, 브라우저에서 &lt;script type=\"module\"&gt;로 직접 사용 가능, 동적 import()는 Promise를 반환해요. 이전에는 전역 변수·IIFE, Node.js의 <b>CommonJS</b>(require·module.exports: 동적, 동기 로딩)가 쓰였고, 지금도 CJS·ESM 혼용 문제(package.json의 \"type\": \"module\", .mjs·.cjs)가 남아 있어요.",
      "<b>모던 문법 요약</b>(ES2015 이후): let·const, 화살표 함수, 클래스(+ private 필드 #, static 블록), 템플릿 리터럴, 구조 분해·기본값, 스프레드·나머지, 옵셔널 체이닝 ?.·널 병합 ??, 논리 할당(??=, ||=), 이터레이터·제너레이터, Map·Set·WeakMap, Symbol, async/await·for await, top-level await(모듈), Array.prototype.at·findLast·toSorted, Object.groupBy, 정규식 개선, 숫자 구분자(1_000_000). 새 제안은 TC39의 Stage 0~4 단계를 거쳐 표준이 돼요.",
      "<b>변환과 호환</b>: 번들러·트랜스파일러(Vite·esbuild·SWC·Babel)가 browserslist 대상에 맞춰 새 문법을 변환하고, 새 API는 폴리필(core-js)로 보충해요. 모듈 해석(상대 경로, 패키지 이름 → node_modules, package.json의 exports 필드), import map(번들러 없이 이름 매핑), 경로 별칭(@/components)은 tsconfig·번들러 설정을 맞춰야 해요.",
    ],
    points: [
      "<b>export · import</b> = 파일 단위 스코프와 명시적 의존",
      "ESM은 <b>정적</b> → 번들러가 <b>트리 셰이킹</b>",
      "<b>import()</b> 동적 로드 = 코드 분할",
      "CommonJS(require)와의 <b>혼용 문제</b> 주의",
      "새 문법은 <b>번들러가 대상 브라우저에 맞게 변환</b>",
    ],
    practice: [
      { tag: "React", text: "관리 화면에서 차트 라이브러리를 대시보드 한 곳에서만 쓴다면 const Chart = lazy(() => import('./Chart')) 와 <Suspense fallback={<Spinner/>}>로 감싸 보세요. 첫 화면 번들에서 수백 KB가 빠져 로그인 직후 화면이 빨리 떠요. 라우트 단위 분할은 React Router의 lazy 라우트로도 가능해요." },
      { tag: "Vite", text: "import { debounce } from 'lodash'는 CommonJS 빌드라 트리 셰이킹이 잘 안 돼서 전체가 들어올 수 있어요. lodash-es를 쓰거나 import debounce from 'lodash/debounce'처럼 가져오고, rollup-plugin-visualizer로 번들 구성을 그림으로 확인해 보세요." },
    ],
    tables: [{
      title: "ES 모듈 vs CommonJS",
      head: ["", "ES 모듈 (ESM)", "CommonJS (CJS)"],
      rows: [
        ["문법", "import / export", "require / module.exports"],
        ["분석", "정적 (트리 셰이킹 ○)", "동적 (트리 셰이킹 어려움)"],
        ["로딩", "비동기 가능, top-level await", "동기"],
        ["환경", "브라우저 표준 + Node.js", "Node.js 전통 방식"],
        ["현재", "표준, 신규 코드 기본", "레거시 패키지에 남음"],
      ],
    }],
    terms: [
      ["ES 모듈", "import/export를 쓰는 JavaScript 표준 모듈 시스템"],
      ["CommonJS", "require를 쓰는 Node.js의 전통 모듈 방식"],
      ["트리 셰이킹", "쓰지 않는 코드를 번들에서 제거하는 것"],
      ["동적 import", "실행 중에 모듈을 불러오는 import() 함수"],
      ["TC39", "ECMAScript 표준을 정하는 위원회"],
      ["폴리필", "구형 환경에 없는 기능을 코드로 채워 주는 것"],
    ],
  },

  /* ---------- 3-4 TypeScript ---------- */
  {
    id: "typescript", file: "ch3/04-typescript.html",
    title: "TypeScript와 타입 검사기",
    summary: "실행 전에 타입 오류를 잡는 정적 타입 검사. 빌드 시 타입은 지워지고 JavaScript만 남는다",
    analogy: {
      icon: "🔌", title: "콘센트 모양",
      text: [
        "콘센트와 플러그 <b>모양이 맞지 않으면 꽂히지 않죠</b>. 전기를 흘려 보기 전에(실행 전에) 잘못된 연결을 막아 줘요.",
        "TypeScript는 함수·컴포넌트의 '<b>입구 모양</b>'을 정해 둬요. 잘못된 값을 넘기면 <b>에디터에서 바로 빨간 줄</b>이 그어져요.",
      ],
    },
    scene: {
      nodes: [
        { id: "ts", kind: "box", label: "user.ts — function greet(u: User): string", x: 20, y: 40, w: 300, h: 50, color: "blue" },
        { id: "tsc", kind: "box", label: "타입 검사 (tsc · 에디터)", x: 380, y: 40, w: 180, h: 50, color: "purple" },
        { id: "err", kind: "box", label: "❌ 'name' 속성 없음", x: 600, y: 30, w: 180, h: 70, color: "red", hidden: true },
        { id: "strip", kind: "box", label: "변환: 타입만 지움", x: 380, y: 170, w: 180, h: 60, color: "gray" },
        { id: "js", kind: "box", label: "user.js (타입 없음)", x: 600, y: 175, w: 180, h: 50, color: "green" },
        { id: "zod", kind: "box", label: "런타임 데이터(API 응답)는 검사 못 함 → Zod 등으로 검증", x: 20, y: 280, w: 540, h: 44, color: "orange", hidden: true },
      ],
      links: [{ from: "ts", to: "tsc" }, { from: "ts", to: "strip" }, { from: "strip", to: "js" }],
    },
    steps: [
      { title: "타입을 적는다", text: "변수·매개변수·반환값에 <b>타입</b>을 붙여요. 많은 곳은 TypeScript가 <b>추론</b>해서 직접 안 적어도 돼요.",
        do: [{ hl: "ts" }] },
      { title: "실행 전에 잡는다", text: "<b>타입 검사기</b>가 오타·누락된 속성·undefined 가능성을 코드 작성 중에 알려 줘요. 자동 완성과 안전한 리팩터링도 덤이에요.",
        do: [{ move: { path: "ts tsc", label: "검사", color: "purple" } }, { show: "err" }, { hl: "err" }] },
      { title: "타입은 지워진다", text: "빌드 때 타입 정보는 <b>그냥 지워지고</b> JavaScript만 남아요. 그래서 실행 속도엔 영향이 없고, Vite는 검사 없이 지우기만 해서 빨라요(검사는 tsc --noEmit 따로).",
        do: [{ hide: "err" }, { move: { path: "ts strip js", label: "타입 제거", color: "green" } }] },
      { title: "런타임은 별개", text: "서버 응답·폼 입력 같은 <b>밖에서 들어오는 데이터</b>는 실행 때 정해져서 타입 검사가 보장 못 해요. <b>Zod</b> 같은 스키마로 검증하고 그 결과로 타입을 얻어요.",
        do: [{ show: "zod" }, { hl: "zod" }] },
      { title: "엄격하게", text: "tsconfig의 <b>strict: true</b>(null 검사 포함)를 켜고, <b>any</b>는 검사를 꺼 버리니 피해요. 모를 땐 unknown + 좁히기.",
        do: [{ note: { id: "n1", x: 680, y: 260, text: "strict ✓ · any ✗", color: "purple" } }] },
    ],
    explain: [
      "<b>타입 검사기</b>는 코드를 실행하지 않고 타입 오류를 찾는 도구로, 프론트엔드에서는 <b>TypeScript</b>(Microsoft, JS의 상위 집합)가 사실상 표준이에요. 과거 대안으로 Flow(Meta)와 JSDoc 주석 + // @ts-check 방식이 있어요. TypeScript 컴파일러는 Go로 다시 작성된 네이티브 버전(TypeScript 7, 'Project Corsa')이 개발되어 대규모 프로젝트 검사가 크게 빨라지고 있어요. Node.js는 타입 지우기(type stripping)로 .ts 파일을 바로 실행할 수 있게 됐어요.",
      "<b>핵심 문법</b>: 기본 타입(string, number, boolean, null, undefined, unknown, never, any), 배열·튜플, <b>객체 타입: interface와 type</b>, 선택 속성(?), readonly, <b>유니온(|)과 리터럴 타입</b>('admin' | 'user'), 교차(&), <b>타입 좁히기</b>(typeof, in, 판별 유니온의 kind 필드), 제네릭(&lt;T&gt;), 유틸리티 타입(Partial, Pick, Omit, Record, ReturnType), as const, satisfies, 타입 가드 함수, 모듈의 타입 선언(.d.ts, @types/패키지).",
      "<b>실무 설정과 습관</b>: tsconfig의 strict, noUncheckedIndexedAccess, 경로 별칭, moduleResolution: bundler. React에서는 Props 타입, 이벤트 타입(React.ChangeEvent&lt;HTMLInputElement&gt;), useState 제네릭. API 타입은 OpenAPI 스키마에서 자동 생성(openapi-typescript, Orval)하거나 tRPC로 공유. 런타임 검증은 <b>Zod</b>·Valibot(z.infer로 타입 추출). any 대신 unknown, 불필요한 as 단언 줄이기, CI에서 tsc --noEmit 실행.",
    ],
    points: [
      "TypeScript = <b>실행 전</b> 타입 오류 검사 (+ 자동 완성)",
      "빌드 시 <b>타입은 지워지고 JS만</b> 남음",
      "<b>외부 데이터</b>는 런타임 검증 (Zod)",
      "<b>유니온·좁히기·제네릭</b>이 핵심 문법",
      "<b>strict ✓</b>, <b>any ✗</b> (unknown + 좁히기)",
    ],
    practice: [
      { tag: "Django", text: "DRF에 drf-spectacular로 OpenAPI 스키마를 만들고 프론트에서 openapi-typescript로 타입을 생성하면, 백엔드 시리얼라이저 필드명이 바뀌었을 때 프론트 빌드가 바로 실패해서 '화면에서 값이 안 나와요' 버그를 배포 전에 잡을 수 있어요. CI에 스키마 생성 → 타입 생성 → tsc 검사를 넣어 두면 좋아요." },
      { tag: "React", text: "상태를 { loading: boolean; error?: string; data?: User[] }로 두면 불가능한 조합(loading이면서 data 있음)이 생겨요. type State = { kind: 'loading' } | { kind: 'error'; message: string } | { kind: 'ok'; data: User[] } 같은 판별 유니온으로 바꾸면 switch(state.kind)에서 타입이 자동으로 좁혀져 빠진 경우를 컴파일러가 알려 줘요." },
    ],
    tables: [{
      title: "interface vs type",
      head: ["", "interface", "type"],
      rows: [
        ["객체 모양", "○", "○"],
        ["유니온·튜플·리터럴", "✗", "○"],
        ["확장", "extends, 선언 병합", "& 교차"],
        ["관례", "공개 API·객체 모양", "유니온·조합·유틸리티"],
      ],
    }, {
      title: "any vs unknown",
      head: ["", "any", "unknown"],
      rows: [["아무 값 대입", "○", "○"], ["바로 사용", "○ (검사 꺼짐)", "✗ (좁힌 후 사용)"], ["권장", "피함", "타입 모를 때"]],
    }],
    terms: [
      ["정적 타입 검사", "실행하지 않고 코드의 타입 오류를 찾는 것"],
      ["타입 추론", "적지 않아도 값으로 타입을 알아내는 것"],
      ["유니온 타입", "여러 타입 중 하나 (A | B)"],
      ["타입 좁히기", "조건 검사로 타입 범위를 줄이는 것"],
      ["제네릭", "타입을 매개변수로 받는 재사용 가능한 타입"],
      ["Zod", "런타임 검증과 타입 추출을 함께 하는 스키마 라이브러리"],
    ],
  },

  /* ---------- 3-5 DOM과 이벤트 ---------- */
  {
    id: "dom-events", file: "ch3/05-dom-events.html",
    title: "DOM과 이벤트",
    summary: "브라우저가 HTML로 만든 객체 트리(DOM)를 JS가 읽고 바꾼다. 이벤트는 위에서 내려왔다가 다시 올라간다",
    analogy: {
      icon: "🏢", title: "회사 조직도와 사내 방송",
      text: [
        "DOM은 페이지의 <b>조직도</b>예요. 부서(요소) 아래 팀, 팀 아래 사람. JS는 조직도를 보고 사람을 찾아 바꾸거나 새로 뽑아요.",
        "누가 버튼을 누르면 그 사실이 <b>팀 → 부서 → 본부</b>로 위로 보고돼요(버블링). 그래서 본부(부모) 한 곳에서 모든 팀의 보고를 받을 수 있어요(이벤트 위임).",
      ],
    },
    scene: {
      nodes: [
        { id: "doc", kind: "box", label: "document", x: 300, y: 20, w: 200, h: 36, color: "gray" },
        { id: "ul", kind: "box", label: "<ul id=\"list\"> (리스너 1개)", x: 270, y: 100, w: 260, h: 40, color: "purple" },
        { id: "li1", kind: "box", label: "<li> 항목 1", x: 120, y: 200, w: 160, h: 40, color: "blue" },
        { id: "li2", kind: "box", label: "<li> 항목 2", x: 320, y: 200, w: 160, h: 40, color: "blue" },
        { id: "li3", kind: "box", label: "<li> 항목 3", x: 520, y: 200, w: 160, h: 40, color: "blue" },
        { id: "q", kind: "box", label: "querySelector · textContent · classList · append", x: 20, y: 300, w: 380, h: 40, color: "green", hidden: true },
        { id: "rf", kind: "box", label: "레이아웃 읽기·쓰기 반복 → 강제 리플로우 ✗", x: 420, y: 300, w: 360, h: 40, color: "red", hidden: true },
      ],
      links: [{ from: "doc", to: "ul" }, { from: "ul", to: "li1" }, { from: "ul", to: "li2" }, { from: "ul", to: "li3" }],
    },
    steps: [
      { title: "DOM 트리", text: "브라우저는 HTML을 읽어 <b>노드 트리(DOM)</b>를 만들어요. JS는 document에서 시작해 요소를 찾고 읽고 바꿀 수 있어요.",
        do: [{ hl: "doc ul li1 li2 li3" }] },
      { title: "찾고 바꾸기", text: "<b>querySelector</b>로 찾고, <b>textContent</b>(innerHTML보다 안전), <b>classList</b>, <b>append</b>로 바꿔요. 사용자 입력을 innerHTML에 넣으면 XSS가 생겨요.",
        do: [{ show: "q" }, { hl: "q" }] },
      { title: "이벤트 전파", text: "li를 클릭하면 이벤트가 document에서 <b>내려왔다가(캡처)</b> 대상에 닿은 뒤 <b>위로 올라가요(버블링)</b>. 대부분 버블링 단계에서 처리해요.",
        do: [{ move: { path: "li2 ul doc", label: "click ↑", color: "orange" } }] },
      { title: "이벤트 위임", text: "li마다 리스너를 달지 않고 <b>부모 ul에 하나만</b> 달고 event.target.closest('li')로 어느 항목인지 알아내요. 나중에 추가된 항목도 자동으로 처리돼요.",
        do: [{ hl: "ul" }, { move: { path: "li3 ul", label: "target = 항목 3", color: "purple" } }] },
      { title: "성능 주의", text: "DOM 조작은 비싸요. 크기를 <b>읽고(offsetHeight) 쓰기를 번갈아</b> 하면 매번 레이아웃 재계산이 일어나요. 모아서 쓰거나 React 같은 프레임워크에 맡겨요.",
        do: [{ show: "rf" }, { hl: "rf" }] },
    ],
    explain: [
      "<b>DOM</b>(Document Object Model)은 HTML 문서를 노드 트리로 표현한 API예요(WHATWG DOM 표준). 노드 종류: Document, Element, Text, Comment. <b>탐색</b>: getElementById, querySelector·querySelectorAll(CSS 선택자), closest, parentElement, children. <b>조작</b>: textContent(안전), innerHTML(XSS 주의 — 꼭 써야 하면 정화), setAttribute·dataset, classList.add·toggle, style, createElement·append·remove·replaceWith, template 요소. 사용자 데이터를 innerHTML로 넣지 않는 게 보안의 기본이에요.",
      "<b>이벤트</b>: addEventListener(type, handler, { once, passive, capture, signal }), 이벤트 객체(target: 실제 눌린 요소, currentTarget: 리스너가 달린 요소), <b>전파 3단계</b>(캡처 → 타깃 → 버블링), stopPropagation, preventDefault(폼 제출·링크 이동 막기), <b>이벤트 위임</b>, 주요 이벤트(click, input, change, submit, keydown, pointer 이벤트, focus·blur와 버블링되는 focusin·focusout, scroll, resize), 사용자 정의 이벤트(CustomEvent). 스크롤·터치 리스너는 { passive: true }로 스크롤 성능을 지켜요.",
      "<b>DOM과 성능·프레임워크</b>: 레이아웃을 읽는 속성(offsetWidth, getBoundingClientRect)과 쓰기를 섞으면 강제 동기 레이아웃(레이아웃 스래싱)이 일어나요. 읽기를 모으고 쓰기를 모으기, requestAnimationFrame으로 시각 변경, 큰 목록은 가상화. React·Vue는 상태가 바뀌면 필요한 DOM만 갱신해 주고(가상 DOM·세밀한 반응성), 직접 DOM 접근은 ref로 최소한만 해요.",
    ],
    points: [
      "DOM = HTML의 <b>노드 트리</b>, JS로 찾고 바꿈",
      "<b>textContent</b>가 안전, 사용자 입력을 <b>innerHTML ✗</b>",
      "이벤트는 <b>캡처 → 타깃 → 버블링</b>",
      "<b>이벤트 위임</b>: 부모에 리스너 하나",
      "레이아웃 <b>읽기·쓰기 번갈아 ✗</b>",
    ],
    practice: [
      { tag: "React", text: "React에서도 DOM에 직접 접근해야 할 때(입력에 포커스, 스크롤 위치, 요소 크기 측정)는 useRef로 요소를 받아 쓰세요. document.querySelector로 찾으면 컴포넌트가 여러 개일 때 엉뚱한 요소를 잡거나 React가 다시 렌더링할 때 덮어써요. dangerouslySetInnerHTML은 이름처럼 위험하니 서버에서 정화된 HTML일 때만 쓰세요." },
      { tag: "Django", text: "Django 템플릿 화면에 약간의 동작만 필요하다면 React 없이 바닐라 JS + 이벤트 위임으로 충분해요. 예: 표 tbody에 하나의 click 리스너를 달고 e.target.closest('[data-action=\"delete\"]')로 삭제 버튼을 찾으면 행이 많아도, HTMX로 행이 바뀌어도 그대로 동작해요." },
    ],
    tables: [{
      title: "target vs currentTarget",
      head: ["속성", "의미", "위임 예 (ul에 리스너)"],
      rows: [
        ["event.target", "실제로 이벤트가 발생한 요소", "클릭한 <li> 또는 그 안의 <span>"],
        ["event.currentTarget", "리스너가 달린 요소", "<ul>"],
        ["target.closest('li')", "가장 가까운 조상 li", "어느 항목인지 판별"],
      ],
    }, {
      title: "자주 쓰는 DOM 조작",
      head: ["하고 싶은 것", "API"],
      rows: [["요소 찾기", "querySelector · querySelectorAll"], ["글자 바꾸기", "textContent"], ["클래스 토글", "classList.toggle"], ["데이터 속성", "dataset"], ["요소 추가·삭제", "append · remove"], ["기본 동작 막기", "event.preventDefault()"]],
    }],
    terms: [
      ["DOM", "HTML 문서를 객체 트리로 나타낸 API"],
      ["이벤트 버블링", "이벤트가 대상에서 조상으로 올라가며 전달되는 것"],
      ["이벤트 위임", "부모에 리스너 하나를 달아 자식 이벤트를 처리하는 기법"],
      ["preventDefault", "브라우저 기본 동작을 막는 메서드"],
      ["레이아웃 스래싱", "레이아웃 읽기·쓰기를 반복해 재계산이 연속되는 현상"],
      ["ref", "React에서 실제 DOM 요소에 접근하는 방법"],
    ],
  },

  /* ---------- 3-6 Web API ---------- */
  {
    id: "web-apis", file: "ch3/06-web-apis.html",
    title: "Web API",
    summary: "브라우저가 JS에 열어 주는 기능들: 네트워크, 저장소, 관찰자, 백그라운드 작업, 기기 기능",
    analogy: {
      icon: "🏨", title: "호텔 프런트 서비스",
      text: [
        "투숙객(JS)은 방 안에서만 지내지만 <b>프런트</b>(브라우저)에 전화하면 택배 발송(fetch), 짐 보관(storage), 모닝콜(타이머), 심부름(Worker)을 해 줘요.",
        "위치·카메라·알림처럼 <b>민감한 서비스</b>는 손님 본인 동의(권한 요청)와 안전한 연결(HTTPS)이 있어야 해 줘요.",
      ],
    },
    scene: {
      nodes: [
        { id: "js", icon: "🧑‍💻", label: "JavaScript", x: 400, y: 180, size: 50 },
        { id: "net", kind: "box", label: "네트워크: fetch · WebSocket · SSE", x: 20, y: 30, w: 300, h: 50, color: "blue" },
        { id: "st", kind: "box", label: "저장: localStorage · IndexedDB", x: 480, y: 30, w: 300, h: 50, color: "green" },
        { id: "ob", kind: "box", label: "관찰: Intersection · Resize Observer", x: 20, y: 280, w: 300, h: 50, color: "purple" },
        { id: "wk", kind: "box", label: "백그라운드: Web · Service Worker", x: 480, y: 280, w: 300, h: 50, color: "orange" },
        { id: "dv", kind: "box", label: "기기: 위치 · 클립보드 · 알림 · 카메라 (권한·HTTPS)", x: 210, y: 92, w: 380, h: 40, color: "red", hidden: true },
      ],
      links: [{ from: "js", to: "net" }, { from: "js", to: "st" }, { from: "js", to: "ob" }, { from: "js", to: "wk" }],
    },
    steps: [
      { title: "네트워크", text: "<b>fetch</b>로 HTTP 요청(Promise 반환, 4xx·5xx도 reject 안 되니 res.ok 확인), 실시간 양방향은 <b>WebSocket</b>, 서버→클라이언트 단방향 스트림은 <b>SSE</b>(EventSource).",
        do: [{ move: { path: "js net", label: "fetch", color: "blue" } }, { hl: "net" }] },
      { title: "저장소", text: "<b>localStorage</b>는 간단한 문자열(동기, 약 5MB), 큰 구조 데이터는 <b>IndexedDB</b>, 응답 캐시는 <b>Cache API</b>. 토큰 같은 민감 정보를 localStorage에 두면 XSS 때 털려요.",
        do: [{ move: { path: "js st", label: "저장", color: "green" } }, { hl: "st" }] },
      { title: "관찰자", text: "스크롤 이벤트로 계산하지 말고 <b>IntersectionObserver</b>(화면에 보이면 알림: 무한 스크롤·지연 로딩), <b>ResizeObserver</b>(요소 크기 변화)를 써요.",
        do: [{ move: { path: "js ob", label: "보이면 알려 줘", color: "purple" } }, { hl: "ob" }] },
      { title: "백그라운드", text: "<b>Web Worker</b>는 무거운 계산을 별도 스레드에서(화면 안 멈춤), <b>Service Worker</b>는 네트워크 프록시로 오프라인·푸시를 담당해요(PWA).",
        do: [{ move: { path: "js wk", label: "postMessage", color: "orange" } }, { hl: "wk" }] },
      { title: "기기 기능과 권한", text: "위치·카메라·알림·클립보드 등은 <b>사용자 권한</b>과 <b>HTTPS(보안 컨텍스트)</b>가 필요해요. 지원 여부는 MDN과 Baseline으로 확인해요.",
        do: [{ show: "dv" }, { hl: "dv" }] },
    ],
    explain: [
      "<b>Web API</b>는 브라우저가 JavaScript에 제공하는 인터페이스의 총칭이에요(언어 자체가 아니라 호스트 환경의 기능). 표준은 W3C·WHATWG가 정하고, 문서는 <b>MDN Web Docs</b>가 기준 자료예요. 대표 분류: DOM·이벤트, <b>네트워크</b>(fetch·Request·Response·Headers, AbortController, WebSocket, Server-Sent Events, WebTransport, Beacon), <b>저장</b>(Web Storage, IndexedDB, Cache API, Cookie Store, OPFS), <b>URL</b>(URL, URLSearchParams), History API(SPA 라우팅의 기반).",
      "<b>관찰·스케줄링·스레드</b>: IntersectionObserver, ResizeObserver, MutationObserver, PerformanceObserver(Web Vitals 측정), requestAnimationFrame, requestIdleCallback, scheduler.postTask·yield, <b>Web Worker</b>(별도 스레드, postMessage로 통신, DOM 접근 불가), SharedWorker, <b>Service Worker</b>(오프라인 캐시, 푸시, 백그라운드 동기화), BroadcastChannel(탭 간 통신), structuredClone.",
      "<b>기기·미디어·기타</b>: Geolocation, Clipboard, Notifications·Push, MediaDevices(getUserMedia: 카메라·마이크), Web Audio, Canvas·WebGL·<b>WebGPU</b>, Web Share, File·Blob·FileReader, Drag and Drop, Fullscreen, Payment Request, Web Authentication(<b>패스키</b>), Intl(날짜·숫자·통화 현지화), Web Speech, Page Visibility, Permissions API. 강력한 기능은 <b>보안 컨텍스트(HTTPS)</b>·사용자 제스처·권한 요청이 필요하고, 사파리 등 브라우저별 지원 차이를 확인해야 해요.",
    ],
    points: [
      "Web API = <b>브라우저가 JS에 주는 기능</b> (MDN이 기준)",
      "<b>fetch</b>는 HTTP 오류에도 reject 안 됨 → <b>res.ok</b> 확인",
      "<b>IndexedDB</b>(큰 데이터) · 민감 정보 <b>localStorage ✗</b>",
      "<b>Observer</b>로 보임·크기 감지, <b>Worker</b>로 무거운 계산",
      "기기 기능 = <b>권한 + HTTPS</b>",
    ],
    practice: [
      { tag: "React", text: "fetch 래퍼 예: async function api(path, init) { const res = await fetch(`/api${path}`, { credentials: 'include', ...init }); if (!res.ok) throw new ApiError(res.status, await res.json().catch(() => null)); return res.json() } 처럼 res.ok 검사를 한 곳에 모아 두면 화면마다 404·500 처리를 빠뜨리지 않아요." },
      { tag: "실무", text: "날짜·통화 표시는 라이브러리 없이 Intl로 충분한 경우가 많아요. new Intl.DateTimeFormat('ja-JP', { dateStyle: 'medium' }).format(d), new Intl.NumberFormat('ja-JP', { style: 'currency', currency: 'JPY' }).format(12800) → ￥12,800. 엑셀 내보내기 같은 무거운 변환은 Web Worker로 옮기면 화면이 멈추지 않아요." },
    ],
    tables: [{
      title: "브라우저 저장소 비교",
      head: ["저장소", "용량·형태", "특징", "용도"],
      rows: [
        ["Cookie", "약 4KB, 문자열", "요청마다 서버로 전송, HttpOnly 가능", "세션 ID"],
        ["localStorage", "약 5MB, 문자열", "동기, 영구, JS로 접근", "테마 등 설정"],
        ["sessionStorage", "약 5MB, 문자열", "탭 닫으면 삭제", "임시 폼 상태"],
        ["IndexedDB", "대용량, 구조화", "비동기, 트랜잭션", "오프라인 데이터"],
        ["Cache API", "대용량, 응답", "Service Worker와 함께", "오프라인 리소스"],
      ],
    }],
    terms: [
      ["Web API", "브라우저가 JavaScript에 제공하는 기능 인터페이스"],
      ["fetch", "Promise 기반 HTTP 요청 API"],
      ["IndexedDB", "브라우저의 대용량 구조화 데이터베이스"],
      ["IntersectionObserver", "요소가 화면에 보이는지 알려 주는 API"],
      ["Web Worker", "메인 스레드와 별도로 JS를 실행하는 스레드"],
      ["보안 컨텍스트", "HTTPS 등 안전한 환경에서만 허용되는 기능 조건"],
    ],
  },

  /* ---------- 3-7 DevTools ---------- */
  {
    id: "devtools", file: "ch3/07-devtools.html",
    title: "개발자 도구 (DevTools) 활용",
    summary: "요소·콘솔·네트워크·성능·저장소를 브라우저 안에서 직접 들여다보고 고친다. 추측하지 말고 확인한다",
    analogy: {
      icon: "🩺", title: "자동차 정비소의 진단기",
      text: [
        "차에서 소리가 난다고 아무 부품이나 바꾸지 않죠. <b>진단기를 꽂아</b> 어디서 문제가 나는지 확인해요.",
        "DevTools는 웹 페이지의 진단기예요. <b>어떤 요청이 실패했는지, 어떤 스타일이 덮어썼는지, 어디서 느린지</b>를 눈으로 보여 줘요.",
      ],
    },
    scene: {
      nodes: [
        { id: "el", kind: "box", label: "Elements: DOM·스타일·박스 모델", x: 20, y: 30, w: 240, h: 54, color: "blue" },
        { id: "con", kind: "box", label: "Console: 에러·로그·즉석 실행", x: 280, y: 30, w: 240, h: 54, color: "gray" },
        { id: "src", kind: "box", label: "Sources: 중단점·단계 실행", x: 540, y: 30, w: 240, h: 54, color: "purple" },
        { id: "net", kind: "box", label: "Network: 요청·상태 코드·시간", x: 20, y: 130, w: 240, h: 54, color: "green" },
        { id: "perf", kind: "box", label: "Performance: 긴 작업·렌더링", x: 280, y: 130, w: 240, h: 54, color: "orange" },
        { id: "app", kind: "box", label: "Application: 쿠키·저장소·SW", x: 540, y: 130, w: 240, h: 54, color: "red" },
        { id: "lh", kind: "box", label: "Lighthouse · React DevTools · 기기 모드 · 네트워크 스로틀링", x: 100, y: 250, w: 600, h: 50, color: "purple", hidden: true },
      ],
      links: [],
    },
    steps: [
      { title: "Elements", text: "요소를 선택해 <b>DOM과 적용된 CSS</b>를 보고 즉석에서 수정해요. 취소선 = 덮어써진 규칙, Computed = 최종 값, flex·grid 배지로 레이아웃 확인.",
        do: [{ hl: "el" }] },
      { title: "Console과 Sources", text: "<b>Console</b>에서 에러와 스택을 보고 코드를 즉석 실행($0 = 선택한 요소). <b>Sources</b>에서 중단점을 걸고 한 줄씩 실행하며 변수 값을 확인해요. console.log 남발보다 빨라요.",
        do: [{ hl: "con src" }] },
      { title: "Network", text: "모든 요청의 <b>상태 코드·헤더·응답 본문·소요 시간</b>을 봐요. 'Disable cache', 느린 4G 스로틀링, 실패 요청 필터, Copy as cURL로 백엔드와 재현을 공유해요.",
        do: [{ hl: "net" }] },
      { title: "Performance와 Application", text: "<b>Performance</b>로 녹화해 긴 작업(빨간 삼각형)과 레이아웃 비용을 찾고, <b>Application</b>에서 쿠키·localStorage·Service Worker를 확인·삭제해요.",
        do: [{ hl: "perf app" }] },
      { title: "더 있는 도구", text: "<b>Lighthouse</b>(성능·접근성·SEO 점수), <b>React DevTools</b>(컴포넌트 트리·props·리렌더링 하이라이트), 기기 모드(모바일 화면), 그리고 원격 디버깅(실제 휴대폰 연결).",
        do: [{ show: "lh" }, { hl: "lh" }] },
    ],
    explain: [
      "<b>브라우저 개발자 도구</b>는 Chrome DevTools, Firefox Developer Tools, Safari Web Inspector 등 브라우저에 내장된 디버깅 도구예요(F12 또는 Ctrl+Shift+I / Cmd+Option+I). 주요 패널: <b>Elements</b>(DOM 트리, Styles·Computed, 박스 모델, 이벤트 리스너, 접근성 트리, 강제 상태 :hover·:focus), <b>Console</b>(로그 레벨 필터, console.table·group·time, $0·$$ 단축, 실시간 표현식), <b>Sources</b>(중단점: 줄·조건·로그 포인트·DOM 변경·XHR·이벤트, 콜 스택·스코프·감시식, 소스 맵으로 원본 코드 디버깅, Overrides로 응답 로컬 덮어쓰기), <b>Network</b>(워터폴, 상태·크기·시간, 헤더·페이로드·응답·타이밍, 스로틀링, 캐시 끄기, 요청 차단, HAR 내보내기, Copy as fetch/cURL).",
      "<b>Performance·Memory·Application</b>: Performance 패널에서 녹화해 메인 스레드 활동(긴 작업 50ms+), 스크립트·렌더링·페인팅 비율, 레이아웃 시프트, 실시간 Core Web Vitals(LCP·INP·CLS) 확인. Memory 패널에서 힙 스냅샷으로 메모리 누수(분리된 DOM, 지워지지 않은 리스너) 찾기. Application 패널에서 쿠키(HttpOnly·Secure·SameSite 확인), 저장소, Service Worker, 매니페스트 점검. <b>Lighthouse</b>로 성능·접근성·모범 사례·SEO 감사.",
      "<b>확장과 습관</b>: React DevTools(Components·Profiler, 렌더링 강조 표시), Vue DevTools, Redux DevTools, TanStack Query DevTools. 기기 모드(화면 크기·터치·DPR), 실제 모바일 원격 디버깅(Android: chrome://inspect, iOS: Safari 웹 속성). 최근 Chrome DevTools에는 AI 도움(에러 설명, 성능 분석 도움)과 MCP 서버(코딩 에이전트가 DevTools를 조작)도 생겼어요. 원칙: <b>추측 전에 측정</b>, 재현 절차와 Network 정보(HAR·cURL)를 남겨 공유.",
    ],
    points: [
      "<b>Elements</b>: DOM·CSS 확인과 즉석 수정",
      "<b>Console·Sources</b>: 에러 스택, 중단점 디버깅",
      "<b>Network</b>: 상태 코드·응답·시간, 스로틀링",
      "<b>Performance·Lighthouse</b>: 긴 작업·Web Vitals",
      "<b>추측 전에 측정</b>, HAR·cURL로 재현 공유",
    ],
    practice: [
      { tag: "Django", text: "'저장 버튼이 안 돼요' 문의가 오면 먼저 Network 탭에서 POST 요청의 상태 코드를 보세요. 403이면 CSRF 토큰·쿠키 문제, 400이면 Response 탭에서 DRF 검증 오류 메시지, 500이면 서버 로그. 해당 요청을 Copy as cURL로 복사해 백엔드 담당자에게 주면 재현이 바로 돼요." },
      { tag: "React", text: "React DevTools 설정에서 'Highlight updates when components render'를 켜고 입력창에 글자를 쳐 보세요. 관계없는 화면 전체가 번쩍인다면 상태 위치가 너무 위에 있거나 props로 매번 새 객체·함수를 넘기는 거예요. Profiler 탭에서 어떤 컴포넌트가 왜(어떤 props 변경으로) 다시 그려졌는지도 볼 수 있어요." },
    ],
    tables: [{
      title: "증상별로 볼 패널",
      head: ["증상", "먼저 볼 곳", "확인할 것"],
      rows: [
        ["스타일이 안 먹음", "Elements → Styles", "취소선(덮어씀)·경고(잘못된 값)"],
        ["버튼 눌러도 반응 없음", "Console · Network", "JS 에러, 요청 상태 코드"],
        ["데이터가 안 나옴", "Network → Response", "응답 본문·필드명"],
        ["화면이 버벅임", "Performance", "긴 작업·리렌더링"],
        ["로그인이 풀림", "Application → Cookies", "만료·SameSite·Secure"],
        ["모바일에서만 깨짐", "기기 모드 · 원격 디버깅", "뷰포트·터치"],
      ],
    }],
    terms: [
      ["DevTools", "브라우저 내장 개발자 도구"],
      ["중단점", "코드 실행을 멈추고 상태를 확인하는 지점"],
      ["소스 맵", "변환된 코드와 원본 코드를 연결하는 파일"],
      ["스로틀링", "느린 네트워크·CPU를 흉내 내는 기능"],
      ["HAR", "네트워크 기록을 저장하는 파일 형식"],
      ["Lighthouse", "성능·접근성·SEO를 감사하는 도구"],
    ],
  },
];
