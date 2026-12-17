/* 챕터 12. 실시간 통신 */
window.BOOK.chapters.find((c) => c.id === "ch12").concepts = [
  /* ---------- 12-1 실시간 데이터 개요 ---------- */
  {
    id: "realtime", file: "ch12/01-realtime.html",
    title: "실시간 데이터와 통신 방식",
    summary: "HTTP는 클라이언트가 물어야 답하는 구조. 서버가 먼저 알려 주기 위한 네 가지 방법: 폴링·롱 폴링·SSE·WebSocket",
    analogy: {
      icon: "📦", title: "택배 도착 확인",
      text: [
        "<b>폴링</b>: 5분마다 현관문을 열어 택배 왔나 확인. <b>롱 폴링</b>: 문 앞에서 택배 기사가 올 때까지 기다리다가 받으면 다시 기다림.",
        "<b>SSE</b>: 택배사가 문자로 '출발·도착'을 계속 알려 줌(한 방향). <b>WebSocket</b>: 기사와 전화를 연결해 두고 서로 언제든 말함(양방향).",
      ],
    },
    scene: {
      nodes: [
        { id: "c", icon: "🌐", label: "클라이언트", x: 80, y: 175, size: 50 },
        { id: "s", icon: "🐍", label: "서버", x: 720, y: 175, size: 50 },
        { id: "m1", kind: "box", label: "폴링: 주기적으로 계속 묻기", x: 200, y: 20, w: 400, h: 40, color: "gray" },
        { id: "m2", kind: "box", label: "롱 폴링: 묻고 답이 생길 때까지 대기", x: 200, y: 80, w: 400, h: 40, color: "orange" },
        { id: "m3", kind: "box", label: "SSE: 연결 하나로 서버 → 클라이언트 스트림", x: 200, y: 240, w: 400, h: 40, color: "green" },
        { id: "m4", kind: "box", label: "WebSocket: 연결 하나로 양방향", x: 200, y: 300, w: 400, h: 40, color: "purple" },
      ],
      links: [{ from: "c", to: "s" }],
    },
    steps: [
      { title: "HTTP의 기본 한계", text: "HTTP는 <b>클라이언트가 요청해야만</b> 서버가 응답해요. 새 채팅 메시지나 주문 상태 변경을 서버가 <b>먼저</b> 알려 줄 방법이 기본엔 없어요.",
        do: [{ move: [{ path: "c s", label: "요청", color: "blue" }, { path: "s c", label: "응답", color: "blue", delay: 700 }] }] },
      { title: "폴링", text: "가장 단순: <b>몇 초마다 물어보기</b>. 구현은 쉽지만 대부분 '변화 없음'인 요청이라 낭비가 크고, 간격만큼 지연돼요.",
        do: [{ hl: "m1" }, { move: [{ path: "c s", label: "새 거 있어?", color: "gray" }, { path: "c s", label: "새 거 있어?", color: "gray", delay: 600 }, { path: "c s", label: "새 거 있어?", color: "gray", delay: 1200 }] }] },
      { title: "롱 폴링", text: "요청을 보내면 서버가 <b>새 데이터가 생길 때까지 응답을 미뤄요</b>. 받으면 즉시 다시 요청. 빈 응답이 줄고 지연도 짧아요.",
        do: [{ hl: "m2" }] },
      { title: "SSE", text: "HTTP 연결 하나를 열어 두고 서버가 <b>이벤트를 계속 흘려보내요</b>. 서버 → 클라이언트 <b>한 방향</b>. 알림, 진행률, LLM 답변 스트리밍에 딱이에요.",
        do: [{ hl: "m3" }, { move: [{ path: "s c", label: "event 1", color: "green" }, { path: "s c", label: "event 2", color: "green", delay: 500 }, { path: "s c", label: "event 3", color: "green", delay: 1000 }] }] },
      { title: "WebSocket", text: "HTTP로 시작해 <b>업그레이드</b>한 뒤 하나의 TCP 연결로 <b>양방향</b> 메시지를 주고받아요. 채팅, 협업 편집, 게임에 써요.",
        do: [{ hl: "m4" }, { move: [{ path: "c s", label: "메시지", color: "purple" }, { path: "s c", label: "메시지", color: "purple", delay: 400 }] }] },
    ],
    explain: [
      "<b>실시간 데이터</b>는 발생 즉시(또는 거의 즉시) 사용자에게 전달돼야 하는 데이터예요: 채팅, 알림, 주문·배송 상태, 대시보드 지표, 주가, 공동 편집, 게임 상태, AI 응답 스트리밍, IoT 센서. 여기서 '실시간'은 보통 <b>소프트 실시간</b>(수십~수백 ms 지연 허용)을 뜻해요.",
      "<b>방식 비교</b>: (짧은) 폴링 = 단순·HTTP 그대로·캐시 가능하지만 낭비·지연 / 롱 폴링 = 호환성 최고·지연 짧음, 요청마다 HTTP 오버헤드 / <b>SSE</b>(Server-Sent Events) = 서버→클라이언트 단방향 텍스트 스트림, 자동 재연결, HTTP 그대로라 프록시·인증 친화적 / <b>WebSocket</b> = 양방향·저지연·바이너리 가능, 별도 프로토콜이라 프록시·로드 밸런서 설정과 상태 관리 필요. 그 밖에 WebTransport(HTTP/3 기반), WebRTC(P2P 음성·영상), MQTT(IoT), 모바일 푸시(FCM·APNs, 앱이 꺼져 있을 때)도 있어요.",
      "<b>고르는 기준</b>: 업데이트가 드물고 몇 초 지연 괜찮음 → 폴링 / 서버가 알려 주기만 하면 됨 → <b>SSE</b> / 클라이언트도 자주 보냄(채팅 입력, 커서 위치) → <b>WebSocket</b> / 오래된 환경·방화벽 제약 → 롱 폴링. 그리고 어떤 방식이든 서버 여러 대로 확장할 때 <b>Pub/Sub 백플레인</b>(Redis 등)이 필요해요(12-5).",
    ],
    points: [
      "HTTP는 <b>클라이언트가 물어야 답함</b> → 서버 푸시엔 별도 방법",
      "<b>폴링</b>: 단순·낭비 / <b>롱 폴링</b>: 생길 때까지 대기",
      "<b>SSE</b>: 서버 → 클라이언트 <b>단방향</b> 스트림 (알림·LLM 스트리밍)",
      "<b>WebSocket</b>: <b>양방향</b> 저지연 (채팅·협업·게임)",
      "기준: 지연 허용치 · 방향 · 빈도 · 인프라 제약",
    ],
    practice: [
      { tag: "React", text: "업무 시스템의 '처리 중 → 완료' 상태처럼 몇 초 지연이 괜찮다면 TanStack Query의 refetchInterval(예: 5000)로 폴링하는 게 가장 단순하고 안정적이에요. 탭이 비활성일 때는 refetchIntervalInBackground: false로 요청을 멈춰 낭비를 줄여요." },
      { tag: "AWS", text: "AWS에서 관리형으로 실시간을 붙이는 방법: API Gateway WebSocket API(연결 관리 + Lambda), AppSync(GraphQL Subscription), IoT Core(MQTT). 직접 운영한다면 ALB는 WebSocket을 지원하니 ECS 서비스로 띄우면 돼요." },
    ],
    tables: [{
      title: "실시간 통신 방식 비교",
      head: ["", "폴링", "롱 폴링", "SSE", "WebSocket"],
      rows: [
        ["방향", "클→서 요청", "클→서 요청 (서버가 대기)", "서→클 단방향", "양방향"],
        ["연결", "요청마다 새로", "요청마다 새로", "하나 유지 (HTTP)", "하나 유지 (업그레이드)"],
        ["지연", "간격만큼", "짧음", "짧음", "매우 짧음"],
        ["오버헤드", "큼", "중간", "작음", "가장 작음"],
        ["재연결", "해당 없음", "직접 구현", "브라우저 자동", "직접 구현"],
        ["대표 용도", "드문 상태 확인", "레거시·제약 환경", "알림·진행률·LLM", "채팅·협업·게임"],
      ],
    }],
    terms: [
      ["실시간 데이터", "발생 즉시 전달돼야 하는 데이터"],
      ["폴링", "주기적으로 서버에 변화를 묻는 방식"],
      ["롱 폴링", "새 데이터가 생길 때까지 응답을 미루는 폴링"],
      ["SSE", "HTTP로 서버가 이벤트를 계속 보내는 단방향 스트림"],
      ["WebSocket", "하나의 연결로 양방향 메시지를 주고받는 프로토콜"],
      ["서버 푸시", "서버가 먼저 클라이언트에 데이터를 보내는 것"],
    ],
  },

  /* ---------- 12-2 롱 폴링 ---------- */
  {
    id: "long-polling", file: "ch12/02-long-polling.html",
    title: "롱 폴링",
    summary: "요청을 받아 두고 새 데이터가 생기면 그때 응답한다. 어디서나 동작하는 가장 호환성 높은 서버 푸시 흉내",
    analogy: {
      icon: "☎️", title: "고객센터 대기",
      text: [
        "전화를 걸면 상담원이 '<b>답이 나오면 바로 말씀드릴게요, 끊지 말고 기다려 주세요</b>' 해요. 답이 나오면 알려 주고 전화가 끊겨요.",
        "손님은 <b>바로 다시 전화</b>를 걸어 다음 소식을 기다려요. 너무 오래 기다리면 일단 끊고(타임아웃) 다시 걸어요.",
      ],
    },
    scene: {
      nodes: [
        { id: "c", icon: "🌐", label: "클라이언트", x: 90, y: 175, size: 50 },
        { id: "s", icon: "🐍", label: "서버", x: 450, y: 175, size: 52 },
        { id: "ev", icon: "🔔", label: "새 메시지 발생", x: 700, y: 175, size: 44 },
        { id: "hold", kind: "box", label: "응답 보류 중… (최대 30초)", x: 330, y: 50, w: 240, h: 40, color: "orange", hidden: true },
        { id: "cur", kind: "box", label: "GET /messages?after=1042", x: 60, y: 290, w: 260, h: 36, color: "blue", hidden: true },
      ],
      links: [{ from: "c", to: "s" }, { from: "ev", to: "s", dashed: true }],
    },
    steps: [
      { title: "요청을 보낸다", text: "클라이언트가 '<b>마지막으로 받은 ID 이후</b>'의 새 데이터를 요청해요.",
        do: [{ show: "cur" }, { move: { path: "c s", label: "GET ?after=1042", color: "blue" } }] },
      { title: "서버는 기다린다", text: "새 데이터가 없으면 서버는 <b>바로 빈 응답을 주지 않고</b> 연결을 붙잡은 채 기다려요.",
        do: [{ show: "hold" }, { hl: "hold" }] },
      { title: "이벤트가 생기면 즉시 응답", text: "새 메시지가 생기는 순간 보류 중이던 요청에 <b>바로 응답</b>해요. 폴링보다 지연이 훨씬 짧아요.",
        do: [{ move: [{ path: "ev s", label: "msg 1043", color: "green" }, { path: "s c", label: "200 [1043]", color: "green", delay: 700 }] }, { hide: "hold" }] },
      { title: "곧바로 다시 요청", text: "응답을 받으면 클라이언트는 <b>즉시 다음 요청</b>을 보내요(after=1043). 이 반복이 연속적인 푸시처럼 보여요.",
        do: [{ move: { path: "c s", label: "GET ?after=1043", color: "blue" } }, { show: "hold" }] },
      { title: "타임아웃과 비용", text: "아무 일 없으면 약 30초 뒤 빈 응답(204)을 주고 다시 요청해요. 요청마다 HTTP 헤더·인증 비용이 들고, <b>대기 중인 연결이 서버 워커를 점유</b>하지 않게 비동기 서버가 필요해요.",
        do: [{ note: { id: "n1", x: 450, y: 260, text: "동기 워커면 대기 연결이 워커를 묶음", color: "red" } }] },
    ],
    explain: [
      "<b>롱 폴링</b>(Comet의 한 형태)은 클라이언트 요청을 서버가 즉시 응답하지 않고 새 데이터가 생기거나 타임아웃될 때까지 열어 두는 기법이에요. 장점: 모든 브라우저·프록시·방화벽에서 동작(평범한 HTTP), 구현 개념이 쉬움, 서버 푸시와 비슷한 지연. 단점: 메시지마다 요청·응답 왕복과 헤더 오버헤드, 메시지가 빈번하면 비효율, 순서·유실 관리 필요(커서), 서버가 많은 대기 연결을 감당해야 함.",
      "<b>구현 포인트</b>: 커서(마지막 메시지 ID·타임스탬프)로 <b>유실·중복 방지</b>, 타임아웃은 프록시·로드 밸런서의 유휴 타임아웃(ALB 기본 60초)보다 짧게, 응답 직후 재요청 + 오류 시 백오프, 서버는 <b>비동기 I/O</b>(asyncio, Node)로 대기 연결을 싸게 유지, 여러 서버라면 이벤트 알림을 Redis Pub/Sub 등으로 공유.",
      "오늘날 새로 만든다면 대부분 SSE나 WebSocket을 쓰지만, 롱 폴링은 <b>WebSocket이 막힌 기업망</b>의 폴백(Socket.IO·SignalR이 자동으로 사용), 텔레그램 Bot API의 getUpdates, 간단한 사내 도구처럼 여전히 쓰여요.",
    ],
    points: [
      "롱 폴링 = <b>새 데이터가 생길 때까지 응답 보류</b>",
      "받으면 <b>즉시 재요청</b> → 푸시처럼 보임",
      "<b>커서</b>(after=ID)로 유실·중복 방지",
      "타임아웃은 <b>LB 유휴 시간보다 짧게</b>, 비동기 서버 필요",
      "WebSocket이 막힌 환경의 <b>폴백</b>",
    ],
    practice: [
      { tag: "Django", text: "Gunicorn sync 워커로 롱 폴링을 구현하면 대기 중인 요청 하나가 워커 하나를 30초씩 점유해 금방 서버가 멈춰요. Django async 뷰(async def) + Uvicorn(ASGI)에서 asyncio.wait_for로 이벤트를 기다리거나, 아예 SSE·WebSocket(Channels)을 쓰는 게 안전해요." },
      { tag: "AWS", text: "ALB 뒤에서 롱 폴링을 쓰면 ALB 유휴 타임아웃(기본 60초)보다 서버 대기 시간을 짧게(예: 25~30초) 잡아야 504 없이 정상 빈 응답이 나가요. SQS의 ReceiveMessage WaitTimeSeconds=20도 같은 롱 폴링 개념이에요." },
    ],
    tables: [{
      title: "폴링 vs 롱 폴링",
      head: ["", "폴링", "롱 폴링"],
      rows: [
        ["응답 시점", "즉시 (대부분 빈 응답)", "데이터가 생기거나 타임아웃"],
        ["지연", "평균 간격의 절반", "거의 즉시"],
        ["불필요한 요청", "많음", "적음"],
        ["서버 부담", "요청 처리 수", "대기 연결 수 (비동기 필요)"],
      ],
    }],
    terms: [
      ["롱 폴링", "데이터가 생길 때까지 응답을 보류하는 요청 방식"],
      ["Comet", "HTTP로 서버 푸시를 흉내 내는 기법들의 총칭"],
      ["커서", "마지막으로 받은 위치를 나타내는 값 (ID·시각)"],
      ["유휴 타임아웃", "데이터가 오가지 않을 때 연결을 끊는 시간"],
      ["폴백", "선호 방식이 안 될 때 쓰는 대체 방식"],
    ],
  },

  /* ---------- 12-3 SSE ---------- */
  {
    id: "sse", file: "ch12/03-sse.html",
    title: "Server-Sent Events (SSE)",
    summary: "HTTP 응답을 끝내지 않고 이벤트를 계속 흘려보낸다. 단방향이지만 단순하고, 자동 재연결과 이어받기가 내장돼 있다",
    analogy: {
      icon: "📻", title: "라디오 방송",
      text: [
        "라디오를 한 번 켜 두면 방송국이 <b>계속 소식을 보내요</b>. 청취자는 듣기만 해요(단방향).",
        "잠깐 신호가 끊기면 라디오가 <b>알아서 다시 잡고</b>, '마지막으로 들은 뉴스 번호'를 알려 주면 놓친 부분부터 다시 들을 수 있어요.",
      ],
    },
    scene: {
      nodes: [
        { id: "b", icon: "🌐", label: "브라우저 (EventSource)", x: 100, y: 175, size: 50 },
        { id: "s", icon: "🐍", label: "서버", x: 680, y: 175, size: 52 },
        { id: "h", kind: "box", label: "Content-Type: text/event-stream", x: 250, y: 30, w: 300, h: 36, color: "gray" },
        { id: "fmt", kind: "box", label: "id: 7\\nevent: progress\\ndata: {\"pct\": 70}\\n\\n", x: 230, y: 290, w: 340, h: 40, color: "green", hidden: true },
        { id: "re", kind: "box", label: "재연결 시 Last-Event-ID: 7", x: 260, y: 90, w: 280, h: 36, color: "orange", hidden: true },
      ],
      links: [{ from: "b", to: "s" }],
    },
    steps: [
      { title: "평범한 GET으로 시작", text: "브라우저가 <code>new EventSource('/events')</code>로 GET을 보내면 서버가 <b>text/event-stream</b>으로 응답하고 연결을 <b>닫지 않아요</b>.",
        do: [{ hl: "h" }, { move: { path: "b s", label: "GET /events", color: "blue" } }] },
      { title: "이벤트를 계속 보낸다", text: "서버는 생길 때마다 <code>data: …</code> 줄과 빈 줄로 이벤트를 흘려보내요. 브라우저는 onmessage로 하나씩 받아요.",
        do: [{ show: "fmt" }, { move: [{ path: "s b", label: "progress 30%", color: "green" }, { path: "s b", label: "progress 70%", color: "green", delay: 500 }, { path: "s b", label: "done", color: "green", delay: 1000 }] }] },
      { title: "단순한 텍스트 형식", text: "필드는 <b>id, event, data, retry</b> 뿐이에요. event로 이벤트 종류를 나누고, id로 순번을 매겨요.",
        do: [{ hl: "fmt" }] },
      { title: "자동 재연결과 이어받기", text: "연결이 끊기면 브라우저가 <b>자동으로 재연결</b>하고 <b>Last-Event-ID</b> 헤더로 마지막 id를 보내요. 서버는 그 다음부터 보내 주면 돼요.",
        do: [{ show: "re" }, { move: { path: "b s", label: "Last-Event-ID: 7", color: "orange" } }] },
      { title: "LLM 스트리밍의 표준", text: "ChatGPT·Claude API가 토큰을 한 글자씩 보내는 방식이 바로 SSE예요. 단방향이면 충분하고, HTTP 그대로라 <b>인증·프록시·HTTP/2</b>와 잘 맞아요.",
        do: [{ note: { id: "n1", x: 400, y: 220, text: "LLM 답변 스트리밍 = SSE", color: "purple" } }] },
    ],
    explain: [
      "<b>SSE</b>(Server-Sent Events, HTML 표준)는 서버가 하나의 HTTP 응답을 통해 이벤트를 연속으로 보내는 단방향 스트리밍이에요. 브라우저 API는 <b>EventSource</b>. 형식: UTF-8 텍스트, 줄 단위 필드(<code>data:</code> 여러 줄 가능, <code>event:</code> 이벤트 이름, <code>id:</code> 이벤트 ID, <code>retry:</code> 재연결 간격 ms), 빈 줄로 이벤트 구분, <code>:</code>로 시작하는 줄은 주석(하트비트로 사용).",
      "<b>장점</b>: 평범한 HTTP(쿠키·인증 헤더·CORS·프록시·HTTP/2 멀티플렉싱 그대로), 자동 재연결과 Last-Event-ID 이어받기, 구현이 매우 단순, 방화벽 친화적. <b>제약</b>: 단방향(클라이언트→서버는 일반 POST로), 텍스트만(바이너리는 Base64), HTTP/1.1에서는 도메인당 연결 수 제한(브라우저당 6개, 탭 여러 개면 문제 → HTTP/2로 해결), EventSource는 커스텀 헤더를 못 넣음(Authorization이 필요하면 쿠키 인증이나 fetch 스트림 사용).",
      "<b>운영 팁</b>: 프록시 버퍼링 끄기(Nginx proxy_buffering off 또는 X-Accel-Buffering: no 헤더), 압축이 스트림을 지연시키지 않게 주의, 15~30초마다 주석 하트비트로 유휴 타임아웃 방지, Cache-Control: no-cache. LLM API 클라이언트는 EventSource 대신 <b>fetch + ReadableStream</b>으로 SSE를 직접 파싱하는 경우가 많아요(POST 요청·헤더가 필요해서).",
    ],
    points: [
      "SSE = <b>text/event-stream</b>으로 이벤트를 계속 보내는 <b>단방향</b> HTTP",
      "필드: <b>data · event · id · retry</b>, 빈 줄로 구분",
      "브라우저 <b>자동 재연결</b> + <b>Last-Event-ID</b> 이어받기",
      "HTTP 그대로 → 인증·프록시·HTTP/2 친화적",
      "<b>LLM 스트리밍·알림·진행률</b>, 프록시 <b>버퍼링 끄기</b>",
    ],
    practice: [
      { tag: "Django", text: "Django 4.2+ async 뷰에서 StreamingHttpResponse(async_generator(), content_type='text/event-stream')로 SSE를 보낼 수 있어요(ASGI 서버 필요). 각 이벤트는 f\"id: {i}\\ndata: {json.dumps(payload)}\\n\\n\" 형식으로 yield하고, 응답에 X-Accel-Buffering: no를 붙여 Nginx가 모아서 보내지 않게 하세요." },
      { tag: "React", text: "React에서는 useEffect 안에서 const es = new EventSource('/api/jobs/42/events'); es.addEventListener('progress', e => setPct(JSON.parse(e.data).pct)); return () => es.close();처럼 쓰고, 언마운트 시 반드시 close()하세요. LLM 응답처럼 POST가 필요하면 fetch의 response.body.getReader()로 스트림을 읽어요." },
    ],
    tables: [{
      title: "SSE 이벤트 필드",
      head: ["필드", "의미", "예"],
      rows: [
        ["data", "이벤트 내용 (여러 줄 가능)", "data: {\"pct\": 70}"],
        ["event", "이벤트 이름 (addEventListener로 구분)", "event: progress"],
        ["id", "이벤트 ID (재연결 시 이어받기)", "id: 7"],
        ["retry", "재연결 대기 시간(ms)", "retry: 3000"],
        [": 주석", "무시됨 (하트비트)", ": ping"],
      ],
    }, {
      title: "SSE vs WebSocket",
      head: ["", "SSE", "WebSocket"],
      rows: [["방향", "서버 → 클라이언트", "양방향"], ["프로토콜", "HTTP", "ws:// (HTTP 업그레이드)"], ["데이터", "텍스트", "텍스트 + 바이너리"], ["재연결", "자동 + 이어받기", "직접 구현"], ["적합", "알림·진행률·LLM", "채팅·협업·게임"]],
    }],
    terms: [
      ["SSE", "HTTP로 서버 이벤트를 연속 전송하는 표준"],
      ["EventSource", "브라우저의 SSE 클라이언트 API"],
      ["text/event-stream", "SSE 응답의 미디어 타입"],
      ["Last-Event-ID", "재연결 시 마지막으로 받은 이벤트 ID를 알리는 헤더"],
      ["하트비트", "연결 유지를 위해 주기적으로 보내는 작은 메시지"],
      ["프록시 버퍼링", "프록시가 응답을 모았다가 보내는 동작 (스트림 지연 원인)"],
    ],
  },

  /* ---------- 12-4 WebSocket ---------- */
  {
    id: "websockets", file: "ch12/04-websockets.html",
    title: "WebSocket",
    summary: "HTTP로 악수한 뒤 프로토콜을 바꿔, 하나의 연결로 양쪽이 언제든 메시지를 보낸다. 상태를 가진 연결을 관리해야 한다",
    analogy: {
      icon: "📞", title: "전화 연결",
      text: [
        "편지(HTTP)는 보낼 때마다 봉투·주소를 써야 해요. <b>전화</b>는 한 번 연결하면 양쪽이 <b>언제든 바로</b> 말할 수 있어요.",
        "대신 통화 중인 회선을 계속 붙잡고 있어서, 교환원(서버)은 <b>누가 누구와 통화 중인지</b> 관리해야 해요.",
      ],
    },
    scene: {
      nodes: [
        { id: "c", icon: "🌐", label: "브라우저", x: 100, y: 175, size: 50 },
        { id: "s", icon: "🐍", label: "서버 (ASGI)", x: 680, y: 175, size: 52 },
        { id: "up", kind: "box", label: "GET /ws  Upgrade: websocket", x: 250, y: 30, w: 300, h: 36, color: "blue" },
        { id: "ok", kind: "box", label: "101 Switching Protocols", x: 250, y: 80, w: 300, h: 36, color: "green", hidden: true },
        { id: "fr", kind: "box", label: "프레임: 텍스트 · 바이너리 · ping/pong · close", x: 210, y: 290, w: 380, h: 40, color: "purple", hidden: true },
      ],
      links: [{ from: "c", to: "s" }],
    },
    steps: [
      { title: "HTTP로 악수", text: "클라이언트가 <b>Upgrade: websocket</b> 헤더가 붙은 GET을 보내요. 처음은 평범한 HTTP라 인증 쿠키·Origin 확인을 여기서 해요.",
        do: [{ hl: "up" }, { move: { path: "c s", label: "Upgrade 요청", color: "blue" } }] },
      { title: "101로 프로토콜 전환", text: "서버가 <b>101 Switching Protocols</b>로 답하면, 같은 TCP 연결이 이제 WebSocket 연결이 돼요.",
        do: [{ show: "ok" }, { move: { path: "s c", label: "101", color: "green" } }] },
      { title: "양방향 메시지", text: "이제 양쪽이 <b>언제든</b> 작은 <b>프레임</b>으로 메시지를 보내요. 요청-응답 짝이 없고 헤더 오버헤드도 몇 바이트예요.",
        do: [{ show: "fr" }, { move: [{ path: "c s", label: "입력 중…", color: "purple" }, { path: "s c", label: "새 메시지", color: "purple", delay: 300 }, { path: "c s", label: "전송", color: "purple", delay: 700 }, { path: "s c", label: "읽음", color: "purple", delay: 1000 }] }] },
      { title: "연결 유지와 재연결", text: "<b>ping/pong</b>으로 살아 있는지 확인하고, 끊기면 클라이언트가 <b>지수 백오프로 재연결</b>해요. 재연결 후 놓친 메시지는 직접 다시 받아야 해요.",
        do: [{ note: { id: "n1", x: 400, y: 230, text: "ping/pong · 백오프 재연결 · 누락 보충", color: "orange" } }] },
      { title: "상태를 가진 연결", text: "연결이 서버 메모리에 <b>계속 붙어 있어서</b> 서버 수평 확장·배포 시 연결 이동·인증 만료 처리를 신경 써야 해요. 메시지 형식(type 필드)과 인가도 직접 설계해요.",
        do: [{ clearNotes: true }, { hl: "s" }, { note: { id: "n2", x: 400, y: 230, text: "상태 있는 연결 → 확장·배포 설계 필요", color: "red" } }] },
    ],
    explain: [
      "<b>WebSocket</b>(RFC 6455)은 단일 TCP 연결 위에서 전이중(full-duplex) 통신을 제공하는 프로토콜이에요. URL은 ws://(평문)·<b>wss://</b>(TLS, 항상 이것). 핸드셰이크: HTTP/1.1 GET + Connection: Upgrade, Upgrade: websocket, Sec-WebSocket-Key → 101 + Sec-WebSocket-Accept. 이후 프레임 단위 통신: 텍스트·바이너리 데이터 프레임, 제어 프레임(ping, pong, close + 종료 코드). 서브프로토콜(Sec-WebSocket-Protocol)로 메시지 규약을 협상할 수 있어요(STOMP, GraphQL over WebSocket).",
      "<b>보안</b>: 반드시 wss, 핸드셰이크에서 <b>Origin 검사</b>(CSWSH: 다른 사이트가 사용자 쿠키로 WebSocket을 여는 공격 방지), 인증(쿠키 세션 또는 연결 직후 첫 메시지로 토큰 전송, URL 쿼리 토큰은 로그에 남으니 짧은 일회용으로), 메시지마다 인가 확인(이 방에 보낼 권한?), 메시지 크기·속도 제한, 입력 검증. 브라우저 WebSocket API는 커스텀 헤더를 못 넣는다는 점에 유의해요.",
      "<b>운영</b>: 연결 수만큼 메모리·파일 디스크립터 사용(비동기 서버 필수), 로드 밸런서 유휴 타임아웃(ALB 기본 60초) 안에 ping, 배포 시 연결이 끊기므로 클라이언트 재연결 로직 필수, 여러 서버 간 메시지 전달은 Pub/Sub 백플레인(12-5). 라이브러리: Socket.IO(재연결·방·폴백 내장, 자체 프로토콜이라 순수 WebSocket과 호환 안 됨), Django Channels, FastAPI WebSocket, ws(Node), SignalR(.NET).",
    ],
    points: [
      "WebSocket = HTTP <b>Upgrade → 101</b> 후 <b>양방향 프레임</b> 통신",
      "항상 <b>wss://</b>, 핸드셰이크에서 <b>Origin 검사·인증</b>",
      "<b>ping/pong</b>, 끊기면 <b>백오프 재연결 + 누락 보충</b>",
      "<b>상태 있는 연결</b> → 비동기 서버, LB 타임아웃, 배포 시 재연결",
      "메시지별 <b>인가·크기·속도 제한</b>",
    ],
    practice: [
      { tag: "Django", text: "Django Channels: AsyncWebsocketConsumer의 connect()에서 self.scope['user']로 인증을 확인하고(AuthMiddlewareStack), 권한이 없으면 await self.close(). receive()에서 받은 JSON은 type 필드로 분기하고, 반드시 Daphne·Uvicorn 같은 ASGI 서버로 띄워요. AllowedHostsOriginValidator로 Origin 검사도 켜세요." },
      { tag: "React", text: "React에서 WebSocket은 컴포넌트마다 열지 말고 앱 전체에서 하나의 연결을 Context나 전역 스토어로 공유하세요. onclose에서 지수 백오프(1s, 2s, 4s… 최대 30s)로 재연결하고, 재연결 후 '마지막 메시지 ID 이후'를 REST로 받아 빈틈을 메워요." },
    ],
    tables: [{
      title: "WebSocket 핸드셰이크",
      head: ["방향", "주요 헤더"],
      rows: [
        ["클라이언트 → 서버", "GET /ws, Connection: Upgrade, Upgrade: websocket, Sec-WebSocket-Key, Origin"],
        ["서버 → 클라이언트", "101 Switching Protocols, Sec-WebSocket-Accept"],
      ],
    }, {
      title: "WebSocket 보안 체크리스트",
      head: ["항목", "할 일"],
      rows: [["전송", "wss:// (TLS)만 사용"], ["Origin", "핸드셰이크에서 허용 출처 검사 (CSWSH 방지)"], ["인증", "세션 쿠키 또는 연결 직후 토큰 메시지"], ["인가", "메시지·채널마다 권한 확인"], ["제한", "메시지 크기·빈도·연결 수 제한"]],
    }],
    terms: [
      ["WebSocket", "단일 연결 위 양방향 통신 프로토콜"],
      ["Upgrade", "HTTP 연결을 다른 프로토콜로 전환하는 메커니즘"],
      ["101 Switching Protocols", "프로토콜 전환을 승인하는 응답 코드"],
      ["프레임", "WebSocket 메시지의 전송 단위"],
      ["ping/pong", "연결 생존 확인용 제어 프레임"],
      ["CSWSH", "다른 사이트에서 사용자 권한으로 WebSocket을 여는 공격"],
    ],
  },

  /* ---------- 12-5 실시간 확장 ---------- */
  {
    id: "realtime-scaling", file: "ch12/05-realtime-scaling.html",
    title: "실시간 서비스 확장하기",
    summary: "연결은 서버마다 흩어져 있다. Pub/Sub 백플레인으로 모든 서버에 메시지를 퍼뜨리고, 진실은 DB에 둔다",
    analogy: {
      icon: "📢", title: "건물마다 있는 방송실",
      text: [
        "학생들이 여러 건물(서버)에 흩어져 있어요. A동 방송실에서만 방송하면 <b>B동 학생은 못 들어요</b>.",
        "그래서 모든 방송실을 <b>중앙 방송망(Pub/Sub)</b>으로 연결해, 한 곳에서 말하면 모든 건물에 동시에 나가게 해요.",
      ],
    },
    scene: {
      nodes: [
        { id: "u1", icon: "🧑", label: "철수", x: 60, y: 80, size: 40 },
        { id: "u2", icon: "👩", label: "영희", x: 60, y: 270, size: 40 },
        { id: "lb", icon: "⚖️", label: "로드 밸런서", x: 180, y: 175, size: 42 },
        { id: "s1", kind: "box", label: "서버 A (철수 연결)", x: 280, y: 60, w: 180, h: 46, color: "blue" },
        { id: "s2", kind: "box", label: "서버 B (영희 연결)", x: 280, y: 250, w: 180, h: 46, color: "blue" },
        { id: "ps", icon: "🟥", label: "Redis Pub/Sub (백플레인)", x: 620, y: 175, size: 50 },
        { id: "db", kind: "box", label: "DB: 메시지 영구 저장 (진실의 원천)", x: 520, y: 290, w: 270, h: 40, color: "green", hidden: true },
      ],
      links: [{ from: "u1", to: "lb" }, { from: "u2", to: "lb" }, { from: "lb", to: "s1" }, { from: "lb", to: "s2" }, { from: "s1", to: "ps" }, { from: "s2", to: "ps" }],
    },
    steps: [
      { title: "연결은 서버마다 흩어진다", text: "철수는 서버 A, 영희는 서버 B에 WebSocket이 연결돼 있어요. 서버 A는 <b>영희의 연결을 모르기</b> 때문에 직접 보낼 수 없어요.",
        do: [{ hl: "s1 s2" }, { move: { path: "u1 lb s1", label: "영희에게 메시지", color: "blue" } }] },
      { title: "백플레인으로 발행", text: "서버 A는 메시지를 <b>Redis Pub/Sub 채널</b>(room:42)에 발행해요.",
        do: [{ move: { path: "s1 ps", label: "PUBLISH room:42", color: "red" } }] },
      { title: "모든 서버가 받아 전달", text: "그 채널을 <b>구독 중인 모든 서버</b>가 메시지를 받고, 자기에게 연결된 해당 방 사용자들에게 보내요.",
        do: [{ move: { path: "ps s2 lb u2", label: "전달", color: "green" } }] },
      { title: "진실은 DB에", text: "Pub/Sub는 <b>전달만</b> 하고 저장하지 않아요(그 순간 없던 서버·사용자는 놓침). 메시지는 <b>DB에 먼저 저장</b>하고, 재연결한 사용자는 DB에서 놓친 것을 받아요.",
        do: [{ show: "db" }, { hl: "db" }] },
      { title: "연결 수를 위한 설계", text: "연결이 많아지면 실시간 전용 서버를 따로 두고, 스티키 세션 없이도 동작하게, 배포 시 <b>천천히 연결을 옮기고</b>, 연결 수·메시지 지연을 모니터링해요. 관리형 서비스(API Gateway WebSocket, Pusher, Ably)도 선택지예요.",
        do: [{ note: { id: "n1", x: 380, y: 310, text: "연결 수 · 지연 모니터링", color: "purple" } }] },
    ],
    explain: [
      "<b>문제</b>: WebSocket·SSE 연결은 특정 서버 프로세스에 붙어 있어요. 서버가 여러 대면 이벤트가 발생한 서버와 수신자의 연결이 있는 서버가 달라요. <b>해결</b>: 모든 서버가 공유하는 <b>Pub/Sub 백플레인</b>(Redis Pub/Sub·Streams, NATS, Kafka, Postgres LISTEN/NOTIFY)에 발행하고, 각 서버가 구독해 자기 연결로 전달. Django Channels의 <b>channel layer</b>(channels_redis), Socket.IO의 Redis 어댑터, SignalR의 Redis 백플레인이 모두 이 구조예요.",
      "<b>설계 원칙</b>: 영구 데이터는 DB가 원천(Pub/Sub는 최대 한 번·비보관), 메시지에 ID·순번을 붙여 재연결 시 '마지막 ID 이후'를 조회(누락 보충), 메시지는 멱등하게 반영(중복 수신 가능), 방·사용자별 채널 설계(그룹), 팬아웃 비용(구독자 1만 명 채널 = 메시지 1개당 전송 1만 번), 프레즌스(온라인 상태)는 TTL 있는 Redis 키로.",
      "<b>운영</b>: 연결 수 한계(서버당 수만 개는 비동기 서버로 가능, 파일 디스크립터·메모리 조정), 로드 밸런서의 WebSocket 지원·유휴 타임아웃, 배포 시 연결 드레이닝과 클라이언트 재연결 폭주 방지(지터 있는 백오프), 인증 토큰 만료 시 연결 재인증, 지표: 활성 연결 수, 초당 메시지, 전달 지연, 재연결 빈도. 실시간 기능이 핵심이 아니라면 관리형(API Gateway WebSocket API, AppSync, Ably, Pusher)으로 운영 부담을 줄일 수 있어요.",
    ],
    points: [
      "연결은 서버마다 흩어짐 → <b>Pub/Sub 백플레인</b>으로 모든 서버에 전달",
      "Django Channels <b>channel layer</b> = Redis 백플레인",
      "Pub/Sub는 <b>전달만</b> → 메시지는 <b>DB가 원천</b>, 재연결 시 누락 보충",
      "<b>팬아웃 비용</b>, 프레즌스는 TTL 키",
      "모니터링: <b>연결 수 · 메시지 지연 · 재연결</b>, 관리형도 검토",
    ],
    practice: [
      { tag: "Django", text: "Channels 설정: CHANNEL_LAYERS = {'default': {'BACKEND': 'channels_redis.core.RedisChannelLayer', 'CONFIG': {'hosts': [REDIS_URL]}}}. 컨슈머 connect()에서 await self.channel_layer.group_add(f'room_{id}', self.channel_name), 다른 곳(일반 Django 뷰·Celery 작업 포함)에서 async_to_sync(channel_layer.group_send)(group, {'type': 'chat.message', ...})로 보내면 어느 서버에 연결된 사용자든 받아요." },
      { tag: "AWS", text: "ECS에서 Django(WSGI)와 Channels(ASGI)를 별도 서비스로 나누고, ALB 경로 규칙으로 /ws/*만 ASGI 서비스로 보내면 실시간 연결이 일반 API 배포·확장에 영향을 덜 줘요. 백플레인은 ElastiCache Redis를 공유하면 돼요." },
    ],
    tables: [{
      title: "실시간 확장 구성 요소",
      head: ["요소", "역할", "예"],
      rows: [
        ["실시간 서버", "연결 유지·메시지 송수신", "Channels(Daphne·Uvicorn), Socket.IO"],
        ["백플레인", "서버 간 메시지 전파", "Redis Pub/Sub, NATS, Postgres NOTIFY"],
        ["영구 저장소", "메시지 원천·누락 보충", "PostgreSQL, DynamoDB"],
        ["로드 밸런서", "연결 분배·업그레이드 지원", "ALB, Nginx"],
        ["관리형 대안", "연결 운영 위임", "API Gateway WebSocket, AppSync, Ably, Pusher"],
      ],
    }],
    terms: [
      ["백플레인", "여러 서버 간에 메시지를 전파하는 공유 채널"],
      ["channel layer", "Django Channels의 서버 간 메시지 전달 계층"],
      ["그룹", "같은 메시지를 받을 연결들의 묶음 (방)"],
      ["팬아웃", "하나의 메시지를 많은 수신자에게 복제 전달"],
      ["프레즌스", "사용자의 온라인·접속 상태"],
      ["연결 드레이닝", "종료 전에 기존 연결을 서서히 정리하는 것"],
    ],
  },
];
