/* 챕터 13. 확장성과 관측성 */
window.BOOK.chapters.find((c) => c.id === "ch13").concepts = [
  /* ---------- 13-1 확장을 위한 설계 ---------- */
  {
    id: "scale", file: "ch13/01-scale.html",
    title: "확장을 위한 설계",
    summary: "수직 확장의 한계를 넘어 수평으로 늘린다. 무상태 서버, 캐시, 비동기, 데이터 분산, 그리고 측정이 출발점",
    analogy: {
      icon: "🍜", title: "인기 라멘집 키우기",
      text: [
        "손님이 늘면 먼저 <b>더 큰 솥</b>(수직 확장)을 사요. 하지만 솥 크기엔 한계가 있어요. 그다음엔 <b>요리사와 솥을 여러 개</b>(수평 확장) 두고 주문을 나눠 받아요.",
        "그러려면 레시피가 <b>요리사 머릿속이 아니라 공용 레시피북</b>에 있어야 하고(무상태), 자주 나가는 육수는 <b>미리 끓여 두고</b>(캐시), 포장 주문은 <b>뒤에서 따로</b>(비동기) 처리해요.",
      ],
    },
    scene: {
      nodes: [
        { id: "u", icon: "👥", label: "사용자", x: 60, y: 175, size: 46 },
        { id: "cdn", icon: "🌍", label: "CDN", x: 170, y: 175, size: 40 },
        { id: "lb", icon: "⚖️", label: "로드 밸런서", x: 280, y: 175, size: 42 },
        { id: "a1", kind: "box", label: "앱 (무상태)", x: 370, y: 60, w: 130, h: 40, color: "blue" },
        { id: "a2", kind: "box", label: "앱 (무상태)", x: 370, y: 155, w: 130, h: 40, color: "blue" },
        { id: "a3", kind: "box", label: "앱 (자동 추가)", x: 370, y: 250, w: 130, h: 40, color: "blue", hidden: true },
        { id: "rd", icon: "🟥", label: "캐시", x: 590, y: 60, size: 40 },
        { id: "q", icon: "📬", label: "큐 → 워커", x: 590, y: 290, size: 40 },
        { id: "db", icon: "🗄️", label: "DB (+ 읽기 복제본)", x: 720, y: 175, size: 46 },
      ],
      links: [{ from: "u", to: "cdn" }, { from: "cdn", to: "lb" }, { from: "lb", to: "a1" }, { from: "lb", to: "a2" }, { id: "la3", from: "lb", to: "a3", hidden: true }, { from: "a1", to: "rd" }, { from: "a2", to: "db" }, { from: "a2", to: "q", dashed: true }],
    },
    steps: [
      { title: "먼저 측정", text: "확장은 <b>병목을 측정</b>하는 데서 시작해요. CPU인가, DB 쿼리인가, 외부 API인가? 추측으로 서버를 늘리면 DB가 먼저 터져요.",
        do: [{ hl: "db" }, { note: { id: "n1", x: 560, y: 120, text: "병목은 대개 DB", color: "red" } }] },
      { title: "수평 확장", text: "앱 서버를 <b>무상태</b>로 만들면(세션은 Redis, 파일은 S3) 로드 밸런서 뒤에 <b>여러 대</b>를 두고 부하에 따라 <b>자동으로 늘려요</b>(오토스케일링).",
        do: [{ clearNotes: true }, { show: "a3 la3" }, { hl: "a1 a2 a3" }] },
      { title: "앞단에서 막기", text: "정적 파일과 캐시 가능한 응답은 <b>CDN</b>에서, 반복 조회는 <b>캐시</b>에서 끝내요. 앱·DB까지 오는 요청 자체를 줄이는 게 가장 싼 확장이에요.",
        do: [{ move: [{ path: "u cdn", label: "CDN hit", color: "green" }, { path: "a1 rd", label: "캐시 hit", color: "green", delay: 500 }] }] },
      { title: "무거운 일은 뒤로", text: "메일 발송·리포트·이미지 처리는 <b>큐로 넘겨 비동기</b>로 처리해요. 사용자 응답은 빨라지고 워커만 따로 늘릴 수 있어요.",
        do: [{ move: { path: "a2 q", label: "작업", color: "orange" } }] },
      { title: "데이터 계층 확장", text: "읽기는 <b>복제본</b>, 쓰기가 한계면 <b>파티셔닝·샤딩</b>(챕터 4), 용도별 저장소 분리. 그리고 장애를 가정한 설계(이 챕터의 회복성 패턴)와 관측성이 함께 가야 해요.",
        do: [{ hl: "db" }, { note: { id: "n2", x: 560, y: 120, text: "복제본 · 파티셔닝 · 샤딩", color: "purple" } }] },
    ],
    explain: [
      "<b>확장성</b>(Scalability)은 부하가 늘 때 자원을 더해 성능을 유지하는 능력이에요. <b>수직 확장</b>(Scale up: 더 큰 서버, 단순하지만 한계·단일 장애점·다운타임)과 <b>수평 확장</b>(Scale out: 서버를 더 추가, 무상태 설계 필요, 이론상 선형 확장). 관련 개념: 처리량(RPS)과 지연(p50·p95·p99), <b>암달의 법칙</b>(직렬 부분이 병렬화의 한계를 정함), 용량 계획.",
      "<b>확장 기법 체크리스트</b>: 무상태 앱 + 로드 밸런서 + 오토스케일링, CDN·HTTP 캐시, 애플리케이션 캐시(Redis), DB 최적화(인덱스·N+1 제거가 서버 증설보다 먼저), 연결 풀(PgBouncer·RDS Proxy), 읽기 복제본, 파티셔닝·샤딩, 비동기 처리(큐·워커), 이벤트 기반 분리, 정적 자산 분리(S3), 페이지네이션·응답 크기 제한, 지역 분산(멀티 AZ·멀티 리전).",
      "<b>확장과 함께 오는 것</b>: 부분 실패가 일상이 됨 → 타임아웃·재시도·서킷 브레이커·스로틀링·백프레셔·우아한 성능 저하(이 챕터), 부하 테스트(k6, Locust)로 한계를 미리 확인, 관측성(메트릭·로그·트레이스)으로 병목을 데이터로 찾기. '먼저 측정하고, 가장 싼 방법부터'가 원칙이에요.",
    ],
    points: [
      "<b>먼저 측정</b>, 병목은 대개 DB",
      "<b>수직</b>(더 큰 서버) vs <b>수평</b>(더 많은 서버, 무상태 필수)",
      "<b>CDN·캐시</b>로 요청 자체를 줄이기",
      "무거운 일은 <b>큐·워커</b>로, 데이터는 <b>복제본·샤딩</b>",
      "확장 = 부분 실패 일상화 → <b>회복성 패턴 + 관측성</b>",
    ],
    practice: [
      { tag: "Django", text: "서버를 늘리기 전에 django-debug-toolbar·django-silk로 페이지당 쿼리 수와 느린 쿼리를 확인하세요. select_related·prefetch_related와 인덱스 하나가 서버 몇 대보다 효과가 큰 경우가 많아요. 그다음이 캐시, 그다음이 Celery로 비동기화예요." },
      { tag: "AWS", text: "ECS 서비스 오토스케일링을 CPU 60% 목표 추적이나 ALB RequestCountPerTarget으로 설정하고, RDS는 읽기 복제본 + RDS Proxy로 연결 수를 관리하세요. 출시 전에는 k6로 스테이징에 부하를 걸어 어느 지점에서 p95 지연이 무너지는지 확인해 두면 좋아요." },
    ],
    tables: [{
      title: "수직 확장 vs 수평 확장",
      head: ["", "수직 (Scale up)", "수평 (Scale out)"],
      rows: [
        ["방법", "더 큰 인스턴스", "인스턴스 추가"],
        ["한계", "하드웨어 최대치", "이론상 거의 없음"],
        ["전제 조건", "없음", "무상태 설계, 로드 밸런서"],
        ["장애 내성", "단일 장애점", "일부 장애 허용"],
        ["적용 쉬운 곳", "DB (초기)", "웹·API·워커"],
      ],
    }],
    terms: [
      ["확장성", "부하 증가에 맞춰 자원을 늘려 성능을 유지하는 능력"],
      ["수평 확장", "서버 수를 늘려 처리량을 높이는 것"],
      ["오토스케일링", "지표에 따라 서버 수를 자동으로 조정"],
      ["p99 지연", "요청 99%가 이 시간 안에 끝나는 응답 시간"],
      ["암달의 법칙", "병렬화로 얻는 속도 향상은 직렬 부분이 제한한다는 법칙"],
      ["용량 계획", "예상 부하에 필요한 자원을 미리 산정하는 것"],
    ],
  },

  /* ---------- 13-2 우아한 성능 저하 ---------- */
  {
    id: "graceful-degradation", file: "ch13/02-graceful-degradation.html",
    title: "우아한 성능 저하 (Graceful Degradation)",
    summary: "일부가 고장 나도 핵심 기능은 살린다. 추천이 안 되면 추천만 빼고, 결제는 계속 되게",
    analogy: {
      icon: "🍱", title: "재료가 떨어진 식당",
      text: [
        "디저트 재료가 떨어졌다고 <b>가게 문을 닫지 않아요</b>. '오늘 디저트는 품절입니다'라고 하고 <b>식사는 계속</b> 팔아요.",
        "정전이 되면 조명은 비상등으로, 계산은 현금으로. <b>핵심 업무(식사·결제)</b>를 지키는 순서를 미리 정해 둬요.",
      ],
    },
    scene: {
      nodes: [
        { id: "page", kind: "box", label: "상품 페이지", x: 30, y: 130, w: 160, h: 90, color: "blue" },
        { id: "core", kind: "box", label: "상품 정보 · 장바구니 · 결제 (핵심)", x: 260, y: 40, w: 300, h: 44, color: "green" },
        { id: "rec", kind: "box", label: "추천 서비스", x: 260, y: 150, w: 300, h: 44, color: "orange" },
        { id: "rev", kind: "box", label: "리뷰 서비스", x: 260, y: 260, w: 300, h: 44, color: "orange" },
        { id: "fb", kind: "box", label: "대체: 인기 상품 (캐시)", x: 600, y: 150, w: 190, h: 44, color: "gray", hidden: true },
        { id: "fb2", kind: "box", label: "대체: 섹션 숨김", x: 600, y: 260, w: 190, h: 44, color: "gray", hidden: true },
      ],
      links: [{ from: "page", to: "core" }, { from: "page", to: "rec" }, { from: "page", to: "rev" }],
    },
    steps: [
      { title: "페이지는 여러 의존성의 합", text: "상품 페이지 하나가 상품 정보, 추천, 리뷰, 재고 등 <b>여러 서비스</b>에 의존해요. 하나라도 죽으면 페이지 전체가 500이 나면 안 돼요.",
        do: [{ hl: "core rec rev" }] },
      { title: "핵심과 부가를 구분", text: "<b>핵심</b>(상품 정보·장바구니·결제)과 <b>부가</b>(추천·리뷰·최근 본 상품)를 미리 나눠요. 부가 기능은 실패해도 되는 걸로 설계해요.",
        do: [{ hl: "core" }] },
      { title: "추천이 죽으면 대체값", text: "추천 서비스가 타임아웃이면 <b>캐시된 인기 상품</b>(정적 대체값)을 보여 줘요. 사용자는 거의 눈치채지 못해요.",
        do: [{ color: { rec: "red" } }, { show: "fb" }, { move: { path: "page rec", label: "타임아웃 300ms", color: "red" } }] },
      { title: "리뷰가 죽으면 숨김", text: "리뷰 서비스가 실패하면 <b>그 섹션만 숨기거나</b> '잠시 후 다시 시도' 문구를 보여 줘요. 페이지 나머지는 정상이에요.",
        do: [{ color: { rev: "red" } }, { show: "fb2" }] },
      { title: "부하가 클 때도 기능을 끈다", text: "트래픽 폭주 시 <b>기능 플래그로 무거운 부가 기능을 끄고</b>(로드 셰딩), 읽기 전용 모드로 전환하는 '비상 스위치'를 미리 만들어 둬요.",
        do: [{ note: { id: "n1", x: 410, y: 320, text: "비상 스위치: 부가 기능 OFF · 읽기 전용", color: "purple" } }] },
    ],
    explain: [
      "<b>우아한 성능 저하</b>는 일부 구성 요소가 실패하거나 과부하일 때 시스템 전체가 멈추지 않고 <b>축소된 기능으로 계속 서비스</b>하는 설계 원칙이에요. 반대는 '부분 장애 → 전체 장애'로 번지는 연쇄 실패(cascading failure). 핵심 질문: 이 의존성이 실패하면 사용자에게 무엇을 보여 줄 것인가?",
      "<b>기법</b>: 의존성마다 <b>짧은 타임아웃</b>, 실패 시 <b>폴백</b>(캐시된 값·기본값·빈 목록·정적 콘텐츠), 비핵심 호출의 <b>비동기화·지연 로딩</b>(프론트에서 따로 불러 실패해도 페이지는 표시), <b>기능 플래그·킬 스위치</b>, 읽기 전용 모드, 품질 낮추기(이미지 저해상도, 검색 결과 수 축소), <b>로드 셰딩</b>(과부하 시 낮은 우선순위 요청 거절), 서킷 브레이커(13-6)와 결합. 넷플릭스는 추천이 실패하면 장르별 인기 목록을 보여 주는 것으로 유명해요.",
      "<b>설계·운영</b>: 기능을 핵심/중요/부가로 분류(티어링), 의존성 지도 작성, 폴백 경로도 <b>테스트</b>(카오스 엔지니어링·장애 주입: 일부러 의존성을 끊어 보기), 저하 상태를 사용자와 모니터링에 알리기(배너, 지표), 자동 복구 확인. 반대 개념인 <b>점진적 향상</b>(Progressive Enhancement: 기본 기능 위에 고급 기능을 얹음)도 같은 철학이에요.",
    ],
    points: [
      "일부 실패해도 <b>핵심 기능은 유지</b>, 전체 장애로 번지지 않게",
      "기능을 <b>핵심 / 부가</b>로 미리 분류",
      "실패 시 <b>폴백</b>: 캐시 값 · 기본값 · 섹션 숨김",
      "의존성마다 <b>짧은 타임아웃</b>, 부가 기능은 <b>지연 로딩</b>",
      "<b>킬 스위치·읽기 전용 모드</b>, 폴백 경로도 테스트",
    ],
    practice: [
      { tag: "Django", text: "외부 추천 API 호출을 try: recs = client.get(timeout=0.3) except (Timeout, HTTPError): recs = cache.get('popular_products', [])처럼 감싸고, 실패 횟수는 로그·지표로 남기세요. 부가 위젯은 별도 API로 분리해 React에서 따로 불러오면 그 API가 실패해도 메인 페이지는 그려져요." },
      { tag: "React", text: "React에서는 부가 섹션을 ErrorBoundary와 Suspense로 감싸 실패 시 fallback UI만 보여 주고 나머지 화면은 유지하세요. 하나의 위젯 오류가 앱 전체를 흰 화면으로 만드는 걸 막는 가장 쉬운 방법이에요." },
    ],
    tables: [{
      title: "폴백 전략",
      head: ["실패한 것", "폴백", "사용자 경험"],
      rows: [
        ["추천 서비스", "캐시된 인기 상품", "거의 차이 없음"],
        ["리뷰 서비스", "섹션 숨김 / 재시도 안내", "일부 정보 없음"],
        ["검색 엔진", "DB 단순 검색 (제한된 기능)", "정확도 저하"],
        ["이미지 리사이즈", "원본 또는 플레이스홀더", "느리거나 단순한 이미지"],
        ["쓰기 DB 장애", "읽기 전용 모드", "조회만 가능"],
      ],
    }],
    terms: [
      ["우아한 성능 저하", "장애 시 축소된 기능으로 서비스를 유지하는 설계"],
      ["폴백", "기본 경로가 실패할 때 쓰는 대체 동작"],
      ["연쇄 실패", "한 부분의 장애가 다른 부분으로 번지는 현상"],
      ["킬 스위치", "문제 기능을 즉시 끄는 스위치"],
      ["로드 셰딩", "과부하 시 일부 요청을 의도적으로 거절하는 것"],
      ["카오스 엔지니어링", "일부러 장애를 주입해 회복력을 검증하는 실천"],
    ],
  },

  /* ---------- 13-3 스로틀링 ---------- */
  {
    id: "throttling", file: "ch13/03-throttling.html",
    title: "스로틀링 (레이트 리밋)",
    summary: "정해진 속도 이상의 요청은 늦추거나 거절한다. 공정한 사용, 남용 방지, 시스템 보호를 위한 수도꼭지",
    analogy: {
      icon: "🎢", title: "놀이기구 입장 제한",
      text: [
        "놀이기구는 <b>한 번에 태울 수 있는 인원</b>이 정해져 있어요. 줄이 아무리 길어도 정원 이상은 다음 회차로 넘겨요.",
        "한 사람이 계속 재탑승하면 다른 손님이 못 타니, <b>1인당 하루 횟수</b>도 제한해요. 이게 서비스의 레이트 리밋이에요.",
      ],
    },
    scene: {
      nodes: [
        { id: "u1", icon: "🧑", label: "일반 사용자", x: 70, y: 80, size: 42 },
        { id: "u2", icon: "🤖", label: "과도한 봇", x: 70, y: 270, size: 42 },
        { id: "rl", kind: "box", label: "레이트 리미터 (토큰 버킷: 초당 10개 충전, 최대 20)", x: 200, y: 150, w: 330, h: 50, color: "orange" },
        { id: "api", icon: "🐍", label: "API", x: 690, y: 175, size: 50 },
        { id: "r429", kind: "box", label: "429 Too Many Requests · Retry-After: 30", x: 200, y: 290, w: 330, h: 40, color: "red", hidden: true },
        { id: "rd", icon: "🟥", label: "카운터 저장 (Redis)", x: 365, y: 60, size: 38 },
      ],
      links: [{ from: "u1", to: "rl" }, { from: "u2", to: "rl" }, { from: "rl", to: "api" }, { from: "rl", to: "rd", dashed: true }],
    },
    steps: [
      { title: "토큰 버킷", text: "버킷에 토큰이 <b>일정 속도로 채워지고</b>, 요청 하나가 토큰 하나를 써요. 토큰이 있으면 통과, 없으면 거절. 잠깐의 몰림(버스트)은 버킷 크기만큼 허용돼요.",
        do: [{ hl: "rl" }] },
      { title: "정상 사용자는 통과", text: "일반 사용자는 제한 안쪽이라 아무 영향이 없어요.",
        do: [{ move: { path: "u1 rl api", label: "요청 (토큰 있음)", color: "green" } }] },
      { title: "초과하면 429", text: "봇이 초당 수백 번 호출하면 토큰이 바닥나 <b>429 Too Many Requests</b>와 <b>Retry-After</b>(언제 다시 오라) 헤더를 받아요.",
        do: [{ show: "r429" }, { move: [{ path: "u2 rl", label: "요청 폭주", color: "red" }, { path: "rl u2", label: "429", color: "red", delay: 700 }] }] },
      { title: "카운터는 공유 저장소에", text: "서버가 여러 대면 카운터를 <b>Redis</b>에 둬야 서버별로 따로 세지 않아요(INCR + EXPIRE, 또는 Lua로 원자적 처리).",
        do: [{ move: { path: "rl rd", label: "INCR user:42", color: "purple" } }] },
      { title: "어떤 키로 제한할까", text: "<b>사용자·API 키·IP·엔드포인트</b>별로 다르게: 로그인은 IP당 분당 5회(무차별 대입 방지), 일반 API는 사용자당 분당 100회, 비싼 내보내기는 시간당 10회.",
        do: [{ note: { id: "n1", x: 670, y: 245, text: "로그인 5/분 · API 100/분", color: "purple" } }] },
    ],
    explain: [
      "<b>스로틀링·레이트 리밋</b>은 일정 시간 동안 허용되는 요청 수를 제한하는 기법이에요. 목적: 남용·스크래핑·무차별 대입 방지, 공정한 자원 분배(한 고객이 전체를 독점하지 않게), 과부하로부터 시스템 보호, 비용 통제(LLM API 호출 등), 요금제별 사용량 차등(무료 vs 유료).",
      "<b>알고리즘</b>: <b>고정 윈도우</b>(분 단위 카운터, 단순하지만 경계에서 2배 몰림), <b>슬라이딩 윈도우 로그</b>(요청 시각 기록, 정확하지만 메모리), <b>슬라이딩 윈도우 카운터</b>(두 윈도우 가중 평균, 실용적), <b>토큰 버킷</b>(일정 속도 충전 + 버스트 허용, 가장 흔함), <b>리키 버킷</b>(일정 속도로만 내보냄, 출력 평탄화). 응답: <b>429</b> + Retry-After, RateLimit-Limit·RateLimit-Remaining·RateLimit-Reset 헤더(IETF 초안)로 남은 양 안내.",
      "<b>적용 위치</b>: 엣지(CloudFront + AWS WAF rate-based rule, Cloudflare), API 게이트웨이(API Gateway 사용량 계획·스로틀링), 웹 서버(Nginx limit_req), 애플리케이션(DRF throttling, 비즈니스 규칙별), 아웃바운드(우리가 외부 API를 호출할 때도 상대의 제한을 지키도록 클라이언트 측 리미터). 클라이언트는 429를 받으면 Retry-After를 존중하고 지수 백오프 + 지터로 재시도해야 해요.",
    ],
    points: [
      "스로틀링 = <b>시간당 요청 수 제한</b> (남용 방지·공정성·보호·비용)",
      "알고리즘: <b>토큰 버킷</b>(버스트 허용) · 고정/슬라이딩 윈도우 · 리키 버킷",
      "초과 시 <b>429 + Retry-After</b>",
      "여러 서버면 카운터는 <b>Redis</b>에 공유",
      "키: 사용자·API 키·IP·엔드포인트별로 다르게, <b>로그인은 엄격히</b>",
    ],
    practice: [
      { tag: "DRF", text: "DRF 설정: DEFAULT_THROTTLE_CLASSES = ['rest_framework.throttling.UserRateThrottle', 'rest_framework.throttling.AnonRateThrottle'], DEFAULT_THROTTLE_RATES = {'user': '100/min', 'anon': '20/min', 'login': '5/min'}. 로그인 뷰에는 ScopedRateThrottle(throttle_scope='login')을 걸고, 캐시 백엔드를 Redis로 둬야 여러 서버에서 카운트가 공유돼요." },
      { tag: "AWS", text: "AWS WAF의 rate-based rule로 IP당 5분 요청 수를 제한하면 앱에 도달하기 전에 대량 요청을 막을 수 있어요. 앱 레벨(사용자별·기능별 제한)과 엣지 레벨(IP별 폭주 차단)을 함께 두는 게 심층 방어예요." },
    ],
    tables: [{
      title: "레이트 리밋 알고리즘",
      head: ["알고리즘", "동작", "장점", "단점"],
      rows: [
        ["고정 윈도우", "분 단위 카운터 초기화", "단순", "경계에서 2배 몰림"],
        ["슬라이딩 윈도우 로그", "요청 시각을 모두 기록", "정확", "메모리 많이"],
        ["슬라이딩 윈도우 카운터", "현재·이전 윈도우 가중합", "정확도·효율 균형", "근사치"],
        ["토큰 버킷", "일정 속도 충전, 토큰 소비", "버스트 허용, 널리 사용", "파라미터 조정"],
        ["리키 버킷", "큐에서 일정 속도로 처리", "출력이 평탄", "버스트 지연"],
      ],
    }],
    terms: [
      ["스로틀링", "요청 처리 속도를 제한하거나 늦추는 것"],
      ["레이트 리밋", "시간당 허용 요청 수 제한"],
      ["토큰 버킷", "토큰이 일정 속도로 채워지고 요청마다 소비되는 알고리즘"],
      ["429 Too Many Requests", "요청 한도 초과를 알리는 상태 코드"],
      ["Retry-After", "언제 다시 시도할지 알려 주는 응답 헤더"],
      ["버스트", "짧은 시간에 몰리는 요청"],
    ],
  },

  /* ---------- 13-4 백프레셔 ---------- */
  {
    id: "backpressure", file: "ch13/04-backpressure.html",
    title: "백프레셔 (Backpressure)",
    summary: "받는 쪽이 감당 못하면 보내는 쪽 속도를 늦추게 신호를 보낸다. 무한 버퍼는 해결책이 아니라 시한폭탄",
    analogy: {
      icon: "🚰", title: "꽉 찬 세면대",
      text: [
        "배수구(처리 속도)보다 수도꼭지(유입 속도)가 세면 세면대가 넘쳐요. <b>세면대를 더 크게</b> 만드는 건 넘치는 시간을 늦출 뿐이에요.",
        "해결은 배수구가 <b>'천천히!'라고 신호</b>를 보내 수도꼭지를 잠그게 하는 것, 또는 넘치는 물을 <b>일부 버리는</b> 거예요.",
      ],
    },
    scene: {
      nodes: [
        { id: "p", kind: "box", label: "생산자: 초당 1,000건", x: 30, y: 150, w: 170, h: 50, color: "orange" },
        { id: "buf", kind: "box", label: "버퍼 / 큐", x: 290, y: 150, w: 200, h: 50, color: "gray" },
        { id: "c", kind: "box", label: "소비자: 초당 300건", x: 590, y: 150, w: 180, h: 50, color: "blue" },
        { id: "over", kind: "box", label: "큐 무한 증가 → 메모리 폭발 · 지연 폭증", x: 210, y: 270, w: 360, h: 40, color: "red", hidden: true },
        { id: "sig", kind: "box", label: "신호: 그만! (bounded 큐 · 503 · 대기)", x: 210, y: 40, w: 360, h: 40, color: "green", hidden: true },
      ],
      links: [{ from: "p", to: "buf" }, { from: "buf", to: "c" }],
    },
    steps: [
      { title: "속도 차이", text: "생산자는 초당 1,000건을 보내는데 소비자는 300건만 처리해요. 차이(700건/초)는 어딘가에 <b>쌓여요</b>.",
        do: [{ move: [{ path: "p buf", label: "1000/s", color: "orange" }, { path: "buf c", label: "300/s", color: "blue", delay: 500 }] }] },
      { title: "버퍼는 시간만 번다", text: "큐가 무한하면 메모리가 터지고, 맨 뒤 메시지는 <b>몇 시간 뒤</b>에야 처리돼요. 그때쯤엔 이미 쓸모없는 데이터예요.",
        do: [{ show: "over" }, { hl: "buf over" }] },
      { title: "백프레셔: 거꾸로 신호", text: "소비자가 감당 못하면 <b>생산자에게 늦추라는 신호</b>를 보내요: 큐에 크기 제한(가득 차면 생산자 대기), HTTP 503·429, TCP 윈도우 축소.",
        do: [{ hide: "over" }, { show: "sig" }, { move: { path: "c buf p", label: "늦춰!", color: "green" } }] },
      { title: "세 가지 선택", text: "넘치는 부하엔 <b>① 늦추기</b>(생산자 대기·차단) <b>② 버퍼링</b>(제한된 크기 안에서만) <b>③ 버리기</b>(오래되거나 덜 중요한 것 drop, 샘플링). 상황에 맞게 골라요.",
        do: [{ note: { id: "n1", x: 400, y: 280, text: "늦추기 · 제한된 버퍼 · 버리기", color: "purple" } }] },
      { title: "소비자 늘리기도 함께", text: "큐 길이를 지표로 <b>워커 수를 자동 조정</b>하면 처리 속도를 끌어올릴 수 있어요. 단, 그 뒤의 DB가 견딜 수 있는지가 진짜 한계예요.",
        do: [{ hl: "c" }] },
    ],
    explain: [
      "<b>백프레셔</b>는 데이터 흐름에서 하류(소비자)가 상류(생산자)에게 처리 가능한 속도를 알려 흐름을 조절하는 메커니즘이에요. 없으면: 무한 큐 → 메모리 고갈(OOM), 지연 폭증(대기 시간 = 큐 길이 ÷ 처리율), 타임아웃 후 재시도가 또 부하를 키우는 악순환, 결국 연쇄 장애.",
      "<b>구현 예</b>: <b>제한된 큐</b>(bounded queue: 가득 차면 put이 대기하거나 실패), 리액티브 스트림의 request(n)(소비자가 받을 만큼 요청: RxJava, Reactor, Node streams의 highWaterMark·pause/resume), TCP 흐름 제어(수신 윈도우), gRPC·HTTP/2 흐름 제어, Kafka 컨슈머의 pull 모델(소비자가 자기 속도로 가져감), 서버 측 <b>동시 요청 수 제한</b>과 초과 시 503(+Retry-After), 로드 밸런서의 대기열 제한.",
      "<b>부하 처리 전략 조합</b>: 늦추기(백프레셔) vs 버퍼링(제한 크기) vs 드롭(로드 셰딩: 낮은 우선순위·오래된 요청부터 버리기, 지표·로그는 샘플링). 큐 기반 시스템에서는 <b>큐 길이·가장 오래된 메시지 나이</b>를 핵심 지표로 보고, 일정 나이를 넘은 메시지는 TTL로 버리거나 DLQ로 보내요. 클라이언트도 503·429를 받으면 지수 백오프 + 지터로 재시도해야 백프레셔가 제 역할을 해요.",
    ],
    points: [
      "백프레셔 = 소비자가 생산자에게 <b>'늦춰'라고 신호</b>",
      "<b>무한 버퍼는 시한폭탄</b>: 메모리 고갈·지연 폭증",
      "선택지: <b>늦추기 · 제한된 버퍼 · 버리기</b>",
      "도구: bounded 큐, 동시성 제한 + <b>503</b>, pull 모델, 스트림 흐름 제어",
      "지표: <b>큐 길이 · 가장 오래된 메시지 나이</b>",
    ],
    practice: [
      { tag: "Django", text: "Celery 워커가 밀릴 때 무작정 큐에 계속 넣지 말고, 큐 길이를 확인해 일정 이상이면 '접수됨, 나중에 처리' 상태로 두거나 새 작업 등록을 지연시키세요. worker_prefetch_multiplier=1로 워커가 처리 못할 작업까지 미리 가져가 쌓아 두는 것도 막을 수 있어요." },
      { tag: "AWS", text: "SQS의 ApproximateAgeOfOldestMessage에 경보를 걸고, 같은 지표로 ECS 워커 서비스를 스텝 스케일링하세요. 메시지 보존 기간(MessageRetentionPeriod)과 DLQ를 설정하면 처리 못한 메시지가 무한히 쌓이지 않아요. Lambda의 SQS 트리거는 최대 동시성(maximum concurrency)으로 DB가 견딜 만큼만 소비하게 제한할 수 있어요." },
    ],
    tables: [{
      title: "넘치는 부하 처리 전략",
      head: ["전략", "동작", "적합"],
      rows: [
        ["늦추기 (백프레셔)", "생산자 대기·차단·거절 신호", "데이터 유실 불가"],
        ["제한된 버퍼링", "정해진 크기까지만 쌓기", "짧은 버스트 흡수"],
        ["버리기 (드롭·샘플링)", "오래되거나 덜 중요한 것 폐기", "지표·로그·실시간 위치"],
        ["소비자 확장", "워커 수 증가", "DB 등 후단 여유가 있을 때"],
      ],
    }],
    terms: [
      ["백프레셔", "하류가 상류에 처리 가능한 속도를 알려 흐름을 조절하는 것"],
      ["bounded 큐", "크기 제한이 있는 큐"],
      ["흐름 제어", "수신 측 여유에 맞춰 송신 속도를 조절하는 것"],
      ["pull 모델", "소비자가 자기 속도로 데이터를 가져가는 방식"],
      ["OOM", "메모리 부족으로 프로세스가 종료되는 것"],
    ],
  },

  /* ---------- 13-5 부하 이동 ---------- */
  {
    id: "load-shifting", file: "ch13/05-load-shifting.html",
    title: "부하 이동 (Load Shifting)",
    summary: "급하지 않은 일은 한가한 시간·한가한 곳으로 옮긴다. 피크를 깎아 같은 자원으로 더 많이 처리한다",
    analogy: {
      icon: "🧺", title: "심야 전기로 빨래",
      text: [
        "전기 요금이 비싼 낮 시간에 세탁기·건조기를 다 돌리지 않고 <b>심야 시간</b>으로 예약해요. 하는 일은 같은데 <b>피크 부담</b>과 비용이 줄어요.",
        "서버도 마찬가지예요. 지금 꼭 할 필요 없는 일은 <b>나중에, 한가한 곳에서</b> 해요.",
      ],
    },
    scene: {
      nodes: [
        { id: "peak", kind: "box", label: "낮 피크: 사용자 요청 처리", x: 30, y: 40, w: 330, h: 60, color: "red" },
        { id: "night", kind: "box", label: "새벽: 리포트 · 집계 · 정리 배치", x: 440, y: 40, w: 330, h: 60, color: "blue" },
        { id: "req", kind: "box", label: "주문 접수 (즉시 응답)", x: 30, y: 170, w: 220, h: 46, color: "green" },
        { id: "q", icon: "📬", label: "큐", x: 370, y: 193, size: 44 },
        { id: "w", kind: "box", label: "워커: 평탄한 속도로 처리", x: 500, y: 170, w: 270, h: 46, color: "orange" },
        { id: "geo", kind: "box", label: "다른 리전·스팟 인스턴스로 이동", x: 230, y: 290, w: 340, h: 40, color: "purple", hidden: true },
      ],
      links: [{ from: "req", to: "q" }, { from: "q", to: "w" }],
    },
    steps: [
      { title: "피크와 골짜기", text: "트래픽은 시간대별로 출렁여요. <b>피크</b>에 맞춰 서버를 두면 나머지 시간엔 놀고, 피크를 못 맞추면 장애가 나요.",
        do: [{ hl: "peak night" }] },
      { title: "시간 이동: 배치", text: "일일 리포트, 통계 집계, 오래된 데이터 정리, 대량 메일은 <b>새벽 배치</b>로 옮겨요. 낮의 DB를 사용자 요청에 양보해요.",
        do: [{ hl: "night" }, { note: { id: "n1", x: 605, y: 120, text: "cron · EventBridge 스케줄", color: "blue" } }] },
      { title: "큐로 피크 깎기", text: "요청이 몰리면 접수만 하고 <b>큐에 넣어</b> 워커가 <b>평탄한 속도</b>로 처리해요(큐 기반 부하 평준화). 피크가 큐 길이로 흡수돼요.",
        do: [{ clearNotes: true }, { move: [{ path: "req q", label: "접수", color: "green" }, { path: "req q", label: "접수", color: "green", delay: 200 }, { path: "req q", label: "접수", color: "green", delay: 400 }, { path: "q w", label: "일정 속도", color: "orange", delay: 600 }] }] },
      { title: "장소 이동", text: "급하지 않은 계산은 <b>싼 자원</b>(스팟 인스턴스)이나 <b>여유 있는 리전</b>, 탄소 배출이 적은 시간·지역으로 옮기기도 해요.",
        do: [{ show: "geo" }, { hl: "geo" }] },
      { title: "미리 해 두기", text: "반대로 피크 전에 <b>미리 계산</b>해 두는 것도 부하 이동이에요: 캐시 예열, 랭킹·추천 사전 계산, 이벤트 전 스케일 아웃 예약.",
        do: [{ note: { id: "n2", x: 400, y: 125, text: "캐시 예열 · 사전 계산 · 예약 확장", color: "green" } }] },
    ],
    explain: [
      "<b>부하 이동</b>은 작업 부하를 시간적·공간적으로 재배치해 피크를 낮추는 기법이에요(전력망의 load shifting에서 온 말). 효과: 피크 용량(=비용) 감소, 사용자 요청 지연 안정화, 자원 활용률 향상, 장애 위험 감소.",
      "<b>시간 이동</b>: 배치 작업 스케줄링(비피크 시간 cron, EventBridge Scheduler, Celery beat), 큐 기반 부하 평준화(Queue-Based Load Leveling: 접수와 처리를 분리), 지연 허용 작업 표시(이메일 다이제스트, 통계), <b>사전 계산</b>(materialized view, 캐시 예열, 랭킹 미리 계산), 예정된 이벤트 전 <b>예약 스케일링</b>(타임세일·방송 시작 시각). <b>공간 이동</b>: 다른 리전·AZ로 분산, 엣지(CDN·Lambda@Edge)로 계산 이동, 클라이언트로 일부 연산 이동, 스팟·예약 인스턴스 활용, 탄소 인지 컴퓨팅(전력 탄소 강도가 낮은 시간·지역).",
      "<b>주의</b>: 배치가 너무 커지면 새벽 시간에 끝나지 않고 아침 피크와 겹쳐요(배치 시간 모니터링·분할 처리), 배치도 DB에 부하를 주므로 읽기 복제본이나 분석 DB(OLAP)로 돌리기, 시간대가 다른 글로벌 서비스엔 '새벽'이 없음, 사용자에게 처리 지연을 알리는 UX(접수 완료 → 처리 중 → 완료 알림).",
    ],
    points: [
      "부하 이동 = 급하지 않은 일을 <b>한가한 시간·장소</b>로",
      "시간: <b>야간 배치 · 큐 평준화 · 사전 계산 · 예약 확장</b>",
      "장소: <b>다른 리전 · 엣지 · 스팟 인스턴스</b>",
      "효과: <b>피크 용량·비용 감소</b>, 지연 안정화",
      "주의: 배치가 피크와 겹치지 않게, <b>복제본·분석 DB</b>에서",
    ],
    practice: [
      { tag: "Django", text: "업무 시스템의 월말 집계·CSV 일괄 출력처럼 무거운 처리는 Celery beat(crontab(hour=3, minute=0))로 새벽에 돌리고, 결과를 집계 테이블에 저장해 낮에는 그 테이블만 조회하게 하세요. 사용자가 요청하는 대용량 내보내기는 '요청 접수 → 완료 시 메일·알림' 방식으로 큐에 넘기면 웹 응답이 빨라져요." },
      { tag: "AWS", text: "ECS·Auto Scaling의 예약 스케일링(scheduled action)으로 업무 시작 전 8시 30분에 태스크를 늘리고 밤에는 줄이면 비용이 절약돼요. 야간 배치는 Fargate Spot이나 EC2 스팟으로 돌리면 크게 저렴해져요(중단돼도 재시작 가능한 작업이어야 해요)." },
    ],
    tables: [{
      title: "부하 이동 기법",
      head: ["기법", "이동 방향", "예"],
      rows: [
        ["배치 스케줄링", "시간 → 비피크", "야간 집계, 데이터 정리"],
        ["큐 기반 평준화", "시간 → 뒤로 분산", "주문 접수 후 워커 처리"],
        ["사전 계산·캐시 예열", "시간 → 앞으로", "랭킹, 추천, 대시보드"],
        ["예약 스케일링", "용량 → 피크 전 준비", "타임세일 전 확장"],
        ["지역·자원 이동", "공간 → 싼·여유 있는 곳", "스팟, 다른 리전, 엣지"],
      ],
    }],
    terms: [
      ["부하 이동", "작업을 다른 시간·장소로 옮겨 피크를 낮추는 것"],
      ["큐 기반 부하 평준화", "큐로 요청을 받아 일정 속도로 처리하는 패턴"],
      ["배치 처리", "모아 둔 작업을 한꺼번에 처리하는 방식"],
      ["캐시 예열", "트래픽 전에 캐시를 미리 채워 두는 것"],
      ["스팟 인스턴스", "중단될 수 있는 대신 저렴한 클라우드 자원"],
      ["예약 스케일링", "정해진 시각에 자원 수를 조정하는 것"],
    ],
  },

  /* ---------- 13-6 서킷 브레이커 ---------- */
  {
    id: "circuit-breaker", file: "ch13/06-circuit-breaker.html",
    title: "서킷 브레이커",
    summary: "계속 실패하는 의존성 호출을 일정 시간 아예 끊어 빠르게 실패시킨다. 연쇄 장애를 막는 차단기",
    analogy: {
      icon: "⚡", title: "집의 누전 차단기",
      text: [
        "전선에 문제가 생기면 <b>차단기가 내려가</b> 전기를 끊어요. 계속 흘려보내면 불이 나니까요.",
        "잠시 후 차단기를 <b>살짝 올려 봐서</b> 괜찮으면 다시 쓰고, 또 문제면 다시 내려요. 서킷 브레이커도 똑같이 동작해요.",
      ],
    },
    scene: {
      nodes: [
        { id: "app", icon: "🐍", label: "주문 서비스", x: 90, y: 175, size: 50 },
        { id: "cb", kind: "box", label: "CLOSED (정상 통과)", x: 250, y: 150, w: 220, h: 50, color: "green" },
        { id: "ext", icon: "💳", label: "결제 API", x: 690, y: 175, size: 50 },
        { id: "st", kind: "box", label: "CLOSED → (실패율 50%↑) → OPEN → (30초 후) → HALF-OPEN", x: 60, y: 290, w: 680, h: 40, color: "gray" },
        { id: "fb", kind: "box", label: "즉시 실패 → 폴백 (나중에 결제 · 안내)", x: 230, y: 40, w: 340, h: 40, color: "orange", hidden: true },
      ],
      links: [{ from: "app", to: "cb" }, { from: "cb", to: "ext" }],
    },
    steps: [
      { title: "닫힘: 정상 통과", text: "평소엔 <b>CLOSED</b> 상태로 요청을 그대로 보내면서 성공·실패를 세요.",
        do: [{ move: [{ path: "app cb ext", label: "요청", color: "green" }, { path: "ext cb app", label: "200", color: "green", delay: 900 }] }] },
      { title: "실패가 쌓인다", text: "결제 API가 느려져 타임아웃이 반복돼요. 매 요청이 몇 초씩 기다리면 우리 서버의 워커·연결이 <b>모두 묶여</b> 우리까지 죽어요.",
        do: [{ color: { ext: "red" } }, { move: [{ path: "app cb ext", label: "타임아웃", color: "red" }, { path: "app cb ext", label: "타임아웃", color: "red", delay: 400 }] }] },
      { title: "열림: 바로 실패", text: "실패율이 기준을 넘으면 <b>OPEN</b>. 이제 결제 API를 <b>호출하지 않고 즉시 실패</b>시켜 폴백으로 넘겨요. 우리 자원도 지키고, 망가진 상대도 숨 쉬게 해 줘요.",
        do: [{ text: { cb: "OPEN (즉시 실패)" } }, { color: { cb: "red" } }, { show: "fb" }, { move: { path: "app cb", label: "fail fast", color: "orange" } }] },
      { title: "반열림: 시험 호출", text: "대기 시간(예: 30초)이 지나면 <b>HALF-OPEN</b>. 소수의 요청만 시험으로 보내 봐요.",
        do: [{ text: { cb: "HALF-OPEN (시험)" } }, { color: { cb: "orange" } }, { move: { path: "app cb ext", label: "시험 1건", color: "orange" } }] },
      { title: "회복하면 다시 닫힘", text: "시험이 성공하면 <b>CLOSED</b>로 복귀, 실패하면 다시 OPEN. 상태 변화는 반드시 <b>로그·지표·알림</b>으로 남겨요.",
        do: [{ text: { cb: "CLOSED (복구)" } }, { color: { cb: "green" } }, { hide: "fb" }, { move: { path: "ext cb app", label: "200", color: "green" } }] },
    ],
    explain: [
      "<b>서킷 브레이커</b>(Michael Nygard, 'Release It!')는 원격 호출을 감싸 실패를 감시하다가 임계치를 넘으면 호출을 차단하는 회복성 패턴이에요. 상태: <b>CLOSED</b>(정상, 실패 집계), <b>OPEN</b>(즉시 실패, 설정 시간 동안), <b>HALF-OPEN</b>(제한된 시험 요청으로 회복 확인). 설정값: 실패율·느린 호출 비율 임계치, 최소 호출 수, 집계 윈도우(횟수·시간), OPEN 유지 시간, HALF-OPEN 시험 요청 수.",
      "<b>왜 필요한가</b>: 응답 없는 의존성에 계속 요청하면 스레드·연결·메모리가 대기에 묶여 <b>호출하는 쪽까지 장애</b>(연쇄 실패). 서킷 브레이커는 <b>빠른 실패</b>로 자원을 지키고, 과부하 상태의 상대에게 회복 시간을 줘요. 함께 쓰는 패턴: <b>타임아웃</b>(가장 기본), <b>재시도</b>(지수 백오프 + 지터, 멱등 요청만, 재시도 예산), <b>벌크헤드</b>(의존성별 연결 풀·스레드 풀 분리로 한 의존성이 전부를 잡아먹지 않게), <b>폴백</b>(13-2).",
      "<b>구현</b>: 라이브러리(Python: pybreaker, purgatory, aiobreaker / Java: Resilience4j / .NET: Polly), 서비스 메시·프록시(Envoy의 outlier detection·connection limits, Istio DestinationRule), AWS ECS 배포 서킷 브레이커(배포 실패 자동 롤백, 이름은 같지만 용도가 달라요). 주의: 재시도가 서킷 브레이커 밖에 있으면 OPEN 상태에도 계속 두드리게 되고, 여러 서버가 각자 상태를 갖는다는 점(보통 괜찮음)을 이해해야 해요.",
    ],
    points: [
      "<b>CLOSED → OPEN → HALF-OPEN</b> 세 상태",
      "실패가 기준을 넘으면 <b>호출 차단·즉시 실패</b> (fail fast)",
      "목적: <b>연쇄 장애 방지</b> + 상대에게 회복 시간",
      "짝꿍: <b>타임아웃 · 백오프 재시도 · 벌크헤드 · 폴백</b>",
      "상태 변화는 <b>로그·지표·알림</b>으로",
    ],
    practice: [
      { tag: "Python", text: "pybreaker 예: payment_breaker = pybreaker.CircuitBreaker(fail_max=5, reset_timeout=30); @payment_breaker def charge(...): return httpx.post(url, timeout=3). OPEN 상태에선 CircuitBreakerError가 바로 나니 이를 잡아 '결제 지연 안내 + 주문은 결제 대기 상태로 저장' 같은 폴백을 실행하세요. Celery 작업이라면 이후 재시도로 처리할 수 있어요." },
      { tag: "실무", text: "외부 API 연계가 많은 SI 프로젝트에서는 '모든 외부 호출에 timeout 필수'를 코딩 규칙으로 정하는 것만으로도 장애의 상당수를 막을 수 있어요. requests·httpx의 기본값은 타임아웃이 없거나(requests) 길 수 있어서, 명시하지 않으면 한 외부 시스템의 지연이 전체 서비스 정지로 이어져요." },
    ],
    tables: [{
      title: "서킷 브레이커 상태",
      head: ["상태", "동작", "전환 조건"],
      rows: [
        ["CLOSED", "요청 통과, 실패 집계", "실패율이 임계치 초과 → OPEN"],
        ["OPEN", "호출 없이 즉시 실패 (폴백)", "대기 시간 경과 → HALF-OPEN"],
        ["HALF-OPEN", "소수 시험 요청만 통과", "성공 → CLOSED / 실패 → OPEN"],
      ],
    }, {
      title: "회복성 패턴 묶음",
      head: ["패턴", "막는 것"],
      rows: [["타임아웃", "무한 대기"], ["재시도 (백오프+지터)", "일시적 오류"], ["서킷 브레이커", "지속적 실패에 대한 반복 호출"], ["벌크헤드", "한 의존성이 모든 자원 점유"], ["폴백", "실패 시 빈 화면·오류"]],
    }],
    terms: [
      ["서킷 브레이커", "실패하는 호출을 일정 시간 차단하는 회복성 패턴"],
      ["fail fast", "기다리지 않고 즉시 실패를 반환하는 것"],
      ["HALF-OPEN", "회복 여부를 시험 요청으로 확인하는 상태"],
      ["벌크헤드", "자원을 칸막이로 나눠 장애 전파를 막는 패턴"],
      ["지터", "재시도 간격에 섞는 무작위 값 (동시 재시도 분산)"],
      ["재시도 예산", "전체 요청 대비 재시도 비율의 상한"],
    ],
  },

  /* ---------- 13-7 모니터링 ---------- */
  {
    id: "monitoring", file: "ch13/07-monitoring.html",
    title: "모니터링",
    summary: "미리 정한 지표를 수집해 대시보드로 보고, 이상하면 알림을 받는다. 무엇을 볼지는 골든 시그널부터",
    analogy: {
      icon: "🚘", title: "자동차 계기판",
      text: [
        "운전 중엔 <b>속도·연료·엔진 온도</b> 같은 핵심 수치만 계기판에 띄워 놓고, 이상하면 <b>경고등</b>이 켜져요.",
        "모니터링은 서비스의 계기판이에요. <b>무엇을 띄울지</b>(지표)와 <b>언제 경고등을 켤지</b>(알림 기준)를 미리 정해 둬요.",
      ],
    },
    scene: {
      nodes: [
        { id: "app", icon: "🐍", label: "앱 · DB · 서버", x: 90, y: 175, size: 50 },
        { id: "col", kind: "box", label: "수집 (CloudWatch · Prometheus)", x: 220, y: 150, w: 240, h: 50, color: "gray" },
        { id: "dash", kind: "box", label: "대시보드: 지연 · 트래픽 · 오류 · 포화", x: 520, y: 40, w: 270, h: 50, color: "blue" },
        { id: "alert", kind: "box", label: "알림: p99 > 1초 5분 지속", x: 540, y: 150, w: 250, h: 50, color: "red", hidden: true },
        { id: "oncall", icon: "📟", label: "담당자 (Slack · 전화)", x: 665, y: 290, size: 44, hidden: true },
        { id: "up", kind: "box", label: "외부 상태 확인 (헬스 체크)", x: 220, y: 290, w: 240, h: 40, color: "green" },
      ],
      links: [{ from: "app", to: "col" }, { from: "col", to: "dash" }, { id: "la", from: "col", to: "alert", hidden: true }, { id: "lo", from: "alert", to: "oncall", hidden: true }, { from: "up", to: "app", dashed: true }],
    },
    steps: [
      { title: "지표 수집", text: "CPU·메모리 같은 <b>인프라 지표</b>와 요청 수·지연·오류율 같은 <b>애플리케이션 지표</b>를 주기적으로 수집해 시계열로 저장해요.",
        do: [{ move: { path: "app col", label: "메트릭", color: "gray" } }] },
      { title: "골든 시그널", text: "무엇을 볼지 모르겠으면 <b>4대 골든 시그널</b>: <b>지연</b>(Latency), <b>트래픽</b>(Traffic), <b>오류</b>(Errors), <b>포화도</b>(Saturation, 자원이 얼마나 찼나).",
        do: [{ hl: "dash" }, { move: { path: "col dash", label: "시각화", color: "blue" } }] },
      { title: "증상에 알림을 건다", text: "'CPU 80%'보다 '<b>사용자가 겪는 증상</b>'(p99 지연 1초 초과 5분 지속, 오류율 1% 초과)에 알림을 걸어요. 원인 지표는 대시보드로 조사할 때 봐요.",
        do: [{ show: "alert la" }, { hl: "alert" }] },
      { title: "사람에게 전달", text: "알림은 <b>조치가 필요한 것만</b> 담당자에게(Slack·전화). 쓸데없는 알림이 많으면 진짜 알림도 무시하게 돼요(알림 피로).",
        do: [{ show: "oncall lo" }, { move: { path: "alert oncall", label: "🚨", color: "red" } }] },
      { title: "바깥에서도 확인", text: "내부 지표가 멀쩡해도 사용자가 못 들어올 수 있어요. <b>외부 헬스 체크</b>(합성 모니터링)로 실제 URL을 주기적으로 찔러 봐요.",
        do: [{ hl: "up" }, { move: { path: "up app", label: "GET /health", color: "green" } }] },
    ],
    explain: [
      "<b>모니터링</b>은 시스템 상태를 나타내는 미리 정의된 지표를 수집·시각화하고 이상 시 알림을 보내는 활동이에요. '<b>알려진 문제를 감지</b>'하는 데 강해요(관측성은 '모르는 문제를 조사'하는 능력, 다음 페이지). 수집 대상: 인프라(CPU, 메모리, 디스크, 네트워크), 런타임(워커 수, GC), 애플리케이션(RPS, 지연 분포, 오류율, 큐 길이), 비즈니스(주문 수, 결제 성공률, 가입 수), 외부(합성 모니터링, 인증서 만료).",
      "<b>지표 프레임워크</b>: Google SRE의 <b>골든 시그널</b>(Latency, Traffic, Errors, Saturation), <b>RED</b>(요청 중심: Rate, Errors, Duration — 서비스용), <b>USE</b>(자원 중심: Utilization, Saturation, Errors — 서버·DB용). 지연은 평균이 아니라 <b>백분위수</b>(p50·p95·p99)로 봐요(평균은 느린 꼬리를 숨겨요).",
      "<b>SLI·SLO·SLA</b>: SLI(서비스 수준 지표: 성공 요청 비율 등), <b>SLO</b>(내부 목표: 30일간 99.9% 성공), SLA(고객과의 계약, 위반 시 보상). <b>에러 버짓</b>(100% − SLO = 허용 실패량)을 다 쓰면 기능 개발보다 안정화를 우선해요. 알림 원칙: 증상 기반, 조치 가능, 중요도 구분(즉시 호출 vs 업무 시간 티켓), 런북 링크 첨부, SLO 소진 속도(burn rate) 알림. 도구: CloudWatch, Prometheus + Grafana, Datadog, New Relic, Zabbix, UptimeRobot·Route 53 헬스 체크.",
    ],
    points: [
      "모니터링 = <b>정해진 지표</b> 수집 · 대시보드 · 알림",
      "<b>골든 시그널</b>: 지연 · 트래픽 · 오류 · 포화도 (RED · USE)",
      "지연은 평균 말고 <b>p95 · p99</b>",
      "알림은 <b>사용자 증상 기반 · 조치 가능한 것만</b>",
      "<b>SLO · 에러 버짓</b>, 외부 <b>합성 모니터링</b>",
    ],
    practice: [
      { tag: "AWS", text: "ALB의 TargetResponseTime(p99), HTTPCode_Target_5XX_Count, RequestCount와 RDS의 CPUUtilization·DatabaseConnections·FreeStorageSpace로 CloudWatch 대시보드를 만들고, 5XX 비율과 p99 지연에 CloudWatch 알람 → SNS → Slack(Amazon Q Developer in chat applications)으로 연결하는 것이 기본 세트예요." },
      { tag: "Django", text: "django-prometheus를 넣으면 요청 수·지연·DB 쿼리 지표가 /metrics로 노출돼요. 헬스 체크용 /health 엔드포인트는 DB 연결까지 확인하는 버전(readiness)과 프로세스만 확인하는 버전(liveness)을 구분하면 ALB·ECS 헬스 체크가 정확해져요." },
    ],
    tables: [{
      title: "지표 프레임워크",
      head: ["프레임워크", "항목", "대상"],
      rows: [
        ["골든 시그널", "지연 · 트래픽 · 오류 · 포화도", "사용자 대면 시스템 전반"],
        ["RED", "Rate · Errors · Duration", "API·마이크로서비스"],
        ["USE", "Utilization · Saturation · Errors", "CPU·메모리·디스크·DB 자원"],
      ],
    }, {
      title: "SLI · SLO · SLA",
      head: ["", "의미", "예"],
      rows: [["SLI", "측정 지표", "성공 응답 비율, p99 지연"], ["SLO", "내부 목표", "30일간 99.9% 성공"], ["SLA", "고객 계약", "99.5% 미달 시 요금 환불"], ["에러 버짓", "허용 실패량", "30일 중 약 43분"]],
    }],
    terms: [
      ["모니터링", "정해진 지표를 수집·감시하고 이상 시 알리는 활동"],
      ["골든 시그널", "지연·트래픽·오류·포화도 4대 핵심 지표"],
      ["백분위수 (p99)", "요청의 99%가 그 값 이하인 응답 시간"],
      ["SLO", "서비스 수준 목표"],
      ["에러 버짓", "SLO가 허용하는 실패의 양"],
      ["합성 모니터링", "외부에서 가상 요청을 보내 가용성을 확인하는 것"],
    ],
  },

  /* ---------- 13-8 관측성 ---------- */
  {
    id: "observability", file: "ch13/08-observability.html",
    title: "관측성 (Observability)",
    summary: "미리 예상하지 못한 문제도 바깥 출력만으로 '왜'를 알아낼 수 있는 능력. 로그·메트릭·트레이스의 세 기둥",
    analogy: {
      icon: "🩺", title: "건강 검진 vs 정밀 진단",
      text: [
        "<b>모니터링</b>은 체온·혈압을 정기적으로 재고 기준을 넘으면 경고하는 것. '열이 난다'는 알려 줘요.",
        "<b>관측성</b>은 혈액 검사·CT·진료 기록을 맞춰 보며 <b>처음 보는 증상의 원인</b>까지 추적할 수 있는 상태예요. '왜 열이 나는지'를 찾아요.",
      ],
    },
    scene: {
      nodes: [
        { id: "m", kind: "box", label: "메트릭: p99 지연 급증 (무엇이)", x: 30, y: 40, w: 300, h: 46, color: "blue" },
        { id: "t", kind: "box", label: "트레이스: 결제 → 외부 API 2.8초 (어디서)", x: 30, y: 150, w: 360, h: 46, color: "purple" },
        { id: "l", kind: "box", label: "로그: trace_id=ab12 → TLS handshake timeout (왜)", x: 30, y: 260, w: 400, h: 46, color: "green" },
        { id: "q", icon: "🔎", label: "조사하는 사람", x: 650, y: 175, size: 52 },
        { id: "id", kind: "box", label: "trace_id로 셋을 연결", x: 520, y: 290, w: 240, h: 40, color: "orange", hidden: true },
      ],
      links: [{ from: "q", to: "m", dashed: true }, { from: "q", to: "t", dashed: true }, { from: "q", to: "l", dashed: true }],
    },
    steps: [
      { title: "메트릭: 무엇이 이상한가", text: "대시보드에서 p99 지연이 급증한 걸 발견해요. 메트릭은 <b>싸고 집계가 빨라</b> '이상하다'를 알려 주지만, 원인은 말해 주지 않아요.",
        do: [{ hl: "m" }, { move: { path: "q m", label: "언제부터?", color: "blue" } }] },
      { title: "트레이스: 어디서 느린가", text: "<b>분산 트레이스</b>로 느린 요청 하나를 열어 보면 서비스·함수·쿼리별 시간이 나와요. 결제 서비스의 외부 API 호출이 2.8초를 먹고 있어요.",
        do: [{ hl: "t" }, { move: { path: "q t", label: "어디서?", color: "purple" } }] },
      { title: "로그: 왜 그런가", text: "그 트레이스의 <b>trace_id</b>로 로그를 검색하면 'TLS handshake timeout' 같은 <b>구체적 이유</b>가 나와요.",
        do: [{ hl: "l" }, { move: { path: "q l", label: "왜?", color: "green" } }] },
      { title: "연결이 핵심", text: "세 신호가 <b>같은 ID(trace_id)와 공통 속성</b>(서비스명, 버전, 사용자 ID)으로 연결돼 있어야 메트릭 → 트레이스 → 로그로 클릭 몇 번에 이동할 수 있어요.",
        do: [{ show: "id" }, { hl: "id" }] },
      { title: "고카디널리티로 질문", text: "관측성 도구는 '버전 3.2 + 도쿄 리전 + iOS 사용자만 느린가?'처럼 <b>미리 생각 못한 질문</b>을 다양한 속성으로 쪼개 물을 수 있어야 해요. 그래서 이벤트에 풍부한 속성을 담아요.",
        do: [{ note: { id: "n1", x: 650, y: 80, text: "모르는 문제를 질문할 수 있는가", color: "purple" } }] },
    ],
    explain: [
      "<b>관측성</b>은 제어 이론에서 온 말로, 시스템 외부 출력만으로 내부 상태를 추론할 수 있는 정도를 뜻해요. 소프트웨어에서는 '<b>새로운 질문을 코드 배포 없이 던져 답을 얻을 수 있는가</b>'예요. 모니터링이 '알려진 미지(known unknowns)'를 감시한다면 관측성은 '모르는 미지(unknown unknowns)'를 탐색해요. 마이크로서비스·서버리스처럼 분산된 시스템일수록 필요해요.",
      "<b>세 기둥</b>(+ 하나): <b>로그</b>(이산 이벤트 기록: 구조화 JSON, 레벨, trace_id 포함), <b>메트릭</b>(숫자 시계열: 카운터·게이지·히스토그램, 집계·알림에 강함, 카디널리티 제한), <b>트레이스</b>(요청 하나가 여러 서비스를 거치는 경로: 트레이스 = 스팬들의 트리, 각 스팬은 작업·시간·속성), 그리고 <b>프로파일</b>(지속적 CPU·메모리 프로파일링)이 네 번째 신호로 꼽혀요. 핵심은 신호들 간의 <b>상관 관계</b>(trace_id, exemplar로 메트릭 ↔ 트레이스 연결).",
      "<b>실천</b>: 구조화 로그(키-값 JSON, 요청 ID·사용자 ID·trace_id), 모든 서비스에 <b>트레이스 컨텍스트 전파</b>(W3C traceparent 헤더), 의미 있는 스팬 속성(엔드포인트, 상태, 테넌트), 샘플링 전략(헤드·테일 샘플링: 느리거나 실패한 트레이스는 남김), 비용 관리(로그 보존 기간·레벨), 배포 버전 태깅으로 '배포 후 나빠졌나' 즉시 비교. 도구: OpenTelemetry(수집 표준, 다음 페이지) + 백엔드(Grafana Loki·Tempo·Mimir, Jaeger, AWS CloudWatch·X-Ray, Datadog, Honeycomb, New Relic, Sentry).",
    ],
    points: [
      "관측성 = <b>예상 못한 문제의 '왜'</b>를 바깥 신호로 찾는 능력",
      "모니터링(알려진 문제 감시) ⊂ 관측성(모르는 문제 탐색)",
      "세 기둥: <b>메트릭</b>(무엇) · <b>트레이스</b>(어디) · <b>로그</b>(왜) + 프로파일",
      "<b>trace_id</b>로 신호를 연결하는 게 핵심",
      "<b>구조화 로그 · 컨텍스트 전파 · 풍부한 속성 · 샘플링</b>",
    ],
    practice: [
      { tag: "Django", text: "structlog나 python-json-logger로 로그를 JSON으로 출력하고, 미들웨어에서 요청마다 request_id·user_id·trace_id를 컨텍스트에 넣어 모든 로그 줄에 자동으로 붙게 하세요. CloudWatch Logs Insights에서 fields @timestamp, msg | filter trace_id = 'ab12'로 한 요청의 로그를 한 번에 볼 수 있어요." },
      { tag: "실무", text: "Sentry를 Django·React 양쪽에 붙이면 오류 스택 트레이스, 해당 요청의 브레드크럼, 성능 트레이스, 배포 버전(release)이 한 화면에서 연결돼요. 소규모 팀이 가장 적은 노력으로 관측성을 크게 높이는 방법이에요." },
    ],
    tables: [{
      title: "관측성의 신호",
      head: ["신호", "형태", "답하는 질문", "도구 예"],
      rows: [
        ["메트릭", "숫자 시계열", "무엇이·얼마나 나빠졌나", "Prometheus, CloudWatch Metrics"],
        ["트레이스", "스팬 트리 (요청 경로)", "어디서 느리거나 실패하나", "Jaeger, Tempo, X-Ray"],
        ["로그", "구조화 이벤트", "구체적으로 왜", "Loki, CloudWatch Logs, OpenSearch"],
        ["프로파일", "함수별 자원 사용", "어떤 코드가 CPU·메모리를 쓰나", "Pyroscope, CodeGuru Profiler"],
      ],
    }, {
      title: "모니터링 vs 관측성",
      head: ["", "모니터링", "관측성"],
      rows: [["대상", "알려진 문제", "예상 못한 문제"], ["질문", "미리 정한 지표가 기준을 넘었나?", "왜 이런 일이 생겼나?"], ["방법", "대시보드·알림", "신호 상관·속성별 탐색"]],
    }],
    terms: [
      ["관측성", "외부 출력으로 내부 상태를 추론할 수 있는 정도"],
      ["분산 트레이스", "요청이 여러 서비스를 거친 경로와 시간 기록"],
      ["스팬", "트레이스를 이루는 하나의 작업 단위"],
      ["trace_id", "하나의 요청 흐름 전체를 식별하는 ID"],
      ["구조화 로그", "키-값 형태(JSON)로 남기는 로그"],
      ["카디널리티", "속성이 가질 수 있는 서로 다른 값의 수"],
    ],
  },

  /* ---------- 13-9 텔레메트리와 계측 ---------- */
  {
    id: "telemetry", file: "ch13/09-telemetry.html",
    title: "계측과 텔레메트리 (OpenTelemetry)",
    summary: "코드와 시스템에 센서를 달아(계측) 신호를 원격으로 보내는 것(텔레메트리). OpenTelemetry가 업계 표준이다",
    analogy: {
      icon: "🛰️", title: "탐사선의 센서와 원격 송신",
      text: [
        "우주 탐사선에는 온도·속도·연료 <b>센서</b>(계측)가 붙어 있고, 측정값을 <b>지구로 원격 전송</b>(텔레메트리)해요.",
        "센서 규격과 송신 형식이 <b>표준</b>이면 어느 관제 센터(분석 도구)에서든 받아 볼 수 있어요. 그 표준이 OpenTelemetry예요.",
      ],
    },
    scene: {
      nodes: [
        { id: "app", kind: "box", label: "Django 앱 + OTel SDK (자동·수동 계측)", x: 30, y: 60, w: 300, h: 60, color: "blue" },
        { id: "app2", kind: "box", label: "Celery 워커 + OTel SDK", x: 30, y: 230, w: 300, h: 50, color: "blue" },
        { id: "col", kind: "box", label: "OTel Collector", x: 380, y: 135, w: 230, h: 80, color: "purple" },
        { id: "b1", kind: "box", label: "X-Ray / CloudWatch", x: 640, y: 50, w: 150, h: 40, color: "gray" },
        { id: "b2", kind: "box", label: "Grafana · Jaeger", x: 640, y: 155, w: 150, h: 40, color: "gray" },
        { id: "b3", kind: "box", label: "Datadog 등", x: 640, y: 260, w: 150, h: 40, color: "gray" },
      ],
      links: [{ from: "app", to: "col", label: "OTLP" }, { from: "app2", to: "col", label: "OTLP" }, { from: "col", to: "b1" }, { from: "col", to: "b2" }, { from: "col", to: "b3" }],
    },
    steps: [
      { title: "계측: 센서 달기", text: "<b>계측</b>(Instrumentation)은 코드가 신호를 내보내게 만드는 일이에요. 라이브러리가 Django·requests·psycopg를 <b>자동 계측</b>하고, 비즈니스 로직은 <b>수동 계측</b>(스팬·카운터 추가)해요.",
        do: [{ hl: "app app2" }] },
      { title: "텔레메트리: 원격 송신", text: "생성된 트레이스·메트릭·로그를 <b>OTLP</b>라는 표준 프로토콜로 내보내요. 이 데이터 흐름이 <b>텔레메트리</b>예요.",
        do: [{ move: [{ path: "app col", label: "trace · metric · log", color: "blue" }, { path: "app2 col", label: "trace", color: "blue", delay: 400 }] }] },
      { title: "Collector: 중간 처리", text: "<b>OTel Collector</b>가 받아서 민감 정보 제거, 속성 추가, <b>샘플링</b>, 배치 처리를 한 뒤 원하는 백엔드로 보내요.",
        do: [{ hl: "col" }] },
      { title: "벤더 중립", text: "앱 코드는 OpenTelemetry API만 알고, <b>어느 도구로 보낼지는 Collector 설정</b>으로 바꿔요. 분석 도구를 바꿔도 코드를 다시 계측할 필요가 없어요.",
        do: [{ move: [{ path: "col b1", label: "export", color: "purple" }, { path: "col b2", label: "export", color: "purple", delay: 300 }, { path: "col b3", label: "export", color: "purple", delay: 600 }] }] },
      { title: "컨텍스트 전파", text: "웹 요청 → Celery 작업 → 외부 API까지 <b>traceparent</b> 헤더·메시지 속성으로 trace_id가 전파돼야 하나의 트레이스로 이어져요.",
        do: [{ note: { id: "n1", x: 180, y: 155, text: "traceparent로 trace_id 전파", color: "orange" } }] },
    ],
    explain: [
      "<b>계측</b>(Instrumentation)은 소프트웨어가 자신의 동작을 측정 가능한 신호로 내보내도록 코드·런타임에 측정 지점을 추가하는 것, <b>텔레메트리</b>(Telemetry)는 그렇게 생성된 데이터(메트릭·로그·트레이스·프로파일)와 이를 원격으로 수집·전송하는 과정이에요. 모니터링과 관측성은 텔레메트리 위에서 이뤄져요: 계측 → 텔레메트리 수집 → 저장·분석 → 모니터링·알림·조사.",
      "<b>OpenTelemetry</b>(OTel, CNCF): OpenTracing과 OpenCensus가 합쳐진 벤더 중립 관측성 표준. 구성: <b>API</b>(계측용 인터페이스), <b>SDK</b>(언어별 구현: 샘플링·처리·내보내기), <b>자동 계측</b>(Python: opentelemetry-instrument 명령, Django·Flask·requests·psycopg·Celery 계측 패키지), <b>OTLP</b>(전송 프로토콜, gRPC/HTTP), <b>Collector</b>(receivers → processors → exporters 파이프라인), <b>시맨틱 컨벤션</b>(http.request.method, db.system 같은 표준 속성 이름), 컨텍스트 전파(W3C Trace Context, Baggage). 트레이스·메트릭·로그 신호가 안정화됐고 프로파일 신호도 개발 중이에요.",
      "<b>실무 팁</b>: 자동 계측으로 시작해 핵심 비즈니스 흐름(결제, 주문)에 수동 스팬·속성 추가, 리소스 속성(service.name, service.version, deployment.environment)은 필수, 개인 정보·비밀이 스팬 속성에 들어가지 않게 Collector에서 필터, 트래픽이 크면 테일 샘플링(오류·느린 트레이스 우선 보관), 비용은 신호량에 비례하므로 메트릭 카디널리티·로그 레벨 관리. AWS에서는 <b>AWS Distro for OpenTelemetry</b>(ADOT)와 CloudWatch Application Signals를 써요.",
    ],
    points: [
      "<b>계측</b> = 신호를 내게 만드는 것 / <b>텔레메트리</b> = 그 데이터와 원격 전송",
      "<b>OpenTelemetry</b> = 벤더 중립 표준 (API · SDK · OTLP · Collector)",
      "<b>자동 계측</b>으로 시작, 핵심 흐름은 <b>수동 스팬</b>",
      "<b>Collector</b>에서 가공·샘플링·민감 정보 제거·내보내기",
      "<b>traceparent</b> 전파, service.name·version 필수",
    ],
    practice: [
      { tag: "Django", text: "pip install opentelemetry-distro opentelemetry-exporter-otlp 후 opentelemetry-bootstrap -a install로 설치된 라이브러리용 계측을 추가하고, OTEL_SERVICE_NAME=amswet-web OTEL_EXPORTER_OTLP_ENDPOINT=http://collector:4318 opentelemetry-instrument gunicorn config.wsgi로 실행하면 코드 수정 없이 요청·DB 쿼리·외부 HTTP 호출 트레이스가 생겨요. 주문 처리 같은 핵심 로직엔 with tracer.start_as_current_span('create_order'):으로 스팬을 더해요." },
      { tag: "AWS", text: "ECS 태스크에 ADOT Collector를 사이드카 컨테이너로 붙이고 앱은 localhost:4317로 OTLP를 보내면, Collector가 트레이스는 X-Ray로, 메트릭은 CloudWatch(EMF)로 내보내요. 나중에 Grafana나 Datadog으로 바꿔도 Collector 설정만 고치면 돼요." },
    ],
    tables: [{
      title: "OpenTelemetry 구성 요소",
      head: ["구성 요소", "역할"],
      rows: [
        ["API", "코드에서 스팬·메트릭을 만드는 인터페이스"],
        ["SDK", "샘플링·배치·내보내기 구현 (언어별)"],
        ["자동 계측", "프레임워크·라이브러리를 코드 수정 없이 계측"],
        ["OTLP", "텔레메트리 전송 표준 프로토콜"],
        ["Collector", "수신 → 가공(필터·샘플링) → 여러 백엔드로 내보내기"],
        ["시맨틱 컨벤션", "속성 이름 표준 (http.*, db.*, service.*)"],
      ],
    }, {
      title: "메트릭 종류",
      head: ["종류", "의미", "예"],
      rows: [["카운터", "계속 증가하는 값", "요청 수, 오류 수"], ["게이지", "오르내리는 현재 값", "큐 길이, 메모리 사용량"], ["히스토그램", "값의 분포", "응답 시간 (p95·p99 계산)"]],
    }],
    terms: [
      ["계측", "코드가 측정 신호를 내도록 측정 지점을 추가하는 것"],
      ["텔레메트리", "시스템에서 수집·전송되는 측정 데이터"],
      ["OpenTelemetry", "벤더 중립 관측성 데이터 수집 표준"],
      ["OTLP", "OpenTelemetry 전송 프로토콜"],
      ["Collector", "텔레메트리를 받아 가공·전달하는 에이전트"],
      ["샘플링", "전체 중 일부 트레이스만 저장해 비용을 줄이는 것"],
    ],
  },
];
