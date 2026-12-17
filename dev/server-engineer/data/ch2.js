/* 챕터 2. 언어와 버전 관리 */
window.BOOK.chapters.find((c) => c.id === "ch2").concepts = [
  /* ---------- 2-1 백엔드 언어 고르기 ---------- */
  {
    id: "language", file: "ch2/01-language.html",
    title: "백엔드 언어 고르기",
    summary: "언어는 도구다. 실행 방식·타입·동시성 모델·생태계·팀을 보고 고른다. 하나를 깊게, 하나를 넓게",
    analogy: {
      icon: "🔧", title: "공구 고르기",
      text: [
        "나사를 조일 땐 드라이버, 못을 박을 땐 망치를 쓰듯 언어마다 잘하는 일이 달라요. <b>Python</b>은 만능 공구 세트, <b>Go</b>는 튼튼하고 단순한 전동 드릴, <b>Rust</b>는 정밀하지만 다루기 어려운 CNC 기계예요.",
        "하지만 목수에게 가장 중요한 건 공구보다 <b>손에 익은 정도</b>예요. 하나를 깊게 익히면 다른 공구도 금방 배워요.",
      ],
    },
    scene: {
      nodes: [
        { id: "src", kind: "box", label: "소스 코드", x: 40, y: 160, w: 140, h: 44, color: "gray" },
        { id: "int", kind: "box", label: "인터프리터 / VM 실행 (Python·Node·PHP·Ruby)", x: 260, y: 40, w: 380, h: 44, color: "blue" },
        { id: "jit", kind: "box", label: "바이트코드 + JIT (Java·C#)", x: 260, y: 160, w: 380, h: 44, color: "orange" },
        { id: "aot", kind: "box", label: "기계어로 미리 컴파일 (Go·Rust)", x: 260, y: 280, w: 380, h: 44, color: "green" },
        { id: "run", icon: "⚙️", label: "실행", x: 720, y: 180, size: 48 },
      ],
      links: [
        { from: "src", to: "int", dashed: true }, { from: "src", to: "jit", dashed: true }, { from: "src", to: "aot", dashed: true },
        { from: "int", to: "run" }, { from: "jit", to: "run" }, { from: "aot", to: "run" },
      ],
    },
    steps: [
      { title: "실행 방식 ① 인터프리터", text: "<b>Python·JavaScript(Node.js)·PHP·Ruby</b>는 실행할 때 해석기(또는 VM)가 코드를 읽어 실행해요. 빌드 없이 바로 돌려 볼 수 있어 <b>개발 속도가 빠르고</b>, 대신 순수 계산 속도는 상대적으로 느려요.",
        do: [{ hl: "int" }, { move: { path: "src int run", label: "python app.py", color: "blue" } }] },
      { title: "실행 방식 ② 바이트코드 + JIT", text: "<b>Java·C#</b>은 중간 코드(바이트코드)로 컴파일하고, 실행 중에 자주 쓰는 부분을 <b>JIT</b>가 기계어로 바꿔요. 시작은 조금 느리지만 오래 돌수록 빨라지고, 대규모 기업 시스템에서 많이 써요.",
        do: [{ hl: "jit" }, { move: { path: "src jit run", label: ".jar / .dll", color: "orange" } }] },
      { title: "실행 방식 ③ 네이티브 컴파일", text: "<b>Go·Rust</b>는 미리 기계어로 컴파일해 <b>실행 파일 하나</b>를 만들어요. 시작이 빠르고 메모리를 적게 써서 컨테이너·CLI·고성능 서버에 잘 맞아요.",
        do: [{ hl: "aot" }, { move: { path: "src aot run", label: "단일 바이너리", color: "green" } }] },
      { title: "타입: 동적 vs 정적", text: "<b>동적 타입</b>(Python, JS, PHP, Ruby)은 실행 중에 타입이 정해져 유연하지만 오류가 늦게 드러나요. <b>정적 타입</b>(Go, Java, C#, Rust, TypeScript)은 컴파일 때 오류를 잡아 대규모 협업에 강해요. Python도 <b>타입 힌트 + mypy</b>로 보완해요.",
        do: [{ note: { id: "n1", x: 450, y: 105, text: "동적 = 빠른 개발 / 정적 = 이른 오류 발견", color: "purple" } }] },
      { title: "고르는 기준", text: "① 팀이 아는 언어 ② <b>프레임워크·라이브러리 생태계</b> ③ 성능·동시성 요구 ④ 채용 시장 ⑤ 배포 환경. 실무에서는 <b>주력 하나를 깊게</b> + 다른 계열 하나(예: Python + Go)를 넓게 아는 조합이 좋아요.",
        do: [{ clearNotes: true }, { note: { id: "n2", x: 450, y: 225, text: "팀 · 생태계 · 성능 · 채용 · 배포", color: "blue" } }] },
    ],
    explain: [
      "<b>백엔드 언어 선택(Learn a Language)</b>: 웹 백엔드는 거의 모든 범용 언어로 만들 수 있어요. 비교 축은 ① <b>실행 방식</b>(인터프리터·JIT·네이티브) ② <b>타입 시스템</b>(동적·정적, 강타입·약타입) ③ <b>동시성 모델</b>(스레드, async/await 이벤트 루프, 고루틴, 액터) ④ <b>메모리 관리</b>(GC 또는 소유권) ⑤ <b>생태계</b>(웹 프레임워크, ORM, 클라우드 SDK) ⑥ <b>커뮤니티·채용</b>.",
      "언어보다 오래 가는 지식: HTTP, DB·SQL, 동시성의 기본(경쟁 상태, 락), 캐시, 보안, 테스트, 설계 원칙. 이 개념서의 나머지 챕터는 언어와 무관하게 적용돼요. 그래서 '언어를 바꾸면 처음부터'가 아니라 <b>문법과 표준 도구만 새로 익히면</b> 되는 경우가 대부분이에요.",
      "현실적인 조합: 스타트업·데이터·AI 연동은 <b>Python</b>, 프론트와 언어 통일은 <b>Node.js/TypeScript</b>, 고성능·클라우드 네이티브 도구는 <b>Go</b>, 대기업·금융·SI는 <b>Java(Spring)</b>와 <b>C#(.NET)</b>, 레거시 웹·CMS는 <b>PHP</b>, 극한 성능·안전성은 <b>Rust</b>. 일본 SES 시장에서는 Java·PHP 안건 비중이 여전히 커요.",
    ],
    points: [
      "실행: <b>인터프리터</b>(Python·JS·PHP·Ruby) / <b>JIT</b>(Java·C#) / <b>네이티브</b>(Go·Rust)",
      "타입: <b>동적</b> = 빠른 개발, <b>정적</b> = 이른 오류 발견",
      "고르는 기준: <b>팀 · 생태계 · 성능 · 채용 · 배포</b>",
      "<b>주력 하나를 깊게</b> + 다른 계열 하나를 넓게",
    ],
    practice: [
      { tag: "커리어", text: "Python(Django) 주력이라면 두 번째 언어로 Go(인프라 도구·고성능 API)나 Java(일본 SI 안건)가 좋아요. 같은 CRUD API를 두 언어로 만들어 보면 언어보다 '설계'가 더 중요하다는 걸 체감해요." },
      { tag: "Python", text: "Django 프로젝트에도 타입 힌트 + mypy(django-stubs) 또는 pyright를 CI에 넣으면 정적 타입 언어의 장점을 일부 가져올 수 있어요." },
    ],
    tables: [{
      title: "백엔드 언어 한눈에 보기",
      head: ["언어", "실행", "타입", "대표 프레임워크", "강점"],
      rows: [
        ["Python", "인터프리터", "동적 (+힌트)", "Django, FastAPI, Flask", "생산성, 데이터·AI 생태계"],
        ["JavaScript / TS", "V8 JIT", "동적 / 정적(TS)", "Express, NestJS, Next.js", "프론트와 언어 통일, 비동기 I/O"],
        ["PHP", "인터프리터 (+JIT)", "동적 (+타입 선언)", "Laravel, Symfony", "웹 특화, 호스팅 쉬움, CMS"],
        ["Ruby", "인터프리터 (+JIT)", "동적", "Ruby on Rails", "빠른 MVP, 관례 중심"],
        ["Go", "네이티브", "정적", "net/http, Gin, Echo", "단순함, 고루틴 동시성, 단일 바이너리"],
        ["Java", "JVM JIT", "정적", "Spring Boot", "대규모 기업 시스템, 성숙한 생태계"],
        ["C#", ".NET JIT", "정적", "ASP.NET Core", "MS 생태계, 생산성과 성능"],
        ["Rust", "네이티브", "정적", "Axum, Actix", "메모리 안전 + 최고 수준 성능"],
      ],
    }],
    terms: [
      ["인터프리터", "코드를 실행 시점에 읽어 실행하는 방식"],
      ["JIT", "Just-In-Time. 실행 중 자주 쓰는 코드를 기계어로 바꾸는 컴파일"],
      ["정적 / 동적 타입", "타입을 컴파일 때 / 실행 때 확인"],
      ["GC", "가비지 컬렉션. 안 쓰는 메모리를 자동 회수"],
      ["동시성 모델", "여러 일을 동시에 처리하는 방식 (스레드, async, 고루틴 등)"],
    ],
  },

  /* ---------- 2-2 동적 언어 ---------- */
  {
    id: "lang-dynamic", file: "ch2/02-lang-dynamic.html",
    title: "Python · JavaScript(Node.js) · PHP · Ruby",
    summary: "빠르게 만들고 바로 고치는 동적 언어 4형제. 핵심 차이는 동시성 모델과 프레임워크 문화",
    analogy: {
      icon: "🍳", title: "즉석 요리 주방들",
      text: [
        "네 주방 모두 <b>주문 즉시 요리</b>해요(빌드 없음). 차이는 <b>주방 운영 방식</b>이에요.",
        "<b>Node.js</b>는 요리사 한 명이 여러 냄비를 동시에 올려 두고 끓는 동안 다른 일을 해요(이벤트 루프). <b>Python·PHP·Ruby</b>의 전통적인 방식은 손님마다 요리사(프로세스·스레드)를 한 명씩 붙여요.",
      ],
    },
    scene: {
      nodes: [
        { id: "r1", icon: "🙂", label: "요청 1", x: 60, y: 60, size: 40 },
        { id: "r2", icon: "🙂", label: "요청 2", x: 60, y: 175, size: 40 },
        { id: "r3", icon: "🙂", label: "요청 3", x: 60, y: 290, size: 40 },
        { id: "w1", icon: "🐍", label: "워커 1", x: 300, y: 60, size: 42, sub: "Gunicorn" },
        { id: "w2", icon: "🐍", label: "워커 2", x: 300, y: 175, size: 42 },
        { id: "w3", icon: "🐍", label: "워커 3", x: 300, y: 290, size: 42 },
        { id: "el", icon: "🔁", label: "Node.js 이벤트 루프 (1 스레드)", x: 300, y: 175, size: 58, hidden: true },
        { id: "db", icon: "🗄️", label: "DB · 외부 API (I/O 대기)", x: 640, y: 175, size: 52 },
      ],
      links: [
        { id: "a1", from: "r1", to: "w1" }, { id: "a2", from: "r2", to: "w2" }, { id: "a3", from: "r3", to: "w3" },
        { id: "b1", from: "w1", to: "db" }, { id: "b2", from: "w2", to: "db" }, { id: "b3", from: "w3", to: "db" },
        { id: "e1", from: "r1", to: "el", hidden: true }, { id: "e2", from: "r2", to: "el", hidden: true }, { id: "e3", from: "r3", to: "el", hidden: true }, { id: "e4", from: "el", to: "db", hidden: true },
      ],
    },
    steps: [
      { title: "Python (Django·FastAPI)", text: "<b>Python</b>은 읽기 쉬운 문법과 방대한 라이브러리(데이터·AI·자동화)가 강점이에요. Django는 <b>워커 프로세스 여러 개</b>(Gunicorn)가 요청을 하나씩 맡는 전통 방식(WSGI)이 기본이에요.",
        do: [{ move: [{ path: "r1 w1 db", label: "요청", color: "blue" }, { path: "r2 w2 db", label: "요청", color: "blue" }, { path: "r3 w3 db", label: "요청", color: "blue" }] }] },
      { title: "GIL과 async", text: "CPython은 <b>GIL</b> 때문에 한 프로세스에서 Python 코드가 동시에 한 스레드만 실행돼요. 그래서 CPU 작업은 프로세스를 늘리고, I/O 대기가 많은 일은 <b>async</b>(FastAPI, Django ASGI)로 처리해요. (Python 3.13부터 GIL 없는 실험 빌드도 나왔어요.)",
        do: [{ note: { id: "n1", x: 580, y: 240, text: "CPU 작업 = 프로세스 / I/O = async", color: "blue" } }] },
      { title: "JavaScript (Node.js)", text: "<b>Node.js</b>는 <b>단일 스레드 이벤트 루프</b>로, DB·API 응답을 기다리는 동안 다른 요청을 처리해요. I/O가 많은 API·실시간 서버에 강하지만, 무거운 계산이 루프를 막으면 전체가 멈춰요.",
        do: [{ clearNotes: true }, { hide: "w1 w2 w3 a1 a2 a3 b1 b2 b3" }, { show: "el e1 e2 e3 e4" }, { hl: "el" },
          { move: [{ path: "r1 el db", label: "await", color: "green" }, { path: "r2 el db", label: "await", color: "green", delay: 300 }, { path: "r3 el db", label: "await", color: "green", delay: 600 }] }] },
      { title: "PHP (Laravel)", text: "<b>PHP</b>는 웹을 위해 태어난 언어예요. 요청마다 깨끗한 상태로 시작하는 단순한 모델(PHP-FPM)이라 운영이 쉽고, <b>Laravel</b>은 Django와 비슷한 풀스택 프레임워크예요. WordPress 등 CMS 생태계가 거대해요.",
        do: [{ note: { id: "n2", x: 470, y: 290, text: "요청마다 새 상태 · 호스팅 쉬움", color: "purple" } }] },
      { title: "Ruby (Rails)", text: "<b>Ruby on Rails</b>는 '설정보다 관례'로 MVP를 아주 빠르게 만들어요. Django의 많은 설계(ORM, 마이그레이션, 관례적 폴더 구조)가 Rails와 같은 시대의 아이디어예요.",
        do: [{ clearNotes: true }, { note: { id: "n3", x: 470, y: 290, text: "설정보다 관례 (Convention over Configuration)", color: "red" } }] },
    ],
    explain: [
      "<b>Python</b>: 범용·고생산성 언어. 웹(Django: 풀스택·관리자·ORM, FastAPI: 타입 힌트 기반 비동기 API, Flask: 마이크로), 데이터(pandas), AI(PyTorch, LLM SDK)까지 한 언어로 연결돼요. 실행 모델: WSGI(Gunicorn + 동기 워커) 또는 ASGI(Uvicorn + async). 패키지는 pip/uv, 가상환경, pyproject.toml.",
      "<b>JavaScript(Node.js)</b>: 브라우저 밖에서 JS를 실행하는 런타임(V8). 비동기 I/O 이벤트 루프, npm 생태계, <b>TypeScript</b>로 정적 타입 보완. 프레임워크: Express(최소), NestJS(구조화, Spring 스타일), Next.js(풀스택 React). 대안 런타임으로 Deno·Bun이 있어요. CPU 작업은 Worker Threads나 별도 서비스로 분리해요.",
      "<b>PHP</b>: 웹 특화 서버 언어. PHP 8 이후 JIT·타입 선언·성능 향상. Laravel(Eloquent ORM, 큐, 스케줄러), Symfony, WordPress. 공유 호스팅에서도 바로 실행돼 진입 장벽이 낮아요. <b>Ruby</b>: 개발자 행복을 중시하는 언어, Rails(Active Record, 마이그레이션, 제너레이터)로 유명. GitHub·Shopify·Cookpad 같은 서비스가 Rails로 성장했어요.",
    ],
    points: [
      "<b>Python</b> = 생산성 + 데이터·AI, Django(WSGI 워커) / FastAPI(async)",
      "<b>Node.js</b> = 단일 스레드 <b>이벤트 루프</b>, I/O에 강함, CPU 작업은 분리",
      "<b>PHP</b> = 웹 특화, 요청마다 새 상태, Laravel·WordPress",
      "<b>Ruby</b> = Rails, 설정보다 관례, 빠른 MVP",
    ],
    practice: [
      { tag: "Django", text: "Gunicorn 워커 수의 출발점은 (CPU 코어 × 2) + 1이에요. 외부 API를 오래 기다리는 뷰가 많다면 gthread 워커나 ASGI(Uvicorn) + async 뷰를 검토하고, 무거운 작업은 Celery로 빼세요." },
      { tag: "React", text: "프론트를 React로 쓰고 있으니 Node.js·TypeScript는 이미 절반은 아는 셈이에요. Next.js의 Route Handler나 Server Action으로 간단한 BFF(프론트 전용 백엔드)를 만들어 보면 Node 백엔드 감각을 빠르게 익힐 수 있어요." },
    ],
    tables: [{
      title: "동적 언어 백엔드 비교",
      head: ["", "Python", "Node.js", "PHP", "Ruby"],
      rows: [
        ["대표 프레임워크", "Django, FastAPI", "Express, NestJS", "Laravel, Symfony", "Rails"],
        ["동시성", "프로세스·스레드 / async", "이벤트 루프 (async)", "요청당 프로세스 (FPM)", "프로세스·스레드 (Puma)"],
        ["패키지 관리", "pip / uv / Poetry", "npm / pnpm", "Composer", "Bundler (gem)"],
        ["강점", "데이터·AI, 범용", "실시간·I/O, JS 통일", "웹 특화, 호스팅", "MVP 속도"],
        ["주의", "GIL, 배포 시 의존성", "CPU 작업이 루프를 막음", "레거시 코드 품질 편차", "인력 시장 축소"],
      ],
    }],
    terms: [
      ["WSGI / ASGI", "Python 웹 서버와 앱 사이의 동기 / 비동기 인터페이스 규격"],
      ["GIL", "CPython에서 한 번에 한 스레드만 Python 코드를 실행하게 하는 락"],
      ["이벤트 루프", "I/O 완료 이벤트를 받아 콜백을 실행하는 단일 스레드 반복 구조"],
      ["PHP-FPM", "PHP를 웹 서버와 연결해 프로세스 풀로 실행하는 관리자"],
      ["설정보다 관례", "정해진 관례를 따르면 설정을 거의 안 해도 되는 설계 철학"],
    ],
  },

  /* ---------- 2-3 정적·컴파일 언어 ---------- */
  {
    id: "lang-static", file: "ch2/03-lang-static.html",
    title: "Go · Java · C# · Rust",
    summary: "컴파일러가 먼저 검사하는 정적 타입 언어. 대규모·고성능·장기 운영 시스템의 선택지",
    analogy: {
      icon: "🏗️", title: "설계 심사를 거치는 건축",
      text: [
        "동적 언어가 <b>현장에서 바로 짓고 고치는 목조 주택</b>이라면, 정적 언어는 <b>설계도를 먼저 구조 심사(컴파일러)에 통과시키고 짓는 빌딩</b>이에요.",
        "심사가 번거롭지만 수백 명이 함께 짓고 수십 년 관리하는 건물엔 이 방식이 안전해요.",
      ],
    },
    scene: {
      nodes: [
        { id: "code", kind: "box", label: "코드: total := price * qty", x: 30, y: 160, w: 220, h: 44, color: "gray" },
        { id: "cc", icon: "🧑‍⚖️", label: "컴파일러 (타입 검사)", x: 360, y: 180, size: 56 },
        { id: "err", kind: "box", label: "❌ string * int 불가 (빌드 실패)", x: 470, y: 40, w: 280, h: 40, color: "red", hidden: true },
        { id: "bin", kind: "box", label: "✅ 실행 파일 / 바이트코드", x: 470, y: 290, w: 280, h: 40, color: "green", hidden: true },
        { id: "go", kind: "box", label: "Go", x: 560, y: 150, w: 80, h: 34, color: "blue", hidden: true },
        { id: "jv", kind: "box", label: "Java", x: 660, y: 150, w: 80, h: 34, color: "orange", hidden: true },
        { id: "cs", kind: "box", label: "C#", x: 560, y: 200, w: 80, h: 34, color: "purple", hidden: true },
        { id: "rs", kind: "box", label: "Rust", x: 660, y: 200, w: 80, h: 34, color: "red", hidden: true },
      ],
      links: [{ from: "code", to: "cc" }, { id: "l1", from: "cc", to: "err", dashed: true, hidden: true }, { id: "l2", from: "cc", to: "bin", hidden: true }],
    },
    steps: [
      { title: "컴파일 단계에서 걸러낸다", text: "정적 타입 언어는 <b>실행 전에</b> 컴파일러가 타입을 검사해요. 문자열에 숫자를 곱하는 실수는 운영 서버가 아니라 <b>빌드 단계</b>에서 막혀요. IDE 자동 완성·리팩터링도 정확해져요.",
        do: [{ show: "err l1" }, { move: { path: "code cc err", label: "타입 오류", color: "red" } }] },
      { title: "Go: 단순함과 동시성", text: "<b>Go</b>는 문법이 작고 단순해서 누가 써도 비슷한 코드가 나와요. <b>고루틴</b>(아주 가벼운 실행 단위)과 채널로 동시성을 쉽게 다루고, 실행 파일 하나로 배포돼요. Docker·Kubernetes·Terraform이 Go로 만들어졌어요.",
        do: [{ hide: "err l1" }, { show: "bin l2 go" }, { hl: "go" }, { move: { path: "code cc bin", label: "go build", color: "blue" } }] },
      { title: "Java: 기업 시스템의 표준", text: "<b>Java</b>는 JVM 위에서 실행되고, <b>Spring Boot</b>가 사실상 표준 프레임워크예요. 은행·통신·대기업 SI에서 오래 쓰여 라이브러리·도구·인력이 가장 풍부해요. Kotlin도 같은 JVM에서 돌아가요.",
        do: [{ show: "jv" }, { hl: "jv" }] },
      { title: "C#: .NET 생태계", text: "<b>C#</b>은 Microsoft의 언어로, <b>ASP.NET Core</b>는 리눅스에서도 돌아가는 고성능 웹 프레임워크예요. Azure·Windows 기업 환경, Unity 게임 서버와 잘 맞아요.",
        do: [{ show: "cs" }, { hl: "cs" }] },
      { title: "Rust: 안전한 고성능", text: "<b>Rust</b>는 GC 없이 <b>소유권(ownership)</b> 규칙으로 메모리 오류를 컴파일 단계에서 막아요. C/C++ 수준 성능에 안전성까지 얻지만 학습 곡선이 가파라요. 프록시·DB·런타임 같은 기반 소프트웨어에 많이 쓰여요.",
        do: [{ show: "rs" }, { hl: "rs" }] },
    ],
    explain: [
      "<b>Go</b>(Google): 정적 타입, 네이티브 컴파일, GC, <b>고루틴·채널</b> 기반 동시성. 표준 라이브러리만으로 HTTP 서버를 만들 수 있고, 프레임워크(Gin, Echo, Chi)는 얇아요. 빌드가 빠르고 크로스 컴파일·단일 바이너리 배포가 쉬워 마이크로서비스·CLI·인프라 도구에 강해요. 단점은 표현력이 제한적이고(제네릭은 1.18부터) 에러 처리가 장황하다는 점이에요.",
      "<b>Java</b>: JVM 바이트코드 + JIT, 성숙한 GC, 방대한 생태계(Spring Boot, Hibernate/JPA, Maven/Gradle). Java 21의 <b>가상 스레드</b>로 대량 동시 요청 처리도 쉬워졌어요. <b>C#</b>: .NET 런타임, ASP.NET Core, Entity Framework Core, LINQ, async/await(원조), 크로스 플랫폼. 두 언어 모두 대규모 팀·장기 유지보수에 맞춘 도구가 강해요.",
      "<b>Rust</b>: 소유권·빌림·수명(lifetime)으로 메모리 안전과 데이터 경쟁 방지를 컴파일러가 보장해요. 웹 프레임워크 Axum·Actix, 비동기 런타임 Tokio. Cloudflare·AWS(Firecracker)·Discord 등이 성능이 중요한 부분에 써요. 일반 CRUD 웹앱에는 과할 수 있고, 핫스팟 서비스나 라이브러리(Python 확장 모듈, 예: pydantic-core·Ruff)에 쓰는 경우가 많아요.",
    ],
    points: [
      "정적 타입 = <b>빌드 단계에서 오류 발견</b>, 대규모 협업에 강함",
      "<b>Go</b> = 단순 + 고루틴 + 단일 바이너리 (클라우드 도구)",
      "<b>Java</b> = Spring Boot, 기업 시스템 표준 / <b>C#</b> = ASP.NET Core, MS 생태계",
      "<b>Rust</b> = 소유권으로 메모리 안전 + 최고 성능, 학습 곡선 가파름",
    ],
    practice: [
      { tag: "Python 연결", text: "요즘 Python 도구의 상당수가 Rust로 만들어져요(uv, Ruff, pydantic-core, Polars). Rust를 직접 쓰지 않아도 '느린 부분만 다른 언어로 바꾼다'는 전략을 기억해 두세요." },
      { tag: "일본 SES", text: "Java(Spring Boot) 안건이 가장 많고, 금융·공공은 Java·C#이 중심이에요. Django 경험자가 Spring Boot를 배우면 MVC·ORM(JPA)·DI 개념이 대응돼서 생각보다 빨리 익숙해져요." },
    ],
    tables: [{
      title: "정적 타입 백엔드 언어 비교",
      head: ["", "Go", "Java", "C#", "Rust"],
      rows: [
        ["실행", "네이티브 (GC)", "JVM + JIT (GC)", ".NET + JIT (GC)", "네이티브 (GC 없음)"],
        ["동시성", "고루틴·채널", "스레드, 가상 스레드", "async/await, Task", "async + Tokio, 스레드"],
        ["대표 프레임워크", "net/http, Gin", "Spring Boot", "ASP.NET Core", "Axum, Actix"],
        ["ORM", "GORM, sqlc", "JPA/Hibernate", "Entity Framework Core", "Diesel, SeaORM, sqlx"],
        ["강점", "단순, 배포 쉬움", "생태계·인력", "생산성·MS 연계", "성능·안전성"],
        ["학습 난이도", "낮음", "중간", "중간", "높음"],
      ],
    }],
    terms: [
      ["컴파일러", "소스 코드를 실행 가능한 형태로 바꾸고 오류를 검사하는 프로그램"],
      ["고루틴", "Go의 아주 가벼운 동시 실행 단위"],
      ["JVM", "Java 바이트코드를 실행하는 가상 머신"],
      ["가상 스레드", "Java 21의 가벼운 스레드 (대량 동시 처리)"],
      ["소유권 (Ownership)", "Rust에서 메모리를 누가 책임지는지 정하는 규칙"],
    ],
  },

  /* ---------- 2-4 버전 관리와 Git ---------- */
  {
    id: "git", file: "ch2/04-git.html",
    title: "버전 관리 시스템과 Git",
    summary: "누가, 언제, 무엇을, 왜 바꿨는지 기록하고 되돌린다. 커밋·브랜치·머지·원격 저장소의 원리",
    analogy: {
      icon: "🎮", title: "게임 세이브 포인트",
      text: [
        "<b>커밋</b>은 세이브 포인트예요. 보스전 전에 저장해 두면, 망쳐도 그 지점으로 돌아갈 수 있어요.",
        "<b>브랜치</b>는 세이브 파일을 복사해 다른 루트를 시도하는 것, <b>머지</b>는 두 루트에서 얻은 아이템을 하나의 세이브로 합치는 거예요.",
      ],
    },
    scene: {
      nodes: [
        { id: "wd", kind: "box", label: "작업 폴더 (수정)", x: 30, y: 30, w: 170, h: 40, color: "gray" },
        { id: "st", kind: "box", label: "스테이징 (git add)", x: 230, y: 30, w: 170, h: 40, color: "orange" },
        { id: "lr", kind: "box", label: "로컬 저장소 (git commit)", x: 430, y: 30, w: 190, h: 40, color: "green" },
        { id: "rr", kind: "box", label: "원격 (GitHub)", x: 650, y: 30, w: 130, h: 40, color: "purple" },
        { id: "c1", icon: "⚪", label: "A", x: 100, y: 230, size: 34 },
        { id: "c2", icon: "⚪", label: "B", x: 220, y: 230, size: 34 },
        { id: "c3", icon: "⚪", label: "C", x: 340, y: 230, size: 34 },
        { id: "f1", icon: "🟢", label: "D (feature)", x: 400, y: 140, size: 34, hidden: true },
        { id: "f2", icon: "🟢", label: "E (feature)", x: 520, y: 140, size: 34, hidden: true },
        { id: "m", icon: "🔵", label: "M (merge)", x: 640, y: 230, size: 38, hidden: true },
        { id: "main", kind: "box", label: "main", x: 60, y: 300, w: 80, h: 30, color: "blue" },
      ],
      links: [
        { id: "s1", from: "wd", to: "st" }, { id: "s2", from: "st", to: "lr" }, { id: "s3", from: "lr", to: "rr" },
        { from: "c1", to: "c2" }, { from: "c2", to: "c3" },
        { id: "b1", from: "c2", to: "f1", hidden: true }, { id: "b2", from: "f1", to: "f2", hidden: true },
        { id: "m1", from: "c3", to: "m", hidden: true }, { id: "m2", from: "f2", to: "m", hidden: true },
      ],
    },
    steps: [
      { title: "세 구역: 작업 · 스테이징 · 저장소", text: "파일을 고치면 <b>작업 폴더</b>, <code>git add</code>로 다음 커밋에 넣을 것을 <b>스테이징</b>, <code>git commit</code>으로 <b>로컬 저장소</b>에 스냅숏을 기록해요. <code>git push</code>로 원격(GitHub)에 올려요.",
        do: [{ move: { path: "wd st lr rr", label: "add → commit → push", color: "green" } }] },
      { title: "커밋 = 스냅숏 + 부모", text: "커밋은 그 순간의 <b>전체 스냅숏</b>과 <b>이전 커밋(부모)</b>을 가리키는 기록이에요. 각 커밋은 해시(예: 3f2a9c1)로 식별돼요. 그래서 언제든 특정 시점으로 돌아가거나 차이를 볼 수 있어요.",
        do: [{ hl: "c1 c2 c3" }] },
      { title: "브랜치: 독립된 작업 줄기", text: "<code>git switch -c feature/login</code>으로 B에서 갈라져 D, E를 커밋해요. 브랜치는 <b>특정 커밋을 가리키는 가벼운 이름표</b>라서 만들고 지우는 비용이 거의 없어요.",
        do: [{ show: "f1 f2 b1 b2" }, { hl: "f1 f2" }] },
      { title: "머지와 충돌", text: "작업이 끝나면 main에 <b>머지</b>해요. 두 줄기가 <b>같은 파일의 같은 줄</b>을 다르게 고쳤다면 <b>충돌</b>이 나고, 사람이 골라서 해결해요. <b>rebase</b>는 내 커밋을 최신 main 위로 옮겨 이력을 일자로 만드는 방법이에요.",
        do: [{ show: "m m1 m2" }, { hl: "m" }, { note: { id: "n1", x: 560, y: 300, text: "같은 줄을 다르게 고치면 충돌", color: "orange" } }] },
      { title: "분산 버전 관리", text: "Git은 <b>분산형</b>이라 모든 개발자가 <b>전체 이력</b>을 가지고 있어요. 오프라인에서도 커밋·브랜치·로그가 되고, 원격 저장소는 '공유 지점'일 뿐이에요.",
        do: [{ clearNotes: true }, { hl: "lr rr" }] },
    ],
    explain: [
      "<b>버전 관리 시스템(Version Control Systems)</b>은 파일 변경 이력을 기록하고, 여러 사람의 작업을 합치고, 과거로 되돌릴 수 있게 하는 도구예요. <b>중앙 집중형</b>(SVN: 서버 하나에 이력)과 <b>분산형</b>(Git, Mercurial: 모든 사본이 전체 이력)으로 나뉘고, 현재는 Git이 사실상 표준이에요.",
      "<b>Git</b>의 핵심 개념: 커밋(스냅숏 + 메타데이터 + 부모 포인터, SHA 해시), 브랜치(커밋을 가리키는 포인터), HEAD(현재 위치), 스테이징 영역(index), 원격(origin), 태그(릴리스 표시). 자주 쓰는 명령: <code>status</code>, <code>add</code>, <code>commit</code>, <code>log --oneline --graph</code>, <code>diff</code>, <code>switch/checkout</code>, <code>merge</code>, <code>rebase</code>, <code>fetch/pull/push</code>, <code>stash</code>, <code>revert</code>(공유된 커밋 되돌리기), <code>reset</code>(로컬 이력 조정), <code>reflog</code>(실수 복구의 생명줄).",
      "협업 규칙: ① 커밋은 <b>작고 의미 있게</b>, 메시지는 '무엇을·왜'(Conventional Commits: feat:, fix:, refactor:) ② <b>공유된 브랜치는 rebase·force push 금지</b>(revert로 되돌리기) ③ 비밀 정보(.env, 키)는 <b>.gitignore</b>로 처음부터 제외, 실수로 올렸다면 키를 즉시 폐기·교체 ④ 브랜치 전략(GitHub Flow: main + 짧은 feature 브랜치 + PR)이 대부분의 웹 서비스에 충분해요.",
    ],
    points: [
      "<b>작업 폴더 → 스테이징(add) → 로컬(commit) → 원격(push)</b>",
      "커밋 = <b>스냅숏 + 부모</b>, 브랜치 = <b>커밋을 가리키는 이름표</b>",
      "머지 충돌 = <b>같은 줄을 다르게</b> 고친 경우, rebase = 이력을 일자로",
      "공유 브랜치는 <b>force push 금지</b>, 되돌리기는 <b>revert</b>",
      "실수 복구는 <b>git reflog</b>",
    ],
    practice: [
      { tag: "Git", text: "\"방금 커밋을 날렸어요\" → git reflog로 사라진 커밋 해시를 찾고 git switch -c rescue 해시 로 살려요. 'reset --hard'로 지운 것도 대부분 reflog에 남아 있어요." },
      { tag: "Django", text: "Django 마이그레이션 파일도 반드시 커밋하세요. 두 브랜치에서 각각 마이그레이션을 만들면 머지 후 충돌이 나는데, python manage.py makemigrations --merge로 합칠 수 있어요(챕터 4)." },
    ],
    tables: [{
      title: "되돌리기 명령 비교",
      head: ["명령", "하는 일", "공유된 커밋에", "주의"],
      rows: [
        ["git restore 파일", "작업 폴더 변경 취소", "해당 없음", "커밋 안 한 수정은 복구 불가"],
        ["git revert 커밋", "되돌리는 새 커밋 생성", "✅ 안전", "이력이 남음"],
        ["git reset --soft", "커밋만 취소 (변경은 스테이징)", "❌", "로컬 정리용"],
        ["git reset --hard", "커밋·변경 모두 버림", "❌", "reflog로 복구 가능"],
        ["git commit --amend", "직전 커밋 수정", "❌ (push 전만)", "메시지·파일 추가"],
      ],
    }, {
      title: "merge vs rebase",
      head: ["", "merge", "rebase"],
      rows: [["이력 모양", "갈라졌다 합쳐진 그래프 (머지 커밋)", "일자 (커밋을 다시 씀)"], ["원래 커밋", "보존", "새 해시로 다시 만들어짐"], ["공유 브랜치", "안전", "위험 (force push 필요)"], ["주 용도", "PR 머지, 공유 브랜치", "내 로컬 브랜치를 최신 main에 맞출 때"]],
    }],
    terms: [
      ["커밋", "특정 시점의 스냅숏과 메시지를 기록한 것"],
      ["브랜치", "커밋을 가리키는 움직이는 이름표"],
      ["머지 / 리베이스", "두 줄기를 합치기 / 내 커밋을 다른 기준 위로 옮기기"],
      ["HEAD", "지금 체크아웃된 위치를 가리키는 포인터"],
      ["reflog", "HEAD가 움직인 기록. 실수 복구에 사용"],
    ],
  },

  /* ---------- 2-5 저장소 호스팅 ---------- */
  {
    id: "repo-hosting", file: "ch2/05-repo-hosting.html",
    title: "저장소 호스팅: GitHub · GitLab",
    summary: "원격 Git 저장소 + 협업 도구. Pull Request로 리뷰하고, CI로 검증하고, 보호 규칙으로 main을 지킨다",
    analogy: {
      icon: "🏛️", title: "공동 작업실과 결재 라인",
      text: [
        "저장소 호스팅은 모두가 모이는 <b>공동 작업실</b>이에요. 각자 집(로컬)에서 작업한 결과물을 여기에 올려요.",
        "중요한 서류(main)는 <b>결재(리뷰 승인)</b>와 <b>자동 검수(CI)</b>를 통과해야만 정식 문서함에 들어가요.",
      ],
    },
    scene: {
      nodes: [
        { id: "dev", icon: "👨‍💻", label: "나 (feature 브랜치)", x: 80, y: 175, size: 50 },
        { id: "pr", icon: "📝", label: "Pull Request", x: 290, y: 175, size: 52 },
        { id: "ci", icon: "🧪", label: "CI (Actions · GitLab CI)", x: 480, y: 70, size: 46, hidden: true },
        { id: "rv", icon: "👀", label: "리뷰어", x: 480, y: 280, size: 46, hidden: true },
        { id: "main", icon: "🛡️", label: "main (보호됨)", x: 690, y: 175, size: 54 },
      ],
      links: [
        { from: "dev", to: "pr" }, { id: "a", from: "pr", to: "ci", hidden: true }, { id: "b", from: "pr", to: "rv", hidden: true },
        { id: "c", from: "ci", to: "main", dashed: true, hidden: true }, { id: "d", from: "rv", to: "main", dashed: true, hidden: true },
        { id: "e", from: "pr", to: "main", hidden: true },
      ],
    },
    steps: [
      { title: "push하고 PR을 연다", text: "feature 브랜치를 push하고 <b>Pull Request</b>(GitLab은 Merge Request)를 열어요. \"이 변경을 main에 넣어도 될까요?\"라는 요청이에요. 설명·스크린샷·관련 이슈를 함께 적어요.",
        do: [{ move: { path: "dev pr", label: "git push + PR", color: "blue" } }] },
      { title: "CI가 자동 검증", text: "PR이 열리면 <b>CI</b>(GitHub Actions, GitLab CI)가 자동으로 테스트·린트·빌드를 돌려요. 실패하면 머지 버튼이 막혀요(챕터 10).",
        do: [{ show: "ci a" }, { move: [{ path: "pr ci", label: "pytest · ruff", color: "orange" }, { path: "ci pr", label: "✅ passed", color: "green", delay: 1200 }] }] },
      { title: "코드 리뷰", text: "동료가 줄 단위로 <b>코멘트</b>하고, 수정 요청 또는 <b>승인</b>해요. 리뷰는 버그를 찾는 것만이 아니라 <b>지식을 공유</b>하는 시간이에요.",
        do: [{ show: "rv b" }, { move: [{ path: "pr rv", label: "리뷰 요청", color: "purple" }, { path: "rv pr", label: "Approve ✓", color: "green", delay: 1200 }] }] },
      { title: "보호 규칙을 통과하면 머지", text: "<b>브랜치 보호 규칙</b>: main에 직접 push 금지, CI 통과 필수, 승인 1명 이상 필수. 모두 만족해야 머지돼요. 머지 방식은 merge commit·squash·rebase 중에서 팀이 정해요.",
        do: [{ show: "c d e" }, { hl: "main" }, { move: { path: "pr main", label: "Squash & merge", color: "green" } }] },
      { title: "그 밖의 기능", text: "<b>Issues</b>(작업 관리), <b>Projects/Boards</b>(칸반), <b>Releases</b>, <b>패키지·컨테이너 레지스트리</b>, <b>Dependabot·보안 스캔</b>, <b>Wiki</b>, 그리고 AI 리뷰(Copilot, 챕터 15)까지 개발 흐름 전체를 한곳에서 다뤄요.",
        do: [{ note: { id: "n1", x: 400, y: 20, text: "Issues · CI/CD · 레지스트리 · 보안 스캔", color: "purple" } }] },
    ],
    explain: [
      "<b>저장소 호스팅 서비스(Repo Hosting Services)</b>는 원격 Git 저장소를 제공하고, 그 위에 협업 기능(PR/MR, 코드 리뷰, 이슈, 위키), CI/CD, 패키지 레지스트리, 보안 스캔, 권한 관리를 얹은 플랫폼이에요. 대표: <b>GitHub</b>, <b>GitLab</b>, <b>Bitbucket</b>(Atlassian, Jira 연계), AWS CodeCommit, Gitea(자체 호스팅 경량).",
      "<b>GitHub</b>(Microsoft): 가장 큰 오픈소스 커뮤니티, Pull Request, <b>GitHub Actions</b>(워크플로 YAML, 마켓플레이스), Codespaces(클라우드 개발 환경), Dependabot, Advanced Security(코드 스캔·비밀 스캔), Copilot. 조직(Organization)·팀 권한, 브랜치 보호·Rulesets, CODEOWNERS(경로별 필수 리뷰어).",
      "<b>GitLab</b>: 계획부터 배포·모니터링까지 하나로 묶은 DevOps 플랫폼. Merge Request, <b>GitLab CI/CD</b>(.gitlab-ci.yml, Runner를 자체 서버에 둘 수 있음), 컨테이너 레지스트리, 보안 스캔. <b>자체 호스팅(Self-Managed)</b>이 가능해서 소스 코드를 외부에 둘 수 없는 금융·공공·사내 환경에서 많이 써요.",
    ],
    points: [
      "원격 저장소 + <b>PR/MR · 리뷰 · CI · 이슈 · 레지스트리</b>",
      "main은 <b>브랜치 보호</b>: 직접 push 금지 · CI 필수 · 승인 필수",
      "<b>GitHub</b> = 커뮤니티 · Actions · Copilot",
      "<b>GitLab</b> = 올인원 DevOps · <b>자체 호스팅</b> 가능",
    ],
    practice: [
      { tag: "GitHub", text: "Django 저장소의 .github/workflows/ci.yml에 'PostgreSQL 서비스 컨테이너 + pip install + python manage.py test(또는 pytest) + ruff'를 넣고, main 브랜치 보호에서 이 체크를 필수로 지정하세요. 깨진 코드가 main에 들어오는 일이 거의 사라져요." },
      { tag: "PM", text: "CODEOWNERS 파일로 'migrations/는 DB 담당 필수 리뷰', 'infra/는 인프라 담당 필수 리뷰'처럼 경로별 리뷰어를 강제하면, 리뷰 누락으로 인한 운영 사고를 줄일 수 있어요." },
    ],
    tables: [{
      title: "저장소 호스팅 비교",
      head: ["", "GitHub", "GitLab", "Bitbucket"],
      rows: [
        ["리뷰 단위", "Pull Request", "Merge Request", "Pull Request"],
        ["CI/CD", "GitHub Actions", "GitLab CI/CD (내장)", "Bitbucket Pipelines"],
        ["자체 호스팅", "GitHub Enterprise Server", "Self-Managed (CE 무료)", "Data Center"],
        ["강점", "커뮤니티·생태계·Copilot", "올인원 DevOps, 온프레미스", "Jira·Confluence 연계"],
      ],
    }],
    terms: [
      ["Pull Request / Merge Request", "브랜치 변경을 리뷰받고 병합을 요청하는 단위"],
      ["브랜치 보호 규칙", "main 등에 직접 push·승인 없는 머지를 막는 설정"],
      ["CODEOWNERS", "경로별 필수 리뷰어를 지정하는 파일"],
      ["Squash merge", "PR의 커밋들을 하나로 합쳐 머지하는 방식"],
      ["Self-Managed", "서비스를 자사 서버에 설치해 운영하는 형태"],
    ],
  },
];
