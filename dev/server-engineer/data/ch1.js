/* 챕터 1. 인터넷과 웹 기초 */
window.BOOK.chapters.find((c) => c.id === "ch1").concepts = [
  /* ---------- 1-1 백엔드 개발이란 ---------- */
  {
    id: "intro", file: "ch1/01-intro.html",
    title: "백엔드 개발이란",
    summary: "사용자에게 보이지 않는 곳에서 데이터를 저장·처리·보호하고, 화면이 쓸 수 있는 형태로 내어 주는 일",
    analogy: {
      icon: "🍽️", title: "식당의 홀과 주방",
      text: [
        "손님이 보는 <b>홀(프론트엔드)</b>에는 메뉴판과 테이블이 있어요. 주문은 <b>주방(백엔드)</b>으로 들어가서 재료 창고(DB)에서 재료를 꺼내 요리하고, 완성된 접시만 홀로 나가요.",
        "손님은 주방을 볼 수 없지만, 음식 맛·속도·위생(보안)은 전부 주방이 결정해요.",
      ],
    },
    scene: {
      nodes: [
        { id: "u", icon: "🙂", label: "사용자 (브라우저·앱)", x: 80, y: 175, size: 54 },
        { id: "fe", kind: "zone", label: "프론트엔드 (보이는 곳)", x: 15, y: 20, w: 150, h: 320, color: "blue" },
        { id: "be", kind: "zone", label: "백엔드 (보이지 않는 곳)", x: 250, y: 20, w: 535, h: 320, color: "green" },
        { id: "api", icon: "🐍", label: "API 서버 (Django)", x: 350, y: 175, size: 54 },
        { id: "db", icon: "🗄️", label: "DB", x: 560, y: 80, size: 48 },
        { id: "cache", icon: "⚡", label: "캐시", x: 560, y: 175, size: 44, hidden: true },
        { id: "q", icon: "📨", label: "큐·워커", x: 560, y: 275, size: 44, hidden: true },
        { id: "ext", icon: "💳", label: "외부 API (결제·메일)", x: 710, y: 175, size: 44, hidden: true },
      ],
      links: [
        { id: "l1", from: "u", to: "api" }, { id: "l2", from: "api", to: "db" },
        { id: "l3", from: "api", to: "cache", hidden: true }, { id: "l4", from: "api", to: "q", hidden: true }, { id: "l5", from: "q", to: "ext", hidden: true },
      ],
    },
    steps: [
      { title: "요청이 들어온다", text: "사용자가 버튼을 누르면 프론트엔드가 <b>HTTP 요청</b>을 백엔드로 보내요. 예: \"내 주문 목록 주세요\".",
        do: [{ move: { path: "u api", label: "GET /orders", color: "blue" } }] },
      { title: "규칙대로 처리하고 저장한다", text: "백엔드는 <b>누구인지 확인(인증)</b>하고, <b>권한</b>을 보고, <b>비즈니스 규칙</b>대로 처리한 뒤 <b>DB</b>에서 데이터를 읽고 써요.",
        do: [{ move: [{ path: "api db", label: "SELECT", color: "green" }, { path: "db api", label: "rows", color: "green", delay: 1100 }] }] },
      { title: "응답을 돌려준다", text: "결과를 <b>JSON</b>이나 <b>HTML</b>로 만들어 돌려줘요. 화면을 어떻게 그릴지는 프론트엔드의 일이고, 백엔드는 <b>정확한 데이터와 상태 코드</b>를 책임져요.",
        do: [{ move: { path: "api u", label: "200 { orders }", color: "green" } }] },
      { title: "빠르고 안정적으로", text: "서비스가 커지면 <b>캐시</b>로 빠르게, <b>큐와 워커</b>로 오래 걸리는 일(메일 발송, 결제 확인)을 뒤로 미루고, <b>외부 API</b>와 연동해요.",
        do: [{ show: "cache q ext l3 l4 l5" }, { move: [{ path: "api cache", label: "hit", color: "orange" }, { path: "api q ext", label: "메일 발송", color: "purple", delay: 600 }] }] },
      { title: "백엔드가 책임지는 것", text: "<b>데이터</b>(저장·정합성), <b>보안</b>(인증·권한·암호화), <b>성능</b>(캐시·확장), <b>신뢰성</b>(장애 대응·모니터링), <b>연동</b>(API·메시징). 이 개념서의 15개 챕터가 이 다섯 가지를 차례로 다뤄요.",
        do: [{ note: { id: "n1", x: 600, y: 6, text: "데이터 · 보안 · 성능 · 신뢰성 · 연동", color: "green" } }] },
    ],
    explain: [
      "<b>백엔드 개발(Backend Development)</b>은 사용자에게 직접 보이지 않는 <b>서버 쪽 로직</b>을 만드는 일이에요. 구성 요소: ① 서버 측 언어와 프레임워크(Python/Django, Node.js, Go, Java/Spring …) ② 데이터베이스 ③ API(프론트엔드·모바일·다른 서비스와의 약속) ④ 인증·권한 ⑤ 캐시·큐·검색 엔진 같은 보조 시스템 ⑥ 배포·운영 환경(웹 서버, 클라우드).",
      "프론트엔드와의 경계: 프론트엔드는 <b>표현과 상호작용</b>, 백엔드는 <b>데이터와 규칙</b>을 책임져요. 중요한 규칙(가격 계산, 권한 확인, 재고 차감)은 반드시 백엔드에서 검증해야 해요. 브라우저에서 돌아가는 코드는 사용자가 마음대로 바꿀 수 있기 때문이에요.",
      "Django로 이미 해 온 일을 이 지도 위에 놓아 보면: urls → views(요청 처리) → models·ORM(DB) → serializers(JSON) → middleware(인증·보안) → settings(캐시·DB·로깅) → Celery(큐). 이 개념서는 각 부분의 <b>원리</b>와 <b>다른 선택지</b>를 채우는 것이 목표예요.",
    ],
    points: [
      "백엔드 = <b>데이터와 규칙</b>을 책임지는 서버 쪽",
      "흐름: <b>요청 → 인증·권한 → 처리 → DB → 응답</b>",
      "중요한 검증은 <b>반드시 백엔드에서</b> (브라우저 코드는 조작 가능)",
      "책임 5가지: <b>데이터 · 보안 · 성능 · 신뢰성 · 연동</b>",
    ],
    practice: [
      { tag: "Django", text: "요청 하나의 여정을 Django 코드로 따라가 보세요: config/urls.py → app/urls.py → views.py(또는 DRF ViewSet) → serializers.py → models.py. 미들웨어(settings.MIDDLEWARE)는 이 앞뒤에서 인증·CSRF·보안 헤더를 처리해요." },
      { tag: "PM", text: "요건 정의 때 '이 규칙은 화면에서만 막으면 되나, 서버에서도 막아야 하나?'를 항목마다 확인하세요. 금액·권한·재고 관련은 예외 없이 서버 검증이 필요해요." },
    ],
    tables: [{
      title: "프론트엔드 vs 백엔드",
      head: ["", "프론트엔드", "백엔드"],
      rows: [
        ["실행 위치", "사용자의 브라우저·앱", "서버"],
        ["책임", "화면 표시, 입력, 상호작용", "데이터, 규칙, 보안, 연동"],
        ["대표 기술", "HTML·CSS·JS, React", "Python/Django, Node.js, Go, Java, DB"],
        ["신뢰", "사용자가 조작 가능 (신뢰하면 안 됨)", "최종 검증 지점"],
      ],
    }],
    terms: [
      ["백엔드", "사용자에게 보이지 않는 서버 쪽 로직·데이터 처리"],
      ["API", "프로그램끼리 주고받는 약속(요청·응답 형식)"],
      ["비즈니스 로직", "서비스의 규칙(가격 계산, 권한, 상태 변화)을 구현한 코드"],
      ["워커", "큐에 쌓인 작업을 백그라운드에서 처리하는 프로세스 (Celery 등)"],
    ],
  },

  /* ---------- 1-2 인터넷 ---------- */
  {
    id: "internet", file: "ch1/02-internet.html",
    title: "인터넷: 요청 하나가 서버에 닿기까지",
    summary: "https://example.com 을 입력하고 응답이 오기까지. 백엔드 개발자가 알아야 할 구간별 시간",
    analogy: {
      icon: "📦", title: "해외 직구 택배",
      text: [
        "주소(도메인)를 <b>번지(IP)</b>로 바꾸고, 물류 센터(라우터)를 여러 번 거쳐, 세관 검사(TLS)를 통과한 뒤 창고(서버)에 도착해요. 창고가 물건을 찾아(처리) 다시 보내요.",
        "택배가 늦을 때 \"배송이 느린지, 창고에서 포장이 느린지\"를 구분해야 하듯, 백엔드도 <b>네트워크 시간</b>과 <b>서버 처리 시간</b>을 구분해야 해요.",
      ],
    },
    scene: {
      nodes: [
        { id: "br", icon: "🌐", label: "브라우저", x: 70, y: 175, size: 52 },
        { id: "dns", icon: "📖", label: "DNS", x: 230, y: 55, size: 44 },
        { id: "r", icon: "🔀", label: "인터넷 (라우터들)", x: 300, y: 175, size: 48 },
        { id: "cdn", icon: "🛰️", label: "CDN / 로드밸런서", x: 500, y: 175, size: 48 },
        { id: "app", icon: "🐍", label: "Django", x: 700, y: 120, size: 48 },
        { id: "db", icon: "🗄️", label: "DB", x: 700, y: 270, size: 44 },
        { id: "tl", kind: "box", label: "DNS 20 · TCP 30 · TLS 40 · 대기(TTFB) 180 · 전송 30 ms", x: 120, y: 300, w: 470, h: 36, color: "purple", hidden: true },
      ],
      links: [{ from: "br", to: "dns", dashed: true }, { from: "br", to: "r" }, { from: "r", to: "cdn" }, { from: "cdn", to: "app" }, { from: "app", to: "db" }],
    },
    steps: [
      { title: "① 이름을 IP로 (DNS)", text: "브라우저는 example.com의 <b>IP 주소</b>를 DNS에 물어요. 캐시에 있으면 생략돼요(1-4 참고).",
        do: [{ move: [{ path: "br dns", label: "example.com ?", color: "blue" }, { path: "dns br", label: "203.0.113.10", color: "green", delay: 1000 }] }] },
      { title: "② 연결 맺기 (TCP + TLS)", text: "그 IP로 <b>TCP 연결</b>(3-way handshake)을 맺고, HTTPS면 <b>TLS 핸드셰이크</b>로 암호화를 협상해요. 멀리 있는 서버일수록 이 왕복이 비싸요.",
        do: [{ move: [{ path: "br r cdn", label: "SYN · TLS Hello", color: "purple" }, { path: "cdn r br", label: "SYN-ACK · 인증서", color: "purple", delay: 1300 }] }] },
      { title: "③ 요청 전달", text: "HTTP 요청이 CDN·로드밸런서를 거쳐 <b>Django</b>까지 와요. 여기서부터가 우리가 작성한 코드가 실행되는 구간이에요.",
        do: [{ move: { path: "br r cdn app", label: "GET /api/orders", color: "blue" } }] },
      { title: "④ 서버 처리", text: "Django가 인증·쿼리·직렬화를 하고 응답을 만들어요. 첫 바이트가 돌아오기까지의 시간 <b>TTFB</b>(Time To First Byte)에 서버 처리 시간이 대부분 들어 있어요.",
        do: [{ move: [{ path: "app db", label: "SQL ×3", color: "green" }, { path: "app cdn r br", label: "200 JSON", color: "green", delay: 1200 }] }] },
      { title: "구간별 시간 보기", text: "브라우저 DevTools → Network → <b>Timing</b>에서 DNS·연결·TLS·대기(TTFB)·다운로드 시간을 볼 수 있어요. <b>TTFB가 길면 서버 쪽</b>, 연결 시간이 길면 네트워크 쪽을 의심해요.",
        do: [{ show: "tl" }, { hl: "tl" }] },
    ],
    explain: [
      "<b>인터넷(Internet)</b>은 전 세계 네트워크가 TCP/IP로 연결된 '네트워크의 네트워크'예요(네트워크 개념서 챕터 1). 백엔드 관점에서 중요한 건 요청 하나가 거치는 <b>구간</b>이에요: DNS 조회 → TCP 연결 → TLS 협상 → 요청 전송 → 서버 처리 → 응답 전송.",
      "각 구간의 비용: 네트워크 왕복(RTT)은 도쿄↔도쿄 수 ms, 도쿄↔미국 동부 약 150ms예요. 새 연결마다 TCP 1왕복 + TLS 1~2왕복이 더 들어서, <b>연결 재사용(Keep-Alive, HTTP/2)</b>과 <b>CDN</b>(사용자 가까이에서 응답)이 성능에 크게 영향을 줘요.",
      "백엔드 개발자가 직접 줄일 수 있는 건 주로 <b>서버 처리 시간</b>(쿼리 수, N+1, 외부 API 호출, 직렬화)과 <b>응답 크기</b>(필요한 필드만, 압축, 페이지네이션)예요. 나머지(DNS·TLS·거리)는 인프라 설정(CDN, 리전 선택, HTTP/2·3)으로 개선해요.",
    ],
    points: [
      "요청의 여정: <b>DNS → TCP → TLS → 요청 → 서버 처리 → 응답</b>",
      "<b>TTFB</b> = 첫 바이트까지 시간, 길면 <b>서버 처리</b>를 의심",
      "새 연결은 비싸다 → <b>Keep-Alive·HTTP/2·CDN</b>",
      "백엔드가 줄일 것: <b>쿼리·외부 호출·응답 크기</b>",
    ],
    practice: [
      { tag: "도구", text: "<code>curl -o /dev/null -s -w \"dns %{time_namelookup} tcp %{time_connect} tls %{time_appconnect} ttfb %{time_starttransfer} total %{time_total}\\n\" https://example.com</code> 로 터미널에서도 구간별 시간을 잴 수 있어요." },
      { tag: "Django", text: "TTFB가 길다면 django-debug-toolbar(개발)나 APM(운영)으로 쿼리 수·시간을 먼저 보세요. 요청 하나에 쿼리가 수십 개라면 N+1 문제(챕터 3)일 가능성이 높아요." },
    ],
    tables: [{
      title: "요청 구간과 개선 방법",
      head: ["구간", "주 원인", "개선"],
      rows: [
        ["DNS", "캐시 없음, 느린 리졸버", "TTL 적절히, 빠른 DNS"],
        ["TCP + TLS 연결", "거리(RTT), 매번 새 연결", "Keep-Alive, HTTP/2·3, CDN"],
        ["대기 (TTFB)", "서버 처리: 쿼리·외부 API·연산", "쿼리 최적화, 캐시, 비동기 처리"],
        ["콘텐츠 전송", "응답 크기", "압축(gzip·br), 페이지네이션, 필요한 필드만"],
      ],
    }],
    terms: [
      ["RTT", "요청이 갔다 돌아오는 왕복 시간"],
      ["TTFB", "Time To First Byte. 요청 후 첫 응답 바이트까지의 시간"],
      ["Keep-Alive", "TCP 연결을 재사용해 다음 요청의 연결 비용을 없애는 것"],
      ["CDN", "사용자 가까운 곳에서 콘텐츠를 응답하는 분산 서버망"],
    ],
  },

  /* ---------- 1-3 HTTP ---------- */
  {
    id: "http", file: "ch1/03-http.html",
    title: "HTTP란 무엇인가",
    summary: "백엔드의 공용어. 메서드·URL·헤더·본문으로 요청하고, 상태 코드·헤더·본문으로 응답한다",
    analogy: {
      icon: "📝", title: "관공서 신청서와 처리 결과 통지서",
      text: [
        "신청서(요청)에는 <b>무엇을 하려는지(메서드)</b>, <b>어느 창구로(URL)</b>, <b>신청자 정보(헤더)</b>, <b>첨부 서류(본문)</b>가 있어요.",
        "통지서(응답)에는 <b>처리 결과 번호(상태 코드: 승인·서류 미비·담당자 부재)</b>와 결과 서류가 들어 있어요. 관공서는 지난번 신청을 기억하지 않아서 매번 신분증(쿠키·토큰)을 내야 해요.",
      ],
    },
    scene: {
      nodes: [
        { id: "c", icon: "💻", label: "클라이언트", x: 90, y: 175, size: 54 },
        { id: "s", icon: "🐍", label: "서버 (Django)", x: 700, y: 175, size: 54 },
        { id: "req", kind: "box", label: "POST /api/orders HTTP/1.1 · Content-Type: application/json · {\"item\": 3}", x: 90, y: 30, w: 620, h: 40, color: "blue", hidden: true },
        { id: "res", kind: "box", label: "HTTP/1.1 201 Created · Location: /api/orders/42 · {\"id\": 42}", x: 90, y: 290, w: 620, h: 40, color: "green", hidden: true },
      ],
      links: [{ from: "c", to: "s" }],
    },
    steps: [
      { title: "요청: 메서드 + URL", text: "요청의 첫 줄은 <b>메서드</b>(무엇을)와 <b>URL 경로</b>(어디에)예요. GET 조회, POST 생성, PUT 전체 수정, PATCH 일부 수정, DELETE 삭제.",
        do: [{ show: "req" }, { hl: "req" }, { move: { path: "c s", label: "POST /api/orders", color: "blue" } }] },
      { title: "헤더와 본문", text: "<b>헤더</b>는 부가 정보(본문 형식 Content-Type, 인증 Authorization, 쿠키, 원하는 응답 형식 Accept), <b>본문</b>은 실제 데이터(JSON, 폼)예요. GET은 보통 본문 없이 쿼리 문자열(?page=2)을 써요.",
        do: [{ note: { id: "n1", x: 400, y: 100, text: "Authorization · Cookie · Accept · Content-Type", color: "blue" } }] },
      { title: "응답: 상태 코드", text: "응답 첫 줄의 <b>상태 코드</b>가 결과를 알려 줘요. 2xx 성공, 3xx 다른 곳으로(리다이렉트), <b>4xx 요청 쪽 잘못</b>, <b>5xx 서버 쪽 잘못</b>.",
        do: [{ clearNotes: true }, { show: "res" }, { hl: "res" }, { move: { path: "s c", label: "201 Created", color: "green" } }] },
      { title: "상태가 없다 (Stateless)", text: "HTTP는 <b>이전 요청을 기억하지 않아요</b>. 그래서 로그인 상태는 매 요청마다 <b>쿠키(세션 ID)</b>나 <b>토큰</b>을 헤더에 실어 보내서 증명해요(챕터 7).",
        do: [{ move: [{ path: "c s", label: "Cookie: sessionid=…", color: "orange" }, { path: "c s", label: "Cookie: sessionid=…", color: "orange", delay: 900 }] }] },
      { title: "HTTP/1.1 → 2 → 3", text: "<b>HTTP/2</b>는 한 연결에서 여러 요청을 동시에(멀티플렉싱), <b>HTTP/3</b>는 UDP 기반 QUIC로 연결이 더 빨라요. 메서드·상태 코드·헤더의 의미는 그대로라서 Django 코드는 바뀌지 않아요.",
        do: [{ note: { id: "n2", x: 400, y: 170, text: "의미는 같고, 전송 방식만 발전", color: "purple" } }] },
    ],
    explain: [
      "<b>HTTP</b>(HyperText Transfer Protocol)는 클라이언트-서버 사이의 <b>요청·응답 프로토콜</b>이에요. 요청 = 메서드 + URL + 헤더 + (본문), 응답 = 상태 코드 + 헤더 + (본문). <b>무상태(stateless)</b>라서 상태 유지는 쿠키·토큰으로 해요. HTTPS는 HTTP를 TLS로 감싼 것이에요(챕터 9, 네트워크 개념서 5-8).",
      "메서드의 성질: <b>안전(safe)</b> = 서버 상태를 바꾸지 않음(GET, HEAD, OPTIONS), <b>멱등(idempotent)</b> = 여러 번 보내도 결과가 같음(GET, PUT, DELETE, 그리고 POST는 멱등이 아님). 그래서 네트워크 재시도는 멱등 요청에만 안전하고, 결제 같은 POST는 <b>멱등성 키</b>로 중복을 막아요.",
      "자주 쓰는 상태 코드: 200 OK, 201 Created, 204 No Content, 301/302 리다이렉트, 304 Not Modified(캐시), 400 Bad Request(검증 실패), 401 Unauthorized(인증 필요), 403 Forbidden(권한 없음), 404 Not Found, 409 Conflict, 422(검증 실패, 일부 API), 429 Too Many Requests, 500 서버 오류, 502/504 프록시 뒤 서버 응답 없음, 503 일시적 불가.",
    ],
    points: [
      "요청 = <b>메서드 + URL + 헤더 + 본문</b> / 응답 = <b>상태 코드 + 헤더 + 본문</b>",
      "GET 조회 · POST 생성 · PUT/PATCH 수정 · DELETE 삭제",
      "<b>4xx = 요청 쪽, 5xx = 서버 쪽</b> 잘못",
      "HTTP는 <b>무상태</b> → 쿠키·토큰으로 로그인 상태 증명",
      "POST는 멱등이 아님 → 재시도는 <b>멱등성 키</b>로",
    ],
    practice: [
      { tag: "DRF", text: "DRF는 생성 성공에 201, 검증 실패에 400, 인증 없음에 401(또는 403, 인증 클래스에 따라), 권한 없음에 403을 자동으로 돌려줘요. 직접 Response를 만들 때도 status=status.HTTP_201_CREATED처럼 의미에 맞는 코드를 쓰세요." },
      { tag: "React", text: "fetch는 4xx·5xx여도 예외를 던지지 않아요. response.ok(200~299)를 확인해서 에러 처리를 해야 해요. axios는 기본적으로 4xx·5xx에서 예외를 던져요." },
    ],
    tables: [{
      title: "HTTP 메서드",
      head: ["메서드", "용도", "안전", "멱등", "본문"],
      rows: [
        ["GET", "조회", "✅", "✅", "보통 없음"],
        ["POST", "생성·처리 요청", "❌", "❌", "있음"],
        ["PUT", "전체 교체", "❌", "✅", "있음"],
        ["PATCH", "일부 수정", "❌", "보장 안 됨", "있음"],
        ["DELETE", "삭제", "❌", "✅", "보통 없음"],
        ["OPTIONS", "허용 메서드 확인 (CORS 사전 요청)", "✅", "✅", "없음"],
      ],
    }, {
      title: "상태 코드 범위",
      head: ["범위", "의미", "예"],
      rows: [["2xx", "성공", "200, 201, 204"], ["3xx", "리다이렉트·캐시", "301, 302, 304"], ["4xx", "클라이언트(요청) 오류", "400, 401, 403, 404, 429"], ["5xx", "서버 오류", "500, 502, 503, 504"]],
    }],
    terms: [
      ["HTTP 메서드", "요청이 하려는 동작 (GET, POST …)"],
      ["상태 코드", "응답 결과를 나타내는 세 자리 숫자"],
      ["헤더", "요청·응답의 부가 정보"],
      ["무상태 (Stateless)", "서버가 이전 요청을 기억하지 않는 성질"],
      ["멱등성", "같은 요청을 여러 번 보내도 결과가 같은 성질"],
    ],
  },

  /* ---------- 1-4 도메인과 DNS ---------- */
  {
    id: "domain-dns", file: "ch1/04-domain-dns.html",
    title: "도메인 이름과 DNS",
    summary: "사람이 기억하는 이름(도메인)을 사서, DNS 레코드로 서버 주소와 메일·인증 정보를 연결한다",
    analogy: {
      icon: "🏷️", title: "가게 상호 등록과 114 안내",
      text: [
        "<b>도메인</b>은 등록한 <b>가게 상호</b>예요. 등록 대행사(레지스트라)에서 1년 단위로 빌려요.",
        "<b>DNS</b>는 <b>114 안내</b>예요. \"astaone 가게 어디예요?\" 하면 지금 주소를 알려 줘요. 가게가 이사하면 안내 정보만 바꾸면 되고, 손님은 같은 상호로 찾아와요.",
      ],
    },
    scene: {
      nodes: [
        { id: "me", icon: "👨‍💻", label: "나", x: 80, y: 80, size: 48 },
        { id: "reg", icon: "🏪", label: "레지스트라 (도메인 구매)", x: 300, y: 80, size: 48 },
        { id: "ns", icon: "📖", label: "권한 DNS (Route 53)", x: 560, y: 80, size: 50, hidden: true },
        { id: "rec", kind: "box", label: "A api → ALB · CNAME www → … · MX · TXT(SPF)", x: 380, y: 155, w: 370, h: 36, color: "purple", hidden: true },
        { id: "u", icon: "🙂", label: "사용자", x: 80, y: 280, size: 46 },
        { id: "rs", icon: "🔁", label: "리졸버 (캐시)", x: 330, y: 280, size: 46, hidden: true },
        { id: "srv", icon: "🐍", label: "서버", x: 650, y: 280, size: 48 },
      ],
      links: [
        { from: "me", to: "reg" }, { id: "nl", from: "reg", to: "ns", dashed: true, label: "NS 위임", hidden: true },
        { id: "q1", from: "u", to: "rs", hidden: true }, { id: "q2", from: "rs", to: "ns", dashed: true, hidden: true }, { id: "q3", from: "u", to: "srv", dashed: true, hidden: true },
      ],
    },
    steps: [
      { title: "도메인을 산다", text: "레지스트라(お名前.com, Route 53, Cloudflare 등)에서 <b>astaone-app.com</b> 같은 도메인을 등록해요. 소유권은 1년 등 기간제라서 <b>자동 갱신</b>을 꼭 켜 둬요.",
        do: [{ move: { path: "me reg", label: "astaone-app.com 구매", color: "blue" } }] },
      { title: "네임서버를 정한다", text: "그 도메인의 정보를 <b>어느 DNS 서버가 관리할지(NS 레코드)</b>를 정해요. 예: AWS Route 53 호스팅 영역으로 위임.",
        do: [{ show: "ns nl" }, { hl: "ns" }] },
      { title: "레코드를 만든다", text: "<b>A/AAAA</b>(IP), <b>CNAME</b>(다른 이름의 별칭), <b>ALIAS</b>(루트 도메인을 ALB·CloudFront로), <b>MX</b>(메일 서버), <b>TXT</b>(SPF·DKIM·도메인 소유 인증) 레코드를 넣어요.",
        do: [{ show: "rec" }, { hl: "rec" }] },
      { title: "사용자의 조회", text: "사용자 PC는 <b>리졸버</b>(통신사·8.8.8.8)에 묻고, 리졸버가 권한 DNS에서 답을 받아 <b>TTL 동안 캐시</b>해요. 그다음 그 IP로 접속해요.",
        do: [{ show: "rs q1 q2 q3" }, { move: [{ path: "u rs ns", label: "api.astaone-app.com ?", color: "blue" }, { path: "u srv", label: "HTTPS", color: "green", delay: 1500 }] }] },
      { title: "TTL과 이전 작업", text: "서버를 옮길 때 레코드를 바꿔도 <b>TTL이 끝날 때까지</b> 일부 사용자는 옛 주소로 가요. 이전 며칠 전에 TTL을 60~300초로 낮춰 두면 전환이 빨라요.",
        do: [{ note: { id: "n1", x: 560, y: 210, text: "이전 전 TTL을 미리 낮춘다", color: "orange" } }] },
    ],
    explain: [
      "<b>도메인 이름(Domain Name)</b>: 사람이 읽는 주소. 구조는 오른쪽부터 <b>TLD</b>(.com, .jp) → <b>2차 도메인</b>(astaone-app) → <b>서브도메인</b>(api, www). <b>레지스트라</b>에서 등록하고, 등록 정보(WHOIS)·갱신·이전(transfer lock)을 관리해요. 도메인 만료는 서비스 전체 중단으로 이어지므로 자동 갱신과 결제 수단 관리가 중요해요.",
      "<b>DNS</b>: 도메인 이름을 IP 등으로 바꾸는 분산 시스템(네트워크 개념서 5-4). 레코드: <b>A</b>(IPv4), <b>AAAA</b>(IPv6), <b>CNAME</b>(별칭, 루트 도메인에는 불가), <b>ALIAS/ANAME</b>(사업자 기능, 루트 도메인을 로드밸런서 등에 연결), <b>MX</b>(메일), <b>TXT</b>(SPF·DKIM·DMARC, 소유 인증), <b>NS</b>(위임), <b>CAA</b>(인증서 발급 허용 CA). 모든 레코드에는 <b>TTL</b>(캐시 시간)이 있어요.",
      "백엔드 실무 포인트: ① 이메일 발송 서비스(SES, SendGrid)는 SPF·DKIM·DMARC TXT가 없으면 스팸함으로 가요 ② Let's Encrypt·ACM 인증서 발급은 DNS 검증(TXT·CNAME)을 자주 써요 ③ 환경별 서브도메인(api.dev., api.stg.)을 규칙적으로 ④ 사내 전용 이름은 프라이빗 호스팅 영역으로.",
    ],
    points: [
      "도메인 = <b>레지스트라에서 기간제로 등록</b>, 자동 갱신 필수",
      "<b>NS</b>로 관리 DNS 위임 → <b>A·CNAME·ALIAS·MX·TXT</b> 레코드",
      "모든 레코드에 <b>TTL</b> → 이전 전에 미리 낮춘다",
      "메일 발송엔 <b>SPF·DKIM·DMARC</b>, 인증서엔 <b>DNS 검증</b>",
    ],
    practice: [
      { tag: "AWS", text: "Route 53에서 루트 도메인(astaone-app.com)을 ALB나 CloudFront에 연결할 땐 CNAME이 아니라 Alias A 레코드를 써요. ACM 인증서의 DNS 검증 CNAME도 콘솔 버튼 하나로 Route 53에 추가돼요." },
      { tag: "Django", text: "도메인을 바꾸거나 추가하면 ALLOWED_HOSTS, CSRF_TRUSTED_ORIGINS(https://포함), CORS 허용 목록, 그리고 메일 템플릿 속 절대 URL(Site 프레임워크)을 같이 바꿔야 해요." },
    ],
    tables: [{
      title: "자주 쓰는 DNS 레코드",
      head: ["레코드", "의미", "예"],
      rows: [
        ["A / AAAA", "IPv4 / IPv6 주소", "api → 203.0.113.10"],
        ["CNAME", "다른 이름의 별칭 (루트 불가)", "www → astaone-app.com"],
        ["ALIAS (Route 53 Alias)", "루트 도메인을 AWS 리소스에", "astaone-app.com → ALB"],
        ["MX", "메일 수신 서버", "10 mail.example.com"],
        ["TXT", "SPF·DKIM·DMARC, 소유 인증", "v=spf1 include:amazonses.com ~all"],
        ["NS", "관리 DNS 서버 위임", "ns-123.awsdns-45.com"],
        ["CAA", "인증서 발급 허용 CA", "0 issue \"amazon.com\""],
      ],
    }],
    terms: [
      ["도메인", "사람이 기억하기 쉬운 인터넷 주소 이름"],
      ["레지스트라", "도메인 등록을 대행하는 사업자"],
      ["TLD", "최상위 도메인 (.com, .jp 등)"],
      ["권한 DNS 서버", "해당 도메인 레코드의 원본을 가진 DNS 서버"],
      ["TTL", "DNS 응답을 캐시해도 되는 시간"],
    ],
  },

  /* ---------- 1-5 호스팅 ---------- */
  {
    id: "hosting", file: "ch1/05-hosting.html",
    title: "호스팅: 서버를 어디에 둘 것인가",
    summary: "공유 호스팅부터 VPS·클라우드 VM·컨테이너·PaaS·서버리스까지. 편함과 통제권의 교환",
    analogy: {
      icon: "🏠", title: "집 구하기",
      text: [
        "<b>공유 호스팅</b>은 셰어하우스(싸지만 규칙이 많음), <b>VPS·클라우드 VM</b>은 원룸 임대(내 방은 마음대로), <b>PaaS</b>는 가구·청소까지 포함된 서비스드 레지던스, <b>서버리스</b>는 쓸 때만 돈 내는 호텔이에요.",
        "<b>온프레미스</b>는 집을 직접 짓는 거예요. 모든 걸 통제하지만 수리도 직접 해야 해요.",
      ],
    },
    scene: {
      nodes: [
        { id: "h1", kind: "box", label: "온프레미스 · 자사 서버", x: 30, y: 20, w: 270, h: 40, color: "gray" },
        { id: "h2", kind: "box", label: "VPS · 클라우드 VM (EC2)", x: 30, y: 85, w: 270, h: 40, color: "blue" },
        { id: "h3", kind: "box", label: "컨테이너 (ECS·Cloud Run)", x: 30, y: 150, w: 270, h: 40, color: "green" },
        { id: "h4", kind: "box", label: "PaaS (Heroku·Render·App Runner)", x: 30, y: 215, w: 270, h: 40, color: "orange" },
        { id: "h5", kind: "box", label: "서버리스 (Lambda)", x: 30, y: 280, w: 270, h: 40, color: "purple" },
        { id: "ctl", kind: "box", label: "↑ 통제권 · 관리 부담", x: 350, y: 20, w: 200, h: 36, color: "gray" },
        { id: "eas", kind: "box", label: "↓ 편리함 · 사업자 의존", x: 350, y: 284, w: 200, h: 36, color: "purple" },
        { id: "me", icon: "🐍", label: "Django 앱", x: 680, y: 175, size: 56 },
      ],
      links: [],
    },
    steps: [
      { title: "온프레미스와 VM", text: "<b>온프레미스</b>는 서버를 직접 사서 데이터센터에 둬요. <b>VPS·클라우드 VM</b>(EC2, さくらVPS)은 가상 서버를 빌려 OS부터 직접 관리해요. 자유도가 높지만 OS 패치·보안·장애 대응도 우리 몫이에요.",
        do: [{ hl: "h1 h2 ctl" }, { move: { path: "me h2", label: "SSH로 직접 관리", color: "blue" } }] },
      { title: "컨테이너", text: "앱을 <b>Docker 이미지</b>로 묶어 ECS·Cloud Run·Kubernetes에서 실행해요. OS 관리 부담이 줄고, 개발 환경과 운영 환경이 같아져요. 요즘 Django 배포의 주류예요.",
        do: [{ hl: "h3" }, { move: { path: "me h3", label: "docker push", color: "green" } }] },
      { title: "PaaS", text: "<b>코드만 올리면</b> 빌드·실행·HTTPS·확장을 플랫폼이 해 줘요(Heroku, Render, AWS App Runner, Elastic Beanstalk). 빠르게 시작하기 좋지만 세부 조정과 비용 통제가 제한돼요.",
        do: [{ hl: "h4" }, { move: { path: "me h4", label: "git push", color: "orange" } }] },
      { title: "서버리스", text: "<b>함수 단위로 요청이 올 때만</b> 실행되고, 실행 시간만큼 과금돼요(Lambda). 서버 관리는 없지만 <b>콜드 스타트</b>, 실행 시간 제한, DB 연결 관리에 주의해야 해요(챕터 11).",
        do: [{ hl: "h5 eas" }, { move: { path: "me h5", label: "함수로 분리", color: "purple" } }] },
      { title: "고르는 기준", text: "팀의 운영 인력, 트래픽 패턴(항상 일정 vs 들쭉날쭉), 비용, 규제를 봐요. 작은 팀의 Django라면 <b>컨테이너(ECS Fargate) 또는 PaaS</b>가 균형이 좋아요.",
        do: [{ note: { id: "n1", x: 560, y: 90, text: "인력 · 트래픽 패턴 · 비용 · 규제", color: "blue" } }] },
    ],
    explain: [
      "<b>호스팅(Hosting)</b>은 웹 애플리케이션을 인터넷에서 접근 가능한 서버에 두고 운영하는 것이에요. 유형: ① <b>공유 호스팅</b>(한 서버를 여러 고객이 공유, PHP 사이트 중심, 저렴) ② <b>VPS·클라우드 VM</b>(가상 서버 단독 사용, root 권한) ③ <b>전용 서버·온프레미스</b> ④ <b>컨테이너 플랫폼</b>(ECS, GKE, Cloud Run) ⑤ <b>PaaS</b> ⑥ <b>서버리스·FaaS</b>(Lambda, Cloud Functions) ⑦ <b>정적 호스팅</b>(S3 + CloudFront, Vercel, Netlify: 프론트엔드 빌드 결과물).",
      "핵심 트레이드오프는 <b>통제권 vs 관리 부담</b>이에요. 아래로 갈수록(PaaS·서버리스) 운영이 편해지지만 사업자 방식에 맞춰야 하고, 대규모에선 단가가 비싸질 수 있어요. 위로 갈수록(VM·온프레미스) 무엇이든 할 수 있지만 OS 패치·보안·모니터링·백업을 직접 해야 해요.",
      "백엔드 앱이 어디에 있든 공통으로 필요한 것: 환경 변수로 설정 분리(12-Factor, 챕터 11), HTTPS, 로그 수집, 헬스 체크 엔드포인트, 정적 파일·미디어 저장소(S3 등), DB 백업, 배포 자동화(CI/CD, 챕터 10).",
    ],
    points: [
      "<b>VM</b>(자유·관리 부담) ↔ <b>컨테이너</b> ↔ <b>PaaS</b> ↔ <b>서버리스</b>(편리·제약)",
      "프론트엔드 빌드 결과물은 <b>정적 호스팅</b>(S3+CloudFront, Vercel)",
      "고르는 기준: <b>운영 인력 · 트래픽 패턴 · 비용 · 규제</b>",
      "어디든 공통: <b>환경 변수 · HTTPS · 로그 · 헬스 체크 · 백업</b>",
    ],
    practice: [
      { tag: "AWS", text: "Django를 ECS Fargate에 올릴 때는 ALB 헬스 체크용 /healthz 뷰(DB 연결까지 확인할지 결정), STATIC 파일은 collectstatic → S3(django-storages) 또는 WhiteNoise, 환경 변수는 Secrets Manager·SSM에서 주입하는 구성이 표준이에요." },
      { tag: "React", text: "React 빌드 결과(build/ 또는 dist/)는 S3 + CloudFront로 정적 호스팅하고, API만 Django로 분리하면 프론트 배포와 백엔드 배포를 독립적으로 할 수 있어요. 이때 CORS·쿠키 도메인 설정이 필요해져요(챕터 7·9)." },
    ],
    tables: [{
      title: "호스팅 방식 비교",
      head: ["방식", "관리 범위", "확장", "과금", "예"],
      rows: [
        ["공유 호스팅", "거의 없음 (제약 많음)", "어려움", "월정액, 저렴", "レンタルサーバー"],
        ["VPS / VM", "OS부터 전부", "수동·오토스케일링", "시간당", "EC2, さくらVPS, Lightsail"],
        ["컨테이너", "이미지·설정", "쉬움", "자원 사용량", "ECS Fargate, Cloud Run, EKS"],
        ["PaaS", "코드·설정", "쉬움", "인스턴스·사용량", "Heroku, Render, App Runner"],
        ["서버리스", "함수 코드", "자동", "요청 수 × 실행 시간", "Lambda, Cloud Functions"],
        ["정적 호스팅", "빌드 파일", "자동 (CDN)", "전송량", "S3+CloudFront, Vercel"],
      ],
    }],
    terms: [
      ["호스팅", "앱을 인터넷에서 접근 가능한 서버에 두는 것"],
      ["VPS", "Virtual Private Server. 가상 전용 서버"],
      ["PaaS", "Platform as a Service. 실행 환경을 플랫폼이 관리"],
      ["서버리스 / FaaS", "함수 단위로 요청 시에만 실행되는 방식"],
      ["콜드 스타트", "서버리스 함수가 처음 실행될 때 준비 시간이 걸리는 현상"],
    ],
  },

  /* ---------- 1-6 브라우저 ---------- */
  {
    id: "browsers", file: "ch1/06-browsers.html",
    title: "브라우저가 하는 일",
    summary: "HTML을 받아 화면을 그리고, 쿠키를 관리하고, 다른 출처의 요청을 막는다. 백엔드 응답이 브라우저에서 어떻게 쓰이는지",
    analogy: {
      icon: "🧑‍🍳", title: "레시피를 받아 요리하는 손님 집 주방",
      text: [
        "서버는 <b>레시피와 재료(HTML·CSS·JS·데이터)</b>를 보내고, 실제 요리(화면 그리기)는 <b>손님 집 주방(브라우저)</b>에서 해요.",
        "브라우저는 <b>경비원</b> 역할도 해요. 낯선 집(다른 출처)에서 온 요청이 우리 집 열쇠(쿠키)를 함부로 쓰지 못하게 막아요.",
      ],
    },
    scene: {
      nodes: [
        { id: "srv", icon: "🐍", label: "서버", x: 700, y: 175, size: 54 },
        { id: "br", kind: "zone", label: "브라우저", x: 15, y: 20, w: 520, h: 320, color: "blue" },
        { id: "net", kind: "box", label: "네트워크: HTML·CSS·JS·API 요청", x: 40, y: 50, w: 260, h: 36, color: "gray" },
        { id: "parse", kind: "box", label: "파싱 → DOM·CSSOM", x: 40, y: 110, w: 200, h: 36, color: "green", hidden: true },
        { id: "render", kind: "box", label: "레이아웃 → 페인트 (화면)", x: 260, y: 110, w: 250, h: 36, color: "green", hidden: true },
        { id: "js", kind: "box", label: "JS 엔진: 이벤트·fetch", x: 40, y: 175, w: 200, h: 36, color: "orange", hidden: true },
        { id: "store", kind: "box", label: "쿠키 · localStorage · 캐시", x: 260, y: 175, w: 250, h: 36, color: "purple", hidden: true },
        { id: "sop", kind: "box", label: "보안: 동일 출처 정책 · CORS · CSP", x: 40, y: 260, w: 470, h: 40, color: "red", hidden: true },
      ],
      links: [{ from: "net", to: "srv", dashed: true }],
    },
    steps: [
      { title: "받아오기", text: "브라우저는 HTML을 받고, 그 안의 CSS·JS·이미지를 <b>추가로 요청</b>해요. API 응답(JSON)은 JS가 fetch로 따로 받아요.",
        do: [{ hl: "net" }, { move: [{ path: "srv net", label: "HTML", color: "blue" }, { path: "srv net", label: "CSS·JS", color: "blue", delay: 700 }] }] },
      { title: "화면 그리기", text: "HTML·CSS를 파싱해 <b>DOM·CSSOM</b>을 만들고, 배치(레이아웃)와 색칠(페인트)을 해서 화면을 그려요. 큰 JS가 HTML 파싱을 막으면 첫 화면이 늦어져요.",
        do: [{ show: "parse render" }, { hl: "parse render" }] },
      { title: "JS 실행과 데이터 요청", text: "JS 엔진이 이벤트를 처리하고 <b>fetch</b>로 API를 불러 화면을 바꿔요(React 같은 SPA는 대부분 이 방식).",
        do: [{ show: "js" }, { hl: "js" }, { move: { path: "net srv", label: "fetch /api/…", color: "orange" } }] },
      { title: "저장소", text: "<b>쿠키</b>는 해당 도메인 요청마다 <b>자동으로</b> 서버로 전송돼요(세션 로그인). <b>localStorage</b>는 JS만 읽을 수 있고 자동 전송되지 않아요. <b>HTTP 캐시</b>는 Cache-Control 헤더대로 파일을 재사용해요.",
        do: [{ show: "store" }, { hl: "store" }] },
      { title: "브라우저 보안 규칙", text: "<b>동일 출처 정책(SOP)</b>: 다른 출처의 응답을 JS가 마음대로 읽지 못해요. 서버가 <b>CORS</b> 헤더로 허용해야 해요. <b>CSP</b>는 어떤 스크립트를 실행해도 되는지 정해요(챕터 9). 이 규칙들은 <b>서버 응답 헤더</b>로 제어해요.",
        do: [{ show: "sop" }, { hl: "sop" }] },
    ],
    explain: [
      "<b>브라우저(Browsers)</b>의 주요 구성: 네트워크(HTTP·캐시·쿠키), <b>렌더링 엔진</b>(Chrome·Edge의 Blink, Safari의 WebKit, Firefox의 Gecko), <b>JS 엔진</b>(V8 등), 저장소(쿠키, localStorage, sessionStorage, IndexedDB), 보안 모델. 렌더링 과정은 HTML 파싱 → DOM, CSS → CSSOM → 렌더 트리 → 레이아웃 → 페인트 → 합성이에요.",
      "백엔드가 브라우저 동작을 좌우하는 지점은 대부분 <b>응답 헤더</b>예요: <code>Content-Type</code>(어떻게 해석할지), <code>Cache-Control</code>/<code>ETag</code>(캐시), <code>Set-Cookie</code>(HttpOnly, Secure, SameSite), <code>Access-Control-Allow-Origin</code>(CORS), <code>Content-Security-Policy</code>, <code>Strict-Transport-Security</code>(HSTS), <code>Location</code>(리다이렉트).",
      "<b>출처(Origin)</b> = 스킴 + 호스트 + 포트. https://app.example.com 과 https://api.example.com 은 <b>다른 출처</b>예요. 그래서 프론트와 API를 다른 서브도메인으로 나누면 CORS 설정이 필요하고, 쿠키는 SameSite·Domain 속성을 고려해야 해요. 개발자 도구(Network, Application, Console 탭)는 백엔드 디버깅의 첫 도구예요.",
    ],
    points: [
      "브라우저 = <b>받아오기 → 파싱 → 그리기 → JS 실행</b>",
      "<b>쿠키는 자동 전송</b>, localStorage는 JS만 읽음",
      "출처 = <b>스킴 + 호스트 + 포트</b>, 다르면 <b>CORS</b> 필요",
      "브라우저 동작은 대부분 <b>서버 응답 헤더</b>로 제어",
    ],
    practice: [
      { tag: "Django", text: "SESSION_COOKIE_HTTPONLY(기본 True), SESSION_COOKIE_SECURE, SESSION_COOKIE_SAMESITE='Lax', CSRF_COOKIE_SECURE를 운영에서 켜세요. React(app.)와 Django(api.)를 다른 서브도메인으로 둔다면 django-cors-headers의 CORS_ALLOWED_ORIGINS와 CORS_ALLOW_CREDENTIALS를 함께 설정해요." },
      { tag: "디버깅", text: "\"API는 200인데 화면에 안 나와요\" → DevTools Console에 CORS 에러가 있는지, Network 탭에서 OPTIONS(사전 요청)가 실패했는지 확인하세요. 서버는 응답했지만 브라우저가 JS에 넘겨주지 않은 경우예요." },
    ],
    tables: [{
      title: "브라우저 저장소 비교",
      head: ["", "쿠키", "localStorage", "sessionStorage"],
      rows: [
        ["서버로 자동 전송", "✅ (해당 도메인 요청마다)", "❌", "❌"],
        ["JS에서 읽기", "HttpOnly면 불가", "가능", "가능"],
        ["수명", "Expires·Max-Age까지", "지울 때까지", "탭을 닫을 때까지"],
        ["용량", "약 4KB", "약 5~10MB", "약 5MB"],
        ["주 용도", "세션 ID, CSRF 토큰", "UI 설정", "임시 상태"],
      ],
    }],
    terms: [
      ["렌더링 엔진", "HTML·CSS로 화면을 그리는 브라우저 구성 요소"],
      ["DOM", "HTML을 브라우저가 이해하는 트리 구조로 만든 것"],
      ["출처 (Origin)", "스킴 + 호스트 + 포트의 조합"],
      ["동일 출처 정책 (SOP)", "다른 출처의 응답을 JS가 읽지 못하게 하는 브라우저 규칙"],
      ["DevTools", "브라우저 개발자 도구"],
    ],
  },

  /* ---------- 1-7 프론트엔드 기초 ---------- */
  {
    id: "frontend", file: "ch1/07-frontend.html",
    title: "프론트엔드 기초: HTML · CSS · JavaScript",
    summary: "백엔드 개발자가 알아야 할 만큼의 프론트엔드. 구조(HTML)·모양(CSS)·동작(JS)과 서버 렌더링 vs SPA",
    analogy: {
      icon: "🏗️", title: "건물의 골조 · 인테리어 · 전기 설비",
      text: [
        "<b>HTML</b>은 골조(방이 몇 개, 문은 어디), <b>CSS</b>는 인테리어(색·배치), <b>JavaScript</b>는 전기 설비(스위치를 누르면 불이 켜짐)예요.",
        "백엔드는 이 건물에 <b>물과 가스(데이터)</b>를 공급해요. 배관 규격(API)을 맞추려면 건물 구조를 어느 정도 알아야 해요.",
      ],
    },
    scene: {
      nodes: [
        { id: "html", kind: "box", label: "HTML: <form> <input name=\"email\">", x: 30, y: 30, w: 290, h: 40, color: "orange" },
        { id: "css", kind: "box", label: "CSS: .btn { color: … }", x: 30, y: 90, w: 290, h: 40, color: "blue" },
        { id: "js", kind: "box", label: "JS: fetch('/api/…').then(render)", x: 30, y: 150, w: 290, h: 40, color: "green" },
        { id: "br", icon: "🌐", label: "브라우저 화면", x: 170, y: 280, size: 54 },
        { id: "ssr", icon: "🐍", label: "Django 템플릿 (서버 렌더링)", x: 620, y: 80, size: 50 },
        { id: "api", icon: "🐍", label: "Django REST API", x: 620, y: 270, size: 50, hidden: true },
      ],
      links: [{ id: "a", from: "br", to: "ssr" }, { id: "b", from: "br", to: "api", hidden: true }],
    },
    steps: [
      { title: "HTML: 구조와 의미", text: "HTML은 <b>내용의 구조</b>예요. 특히 <b>form</b>은 백엔드와 직결돼요: <code>&lt;input name=\"email\"&gt;</code>의 name이 서버가 받는 <b>필드 이름</b>(request.POST['email'])이 돼요.",
        do: [{ hl: "html" }] },
      { title: "CSS: 모양", text: "CSS는 색·크기·배치를 정해요. 백엔드가 직접 쓸 일은 적지만, <b>정적 파일</b>로 서빙·캐시·버전 관리(파일명 해시)를 하는 건 백엔드·인프라의 일이에요.",
        do: [{ hl: "css" }] },
      { title: "서버 렌더링 (MPA)", text: "<b>Django 템플릿</b>처럼 서버가 데이터를 채운 <b>완성된 HTML</b>을 보내는 방식이에요. 첫 화면이 빠르고 SEO에 유리해요. 폼 제출 → 서버 처리 → 새 페이지.",
        do: [{ move: [{ path: "br ssr", label: "GET /orders/", color: "blue" }, { path: "ssr br", label: "완성된 HTML", color: "orange", delay: 1100 }] }] },
      { title: "JS와 SPA", text: "<b>React 같은 SPA</b>는 빈 HTML + 큰 JS를 먼저 받고, JS가 <b>API에서 JSON</b>을 받아 화면을 그려요. 화면 전환이 부드럽지만 API 설계·CORS·인증 방식이 중요해져요.",
        do: [{ hl: "js" }, { show: "api b" }, { move: [{ path: "br api", label: "fetch", color: "green" }, { path: "api br", label: "JSON", color: "green", delay: 1100 }] }] },
      { title: "섞어 쓰기", text: "요즘은 <b>Next.js의 SSR</b>(서버에서 React를 먼저 그림)처럼 둘을 섞거나, Django 템플릿 + <b>htmx</b>로 일부만 동적으로 바꾸기도 해요. 백엔드는 HTML과 JSON 중 무엇을 줄지 결정해요.",
        do: [{ note: { id: "n1", x: 620, y: 165, text: "HTML을 줄까, JSON을 줄까", color: "purple" } }] },
    ],
    explain: [
      "<b>프론트엔드 기초(Frontend Basics)</b>: 백엔드 개발자가 알아야 할 범위는 ① HTML 폼과 입력 이름(서버 필드와 1:1) ② 정적 파일(CSS·JS·이미지) 배포·캐시 ③ JS가 API를 호출하는 방식(fetch, 인증 헤더, 에러 처리) ④ 렌더링 방식(SSR·SPA)과 그에 따른 백엔드 설계예요.",
      "<b>HTML</b>: 시맨틱 태그(header, main, article, form, button)로 의미를 표현. 폼의 <code>method</code>(GET/POST), <code>action</code>(보낼 URL), <code>enctype</code>(파일 업로드는 multipart/form-data), 그리고 Django 폼은 <code>{% csrf_token %}</code>이 필요해요. <b>CSS</b>: 선택자·박스 모델·Flexbox·Grid·반응형(미디어 쿼리). <b>JavaScript</b>: 브라우저에서 동작을 담당하고, 비동기(Promise·async/await)로 API를 호출해요.",
      "렌더링 방식과 백엔드: <b>MPA(서버 렌더링)</b>는 세션 쿠키·CSRF·템플릿 중심, <b>SPA</b>는 REST/GraphQL API·CORS·토큰 또는 쿠키 인증 중심, <b>SSR 프레임워크(Next.js)</b>는 프론트 서버가 다시 백엔드 API를 호출하는 구조(서버 간 인증 필요)가 돼요. 어떤 방식이든 <b>검증·권한은 백엔드</b>에서 최종 확인해요.",
    ],
    points: [
      "HTML = 구조, CSS = 모양, JS = 동작",
      "폼 <b>input name</b> = 서버가 받는 <b>필드 이름</b>",
      "<b>서버 렌더링</b>(완성 HTML) vs <b>SPA</b>(빈 HTML + JS + JSON API)",
      "어떤 방식이든 <b>검증·권한은 백엔드</b>에서",
    ],
    practice: [
      { tag: "Django", text: "Django 폼으로 렌더링하면 name·검증·에러 메시지가 자동으로 맞춰져요. 같은 검증을 DRF Serializer로 만들면 React 쪽에서도 같은 규칙을 재사용할 수 있고, 400 응답의 필드별 에러를 폼 아래에 그대로 표시할 수 있어요." },
      { tag: "React", text: "React에서 Django 세션 인증 API를 부를 땐 fetch(url, { credentials: 'include', headers: { 'X-CSRFToken': csrftoken } })처럼 쿠키 동봉과 CSRF 헤더가 필요해요. 토큰 인증이면 Authorization 헤더를 써요(챕터 7)." },
    ],
    tables: [{
      title: "렌더링 방식 비교",
      head: ["", "서버 렌더링 (Django 템플릿)", "SPA (React)", "SSR (Next.js)"],
      rows: [
        ["서버가 보내는 것", "완성된 HTML", "빈 HTML + JS, 이후 JSON", "첫 화면 HTML + JS"],
        ["첫 화면 속도", "빠름", "느릴 수 있음", "빠름"],
        ["화면 전환", "페이지 새로고침", "부드러움", "부드러움"],
        ["SEO", "유리", "불리 (보완 필요)", "유리"],
        ["백엔드 설계", "뷰 + 템플릿 + 세션", "REST/GraphQL API + CORS", "API + 서버 간 인증"],
      ],
    }],
    terms: [
      ["HTML", "웹 페이지의 구조를 표현하는 마크업 언어"],
      ["CSS", "웹 페이지의 모양을 정하는 스타일 언어"],
      ["SPA", "Single Page Application. JS가 화면을 그리는 웹앱"],
      ["SSR", "Server-Side Rendering. 서버에서 화면을 먼저 그려 보내는 방식"],
      ["정적 파일", "CSS·JS·이미지처럼 요청마다 바뀌지 않는 파일"],
    ],
  },
];
