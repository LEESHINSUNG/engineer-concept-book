/* 챕터 1. 웹과 Django 시작 */
window.BOOK.chapters.find((c) => c.id === "ch1").concepts = [
  /* ---------- 1-1 Django란 ---------- */
  {
    id: "intro", file: "ch1/01-intro.html",
    title: "Django란",
    summary: "Django는 파이썬으로 만든 풀스택 웹 프레임워크로, '마감에 쫓기는 완벽주의자'를 위해 ORM·관리자·인증·보안을 기본 제공한다. 빠른 개발, 보안, 확장성을 목표로 하며 DRY와 '명시적인 것이 낫다' 원칙을 따른다. Instagram·Mozilla 등 큰 서비스에서도 쓰인다",
    analogy: {
      icon: "🏗️", title: "가구까지 갖춘 신축 빌딩",
      text: [
        "웹 서비스를 짓는 걸 건물 짓기에 비유하면, Django는 <b>전기·수도·엘리베이터·보안 게이트</b>가 다 갖춰진 신축 빌딩이에요.",
        "입주자(개발자)는 <b>자기 사업(비즈니스 로직)</b>에만 집중하면 돼요. 대신 빌딩의 규칙(Django 방식)을 따라야 해요.",
      ],
    },
    scene: {
      nodes: [
        { id: "dj", kind: "box", label: "🟩 Django", x: 300, y: 125, w: 200, h: 50, color: "green" },
        { id: "orm", kind: "box", label: "ORM · 마이그레이션", x: 20, y: 30, w: 240, h: 44, color: "blue" },
        { id: "adm", kind: "box", label: "Admin 관리자", x: 280, y: 30, w: 240, h: 44, color: "blue" },
        { id: "auth", kind: "box", label: "인증 · 권한", x: 540, y: 30, w: 230, h: 44, color: "blue" },
        { id: "sec", kind: "box", label: "보안 (CSRF · XSS · SQLi)", x: 20, y: 225, w: 240, h: 44, color: "red", hidden: true },
        { id: "tpl", kind: "box", label: "URL · 뷰 · 템플릿 · 폼", x: 280, y: 225, w: 240, h: 44, color: "orange", hidden: true },
        { id: "more", kind: "box", label: "캐시 · i18n · 테스트", x: 540, y: 225, w: 230, h: 44, color: "purple", hidden: true },
        { id: "goal", kind: "box", label: "빠른 개발 · 보안 · 확장성 · DRY", x: 20, y: 285, w: 750, h: 32, color: "green", hidden: true },
      ],
      links: [{ from: "dj", to: "orm" }, { from: "dj", to: "adm" }, { from: "dj", to: "auth" }, { id: "l1", from: "dj", to: "sec", hidden: true }, { id: "l2", from: "dj", to: "tpl", hidden: true }, { id: "l3", from: "dj", to: "more", hidden: true }],
    },
    steps: [
      { title: "풀스택 프레임워크", text: "Django는 웹 서비스에 필요한 기능을 <b>한 패키지에 모두</b> 담은 파이썬 웹 프레임워크예요.",
        do: [{ hl: "dj" }] },
      { title: "배터리 포함", text: "<b>ORM·마이그레이션, 관리자 화면, 인증·권한</b>이 기본으로 들어 있어 따로 고를 필요가 없어요.",
        do: [{ hl: "orm adm auth" }] },
      { title: "보안 기본값", text: "<b>CSRF·XSS·SQL 인젝션·클릭재킹</b> 방어가 기본으로 켜져 있어 실수로 구멍을 내기 어려워요.",
        do: [{ show: "sec l1" }, { hl: "sec" }] },
      { title: "웹의 모든 층", text: "URL 라우팅, 뷰, 템플릿, 폼, 캐시, 다국어, 테스트 도구까지 <b>요청부터 응답까지</b> 전부 다뤄요.",
        do: [{ show: "tpl more l2 l3" }, { hl: "tpl more" }] },
      { title: "철학", text: "<b>빠른 개발 · 보안 · 확장성</b>, 같은 걸 두 번 쓰지 않는 <b>DRY</b>, 마법보다 <b>명시적인</b> 코드.",
        do: [{ show: "goal" }, { hl: "goal" }] },
    ],
    explain: [
      "<b>Django란</b>: Django는 2003년 미국 지역 신문사 Lawrence Journal-World의 개발자들이 마감에 맞춰 뉴스 사이트를 빠르게 만들기 위해 시작했고, 2005년 오픈소스로 공개된 <b>파이썬 풀스택 웹 프레임워크</b>예요(이름은 재즈 기타리스트 장고 라인하르트에서 따왔어요). 공식 소개 문구가 '<b>마감에 쫓기는 완벽주의자를 위한 웹 프레임워크</b>'예요. 현재는 비영리 Django Software Foundation이 관리하고, 약 8개월마다 기능 릴리스, 3년간 보안 지원되는 <b>LTS</b>(예: 4.2, 5.2)를 제공해요(지원 일정은 djangoproject.com의 다운로드 페이지 확인). Instagram, Mozilla, Pinterest(초기), Disqus, 정부·언론·사내 업무 시스템 등 규모를 가리지 않고 쓰여요.",
      "<b>'배터리 포함'의 의미</b>: 마이크로 프레임워크(Flask)가 라우팅만 주고 나머지를 고르게 하는 것과 달리, Django는 <b>웹 서비스에 거의 항상 필요한 것</b>을 기본 제공해요 — (1) <b>ORM</b>과 <b>마이그레이션</b>(파이썬 클래스로 DB 테이블 정의·변경, 6~8장), (2) 모델만 등록하면 생기는 <b>관리자 화면</b>(9장), (3) <b>인증·세션·권한</b>(10장), (4) URL 라우팅(2장)·뷰(3장)·템플릿(4장)·폼(5장), (5) <b>보안</b> — CSRF 토큰, 템플릿 자동 이스케이프(XSS), ORM 파라미터 바인딩(SQL 인젝션), 클릭재킹 방지 헤더, 안전한 비밀번호 해싱, (6) 캐시·다국어·메일·로깅·테스트 도구. 이 구성 요소들이 서로 맞물리도록 설계돼 있어 '조합 고민'이 줄고, 팀원 누가 봐도 비슷한 구조가 돼요.",
      "<b>설계 철학과 쓰임</b>: Django의 설계 원칙 — <b>느슨한 결합</b>(각 층이 서로를 최소한만 알게), <b>DRY</b>(Don't Repeat Yourself — 모델 정의 하나로 DB·폼·관리자·검증이 파생), <b>명시적인 것이 암묵적인 것보다 낫다</b>(파이썬 철학), <b>빠른 개발</b>, 일관성. 강점: 업무 시스템·CMS·쇼핑몰·SaaS처럼 데이터 모델과 관리 화면, 사용자 권한이 중요한 서비스를 빠르고 안전하게 만들 수 있어요. 약점·주의: 규칙과 구조가 정해져 있어 '아주 작은 API 하나'엔 무겁게 느껴질 수 있고, ORM 사용법을 모르면 N+1 쿼리 같은 성능 문제를 만들기 쉬워요(8장). React와 분리된 API 서버로 쓸 땐 DRF·Django Ninja(15장)를 함께 써요. 이 책은 이 모든 층을 요청 흐름 순서대로 따라가요.",
    ],
    points: [
      "파이썬 <b>풀스택</b> 웹 프레임워크 — '마감에 쫓기는 완벽주의자를 위한'",
      "<b>ORM · 마이그레이션 · Admin · 인증 · 폼 · 템플릿</b> 기본 제공",
      "<b>보안 기본값</b>: CSRF · XSS · SQL 인젝션 · 클릭재킹 · 비밀번호 해싱",
      "철학: <b>느슨한 결합 · DRY · 명시적 · 빠른 개발</b>",
      "DSF 관리, <b>LTS</b> 버전 위주 운영, API는 DRF · Ninja와 함께",
    ],
    practice: [
      { tag: "Django", text: "새 프로젝트를 시작할 땐 최신 LTS(또는 그 직후 버전)를 기준으로 잡고, LTS 지원 종료 일정을 팀 위키에 적어 두세요. 다음 LTS로 올리는 계획을 미리 세우면 보안 패치가 끊기는 일을 막을 수 있어요." },
      { tag: "React", text: "React SPA + Django 조합에선 Django가 인증·관리자·데이터 모델을 맡고 DRF로 JSON API를 제공하는 구조가 흔해요. 관리자 화면은 Django Admin을 그대로 쓰면 별도 백오피스를 만드는 비용을 크게 줄일 수 있어요." },
    ],
    tables: [{
      title: "Django가 기본 제공하는 것",
      head: ["영역", "기능", "장"],
      rows: [
        ["데이터", "ORM · 마이그레이션", "6~8장"],
        ["관리", "Admin 사이트", "9장"],
        ["사용자", "인증 · 세션 · 권한", "10장"],
        ["웹 계층", "URL · 뷰 · 템플릿 · 폼", "2~5장"],
        ["보안", "CSRF · XSS · SQLi · 해싱", "5 · 16장"],
      ],
    }],
    terms: [
      ["Django", "파이썬 풀스택 웹 프레임워크"],
      ["batteries included", "필요한 기능을 기본으로 갖춘 설계"],
      ["DRY", "같은 정보를 두 번 정의하지 않는 원칙"],
      ["LTS", "장기 지원 버전 (보안 패치 기간이 긴 릴리스)"],
      ["DSF", "Django를 관리하는 비영리 재단"],
    ],
  },

  /* ---------- 1-2 웹의 동작 ---------- */
  {
    id: "web", file: "ch1/02-web.html",
    title: "웹은 어떻게 동작하나",
    summary: "브라우저는 DNS로 서버 주소를 찾고, TCP·TLS 연결 위에서 HTTP 요청(메서드·URL·헤더·본문)을 보낸다. 서버는 요청을 처리해 상태 코드·헤더·본문을 담은 HTTP 응답을 돌려준다. HTTP는 무상태라 로그인 유지는 쿠키·세션이 맡는다",
    analogy: {
      icon: "✉️", title: "편지 주고받기",
      text: [
        "브라우저가 <b>주소록(DNS)</b>에서 가게 주소를 찾아 <b>주문서(HTTP 요청)</b>를 보내면, 가게(서버)가 <b>영수증과 물건(HTTP 응답)</b>을 돌려보내요.",
        "가게는 손님을 기억하지 못해서(무상태), 다시 올 때 <b>회원 카드(쿠키)</b>를 보여 줘야 누군지 알아요.",
      ],
    },
    scene: {
      nodes: [
        { id: "br", kind: "device", icon: "💻", label: "브라우저", x: 70, y: 140, size: 56 },
        { id: "dns", kind: "box", label: "DNS: example.com → IP", x: 200, y: 20, w: 260, h: 44, color: "purple" },
        { id: "srv", kind: "box", label: "웹 서버 (Nginx → Django)", x: 520, y: 115, w: 250, h: 50, color: "green" },
        { id: "req", kind: "box", label: "GET /orders/ HTTP/1.1 · Cookie", x: 200, y: 200, w: 300, h: 40, color: "blue", hidden: true },
        { id: "res", kind: "box", label: "200 OK · Content-Type · HTML", x: 200, y: 250, w: 300, h: 40, color: "orange", hidden: true },
        { id: "st", kind: "box", label: "무상태 → 쿠키 · 세션", x: 520, y: 220, w: 250, h: 44, color: "red", hidden: true },
      ],
      links: [{ from: "br", to: "dns", dashed: true }, { from: "br", to: "srv" }],
    },
    steps: [
      { title: "주소 찾기", text: "브라우저는 <b>DNS</b>에 도메인을 물어 서버의 <b>IP 주소</b>를 알아내요.",
        do: [{ move: { path: "br dns", label: "IP?", color: "purple" } }] },
      { title: "연결", text: "그 IP의 443 포트로 <b>TCP 연결</b>을 맺고 <b>TLS</b>로 암호화해요(HTTPS).",
        do: [{ hl: "br srv" }] },
      { title: "요청", text: "<b>HTTP 요청</b> — 메서드(GET·POST), URL, 헤더(쿠키 등), 본문 — 을 보내요.",
        do: [{ show: "req" }, { move: { path: "br srv", label: "요청", color: "blue" } }] },
      { title: "응답", text: "서버(뒤의 Django)가 처리해 <b>상태 코드</b>(200·302·404·500), 헤더, 본문(HTML·JSON)을 돌려줘요.",
        do: [{ show: "res" }, { move: { path: "srv br", label: "응답", color: "orange" } }] },
      { title: "무상태", text: "HTTP는 요청끼리 기억하지 않아요. 로그인 유지는 <b>쿠키에 담긴 세션 ID</b>로 해요(10장).",
        do: [{ show: "st" }, { hl: "st" }] },
    ],
    explain: [
      "<b>요청까지의 여정</b>: 사용자가 https://shop.example.com/orders/를 열면 (1) 브라우저가 <b>DNS</b>로 도메인의 IP 주소를 조회하고(캐시 → 리졸버 → 권한 있는 네임 서버), (2) 그 IP의 443 포트로 <b>TCP 연결</b>을 맺고(3방향 핸드셰이크), (3) <b>TLS 핸드셰이크</b>로 서버 인증서를 확인하고 암호화 키를 교환해 HTTPS 통신을 준비해요. 그다음 (4) <b>HTTP 요청</b>을 보내요 — 요청 줄(GET /orders/?page=2 HTTP/1.1), 헤더(Host, Cookie, Accept, User-Agent, Content-Type), 본문(POST 폼 데이터·JSON). 이 과정의 앞부분은 네트워크 엔지니어 책에서 자세히 다뤘고, Django는 그 끝에서 '요청을 받아 응답을 만드는' 역할을 해요.",
      "<b>HTTP 요청과 응답</b>: <b>메서드</b> — GET(조회, 본문 없음, 안전·멱등), POST(생성·처리), PUT·PATCH(수정), DELETE(삭제), HEAD, OPTIONS(CORS 사전 요청). Django는 request.method로 구분해요. <b>응답</b> — 상태 줄(HTTP/1.1 200 OK), 헤더(Content-Type, Set-Cookie, Location, Cache-Control), 본문. <b>상태 코드</b>: 2xx 성공(200, 201 Created, 204 No Content), 3xx 리다이렉트(301 영구, 302 임시 — 폼 처리 후 redirect, 304 Not Modified), 4xx 클라이언트 오류(400, 401 미인증, 403 권한 없음 — CSRF 실패도, 404, 405 메서드 불허), 5xx 서버 오류(500 — 처리 안 된 예외, 502·504 — 게이트웨이와 앱 서버 사이 문제). 브라우저는 HTML을 받은 뒤 그 안의 CSS·JS·이미지(정적 파일, 4장)를 추가로 요청해요.",
      "<b>무상태와 세션, 그리고 Django의 위치</b>: HTTP는 <b>무상태(stateless)</b> — 서버는 각 요청을 독립적으로 처리하고 이전 요청을 기억하지 않아요. 그래서 로그인 상태를 유지하려면 서버가 응답에 <b>Set-Cookie: sessionid=…</b>를 보내고, 브라우저가 이후 요청마다 그 쿠키를 보내서 서버가 세션 저장소에서 사용자를 찾아요(Django 세션·인증, 10장). 운영 환경의 실제 흐름은 브라우저 → (CDN) → 로드 밸런서 → <b>Nginx</b>(TLS 종료·정적 파일·리버스 프록시) → <b>gunicorn·uvicorn</b>(WSGI·ASGI 앱 서버) → <b>Django</b>예요. Django는 이 요청을 HttpRequest 객체로 받아 미들웨어 → URL 라우팅 → 뷰를 거쳐 HttpResponse를 만들어요(2-4 요청-응답 흐름). 개발자 도구의 Network 탭으로 요청·응답을 직접 보는 습관이 디버깅의 기본이에요.",
    ],
    points: [
      "<b>DNS</b>(IP 조회) → <b>TCP</b> → <b>TLS</b>(HTTPS) → HTTP 요청",
      "요청: <b>메서드 · URL · 헤더 · 본문</b> / 응답: <b>상태 코드 · 헤더 · 본문</b>",
      "상태 코드 <b>2xx · 3xx(리다이렉트) · 4xx(403 CSRF · 404) · 5xx</b>",
      "HTTP는 <b>무상태</b> → <b>쿠키 + 세션</b>으로 로그인 유지",
      "브라우저 → Nginx → <b>gunicorn · uvicorn</b> → Django, Network 탭으로 확인",
    ],
    practice: [
      { tag: "Django", text: "폼 POST를 처리한 뒤 HTML을 바로 렌더링하면 새로고침할 때 같은 POST가 다시 전송돼 주문이 중복될 수 있어요. 처리 후 redirect()로 302를 보내 GET 페이지로 이동시키는 PRG(Post/Redirect/Get) 패턴을 쓰세요." },
      { tag: "React", text: "React에서 API 호출이 실패하면 브라우저 개발자 도구 Network 탭에서 상태 코드부터 보세요. 403이면 CSRF·권한, 401이면 인증, 400이면 시리얼라이저 검증 오류, 500이면 Django 로그를 확인하는 식으로 원인 범위를 바로 좁힐 수 있어요." },
    ],
    tables: [{
      title: "자주 보는 상태 코드",
      head: ["코드", "의미", "Django에서"],
      rows: [
        ["200 · 201", "성공 · 생성", "HttpResponse · DRF 생성"],
        ["302", "임시 리다이렉트", "redirect() · 로그인 필요"],
        ["400", "잘못된 요청", "검증 실패 (DRF)"],
        ["403", "권한 없음", "CSRF 실패 · PermissionDenied"],
        ["404", "없음", "Http404 · get_object_or_404"],
        ["500", "서버 오류", "처리 안 된 예외"],
      ],
    }],
    terms: [
      ["HTTP", "웹에서 요청과 응답을 주고받는 프로토콜"],
      ["상태 코드", "응답 결과를 나타내는 세 자리 숫자"],
      ["무상태", "서버가 이전 요청을 기억하지 않는 성질"],
      ["쿠키", "서버가 브라우저에 저장시켜 매 요청에 함께 오는 작은 데이터"],
      ["리버스 프록시", "클라이언트 요청을 받아 뒤의 앱 서버로 전달하는 서버"],
    ],
  },

  /* ---------- 1-3 웹 프레임워크 ---------- */
  {
    id: "frameworks", file: "ch1/03-frameworks.html",
    title: "웹 프레임워크와 Django의 위치",
    summary: "웹 프레임워크는 라우팅·요청 처리·템플릿·DB·보안 같은 반복 작업을 구조화한다. 라이브러리는 내가 호출하지만 프레임워크는 내 코드를 호출한다(제어의 역전). Django는 풀스택, Flask는 마이크로, FastAPI는 API 중심이며, Django는 WSGI·ASGI 모두로 실행된다",
    analogy: {
      icon: "🎼", title: "오케스트라 악보",
      text: [
        "라이브러리는 내가 필요할 때 꺼내 쓰는 <b>악기</b>예요. 프레임워크는 <b>악보와 지휘자</b>예요 — 언제 무엇을 연주할지 정해져 있고, 나는 내 파트(뷰·모델)만 채워요.",
        "그래서 '<b>내가 부르는 게 아니라 불려 간다</b>'(제어의 역전)고 해요.",
      ],
    },
    scene: {
      nodes: [
        { id: "lib", kind: "box", label: "라이브러리: 내 코드 → 호출", x: 20, y: 30, w: 370, h: 44, color: "blue" },
        { id: "fw", kind: "box", label: "프레임워크: 프레임워크 → 내 코드 호출", x: 410, y: 30, w: 360, h: 44, color: "green" },
        { id: "jobs", kind: "box", label: "라우팅 · 요청/응답 · 템플릿 · DB · 인증 · 보안", x: 20, y: 100, w: 750, h: 44, color: "orange", hidden: true },
        { id: "dj", kind: "box", label: "Django: 풀스택", x: 20, y: 175, w: 240, h: 44, color: "green", hidden: true },
        { id: "fl", kind: "box", label: "Flask: 마이크로", x: 280, y: 175, w: 240, h: 44, color: "blue", hidden: true },
        { id: "fa", kind: "box", label: "FastAPI: API 중심", x: 540, y: 175, w: 230, h: 44, color: "purple", hidden: true },
        { id: "gw", kind: "box", label: "Django = WSGI(gunicorn) · ASGI(uvicorn) 모두", x: 20, y: 250, w: 750, h: 44, color: "red", hidden: true },
      ],
      links: [],
    },
    steps: [
      { title: "라이브러리 vs 프레임워크", text: "라이브러리는 <b>내가 호출</b>, 프레임워크는 <b>프레임워크가 내 코드를 호출</b>해요(제어의 역전).",
        do: [{ hl: "lib fw" }] },
      { title: "대신해 주는 일", text: "라우팅, 요청·응답 객체, 템플릿, DB, 인증, 보안 같은 <b>반복 작업</b>을 구조화해 줘요.",
        do: [{ show: "jobs" }, { hl: "jobs" }] },
      { title: "종류", text: "모든 걸 갖춘 <b>Django</b>, 핵심만 주는 <b>Flask</b>, API·비동기 중심 <b>FastAPI</b>.",
        do: [{ show: "dj fl fa" }, { hl: "dj fl fa" }] },
      { title: "Django의 자리", text: "관리자·인증·데이터 모델이 중요한 <b>웹 서비스 전체</b>를 빠르게 만들 때 강해요.",
        do: [{ hl: "dj" }] },
      { title: "실행 방식", text: "Django는 <b>WSGI</b>(gunicorn)와 <b>ASGI</b>(uvicorn) 모두로 실행할 수 있어요(12장 비동기).",
        do: [{ show: "gw" }, { hl: "gw" }] },
    ],
    explain: [
      "<b>프레임워크란</b>: 웹 애플리케이션은 어떤 서비스든 비슷한 일을 반복해요 — URL에 맞는 코드 실행(라우팅), HTTP 요청 파싱과 응답 생성, HTML 템플릿, DB 읽기·쓰기, 입력 검증, 로그인·권한, 보안 헤더, 오류 처리. <b>웹 프레임워크</b>는 이 공통 부분을 미리 구현하고 '<b>어디에 무엇을 쓰라</b>'는 구조를 정해 줘요. 핵심 차이는 <b>제어의 역전(Inversion of Control)</b> — requests 같은 라이브러리는 내 코드가 필요할 때 호출하지만, 프레임워크에선 Django가 요청을 받아 흐름을 주도하고 '이 URL이면 이 뷰'처럼 <b>내 코드를 불러요</b>('Don't call us, we'll call you'). 그래서 프레임워크의 규칙(파일 위치, 함수 시그니처, 설정)을 이해하는 게 곧 프레임워크를 이해하는 거예요.",
      "<b>파이썬 웹 프레임워크 지형</b>: <b>Django</b>(풀스택 — ORM·Admin·인증·폼·템플릿 내장), <b>Flask</b>(마이크로 — 라우팅·요청 처리와 템플릿만, 나머지는 확장), <b>FastAPI</b>(타입 힌트·Pydantic 기반 API, 비동기, 자동 문서), 그 밖에 Pyramid, Litestar, aiohttp, Sanic, Tornado 등(Python 책 12장). 선택 기준: 데이터 모델·관리 화면·사용자 권한이 핵심인 서비스면 Django가 생산적이고, 작은 API·ML 서빙이면 FastAPI, 자유로운 구조가 필요하면 Flask. Django 안에서도 API 계층은 <b>DRF</b>나 <b>Django Ninja</b>(FastAPI 스타일)로 선택할 수 있어요(15장).",
      "<b>서버 인터페이스 — WSGI와 ASGI</b>: 프레임워크는 직접 소켓을 열지 않고 표준 인터페이스로 앱 서버와 연결돼요. <b>WSGI</b>(동기) — gunicorn·uWSGI가 Django의 config/wsgi.py에 있는 application 객체를 호출해 요청 하나씩 처리하고, 동시성은 워커 프로세스·스레드 수로 확보해요. <b>ASGI</b>(비동기) — uvicorn·daphne·hypercorn이 config/asgi.py의 application을 실행하고, async 뷰·웹소켓(Channels)·장기 연결을 지원해요(12장). startproject가 두 파일을 모두 만들어 주므로 같은 Django 프로젝트를 둘 중 원하는 방식으로 배포할 수 있어요. 개발 중엔 manage.py runserver(1-7)가 이 역할을 간단히 대신해요.",
    ],
    points: [
      "프레임워크 = 웹의 <b>반복 작업 구조화</b> + 코드 위치 규칙",
      "<b>제어의 역전</b>: 프레임워크가 내 코드(뷰 등)를 호출",
      "<b>Django</b>(풀스택) · <b>Flask</b>(마이크로) · <b>FastAPI</b>(API · 비동기)",
      "Django 안의 API 계층은 <b>DRF · Django Ninja</b>",
      "<b>wsgi.py</b>(gunicorn) · <b>asgi.py</b>(uvicorn) 둘 다 생성됨",
    ],
    practice: [
      { tag: "Django", text: "같은 Django 프로젝트를 gunicorn config.wsgi:application(동기)으로 띄울지 uvicorn config.asgi:application(비동기)으로 띄울지는 뷰 코드가 async를 쓰는지, 웹소켓이 필요한지로 정해요. 대부분의 동기 서비스는 WSGI로 충분해요." },
      { tag: "AWS", text: "ECS·EC2에 Django를 올릴 땐 컨테이너 안에서 gunicorn이 8000 포트로 Django를 실행하고, 앞단 ALB(또는 Nginx)가 HTTPS를 처리해 컨테이너로 넘기는 구성이 일반적이에요. Django는 'HTTP 요청을 받아 응답을 만드는' 역할에만 집중해요." },
    ],
    tables: [{
      title: "라이브러리 vs 프레임워크",
      head: ["항목", "라이브러리", "프레임워크"],
      rows: [
        ["제어", "내 코드가 호출", "프레임워크가 내 코드를 호출"],
        ["구조", "자유", "정해진 규칙 · 위치"],
        ["예", "requests · pandas", "Django · Flask · FastAPI"],
        ["교체", "쉬움", "어려움 (코드 전체가 의존)"],
      ],
    }],
    terms: [
      ["웹 프레임워크", "웹 앱의 공통 작업과 구조를 제공하는 소프트웨어"],
      ["제어의 역전", "프레임워크가 흐름을 주도하고 사용자 코드를 호출하는 구조"],
      ["WSGI", "파이썬 웹 앱과 서버 간의 동기 인터페이스"],
      ["ASGI", "비동기·웹소켓을 지원하는 파이썬 웹 인터페이스"],
      ["마이크로 프레임워크", "핵심만 제공하고 나머지는 선택하게 하는 프레임워크"],
    ],
  },

  /* ---------- 1-4 MVC와 MTV ---------- */
  {
    id: "mvc-mtv", file: "ch1/04-mvc-mtv.html",
    title: "MVC 패턴과 Django의 MTV",
    summary: "MVC는 데이터(Model)·화면(View)·흐름 제어(Controller)를 나누는 패턴이다. Django는 이를 MTV로 부르며 Model은 데이터, Template은 화면, View는 요청을 처리하는 로직이고, Controller 역할은 프레임워크(URLconf)가 맡는다. 관심사 분리로 각 층을 독립적으로 바꿀 수 있다",
    analogy: {
      icon: "🍽️", title: "식당의 역할 분담",
      text: [
        "<b>창고(Model)</b>는 재료를 보관하고, <b>주방장(View)</b>은 주문을 받아 요리를 하고, <b>플레이팅(Template)</b>은 음식을 보기 좋게 담아요.",
        "<b>안내 데스크(URLconf)</b>가 손님을 알맞은 주방장에게 보내요. 각자 자기 일만 하니 한 부분을 바꿔도 다른 부분이 흔들리지 않아요.",
      ],
    },
    scene: {
      nodes: [
        { id: "url", kind: "box", label: "URLconf (컨트롤러 역할)", x: 20, y: 120, w: 220, h: 50, color: "purple" },
        { id: "view", kind: "box", label: "View: 요청 처리 · 로직", x: 290, y: 120, w: 220, h: 50, color: "green" },
        { id: "model", kind: "box", label: "Model: 데이터 · ORM", x: 560, y: 40, w: 210, h: 50, color: "blue" },
        { id: "tpl", kind: "box", label: "Template: 화면 (HTML)", x: 560, y: 200, w: 210, h: 50, color: "orange" },
        { id: "map", kind: "box", label: "MVC의 View ≈ Template · Controller ≈ View + URLconf", x: 20, y: 275, w: 750, h: 40, color: "red", hidden: true },
      ],
      links: [{ from: "url", to: "view" }, { from: "view", to: "model" }, { from: "view", to: "tpl" }],
    },
    steps: [
      { title: "MVC", text: "MVC는 <b>데이터(Model)·화면(View)·흐름 제어(Controller)</b>를 나눠 서로의 변경 영향을 줄이는 패턴이에요.",
        do: [{ hl: "model tpl view" }] },
      { title: "URLconf", text: "Django에선 요청을 받아 알맞은 뷰로 보내는 <b>컨트롤러 역할</b>을 프레임워크와 <b>URLconf</b>가 맡아요.",
        do: [{ move: { path: "url view", label: "/orders/", color: "purple" } }] },
      { title: "View", text: "Django의 <b>View</b>는 요청을 처리하는 로직이에요 — 모델에서 데이터를 가져오고 템플릿에 넘겨요.",
        do: [{ move: { path: "view model", label: "조회", color: "blue" } }] },
      { title: "Template", text: "<b>Template</b>은 데이터를 HTML로 보여 주는 화면 담당이에요. 로직은 최소한만 둬요.",
        do: [{ move: { path: "view tpl", label: "렌더링", color: "orange" } }] },
      { title: "이름 대응", text: "그래서 Django는 MVC 대신 <b>MTV</b>라 불러요. MVC의 View ≈ Template, Controller ≈ View + URLconf.",
        do: [{ show: "map" }, { hl: "map" }] },
    ],
    explain: [
      "<b>MVC 패턴</b>: MVC(Model-View-Controller)는 1970년대 Smalltalk에서 나온 UI 아키텍처 패턴으로, 프로그램을 세 역할로 나눠요 — <b>Model</b>(데이터와 비즈니스 규칙), <b>View</b>(사용자에게 보여 주는 표현), <b>Controller</b>(입력을 받아 모델을 갱신하고 어떤 뷰를 보여 줄지 결정). 목적은 <b>관심사 분리(Separation of Concerns)</b> — 화면 디자인을 바꿔도 데이터 로직이 흔들리지 않고, DB 구조를 바꿔도 화면 코드를 덜 고치게 하는 것이에요. Ruby on Rails, Spring MVC, Laravel, ASP.NET MVC 등 많은 웹 프레임워크가 이 구조를 따르고, roadmap.sh에선 이 토픽을 'The MCV Model'이라는 이름으로 소개해요.",
      "<b>Django의 MTV</b>: Django는 같은 생각을 <b>MTV</b>(Model-Template-View)라고 불러요. <b>Model</b>(models.py) — 데이터 구조와 규칙, ORM으로 DB와 연결(6장). <b>Template</b>(templates/*.html) — 데이터를 '<b>어떻게 보여 줄지</b>'(4장). <b>View</b>(views.py) — '<b>어떤 데이터를 보여 줄지</b>' 결정하는 요청 처리 로직(3장). 그럼 Controller는? Django 공식 FAQ의 설명대로 컨트롤러는 <b>프레임워크 자체</b>예요 — 요청을 받아 미들웨어를 거쳐 <b>URLconf</b>(urls.py, 2장)에 따라 알맞은 뷰를 호출하는 기계 장치가 그 역할을 해요. 그래서 MVC 용어로 옮기면 MVC의 View ≈ Django Template, MVC의 Controller ≈ Django View + URLconf + 프레임워크예요. 이름이 헷갈릴 뿐 구조는 같아요.",
      "<b>실무에서의 관심사 분리</b>: MTV를 지키는 실천법 — (1) <b>템플릿에 로직을 넣지 않기</b>: 계산·쿼리는 뷰나 모델에서 하고, 템플릿은 표시만(DTL이 의도적으로 기능을 제한한 이유). (2) <b>뷰는 얇게(thin view)</b>: 뷰는 요청 해석·권한 확인·응답 생성만 하고, 비즈니스 로직은 모델 메서드(6-7)나 별도의 <b>서비스 계층</b>(services.py)으로 옮겨요 — 그래야 관리 명령·Celery 작업·API에서도 재사용되고 테스트가 쉬워요. 'Fat models, thin views'라는 오래된 격언과, 모델이 너무 커지면 서비스 계층으로 나누는 현대적 방식이 공존해요. (3) API 서버(DRF)에선 Template 자리를 <b>Serializer</b>(JSON 표현)가 대신하고, 화면은 React가 맡아요(15장).",
    ],
    points: [
      "<b>MVC</b> = Model(데이터) · View(표현) · Controller(흐름) — <b>관심사 분리</b>",
      "Django <b>MTV</b> = Model · <b>Template</b>(표현) · <b>View</b>(요청 처리 로직)",
      "컨트롤러 역할은 <b>프레임워크 + URLconf</b>",
      "MVC View ≈ Django Template, MVC Controller ≈ Django View + URLconf",
      "<b>템플릿에 로직 X</b>, <b>얇은 뷰</b> + 모델 메서드 · 서비스 계층, API에선 Serializer",
    ],
    practice: [
      { tag: "Django", text: "뷰 함수가 100줄을 넘어 할인 계산·재고 차감·메일 발송까지 한다면 services.py에 place_order(user, cart) 같은 함수로 옮기세요. 뷰는 입력 검증과 응답만 남기면 같은 로직을 관리 명령이나 DRF API에서도 그대로 쓸 수 있어요." },
      { tag: "React", text: "React + DRF 구조에서는 MTV의 Template 역할이 React 컴포넌트로 이동하고, Django에는 Model·View(ViewSet)·Serializer가 남아요. 화면 로직은 프런트, 데이터 규칙과 권한은 백엔드라는 경계를 지키면 두 팀이 독립적으로 일하기 쉬워요." },
    ],
    tables: [{
      title: "MVC ↔ Django MTV",
      head: ["MVC", "Django", "파일", "역할"],
      rows: [
        ["Model", "Model", "models.py", "데이터 · 규칙 · ORM"],
        ["View", "Template", "templates/*.html", "표현 (HTML)"],
        ["Controller", "View + URLconf", "views.py · urls.py", "요청 처리 · 라우팅"],
      ],
    }],
    terms: [
      ["MVC", "Model·View·Controller로 역할을 나누는 패턴"],
      ["MTV", "Django의 Model·Template·View 구조"],
      ["관심사 분리", "역할별로 코드를 나눠 변경 영향을 줄이는 원칙"],
      ["URLconf", "URL과 뷰를 연결하는 Django 설정 (urls.py)"],
      ["서비스 계층", "비즈니스 로직을 뷰 밖으로 모은 계층"],
    ],
  },

  /* ---------- 1-5 설치와 가상 환경 ---------- */
  {
    id: "install", file: "ch1/05-install.html",
    title: "Django 설치와 가상 환경",
    summary: "Django는 프로젝트별 가상 환경 안에 pip나 uv로 설치한다. 지원하는 파이썬 버전을 확인하고, 버전 범위를 고정해 의존성 파일(requirements.txt 또는 pyproject.toml + 락 파일)로 관리한다. django-admin --version으로 설치를 확인하고, 시스템 파이썬에는 설치하지 않는다",
    analogy: {
      icon: "🧪", title: "실험마다 다른 작업대",
      text: [
        "프로젝트마다 필요한 Django 버전이 달라요. 한 선반에 다 섞어 두면 <b>A 실험 약품이 B 실험을 망쳐요</b>.",
        "그래서 프로젝트마다 <b>전용 작업대(가상 환경)</b>를 두고, 거기에 정확한 버전의 Django를 설치해요.",
      ],
    },
    scene: {
      nodes: [
        { id: "py", kind: "box", label: "python 3.12 (pyenv · uv python)", x: 20, y: 30, w: 330, h: 44, color: "blue" },
        { id: "venv", kind: "box", label: "python -m venv .venv · activate", x: 20, y: 100, w: 330, h: 44, color: "green", hidden: true },
        { id: "pip", kind: "box", label: "pip install \"django>=5.2,<5.3\"", x: 20, y: 170, w: 330, h: 44, color: "orange", hidden: true },
        { id: "check", kind: "box", label: "django-admin --version", x: 20, y: 240, w: 330, h: 44, color: "purple", hidden: true },
        { id: "uv", kind: "box", label: "또는 uv init · uv add django", x: 410, y: 100, w: 360, h: 44, color: "green", hidden: true },
        { id: "lock", kind: "box", label: "requirements.txt · uv.lock 커밋", x: 410, y: 170, w: 360, h: 44, color: "orange", hidden: true },
        { id: "no", kind: "box", label: "시스템 파이썬 · sudo pip ✗", x: 410, y: 240, w: 360, h: 44, color: "red", hidden: true },
      ],
      links: [{ id: "l1", from: "py", to: "venv", hidden: true }, { id: "l2", from: "venv", to: "pip", hidden: true }, { id: "l3", from: "pip", to: "check", hidden: true }],
    },
    steps: [
      { title: "파이썬 버전", text: "Django 버전마다 <b>지원하는 파이썬 버전</b>이 정해져 있어요. 공식 FAQ의 호환표를 확인해요.",
        do: [{ hl: "py" }] },
      { title: "가상 환경", text: "프로젝트 폴더에 <b>.venv</b>를 만들고 활성화해요. 프로젝트마다 독립된 패키지 공간이에요.",
        do: [{ show: "venv l1" }, { hl: "venv" }] },
      { title: "설치", text: "<b>버전 범위를 지정</b>해 설치해요. 메이저 업그레이드가 예고 없이 들어오지 않게 해요.",
        do: [{ show: "pip l2" }, { hl: "pip" }] },
      { title: "확인", text: "<b>django-admin --version</b> 또는 python -m django --version으로 설치를 확인해요.",
        do: [{ show: "check l3" }, { hl: "check" }] },
      { title: "uv와 고정", text: "<b>uv add django</b>로 선언과 락을 한 번에 관리할 수도 있어요. 의존성 파일을 커밋하고 시스템 파이썬엔 설치하지 않아요.",
        do: [{ show: "uv lock no" }, { hl: "uv lock no" }] },
    ],
    explain: [
      "<b>파이썬 버전과 가상 환경</b>: Django 버전마다 지원하는 파이썬 범위가 있어요(예: Django 5.2는 3.10~3.13 — 정확한 범위는 공식 문서의 'What Python version can I use with Django?' 확인). 운영 환경(Docker 이미지·서버의 파이썬)과 같은 버전을 로컬에서도 쓰는 게 좋아요 — pyenv나 uv python으로 맞추고 .python-version을 커밋해요. 그다음 <b>프로젝트별 가상 환경</b>(Python 책 8-3): python -m venv .venv → source .venv/bin/activate(Windows: .venv\\Scripts\\Activate.ps1). 가상 환경을 쓰는 이유는 프로젝트 A(Django 4.2)와 B(Django 5.2)의 패키지가 섞이지 않게 하고, 시스템 파이썬(OS 도구용)을 망가뜨리지 않기 위해서예요. .venv는 .gitignore에 넣어요.",
      "<b>설치와 버전 고정</b>: python -m pip install \"django>=5.2,&lt;5.3\"처럼 <b>버전 범위</b>를 지정해 설치해요 — 범위 없이 pip install django를 하면 설치 시점마다 다른 메이저 버전이 들어와 '어제는 됐는데 오늘은 안 되는' 일이 생겨요. 확인: django-admin --version 또는 python -m django --version. 함께 자주 설치하는 것: DB 드라이버(psycopg[binary] — PostgreSQL, 7장), 설정 도구(django-environ), 개발용(django-debug-toolbar, pytest-django, ruff). 의존성 관리 방식: (1) <b>requirements.txt</b> — 단순, pip-tools로 해시까지 고정 가능, (2) <b>pyproject.toml + 락 파일</b> — uv(uv init → uv add django → uv.lock)·Poetry. 어느 쪽이든 <b>락 파일을 커밋</b>해 개발·CI·운영이 같은 버전을 쓰게 해요.",
      "<b>개발 환경 팁</b>: (1) 에디터(VS Code·PyCharm)의 인터프리터를 .venv의 python으로 지정해야 자동 완성·린트가 Django를 인식해요. (2) 'ModuleNotFoundError: No module named django'의 대부분은 가상 환경을 활성화하지 않았거나 다른 파이썬으로 실행한 경우예요 — which python, python -m pip --version으로 같은 .venv인지 확인. (3) Windows에선 PowerShell 실행 정책 때문에 activate가 막힐 수 있어요(Set-ExecutionPolicy -Scope CurrentUser RemoteSigned). (4) 팀 개발이면 Docker Compose로 Django + PostgreSQL + Redis를 한 번에 띄우는 개발 환경도 많이 써요 — 운영과 같은 DB로 개발하면 SQLite에서만 통과하는 쿼리 문제를 줄여요(7장). (5) 새 프로젝트는 README에 '설치는 이 명령 하나'를 적어 두세요.",
    ],
    points: [
      "Django 버전별 <b>지원 파이썬</b> 확인, 운영과 같은 버전 (.python-version)",
      "<b>python -m venv .venv</b> → activate, .venv는 커밋 X",
      "<b>버전 범위</b>로 설치: \"django>=5.2,&lt;5.3\"",
      "확인: <b>django-admin --version</b> · python -m django --version",
      "requirements.txt(pip-tools) 또는 <b>uv add + uv.lock</b>, 락 파일 커밋",
    ],
    practice: [
      { tag: "Django", text: "새 팀원이 'django-admin: command not found'를 겪으면 가상 환경이 활성화됐는지부터 보세요. activate 없이도 .venv/bin/python -m django --version처럼 경로로 실행하면 어느 환경이 문제인지 바로 구분돼요." },
      { tag: "AWS", text: "Dockerfile에서 FROM python:3.12-slim처럼 운영 파이썬 버전을 고정하고, 의존성 파일만 먼저 COPY해 설치한 뒤 소스를 COPY하면 코드만 바뀐 빌드에선 설치 레이어가 캐시돼 ECR 푸시·ECS 배포가 빨라져요." },
    ],
    tables: [{
      title: "설치 명령 비교",
      head: ["작업", "pip + venv", "uv"],
      rows: [
        ["가상 환경", "python -m venv .venv", "uv venv (또는 자동)"],
        ["Django 설치", "pip install \"django>=5.2,<5.3\"", "uv add \"django>=5.2,<5.3\""],
        ["고정 파일", "requirements.txt (pip-tools)", "pyproject.toml + uv.lock"],
        ["재현 설치", "pip install -r requirements.txt", "uv sync"],
        ["실행", "python manage.py …", "uv run manage.py …"],
      ],
    }],
    terms: [
      ["가상 환경", "프로젝트별로 격리된 파이썬 패키지 환경"],
      ["django-admin", "Django 설치 시 제공되는 명령줄 도구"],
      ["버전 범위", "허용할 패키지 버전의 상·하한"],
      ["락 파일", "설치된 정확한 버전을 기록한 파일"],
      ["psycopg", "파이썬용 PostgreSQL 드라이버"],
    ],
  },

  /* ---------- 1-6 프로젝트와 앱 ---------- */
  {
    id: "projects-apps", file: "ch1/06-projects-apps.html",
    title: "프로젝트와 앱",
    summary: "프로젝트는 설정과 루트 URL을 가진 하나의 Django 사이트이고, 앱은 특정 기능을 담당하는 재사용 가능한 파이썬 패키지다. startproject로 프로젝트를, startapp으로 앱을 만들고 INSTALLED_APPS에 등록한다. 앱은 하나의 관심사에 집중하도록 나누고, 의존 방향을 한쪽으로 유지한다",
    analogy: {
      icon: "🏬", title: "쇼핑몰과 입점 매장",
      text: [
        "<b>프로젝트</b>는 쇼핑몰 건물 — 주소, 출입 규칙, 안내도(설정·루트 URL)를 가져요. <b>앱</b>은 그 안의 <b>입점 매장</b>이에요(주문, 회원, 상품).",
        "매장은 각자 독립적으로 운영되고, 잘 만든 매장은 <b>다른 쇼핑몰에도 그대로 입점</b>할 수 있어요(재사용).",
      ],
    },
    scene: {
      nodes: [
        { id: "proj", kind: "zone", label: "프로젝트 (mysite/)", x: 20, y: 20, w: 760, h: 230, color: "blue" },
        { id: "cfg", kind: "box", label: "config/ settings · urls · wsgi · asgi", x: 45, y: 60, w: 330, h: 44, color: "purple" },
        { id: "mng", kind: "box", label: "manage.py", x: 400, y: 60, w: 160, h: 44, color: "purple" },
        { id: "a1", kind: "box", label: "accounts/ 앱", x: 45, y: 130, w: 220, h: 44, color: "green", hidden: true },
        { id: "a2", kind: "box", label: "orders/ 앱", x: 285, y: 130, w: 220, h: 44, color: "green", hidden: true },
        { id: "a3", kind: "box", label: "products/ 앱", x: 525, y: 130, w: 220, h: 44, color: "green", hidden: true },
        { id: "files", kind: "box", label: "앱: models · views · urls · admin · apps · tests · migrations/", x: 45, y: 190, w: 700, h: 40, color: "orange", hidden: true },
        { id: "inst", kind: "box", label: "INSTALLED_APPS = [\"orders\", …] 에 등록", x: 20, y: 270, w: 760, h: 40, color: "red", hidden: true },
      ],
      links: [],
    },
    steps: [
      { title: "프로젝트", text: "<b>django-admin startproject config .</b>로 설정 패키지(config/)와 manage.py를 만들어요. 사이트 전체의 설정과 루트 URL이에요.",
        do: [{ hl: "cfg mng" }] },
      { title: "앱", text: "<b>python manage.py startapp orders</b>로 기능 단위의 <b>앱</b>을 만들어요. 앱은 재사용 가능한 파이썬 패키지예요.",
        do: [{ show: "a1 a2 a3" }, { hl: "a2" }] },
      { title: "앱 구성 파일", text: "앱 안에는 <b>models·views·urls·admin·apps·tests</b>와 <b>migrations/</b> 폴더가 있어요.",
        do: [{ show: "files" }, { hl: "files" }] },
      { title: "등록", text: "만든 앱은 <b>settings.INSTALLED_APPS</b>에 추가해야 모델·템플릿·관리자·마이그레이션이 인식돼요.",
        do: [{ show: "inst" }, { hl: "inst" }] },
      { title: "나누는 기준", text: "앱 하나는 <b>한 가지 관심사</b>에 집중하고, 의존 방향을 한쪽으로(orders → products) 유지해요.",
        do: [{ hl: "a1 a2 a3" }] },
    ],
    explain: [
      "<b>프로젝트</b>: '프로젝트'는 하나의 Django 웹 사이트(서비스)를 구성하는 <b>설정과 앱의 모음</b>이에요. django-admin startproject config . (마지막 점은 현재 폴더에 만들라는 뜻 — 폴더가 한 단계 중첩되는 걸 막음)를 실행하면 manage.py(관리 명령 진입점, 2-1)와 설정 패키지 config/가 생겨요: <b>settings.py</b>(DB·앱 목록·미들웨어·보안 등 모든 설정, 2-2), <b>urls.py</b>(루트 URLconf, 2-5), <b>wsgi.py·asgi.py</b>(배포용 진입점, 1-3), __init__.py. 설정 패키지 이름은 프로젝트 이름(mysite) 대신 config·core처럼 역할이 드러나게 짓는 팀이 많아요. 프로젝트에는 여러 앱과 템플릿·정적 파일 폴더, requirements·Dockerfile 같은 운영 파일이 함께 놓여요.",
      "<b>앱</b>: '앱'은 <b>특정 기능을 담당하는 파이썬 패키지</b>예요 — 회원(accounts), 주문(orders), 상품(products), 블로그, 결제. python manage.py startapp orders를 실행하면 models.py(데이터, 6장), views.py(뷰, 3장), admin.py(관리자 등록, 9장), apps.py(AppConfig — 앱 이름·시그널 연결 위치, 11장), tests.py(14장), migrations/(DB 변경 기록, 7장)가 생기고, 직접 urls.py·forms.py·serializers.py·services.py·templates/orders/를 추가해요. 앱은 <b>INSTALLED_APPS</b>에 등록해야 Django가 그 앱의 모델(마이그레이션), 템플릿, 정적 파일, 관리자, 관리 명령을 찾아요. django.contrib.admin·auth·sessions·messages·staticfiles도 사실 Django가 제공하는 앱이에요. 잘 만든 앱은 pip 패키지로 배포해 다른 프로젝트에서 재사용할 수 있어요(django-allauth, django-debug-toolbar도 앱).",
      "<b>앱을 나누는 기준</b>: (1) 앱 이름을 한 문장으로 설명할 수 있을 정도로 <b>하나의 관심사</b>에 집중('orders는 주문의 생성·상태·결제 연결을 담당한다'). '그리고'가 여러 번 들어가면 쪼갤 신호. (2) 반대로 너무 잘게 쪼개 앱마다 모델 하나씩이면 import가 얽혀 오히려 복잡해져요. (3) <b>의존 방향을 한쪽으로</b> — orders가 products를 참조하는 건 괜찮지만 products가 orders를 다시 import하면 순환 import가 생겨요(문자열 참조 'orders.Order'나 시그널로 해결). (4) 공통 유틸·추상 모델(TimeStampedModel)은 core 같은 앱에. (5) <b>커스텀 User 모델</b>은 프로젝트 시작 시 accounts 앱에 미리 만들어 두는 게 강력히 권장돼요(나중에 바꾸기 매우 어려움, 10-4). 프로젝트 구조는 팀마다 달라도, '앱은 관심사 단위'라는 원칙은 공통이에요.",
    ],
    points: [
      "<b>프로젝트</b> = 사이트 전체의 <b>설정 + 앱 모음</b>: startproject config .",
      "config/: <b>settings · urls · wsgi · asgi</b>, 루트에 manage.py",
      "<b>앱</b> = 기능 단위 재사용 패키지: startapp → models · views · admin · apps · tests · migrations",
      "<b>INSTALLED_APPS</b>에 등록해야 모델 · 템플릿 · 관리자 인식",
      "<b>한 관심사</b> · 적당한 크기 · <b>의존 방향 한쪽</b>, 커스텀 User는 처음에",
    ],
    practice: [
      { tag: "Django", text: "새 프로젝트를 만들자마자 accounts 앱을 만들고 AbstractUser를 상속한 User 모델과 AUTH_USER_MODEL = 'accounts.User'를 첫 마이그레이션 전에 설정하세요. 운영 중에 기본 User에서 커스텀 User로 바꾸는 건 데이터 이전이 따르는 큰 작업이에요." },
      { tag: "실무", text: "앱 이름은 복수형 명사(orders, products)로 짓고, 앱 간 공통 코드는 core 앱에 모으는 관례를 팀 위키에 적어 두세요. 새 기능을 어디에 넣을지 매번 논쟁하는 시간이 줄어요." },
    ],
    tables: [{
      title: "앱 기본 파일",
      head: ["파일", "역할", "장"],
      rows: [
        ["models.py", "데이터 모델", "6장"],
        ["views.py · urls.py", "요청 처리 · 라우팅", "2 · 3장"],
        ["admin.py", "관리자 등록", "9장"],
        ["apps.py", "앱 설정 · 시그널 연결", "11장"],
        ["tests.py", "테스트", "14장"],
        ["migrations/", "DB 변경 기록", "7장"],
      ],
    }],
    terms: [
      ["프로젝트", "설정과 앱으로 구성된 하나의 Django 사이트"],
      ["앱", "특정 기능을 담당하는 재사용 가능한 Django 패키지"],
      ["startproject", "프로젝트 골격을 만드는 django-admin 명령"],
      ["startapp", "앱 골격을 만드는 manage.py 명령"],
      ["INSTALLED_APPS", "프로젝트에서 사용하는 앱 목록 설정"],
    ],
  },

  /* ---------- 1-7 프로젝트 실행 ---------- */
  {
    id: "runserver", file: "ch1/07-runserver.html",
    title: "프로젝트 실행하기",
    summary: "python manage.py runserver는 코드 변경을 감지해 자동 재시작하는 개발용 서버를 띄운다. 처음엔 migrate로 기본 테이블을 만들고 createsuperuser로 관리자를 만든다. 개발 서버는 보안·성능 검토를 거치지 않았으므로 운영에선 gunicorn·uvicorn 같은 앱 서버를 쓴다",
    analogy: {
      icon: "🚗", title: "연습용 운전 연습장",
      text: [
        "runserver는 <b>운전 연습장</b>이에요. 실수해도 바로 다시 해 볼 수 있고(자동 재시작), 연습하기 편하게 만들어져 있어요.",
        "하지만 <b>실제 도로(운영)</b>에 연습용 차를 몰고 나가면 안 돼요. 운영엔 gunicorn 같은 <b>정식 차량</b>을 써요.",
      ],
    },
    scene: {
      nodes: [
        { id: "mig", kind: "box", label: "python manage.py migrate", x: 20, y: 30, w: 330, h: 44, color: "blue" },
        { id: "su", kind: "box", label: "python manage.py createsuperuser", x: 20, y: 100, w: 330, h: 44, color: "purple", hidden: true },
        { id: "run", kind: "box", label: "python manage.py runserver", x: 20, y: 170, w: 330, h: 44, color: "green", hidden: true },
        { id: "url", kind: "box", label: "http://127.0.0.1:8000/  ·  /admin/", x: 410, y: 170, w: 360, h: 44, color: "orange", hidden: true },
        { id: "reload", kind: "box", label: "코드 저장 → 자동 재시작", x: 410, y: 100, w: 360, h: 44, color: "green", hidden: true },
        { id: "opt", kind: "box", label: "0.0.0.0:8000 (컨테이너 · 다른 기기)", x: 410, y: 30, w: 360, h: 44, color: "blue", hidden: true },
        { id: "prod", kind: "box", label: "운영 ✗ → gunicorn · uvicorn + Nginx (16장)", x: 20, y: 255, w: 750, h: 44, color: "red", hidden: true },
      ],
      links: [{ id: "l1", from: "run", to: "url", hidden: true }],
    },
    steps: [
      { title: "기본 테이블", text: "처음엔 <b>migrate</b>로 인증·세션·관리자 같은 내장 앱의 테이블을 DB에 만들어요.",
        do: [{ hl: "mig" }] },
      { title: "관리자 계정", text: "<b>createsuperuser</b>로 관리자 사이트에 로그인할 계정을 만들어요.",
        do: [{ show: "su" }, { hl: "su" }] },
      { title: "개발 서버", text: "<b>runserver</b>로 개발 서버를 띄우고 브라우저에서 <b>127.0.0.1:8000</b>과 /admin/에 접속해요.",
        do: [{ show: "run url l1" }, { move: { path: "run url", label: "접속", color: "green" } }] },
      { title: "자동 재시작", text: "파이썬 파일을 저장하면 <b>자동으로 재시작</b>돼요. 포트·주소는 runserver 0.0.0.0:8000처럼 지정해요.",
        do: [{ show: "reload opt" }, { hl: "reload opt" }] },
      { title: "운영엔 쓰지 않기", text: "개발 서버는 <b>보안·성능 검토를 받지 않았어요</b>. 운영은 gunicorn·uvicorn + Nginx로 띄워요.",
        do: [{ show: "prod" }, { hl: "prod" }] },
    ],
    explain: [
      "<b>처음 실행 순서</b>: (1) <b>python manage.py migrate</b> — INSTALLED_APPS의 내장 앱(auth, contenttypes, sessions, admin)이 필요로 하는 테이블을 DB에 만들어요. 기본 설정은 프로젝트 폴더의 db.sqlite3(SQLite, 7장)이고, 실무에선 처음부터 PostgreSQL로 바꾸는 경우가 많아요. 마이그레이션을 안 하고 실행하면 'You have N unapplied migration(s)' 경고와 함께 로그인·관리자에서 오류가 나요. (2) <b>python manage.py createsuperuser</b> — 관리자 사이트(/admin/, 9장)에 로그인할 슈퍼유저 계정을 만들어요. (3) <b>python manage.py runserver</b> — 개발 서버를 시작해요. 브라우저에서 http://127.0.0.1:8000/에 접속하면 로켓이 그려진 환영 페이지(DEBUG=True이고 URL이 없을 때)가 보여요.",
      "<b>개발 서버의 특징</b>: runserver는 파이썬 표준 라이브러리 기반의 가벼운 WSGI 서버로, (1) <b>자동 재로딩</b> — .py 파일이 바뀌면 프로세스를 재시작해요(템플릿은 매 요청 다시 읽음, 새 파일 추가나 settings 변경 시 가끔 수동 재시작 필요). (2) DEBUG=True일 때 <b>정적 파일 자동 서빙</b>(django.contrib.staticfiles, 4장)과 <b>상세한 오류 페이지</b>(트레이스백·지역 변수·설정 — 운영 노출 금지)를 제공해요. (3) 옵션: runserver 8080(포트), <b>runserver 0.0.0.0:8000</b>(모든 인터페이스 — Docker 컨테이너 안에서 실행하거나 같은 네트워크의 휴대폰으로 확인할 때, 이때 ALLOWED_HOSTS 설정 필요), --noreload, --nothreading. 요청 로그(\"GET /orders/ HTTP/1.1\" 200)가 터미널에 찍혀 흐름 확인에 유용해요. ASGI·async 뷰를 개발할 땐 daphne를 INSTALLED_APPS에 넣으면 runserver가 ASGI로 동작하거나, uvicorn --reload를 써요.",
      "<b>운영과의 차이</b>: Django 공식 문서는 runserver를 '<b>운영에 쓰지 말라</b>'고 분명히 경고해요 — 보안 감사·성능 테스트를 거치지 않았고, 동시 처리·프로세스 관리·정적 파일 효율이 운영 수준이 아니에요. 운영에선 <b>gunicorn</b>(WSGI, 워커 프로세스 여러 개 — gunicorn config.wsgi -w 4 -b 0.0.0.0:8000) 또는 <b>uvicorn·daphne</b>(ASGI)를 쓰고, 앞에 <b>Nginx·ALB</b>를 둬서 HTTPS·정적 파일·버퍼링을 맡겨요. 정적 파일은 collectstatic 후 Nginx·S3·WhiteNoise로 서빙하고(4장, 16장), DEBUG=False, ALLOWED_HOSTS, SECRET_KEY 환경 변수 같은 운영 체크리스트(16-2)를 지켜요. 개발 중에도 운영과 비슷한 조건을 확인하고 싶으면 Docker Compose로 gunicorn + PostgreSQL을 함께 띄워 보는 게 좋아요.",
    ],
    points: [
      "처음: <b>migrate</b> → <b>createsuperuser</b> → <b>runserver</b> → 127.0.0.1:8000 · /admin/",
      "기본 DB는 <b>db.sqlite3</b>, 미적용 마이그레이션 경고 주의",
      "개발 서버: <b>자동 재로딩</b> · 정적 파일 서빙 · 상세 오류 페이지(DEBUG)",
      "<b>runserver 0.0.0.0:8000</b>(컨테이너 · 다른 기기) + ALLOWED_HOSTS",
      "<b>운영 금지</b> → gunicorn · uvicorn + Nginx · ALB, 운영 체크리스트",
    ],
    practice: [
      { tag: "Django", text: "Docker Compose로 개발할 때 command: python manage.py runserver 0.0.0.0:8000으로 띄워야 호스트에서 접속돼요. 127.0.0.1로 띄우면 컨테이너 내부에서만 들려서 '사이트에 연결할 수 없음'이 나요." },
      { tag: "React", text: "React 개발 서버(5173 등)와 Django runserver(8000)를 함께 띄우면 출처가 달라 CORS·CSRF 문제가 생겨요. Vite의 server.proxy로 /api 요청을 8000으로 프록시하면 같은 출처처럼 개발할 수 있어 설정이 단순해져요." },
    ],
    tables: [{
      title: "첫 실행 명령",
      head: ["명령", "역할"],
      rows: [
        ["python manage.py migrate", "내장 앱 테이블 생성"],
        ["python manage.py createsuperuser", "관리자 계정 생성"],
        ["python manage.py runserver", "개발 서버 (127.0.0.1:8000)"],
        ["runserver 0.0.0.0:8000", "모든 인터페이스에서 접속"],
        ["gunicorn config.wsgi", "운영용 WSGI 서버"],
      ],
    }],
    terms: [
      ["runserver", "개발용 자동 재로딩 웹 서버를 띄우는 명령"],
      ["migrate", "마이그레이션을 DB에 적용하는 명령"],
      ["슈퍼유저", "모든 권한을 가진 관리자 계정"],
      ["자동 재로딩", "코드 변경 시 서버가 스스로 재시작하는 기능"],
      ["gunicorn", "운영용 파이썬 WSGI 애플리케이션 서버"],
    ],
  },
];
