/* 챕터 12. 비동기 · 백그라운드 · 캐시 */
window.BOOK.chapters.find((c) => c.id === "ch12").concepts = [
  /* ---------- 12-1 비동기 Django ---------- */
  {
    id: "async", file: "ch12/01-async.html",
    title: "비동기 Django (ASGI · async 뷰)",
    summary: "Django는 ASGI 서버(Uvicorn·Daphne) 위에서 async def 뷰를 실행해 외부 API 호출처럼 I/O 대기가 긴 작업을 동시에 처리할 수 있다. ORM은 aget·acreate·async for 같은 비동기 메서드를 제공하지만 내부적으로 스레드에서 실행되며, 동기 코드는 sync_to_async, 비동기 코드는 async_to_sync로 연결한다. CPU 작업이나 오래 걸리는 일은 async가 아니라 백그라운드 작업으로 보낸다",
    analogy: {
      icon: "🍳", title: "여러 냄비를 보는 요리사",
      text: [
        "동기 요리사는 <b>물이 끓을 때까지 냄비 앞에 서 있어요</b>. 비동기 요리사는 끓는 동안 <b>다른 냄비를 저어요</b>.",
        "단, <b>칼질처럼 손이 계속 필요한 일</b>(CPU 작업)은 요리사를 늘려야지 비동기로 빨라지지 않아요.",
      ],
    },
    scene: {
      nodes: [
        { id: "asgi", kind: "box", label: "ASGI 서버 (Uvicorn · Daphne)", x: 20, y: 25, w: 300, h: 44, color: "purple" },
        { id: "view", kind: "box", label: "async def dashboard(request)", x: 360, y: 25, w: 410, h: 44, color: "green" },
        { id: "a1", kind: "box", label: "await 날씨 API", x: 360, y: 90, w: 200, h: 40, color: "blue", hidden: true },
        { id: "a2", kind: "box", label: "await 환율 API", x: 570, y: 90, w: 200, h: 40, color: "blue", hidden: true },
        { id: "gather", kind: "box", label: "asyncio.gather → 동시 대기 (1초 + 1초 ≈ 1초)", x: 360, y: 145, w: 410, h: 40, color: "green", hidden: true },
        { id: "orm", kind: "box", label: "ORM: aget() · acreate() · async for · acount()", x: 20, y: 210, w: 750, h: 40, color: "orange", hidden: true },
        { id: "bridge", kind: "box", label: "sync_to_async ↔ async_to_sync · CPU 작업은 Celery로", x: 20, y: 268, w: 750, h: 40, color: "red", hidden: true },
      ],
      links: [{ from: "asgi", to: "view" }, { id: "l1", from: "view", to: "a1", hidden: true }, { id: "l2", from: "view", to: "a2", hidden: true }],
    },
    steps: [
      { title: "ASGI", text: "비동기 뷰의 이점을 얻으려면 <b>ASGI 서버</b>(Uvicorn·Daphne)로 실행해요. WSGI에서도 동작은 하지만 이점이 없어요.",
        do: [{ move: { path: "asgi view", label: "", color: "purple" } }] },
      { title: "동시 대기", text: "<b>async def</b> 뷰에서 외부 API 두 개를 <b>await</b>하면 기다리는 동안 다른 일을 할 수 있어요.",
        do: [{ show: "a1 a2 l1 l2" }, { move: [{ path: "view a1", label: "", color: "blue" }, { path: "view a2", label: "", color: "blue" }] }] },
      { title: "gather", text: "<b>asyncio.gather</b>로 동시에 보내면 1초짜리 호출 두 개가 약 1초에 끝나요.",
        do: [{ show: "gather" }, { hl: "gather" }] },
      { title: "비동기 ORM", text: "ORM은 <b>a-접두사 메서드</b>를 제공해요. 다만 내부적으로 스레드에서 실행돼요.",
        do: [{ show: "orm" }, { hl: "orm" }] },
      { title: "연결 · 한계", text: "동기 코드는 <b>sync_to_async</b>로 감싸 호출해요. CPU 작업·오래 걸리는 일은 <b>백그라운드 작업</b>으로 보내요.",
        do: [{ show: "bridge" }, { hl: "bridge" }] },
    ],
    explain: [
      "<b>WSGI와 ASGI</b>: 전통적인 Django는 <b>WSGI</b>(gunicorn) 위에서 '요청 하나 = 워커(스레드) 하나'로 동작해요 — 외부 API 응답을 2초 기다리면 그 워커는 2초 동안 아무것도 못 해요. <b>ASGI</b>(Asynchronous Server Gateway Interface)는 비동기 서버(<b>Uvicorn</b>, Daphne, Hypercorn) 위에서 이벤트 루프로 여러 요청을 동시에 처리하고, 웹소켓·SSE 같은 긴 연결도 지원해요(Python 책의 asyncio 참고). Django 3.0+가 ASGI를 지원하고, 3.1+부터 <b>async def 뷰</b>를 쓸 수 있어요: async def dashboard(request): async with httpx.AsyncClient() as c: weather, rate = await asyncio.gather(c.get(W_URL), c.get(R_URL)); return JsonResponse(…). 실행: uvicorn config.asgi:application 또는 gunicorn -k uvicorn.workers.UvicornWorker. WSGI 서버에서도 async 뷰는 동작하지만 요청마다 이벤트 루프를 만들어 이점이 없어요.",
      "<b>비동기 ORM과 경계</b>: Django ORM은 비동기 인터페이스 — <b>aget(), afirst(), acount(), aexists(), acreate(), aupdate_or_create(), asave(), adelete(), async for o in qs</b>, aiterator() — 를 제공해요. 하지만 DB 드라이버 호출 자체는 여전히 <b>내부적으로 스레드에서 동기 실행</b>되므로(공식 문서 기준 — 버전별 진행 상황 확인), 'ORM이 빨라지는' 게 아니라 '이벤트 루프를 막지 않게' 해 주는 거예요. 트랜잭션(atomic)은 아직 비동기 문맥에서 직접 쓸 수 없어 sync_to_async로 감싼 함수 안에서 처리해요. <b>동기 ↔ 비동기 연결</b>(asgiref): async 코드에서 동기 함수(ORM 대량 로직, 동기 라이브러리) 호출 — <b>await sync_to_async(func)(args)</b>, 동기 코드에서 async 함수 호출 — <b>async_to_sync(coro_func)(args)</b>. async 뷰 안에서 동기 ORM을 그냥 호출하면 SynchronousOnlyOperation 오류가 나요(이벤트 루프 차단 방지). 템플릿 렌더링 중 지연 평가된 쿼리셋·관계 접근도 동기라 뷰에서 미리 평가해 넘겨요.",
      "<b>언제 쓰고 언제 안 쓰나</b>: async가 유리한 곳 — <b>I/O 대기가 긴 요청</b>(여러 외부 API 병렬 호출, LLM API 스트리밍 응답), 많은 동시 연결(웹소켓 채팅·알림 — <b>Django Channels</b>, SSE·StreamingHttpResponse의 async 이터레이터). 유리하지 않은 곳 — 대부분의 일반 CRUD(어차피 DB 대기가 짧고 ORM이 스레드로 감), <b>CPU 작업</b>(이미지 처리, 엑셀 생성, PDF — 이벤트 루프를 막아 오히려 전체가 느려짐), 수십 초 이상 걸리는 작업(요청 타임아웃 — 백그라운드 작업 12-2). 주의 — (1) 미들웨어·데코레이터가 동기면 async 뷰 앞에서 스레드 전환 비용이 생겨요(11-2), (2) requests 같은 동기 HTTP 라이브러리는 httpx·aiohttp로 바꿔요, (3) 동기·비동기를 한 프로젝트에 섞을 땐 경계를 명확히 하고, 측정 후 필요한 뷰만 async로 바꾸는 게 안전해요. DRF는 비동기 뷰 지원이 제한적이라 비동기 API가 핵심이면 Django Ninja(15-5)를 검토해요.",
    ],
    points: [
      "<b>WSGI</b>(요청당 워커) vs <b>ASGI</b>(이벤트 루프 · 웹소켓), <b>Uvicorn · Daphne</b>",
      "<b>async def 뷰 + await + asyncio.gather</b>로 I/O 동시 대기 (httpx 등 async 라이브러리)",
      "비동기 ORM <b>aget · acreate · async for</b> — 내부는 스레드, atomic은 sync_to_async 안에서",
      "<b>sync_to_async ↔ async_to_sync</b>, async 안 동기 ORM은 SynchronousOnlyOperation",
      "유리: 외부 API · 스트리밍 · 웹소켓(Channels), 불리: <b>일반 CRUD · CPU 작업 · 긴 작업 → 백그라운드</b>",
    ],
    practice: [
      { tag: "React", text: "React 채팅 화면에 LLM 답변을 글자 단위로 흘려보내려면 async 뷰에서 LLM API의 스트림을 async 제너레이터로 받아 StreamingHttpResponse(SSE)로 반환하세요. ASGI(Uvicorn)로 실행해야 동시 접속이 많아도 워커가 묶이지 않아요." },
      { tag: "AWS", text: "ECS에서 gunicorn -k uvicorn.workers.UvicornWorker로 실행하면 ASGI 이점을 얻으면서 gunicorn의 워커 관리(재시작·타임아웃)를 함께 쓸 수 있어요. ALB의 idle timeout(기본 60초)보다 긴 스트리밍 응답은 타임아웃을 늘리거나 웹소켓을 검토하세요." },
    ],
    tables: [{
      title: "동기 vs 비동기 선택",
      head: ["작업", "권장"],
      rows: [
        ["일반 CRUD 화면 · API", "동기 뷰로 충분"],
        ["여러 외부 API 병렬 호출", "async 뷰 + gather"],
        ["LLM 스트리밍 · SSE", "async 뷰 + ASGI"],
        ["웹소켓 (채팅 · 알림)", "Django Channels"],
        ["이미지 · PDF · 엑셀 생성", "백그라운드 작업 (Celery)"],
      ],
    }],
    terms: [
      ["ASGI", "비동기 파이썬 웹 서버와 앱 사이의 표준 인터페이스"],
      ["async 뷰", "async def로 정의해 await를 쓸 수 있는 뷰"],
      ["sync_to_async", "동기 함수를 비동기 문맥에서 호출하게 하는 어댑터"],
      ["Uvicorn", "ASGI 서버 구현체"],
      ["Django Channels", "웹소켓 등 비동기 프로토콜을 지원하는 Django 확장"],
    ],
  },

  /* ---------- 12-2 백그라운드 작업 ---------- */
  {
    id: "background-tasks", file: "ch12/02-background-tasks.html",
    title: "백그라운드 작업",
    summary: "메일 발송·이미지 처리·리포트 생성·외부 연동처럼 오래 걸리거나 실패할 수 있는 일은 요청 안에서 처리하지 않고 작업 큐에 넣어 워커가 별도로 실행한다. 사용자는 즉시 응답을 받고, 작업은 재시도·지연 실행·예약 실행이 가능하다. Celery·RQ·Dramatiq·Huey, DB 기반 큐, Django 6.0의 Tasks 프레임워크 같은 선택지가 있으며 작업은 멱등하게 설계한다",
    analogy: {
      icon: "🧺", title: "세탁소 접수 창구",
      text: [
        "세탁소는 옷을 <b>받자마자 접수증을 주고</b> 손님을 보내요. 세탁은 <b>뒤편 작업장(워커)</b>에서 순서대로 해요.",
        "기계가 고장 나면 <b>나중에 다시 돌리고</b>(재시도), 같은 옷을 두 번 빨아도 문제없게(멱등) 해 둬요.",
      ],
    },
    scene: {
      nodes: [
        { id: "req", kind: "box", label: "요청: 주문 완료", x: 20, y: 30, w: 200, h: 44, color: "blue" },
        { id: "res", kind: "box", label: "즉시 응답 (접수됨)", x: 20, y: 110, w: 200, h: 44, color: "green", hidden: true },
        { id: "q", kind: "box", label: "작업 큐 (Redis · SQS · DB)", x: 270, y: 30, w: 240, h: 44, color: "purple", hidden: true },
        { id: "w", kind: "box", label: "워커 프로세스", x: 560, y: 30, w: 210, h: 44, color: "orange", hidden: true },
        { id: "jobs", kind: "box", label: "메일 · 썸네일 · PDF · 외부 연동", x: 560, y: 95, w: 210, h: 60, color: "orange", hidden: true },
        { id: "retry", kind: "box", label: "재시도 · 지연 · 예약 실행", x: 270, y: 110, w: 240, h: 44, color: "red", hidden: true },
        { id: "opts", kind: "box", label: "Celery · RQ · Dramatiq · Huey · DB 큐 · django.tasks(6.0+)", x: 20, y: 200, w: 750, h: 40, color: "blue", hidden: true },
        { id: "idem", kind: "box", label: "작업은 멱등하게 · 인자는 ID만 · 커밋 후 등록(on_commit)", x: 20, y: 258, w: 750, h: 40, color: "red", hidden: true },
      ],
      links: [{ id: "l1", from: "req", to: "q", hidden: true }, { id: "l2", from: "q", to: "w", hidden: true }, { id: "l3", from: "req", to: "res", hidden: true }],
    },
    steps: [
      { title: "작업 등록", text: "요청 처리 중 오래 걸리는 일은 직접 하지 않고 <b>작업 큐에 메시지로 넣어요</b>.",
        do: [{ show: "q l1" }, { move: { path: "req q", label: "등록", color: "purple" } }] },
      { title: "즉시 응답", text: "사용자는 작업 완료를 기다리지 않고 <b>바로 응답</b>을 받아요.",
        do: [{ show: "res l3" }, { move: { path: "req res", label: "200", color: "green" } }] },
      { title: "워커 실행", text: "별도 <b>워커 프로세스</b>가 큐에서 작업을 꺼내 실행해요. 웹 서버와 따로 늘릴 수 있어요.",
        do: [{ show: "w jobs l2" }, { move: { path: "q w", label: "꺼내기", color: "orange" } }] },
      { title: "재시도 · 예약", text: "실패하면 <b>재시도</b>, '10분 뒤'·'매일 새벽 3시' 같은 <b>지연·예약 실행</b>도 가능해요.",
        do: [{ show: "retry" }, { hl: "retry" }] },
      { title: "도구 · 원칙", text: "도구는 여러 가지예요. 어떤 걸 쓰든 <b>멱등성·ID 인자·커밋 후 등록</b>이 핵심이에요.",
        do: [{ show: "opts idem" }, { hl: "opts idem" }] },
    ],
    explain: [
      "<b>왜 백그라운드인가</b>: 웹 요청은 짧아야 해요 — 브라우저·ALB·gunicorn에는 타임아웃(보통 30~60초)이 있고, 요청이 오래 걸릴수록 워커가 묶여 다른 사용자가 기다려요. 그래서 (1) <b>오래 걸리는 일</b>(대량 엑셀·PDF 생성, 이미지·동영상 처리, AI 모델 호출), (2) <b>실패할 수 있는 외부 연동</b>(메일·SMS·결제 웹훅 재시도, 외부 API 동기화), (3) <b>사용자가 결과를 기다릴 필요 없는 일</b>(알림 발송, 통계 집계, 검색 인덱스 갱신), (4) <b>정해진 시간에 할 일</b>(매일 정산, 만료 처리)은 <b>작업 큐</b>로 넘겨요. 구조: 웹 앱(<b>프로듀서</b>)이 작업 메시지를 <b>브로커</b>(Redis, RabbitMQ, SQS, DB 테이블)에 넣고 → <b>워커</b> 프로세스가 꺼내 실행 → 결과는 DB에 저장하거나 결과 백엔드에 기록. 웹 서버와 워커를 따로 스케일링할 수 있어요.",
      "<b>도구 선택</b>: (1) <b>Celery</b>(12-3) — 가장 널리 쓰이는 기능 풍부한 분산 작업 큐(재시도·예약·체이닝·우선순위·모니터링), 설정이 많음. (2) <b>RQ</b>(Redis Queue)·django-rq — Redis 기반의 단순한 큐, 작은 프로젝트에 가벼움. (3) <b>Dramatiq</b> — 단순하고 안정적인 대안. (4) <b>Huey</b> — 가볍고 예약 작업 내장. (5) <b>DB 기반 큐</b>(django-q2, procrastinate — PostgreSQL) — 브로커 인프라 없이 시작. (6) <b>Django 6.0의 Tasks 프레임워크</b>(django.tasks) — @task 데코레이터와 enqueue() 같은 표준 인터페이스를 제공하고 실행 백엔드는 교체 가능한 구조예요(실제 운영 워커는 별도 백엔드 패키지가 필요 — 버전별 공식 문서 확인). (7) 클라우드 — AWS SQS + Lambda·ECS 워커, EventBridge Scheduler(예약). 간단한 '응답 후 처리'를 위해 스레드를 직접 띄우는 방식은 프로세스 재시작 시 작업이 사라지고 재시도가 없어 운영에 부적합해요.",
      "<b>설계 원칙</b>: (1) <b>인자는 ID만</b> — 모델 객체를 통째로 넘기면 직렬화 문제와 '실행 시점엔 이미 바뀐 데이터' 문제가 생겨요. send_receipt.delay(order.id) → 작업 안에서 최신 상태를 조회. (2) <b>커밋 후 등록</b> — transaction.on_commit으로 넣어야 워커가 아직 저장 안 된 데이터를 찾는 일이 없어요(8-7). (3) <b>멱등성</b> — 네트워크 오류·워커 재시작으로 같은 작업이 <b>두 번 실행될 수 있다</b>고 가정하고, 두 번 실행해도 결과가 같게(이미 발송했으면 건너뛰기 — sent_at 체크, 외부 API에 멱등 키 전달). (4) <b>재시도 전략</b> — 일시적 오류만 재시도, 지수 백오프, 최대 횟수, 최종 실패는 로그·알림·DLQ(dead letter queue). (5) <b>타임아웃·크기</b> — 작업에도 시간 제한, 큰 데이터는 S3에 두고 경로만 전달. (6) <b>진행 상황</b> — 사용자가 기다려야 하는 작업(리포트 생성)은 Job 모델에 상태를 저장하고 프런트가 폴링·SSE로 확인, 완료 시 다운로드 링크·알림. (7) 모니터링 — 큐 길이, 실패율, 처리 시간을 지표로 봐요.",
    ],
    points: [
      "오래 걸리거나 · 실패할 수 있거나 · 기다릴 필요 없거나 · 예약된 일 → <b>작업 큐</b>",
      "<b>프로듀서 → 브로커(Redis · SQS · DB) → 워커</b>, 웹과 워커 따로 스케일",
      "<b>Celery</b> · RQ · Dramatiq · Huey · DB 큐 · <b>django.tasks(6.0+)</b>, 스레드 직접 실행은 X",
      "<b>인자는 ID만 · on_commit 후 등록 · 멱등성</b>(두 번 실행 가정)",
      "재시도(백오프 · 최대 횟수 · DLQ) · 타임아웃 · 큰 데이터는 S3 · 진행 상태 모델 · 큐 모니터링",
    ],
    practice: [
      { tag: "React", text: "'매출 리포트 엑셀 다운로드' 버튼이 30초 걸려 타임아웃이 난다면, 요청에선 ReportJob을 만들고 작업 큐에 job.id만 넣은 뒤 202를 반환하세요. React는 /jobs/{id}/를 폴링하다 status가 done이면 S3 서명 URL로 파일을 받게 하면 돼요." },
      { tag: "AWS", text: "인프라를 최소화하고 싶다면 SQS를 브로커로 쓰고 ECS 서비스로 워커를 띄우세요. SQS의 가시성 타임아웃을 작업 최대 시간보다 길게, 재시도 초과 메시지는 DLQ로 보내 CloudWatch 알람을 걸면 '조용히 사라지는 작업'을 막을 수 있어요." },
    ],
    tables: [{
      title: "작업 큐 도구 비교",
      head: ["도구", "브로커", "특징"],
      rows: [
        ["Celery", "Redis · RabbitMQ · SQS", "기능 풍부 · 표준 · 설정 많음"],
        ["RQ (django-rq)", "Redis", "단순 · 가벼움"],
        ["Dramatiq · Huey", "Redis · RabbitMQ", "단순한 대안 · 예약 내장(Huey)"],
        ["django-q2 · procrastinate", "DB", "추가 인프라 없음"],
        ["django.tasks (6.0+)", "백엔드 교체형", "Django 표준 인터페이스"],
      ],
    }],
    terms: [
      ["작업 큐", "실행할 작업을 쌓아 두고 워커가 처리하는 구조"],
      ["브로커", "작업 메시지를 보관·전달하는 중간 저장소"],
      ["워커", "큐에서 작업을 꺼내 실행하는 프로세스"],
      ["멱등성", "여러 번 실행해도 결과가 같은 성질"],
      ["DLQ", "처리에 반복 실패한 메시지를 모아 두는 큐"],
    ],
  },

  /* ---------- 12-3 Celery ---------- */
  {
    id: "celery", file: "ch12/03-celery.html",
    title: "Celery",
    summary: "Celery는 브로커(Redis·RabbitMQ·SQS)를 통해 작업을 분산 실행하는 파이썬 작업 큐다. config/celery.py에서 앱을 만들고 @shared_task로 작업을 정의해 .delay()·apply_async()로 보내며, celery worker가 실행한다. autoretry_for·retry_backoff로 재시도하고, celery beat로 주기 작업을, chain·group·chord로 작업 흐름을 구성하며 Flower로 모니터링한다",
    analogy: {
      icon: "🏭", title: "물류 센터 작업 지시 시스템",
      text: [
        "본사(Django)가 <b>작업 지시서</b>를 <b>지시함(브로커)</b>에 넣으면, 여러 작업자(워커)가 하나씩 가져가 처리해요.",
        "<b>정시 알람(beat)</b>이 '매일 새벽 정산' 지시서를 자동으로 넣고, 관제 화면(Flower)으로 누가 뭘 하는지 봐요.",
      ],
    },
    scene: {
      nodes: [
        { id: "dj", kind: "box", label: "Django: send_mail_task.delay(order_id)", x: 20, y: 25, w: 370, h: 44, color: "green" },
        { id: "beat", kind: "box", label: "celery beat (주기 작업)", x: 20, y: 90, w: 370, h: 44, color: "orange", hidden: true },
        { id: "br", kind: "box", label: "브로커 Redis · RabbitMQ · SQS", x: 430, y: 55, w: 340, h: 44, color: "purple" },
        { id: "w1", kind: "box", label: "celery worker 1", x: 430, y: 130, w: 160, h: 40, color: "blue", hidden: true },
        { id: "w2", kind: "box", label: "celery worker 2", x: 610, y: 130, w: 160, h: 40, color: "blue", hidden: true },
        { id: "retry", kind: "box", label: "autoretry_for · retry_backoff · max_retries · acks_late", x: 20, y: 200, w: 750, h: 40, color: "red", hidden: true },
        { id: "canvas", kind: "box", label: "chain · group · chord · Flower 모니터링", x: 20, y: 258, w: 750, h: 40, color: "blue", hidden: true },
      ],
      links: [{ from: "dj", to: "br" }, { id: "l0", from: "beat", to: "br", hidden: true }, { id: "l1", from: "br", to: "w1", hidden: true }, { id: "l2", from: "br", to: "w2", hidden: true }],
    },
    steps: [
      { title: "작업 보내기", text: "Django에서 <b>.delay()</b>나 <b>apply_async()</b>로 작업 메시지를 브로커에 넣어요.",
        do: [{ move: { path: "dj br", label: "메시지", color: "green" } }] },
      { title: "워커 실행", text: "<b>celery worker</b> 프로세스들이 브로커에서 작업을 가져가 실행해요. 워커 수로 처리량을 조절해요.",
        do: [{ show: "w1 w2 l1 l2" }, { move: [{ path: "br w1", label: "", color: "blue" }, { path: "br w2", label: "", color: "blue" }] }] },
      { title: "주기 작업", text: "<b>celery beat</b>가 스케줄에 맞춰 주기 작업을 브로커에 넣어요(매일 새벽 정산).",
        do: [{ show: "beat l0" }, { move: { path: "beat br", label: "cron", color: "orange" } }] },
      { title: "재시도", text: "<b>autoretry_for·retry_backoff</b>로 일시적 오류를 자동 재시도하고, acks_late로 워커가 죽어도 작업을 잃지 않게 해요.",
        do: [{ show: "retry" }, { hl: "retry" }] },
      { title: "흐름 · 감시", text: "<b>chain·group·chord</b>로 작업을 연결·병렬화하고, <b>Flower</b>로 상태를 모니터링해요.",
        do: [{ show: "canvas" }, { hl: "canvas" }] },
    ],
    explain: [
      "<b>설정</b>: pip install \"celery[redis]\" → <b>config/celery.py</b>: import os; from celery import Celery; os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings'); app = Celery('config'); <b>app.config_from_object('django.conf:settings', namespace='CELERY')</b>; app.autodiscover_tasks() → config/__init__.py에 from .celery import app as celery_app. settings: CELERY_BROKER_URL = env('REDIS_URL'), CELERY_RESULT_BACKEND(결과가 필요할 때만 — 대부분은 DB에 결과 저장으로 충분), CELERY_TASK_TIME_LIMIT, CELERY_TIMEZONE = TIME_ZONE. 각 앱의 <b>tasks.py</b>에 작업 정의: from celery import shared_task; <b>@shared_task</b> def send_receipt(order_id): order = Order.objects.get(pk=order_id); …. 보내기: send_receipt.<b>delay(order.id)</b>, 옵션이 필요하면 <b>apply_async</b>(args=[order.id], countdown=600(10분 뒤), eta=…, queue='emails', priority=…). 실행: <b>celery -A config worker -l info</b>(동시성 -c 4, 큐 지정 -Q emails). 운영에선 웹·워커·beat를 각각 별도 프로세스(컨테이너)로 띄워요.",
      "<b>신뢰성 설정</b>: <b>재시도</b> — @shared_task(bind=True, <b>autoretry_for</b>=(requests.RequestException,), <b>retry_backoff</b>=True(1·2·4·8초… 지수 증가), retry_jitter=True, <b>max_retries</b>=5) 또는 수동 raise self.retry(exc=e, countdown=60). 재시도 대상은 일시적 오류(네트워크·타임아웃·429)로 한정하고, 데이터 오류는 재시도하지 않아요. <b>acks_late=True</b> + task_reject_on_worker_lost — 작업이 끝난 뒤에 브로커에 완료를 알려, 워커가 실행 중 죽어도 다른 워커가 다시 실행(그래서 멱등성 필수, 12-2). <b>time_limit·soft_time_limit</b> — 무한 대기 방지. worker_prefetch_multiplier=1 — 긴 작업이 한 워커에 몰리지 않게. 큐 분리 — 느린 작업(리포트)과 빠른 작업(메일)을 다른 큐·워커로 나눠 서로 막지 않게. 메시지 직렬화는 JSON(기본) — 그래서 인자는 ID·기본 타입만. Redis 브로커는 visibility_timeout을 가장 긴 작업보다 길게 설정해요(공식 문서 확인).",
      "<b>주기 작업 · 작업 흐름 · 모니터링</b>: <b>celery beat</b>는 스케줄러 프로세스로, CELERY_BEAT_SCHEDULE = {'daily-settlement': {'task': 'billing.tasks.settle', 'schedule': crontab(hour=3, minute=0)}}처럼 정의하거나 <b>django-celery-beat</b>로 Admin에서 스케줄을 관리해요(DatabaseScheduler). beat는 <b>반드시 하나만</b> 실행해야 중복 실행이 없어요. <b>Canvas</b>(작업 조합): <b>chain</b>(a.s() | b.s() | c.s() — 순서대로, 앞 결과를 뒤에 전달), <b>group</b>(병렬 실행), <b>chord</b>(group 완료 후 콜백 — 결과 백엔드 필요). <b>모니터링</b>: <b>Flower</b>(웹 대시보드 — 작업 상태·워커·재시도, 운영에선 인증 필수), celery inspect active/stats, 큐 길이 지표(Redis LLEN, SQS ApproximateNumberOfMessages)를 CloudWatch·Prometheus로 알람, 작업 실패는 Sentry로. <b>테스트</b>: CELERY_TASK_ALWAYS_EAGER=True로 즉시 실행하거나, 작업 함수를 직접 호출해 단위 테스트(14장). 배포 시 워커 재시작은 실행 중 작업이 끝나도록 warm shutdown(SIGTERM)과 충분한 종료 대기 시간을 줘요.",
    ],
    points: [
      "<b>config/celery.py</b>(config_from_object · autodiscover_tasks) + 앱의 <b>tasks.py @shared_task</b>",
      "<b>.delay() · apply_async</b>(countdown · eta · queue), <b>celery -A config worker</b>",
      "<b>autoretry_for · retry_backoff · max_retries</b>, <b>acks_late</b>(멱등 필수) · time_limit · 큐 분리",
      "<b>celery beat</b>(crontab · django-celery-beat) — <b>하나만 실행</b>",
      "<b>chain · group · chord</b>, <b>Flower</b> · 큐 길이 알람 · Sentry, 테스트는 eager · 직접 호출",
    ],
    practice: [
      { tag: "AWS", text: "ECS에서 web·worker·beat를 같은 이미지의 서로 다른 서비스로 띄우고 명령만 바꾸세요(gunicorn / celery worker / celery beat). beat 서비스는 desiredCount=1로 고정하고, worker는 큐 길이(SQS 지표 또는 커스텀 지표) 기반 오토스케일링을 걸면 비용과 처리량을 함께 잡을 수 있어요." },
      { tag: "Django", text: "메일 작업을 @shared_task(autoretry_for=(SMTPException,), retry_backoff=True, max_retries=5, acks_late=True)로 만들고, 작업 시작 시 order.receipt_sent_at이 있으면 바로 종료하게 하세요. 재시도나 워커 재시작으로 두 번 실행돼도 메일은 한 번만 나가요." },
    ],
    tables: [{
      title: "Celery 구성 요소",
      head: ["구성 요소", "역할"],
      rows: [
        ["브로커 (Redis · RabbitMQ · SQS)", "작업 메시지 전달"],
        ["worker", "작업 실행 프로세스"],
        ["beat", "주기 작업 스케줄러 (1개만)"],
        ["결과 백엔드", "작업 결과 저장 (선택)"],
        ["Flower", "모니터링 대시보드"],
      ],
    }],
    terms: [
      ["Celery", "파이썬 분산 작업 큐"],
      ["shared_task", "특정 앱 인스턴스에 묶이지 않는 Celery 작업 데코레이터"],
      ["celery beat", "주기 작업을 스케줄에 맞춰 보내는 프로세스"],
      ["acks_late", "작업 완료 후 브로커에 확인을 보내는 옵션"],
      ["chord", "병렬 작업이 모두 끝난 뒤 콜백을 실행하는 조합"],
    ],
  },

  /* ---------- 12-4 캐싱 ---------- */
  {
    id: "caching", file: "ch12/04-caching.html",
    title: "캐싱",
    summary: "캐시는 계산·조회 결과를 빠른 저장소에 보관해 재사용하는 기법이다. Django는 CACHES 설정으로 Redis·Memcached·로컬 메모리·DB·파일 백엔드를 지원하고, 사이트 전체·뷰 단위(cache_page)·템플릿 조각({% cache %})·저수준 API(cache.get/set·get_or_set) 캐시를 제공한다. 사용자별 데이터는 키를 분리하고, 데이터 변경 시 무효화 전략(TTL·삭제·버전)을 함께 설계한다",
    analogy: {
      icon: "📌", title: "자주 묻는 질문 메모",
      text: [
        "매번 창고(DB)에 가서 찾던 답을 <b>책상 위 메모</b>(캐시)에 적어 두면 다음엔 바로 대답할 수 있어요.",
        "하지만 창고 내용이 바뀌면 <b>메모를 고치거나 버려야</b>(무효화) 틀린 답을 안 해요.",
      ],
    },
    scene: {
      nodes: [
        { id: "req", kind: "box", label: "요청", x: 20, y: 50, w: 130, h: 44, color: "blue" },
        { id: "c", kind: "box", label: "캐시 (Redis)", x: 210, y: 50, w: 200, h: 44, color: "green" },
        { id: "db", kind: "box", label: "DB · 무거운 계산", x: 590, y: 50, w: 180, h: 44, color: "orange" },
        { id: "hit", kind: "box", label: "hit → 바로 반환 (ms)", x: 210, y: 115, w: 200, h: 36, color: "green", hidden: true },
        { id: "miss", kind: "box", label: "miss → 계산 후 저장(TTL)", x: 430, y: 115, w: 340, h: 36, color: "orange", hidden: true },
        { id: "lv", kind: "box", label: "사이트 · cache_page · {% cache %} 조각 · cache.get_or_set", x: 20, y: 180, w: 750, h: 40, color: "purple", hidden: true },
        { id: "inv", kind: "box", label: "무효화: TTL · 저장 시 delete · 키 버전 · 사용자별 키 분리", x: 20, y: 240, w: 750, h: 40, color: "red", hidden: true },
      ],
      links: [{ from: "req", to: "c" }, { from: "c", to: "db" }],
    },
    steps: [
      { title: "캐시 확인", text: "요청이 오면 먼저 <b>캐시</b>를 확인해요.",
        do: [{ move: { path: "req c", label: "조회", color: "blue" } }] },
      { title: "hit", text: "캐시에 있으면(<b>hit</b>) DB에 가지 않고 바로 반환해요. 수 ms 안에 끝나요.",
        do: [{ show: "hit" }, { move: { path: "c req", label: "hit", color: "green" } }] },
      { title: "miss", text: "없으면(<b>miss</b>) DB·계산으로 만들고 <b>만료 시간(TTL)</b>과 함께 캐시에 저장해요.",
        do: [{ show: "miss" }, { move: { path: "c db c", label: "miss", color: "orange" } }] },
      { title: "캐시 단위", text: "<b>사이트 전체 · 뷰(cache_page) · 템플릿 조각 · 저수준 API</b> 중 알맞은 단위를 골라요.",
        do: [{ show: "lv" }, { hl: "lv" }] },
      { title: "무효화", text: "데이터가 바뀌면 <b>TTL·삭제·키 버전</b>으로 캐시를 갱신해요. 사용자별 데이터는 키를 분리해요.",
        do: [{ show: "inv" }, { hl: "inv" }] },
    ],
    explain: [
      "<b>캐시 백엔드</b>: settings.<b>CACHES</b> = {'default': {'BACKEND': 'django.core.cache.backends.<b>redis.RedisCache</b>', 'LOCATION': env('REDIS_URL'), 'TIMEOUT': 300, 'KEY_PREFIX': 'shop'}}. 백엔드 — <b>Redis</b>(Django 4.0+ 내장, 여러 서버가 공유, 가장 흔함 — AWS ElastiCache), <b>Memcached</b>(PyMemcacheCache), <b>LocMemCache</b>(기본값 — 프로세스 메모리, 워커·서버끼리 공유 안 됨 → 개발·단일 프로세스만), DatabaseCache(createcachetable — 추가 인프라 없이), FileBasedCache, DummyCache(개발 중 캐시 끄기). 여러 서버·워커가 있는 운영 환경에선 공유되는 Redis·Memcached를 써야 일관성이 유지돼요. 캐시는 세션 저장소(SESSION_ENGINE = cache·cached_db), 레이트 리밋, 분산 락에도 쓰여요.",
      "<b>캐시 단위</b>: (1) <b>사이트 전체</b> — UpdateCacheMiddleware(맨 위)·FetchFromCacheMiddleware(맨 아래)로 GET 응답 전체를 캐시. 로그인 사용자마다 다른 페이지가 많으면 부적합. (2) <b>뷰 단위</b> — <b>@cache_page(60 * 15)</b> 데코레이터나 urls.py에서 cache_page(…)(view). 응답 전체를 URL(쿼리 문자열 포함) 기준으로 캐시. Vary 헤더(쿠키·언어)에 따라 키가 달라져요(vary_on_cookie). (3) <b>템플릿 조각</b> — {% load cache %} <b>{% cache 600 sidebar request.user.id %}</b>…{% endcache %} — 무거운 일부(카테고리 메뉴, 인기 상품)만, 변수로 키를 구분. (4) <b>저수준 API</b> — 가장 유연: from django.core.cache import cache; data = <b>cache.get_or_set</b>(f'dashboard:{date}', lambda: build_dashboard(date), 600); cache.get/set/delete/<b>delete_many</b>, incr(카운터), set_many, touch. 비동기 aget·aset도 있어요. 캐시할 대상 — 계산이 비싸고, 자주 읽히고, 조금 오래된 값이 허용되는 것(대시보드 집계, 외부 API 결과, 설정·카테고리 목록). HTTP 수준에선 Cache-Control·ETag(condition 데코레이터)와 CDN 캐시도 함께 고려해요.",
      "<b>무효화와 함정</b>: '컴퓨터 과학에서 어려운 두 가지는 캐시 무효화와 이름 짓기'라는 말처럼 핵심은 <b>언제 지우느냐</b>예요. 전략 — (1) <b>TTL</b>(만료 시간) — 가장 단순, 그 시간만큼 오래된 데이터 허용, (2) <b>쓰기 시 삭제</b> — 모델 저장 서비스에서 cache.delete(f'product:{pk}') (on_commit 후에 — 롤백된 데이터로 캐시가 채워지지 않게), (3) <b>키 버전</b> — 'catalog:v{n}:…'에서 n을 올려 한 번에 무효화, (4) 키에 updated_at 포함. 함정 — (1) <b>사용자별 데이터를 공용 키로 캐시</b>하면 A의 주문 내역이 B에게 보이는 사고 — cache_page는 로그인 화면에 신중히, 키에 user.id 포함, (2) <b>캐시 스탬피드</b> — 인기 키가 만료되는 순간 수백 요청이 동시에 DB로 몰림 → TTL에 무작위 편차, 락(cache.add로 한 요청만 재계산), 미리 갱신(Celery beat), (3) 캐시 서버 장애 시 사이트가 죽지 않게 — 캐시는 '있으면 빠른 것'으로 설계하고 오류 시 DB로 대체, (4) 캐시 전에 쿼리 최적화(8-8)가 먼저 — 느린 쿼리를 캐시로 덮으면 miss 때마다 여전히 느려요.",
    ],
    points: [
      "<b>CACHES</b>: Redis(내장 · 공유) · Memcached · <b>LocMem(공유 X — 개발용)</b> · DB · Dummy",
      "단위: 사이트 미들웨어 · <b>@cache_page</b> · <b>{% cache %} 조각</b> · <b>cache.get_or_set</b>",
      "대상: 비싸고 · 자주 읽히고 · 약간 오래돼도 되는 것 (대시보드 · 외부 API · 카테고리)",
      "무효화: <b>TTL · 쓰기 시 delete(on_commit) · 키 버전</b>",
      "함정: <b>사용자별 데이터 공용 키</b> · 스탬피드(편차 · 락) · 캐시 장애 대비 · 최적화가 먼저",
    ],
    practice: [
      { tag: "AWS", text: "ECS 태스크가 여러 개인데 LocMemCache를 쓰면 태스크마다 캐시가 따로라 캐시 삭제가 일부에만 적용돼요. ElastiCache for Redis(또는 Valkey)를 CACHES의 LOCATION으로 쓰고, 같은 Redis를 Celery 브로커와 함께 쓴다면 DB 번호를 나눠 키 충돌을 막으세요." },
      { tag: "React", text: "React 대시보드 API가 무거운 집계라면 cache.get_or_set(f'dash:{company_id}:{date}', build, 300)으로 회사·날짜별 키를 분리해 5분 캐시하세요. 키에 company_id를 빠뜨리면 다른 회사의 매출이 보이는 사고가 나요." },
    ],
    tables: [{
      title: "캐시 단위 비교",
      head: ["단위", "도구", "적합한 경우"],
      rows: [
        ["사이트 전체", "Update/FetchFromCacheMiddleware", "익명 사용자 위주 정적 사이트"],
        ["뷰", "@cache_page", "공개 목록 · 상세 페이지"],
        ["템플릿 조각", "{% cache %}", "무거운 메뉴 · 사이드바"],
        ["저수준", "cache.get_or_set", "집계 · 외부 API 결과"],
      ],
    }],
    terms: [
      ["캐시", "계산·조회 결과를 빠른 저장소에 보관해 재사용하는 기법"],
      ["TTL", "캐시 항목의 만료 시간"],
      ["cache_page", "뷰 응답 전체를 캐시하는 데코레이터"],
      ["캐시 무효화", "원본이 바뀔 때 캐시를 갱신·삭제하는 일"],
      ["캐시 스탬피드", "만료 순간 다수 요청이 동시에 원본으로 몰리는 현상"],
    ],
  },
];
