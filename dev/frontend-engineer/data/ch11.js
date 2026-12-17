/* 챕터 11. 웹 컴포넌트와 PWA */
window.BOOK.chapters.find((c) => c.id === "ch11").concepts = [
  /* ---------- 11-1 웹 컴포넌트 ---------- */
  {
    id: "web-components", file: "ch11/01-web-components.html",
    title: "웹 컴포넌트",
    summary: "프레임워크 없이 브라우저 표준만으로 만드는 재사용 컴포넌트. Custom Elements + Shadow DOM + Template",
    analogy: {
      icon: "🔌", title: "표준 규격 콘센트",
      text: [
        "React 컴포넌트는 <b>React 집에서만 맞는 전용 플러그</b>예요. 다른 집(Vue·Angular)에선 어댑터가 필요해요.",
        "웹 컴포넌트는 <b>국가 표준 규격 플러그</b>예요. 브라우저라는 집이면 어디에 꽂아도 동작해요.",
      ],
    },
    scene: {
      nodes: [
        { id: "ce", kind: "box", label: "Custom Elements — <date-picker> 새 태그 정의", x: 20, y: 30, w: 360, h: 50, color: "blue" },
        { id: "sd", kind: "box", label: "Shadow DOM — 스타일·DOM 캡슐화", x: 20, y: 100, w: 360, h: 50, color: "purple" },
        { id: "tp", kind: "box", label: "<template> · <slot> — 재사용 마크업", x: 20, y: 170, w: 360, h: 50, color: "green" },
        { id: "wc", kind: "box", label: "<date-picker value=\"2026-11-04\">", x: 450, y: 100, w: 330, h: 50, color: "orange" },
        { id: "fw", kind: "box", label: "React · Vue · Angular · 순수 HTML 어디서나", x: 450, y: 250, w: 330, h: 50, color: "gray", hidden: true },
      ],
      links: [{ from: "ce", to: "wc" }, { from: "sd", to: "wc" }, { from: "tp", to: "wc" }, { from: "wc", to: "fw", id: "lf", hidden: true }],
    },
    steps: [
      { title: "세 가지 표준", text: "웹 컴포넌트는 하나의 기술이 아니라 <b>Custom Elements · Shadow DOM · HTML Template</b> 세 표준의 조합이에요.",
        do: [{ hl: "ce sd tp" }] },
      { title: "새 태그 만들기", text: "<b>Custom Elements</b>로 &lt;date-picker&gt; 같은 내 태그를 정의하고 동작(클래스)을 연결해요.",
        do: [{ move: { path: "ce wc", label: "define", color: "blue" } }] },
      { title: "캡슐화", text: "<b>Shadow DOM</b>으로 내부 DOM과 CSS를 바깥과 격리해요. 페이지 CSS가 안을 망가뜨리지 않고, 안의 CSS가 밖으로 새지 않아요.",
        do: [{ move: { path: "sd wc", label: "격리", color: "purple" } }] },
      { title: "어디서나", text: "브라우저 표준이라 <b>React·Vue·Angular·순수 HTML·CMS</b> 어디서나 같은 컴포넌트를 써요. 여러 프레임워크가 섞인 회사의 공통 UI에 좋아요.",
        do: [{ show: "fw lf" }, { hl: "fw" }] },
      { title: "한계와 도구", text: "SSR·폼 연동·상태 관리는 손이 더 가요. <b>Lit</b> 같은 경량 라이브러리를 쓰면 반응형 속성·템플릿을 쉽게 만들 수 있어요.",
        do: [{ note: { id: "n1", x: 615, y: 200, text: "Lit · Stencil", color: "blue" } }] },
    ],
    explain: [
      "<b>웹 컴포넌트</b>(Web Components)는 재사용 가능한 캡슐화된 UI 요소를 만들기 위한 브라우저 표준 기술 묶음이에요: <b>Custom Elements</b>(사용자 정의 태그와 생명주기), <b>Shadow DOM</b>(DOM·스타일 캡슐화), <b>HTML Templates</b>(&lt;template&gt;·&lt;slot&gt;). 모든 주요 브라우저가 지원하고, 프레임워크와 무관하게 동작해요. (예전 제안이던 HTML Imports는 폐기됐고 ES 모듈로 대체됐어요.)",
      "<b>장점</b>: 프레임워크 독립(여러 프레임워크·마이크로 프론트엔드·CMS에서 공용), 표준이라 장기 수명, 진짜 스타일 캡슐화, 디자인 시스템 배포에 적합. <b>약점</b>: SSR이 어렵거나 제한적(Declarative Shadow DOM으로 개선 중), 폼 참여는 ElementInternals 필요, 속성은 문자열이라 복잡한 데이터 전달이 번거로움, 접근성(Shadow 경계를 넘는 aria 참조) 주의, 상태 관리·반응성은 직접 구현.",
      "<b>도구와 사례</b>: <b>Lit</b>(Google, 반응형 속성 + 템플릿, 아주 작음), Stencil(컴파일러로 웹 컴포넌트 생성), FAST(Microsoft), Shoelace → Web Awesome(웹 컴포넌트 UI 라이브러리). 사례: GitHub(일부 UI), Adobe Spectrum Web Components, Salesforce Lightning Web Components, YouTube, 각국 정부 디자인 시스템. React 19는 웹 컴포넌트의 속성·이벤트 전달을 정식 지원해 함께 쓰기 쉬워졌어요.",
    ],
    points: [
      "웹 컴포넌트 = <b>Custom Elements + Shadow DOM + Template</b>",
      "<b>브라우저 표준</b> → 프레임워크 무관하게 동작",
      "<b>진짜 스타일 캡슐화</b>",
      "약점: <b>SSR · 폼 · 복잡한 데이터 전달</b>",
      "<b>Lit · Stencil</b>로 쉽게, React 19는 정식 지원",
    ],
    practice: [
      { tag: "실무", text: "회사 안에 React 신규 시스템, Vue 기존 시스템, Django 템플릿 관리 화면이 섞여 있다면 공통 헤더·우편번호 검색·날짜 선택기 같은 부품을 Lit 웹 컴포넌트로 만들어 npm 패키지(또는 CDN 스크립트)로 배포하면 세 곳에서 같은 부품을 쓸 수 있어요." },
      { tag: "React", text: "React 19부터는 <date-picker value={date} onchange={handle} />처럼 웹 컴포넌트에 객체 속성과 사용자 정의 이벤트를 직접 넘길 수 있어요. 그 이전 버전에선 ref로 요소를 잡아 property 대입과 addEventListener를 직접 해야 했어요." },
    ],
    tables: [{
      title: "웹 컴포넌트 vs 프레임워크 컴포넌트",
      head: ["", "웹 컴포넌트", "React·Vue 컴포넌트"],
      rows: [
        ["실행 환경", "모든 브라우저 표준", "해당 프레임워크 안"],
        ["스타일 격리", "Shadow DOM (진짜 격리)", "CSS Modules 등 관례"],
        ["상태·반응성", "직접 구현 (또는 Lit)", "내장"],
        ["SSR", "제한적", "성숙"],
        ["적합", "여러 프레임워크 공용 부품", "단일 앱 개발"],
      ],
    }],
    terms: [
      ["웹 컴포넌트", "브라우저 표준으로 만드는 재사용 UI 요소"],
      ["Custom Elements", "사용자 정의 HTML 태그를 정의하는 API"],
      ["Shadow DOM", "캡슐화된 별도의 DOM 트리"],
      ["Lit", "웹 컴포넌트를 쉽게 만드는 경량 라이브러리"],
      ["마이크로 프론트엔드", "여러 팀의 프론트엔드를 조각으로 합치는 구조"],
      ["ElementInternals", "사용자 정의 요소가 폼에 참여하게 하는 API"],
    ],
  },

  /* ---------- 11-2 Custom Elements ---------- */
  {
    id: "custom-elements", file: "ch11/02-custom-elements.html",
    title: "Custom Elements",
    summary: "HTMLElement를 상속한 클래스를 태그 이름에 등록한다. 브라우저가 그 태그를 만날 때마다 생명주기 콜백을 호출한다",
    analogy: {
      icon: "🪪", title: "새 직종 등록",
      text: [
        "관청(브라우저)에 '<b>count-button</b>이라는 직종은 이런 일을 한다'고 등록(define)해요. 이후 그 이름표를 단 사람이 들어오면 <b>정해진 업무 매뉴얼</b>대로 움직여요.",
        "출근(connected), 퇴근(disconnected), 담당 업무 변경(attributeChanged) 때마다 할 일이 정해져 있어요.",
      ],
    },
    scene: {
      nodes: [
        { id: "cls", kind: "box", label: "class CountButton extends HTMLElement { … }", x: 20, y: 30, w: 400, h: 50, color: "blue" },
        { id: "def", kind: "box", label: "customElements.define('count-button', CountButton)", x: 20, y: 110, w: 400, h: 50, color: "purple" },
        { id: "use", kind: "box", label: "<count-button start=\"3\">", x: 500, y: 70, w: 280, h: 50, color: "orange" },
        { id: "lc1", kind: "box", label: "connectedCallback — DOM에 붙음", x: 20, y: 210, w: 360, h: 40, color: "green", hidden: true },
        { id: "lc2", kind: "box", label: "attributeChangedCallback — 속성 변경", x: 20, y: 260, w: 360, h: 40, color: "green", hidden: true },
        { id: "lc3", kind: "box", label: "disconnectedCallback — 제거 (정리)", x: 20, y: 310, w: 360, h: 40, color: "green", hidden: true },
        { id: "ev", kind: "box", label: "CustomEvent('change') 발송", x: 420, y: 230, w: 360, h: 50, color: "red", hidden: true },
      ],
      links: [{ from: "cls", to: "def" }, { from: "def", to: "use" }],
    },
    steps: [
      { title: "클래스 정의", text: "<b>HTMLElement</b>를 상속한 클래스를 만들어요. 생성자에선 super()를 먼저 호출하고, DOM 작업은 생명주기 콜백에서 해요.",
        do: [{ hl: "cls" }] },
      { title: "등록", text: "<b>customElements.define('count-button', CountButton)</b>. 이름엔 반드시 <b>하이픈(-)</b>이 있어야 해요(표준 태그와 충돌 방지).",
        do: [{ move: { path: "cls def use", label: "define", color: "purple" } }] },
      { title: "생명주기", text: "<b>connectedCallback</b>(DOM에 붙을 때: 렌더·리스너), <b>attributeChangedCallback</b>(observedAttributes에 적은 속성이 바뀔 때), <b>disconnectedCallback</b>(제거될 때: 정리).",
        do: [{ show: "lc1 lc2 lc3" }, { hl: "lc1 lc2 lc3" }] },
      { title: "속성과 프로퍼티", text: "HTML 속성(attribute)은 <b>문자열</b>, JS 프로퍼티는 <b>아무 값</b>이나 돼요. 둘을 getter·setter로 동기화하는 게 관례예요.",
        do: [{ hl: "use" }] },
      { title: "바깥과 소통", text: "결과는 <b>CustomEvent</b>로 바깥에 알려요(bubbles·composed 옵션으로 Shadow 경계 밖까지). 입력은 속성·프로퍼티, 출력은 이벤트.",
        do: [{ show: "ev" }, { hl: "ev" }] },
    ],
    explain: [
      "<b>Custom Elements</b>는 개발자가 새로운 HTML 요소를 정의하는 표준 API예요. 종류: <b>자율 사용자 정의 요소</b>(class extends HTMLElement, &lt;my-tag&gt;로 사용 — 모든 브라우저 지원), 내장 요소 확장(extends HTMLButtonElement + is=\"\" — Safari 미지원으로 잘 안 씀). 이름 규칙: 소문자로 시작, 하이픈 포함, 한 번만 정의 가능(customElements.get으로 중복 확인).",
      "<b>생명주기 콜백</b>: constructor(초기화만, 속성·자식 접근 금지), <b>connectedCallback</b>(문서에 연결될 때마다 — 렌더링·리스너 등록), <b>disconnectedCallback</b>(제거 시 — 리스너·타이머 정리), adoptedCallback(다른 문서로 이동), <b>attributeChangedCallback(name, oldValue, newValue)</b> + static observedAttributes. 기타: customElements.whenDefined(), :defined 의사 클래스(정의 전 깜빡임 숨기기), 폼 연동 static formAssociated + attachInternals()(값·유효성·레이블).",
      "<b>설계 관례</b>: 입력은 속성(간단한 값, HTML에서 선언적으로)과 프로퍼티(객체·배열), 출력은 CustomEvent(detail에 데이터), 속성 ↔ 프로퍼티 반영(reflect), 불리언 속성은 존재 여부로, 접근성(역할·포커스·키보드 — 가능하면 내부에 네이티브 button 사용), 업그레이드 대비(정의 전에 설정된 프로퍼티 처리). Lit은 이런 보일러플레이트를 @property 데코레이터와 반응형 업데이트로 줄여 줘요.",
    ],
    points: [
      "<b>class extends HTMLElement</b> + <b>customElements.define</b>",
      "태그 이름엔 <b>하이픈 필수</b>",
      "<b>connected · disconnected · attributeChanged</b> 콜백",
      "입력 = <b>속성·프로퍼티</b>, 출력 = <b>CustomEvent</b>",
      "폼 연동은 <b>formAssociated + ElementInternals</b>",
    ],
    practice: [
      { tag: "실무", text: "사내 CMS나 WordPress처럼 프레임워크를 넣기 어려운 페이지에 '재고 표시 배지'를 넣어야 한다면, <stock-badge sku=\"A-100\"></stock-badge> 하나와 스크립트 태그 하나로 끝나는 Custom Element가 가장 가볍게 배포돼요. connectedCallback에서 API를 호출하고 disconnectedCallback에서 AbortController로 취소하세요." },
      { tag: "Django", text: "Django 템플릿에서 웹 컴포넌트에 서버 값을 넘길 땐 <order-summary data-order='{{ order_json|escapejs }}'> 대신 json_script 필터로 <script type=\"application/json\">를 출력하고 컴포넌트가 그걸 읽게 하면 이스케이프 실수를 피할 수 있어요." },
    ],
    tables: [{
      title: "생명주기 콜백",
      head: ["콜백", "호출 시점", "할 일"],
      rows: [
        ["constructor", "요소 생성", "super(), 초기 상태 (DOM 접근 ✗)"],
        ["connectedCallback", "문서에 연결", "렌더링, 리스너·구독 등록"],
        ["attributeChangedCallback", "관찰 속성 변경", "다시 렌더링"],
        ["disconnectedCallback", "문서에서 제거", "리스너·타이머·요청 정리"],
        ["adoptedCallback", "다른 문서로 이동", "거의 안 씀"],
      ],
    }],
    terms: [
      ["Custom Elements", "사용자 정의 HTML 요소 API"],
      ["customElements.define", "태그 이름과 클래스를 등록하는 메서드"],
      ["connectedCallback", "요소가 문서에 연결될 때 호출되는 콜백"],
      ["observedAttributes", "변경을 감시할 속성 목록"],
      ["CustomEvent", "detail 데이터를 담는 사용자 정의 이벤트"],
      [":defined", "정의된 사용자 정의 요소를 선택하는 의사 클래스"],
    ],
  },

  /* ---------- 11-3 HTML Templates ---------- */
  {
    id: "html-templates", file: "ch11/03-html-templates.html",
    title: "HTML Template과 Slot",
    summary: "&lt;template&gt;은 렌더되지 않는 마크업 틀, &lt;slot&gt;은 사용하는 쪽이 내용을 끼워 넣는 구멍",
    analogy: {
      icon: "🍪", title: "쿠키 틀과 속재료 칸",
      text: [
        "<b>&lt;template&gt;</b>은 서랍에 넣어 둔 <b>쿠키 틀</b>이에요. 틀 자체는 먹을 수 없고(화면에 안 나옴), 필요할 때 꺼내 <b>찍어내요</b>(복제).",
        "<b>&lt;slot&gt;</b>은 틀에 뚫어 둔 <b>속재료 칸</b>이에요. 쓰는 사람이 초코든 딸기든 원하는 걸 채워 넣어요.",
      ],
    },
    scene: {
      nodes: [
        { id: "tpl", kind: "box", label: "<template id=\"card\"> — 화면에 안 그려짐, 스크립트 실행 ✗", x: 20, y: 30, w: 420, h: 50, color: "gray" },
        { id: "cl", kind: "box", label: "tpl.content.cloneNode(true) → 붙이기", x: 20, y: 110, w: 420, h: 50, color: "blue" },
        { id: "sl", kind: "box", label: "<user-card> 내부: <slot name=\"title\"> · <slot>", x: 20, y: 190, w: 420, h: 50, color: "purple" },
        { id: "use", kind: "box", label: "<h3 slot=\"title\">Kim</h3> + <p>본문</p>", x: 20, y: 270, w: 420, h: 50, color: "orange", hidden: true },
        { id: "out", kind: "box", label: "결과: 카드 틀 + 채워진 제목·본문", x: 500, y: 190, w: 280, h: 50, color: "green", hidden: true },
        { id: "dsd", kind: "box", label: "선언적 Shadow DOM (SSR)", x: 470, y: 30, w: 310, h: 70, color: "orange", hidden: true },
      ],
      links: [{ from: "tpl", to: "cl" }, { from: "use", to: "out", id: "lu", hidden: true }],
    },
    steps: [
      { title: "렌더되지 않는 틀", text: "<b>&lt;template&gt;</b> 안의 내용은 파싱만 되고 <b>화면에 안 나오고, 이미지도 안 받고, 스크립트도 실행되지 않아요</b>. 안전한 마크업 보관함이에요.",
        do: [{ hl: "tpl" }] },
      { title: "복제해서 쓰기", text: "<b>template.content.cloneNode(true)</b>로 복사해 원하는 곳에 붙여요. 목록 행·카드처럼 반복되는 구조를 문자열 조립 없이 만들어요.",
        do: [{ move: { path: "tpl cl", label: "clone", color: "blue" } }] },
      { title: "슬롯", text: "Shadow DOM 안의 <b>&lt;slot&gt;</b>은 사용하는 쪽의 자식 내용이 들어갈 자리예요. <b>name</b>으로 여러 자리를 구분해요.",
        do: [{ hl: "sl" }] },
      { title: "채워 넣기", text: "사용자는 자식에 <b>slot=\"title\"</b>을 붙여 원하는 칸에 넣어요. 이름 없는 내용은 기본 슬롯으로 가요. React의 children, Vue의 slot과 같은 개념이에요.",
        do: [{ show: "use out lu" }, { move: { path: "use out", label: "slot 채움", color: "orange" } }] },
      { title: "선언적 Shadow DOM", text: "<b>&lt;template shadowrootmode=\"open\"&gt;</b>을 쓰면 JS 없이 HTML만으로 Shadow DOM을 만들 수 있어요. 웹 컴포넌트를 <b>서버 렌더링</b>할 수 있게 해 줘요.",
        do: [{ show: "dsd" }, { hl: "dsd" }] },
    ],
    explain: [
      "<b>&lt;template&gt;</b> 요소는 페이지 로드 시 렌더되지 않는 HTML 조각을 담아요. 내용은 DocumentFragment(template.content)로 파싱되며, 활성화되지 않은 상태라 이미지 요청·스크립트 실행·미디어 재생이 일어나지 않아요. document.importNode 또는 <b>content.cloneNode(true)</b>로 복제해 사용해요. 문자열로 HTML을 조립해 innerHTML에 넣는 방식보다 안전하고(XSS 위험 감소 — 데이터는 textContent로 채움) 빠른 경우가 많아요.",
      "<b>&lt;slot&gt;</b>은 Shadow DOM 안에서 라이트 DOM(사용자가 작성한 자식)을 투영하는 자리예요. 이름 있는 슬롯(&lt;slot name=\"x\"&gt; ↔ slot=\"x\"), 기본 슬롯, 대체 내용(슬롯이 비었을 때 표시), slotchange 이벤트, assignedNodes()·assignedElements(), ::slotted() CSS 선택자(투영된 최상위 요소 스타일링). 투영된 노드는 여전히 라이트 DOM에 속해 바깥 CSS의 영향을 받아요.",
      "<b>선언적 Shadow DOM</b>(Declarative Shadow DOM): &lt;template shadowrootmode=\"open\"&gt;을 사용자 정의 요소 안에 두면 HTML 파싱 시점에 Shadow Root가 붙어요. 서버에서 완성된 컴포넌트 HTML을 보내고 JS가 로드되면 하이드레이션하는 <b>웹 컴포넌트 SSR</b>의 기반이며, 주요 브라우저가 모두 지원해요. Lit SSR, Enhance 같은 도구가 이를 활용해요.",
    ],
    points: [
      "<b>&lt;template&gt;</b> = 렌더·요청·실행되지 않는 틀",
      "<b>content.cloneNode(true)</b>로 복제해 사용",
      "<b>&lt;slot&gt;</b> = 사용자가 내용을 끼워 넣는 자리 (name)",
      "React children · Vue slot과 같은 개념",
      "<b>선언적 Shadow DOM</b> → 웹 컴포넌트 SSR",
    ],
    practice: [
      { tag: "Django", text: "Django 템플릿 페이지에서 '행 추가' 버튼으로 입력 행을 늘리는 폼(formset)을 만들 때, 빈 행 마크업을 <template id=\"row\">에 넣어 두고 클릭 시 cloneNode로 복제해 name의 __prefix__ 인덱스만 바꾸면 깔끔해요. 문자열 HTML 조립보다 안전하고 서버 템플릿과 마크업이 한 곳에 있어요." },
      { tag: "React", text: "React 개발자에게 slot은 children·render props와 같아요. <Card title={<h3>Kim</h3>}>소개</Card>가 웹 컴포넌트에선 <user-card><h3 slot=\"title\">Kim</h3>소개</user-card>가 돼요. 이름 있는 슬롯 = 여러 개의 ReactNode props라고 생각하면 쉬워요." },
    ],
    tables: [{
      title: "슬롯 관련 API",
      head: ["API", "역할"],
      rows: [
        ["<slot>", "기본 슬롯 (이름 없는 내용)"],
        ["<slot name=\"x\">", "이름 있는 슬롯"],
        ["slot=\"x\" 속성", "라이트 DOM 자식을 해당 슬롯으로"],
        ["::slotted(선택자)", "투영된 요소 스타일링"],
        ["slotchange 이벤트", "슬롯 내용 변경 감지"],
        ["assignedElements()", "슬롯에 들어온 요소 목록"],
      ],
    }],
    terms: [
      ["<template>", "렌더되지 않는 HTML 틀 요소"],
      ["DocumentFragment", "문서에 붙지 않은 가벼운 노드 묶음"],
      ["<slot>", "Shadow DOM에 바깥 내용을 투영하는 자리"],
      ["라이트 DOM", "사용자가 작성한 일반 자식 DOM"],
      ["선언적 Shadow DOM", "HTML만으로 Shadow Root를 만드는 방식"],
      ["::slotted()", "슬롯에 투영된 요소를 고르는 CSS 선택자"],
    ],
  },

  /* ---------- 11-4 Shadow DOM ---------- */
  {
    id: "shadow-dom", file: "ch11/04-shadow-dom.html",
    title: "Shadow DOM",
    summary: "요소 안에 숨겨진 별도의 DOM 트리를 붙여 스타일과 구조를 바깥과 격리한다. 부품이 페이지 CSS에 깨지지 않는다",
    analogy: {
      icon: "🫙", title: "밀폐 용기",
      text: [
        "반찬을 <b>밀폐 용기</b>에 담으면 다른 반찬 냄새(페이지 CSS)가 배지 않고, 내 반찬 냄새도 밖으로 새지 않아요.",
        "그래도 <b>뚜껑에 난 구멍</b>(CSS 변수, ::part)으로는 정해진 만큼만 바깥에서 맛(스타일)을 조절할 수 있어요.",
      ],
    },
    scene: {
      nodes: [
        { id: "page", kind: "box", label: "페이지 CSS: button { background: red } · .title { … }", x: 20, y: 20, w: 760, h: 44, color: "red" },
        { id: "host", kind: "box", label: "<user-card> (shadow host)", x: 200, y: 100, w: 400, h: 44, color: "blue" },
        { id: "root", kind: "box", label: "#shadow-root — <style> button { … } </style> <button>", x: 200, y: 160, w: 400, h: 70, color: "purple" },
        { id: "wall", kind: "box", label: "🧱 스타일 경계: 바깥 CSS 차단 · 안쪽 CSS 유출 ✗", x: 200, y: 245, w: 400, h: 40, color: "gray", hidden: true },
        { id: "hole", kind: "box", label: "통로: CSS 변수(상속) · ::part() · :host", x: 200, y: 300, w: 400, h: 44, color: "green", hidden: true },
      ],
      links: [{ from: "host", to: "root" }],
    },
    steps: [
      { title: "섀도 루트 붙이기", text: "<b>this.attachShadow({ mode: 'open' })</b>으로 요소(host) 안에 숨겨진 DOM 트리를 붙여요. &lt;video&gt;·&lt;input type=date&gt;도 내부적으로 이렇게 만들어져 있어요.",
        do: [{ hl: "host root" }] },
      { title: "바깥 CSS가 못 들어온다", text: "페이지의 <b>button { background: red }</b>가 섀도 안의 버튼엔 적용되지 않아요. 어떤 페이지에 넣어도 부품 모양이 유지돼요.",
        do: [{ show: "wall" }, { move: { path: "page host", label: "차단", color: "red" } }] },
      { title: "안쪽 CSS도 안 샌다", text: "섀도 안의 &lt;style&gt;은 그 안에만 적용돼요. 클래스 이름 충돌 걱정이 없어요. querySelector도 경계를 넘지 못해요.",
        do: [{ hl: "root wall" }] },
      { title: "정해진 통로", text: "<b>CSS 변수</b>는 상속돼서 경계를 넘어요(테마). <b>::part(name)</b>으로 공개한 부분만 바깥에서 스타일링, <b>:host</b>로 자기 자신을 꾸며요.",
        do: [{ show: "hole" }, { hl: "hole" }] },
      { title: "이벤트와 접근성", text: "이벤트는 경계를 넘을 때 <b>대상이 host로 바뀌어</b> 보여요(retargeting). 사용자 정의 이벤트는 <b>composed: true</b>여야 밖으로 나가요. aria id 참조는 경계를 못 넘는 점도 주의해요.",
        do: [{ note: { id: "n1", x: 680, y: 120, text: "composed: true", color: "purple" } }] },
    ],
    explain: [
      "<b>Shadow DOM</b>은 요소(shadow host)에 별도의 캡슐화된 DOM 트리(shadow root)를 붙이는 표준이에요. element.attachShadow({ mode: 'open' | 'closed' }) — open이면 element.shadowRoot로 접근 가능, closed면 외부 접근 불가(보통 open 권장). 브라우저 내장 요소(video 컨트롤, input range)도 같은 원리예요. 붙일 수 있는 요소는 사용자 정의 요소와 div·span·section 등 일부 표준 요소예요.",
      "<b>캡슐화 범위</b>: <b>스타일</b>(바깥 선택자가 안으로 안 들어가고, 안쪽 스타일이 밖으로 안 나감 — 단, color·font 같은 상속 속성과 <b>CSS 사용자 정의 속성</b>은 상속돼 경계를 넘음), <b>DOM 탐색</b>(document.querySelector가 섀도 내부를 찾지 못함), <b>id 범위</b>(같은 id가 섀도마다 있어도 됨), <b>이벤트</b>(retargeting — 바깥에선 event.target이 host로 보임, composed 이벤트만 경계 통과, event.composedPath()로 실제 경로 확인). 스타일링 도구: :host, :host(.active), :host-context(), ::slotted(), <b>::part()</b>·exportparts, adoptedStyleSheets(생성 가능한 스타일시트 공유).",
      "<b>주의점</b>: 전역 CSS 프레임워크(Tailwind 등)가 섀도 안에 안 먹어서 스타일을 섀도 안에 따로 넣어야 해요(adoptedStyleSheets로 공유). 접근성 — aria-labelledby 같은 id 참조가 경계를 못 넘음(ElementInternals의 ARIA, 참조 대상 기능으로 개선 중), 폼 — 섀도 안 input은 바깥 form에 자동 참여하지 않음(formAssociated). 테스트 — Playwright 로케이터는 open 섀도를 자동 관통하고, Testing Library는 별도 처리 필요.",
    ],
    points: [
      "Shadow DOM = <b>캡슐화된 숨은 DOM 트리</b> (attachShadow)",
      "<b>바깥 CSS 차단 · 안쪽 CSS 유출 ✗</b>",
      "통로: <b>CSS 변수 · ::part() · :host</b>",
      "이벤트 <b>retargeting</b>, 밖으로는 <b>composed: true</b>",
      "주의: <b>전역 CSS · aria 참조 · 폼</b>",
    ],
    practice: [
      { tag: "실무", text: "고객사 홈페이지에 우리 '상담 채팅 위젯'을 스크립트 한 줄로 삽입해야 한다면 위젯 루트를 Shadow DOM으로 만드세요. 고객 사이트의 거친 전역 CSS(* { box-sizing… }, button { … })가 위젯을 깨뜨리지 않고, 우리 CSS도 고객 페이지를 망가뜨리지 않아요. 색상은 --chat-primary 같은 CSS 변수로만 열어 두세요." },
      { tag: "React", text: "React 앱을 Shadow DOM 안에 마운트할 때(위젯 등) 스타일 라이브러리가 document.head에 <style>을 넣으면 섀도 안에 적용되지 않아요. Emotion은 CacheProvider의 container를 shadowRoot로, Tailwind는 빌드한 CSS를 shadowRoot.adoptedStyleSheets에 넣는 식으로 대상을 바꿔야 해요." },
    ],
    tables: [{
      title: "Shadow 경계를 넘는 것 / 못 넘는 것",
      head: ["항목", "경계 통과?"],
      rows: [
        ["일반 CSS 선택자", "✗"],
        ["상속 속성 (color · font)", "○ (상속)"],
        ["CSS 사용자 정의 속성 (--x)", "○"],
        ["::part()로 공개한 부분", "○"],
        ["document.querySelector", "✗"],
        ["composed: true 이벤트", "○ (target은 host로 보임)"],
        ["aria id 참조", "✗ (주의)"],
      ],
    }],
    terms: [
      ["Shadow DOM", "요소에 붙는 캡슐화된 DOM 트리"],
      ["shadow host", "섀도 루트가 붙은 요소"],
      [":host", "섀도 안에서 host 자신을 가리키는 선택자"],
      ["::part()", "섀도 안에서 공개한 부분을 바깥에서 꾸미는 선택자"],
      ["retargeting", "경계 밖에서 이벤트 대상이 host로 바뀌어 보이는 것"],
      ["adoptedStyleSheets", "여러 섀도 루트가 스타일시트를 공유하는 API"],
    ],
  },

  /* ---------- 11-5 PWA ---------- */
  {
    id: "pwa", file: "ch11/05-pwa.html",
    title: "프로그레시브 웹 앱 (PWA)",
    summary: "웹 앱을 설치하고, 오프라인에서도 열리고, 푸시 알림을 받게 만든다. 앱스토어 없이 앱 같은 경험",
    analogy: {
      icon: "🏕️", title: "캠핑카",
      text: [
        "웹사이트는 <b>호텔</b>이에요. 인터넷(전기·수도)이 끊기면 아무것도 못 해요.",
        "PWA는 <b>캠핑카</b>예요. 평소엔 호텔처럼 연결돼 있지만, <b>물탱크·배터리</b>(캐시)를 싣고 있어 연결이 끊겨도 기본 생활이 되고, 집(홈 화면)처럼 아이콘으로 바로 들어가요.",
      ],
    },
    scene: {
      nodes: [
        { id: "web", kind: "box", label: "웹 앱 (HTTPS)", x: 20, y: 140, w: 180, h: 60, color: "blue" },
        { id: "man", kind: "box", label: "매니페스트: 이름·아이콘·display", x: 280, y: 30, w: 300, h: 50, color: "purple" },
        { id: "sw", kind: "box", label: "Service Worker — 오프라인·캐시·푸시", x: 280, y: 145, w: 300, h: 50, color: "orange" },
        { id: "inst", icon: "📲", label: "홈 화면 설치 · 독립 창", x: 690, y: 55, size: 46 },
        { id: "off", icon: "📴", label: "오프라인에서도 열림", x: 690, y: 170, size: 46 },
        { id: "push", icon: "🔔", label: "푸시 알림", x: 690, y: 280, size: 46, hidden: true },
      ],
      links: [{ from: "web", to: "man" }, { from: "web", to: "sw" }, { from: "man", to: "inst" }, { from: "sw", to: "off" }, { from: "sw", to: "push", id: "lp", hidden: true }],
    },
    steps: [
      { title: "점진적 향상", text: "PWA는 새로운 기술이 아니라 <b>평범한 웹 앱에 기능을 더해 가는 방식</b>이에요. 지원하는 브라우저에선 앱처럼, 아니면 그냥 웹사이트로 동작해요. 전제 조건은 <b>HTTPS</b>.",
        do: [{ hl: "web" }] },
      { title: "매니페스트", text: "<b>웹 앱 매니페스트</b>(JSON)에 이름·아이콘·시작 URL·테마 색·<b>display: standalone</b>을 적으면 홈 화면에 설치하고 주소창 없는 창으로 열 수 있어요.",
        do: [{ move: { path: "web man inst", label: "설치", color: "purple" } }] },
      { title: "서비스 워커", text: "<b>서비스 워커</b>가 네트워크 요청을 가로채 캐시에서 응답하면 <b>오프라인·느린 네트워크</b>에서도 앱이 열려요.",
        do: [{ move: { path: "web sw off", label: "캐시", color: "orange" } }] },
      { title: "푸시와 그 밖의 기능", text: "<b>푸시 알림</b>(iOS도 홈 화면 설치 PWA에서 지원), 백그라운드 동기화, 앱 배지, 공유 대상, 파일 처리 등 앱 기능을 더해요.",
        do: [{ show: "push lp" }, { move: { path: "sw push", label: "push", color: "red" } }] },
      { title: "언제 쓰나", text: "앱스토어 심사·배포 없이 <b>즉시 업데이트</b>, 하나의 코드로 모든 기기. 현장 점검·사내 업무·전시회처럼 <b>네트워크가 불안정</b>하거나 설치 장벽을 낮추고 싶을 때 좋아요.",
        do: [{ note: { id: "n1", x: 400, y: 260, text: "스토어 없이 · 즉시 업데이트", color: "green" } }] },
    ],
    explain: [
      "<b>PWA</b>(Progressive Web App)는 웹 기술로 만들면서 <b>설치 가능·오프라인 동작·푸시 알림</b> 같은 네이티브 앱 경험을 제공하는 웹 앱이에요. 핵심 요소: <b>HTTPS</b>, <b>웹 앱 매니페스트</b>(name, short_name, icons(192·512px, maskable), start_url, scope, <b>display</b>(standalone·minimal-ui·fullscreen·browser), theme_color, background_color, screenshots, shortcuts), <b>서비스 워커</b>(오프라인·캐시·푸시). '점진적'이란 지원 수준에 따라 기능이 늘어나고 기본은 일반 웹사이트로 동작한다는 뜻이에요.",
      "<b>추가 기능</b>: 설치 프롬프트(beforeinstallprompt — Chromium), 푸시 알림(Push API + Notifications API, VAPID 키; iOS·iPadOS 16.4부터 홈 화면에 추가된 PWA에서 지원), Background Sync, Badging API(아이콘 배지), Web Share·Share Target, File Handling, Window Controls Overlay, 바로가기. 플랫폼별 차이가 커서(특히 Safari) 기능 감지와 대체 동작이 필요해요. 스토어 배포가 필요하면 PWABuilder로 Microsoft Store·Google Play(TWA) 패키지를 만들 수 있어요.",
      "<b>도구와 점검</b>: <b>vite-plugin-pwa</b>(Workbox 기반으로 매니페스트·서비스 워커 생성, 자동 업데이트 프롬프트), Workbox(Google의 서비스 워커 라이브러리), Next.js의 매니페스트 지원 + Serwist, Chrome DevTools의 Application 패널(Manifest·Service Workers·Cache Storage 확인, 오프라인 시뮬레이션), Lighthouse(설치 가능성 점검). <b>PWA vs 네이티브</b>: PWA는 배포·업데이트·개발 비용에서 유리하고, 네이티브는 기기 기능 전체·백그라운드 처리·스토어 노출·iOS 기능 완전성에서 유리해요(14장).",
    ],
    points: [
      "PWA = 웹 앱 + <b>설치 · 오프라인 · 푸시</b>",
      "필수: <b>HTTPS + 매니페스트 + 서비스 워커</b>",
      "매니페스트: <b>이름·아이콘·start_url·display</b>",
      "iOS는 <b>홈 화면 설치 후</b> 푸시 지원 · 플랫폼 차이 주의",
      "<b>vite-plugin-pwa · Workbox</b>, DevTools Application 패널",
    ],
    practice: [
      { tag: "React", text: "Vite React 앱에 vite-plugin-pwa를 추가하고 VitePWA({ registerType: 'prompt', manifest: { name: '현장 점검', short_name: '점검', display: 'standalone', icons: [...] } })로 설정하면 빌드 시 서비스 워커와 매니페스트가 생성돼요. 새 버전 배포 시 '업데이트가 있습니다. 새로고침' 안내를 띄우는 useRegisterSW 훅도 제공돼요." },
      { tag: "실무", text: "공장·창고처럼 Wi-Fi가 불안정한 현장 점검 앱이라면 PWA + IndexedDB로 오프라인에서 점검 결과를 저장하고, 연결이 돌아오면 Background Sync(미지원 브라우저는 온라인 이벤트 시 재전송)로 서버(Django API)에 올리는 구조가 네이티브 앱 개발보다 비용이 훨씬 적어요." },
    ],
    tables: [{
      title: "매니페스트 display 값",
      head: ["값", "모습"],
      rows: [
        ["fullscreen", "전체 화면 (게임 등)"],
        ["standalone", "주소창 없는 독립 앱 창 (가장 흔함)"],
        ["minimal-ui", "최소한의 탐색 UI"],
        ["browser", "일반 브라우저 탭"],
      ],
    }, {
      title: "PWA vs 네이티브 앱",
      head: ["", "PWA", "네이티브"],
      rows: [["배포", "URL · 즉시 업데이트", "스토어 심사"], ["코드", "하나 (웹)", "플랫폼별 또는 크로스 플랫폼"], ["기기 기능", "제한적 (점점 확대)", "전부"], ["오프라인", "서비스 워커", "기본"], ["발견성", "검색·링크", "스토어 검색"]],
    }],
    terms: [
      ["PWA", "설치·오프라인·푸시를 지원하는 웹 앱"],
      ["웹 앱 매니페스트", "앱 이름·아이콘·표시 방식을 적은 JSON"],
      ["standalone", "주소창 없는 독립 창 표시 방식"],
      ["Workbox", "서비스 워커 캐시 전략 라이브러리"],
      ["VAPID", "웹 푸시 서버 인증용 키 방식"],
      ["TWA", "PWA를 안드로이드 앱으로 감싸는 방식"],
    ],
  },

  /* ---------- 11-6 Service Workers ---------- */
  {
    id: "service-workers", file: "ch11/06-service-workers.html",
    title: "서비스 워커",
    summary: "페이지와 네트워크 사이에 서는 백그라운드 스크립트. 요청을 가로채 캐시 전략을 적용하고, 페이지가 닫혀도 푸시를 받는다",
    analogy: {
      icon: "🧑‍💼", title: "비서",
      text: [
        "서비스 워커는 나(페이지)와 바깥 세상(네트워크) 사이의 <b>비서</b>예요. 요청이 오면 '이건 <b>서랍(캐시)</b>에 있으니 바로 드릴게요', '이건 새로 받아 올게요'를 판단해요.",
        "내가 퇴근해도(탭을 닫아도) 비서는 <b>우편(푸시)</b>을 받아 알림을 남겨 줘요.",
      ],
    },
    scene: {
      nodes: [
        { id: "pg", kind: "box", label: "페이지", x: 20, y: 140, w: 140, h: 60, color: "blue" },
        { id: "sw", kind: "box", label: "Service Worker (fetch 이벤트)", x: 260, y: 130, w: 220, h: 80, color: "orange" },
        { id: "cache", kind: "box", label: "Cache Storage", x: 580, y: 40, w: 200, h: 50, color: "green" },
        { id: "net", kind: "box", label: "네트워크 (서버)", x: 580, y: 250, w: 200, h: 50, color: "gray" },
        { id: "lc", kind: "box", label: "register → install(사전 캐시) → activate(옛 캐시 정리) → fetch", x: 20, y: 30, w: 520, h: 44, color: "purple", hidden: true },
        { id: "st", kind: "box", label: "캐시 우선 · 네트워크 우선 · stale-while-revalidate", x: 20, y: 300, w: 520, h: 44, color: "red", hidden: true },
      ],
      links: [{ from: "pg", to: "sw" }, { from: "sw", to: "cache" }, { from: "sw", to: "net" }],
    },
    steps: [
      { title: "등록과 생명주기", text: "<b>navigator.serviceWorker.register('/sw.js')</b>로 등록하면 <b>install</b>(필수 파일 사전 캐시) → <b>activate</b>(옛 캐시 정리) 후 페이지의 요청을 제어해요.",
        do: [{ show: "lc" }, { hl: "lc" }] },
      { title: "요청 가로채기", text: "페이지의 모든 요청이 서비스 워커의 <b>fetch 이벤트</b>를 거쳐요. 여기서 캐시로 답할지 네트워크로 갈지 정해요.",
        do: [{ move: { path: "pg sw", label: "fetch", color: "blue" } }] },
      { title: "캐시 전략", text: "앱 셸·해시 파일은 <b>캐시 우선</b>, API는 <b>네트워크 우선</b>(실패 시 캐시), 자주 바뀌는 이미지·목록은 <b>stale-while-revalidate</b>(캐시로 즉시 응답 + 뒤에서 갱신).",
        do: [{ show: "st" }, { move: [{ path: "sw cache", label: "캐시", color: "green" }, { path: "sw net", label: "네트워크", color: "gray", delay: 400 }] }] },
      { title: "업데이트 함정", text: "새 서비스 워커는 <b>기존 탭이 모두 닫힐 때까지 대기</b>해요. 그래서 '배포했는데 옛 화면이 나와요'가 생겨요. 업데이트 안내 + skipWaiting으로 처리해요.",
        do: [{ note: { id: "n1", x: 370, y: 240, text: "waiting → 새로고침 안내", color: "red" } }] },
      { title: "백그라운드 일", text: "탭이 닫혀도 <b>푸시 수신·알림 표시</b>, 백그라운드 동기화를 할 수 있어요. 단, DOM 접근은 못 하고 HTTPS(또는 localhost)에서만 동작해요.",
        do: [{ clearNotes: true }, { hl: "sw" }] },
    ],
    explain: [
      "<b>서비스 워커</b>는 페이지와 별도의 스레드에서 동작하는 이벤트 기반 워커로, 자신의 범위(scope) 안 페이지들의 <b>네트워크 요청을 가로채는 프록시</b> 역할을 해요. 특징: DOM 접근 불가(postMessage로 통신), 필요할 때만 깨어나고 유휴 시 종료(전역 변수에 상태 보관 금지 — IndexedDB·Cache 사용), <b>HTTPS 필수</b>(localhost 예외), Promise 기반 비동기 API.",
      "<b>생명주기</b>: register(scope는 sw.js 위치 기준) → <b>install</b>(event.waitUntil로 사전 캐시) → <b>waiting</b>(기존 서비스 워커가 제어 중인 탭이 있으면 대기) → <b>activate</b>(옛 캐시 정리, clients.claim()으로 즉시 제어) → fetch·push·sync 이벤트 처리. 업데이트: 브라우저가 sw.js 바이트 변화를 확인(sw.js 자체는 Cache-Control: no-cache로 제공), self.skipWaiting()으로 대기 건너뛰기(단, 페이지와 버전이 섞일 수 있어 보통 '새로고침' 안내 후 실행).",
      "<b>캐시 전략</b>(Workbox 용어): <b>Cache First</b>(해시 파일·폰트·앱 셸), <b>Network First</b>(API·HTML — 오프라인 시 캐시), <b>Stale-While-Revalidate</b>(빠른 표시 + 백그라운드 갱신), Network Only(결제·인증), Cache Only(사전 캐시 자원). 내비게이션 요청 실패 시 오프라인 페이지(offline.html) 응답, 캐시 크기·만료 관리. 주의: 인증 데이터·개인정보 응답을 공용 캐시에 넣지 않기, 잘못된 서비스 워커가 사이트를 '고정'시키는 사고 대비(킬 스위치용 빈 sw.js, DevTools의 Unregister·Update on reload). 웹 워커(Web Worker)는 계산용, 서비스 워커는 네트워크·백그라운드용이라 역할이 달라요.",
    ],
    points: [
      "서비스 워커 = 페이지와 네트워크 사이의 <b>프록시 스크립트</b>",
      "<b>install → waiting → activate → fetch</b>",
      "전략: <b>Cache First · Network First · SWR</b>",
      "업데이트 대기 함정 → <b>새로고침 안내 + skipWaiting</b>",
      "<b>HTTPS 필수</b> · DOM ✗ · 상태는 IndexedDB·Cache에",
    ],
    practice: [
      { tag: "AWS", text: "S3 + CloudFront에 PWA를 배포할 때 sw.js와 index.html은 Cache-Control: no-cache로 올려야 새 버전이 감지돼요. sw.js를 1년 캐시로 올리면 사용자가 1년 동안 옛 버전에 갇힐 수 있어요. 해시가 붙은 assets만 immutable로 두세요." },
      { tag: "Django", text: "Django API 응답을 서비스 워커가 캐시할 때는 사용자별 데이터가 섞이지 않게 로그인 사용자 API(/api/me 등)는 Network Only로 두고, 공용 마스터 데이터(품목 목록 등)만 Stale-While-Revalidate로 캐시하세요. 로그아웃 시엔 caches.delete로 사용자 관련 캐시를 지워요." },
    ],
    tables: [{
      title: "캐시 전략 선택",
      head: ["전략", "동작", "적합"],
      rows: [
        ["Cache First", "캐시 있으면 캐시, 없으면 네트워크", "해시 파일, 폰트, 아이콘"],
        ["Network First", "네트워크 먼저, 실패 시 캐시", "HTML, 최신성이 중요한 API"],
        ["Stale-While-Revalidate", "캐시로 즉시 + 뒤에서 갱신", "프로필 이미지, 자주 바뀌는 목록"],
        ["Network Only", "항상 네트워크", "결제, 인증, 개인 데이터"],
        ["Cache Only", "캐시만", "사전 캐시한 앱 셸"],
      ],
    }, {
      title: "Web Worker vs Service Worker",
      head: ["", "Web Worker", "Service Worker"],
      rows: [["목적", "무거운 계산", "네트워크 프록시·오프라인·푸시"], ["수명", "페이지와 함께", "페이지와 독립 (이벤트 시 깨어남)"], ["범위", "생성한 페이지 하나", "scope 아래 모든 페이지"], ["HTTPS", "불필요", "필수"]],
    }],
    terms: [
      ["서비스 워커", "네트워크 요청을 가로채는 백그라운드 스크립트"],
      ["scope", "서비스 워커가 제어하는 URL 범위"],
      ["Cache Storage", "요청·응답 쌍을 저장하는 브라우저 저장소"],
      ["skipWaiting", "대기 중인 새 서비스 워커를 즉시 활성화하는 메서드"],
      ["Stale-While-Revalidate", "캐시로 먼저 응답하고 뒤에서 갱신하는 전략"],
      ["앱 셸", "앱 화면의 기본 틀(HTML·CSS·JS)"],
    ],
  },
];
