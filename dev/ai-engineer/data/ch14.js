/* 챕터 14. MCP */
window.BOOK.chapters.find((c) => c.id === "ch14").concepts = [
  /* ---------- 14-1 MCP란 ---------- */
  {
    id: "mcp", file: "ch14/01-mcp.html",
    title: "MCP (Model Context Protocol)란",
    summary: "AI 앱과 외부 도구·데이터를 연결하는 개방형 표준 프로토콜. 'AI를 위한 USB-C'라고 불린다",
    analogy: {
      icon: "🔌", title: "AI를 위한 USB-C",
      text: [
        "예전엔 기기마다 <b>충전기 모양이 달라</b> 서랍에 케이블이 가득했죠. USB-C가 나오면서 <b>한 가지 규격</b>으로 거의 모든 기기를 연결해요.",
        "MCP 이전엔 AI 앱마다 도구 연동을 <b>제각각 만들어야</b> 했어요. MCP는 한 번 만든 연결(서버)을 Claude·ChatGPT·IDE 같은 여러 AI 앱에서 그대로 쓰게 해 주는 표준이에요.",
      ],
    },
    scene: {
      nodes: [
        { id: "h1", icon: "💬", label: "Claude 앱", x: 70, y: 70, size: 46 },
        { id: "h2", icon: "🧑‍💻", label: "IDE · 코딩 에이전트", x: 70, y: 180, size: 46 },
        { id: "h3", icon: "🤖", label: "우리 에이전트", x: 70, y: 290, size: 46 },
        { id: "mcp", kind: "box", label: "MCP (표준 프로토콜)", x: 290, y: 150, w: 200, h: 60, color: "purple" },
        { id: "s1", kind: "box", label: "GitHub 서버", x: 580, y: 45, w: 190, h: 40, color: "green" },
        { id: "s2", kind: "box", label: "DB · 파일 서버", x: 580, y: 120, w: 190, h: 40, color: "orange" },
        { id: "s3", kind: "box", label: "슬랙 · 캘린더 서버", x: 580, y: 195, w: 190, h: 40, color: "blue" },
        { id: "s4", kind: "box", label: "사내 API 서버", x: 580, y: 270, w: 190, h: 40, color: "red" },
        { id: "nm", kind: "box", label: "M개 앱 × N개 도구 → M + N", x: 270, y: 280, w: 240, h: 44, color: "green", hidden: true },
      ],
      links: [{ from: "h1", to: "mcp" }, { from: "h2", to: "mcp" }, { from: "h3", to: "mcp" }, { from: "mcp", to: "s1" }, { from: "mcp", to: "s2" }, { from: "mcp", to: "s3" }, { from: "mcp", to: "s4" }],
    },
    steps: [
      { title: "연결의 문제", text: "AI 앱이 GitHub·DB·슬랙을 쓰려면 각각 연동 코드가 필요했어요. 앱이 M개, 도구가 N개면 <b>M×N개의 연동</b>이 생겨요.",
        do: [{ hl: "h1 h2 h3 s1 s2 s3 s4" }] },
      { title: "표준 프로토콜", text: "MCP는 AI 앱과 외부 시스템이 대화하는 <b>공통 규약</b>이에요. Anthropic이 2024년 말 공개한 개방형 표준으로, 지금은 여러 회사가 지원해요.",
        do: [{ hl: "mcp" }] },
      { title: "한 번 만들면 어디서나", text: "도구 제공자는 <b>MCP 서버</b>를 한 번 만들면, MCP를 지원하는 모든 AI 앱에서 쓸 수 있어요.",
        do: [{ move: [{ path: "s1 mcp h1", label: "도구", color: "green" }, { path: "s1 mcp h2", label: "같은 서버", color: "green", delay: 500 }] }] },
      { title: "M + N", text: "연동 수가 <b>M×N에서 M+N</b>으로 줄어요. 앱은 MCP 클라이언트만, 도구는 MCP 서버만 구현하면 돼요.",
        do: [{ show: "nm" }, { hl: "nm" }] },
      { title: "무엇을 제공하나", text: "서버는 <b>도구</b>(실행할 기능), <b>리소스</b>(읽을 데이터), <b>프롬프트</b>(재사용 템플릿)를 표준 방식으로 노출해요(14-3).",
        do: [{ move: { path: "s2 mcp h3", label: "도구·리소스·프롬프트", color: "orange" } }] },
    ],
    explain: [
      "<b>MCP(Model Context Protocol)</b>는 LLM 애플리케이션이 외부 데이터 소스·도구와 연결되는 방식을 표준화한 개방형 프로토콜이에요. Anthropic이 2024년 11월 공개했고, 이후 OpenAI·Google·Microsoft 등 여러 기업과 다양한 IDE·에이전트 도구가 지원하면서 사실상 업계 표준으로 자리 잡았어요. 명세와 SDK(Python·TypeScript 등)가 오픈소스로 공개돼 있어요.",
      "<b>해결하는 문제</b>: 함수 호출(챕터 13)로 도구를 붙일 수 있지만, 그 도구 정의와 구현은 앱마다 따로 만들어야 했어요. MCP는 도구·데이터를 <b>앱과 독립된 서버</b>로 분리하고 통신 규약을 통일해, 한 번 만든 서버를 여러 AI 앱에서 재사용하게 해요. 이른바 'M×N 통합 문제'를 'M+N'으로 바꾸는 거예요. 서버 개발자는 앱별 차이를, 앱 개발자는 도구별 차이를 신경 쓰지 않아도 돼요.",
      "<b>MCP와 함수 호출의 관계</b>: MCP는 함수 호출을 대체하는 게 아니라 그 위의 계층이에요. 호스트 앱이 MCP 서버에서 도구 목록을 받아 모델의 tools 파라미터로 넘기고, 모델이 도구 호출을 요청하면 앱(MCP 클라이언트)이 그것을 MCP 서버에 전달해 실행하는 구조예요. 즉 '<b>모델 ↔ 앱</b>'은 함수 호출, '<b>앱 ↔ 외부 시스템</b>'은 MCP가 담당해요.",
    ],
    points: [
      "MCP = AI 앱 ↔ 도구·데이터 연결의 <b>개방형 표준</b>",
      "'<b>AI를 위한 USB-C</b>'",
      "서버 한 번 구현 → <b>여러 AI 앱에서 재사용</b>",
      "통합 수 <b>M×N → M+N</b>",
      "모델↔앱은 <b>함수 호출</b>, 앱↔외부는 <b>MCP</b>",
    ],
    practice: [
      { tag: "Django", text: "사내 Django 시스템의 '주문 조회', '재고 확인' 기능을 MCP 서버로 감싸 두면, 사내 개발자는 Claude Code에서, 기획자는 Claude 데스크톱 앱에서, 우리 챗봇은 에이전트 SDK에서 같은 기능을 쓸 수 있어요. 연동을 한 번만 만들면 돼요." },
      { tag: "실무", text: "새 외부 서비스를 AI에 연결하고 싶을 땐 직접 연동 코드를 짜기 전에 공식·커뮤니티 MCP 서버가 있는지 먼저 찾아보세요. 이미 있는 경우가 많아요. 단, 출처와 권한 범위는 꼭 확인해야 해요." },
    ],
    tables: [{
      title: "MCP 이전 vs 이후",
      head: ["", "MCP 이전", "MCP 이후"],
      rows: [
        ["연동 방식", "앱마다 개별 구현", "표준 프로토콜"],
        ["통합 수", "M × N", "M + N"],
        ["재사용", "어려움", "한 서버를 여러 앱에서"],
        ["생태계", "앱별 플러그인", "공용 MCP 서버 생태계"],
      ],
    }],
    terms: [
      ["MCP", "AI 앱과 외부 도구·데이터를 연결하는 개방형 표준 프로토콜"],
      ["MCP 서버", "도구·리소스·프롬프트를 MCP로 제공하는 프로그램"],
      ["M×N 문제", "앱과 도구 조합마다 연동이 필요한 문제"],
      ["개방형 표준", "누구나 구현할 수 있게 공개된 규격"],
    ],
  },

  /* ---------- 14-2 호스트·클라이언트·서버 ---------- */
  {
    id: "architecture", file: "ch14/02-architecture.html",
    title: "MCP 호스트 · 클라이언트 · 서버",
    summary: "호스트(AI 앱)가 서버마다 클라이언트를 하나씩 만들어 1:1로 연결한다. 서버는 기능을, 호스트는 모델과 사용자를 책임진다",
    analogy: {
      icon: "🏢", title: "본사와 전용 연락 담당자",
      text: [
        "<b>본사(호스트)</b>가 여러 협력 업체(서버)와 일할 때, 업체마다 <b>전담 연락 담당자(클라이언트)</b>를 한 명씩 둬요.",
        "담당자는 자기 업체와만 연락하고, 본사가 결정을 내리고 전체를 조율해요. 업체끼리는 서로의 일을 볼 수 없어요.",
      ],
    },
    scene: {
      nodes: [
        { id: "host", kind: "zone", label: "MCP 호스트 (Claude 앱 · IDE · 에이전트)", x: 30, y: 25, w: 380, h: 310, color: "blue" },
        { id: "llm", icon: "🧠", label: "LLM", x: 110, y: 120, size: 46 },
        { id: "ui", icon: "🙂", label: "사용자 · 권한 확인", x: 110, y: 250, size: 44 },
        { id: "c1", kind: "box", label: "클라이언트 1", x: 240, y: 60, w: 150, h: 40, color: "purple" },
        { id: "c2", kind: "box", label: "클라이언트 2", x: 240, y: 160, w: 150, h: 40, color: "purple" },
        { id: "c3", kind: "box", label: "클라이언트 3", x: 240, y: 260, w: 150, h: 40, color: "purple" },
        { id: "s1", kind: "box", label: "서버: 파일 시스템 (로컬)", x: 500, y: 60, w: 270, h: 40, color: "green" },
        { id: "s2", kind: "box", label: "서버: DB (로컬)", x: 500, y: 160, w: 270, h: 40, color: "orange" },
        { id: "s3", kind: "box", label: "서버: SaaS (원격)", x: 500, y: 260, w: 270, h: 40, color: "red" },
      ],
      links: [{ from: "c1", to: "s1" }, { from: "c2", to: "s2" }, { from: "c3", to: "s3" }, { from: "llm", to: "c2", dashed: true }],
    },
    steps: [
      { title: "호스트", text: "<b>호스트</b>는 사용자가 쓰는 AI 애플리케이션이에요(Claude 데스크톱, IDE, 우리 에이전트). LLM과 대화하고, 연결을 관리하고, <b>권한·동의</b>를 책임져요.",
        do: [{ hl: "host llm ui" }] },
      { title: "클라이언트", text: "호스트는 연결할 서버마다 <b>클라이언트를 하나씩</b> 만들어요. 클라이언트와 서버는 <b>1:1</b>로 연결을 유지해요.",
        do: [{ hl: "c1 c2 c3" }] },
      { title: "서버", text: "<b>서버</b>는 특정 기능(파일·DB·GitHub·슬랙)을 도구·리소스·프롬프트로 제공하는 프로그램이에요. 로컬 프로세스일 수도, 원격 서비스일 수도 있어요.",
        do: [{ hl: "s1 s2 s3" }] },
      { title: "흐름", text: "모델이 도구를 쓰려 하면 호스트가 해당 <b>클라이언트를 통해 서버</b>에 요청하고 결과를 받아 모델에 돌려줘요.",
        do: [{ move: [{ path: "llm c2", label: "도구 호출", color: "purple" }, { path: "c2 s2", label: "tools/call", color: "orange", delay: 500 }, { path: "s2 c2", label: "결과", color: "orange", delay: 1100 }] }] },
      { title: "격리", text: "서버는 <b>다른 서버나 전체 대화를 볼 수 없어요</b>. 필요한 정보만 받아요. 보안 경계와 사용자 승인은 호스트가 지켜요.",
        do: [{ note: { id: "n1", x: 635, y: 12, text: "서버끼리는 서로 못 봄", color: "red" } }] },
    ],
    explain: [
      "MCP는 <b>클라이언트-서버 구조</b>를 따르며 세 가지 참여자가 있어요. (1) <b>MCP 호스트</b>: 사용자가 상호작용하는 AI 애플리케이션(Claude 데스크톱·Claude Code·IDE·자체 에이전트). 여러 클라이언트를 만들고 관리하며, LLM 연동, 사용자 동의·권한, 보안 정책을 책임져요. (2) <b>MCP 클라이언트</b>: 호스트 안에서 특정 서버 하나와 1:1 연결을 유지하는 구성 요소. (3) <b>MCP 서버</b>: 도구·리소스·프롬프트를 제공하는 프로그램.",
      "<b>로컬 vs 원격 서버</b>: 로컬 서버는 호스트가 같은 컴퓨터에서 자식 프로세스로 실행하고 표준 입출력(stdio)으로 통신해요(파일 시스템·로컬 DB 등). 원격 서버는 인터넷 너머에서 HTTP로 통신하며 여러 사용자가 접속해요(SaaS 공식 서버 등). 같은 서버 코드를 두 방식 모두로 제공하는 경우도 많아요(14-7, 14-8).",
      "<b>설계 원칙</b>: 서버는 만들기 쉽고 하나의 기능에 집중하며, <b>서로 격리</b>돼 다른 서버의 데이터나 전체 대화를 볼 수 없어요. 대화 기록과 모델 호출은 호스트가 쥐고 있어 사용자의 통제권과 프라이버시를 지키는 구조예요. 기능 협상(capabilities)으로 서버·클라이언트가 지원하는 기능을 서로 알리고, 새 기능을 점진적으로 추가할 수 있어요.",
    ],
    points: [
      "<b>호스트</b>: AI 앱, 연결·권한·LLM 관리",
      "<b>클라이언트</b>: 서버 하나와 <b>1:1</b> 연결",
      "<b>서버</b>: 도구·리소스·프롬프트 제공",
      "<b>로컬</b>(stdio) / <b>원격</b>(HTTP) 서버",
      "서버끼리 <b>격리</b>, 통제권은 <b>호스트</b>",
    ],
    practice: [
      { tag: "실무", text: "Claude Code 같은 코딩 도구에서 MCP 서버를 여러 개 연결하면, 각 서버마다 별도 클라이언트 연결이 생기는 구조예요. 서버 하나가 느리거나 죽어도 다른 서버 기능엔 영향이 적은 이유이기도 해요." },
      { tag: "Django", text: "자체 챗봇이 MCP 호스트가 된다면, 사용자별로 연결할 수 있는 서버 목록과 권한을 Django 쪽에서 관리하세요. 호스트가 승인·보안 정책의 책임자예요." },
    ],
    tables: [{
      title: "세 참여자의 역할",
      head: ["참여자", "예", "책임"],
      rows: [
        ["호스트", "Claude 데스크톱·IDE·자체 앱", "LLM 연동·사용자 동의·보안"],
        ["클라이언트", "호스트 내부 연결 객체", "서버 하나와 세션 유지"],
        ["서버", "GitHub·DB·파일 서버", "도구·리소스·프롬프트 제공"],
      ],
    }],
    terms: [
      ["MCP 호스트", "MCP 클라이언트를 관리하는 AI 애플리케이션"],
      ["MCP 클라이언트", "특정 서버와 1:1 연결을 유지하는 구성 요소"],
      ["MCP 서버", "기능을 MCP로 제공하는 프로그램"],
      ["기능 협상", "연결 시 서로 지원하는 기능을 알리는 과정"],
    ],
  },

  /* ---------- 14-3 데이터 레이어 ---------- */
  {
    id: "data-layer", file: "ch14/03-data-layer.html",
    title: "MCP 데이터 레이어",
    summary: "JSON-RPC 2.0 메시지로 연결을 초기화하고, 서버의 도구·리소스·프롬프트와 클라이언트의 샘플링·질문 기능을 주고받는다",
    analogy: {
      icon: "📋", title: "정해진 서식의 업무 요청서",
      text: [
        "회사 간 업무는 <b>정해진 서식</b>으로 주고받아요. 처음엔 '<b>우리는 이런 업무가 가능합니다</b>'라고 서로 소개하고(초기화), 그 뒤엔 '목록 주세요', '이거 실행해 주세요'를 서식대로 요청해요.",
        "데이터 레이어는 그 <b>서식과 대화 규칙</b>이에요. 편지를 어떤 우편(전송 레이어)으로 보내든 내용 형식은 같아요.",
      ],
    },
    scene: {
      nodes: [
        { id: "cl", kind: "box", label: "클라이언트", x: 30, y: 155, w: 140, h: 50, color: "purple" },
        { id: "sv", kind: "box", label: "서버", x: 630, y: 155, w: 140, h: 50, color: "green" },
        { id: "init", kind: "box", label: "1. initialize: 버전·기능 협상", x: 220, y: 30, w: 360, h: 40, color: "blue" },
        { id: "sp", kind: "box", label: "서버 기능: tools · resources · prompts", x: 220, y: 100, w: 360, h: 40, color: "green" },
        { id: "cp", kind: "box", label: "클라이언트 기능: sampling · elicitation · roots", x: 220, y: 230, w: 360, h: 40, color: "purple", hidden: true },
        { id: "nt", kind: "box", label: "알림: 도구 목록 변경 · 진행 상황 · 로그", x: 220, y: 295, w: 360, h: 40, color: "orange", hidden: true },
      ],
      links: [{ from: "cl", to: "sv" }],
    },
    steps: [
      { title: "JSON-RPC 2.0", text: "모든 메시지는 <b>JSON-RPC 2.0</b> 형식이에요. 요청(method·params·id), 응답(result 또는 error), 알림(응답 없는 메시지)이 있어요.",
        do: [{ hl: "cl sv" }] },
      { title: "초기화", text: "연결 직후 <b>initialize</b>로 프로토콜 버전과 각자 지원하는 <b>기능(capabilities)</b>을 교환해요. 이게 끝나야 본격적인 통신이 시작돼요.",
        do: [{ hl: "init" }, { move: [{ path: "cl sv", label: "initialize", color: "blue" }, { path: "sv cl", label: "capabilities", color: "blue", delay: 700 }] }] },
      { title: "서버가 주는 것", text: "<b>Tools</b>(모델이 실행할 함수), <b>Resources</b>(읽을 수 있는 데이터: 파일·DB 레코드), <b>Prompts</b>(재사용 템플릿). tools/list, tools/call, resources/read 같은 메서드로 요청해요.",
        do: [{ hl: "sp" }, { move: [{ path: "cl sv", label: "tools/list", color: "green" }, { path: "sv cl", label: "도구 목록", color: "green", delay: 700 }] }] },
      { title: "클라이언트가 주는 것", text: "서버도 클라이언트에 요청할 수 있어요. <b>Sampling</b>(호스트의 LLM으로 생성 요청), <b>Elicitation</b>(사용자에게 추가 정보 묻기), <b>Roots</b>(작업 범위 폴더 알려 주기).",
        do: [{ show: "cp" }, { move: { path: "sv cl", label: "sampling 요청", color: "purple" } }] },
      { title: "알림", text: "도구 목록이 바뀌면 <b>목록 변경 알림</b>, 긴 작업은 <b>진행 상황</b>, 로그 메시지를 알림으로 보내 실시간으로 동기화해요.",
        do: [{ show: "nt" }, { hl: "nt" }] },
    ],
    explain: [
      "<b>데이터 레이어</b>는 MCP의 내용 측면을 정의해요. 메시지 형식은 <b>JSON-RPC 2.0</b>이고, (1) <b>생명주기 관리</b> — initialize 요청으로 프로토콜 버전·기능을 협상하고 initialized 알림으로 준비 완료, (2) <b>서버 기능(primitives)</b>, (3) <b>클라이언트 기능</b>, (4) <b>유틸리티</b> — 알림·진행 상황·취소·로깅으로 구성돼요. 전송 방식(14-4)과 분리돼 있어 같은 메시지를 stdio로도 HTTP로도 보낼 수 있어요.",
      "<b>서버 기능 3가지</b>: (1) <b>Tools</b> — 모델이 호출할 수 있는 실행 가능한 함수(이름·설명·입력 스키마). 주로 모델이 판단해 사용. (2) <b>Resources</b> — 컨텍스트로 쓸 데이터(파일 내용, DB 스키마, 문서). URI로 식별하고 주로 앱·사용자가 선택해 첨부. (3) <b>Prompts</b> — 재사용 가능한 프롬프트 템플릿(예: '코드 리뷰해 줘'). 주로 사용자가 슬래시 명령처럼 선택. 각각 list·get/read/call 메서드를 가져요.",
      "<b>클라이언트 기능</b>: (1) <b>Sampling</b> — 서버가 호스트의 LLM에게 생성을 요청(서버가 자체 API 키 없이 모델을 활용, 사용자 승인 하에), (2) <b>Elicitation</b> — 서버가 사용자에게 추가 입력·확인을 요청, (3) <b>Roots</b> — 서버가 다룰 수 있는 파일 시스템 범위를 클라이언트가 알려 줌. 이 기능들 덕분에 서버가 단순한 도구 모음을 넘어 상호작용하는 서비스가 될 수 있어요.",
    ],
    points: [
      "메시지 형식은 <b>JSON-RPC 2.0</b>",
      "<b>initialize</b>로 버전·기능 협상",
      "서버: <b>Tools · Resources · Prompts</b>",
      "클라이언트: <b>Sampling · Elicitation · Roots</b>",
      "<b>알림</b>으로 목록 변경·진행 상황 동기화",
    ],
    practice: [
      { tag: "실무", text: "MCP 서버를 설계할 때 '모델이 스스로 실행할 동작'은 Tool로, '사용자가 골라 첨부할 참고 자료(예: 특정 문서·테이블 스키마)'는 Resource로, '자주 쓰는 작업 지시'는 Prompt로 나누면 호스트 앱에서 자연스럽게 쓰여요." },
      { tag: "Django", text: "DB 스키마 설명을 resources로 제공하고(예: schema://orders), 조회는 tools로 제공하면, 사용자는 필요한 스키마만 첨부하고 모델은 그걸 보고 정확한 조회 도구를 호출하는 흐름을 만들 수 있어요." },
    ],
    tables: [{
      title: "MCP 기능(primitives)",
      head: ["기능", "제공자", "누가 주로 사용", "예"],
      rows: [
        ["Tools", "서버", "모델", "search_issues, create_ticket"],
        ["Resources", "서버", "앱·사용자", "file:///…, schema://orders"],
        ["Prompts", "서버", "사용자", "/review-code 템플릿"],
        ["Sampling", "클라이언트", "서버", "호스트 LLM으로 요약 요청"],
        ["Elicitation", "클라이언트", "서버", "사용자에게 확인 질문"],
      ],
    }],
    terms: [
      ["JSON-RPC 2.0", "JSON 기반 원격 호출 메시지 규격"],
      ["capabilities", "연결 시 교환하는 지원 기능 목록"],
      ["Resource", "MCP 서버가 제공하는 읽기용 데이터 (URI로 식별)"],
      ["Sampling", "서버가 호스트의 LLM에 생성을 요청하는 기능"],
      ["Elicitation", "서버가 사용자에게 추가 정보를 요청하는 기능"],
    ],
  },

  /* ---------- 14-4 전송 레이어 ---------- */
  {
    id: "transport", file: "ch14/04-transport.html",
    title: "MCP 전송 레이어",
    summary: "같은 메시지를 어떻게 실어 나르나: 로컬은 표준 입출력(stdio), 원격은 Streamable HTTP. 원격엔 인증이 필요하다",
    analogy: {
      icon: "🚚", title: "사내 메신저 vs 택배",
      text: [
        "같은 건물 동료에겐 <b>사내 쪽지(stdio)</b>로 바로 주고받아요. 빠르고 간단하고 외부에 노출되지 않아요.",
        "다른 도시 거래처에는 <b>택배(HTTP)</b>로 보내요. 주소와 신분 확인(인증)이 필요하지만 어디든 닿아요. 편지 내용(JSON-RPC)은 둘 다 같아요.",
      ],
    },
    scene: {
      nodes: [
        { id: "host", kind: "box", label: "호스트 / 클라이언트", x: 30, y: 155, w: 180, h: 50, color: "purple" },
        { id: "stdio", kind: "box", label: "stdio: 표준 입력·출력", x: 280, y: 60, w: 220, h: 46, color: "green" },
        { id: "local", kind: "box", label: "로컬 서버 (자식 프로세스)", x: 560, y: 60, w: 210, h: 46, color: "green" },
        { id: "http", kind: "box", label: "Streamable HTTP", x: 280, y: 250, w: 220, h: 46, color: "orange" },
        { id: "remote", kind: "box", label: "원격 서버 (URL)", x: 560, y: 250, w: 210, h: 46, color: "orange" },
        { id: "auth", kind: "box", label: "인증: OAuth · 토큰", x: 560, y: 315, w: 210, h: 36, color: "red", hidden: true },
        { id: "sse", kind: "box", label: "POST 요청 + 필요 시 SSE 스트림", x: 280, y: 155, w: 220, h: 46, color: "blue", hidden: true },
      ],
      links: [{ from: "host", to: "stdio" }, { from: "stdio", to: "local" }, { from: "host", to: "http" }, { from: "http", to: "remote" }],
    },
    steps: [
      { title: "두 층으로 분리", text: "MCP는 <b>무엇을 말할지(데이터 레이어)</b>와 <b>어떻게 실어 나를지(전송 레이어)</b>를 분리해요. 메시지는 같고 운반 방법만 달라요.",
        do: [{ hl: "host" }] },
      { title: "stdio", text: "호스트가 서버를 <b>자식 프로세스로 실행</b>하고 표준 입력·출력으로 JSON-RPC 메시지를 주고받아요. 네트워크를 안 거쳐 빠르고 간단해요.",
        do: [{ hl: "stdio local" }, { move: { path: "host stdio local", label: "stdin/stdout", color: "green" } }] },
      { title: "Streamable HTTP", text: "원격 서버는 하나의 HTTP 엔드포인트로 <b>POST 요청</b>을 받고, 긴 응답·알림은 필요할 때 <b>SSE 스트림</b>으로 보내요.",
        do: [{ show: "sse" }, { move: { path: "host http remote", label: "POST /mcp", color: "orange" } }] },
      { title: "인증", text: "원격 서버는 여러 사용자가 접속하므로 <b>인증·인가</b>가 필요해요. MCP는 OAuth 기반 인가 방식을 정의하고, API 키·토큰 헤더도 쓰여요.",
        do: [{ show: "auth" }, { hl: "auth" }] },
      { title: "예전 방식", text: "초기 명세의 'HTTP+SSE' 두 엔드포인트 방식은 <b>Streamable HTTP로 대체</b>됐어요. 오래된 서버·문서에서 보이면 호환성을 확인해요.",
        do: [{ note: { id: "n1", x: 120, y: 290, text: "HTTP+SSE → Streamable HTTP", color: "purple" } }] },
    ],
    explain: [
      "<b>전송 레이어</b>는 클라이언트와 서버 사이에서 JSON-RPC 메시지를 실제로 전달하는 방법이에요. 데이터 레이어와 분리돼 있어 같은 서버 로직을 여러 전송 방식으로 제공할 수 있어요. 현재 명세의 표준 전송은 <b>stdio</b>와 <b>Streamable HTTP</b> 두 가지예요.",
      "<b>stdio</b>: 클라이언트가 서버를 자식 프로세스로 띄우고, 서버의 표준 입력으로 메시지를 보내고 표준 출력으로 받아요(로그는 표준 에러로). 네트워크 오버헤드가 없고 설정이 간단하며 같은 컴퓨터의 파일·앱에 접근하기 좋아요. 단, 서버가 사용자 권한으로 로컬에서 실행되므로 <b>신뢰할 수 있는 서버만</b> 실행해야 해요. 주의: stdio 서버에서 print로 표준 출력에 로그를 쓰면 프로토콜 메시지가 깨져요.",
      "<b>Streamable HTTP</b>: 서버가 하나의 HTTP 엔드포인트를 제공하고 클라이언트는 POST로 메시지를 보내요. 서버는 단일 JSON 응답 또는 SSE 스트림으로 응답할 수 있고, 세션 ID 헤더로 상태를 유지할 수 있어요. 원격·다중 사용자 서버에 쓰이며, <b>OAuth 2.1 기반 인가</b> 방식이 명세에 정의돼 있어요. 초기의 HTTP+SSE 전송(엔드포인트 2개)은 이 방식으로 대체됐어요. 원격 서버는 Origin 검증·HTTPS·레이트 리밋 같은 일반 웹 보안도 갖춰야 해요.",
    ],
    points: [
      "<b>데이터 레이어</b>(내용)와 <b>전송 레이어</b>(운반) 분리",
      "<b>stdio</b>: 로컬 자식 프로세스, 빠르고 간단",
      "<b>Streamable HTTP</b>: 원격, POST + 선택적 SSE",
      "원격은 <b>OAuth 등 인증</b> 필수",
      "stdio 서버는 <b>stdout에 로그 금지</b>",
    ],
    practice: [
      { tag: "실무", text: "stdio MCP 서버를 Python으로 만들 때 디버깅용 print()를 남겨 두면 클라이언트가 '연결 실패'를 내는 일이 흔해요. 로그는 logging으로 stderr에 쓰도록 설정하세요." },
      { tag: "AWS", text: "원격 MCP 서버를 AWS에 올린다면 ALB + ECS(또는 Lambda) 뒤에 HTTPS로 두고, Cognito 같은 OAuth 공급자와 연동해 인증하세요. SSE 스트림을 쓰므로 로드밸런서 유휴 타임아웃도 넉넉히 잡아야 해요." },
    ],
    tables: [{
      title: "stdio vs Streamable HTTP",
      head: ["", "stdio", "Streamable HTTP"],
      rows: [
        ["위치", "같은 컴퓨터", "네트워크 너머"],
        ["실행", "호스트가 프로세스 실행", "독립 서비스로 상시 실행"],
        ["사용자", "한 명 (로컬)", "여러 명"],
        ["인증", "보통 불필요 (로컬 권한)", "OAuth·토큰 필요"],
        ["예", "파일 시스템·로컬 DB", "SaaS 공식 서버·사내 API"],
      ],
    }],
    terms: [
      ["전송 레이어", "MCP 메시지를 실어 나르는 통신 방식"],
      ["stdio", "표준 입력·출력을 통한 프로세스 간 통신"],
      ["Streamable HTTP", "POST와 선택적 SSE를 쓰는 MCP 원격 전송"],
      ["OAuth 2.1", "토큰 기반 인가 표준 (원격 MCP 인증에 사용)"],
    ],
  },

  /* ---------- 14-5 MCP 서버 만들기 ---------- */
  {
    id: "build-server", file: "ch14/05-build-server.html",
    title: "MCP 서버 만들기",
    summary: "공식 SDK로 함수에 데코레이터만 붙이면 도구·리소스·프롬프트가 된다. Inspector로 테스트하고 호스트에 연결한다",
    analogy: {
      icon: "🍳", title: "배달 앱에 식당 등록하기",
      text: [
        "식당(우리 시스템)이 배달 앱(AI 앱들)에 입점하려면 <b>메뉴판(도구 목록)</b>을 정해진 양식으로 등록하면 돼요.",
        "MCP SDK는 그 등록 양식을 대신 만들어 줘요. 요리(함수)에 <b>이름표(데코레이터)</b>만 붙이면 메뉴가 돼요.",
      ],
    },
    scene: {
      nodes: [
        { id: "code", kind: "zone", label: "server.py (Python SDK · FastMCP)", x: 30, y: 25, w: 400, h: 310, color: "blue" },
        { id: "c1", kind: "box", label: "mcp = FastMCP(\"orders\")", x: 50, y: 60, w: 360, h: 38, color: "blue" },
        { id: "c2", kind: "box", label: "@mcp.tool() def get_order(order_id: str)", x: 50, y: 115, w: 360, h: 38, color: "green" },
        { id: "c3", kind: "box", label: "@mcp.resource(\"schema://orders\")", x: 50, y: 170, w: 360, h: 38, color: "orange" },
        { id: "c4", kind: "box", label: "@mcp.prompt() def review(...)", x: 50, y: 225, w: 360, h: 38, color: "purple" },
        { id: "c5", kind: "box", label: "mcp.run(transport=\"stdio\")", x: 50, y: 280, w: 360, h: 38, color: "red" },
        { id: "insp", kind: "box", label: "MCP Inspector로 테스트", x: 500, y: 90, w: 270, h: 46, color: "orange", hidden: true },
        { id: "host", kind: "box", label: "호스트 설정에 등록 → 사용", x: 500, y: 230, w: 270, h: 46, color: "green", hidden: true },
      ],
      links: [{ id: "li", from: "c5", to: "insp", hidden: true }, { id: "lh", from: "insp", to: "host", hidden: true }],
    },
    steps: [
      { title: "SDK로 서버 객체", text: "공식 <b>Python·TypeScript SDK</b> 등이 있어요. Python에선 고수준 API(FastMCP)로 서버 객체를 만들어요.",
        do: [{ hl: "c1" }] },
      { title: "도구 정의", text: "함수에 <b>@mcp.tool()</b>을 붙이면 도구가 돼요. <b>타입 힌트</b>가 입력 스키마로, <b>docstring</b>이 도구 설명으로 자동 변환돼요. 설명을 잘 쓰는 게 중요해요(13-5).",
        do: [{ hl: "c2" }] },
      { title: "리소스·프롬프트", text: "<b>@mcp.resource</b>로 URI에 연결된 읽기 데이터를, <b>@mcp.prompt</b>로 재사용 프롬프트 템플릿을 제공해요.",
        do: [{ hl: "c3 c4" }] },
      { title: "실행과 테스트", text: "전송 방식을 정해 실행하고, <b>MCP Inspector</b>(공식 디버깅 도구)로 도구 목록·호출 결과를 직접 확인해요.",
        do: [{ show: "insp li" }, { move: { path: "c5 insp", label: "연결 테스트", color: "orange" } }] },
      { title: "호스트에 연결", text: "Claude 데스크톱·Claude Code·IDE 등 호스트의 설정에 <b>실행 명령(또는 URL)</b>을 등록하면 바로 사용할 수 있어요(14-7, 14-8).",
        do: [{ show: "host lh" }, { move: { path: "insp host", label: "등록", color: "green" } }] },
    ],
    explain: [
      "MCP 서버는 <b>공식 SDK</b>(Python·TypeScript·Java·Kotlin·C#·Go 등)로 쉽게 만들 수 있어요. Python SDK의 고수준 API(FastMCP)를 쓰면 서버 객체를 만들고, 일반 함수에 <b>@mcp.tool()</b> 데코레이터를 붙이기만 하면 도구가 돼요. 함수의 <b>타입 힌트</b>는 입력 JSON 스키마로, <b>docstring</b>은 모델이 읽을 도구 설명으로 자동 변환돼요. 동기·비동기 함수 모두 지원하고, 진행 상황 보고·로깅을 위한 컨텍스트 객체도 받을 수 있어요.",
      "<b>리소스와 프롬프트</b>: @mcp.resource(\"schema://orders\")처럼 URI 템플릿에 함수를 연결하면 클라이언트가 그 URI를 읽을 때 데이터를 돌려줘요. @mcp.prompt()로 인자를 받는 프롬프트 템플릿을 정의하면 호스트에서 슬래시 명령 등으로 노출돼요. 실행은 mcp.run()으로 하며 stdio 또는 Streamable HTTP 전송을 선택해요.",
      "<b>개발·운영 팁</b>: (1) <b>MCP Inspector</b>로 도구 목록·스키마·호출 결과를 확인하며 개발, (2) 도구는 작업 단위로 설계하고 설명을 자세히(13-5), (3) 입력 검증·권한 확인·타임아웃·오류 메시지를 명확히, (4) stdio 서버는 stdout에 로그를 쓰지 않기, (5) 결과는 필요한 정보만 간결하게, (6) 원격 서버라면 인증과 사용자별 권한 처리. 기존 REST API를 그대로 감싸기보다 'AI가 쓰기 좋은 작업'으로 재설계하는 게 품질을 좌우해요.",
    ],
    points: [
      "공식 <b>SDK</b>로 쉽게 구현 (Python FastMCP 등)",
      "<b>@mcp.tool</b>: 타입 힌트 → 스키마, docstring → 설명",
      "<b>@mcp.resource</b>(URI) · <b>@mcp.prompt</b>(템플릿)",
      "<b>MCP Inspector</b>로 테스트",
      "REST 그대로 말고 <b>AI가 쓰기 좋은 작업 단위</b>로",
    ],
    practice: [
      { tag: "Django", text: "Django 프로젝트 안에 mcp_server.py를 두고 django.setup() 후 ORM으로 조회하는 도구를 만들 수 있어요. 예: @mcp.tool() def search_orders(customer_email: str, status: str = 'pending') -> list[dict]: 로 필요한 필드만 반환하세요." },
      { tag: "실무", text: "사내 위키·티켓 시스템을 MCP 서버로 만들면 Claude Code에서 '이 버그와 관련된 티켓 찾아서 원인 정리해 줘'가 가능해져요. 처음엔 조회 도구만 만들고, 생성·수정 도구는 승인 흐름을 확인한 뒤 추가하세요." },
    ],
    tables: [{
      title: "서버 기능 구현 (Python SDK 예)",
      head: ["기능", "데코레이터", "자동 생성"],
      rows: [
        ["Tool", "@mcp.tool()", "이름·설명·입력 스키마"],
        ["Resource", "@mcp.resource(\"uri\")", "URI·MIME 타입"],
        ["Prompt", "@mcp.prompt()", "이름·인자·메시지"],
        ["실행", "mcp.run(transport=…)", "stdio / HTTP 서버"],
      ],
    }],
    terms: [
      ["FastMCP", "Python MCP SDK의 고수준 서버 API"],
      ["데코레이터", "함수에 기능을 덧붙이는 Python 문법 (@…)"],
      ["MCP Inspector", "MCP 서버를 테스트·디버깅하는 공식 도구"],
      ["URI 템플릿", "리소스를 식별하는 주소 패턴"],
    ],
  },

  /* ---------- 14-6 MCP 클라이언트 만들기 ---------- */
  {
    id: "build-client", file: "ch14/06-build-client.html",
    title: "MCP 클라이언트 만들기",
    summary: "우리 앱이 호스트가 되어 MCP 서버에 연결하고, 도구 목록을 LLM에 넘기고, 도구 호출을 서버로 중계한다",
    analogy: {
      icon: "📡", title: "통역 겸 중계 담당",
      text: [
        "클라이언트는 <b>LLM과 MCP 서버 사이의 통역사</b>예요. 서버의 메뉴판(도구 목록)을 LLM이 이해하는 형식으로 옮겨 주고,",
        "LLM이 '이거 실행해 줘'라고 하면 서버에 <b>표준 서식으로 전달</b>하고 결과를 다시 LLM에게 전해 줘요.",
      ],
    },
    scene: {
      nodes: [
        { id: "app", kind: "zone", label: "우리 앱 (호스트)", x: 30, y: 25, w: 470, h: 310, color: "blue" },
        { id: "sess", kind: "box", label: "1. 서버 연결 · initialize", x: 50, y: 60, w: 260, h: 40, color: "purple" },
        { id: "list", kind: "box", label: "2. tools/list → LLM tools 형식으로 변환", x: 50, y: 120, w: 420, h: 40, color: "green" },
        { id: "llm", kind: "box", label: "3. LLM 호출 (질문 + tools)", x: 50, y: 180, w: 420, h: 40, color: "orange" },
        { id: "call", kind: "box", label: "4. 도구 호출 → tools/call → 결과를 LLM에", x: 50, y: 240, w: 420, h: 40, color: "red" },
        { id: "srv", kind: "box", label: "MCP 서버", x: 600, y: 140, w: 170, h: 60, color: "green" },
      ],
      links: [{ from: "sess", to: "srv" }, { from: "list", to: "srv", dashed: true }, { from: "call", to: "srv" }],
    },
    steps: [
      { title: "연결", text: "SDK의 클라이언트 세션으로 서버에 연결해요(stdio면 실행 명령, HTTP면 URL). 연결되면 <b>initialize</b>로 기능을 협상해요.",
        do: [{ hl: "sess" }, { move: { path: "sess srv", label: "initialize", color: "purple" } }] },
      { title: "도구 목록 받기", text: "<b>tools/list</b>로 도구 이름·설명·입력 스키마를 받아, 사용하는 LLM API의 <b>tools 형식으로 변환</b>해요. 형식이 거의 같아 간단해요.",
        do: [{ hl: "list" }] },
      { title: "LLM 호출", text: "사용자 질문과 변환한 도구 목록을 넣어 LLM을 호출해요. 여러 서버를 연결했다면 도구 이름 충돌에 주의해요.",
        do: [{ hl: "llm" }] },
      { title: "도구 호출 중계", text: "LLM이 도구 호출을 요청하면 클라이언트가 <b>tools/call</b>로 서버에 전달하고, 결과를 도구 결과 메시지로 LLM에 돌려줘요. 위험한 도구는 사용자 확인을 거쳐요.",
        do: [{ hl: "call" }, { move: [{ path: "call srv", label: "tools/call", color: "red" }, { path: "srv call", label: "결과", color: "green", delay: 700 }] }] },
      { title: "루프와 정리", text: "도구 호출이 없을 때까지 반복하는 건 13-6의 에이전트 루프와 같아요. 끝나면 <b>세션을 정리</b>하고 서버 프로세스를 종료해요.",
        do: [{ note: { id: "n1", x: 685, y: 260, text: "= 에이전트 루프", color: "purple" } }] },
    ],
    explain: [
      "<b>MCP 클라이언트 구현</b>은 우리 앱을 MCP 호스트로 만드는 일이에요. 공식 SDK의 클라이언트 세션을 쓰면 연결·초기화·메시지 처리가 자동이에요. 흐름은 (1) 서버 연결(stdio: 실행 명령·인자·환경 변수 / HTTP: URL·인증 헤더), (2) initialize, (3) tools/list로 도구 목록 획득, (4) LLM API 형식으로 변환, (5) LLM 호출과 에이전트 루프, (6) 도구 호출 시 tools/call 실행·결과 반환, (7) 종료 시 세션 정리예요.",
      "<b>변환은 간단해요</b>: MCP 도구 정의(name·description·inputSchema)는 대부분 LLM API의 함수 정의(이름·설명·JSON 스키마 매개변수)와 거의 같은 구조라 필드 이름만 맞춰 주면 돼요. 여러 서버를 연결할 땐 '서버명__도구명'처럼 이름에 접두사를 붙여 충돌을 막고, 어느 서버로 보낼지 매핑해 둬요. 리소스·프롬프트·sampling 같은 기능도 필요하면 구현해요.",
      "<b>직접 구현할 필요가 없는 경우도 많아요</b>: Claude Agent SDK·OpenAI Agents SDK·Google ADK·LangChain 등 에이전트 프레임워크와 일부 LLM API는 MCP 서버를 설정만으로 연결하는 기능을 제공해요(원격 MCP 서버를 API 요청에 직접 지정하는 커넥터 기능 등). 직접 구현은 MCP 동작을 이해하거나 특수한 호스트를 만들 때 유용하고, 실무에서는 이런 내장 기능을 우선 검토해요. 어느 쪽이든 서버 신뢰성·권한·사용자 승인 정책은 호스트 책임이에요.",
    ],
    points: [
      "클라이언트 구현 = 우리 앱을 <b>MCP 호스트</b>로",
      "<b>연결 → initialize → tools/list → LLM → tools/call</b>",
      "MCP 도구 정의 ≈ LLM <b>함수 정의</b> (변환 간단)",
      "여러 서버면 <b>이름 접두사</b>로 충돌 방지",
      "에이전트 SDK의 <b>내장 MCP 연결</b> 우선 검토",
    ],
    practice: [
      { tag: "Django", text: "Django 챗봇에서 MCP 클라이언트를 직접 구현한다면, 요청마다 서버를 띄우지 말고 백그라운드 워커에서 세션을 유지하거나 원격(HTTP) 서버를 쓰세요. stdio 서버를 웹 요청마다 실행하면 느리고 리소스를 낭비해요." },
      { tag: "실무", text: "MCP 동작을 이해하려면 공식 문서의 클라이언트 튜토리얼을 따라 50~100줄짜리 콘솔 챗봇을 직접 만들어 보세요. 이후 프레임워크의 MCP 연결 기능이 내부에서 무엇을 하는지 훨씬 잘 보여요." },
    ],
    tables: [{
      title: "MCP 도구 → LLM 함수 정의 변환",
      head: ["MCP 도구", "LLM API 함수 정의"],
      rows: [
        ["name", "name"],
        ["description", "description"],
        ["inputSchema (JSON 스키마)", "parameters / input_schema"],
        ["tools/call 결과 content", "도구 결과 메시지"],
      ],
    }],
    terms: [
      ["클라이언트 세션", "서버와의 연결·메시지 교환을 관리하는 객체"],
      ["tools/list", "서버의 도구 목록을 요청하는 메서드"],
      ["tools/call", "서버의 도구를 실행하는 메서드"],
      ["MCP 커넥터", "LLM API·SDK에서 MCP 서버를 설정으로 연결하는 기능"],
    ],
  },

  /* ---------- 14-7 로컬 서버 연결 ---------- */
  {
    id: "connect-local", file: "ch14/07-connect-local.html",
    title: "로컬 MCP 서버 연결하기",
    summary: "호스트 설정 파일에 실행 명령·인자·환경 변수를 적으면, 호스트가 서버 프로세스를 띄워 stdio로 연결한다",
    analogy: {
      icon: "🔧", title: "컴퓨터에 프로그램 설치",
      text: [
        "로컬 서버 연결은 <b>내 컴퓨터에 작은 프로그램을 설치</b>하고 AI 앱에게 '<b>이 프로그램을 이렇게 실행해</b>'라고 알려 주는 거예요.",
        "편리하지만 그 프로그램은 <b>내 권한으로</b> 내 파일에 접근할 수 있으니, 믿을 수 있는 것만 설치해야 해요.",
      ],
    },
    scene: {
      nodes: [
        { id: "cfg", kind: "box", label: "설정: command · args · env", x: 30, y: 40, w: 280, h: 50, color: "blue" },
        { id: "host", kind: "box", label: "호스트 (Claude 앱 · IDE)", x: 30, y: 155, w: 280, h: 50, color: "purple" },
        { id: "proc", kind: "box", label: "서버 프로세스 실행 (npx · uvx · python)", x: 380, y: 155, w: 390, h: 50, color: "green" },
        { id: "res", kind: "box", label: "내 파일 · 로컬 DB · 로컬 앱", x: 380, y: 270, w: 390, h: 46, color: "orange", hidden: true },
        { id: "warn", kind: "box", label: "내 권한으로 실행 → 신뢰할 수 있는 서버만", x: 380, y: 40, w: 390, h: 50, color: "red", hidden: true },
      ],
      links: [{ from: "cfg", to: "host" }, { from: "host", to: "proc" }, { id: "lr", from: "proc", to: "res", hidden: true }],
    },
    steps: [
      { title: "설정 작성", text: "호스트의 MCP 설정(JSON 파일이나 CLI 명령)에 서버 이름과 <b>실행 명령(command)·인자(args)·환경 변수(env)</b>를 적어요.",
        do: [{ hl: "cfg" }] },
      { title: "호스트가 실행", text: "호스트가 시작될 때 설정대로 서버를 <b>자식 프로세스로 실행</b>해요. npx(Node 패키지)·uvx(Python 패키지)·직접 스크립트 실행이 흔해요.",
        do: [{ move: { path: "cfg host proc", label: "실행", color: "green" } }] },
      { title: "stdio 연결", text: "프로세스의 표준 입출력으로 <b>initialize → tools/list</b>가 오가고, 호스트 화면에 도구가 나타나요.",
        do: [{ move: [{ path: "host proc", label: "initialize", color: "purple" }, { path: "proc host", label: "도구 목록", color: "green", delay: 700 }] }] },
      { title: "로컬 자원 접근", text: "서버는 <b>내 파일·로컬 DB·로컬 앱</b>에 접근할 수 있어요. 파일 서버라면 허용 폴더를 인자로 제한해요.",
        do: [{ show: "res lr" }, { move: { path: "proc res", label: "읽기", color: "orange" } }] },
      { title: "보안", text: "로컬 서버는 <b>내 사용자 권한</b>으로 실행돼요. 출처가 확실한 서버만 쓰고, 비밀 키는 env로 전달하고, 접근 범위를 최소로 설정해요.",
        do: [{ show: "warn" }, { hl: "warn" }] },
    ],
    explain: [
      "<b>로컬 서버 연결</b>은 호스트가 같은 컴퓨터에서 MCP 서버를 프로세스로 실행하고 stdio로 통신하는 방식이에요. 설정은 보통 서버별로 <b>command</b>(실행 파일: npx·uvx·python·node·docker 등), <b>args</b>(패키지명·스크립트 경로·옵션), <b>env</b>(API 키 등 환경 변수)를 지정해요. Claude 데스크톱은 설정 JSON 파일, Claude Code는 CLI 명령이나 프로젝트 설정 파일, 각 IDE는 자체 설정 화면을 써요(구체 위치와 형식은 각 호스트 문서를 확인).",
      "<b>장점</b>: 네트워크 없이 빠르고, 로컬 파일·데이터베이스·개발 도구·데스크톱 앱에 직접 접근할 수 있어요. 개인 개발 환경(파일 시스템, Git, 로컬 DB, 브라우저 자동화 등)에 특히 유용해요. 프로젝트별 설정 파일을 저장소에 두면 팀원이 같은 MCP 서버 구성을 공유할 수도 있어요.",
      "<b>보안 주의</b>: 로컬 서버는 <b>사용자의 권한으로 실행되는 프로그램</b>이에요. 악성 서버는 파일을 읽거나 명령을 실행할 수 있어요. 따라서 공식·신뢰할 수 있는 출처의 서버만 쓰고, 버전을 고정하고, 파일 서버의 허용 디렉터리를 최소로 지정하고, API 키는 설정 파일 대신 환경 변수·비밀 관리 도구로 전달해요. 도구 설명에 숨은 지시(도구 오염)가 있을 수 있으니 처음 연결하는 서버의 도구 목록을 확인하는 습관도 좋아요.",
    ],
    points: [
      "로컬 = 호스트가 서버를 <b>프로세스로 실행 + stdio</b>",
      "설정: <b>command · args · env</b>",
      "<b>npx · uvx · python · docker</b>로 실행",
      "로컬 <b>파일·DB·앱</b>에 직접 접근",
      "<b>내 권한</b>으로 실행 → 신뢰할 서버만, 범위 최소화",
    ],
    practice: [
      { tag: "실무", text: "Claude Code에 로컬 PostgreSQL MCP 서버를 연결하면 '이 기능 관련 테이블 구조 보여 줘'처럼 DB를 탐색하며 개발할 수 있어요. 단, 운영 DB가 아니라 개발 DB에, 가능하면 읽기 전용 계정으로 연결하세요." },
      { tag: "Django", text: "직접 만든 Django용 MCP 서버를 로컬에서 쓰려면 command에 가상환경의 python 경로, args에 mcp_server.py 경로, env에 DJANGO_SETTINGS_MODULE을 지정하면 돼요. 경로는 절대 경로로 적는 게 안전해요." },
    ],
    tables: [{
      title: "로컬 서버 설정 항목",
      head: ["항목", "예", "설명"],
      rows: [
        ["command", "npx / uvx / python", "서버 실행 프로그램"],
        ["args", "패키지명 · 스크립트 · 허용 폴더", "실행 인자"],
        ["env", "API_KEY · DB_URL", "환경 변수 (비밀 전달)"],
      ],
    }],
    terms: [
      ["로컬 MCP 서버", "호스트와 같은 컴퓨터에서 실행되는 서버"],
      ["npx / uvx", "Node / Python 패키지를 설치 없이 바로 실행하는 도구"],
      ["도구 오염", "도구 설명에 악의적 지시를 숨기는 공격"],
      ["허용 디렉터리", "파일 서버가 접근할 수 있는 폴더 범위"],
    ],
  },

  /* ---------- 14-8 원격 서버 연결 ---------- */
  {
    id: "connect-remote", file: "ch14/08-connect-remote.html",
    title: "원격 MCP 서버 연결하기",
    summary: "URL로 원격 서버에 연결하고 OAuth로 로그인한다. 설치 없이 여러 기기·사용자가 같은 서버를 쓴다",
    analogy: {
      icon: "🌐", title: "앱 설치 vs 웹 서비스 로그인",
      text: [
        "로컬 서버가 <b>프로그램 설치</b>라면, 원격 서버는 <b>웹 서비스에 로그인</b>하는 거예요. 주소만 알면 어느 기기에서든 접속해요.",
        "대신 '<b>누구인지</b>'를 증명(로그인)해야 하고, 서비스 측이 내 계정 권한 안에서만 데이터를 보여 줘요.",
      ],
    },
    scene: {
      nodes: [
        { id: "host", kind: "box", label: "호스트 (웹 · 데스크톱 · 모바일)", x: 30, y: 155, w: 220, h: 50, color: "purple" },
        { id: "url", kind: "box", label: "서버 URL 등록 (커넥터)", x: 30, y: 40, w: 220, h: 46, color: "blue" },
        { id: "oauth", kind: "box", label: "OAuth 로그인 · 권한 동의", x: 310, y: 40, w: 220, h: 46, color: "orange" },
        { id: "srv", kind: "box", label: "원격 MCP 서버 (HTTP)", x: 310, y: 155, w: 220, h: 50, color: "green" },
        { id: "svc", kind: "box", label: "SaaS 데이터 (내 계정 범위)", x: 580, y: 155, w: 190, h: 50, color: "green" },
        { id: "multi", kind: "box", label: "여러 기기 · 여러 사용자 · 설치 불필요", x: 310, y: 280, w: 460, h: 46, color: "blue", hidden: true },
      ],
      links: [{ from: "url", to: "host" }, { from: "host", to: "srv" }, { from: "oauth", to: "srv", dashed: true }, { from: "srv", to: "svc" }],
    },
    steps: [
      { title: "URL 등록", text: "호스트에 원격 서버의 <b>URL</b>을 등록해요. Claude 같은 앱에선 '커넥터'로 추가하고, 에이전트 SDK·API에선 서버 URL을 설정해요.",
        do: [{ hl: "url" }, { move: { path: "url host", label: "https://…/mcp", color: "blue" } }] },
      { title: "OAuth 로그인", text: "서버가 인증을 요구하면 <b>OAuth 로그인 화면</b>이 뜨고, 사용자가 로그인·권한에 동의하면 토큰이 발급돼요.",
        do: [{ hl: "oauth" }, { move: { path: "oauth srv", label: "토큰", color: "orange" } }] },
      { title: "HTTP로 통신", text: "이후 호스트는 <b>Streamable HTTP</b>로 토큰과 함께 요청을 보내요. 서버는 토큰으로 사용자를 식별해요.",
        do: [{ move: [{ path: "host srv", label: "tools/call + 토큰", color: "green" }, { path: "srv svc", label: "내 데이터", color: "green", delay: 600 }] }] },
      { title: "사용자 범위", text: "서버는 <b>그 사용자의 권한 범위</b> 안에서만 데이터에 접근해요. 다른 사용자 데이터가 섞이지 않게 하는 게 서버의 책임이에요.",
        do: [{ hl: "svc" }] },
      { title: "장점과 주의", text: "설치 없이 <b>여러 기기·사용자</b>가 쓰고, 업데이트도 서버 쪽에서 한 번에 돼요. 대신 데이터가 외부 서버를 거치므로 <b>제공자 신뢰성·권한 범위</b>를 확인해요.",
        do: [{ show: "multi" }, { hl: "multi" }] },
    ],
    explain: [
      "<b>원격 서버 연결</b>은 인터넷의 MCP 서버에 Streamable HTTP로 접속하는 방식이에요. 많은 SaaS(이슈 트래커·문서 도구·결제·CRM 등)가 공식 원격 MCP 서버를 제공하고 있어요. 호스트에 서버 URL을 등록하면(앱에선 '커넥터 추가', SDK·API에선 서버 URL 설정) 연결되고, 사용자는 아무것도 설치할 필요가 없어요.",
      "<b>인증</b>: MCP 명세는 원격 서버의 인가 방식으로 <b>OAuth 2.1</b> 기반 흐름을 정의해요. 서버가 인증이 필요하다고 응답하면 클라이언트가 인가 서버를 찾아 사용자를 로그인 화면으로 보내고, 발급받은 액세스 토큰을 이후 요청에 붙여요. 단순한 내부 서버는 API 키·베어러 토큰 헤더로 인증하기도 해요. 서버는 토큰으로 사용자를 식별해 <b>그 사용자 권한 범위의 데이터만</b> 다뤄야 해요.",
      "<b>로컬 vs 원격 선택</b>: 원격은 설치 불필요·다중 기기·다중 사용자·중앙 업데이트가 장점이고, 웹·모바일 앱에서도 쓸 수 있어요. 로컬은 내 컴퓨터 자원 접근·오프라인·지연 최소화가 장점이에요. 원격 서버를 쓸 땐 제공자의 신뢰성, 요청하는 권한 범위(scope), 데이터 처리 정책을 확인하고, 직접 운영한다면 HTTPS·토큰 검증·레이트 리밋·감사 로그를 갖춰요. 원격 서버의 응답도 프롬프트 인젝션 경로가 될 수 있다는 점을 기억하세요(챕터 16).",
    ],
    points: [
      "원격 = <b>URL</b>로 연결, <b>Streamable HTTP</b>",
      "인증은 <b>OAuth 2.1</b> (또는 토큰 헤더)",
      "서버는 <b>사용자 권한 범위</b>만 접근",
      "<b>설치 불필요 · 여러 기기·사용자 · 중앙 업데이트</b>",
      "제공자 신뢰성·<b>권한 범위·데이터 정책</b> 확인",
    ],
    practice: [
      { tag: "Django", text: "사내 시스템을 원격 MCP 서버로 제공한다면 기존 Django 인증(예: OAuth 제공 패키지)과 연동해 토큰에서 사용자를 꺼내고, 모든 도구 함수가 그 사용자의 권한으로 조회하게 하세요. 웹 앱의 권한 체계를 그대로 재사용할 수 있어요." },
      { tag: "실무", text: "팀 전체가 쓰는 사내 MCP 서버는 원격으로, 개인 PC의 파일·로컬 DB용은 로컬로 나누는 구성이 실용적이에요. 원격 서버는 업데이트를 한 번만 배포하면 모든 사용자에게 적용돼요." },
    ],
    tables: [{
      title: "로컬 vs 원격 MCP 서버",
      head: ["", "로컬", "원격"],
      rows: [
        ["연결 방법", "실행 명령 등록", "URL 등록"],
        ["전송", "stdio", "Streamable HTTP"],
        ["인증", "보통 불필요", "OAuth·토큰"],
        ["설치", "필요", "불필요"],
        ["강점", "로컬 자원·오프라인", "다중 기기·사용자·중앙 관리"],
      ],
    }],
    terms: [
      ["원격 MCP 서버", "인터넷을 통해 HTTP로 접속하는 MCP 서버"],
      ["커넥터", "AI 앱에서 원격 MCP 서버를 연결하는 기능"],
      ["액세스 토큰", "인증 후 발급되는 API 접근 증표"],
      ["scope", "토큰이 허용하는 권한 범위"],
    ],
  },
];
