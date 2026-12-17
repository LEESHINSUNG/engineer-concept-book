/* 챕터 8. 캐싱과 웹 서버 */
window.BOOK.chapters.find((c) => c.id === "ch8").concepts = [
  /* ---------- 8-1 캐싱 개요 ---------- */
  {
    id: "caching", file: "ch8/01-caching.html",
    title: "캐싱 개요",
    summary: "자주 쓰는 결과를 가까운 곳에 복사해 둔다. 어디에 둘지, 언제 버릴지가 전부다",
    analogy: {
      icon: "🍳", title: "책상 위 요리책",
      text: [
        "자주 보는 레시피를 매번 서재(DB)까지 가서 꺼내 오면 느려요. <b>책상 위에 복사본</b>을 두면 바로 봐요(캐시 적중).",
        "문제는 원본 레시피가 바뀌었을 때예요. 책상 위 복사본을 <b>언제 버리고 새로 가져올지</b> 정해야 해요(무효화).",
      ],
    },
    scene: {
      nodes: [
        { id: "b", icon: "🌐", label: "브라우저 캐시", x: 70, y: 175, size: 46 },
        { id: "cdn", icon: "🌍", label: "CDN", x: 230, y: 175, size: 46 },
        { id: "px", icon: "🚪", label: "리버스 프록시", x: 390, y: 175, size: 46 },
        { id: "app", icon: "🐍", label: "앱 (+ Redis)", x: 550, y: 175, size: 48 },
        { id: "db", icon: "🗄️", label: "DB", x: 720, y: 175, size: 48 },
        { id: "hit", kind: "box", label: "가까울수록 빠르고, 원본과 어긋날 위험도 커진다", x: 170, y: 290, w: 460, h: 40, color: "orange", hidden: true },
      ],
      links: [{ from: "b", to: "cdn" }, { from: "cdn", to: "px" }, { from: "px", to: "app" }, { from: "app", to: "db" }],
    },
    steps: [
      { title: "캐시 없는 요청", text: "캐시가 없으면 모든 요청이 <b>DB까지</b> 가요. 같은 상품 페이지를 1만 명이 보면 같은 쿼리가 1만 번 실행돼요.",
        do: [{ move: { path: "b cdn px app db", label: "매번 끝까지", color: "red" } }] },
      { title: "캐시의 층", text: "캐시는 여러 층에 있어요: <b>브라우저</b> → <b>CDN</b>(엣지) → <b>리버스 프록시</b>(Nginx) → <b>애플리케이션 캐시</b>(Redis) → DB 자체 버퍼.",
        do: [{ hl: "b cdn px app" }] },
      { title: "적중하면 거기서 끝", text: "가까운 층에서 <b>적중(hit)</b>하면 그 뒤로는 가지 않아요. 브라우저 적중이면 네트워크 요청조차 없어요.",
        do: [{ move: [{ path: "b cdn", label: "CDN hit", color: "green" }, { path: "cdn b", label: "즉시 응답", color: "green", delay: 700 }] }] },
      { title: "Cache-Aside 패턴", text: "앱 캐시의 기본: ① 캐시 조회 → ② 없으면(miss) DB 조회 → ③ 결과를 TTL과 함께 캐시에 저장. 다음 요청은 캐시에서 바로 나가요.",
        do: [{ move: [{ path: "app db", label: "miss → DB", color: "orange" }, { path: "db app", label: "저장 (TTL)", color: "blue", delay: 800 }] }] },
      { title: "가장 어려운 것: 무효화", text: "원본이 바뀌면 캐시는 <b>낡은 데이터</b>가 돼요. TTL로 자연 만료, 쓰기 시 삭제, 버전 키 중 무엇을 쓸지 정해야 해요. 얼마나 낡아도 되는지가 설계의 출발점이에요.",
        do: [{ show: "hit" }, { hl: "hit" }] },
    ],
    explain: [
      "<b>캐싱</b>은 계산·조회 결과를 더 빠른 저장소에 복사해 재사용하는 기법이에요. 효과: 지연 감소, 원본(DB·외부 API) 부하 감소, 비용 절감, 장애 시 완충. 핵심 지표: <b>적중률</b>(hit ratio), 지연, 메모리 사용량, 축출(eviction) 수.",
      "<b>캐시 패턴</b>: <b>Cache-Aside</b>(지연 로딩, 앱이 직접 관리, 가장 흔함), <b>Read-Through</b>(캐시 라이브러리가 원본 조회 대행), <b>Write-Through</b>(쓰기 시 캐시와 DB 동시 갱신), <b>Write-Behind</b>(캐시에 먼저 쓰고 나중에 DB 반영, 빠르지만 유실 위험). <b>축출 정책</b>: LRU(가장 오래 안 쓴 것), LFU(가장 적게 쓴 것), TTL 만료.",
      "<b>함정</b>: 무효화 누락(낡은 데이터), <b>캐시 스탬피드</b>(인기 키가 만료되는 순간 수많은 요청이 동시에 DB로 몰림 → 락·조기 갱신·TTL 지터로 방지), <b>캐시 관통</b>(없는 키 반복 조회 → 빈 결과도 짧게 캐시), 사용자별 데이터를 공용 캐시에 넣어 <b>남에게 노출</b>(가장 위험한 사고). '컴퓨터 과학의 어려운 두 가지는 캐시 무효화와 이름 짓기'라는 농담이 있을 정도예요.",
    ],
    points: [
      "캐시 층: <b>브라우저 → CDN → 프록시 → 앱(Redis) → DB</b>",
      "기본 패턴 = <b>Cache-Aside</b> (조회 → miss면 DB → 저장)",
      "어려운 것 = <b>무효화</b> (TTL · 쓰기 시 삭제 · 버전 키)",
      "<b>스탬피드</b>·관통 대비 (락, TTL 지터, 빈 값 캐시)",
      "<b>사용자별 데이터를 공용 캐시에</b> 넣지 않기",
    ],
    practice: [
      { tag: "Django", text: "Django 캐시 API의 cache.get_or_set('product:42', lambda: Product.objects.get(pk=42), 300)이 Cache-Aside 한 줄 구현이에요. 상품이 수정되면 post_save 시그널에서 cache.delete('product:42')로 무효화하세요. 전체 뷰는 @cache_page(60), 템플릿 일부는 {% cache %} 태그로 캐시해요." },
      { tag: "주의", text: "로그인 사용자마다 다른 페이지에 @cache_page를 붙이면 A의 화면이 B에게 보일 수 있어요. 사용자별 응답은 캐시 키에 user_id를 넣거나 vary_on_cookie를 쓰고, 개인 정보 페이지는 캐시하지 않는 게 안전해요." },
    ],
    tables: [{
      title: "캐시 쓰기 패턴",
      head: ["패턴", "동작", "장점", "단점"],
      rows: [
        ["Cache-Aside", "앱이 조회·저장·삭제", "단순, 필요한 것만 캐시", "첫 요청 느림, 무효화 직접"],
        ["Read-Through", "캐시가 원본 조회 대행", "앱 코드 단순", "캐시 계층 필요"],
        ["Write-Through", "쓰기 시 캐시·DB 동시", "항상 최신", "쓰기 지연 증가"],
        ["Write-Behind", "캐시 먼저, DB 나중", "쓰기 매우 빠름", "장애 시 유실 위험"],
      ],
    }],
    terms: [
      ["캐시 적중 / 실패", "캐시에 있음 (hit) / 없음 (miss)"],
      ["TTL", "캐시 항목의 유효 시간"],
      ["무효화", "낡은 캐시를 삭제·갱신하는 것"],
      ["축출 (Eviction)", "공간이 부족할 때 항목을 내보내는 것 (LRU 등)"],
      ["캐시 스탬피드", "만료 순간 요청이 원본으로 몰리는 현상"],
    ],
  },

  /* ---------- 8-2 클라이언트 캐시 ---------- */
  {
    id: "client-cache", file: "ch8/02-client-cache.html",
    title: "클라이언트 측 캐싱 (HTTP 캐시)",
    summary: "Cache-Control과 ETag로 브라우저·CDN이 응답을 재사용하게 한다. 가장 빠른 요청은 보내지 않은 요청",
    analogy: {
      icon: "🥛", title: "우유의 유통기한",
      text: [
        "우유에 <b>유통기한</b>이 적혀 있으면 그 전까지는 그냥 마셔요(max-age). 기한이 지나면 가게에 <b>'이거 아직 같은 거죠?'</b> 하고 물어봐요.",
        "가게가 <b>'네, 같아요'</b>라고 하면 새로 사지 않아도 돼요(304 Not Modified). 바뀌었으면 새 우유를 받아요.",
      ],
    },
    scene: {
      nodes: [
        { id: "b", icon: "🌐", label: "브라우저 (캐시)", x: 100, y: 175, size: 52 },
        { id: "srv", icon: "🐍", label: "서버", x: 690, y: 175, size: 52 },
        { id: "h1", kind: "box", label: "Cache-Control: max-age=3600 · ETag: \"v7\"", x: 230, y: 30, w: 340, h: 40, color: "green", hidden: true },
        { id: "fresh", kind: "box", label: "1시간 이내 → 요청 없이 캐시 사용", x: 230, y: 290, w: 340, h: 40, color: "blue", hidden: true },
      ],
      links: [{ from: "b", to: "srv" }],
    },
    steps: [
      { title: "첫 응답에 캐시 지시", text: "서버가 응답에 <b>Cache-Control: max-age=3600</b>(1시간 신선)과 <b>ETag</b>(내용 버전)를 붙여 보내요.",
        do: [{ show: "h1" }, { move: { path: "srv b", label: "200 + 캐시 헤더", color: "green" } }] },
      { title: "신선한 동안은 요청 없음", text: "max-age 안에서는 브라우저가 <b>서버에 묻지도 않고</b> 캐시를 써요. 네트워크 0번, 가장 빠른 응답이에요.",
        do: [{ show: "fresh" }, { hl: "fresh b" }] },
      { title: "만료 후엔 재검증", text: "기한이 지나면 <b>If-None-Match: \"v7\"</b>로 '아직 같은가요?'라고 물어요(조건부 요청).",
        do: [{ move: { path: "b srv", label: "If-None-Match: \"v7\"", color: "orange" } }] },
      { title: "304 Not Modified", text: "그대로면 서버는 <b>본문 없이 304</b>만 보내요. 브라우저는 캐시를 계속 쓰고, 전송량이 크게 줄어요. 바뀌었으면 200 + 새 본문.",
        do: [{ move: { path: "srv b", label: "304 (본문 없음)", color: "green" } }] },
      { title: "정적 파일은 파일명에 해시", text: "app.3f9a1c.js처럼 <b>파일명에 내용 해시</b>를 넣고 <b>max-age=1년, immutable</b>로 캐시해요. 내용이 바뀌면 파일명이 바뀌니 무효화가 필요 없어요. HTML은 no-cache로 항상 재검증해요.",
        do: [{ note: { id: "n1", x: 400, y: 120, text: "app.3f9a1c.js → max-age=31536000, immutable", color: "purple" } }] },
    ],
    explain: [
      "<b>HTTP 캐시</b>(RFC 9111)는 브라우저(private 캐시)와 CDN·프록시(shared 캐시)가 응답을 저장·재사용하는 규칙이에요. <b>Cache-Control</b> 지시어: max-age(신선 기간, 초), s-maxage(공유 캐시용), <b>no-cache</b>(저장은 하되 매번 재검증), <b>no-store</b>(아예 저장 금지: 민감 정보), <b>private</b>(브라우저만, CDN 금지), public, immutable(신선 기간 중 재검증 안 함), stale-while-revalidate(낡은 걸 먼저 주고 뒤에서 갱신).",
      "<b>재검증</b>: 검증자 <b>ETag</b>(내용 식별자) ↔ If-None-Match, <b>Last-Modified</b> ↔ If-Modified-Since. 일치하면 <b>304 Not Modified</b>. <b>Vary</b> 헤더는 캐시 키에 요청 헤더를 포함시켜요(Vary: Accept-Encoding, Accept-Language). Vary: Cookie는 사실상 공유 캐시를 무력화해요.",
      "실무 전략: 해시된 정적 자산(JS·CSS·이미지)은 <b>public, max-age=31536000, immutable</b>, HTML은 <b>no-cache</b>(항상 재검증해 새 자산 파일명을 가져옴), 개인화된 API 응답은 <b>private</b> 또는 <b>no-store</b>, 공용 API는 짧은 max-age + ETag. 브라우저에는 그 밖에 Service Worker 캐시(PWA 오프라인), localStorage·IndexedDB(앱 데이터)도 있고, React에서는 TanStack Query·SWR 같은 라이브러리가 클라이언트 메모리 캐시 + 재검증을 담당해요.",
    ],
    points: [
      "<b>Cache-Control</b>: max-age · no-cache · <b>no-store</b> · private · immutable",
      "신선한 동안은 <b>요청 자체가 없음</b>",
      "만료 후 <b>ETag</b>로 재검증 → <b>304</b> (본문 없음)",
      "해시 파일명 자산 = <b>1년 + immutable</b>, HTML = <b>no-cache</b>",
      "개인 데이터는 <b>private / no-store</b>",
    ],
    practice: [
      { tag: "Django", text: "Django의 ConditionalGetMiddleware를 켜면 응답에 ETag가 붙고 304 처리가 자동으로 돼요. 뷰 단위로는 @cache_control(max_age=60, private=True), @never_cache, @condition(etag_func=...)를 써요. collectstatic + ManifestStaticFilesStorage(또는 WhiteNoise의 CompressedManifestStaticFilesStorage)가 정적 파일명에 해시를 붙여 줘요." },
      { tag: "React", text: "Vite·Next.js 빌드 결과물은 이미 파일명에 해시가 들어가요. S3 + CloudFront로 배포할 때 assets/*는 Cache-Control: max-age=31536000, immutable, index.html은 no-cache로 업로드하면 배포 직후에도 사용자가 옛 화면에 갇히지 않아요." },
    ],
    tables: [{
      title: "Cache-Control 자주 쓰는 조합",
      head: ["대상", "헤더", "의미"],
      rows: [
        ["해시된 JS·CSS·이미지", "public, max-age=31536000, immutable", "1년간 재검증 없이 사용"],
        ["HTML", "no-cache", "저장하되 매번 재검증 (ETag)"],
        ["공용 API", "public, max-age=60, stale-while-revalidate=300", "1분 신선, 이후 백그라운드 갱신"],
        ["로그인 사용자 API", "private, max-age=0", "브라우저만, CDN 금지"],
        ["결제·개인정보", "no-store", "어디에도 저장 금지"],
      ],
    }, {
      title: "no-cache vs no-store",
      head: ["", "no-cache", "no-store"],
      rows: [["저장", "함", "안 함"], ["사용 전", "서버에 재검증", "항상 새로 받음"], ["용도", "HTML, 자주 바뀌는 리소스", "민감 정보"]],
    }],
    terms: [
      ["Cache-Control", "캐시 동작을 지시하는 HTTP 헤더"],
      ["ETag", "응답 내용의 버전 식별자"],
      ["304 Not Modified", "캐시가 여전히 유효함을 알리는 본문 없는 응답"],
      ["조건부 요청", "If-None-Match 등으로 변경 여부만 묻는 요청"],
      ["immutable", "신선 기간 동안 재검증하지 않아도 된다는 지시"],
      ["Vary", "캐시 키에 포함할 요청 헤더를 지정"],
    ],
  },

  /* ---------- 8-3 Redis 캐시 ---------- */
  {
    id: "redis-cache", file: "ch8/03-redis-cache.html",
    title: "Redis를 캐시로 쓰기",
    summary: "앱 서버들이 공유하는 메모리 캐시. 키 설계, TTL, 메모리 한도와 축출 정책을 정한다",
    analogy: {
      icon: "📌", title: "팀 공용 화이트보드",
      text: [
        "직원마다 개인 메모장(프로세스 메모리 캐시)에 적어 두면 서로 내용이 달라져요. <b>사무실 공용 화이트보드</b>에 적으면 모두가 같은 값을 봐요.",
        "화이트보드는 공간이 한정돼 있어서, 꽉 차면 <b>가장 오래 안 본 메모부터 지워요</b>(LRU 축출).",
      ],
    },
    scene: {
      nodes: [
        { id: "a1", icon: "🐍", label: "앱 1", x: 90, y: 80, size: 44 },
        { id: "a2", icon: "🐍", label: "앱 2", x: 90, y: 175, size: 44 },
        { id: "a3", icon: "🐍", label: "앱 3", x: 90, y: 270, size: 44 },
        { id: "rd", icon: "🟥", label: "Redis (공유 캐시)", x: 400, y: 175, size: 56 },
        { id: "db", icon: "🗄️", label: "PostgreSQL", x: 700, y: 175, size: 50 },
        { id: "key", kind: "box", label: "myapp:v2:product:42 → JSON (TTL 300s)", x: 240, y: 20, w: 320, h: 36, color: "red", hidden: true },
        { id: "mem", kind: "box", label: "maxmemory 2gb · allkeys-lru", x: 260, y: 300, w: 280, h: 36, color: "orange", hidden: true },
      ],
      links: [{ from: "a1", to: "rd" }, { from: "a2", to: "rd" }, { from: "a3", to: "rd" }, { from: "rd", to: "db", dashed: true }],
    },
    steps: [
      { title: "여러 서버가 공유", text: "앱 서버가 여러 대면 각자 메모리 캐시를 두면 값이 엇갈리고 무효화도 어려워요. <b>Redis 하나를 모두가 공유</b>하면 한 번 지우면 모두에게 반영돼요.",
        do: [{ move: [{ path: "a1 rd", label: "GET", color: "red" }, { path: "a2 rd", label: "GET", color: "red", delay: 300 }, { path: "a3 rd", label: "GET", color: "red", delay: 600 }] }] },
      { title: "키 설계", text: "키는 <b>앱:버전:종류:ID</b>처럼 이름공간을 둬요. 데이터 구조가 바뀌면 버전(v2→v3)만 올려 옛 캐시를 한꺼번에 무시할 수 있어요.",
        do: [{ show: "key" }, { hl: "key" }] },
      { title: "miss면 DB 후 저장", text: "Cache-Aside: GET이 비면 DB를 조회하고 <b>SET key value EX 300</b>으로 TTL과 함께 저장해요.",
        do: [{ move: [{ path: "a2 rd db", label: "miss → DB", color: "orange" }, { path: "db rd", label: "SET EX 300", color: "green", delay: 1000 }] }] },
      { title: "메모리 한도와 축출", text: "<b>maxmemory</b>를 정하고 캐시 용도라면 <b>allkeys-lru</b>(또는 lfu)로 꽉 찰 때 오래 안 쓴 키를 지우게 해요. 기본값 noeviction이면 꽉 찰 때 쓰기 오류가 나요.",
        do: [{ show: "mem" }, { hl: "mem" }] },
      { title: "Redis가 죽어도 서비스는 돌게", text: "캐시는 <b>없어도 동작해야</b> 해요. Redis 장애 시 예외를 잡아 DB로 바로 가게(fail-open) 하고, 타임아웃을 짧게 둬요. 대신 DB가 그 부하를 견딜 수 있는지도 확인해요.",
        do: [{ color: { rd: "red" } }, { move: { path: "a1 rd db", label: "캐시 실패 → DB 직행", color: "gray" } }] },
    ],
    explain: [
      "<b>Redis 캐시</b>는 앱 서버들이 공유하는 원격 인메모리 캐시예요(챕터 5의 키-값 DB와 같은 Redis를 '사라져도 되는 복사본' 용도로 쓰는 것). 장점: 공유·일관된 무효화, 다양한 자료구조(해시로 부분 필드, 정렬된 셋으로 랭킹 캐시), TTL, 원자적 연산, Pub/Sub로 로컬 캐시 무효화 알림, 복제·클러스터.",
      "<b>운영 설정</b>: maxmemory + maxmemory-policy(캐시 = allkeys-lru / allkeys-lfu, 영속 데이터와 섞으면 volatile-lru), 캐시 전용이면 영속성(RDB/AOF) 끄기 검토, 큰 키(수 MB 값)와 KEYS * 명령 금지(SCAN 사용, 단일 스레드라 전체가 멈춤), 연결 풀, 직렬화 형식(JSON·msgpack·pickle), 압축. 모니터링: INFO의 keyspace_hits/misses(적중률), evicted_keys, used_memory, 지연.",
      "<b>스탬피드 대책</b>: 분산 락(SET key NX EX)으로 한 요청만 DB 조회, TTL에 무작위 지터 추가, 만료 전 확률적 조기 갱신, stale 값 먼저 반환 후 비동기 갱신. <b>2단계 캐시</b>: 프로세스 로컬 캐시(아주 짧은 TTL) + Redis. AWS에서는 <b>ElastiCache</b>(Valkey/Redis OSS/Memcached)나 서버리스 ElastiCache를 써요.",
    ],
    points: [
      "여러 앱 서버가 <b>하나의 캐시를 공유</b> → 일관된 무효화",
      "키 = <b>앱:버전:종류:ID</b>, 버전 올려 일괄 무효화",
      "<b>maxmemory + allkeys-lru</b> (noeviction이면 쓰기 오류)",
      "<b>KEYS * 금지</b>, 큰 값 금지 (단일 스레드)",
      "Redis 장애에도 <b>DB로 우회</b> (fail-open, 짧은 타임아웃)",
    ],
    practice: [
      { tag: "Django", text: "Django 4.0+에는 내장 RedisCache 백엔드가 있어요: CACHES = {'default': {'BACKEND': 'django.core.cache.backends.redis.RedisCache', 'LOCATION': 'redis://...:6379/1', 'KEY_PREFIX': 'amswet', 'VERSION': 2, 'TIMEOUT': 300}}. django-redis를 쓰면 IGNORE_EXCEPTIONS=True로 Redis 장애 시 캐시를 건너뛰게 할 수 있어요." },
      { tag: "AWS", text: "ElastiCache를 캐시 전용으로 쓰면 파라미터 그룹에서 maxmemory-policy를 allkeys-lru로 바꾸세요(기본은 volatile-lru라 TTL 없는 키는 축출되지 않아요). CloudWatch의 CacheHitRate, Evictions, CurrConnections를 대시보드에 올려 두면 캐시가 제 역할을 하는지 바로 보여요." },
    ],
    tables: [{
      title: "maxmemory-policy",
      head: ["정책", "동작", "용도"],
      rows: [
        ["noeviction", "꽉 차면 쓰기 오류", "데이터 유실 불가 저장소"],
        ["allkeys-lru", "모든 키 중 오래 안 쓴 것 삭제", "순수 캐시 (권장)"],
        ["allkeys-lfu", "모든 키 중 적게 쓴 것 삭제", "인기 편중이 큰 캐시"],
        ["volatile-lru", "TTL 있는 키 중 LRU 삭제", "캐시 + 영속 데이터 혼용"],
        ["volatile-ttl", "만료가 가까운 키부터 삭제", "TTL로 우선순위 관리"],
      ],
    }],
    terms: [
      ["원격 캐시", "네트워크로 접근하는 별도 캐시 서버"],
      ["키 이름공간", "접두사로 키를 구분·그룹화하는 규칙"],
      ["maxmemory", "Redis가 쓸 최대 메모리"],
      ["LRU / LFU", "최근 가장 안 쓴 것 / 가장 적게 쓴 것부터 축출"],
      ["fail-open", "캐시 장애 시 원본으로 우회해 서비스를 유지"],
      ["ElastiCache", "AWS 관리형 인메모리 캐시 서비스"],
    ],
  },

  /* ---------- 8-4 Memcached ---------- */
  {
    id: "memcached", file: "ch8/04-memcached.html",
    title: "Memcached",
    summary: "오직 캐시만을 위한 단순한 분산 메모리 저장소. 멀티스레드로 빠르고, 기능은 문자열 키-값뿐",
    analogy: {
      icon: "🗒️", title: "포스트잇 벽",
      text: [
        "Redis가 서랍·목록·순위표까지 갖춘 <b>다용도 수납장</b>이라면, Memcached는 <b>포스트잇만 붙이는 벽</b>이에요.",
        "기능은 단순하지만 여러 사람이 <b>동시에</b> 붙이고 떼기 좋고, 벽을 더 세우면(서버 추가) 그만큼 넓어져요.",
      ],
    },
    scene: {
      nodes: [
        { id: "app", icon: "🐍", label: "앱 (클라이언트 해싱)", x: 100, y: 175, size: 52 },
        { id: "m1", icon: "🟦", label: "Memcached 1", x: 520, y: 60, size: 44 },
        { id: "m2", icon: "🟦", label: "Memcached 2", x: 520, y: 175, size: 44 },
        { id: "m3", icon: "🟦", label: "Memcached 3", x: 520, y: 290, size: 44 },
        { id: "slab", kind: "box", label: "슬랩 · LRU · 비영속", x: 600, y: 150, w: 190, h: 50, color: "blue", hidden: true },
      ],
      links: [{ from: "app", to: "m1" }, { from: "app", to: "m2" }, { from: "app", to: "m3" }],
    },
    steps: [
      { title: "키-값 문자열만", text: "Memcached는 <b>get / set / delete / incr</b> 정도만 해요. 값은 바이트 문자열(기본 최대 1MB)이에요. 리스트·정렬·영속성은 없어요.",
        do: [{ move: { path: "app m2", label: "set page:home", color: "blue" } }] },
      { title: "클라이언트가 서버를 고름", text: "서버끼리는 서로 몰라요. <b>클라이언트</b>가 키를 해싱해서 어느 서버에 둘지 정해요(일관된 해싱으로 서버 추가 시 이동 최소화).",
        do: [{ move: [{ path: "app m1", label: "user:7", color: "green" }, { path: "app m3", label: "product:42", color: "green", delay: 400 }] }] },
      { title: "멀티스레드", text: "<b>멀티스레드</b> 구조라 코어가 많은 서버에서 단순 get/set 처리량이 높아요. (Redis는 명령 실행이 기본적으로 단일 스레드)",
        do: [{ hl: "m1 m2 m3" }] },
      { title: "메모리 관리", text: "<b>슬랩 할당</b>으로 메모리 조각화를 줄이고, 꽉 차면 <b>LRU</b>로 축출해요. 재시작하면 <b>모두 사라져요</b>. 캐시니까 괜찮아요.",
        do: [{ show: "slab" }, { hl: "slab" }] },
      { title: "언제 고르나", text: "단순한 대용량 캐시(HTML 조각, 세션 캐시, 쿼리 결과)에 충분해요. 자료구조·영속성·Pub/Sub·복제가 필요하면 Redis를 골라요. 요즘 신규는 Redis(Valkey) 쪽이 더 흔해요.",
        do: [{ note: { id: "n1", x: 250, y: 300, text: "단순 캐시 ◎ · 그 외 기능은 Redis", color: "purple" } }] },
    ],
    explain: [
      "<b>Memcached</b>는 2003년 LiveJournal에서 만든 고성능 분산 메모리 객체 캐시예요. 특징: 단순한 키-값(키 최대 250바이트, 값 기본 1MB), 멀티스레드, 슬랩 할당자, LRU 축출, TTL, CAS(check-and-set)로 낙관적 동시성, 텍스트·바이너리·메타 프로토콜. 영속성·복제·자료구조는 없어요.",
      "<b>분산 방식</b>: 서버 간 통신이 없는 '공유 없음' 구조로, 클라이언트 라이브러리가 일관된 해싱으로 키를 분배해요. 서버 1대가 죽으면 그 서버의 키만 miss가 돼요. Facebook은 수천 대의 Memcached로 대규모 캐시 계층을 운영한 것으로 유명해요(mcrouter).",
      "<b>Redis vs Memcached</b>: 둘 다 인메모리 캐시로 훌륭하지만 Redis는 자료구조·영속성·복제·Pub/Sub·Lua·스트림까지 가진 범용 도구, Memcached는 캐시 하나에 집중한 단순 도구예요. 순수 문자열 캐시에서 멀티코어 처리량은 Memcached가 유리할 수 있지만, 기능·생태계 때문에 대부분의 새 프로젝트는 Redis·Valkey를 골라요. AWS ElastiCache는 둘 다 지원해요.",
    ],
    points: [
      "Memcached = <b>캐시 전용</b> 단순 키-값 (문자열)",
      "<b>멀티스레드</b>, 슬랩 할당, LRU",
      "서버끼리 모름 → <b>클라이언트 해싱</b>으로 분산",
      "영속성·복제·자료구조 <b>없음</b>",
      "기능이 더 필요하면 <b>Redis</b>",
    ],
    practice: [
      { tag: "Django", text: "Django는 PyMemcacheCache 백엔드로 Memcached를 기본 지원해요: 'BACKEND': 'django.core.cache.backends.memcached.PyMemcacheCache', 'LOCATION': ['10.0.0.1:11211', '10.0.0.2:11211']. 여러 주소를 주면 클라이언트가 알아서 키를 나눠요. 값이 1MB를 넘으면 저장이 조용히 실패할 수 있으니 큰 객체는 피하세요." },
    ],
    tables: [{
      title: "Redis vs Memcached",
      head: ["", "Redis (Valkey)", "Memcached"],
      rows: [
        ["데이터 타입", "문자열·해시·리스트·셋·정렬 셋·스트림 등", "문자열만"],
        ["스레드", "명령 실행 단일 스레드 (I/O 스레드 옵션)", "멀티스레드"],
        ["영속성", "RDB·AOF", "없음"],
        ["복제·고가용성", "레플리카, Sentinel, Cluster", "없음 (클라이언트 분산)"],
        ["부가 기능", "Pub/Sub, Lua, 트랜잭션, TTL", "TTL, CAS"],
        ["적합", "캐시 + 세션 + 큐 + 랭킹 등 다용도", "단순 대용량 캐시"],
      ],
    }],
    terms: [
      ["Memcached", "분산 인메모리 키-값 캐시 시스템"],
      ["슬랩 할당자", "크기별 메모리 블록으로 조각화를 줄이는 방식"],
      ["일관된 해싱", "서버 추가·제거 시 키 이동을 최소화하는 분산 방식"],
      ["CAS", "읽은 뒤 바뀌지 않았을 때만 쓰는 낙관적 갱신"],
      ["공유 없음 구조", "노드끼리 상태를 공유하지 않는 분산 구조"],
    ],
  },

  /* ---------- 8-5 웹 서버 ---------- */
  {
    id: "web-servers", file: "ch8/05-web-servers.html",
    title: "웹 서버의 역할",
    summary: "앱 앞에 서서 정적 파일, TLS, 압축, 버퍼링, 로드 밸런싱을 맡는다. 앱 서버(Gunicorn)와 역할이 다르다",
    analogy: {
      icon: "🛎️", title: "레스토랑 홀 매니저",
      text: [
        "손님을 맞고, 물·메뉴판(정적 파일)은 직접 주고, 요리 주문만 <b>주방(앱 서버)</b>에 넘겨요. 손님이 천천히 말해도 매니저가 다 듣고 나서 주방에 한 번에 전달해요.",
        "주방이 여러 개면 <b>바쁘지 않은 주방</b>에 주문을 나눠 줘요(로드 밸런싱).",
      ],
    },
    scene: {
      nodes: [
        { id: "u", icon: "🌐", label: "사용자", x: 70, y: 175, size: 46 },
        { id: "ws", kind: "box", label: "웹 서버 (Nginx)", x: 200, y: 120, w: 170, h: 110, color: "green" },
        { id: "st", icon: "📁", label: "정적 파일", x: 285, y: 310, size: 40 },
        { id: "g1", icon: "🦄", label: "Gunicorn 1", x: 520, y: 100, size: 44 },
        { id: "g2", icon: "🦄", label: "Gunicorn 2", x: 520, y: 250, size: 44 },
        { id: "dj", kind: "box", label: "Django (WSGI/ASGI 앱)", x: 610, y: 155, w: 180, h: 40, color: "blue" },
        { id: "roles", kind: "box", label: "TLS · 압축 · 버퍼링 · 정적 · 로드 밸런싱 · 레이트 리밋", x: 140, y: 20, w: 520, h: 36, color: "purple", hidden: true },
      ],
      links: [{ from: "u", to: "ws" }, { from: "ws", to: "st", dashed: true }, { from: "ws", to: "g1" }, { from: "ws", to: "g2" }, { from: "g1", to: "dj", dashed: true }, { from: "g2", to: "dj", dashed: true }],
    },
    steps: [
      { title: "앱 앞의 문지기", text: "요청은 먼저 <b>웹 서버</b>(Nginx·Apache·Caddy)가 받아요. HTTPS 암호 해제(TLS 종료)도 여기서 해요.",
        do: [{ hl: "ws" }, { move: { path: "u ws", label: "HTTPS", color: "green" } }] },
      { title: "정적 파일은 직접", text: "이미지·CSS·JS는 웹 서버가 <b>디스크에서 바로</b> 보내요. 파이썬 앱이 처리하는 것보다 훨씬 빠르고 앱 프로세스를 아껴요.",
        do: [{ move: [{ path: "ws st", label: "/static/app.css", color: "gray" }, { path: "st ws u", label: "파일 그대로", color: "gray", delay: 700 }] }] },
      { title: "동적 요청은 앱 서버로", text: "나머지는 <b>앱 서버</b>(Gunicorn·uWSGI·Uvicorn)에 넘겨요(리버스 프록시). 앱 서버는 WSGI/ASGI로 Django 코드를 실행해요.",
        do: [{ move: { path: "u ws g1", label: "/api/orders", color: "blue" } }, { hl: "dj" }] },
      { title: "느린 클라이언트 버퍼링", text: "모바일처럼 느린 사용자가 천천히 업로드해도 웹 서버가 <b>다 받은 뒤</b> 앱에 넘기고, 응답도 웹 서버가 받아 천천히 내보내요. 앱 워커가 묶이지 않아요.",
        do: [{ note: { id: "n1", x: 560, y: 320, text: "느린 연결은 웹 서버가 감당", color: "orange" } }] },
      { title: "그 밖의 역할", text: "여러 앱 서버로 <b>로드 밸런싱</b>, gzip·brotli <b>압축</b>, <b>레이트 리밋</b>, 리다이렉트, 보안 헤더, 접근 로그까지 맡아요.",
        do: [{ clearNotes: true }, { show: "roles" }, { move: [{ path: "ws g1", label: "분배", color: "purple" }, { path: "ws g2", label: "분배", color: "purple", delay: 400 }] }] },
    ],
    explain: [
      "<b>웹 서버</b>는 HTTP 요청을 받아 정적 파일을 응답하거나 다른 서버로 전달(리버스 프록시)하는 소프트웨어예요. 대표: Nginx, Apache HTTP Server, Caddy, Microsoft IIS, LiteSpeed. <b>앱 서버</b>(Gunicorn, uWSGI, Uvicorn, Tomcat, Puma)는 애플리케이션 코드를 실행하는 쪽이고, 파이썬에서는 <b>WSGI</b>(동기)·<b>ASGI</b>(비동기) 인터페이스로 연결돼요.",
      "웹 서버의 역할: <b>TLS 종료</b>, 정적 파일 서빙(sendfile, 캐시 헤더), <b>리버스 프록시</b>, <b>로드 밸런싱</b>(라운드 로빈, 최소 연결, IP 해시), 버퍼링(느린 클라이언트로부터 앱 보호), 압축, HTTP/2·HTTP/3, 레이트 리밋·접근 제어, 가상 호스트(한 서버에 여러 도메인), URL 리라이트·리다이렉트, 보안 헤더(HSTS 등), 로깅. <b>포워드 프록시</b>(클라이언트 쪽 대리)와 <b>리버스 프록시</b>(서버 쪽 대리)를 구분해요.",
      "클라우드에서는 이 역할 일부를 관리형 서비스가 나눠 맡아요: TLS·로드 밸런싱 = <b>ALB</b>, 정적 파일·캐시 = <b>CloudFront + S3</b>, 레이트 리밋·필터 = <b>AWS WAF</b>. 그래도 컨테이너 안에 Nginx를 두는 이유: 정적·미디어 파일 처리, 버퍼링, 세밀한 프록시 설정. 반대로 ALB 뒤에서 Gunicorn을 바로 노출하는 단순 구성도 흔해요(정적 파일은 S3/WhiteNoise).",
    ],
    points: [
      "<b>웹 서버</b>(Nginx) ≠ <b>앱 서버</b>(Gunicorn), WSGI/ASGI로 Django 연결",
      "TLS 종료 · <b>정적 파일</b> · <b>리버스 프록시</b> · 로드 밸런싱",
      "<b>버퍼링</b>으로 느린 클라이언트로부터 앱 워커 보호",
      "압축 · 레이트 리밋 · 보안 헤더 · 로그",
      "AWS에선 <b>ALB · CloudFront · WAF</b>가 역할 일부를 대체",
    ],
    practice: [
      { tag: "Django", text: "운영에서 python manage.py runserver를 쓰면 안 돼요(단일 스레드, 보안·성능 미검증). 표준 구성은 Nginx → Gunicorn(gunicorn config.wsgi -w 4 -b 127.0.0.1:8000) → Django예요. 비동기 기능(채널, async 뷰)을 쓰면 Gunicorn + UvicornWorker나 Uvicorn·Daphne(ASGI)을 써요." },
      { tag: "Docker", text: "docker-compose에서 nginx 컨테이너와 web(gunicorn) 컨테이너를 나누고, static·media 볼륨을 nginx에 마운트해 직접 서빙하게 하면 Django가 파일 전송에 워커를 쓰지 않아요." },
    ],
    tables: [{
      title: "웹 서버 vs 앱 서버",
      head: ["", "웹 서버", "앱 서버"],
      rows: [
        ["예", "Nginx, Apache, Caddy, IIS", "Gunicorn, uWSGI, Uvicorn, Tomcat"],
        ["하는 일", "HTTP 처리, 정적 파일, 프록시, TLS", "애플리케이션 코드 실행"],
        ["연결", "HTTP로 앱 서버에 전달", "WSGI/ASGI로 Django 호출"],
        ["강점", "수만 개 동시 연결, 파일 전송", "비즈니스 로직"],
      ],
    }],
    terms: [
      ["웹 서버", "HTTP 요청을 받아 정적 응답·프록시를 처리하는 서버"],
      ["앱 서버", "애플리케이션 코드를 실행하는 서버 (Gunicorn 등)"],
      ["리버스 프록시", "서버 앞에서 요청을 받아 내부 서버로 전달하는 프록시"],
      ["WSGI / ASGI", "파이썬 웹 앱과 서버를 잇는 동기 / 비동기 인터페이스"],
      ["TLS 종료", "프록시에서 HTTPS를 해독하고 내부로는 HTTP로 전달"],
      ["가상 호스트", "한 서버에서 도메인별로 다른 사이트를 운영"],
    ],
  },

  /* ---------- 8-6 Nginx ---------- */
  {
    id: "nginx", file: "ch8/06-nginx.html",
    title: "Nginx",
    summary: "이벤트 기반으로 적은 메모리로 수만 연결을 처리하는 웹 서버이자 리버스 프록시. 설정 블록 구조를 익히자",
    analogy: {
      icon: "🤹", title: "한 명이 여러 테이블을 보는 웨이터",
      text: [
        "손님마다 웨이터를 한 명씩 붙이면(프로세스·스레드 per 연결) 손님이 많을 때 웨이터가 모자라요.",
        "Nginx는 <b>몇 명의 웨이터</b>가 '주문 준비됐나?'를 <b>돌아가며 확인</b>하고 준비된 것만 처리해요(이벤트 루프). 그래서 손님이 수만 명이어도 버텨요.",
      ],
    },
    scene: {
      nodes: [
        { id: "m", kind: "box", label: "master 프로세스 (설정·관리)", x: 230, y: 20, w: 340, h: 36, color: "gray" },
        { id: "w1", kind: "box", label: "worker 1 (이벤트 루프)", x: 120, y: 100, w: 260, h: 36, color: "green" },
        { id: "w2", kind: "box", label: "worker 2 (이벤트 루프)", x: 420, y: 100, w: 260, h: 36, color: "green" },
        { id: "conf", kind: "box", label: "http { upstream app { … } server { listen 443 ssl; location / { proxy_pass … } } }", x: 30, y: 180, w: 740, h: 40, color: "purple", hidden: true },
        { id: "ups", kind: "box", label: "upstream: 10.0.1.10:8000 · 10.0.1.11:8000", x: 420, y: 270, w: 350, h: 36, color: "blue", hidden: true },
        { id: "loc", kind: "box", label: "location /static/ { alias … }", x: 30, y: 270, w: 300, h: 36, color: "orange", hidden: true },
      ],
      links: [],
    },
    steps: [
      { title: "master + worker", text: "<b>master</b> 프로세스가 설정을 읽고, CPU 코어 수만큼 <b>worker</b>를 띄워요. 각 worker는 <b>이벤트 루프</b>로 수천 개의 연결을 비동기로 처리해요.",
        do: [{ hl: "m w1 w2" }] },
      { title: "설정은 블록 구조", text: "<b>http</b> 안에 <b>server</b>(도메인·포트별 사이트), 그 안에 <b>location</b>(경로별 처리). 위에서 정한 값은 안쪽으로 상속돼요.",
        do: [{ show: "conf" }, { hl: "conf" }] },
      { title: "location: 경로별 처리", text: "/static/은 디스크에서 바로(alias·root), /는 앱으로 proxy_pass. 일치 규칙은 정확 일치(=) → 접두사(^~) → 정규식(~) → 가장 긴 접두사 순이에요.",
        do: [{ show: "loc" }, { hl: "loc" }] },
      { title: "upstream: 백엔드 묶음", text: "<b>upstream</b>에 앱 서버들을 나열하면 라운드 로빈(기본)·least_conn·ip_hash로 나눠 주고, 실패한 서버는 잠시 빼요.",
        do: [{ show: "ups" }, { hl: "ups" }] },
      { title: "무중단 리로드", text: "설정을 바꾸면 <code>nginx -t</code>로 문법 검사 후 <code>nginx -s reload</code>. master가 <b>새 worker</b>를 띄우고 옛 worker는 처리 중인 요청을 끝낸 뒤 종료해서 끊김이 없어요.",
        do: [{ hl: "m" }, { note: { id: "n1", x: 400, y: 330, text: "nginx -t → reload (무중단)", color: "green" } }] },
    ],
    explain: [
      "<b>Nginx</b>(엔진엑스, 2004, Igor Sysoev)는 C10K 문제(동시 연결 1만 개)를 풀기 위해 만든 <b>이벤트 기반 비동기</b> 웹 서버예요. 구조: master + worker 프로세스, epoll·kqueue 기반 논블로킹 I/O. 용도: 웹 서버, 리버스 프록시, 로드 밸런서, HTTP 캐시, TCP/UDP 프록시(stream), 메일 프록시. 가장 널리 쓰이는 웹 서버 중 하나예요. (2024년 핵심 개발자 일부가 포크한 freenginx도 있어요.)",
      "<b>주요 지시어</b>: listen, server_name, root·alias, index, try_files(SPA 라우팅: try_files $uri /index.html), proxy_pass, proxy_set_header(Host, X-Forwarded-For, X-Forwarded-Proto: 앱이 원래 프로토콜·IP를 알게), client_max_body_size(업로드 크기, 기본 1MB → 413 오류 원인), proxy_read_timeout, gzip, limit_req(레이트 리밋), proxy_cache(응답 캐시), ssl_certificate, return 301(리다이렉트), add_header(보안 헤더).",
      "운영 팁: nginx -t로 검증 후 reload, 로그(access_log·error_log)의 $request_time·$upstream_response_time으로 지연 위치 파악, 502(앱 서버 다운·소켓 오류)·504(앱 응답 시간 초과)·413(업로드 크기) 오류의 의미 익히기. 쿠버네티스에서는 Ingress NGINX 컨트롤러가 이 설정을 자동 생성해요(커뮤니티 Ingress NGINX는 2026년 3월 유지보수 종료가 발표돼 Gateway API 등으로 이전이 권장돼요).",
    ],
    points: [
      "<b>이벤트 기반</b> master + worker → 적은 메모리로 대량 연결",
      "설정 = <b>http → server → location</b> 블록",
      "<b>proxy_pass</b> + <b>upstream</b> 로드 밸런싱",
      "<b>X-Forwarded-For/Proto</b> 헤더 전달, <b>client_max_body_size</b>",
      "<b>nginx -t → reload</b> 무중단, 502·504·413 의미",
    ],
    practice: [
      { tag: "Django", text: "Nginx 뒤의 Django는 원래 프로토콜을 모르므로 proxy_set_header X-Forwarded-Proto $scheme;을 넣고 settings에 SECURE_PROXY_SSL_HEADER = ('HTTP_X_FORWARDED_PROTO', 'https')를 설정해야 request.is_secure()와 리다이렉트 URL이 https로 맞게 나와요. 파일 업로드가 413으로 실패하면 client_max_body_size 20M;을 확인하세요." },
      { tag: "React", text: "React SPA를 Nginx로 서빙할 때 /orders/42 같은 경로를 새로고침하면 404가 나요. location / { try_files $uri $uri/ /index.html; }로 모든 경로를 index.html로 돌려 React Router가 처리하게 하세요." },
    ],
    tables: [{
      title: "Nginx 오류 코드 읽기",
      head: ["코드", "의미", "흔한 원인"],
      rows: [
        ["502 Bad Gateway", "업스트림에서 잘못된 응답·연결 실패", "Gunicorn 다운, 소켓 경로 오류, 워커 크래시"],
        ["504 Gateway Timeout", "업스트림 응답 시간 초과", "느린 쿼리, proxy_read_timeout 부족"],
        ["413 Request Entity Too Large", "요청 본문이 너무 큼", "client_max_body_size (기본 1MB)"],
        ["499 (Nginx 전용)", "클라이언트가 먼저 끊음", "사용자 취소, 클라이언트 타임아웃"],
      ],
    }, {
      title: "upstream 분배 방식",
      head: ["방식", "동작"],
      rows: [["round-robin (기본)", "순서대로 돌아가며"], ["least_conn", "연결이 가장 적은 서버로"], ["ip_hash", "같은 클라이언트 IP는 같은 서버로 (스티키)"], ["weight", "서버별 가중치"]],
    }],
    terms: [
      ["이벤트 루프", "준비된 I/O만 골라 처리하는 비동기 처리 방식"],
      ["server 블록", "도메인·포트별 가상 호스트 설정"],
      ["location 블록", "URL 경로별 처리 규칙"],
      ["upstream", "프록시 대상 서버 묶음"],
      ["proxy_pass", "요청을 다른 서버로 전달하는 지시어"],
      ["try_files", "파일이 없으면 다음 대안을 시도하는 지시어"],
    ],
  },

  /* ---------- 8-7 Apache · Caddy · IIS ---------- */
  {
    id: "other-web-servers", file: "ch8/07-other-web-servers.html",
    title: "Apache · Caddy · IIS",
    summary: "모듈과 .htaccess의 Apache, 자동 HTTPS의 Caddy, Windows·.NET의 IIS. 환경에 맞는 웹 서버 고르기",
    analogy: {
      icon: "🏬", title: "세 종류의 가게",
      text: [
        "<b>Apache</b>는 오래된 백화점이에요. 층마다(디렉터리마다) 규칙을 따로 붙일 수 있고 입점 매장(모듈)이 엄청 많아요.",
        "<b>Caddy</b>는 열쇠만 받으면 보안 설비(HTTPS)가 자동으로 깔리는 신축 매장, <b>IIS</b>는 Windows 쇼핑몰 안에 있는 전용 매장이에요.",
      ],
    },
    scene: {
      nodes: [
        { id: "ap", kind: "box", label: "Apache: 모듈 · .htaccess · MPM", x: 30, y: 40, w: 230, h: 60, color: "red" },
        { id: "cd", kind: "box", label: "Caddy: 자동 HTTPS · Caddyfile", x: 285, y: 40, w: 230, h: 60, color: "green" },
        { id: "ii", kind: "box", label: "IIS: Windows · ASP.NET", x: 540, y: 40, w: 230, h: 60, color: "blue" },
        { id: "le", icon: "🔒", label: "Let's Encrypt (ACME)", x: 400, y: 230, size: 48, hidden: true },
        { id: "cf", kind: "box", label: "example.com { reverse_proxy app:8000 }", x: 220, y: 310, w: 360, h: 36, color: "green", hidden: true },
      ],
      links: [{ id: "l1", from: "cd", to: "le", dashed: true, hidden: true }],
    },
    steps: [
      { title: "Apache HTTP Server", text: "1995년부터 이어진 웹 서버의 고전이에요. <b>모듈</b>(mod_rewrite, mod_ssl, mod_proxy, mod_wsgi)로 기능을 붙이고, <b>MPM</b>(prefork·worker·event)으로 처리 모델을 골라요.",
        do: [{ hl: "ap" }] },
      { title: ".htaccess", text: "디렉터리마다 <b>.htaccess</b> 파일로 설정을 바꿀 수 있어서 공유 호스팅(WordPress·PHP)에서 사랑받았어요. 대신 요청마다 파일을 찾아 읽어 느려질 수 있어요.",
        do: [{ note: { id: "n1", x: 145, y: 130, text: "디렉터리별 설정", color: "red" } }] },
      { title: "Caddy: 자동 HTTPS", text: "Go로 만든 현대적 웹 서버예요. 도메인만 적으면 <b>Let's Encrypt 인증서를 자동 발급·갱신</b>하고 HTTP→HTTPS 리다이렉트도 기본이에요.",
        do: [{ clearNotes: true }, { show: "le l1" }, { hl: "cd" }, { move: { path: "cd le", label: "ACME 자동 발급", color: "green" } }] },
      { title: "Caddyfile은 짧다", text: "리버스 프록시 설정이 <b>한 줄</b>이에요. HTTP/3도 기본 지원하고, JSON API로 설정을 실시간 변경할 수 있어요.",
        do: [{ show: "cf" }, { hl: "cf" }] },
      { title: "IIS", text: "<b>Microsoft IIS</b>는 Windows Server에 포함된 웹 서버예요. ASP.NET·.NET 앱, Windows 인증(Active Directory)과 깊게 통합돼 있고 GUI 관리 도구(IIS 관리자)로 설정해요.",
        do: [{ hl: "ii" }, { note: { id: "n2", x: 655, y: 130, text: "Windows · .NET · AD", color: "blue" } }] },
    ],
    explain: [
      "<b>Apache HTTP Server</b>(Apache Software Foundation): 모듈 아키텍처(동적 로드), <b>MPM</b>(prefork = 연결당 프로세스, mod_php와 함께 쓰던 방식 / worker = 스레드 / event = keep-alive를 별도 처리하는 이벤트형, 현재 권장), 가상 호스트, <b>.htaccess</b>(디렉터리별 설정, AllowOverride로 허용), mod_rewrite(강력한 URL 재작성), mod_proxy(리버스 프록시), mod_wsgi(파이썬 앱 내장 실행). 강점은 유연성과 방대한 문서·호환성, 약점은 높은 동시 연결에서 Nginx보다 메모리 효율이 낮다는 점(event MPM으로 많이 개선).",
      "<b>Caddy</b>: Go 언어, 단일 바이너리, <b>자동 HTTPS</b>(ACME로 Let's Encrypt·ZeroSSL 인증서 발급·갱신, OCSP stapling), 기본 HTTP/2·HTTP/3, Caddyfile(간결한 설정) + JSON 설정 API, 플러그인 확장. 개인 프로젝트·소규모 서비스·사내 도구에서 설정 시간을 크게 줄여 줘요.",
      "<b>Microsoft IIS</b>(Internet Information Services): Windows Server 기능, 애플리케이션 풀(앱별 격리 프로세스), ASP.NET·.NET 호스팅(ASP.NET Core는 IIS 뒤에서 Kestrel로 실행), Windows 인증·AD 통합, URL Rewrite 모듈, web.config 설정, GUI·PowerShell 관리. 일본·한국 기업의 사내 시스템이나 .NET 기반 업무 시스템에서 자주 만나요.",
    ],
    points: [
      "<b>Apache</b> = 모듈 · <b>.htaccess</b> · MPM(event 권장)",
      "<b>Caddy</b> = <b>자동 HTTPS</b>(Let's Encrypt) · 짧은 Caddyfile · HTTP/3",
      "<b>IIS</b> = Windows Server · .NET · AD 통합 · 앱 풀",
      "<b>Nginx</b> = 고성능 리버스 프록시의 표준",
      "환경(OS·언어·팀 경험)에 맞춰 선택",
    ],
    practice: [
      { tag: "Docker", text: "개인 프로젝트를 VPS에 올릴 때 docker-compose에 caddy 서비스를 추가하고 Caddyfile에 'myapp.example.com { reverse_proxy web:8000 }' 한 줄만 쓰면 HTTPS 인증서 발급·갱신까지 끝나요. 인증서 저장용 볼륨(/data)을 꼭 마운트하세요(재시작마다 재발급하면 발급 제한에 걸려요)." },
      { tag: "실무", text: "사내 Windows 서버의 IIS에 Django를 올려야 한다면 HttpPlatformHandler나 wfastcgi(구식)로 연결할 수 있지만, 가능하면 IIS는 리버스 프록시(ARR + URL Rewrite)로만 쓰고 Django는 Waitress 같은 순수 파이썬 서버로 띄우는 게 관리가 쉬워요." },
    ],
    tables: [{
      title: "웹 서버 비교",
      head: ["", "Nginx", "Apache", "Caddy", "IIS"],
      rows: [
        ["처리 모델", "이벤트 기반", "MPM 선택 (event 권장)", "Go 고루틴", "Windows 커널 (http.sys)"],
        ["설정", "nginx.conf", "httpd.conf + .htaccess", "Caddyfile / JSON", "GUI · web.config"],
        ["HTTPS", "수동 (certbot 등)", "수동 (certbot 등)", "자동", "수동·Windows 인증서 저장소"],
        ["강점", "성능·프록시", "모듈·호환성·디렉터리 설정", "간편함·자동 TLS", ".NET·AD 통합"],
        ["주 사용처", "대부분의 리눅스 서비스", "PHP·공유 호스팅·레거시", "소규모·개인·사내", "Windows 업무 시스템"],
      ],
    }],
    terms: [
      ["MPM", "Apache의 요청 처리 방식 모듈 (prefork·worker·event)"],
      [".htaccess", "Apache의 디렉터리별 설정 파일"],
      ["mod_rewrite", "Apache의 URL 재작성 모듈"],
      ["ACME", "인증서 자동 발급·갱신 프로토콜 (Let's Encrypt)"],
      ["애플리케이션 풀", "IIS에서 앱을 격리 실행하는 프로세스 단위"],
      ["Kestrel", "ASP.NET Core 내장 웹 서버"],
    ],
  },

  /* ---------- 8-8 LXC ---------- */
  {
    id: "lxc", file: "ch8/08-lxc.html",
    title: "LXC (리눅스 컨테이너)",
    summary: "커널 하나를 공유하며 여러 리눅스 시스템을 격리해 돌린다. VM처럼 쓰는 '시스템 컨테이너'",
    analogy: {
      icon: "🏢", title: "오피스텔",
      text: [
        "<b>VM</b>은 땅 위에 <b>단독 주택</b>을 여러 채 짓는 거예요. 각 집이 기초 공사(커널·OS)를 따로 해요.",
        "<b>컨테이너</b>는 건물 하나(커널 하나)를 <b>오피스텔처럼 칸막이</b>로 나눠요. 공사가 가볍고 빨리 입주하지만, 건물 기초는 같이 써요.",
      ],
    },
    scene: {
      nodes: [
        { id: "hw", kind: "box", label: "하드웨어", x: 20, y: 310, w: 360, h: 34, color: "gray" },
        { id: "hv", kind: "box", label: "하이퍼바이저", x: 20, y: 268, w: 360, h: 34, color: "gray" },
        { id: "vm1", kind: "box", label: "VM: 커널 + OS + 앱", x: 20, y: 140, w: 170, h: 120, color: "orange" },
        { id: "vm2", kind: "box", label: "VM: 커널 + OS + 앱", x: 210, y: 140, w: 170, h: 120, color: "orange" },
        { id: "hw2", kind: "box", label: "하드웨어", x: 420, y: 310, w: 360, h: 34, color: "gray" },
        { id: "k", kind: "box", label: "호스트 리눅스 커널 (공유)", x: 420, y: 268, w: 360, h: 34, color: "purple" },
        { id: "c1", kind: "box", label: "LXC: Ubuntu 유저랜드", x: 420, y: 140, w: 170, h: 120, color: "green" },
        { id: "c2", kind: "box", label: "LXC: Debian 유저랜드", x: 610, y: 140, w: 170, h: 120, color: "green" },
        { id: "ns", kind: "box", label: "namespaces (보이는 범위) + cgroups (쓰는 양)", x: 420, y: 30, w: 360, h: 40, color: "blue", hidden: true },
      ],
      links: [],
    },
    steps: [
      { title: "VM: 커널까지 각자", text: "가상 머신은 하이퍼바이저 위에서 <b>각자 커널과 OS</b>를 통째로 띄워요. 격리가 강하지만 무겁고 부팅이 느려요.",
        do: [{ hl: "vm1 vm2 hv" }] },
      { title: "컨테이너: 커널 공유", text: "LXC는 <b>호스트 커널 하나</b>를 공유하고, 그 위에서 각자 다른 리눅스 배포판의 유저랜드를 돌려요. 수 초 만에 뜨고 오버헤드가 거의 없어요.",
        do: [{ hl: "k c1 c2" }] },
      { title: "격리의 원리", text: "<b>namespaces</b>로 프로세스·네트워크·파일시스템·사용자가 <b>보이는 범위</b>를 나누고, <b>cgroups</b>로 CPU·메모리 <b>사용량</b>을 제한해요. Docker도 같은 커널 기능을 써요.",
        do: [{ show: "ns" }, { hl: "ns" }] },
      { title: "시스템 컨테이너", text: "LXC는 init(systemd)이 돌고 SSH·여러 서비스를 함께 운영하는 <b>'가벼운 VM'</b> 느낌의 <b>시스템 컨테이너</b>예요. Docker는 프로세스 하나를 담는 <b>애플리케이션 컨테이너</b>예요.",
        do: [{ hl: "c1 c2" }, { note: { id: "n1", x: 600, y: 90, text: "LXC = 가벼운 VM · Docker = 앱 하나", color: "green" } }] },
      { title: "주의: 커널 공유의 한계", text: "커널을 공유하니 <b>리눅스만</b> 돌릴 수 있고, 커널 취약점은 모든 컨테이너에 영향을 줘요. <b>비특권(unprivileged) 컨테이너</b>로 루트 권한을 호스트와 분리해요.",
        do: [{ hl: "k" }, { note: { id: "n2", x: 200, y: 90, text: "리눅스만 · 비특권 컨테이너 권장", color: "red" } }] },
    ],
    explain: [
      "<b>LXC</b>(Linux Containers)는 리눅스 커널의 격리 기능(namespaces: pid, net, mnt, uts, ipc, user, cgroup / cgroups: 자원 제한 / seccomp·AppArmor·SELinux: 보안 / chroot·pivot_root)을 묶어 쓰기 쉽게 만든 사용자 공간 도구·라이브러리예요. 하나의 커널 위에서 여러 리눅스 '시스템'을 VM처럼 운영할 수 있어요.",
      "<b>LXC vs Docker</b>: 초기 Docker는 LXC를 백엔드로 썼지만 이후 자체 libcontainer(runc)로 바뀌었어요. LXC는 <b>시스템 컨테이너</b>(전체 OS 환경, 장기 실행, 패키지 직접 설치·관리), Docker는 <b>애플리케이션 컨테이너</b>(이미지 기반, 불변, 프로세스 하나, 레지스트리·레이어·Dockerfile 생태계)예요. 쿠버네티스는 OCI 컨테이너(containerd·runc)를 써요.",
      "<b>LXD / Incus</b>: LXC 위의 관리 도구로 이미지·스냅숏·클러스터·REST API를 제공해요(LXD는 Canonical, Incus는 커뮤니티 포크). <b>Proxmox VE</b>는 KVM VM과 LXC 컨테이너를 한 화면에서 관리하는 인기 가상화 플랫폼이에요. 용도: 홈랩·사내 서버에서 VM보다 가볍게 여러 서버 환경 만들기, CI 빌드 환경, 레거시 앱 격리.",
    ],
    points: [
      "LXC = <b>커널 공유</b>, 여러 리눅스 시스템을 격리 실행",
      "격리 원리 = <b>namespaces</b>(보이는 범위) + <b>cgroups</b>(사용량)",
      "LXC = <b>시스템 컨테이너</b>(가벼운 VM) / Docker = <b>앱 컨테이너</b>",
      "VM보다 가볍고 빠름, 대신 <b>리눅스만</b>·커널 공유 위험",
      "<b>비특권 컨테이너</b>, 관리 도구 LXD·Incus·Proxmox",
    ],
    practice: [
      { tag: "Docker", text: "Docker를 매일 쓰고 있다면 이미 같은 커널 기능(namespaces·cgroups)을 쓰고 있는 거예요. docker run --memory=512m --cpus=1이 바로 cgroups 제한이고, docker exec로 들어간 셸에서 ps가 컨테이너 프로세스만 보이는 게 pid namespace 덕분이에요." },
      { tag: "학습", text: "집 PC나 사내 테스트 서버에 Proxmox VE나 Incus를 설치해 LXC 컨테이너 몇 개로 'DB 서버·웹 서버·모니터링 서버'를 나눠 구성해 보면, 네트워크·리버스 프록시·백업을 VM보다 훨씬 적은 자원으로 실습할 수 있어요." },
    ],
    tables: [{
      title: "VM vs LXC vs Docker",
      head: ["", "VM (KVM 등)", "LXC (시스템 컨테이너)", "Docker (앱 컨테이너)"],
      rows: [
        ["커널", "각자", "호스트 공유", "호스트 공유"],
        ["게스트 OS", "아무 OS (Windows 포함)", "리눅스 배포판", "리눅스 기반 이미지"],
        ["안에서 도는 것", "전체 OS", "init + 여러 서비스", "주로 프로세스 하나"],
        ["시작 시간", "수십 초~분", "수 초", "1초 안팎"],
        ["격리 강도", "강함", "중간", "중간"],
        ["관리 방식", "OS처럼 관리", "OS처럼 관리 (가변)", "이미지 교체 (불변)"],
      ],
    }],
    terms: [
      ["LXC", "리눅스 커널 기능으로 만든 시스템 컨테이너 도구"],
      ["namespaces", "프로세스가 볼 수 있는 시스템 자원 범위를 나누는 커널 기능"],
      ["cgroups", "CPU·메모리 등 자원 사용량을 제한하는 커널 기능"],
      ["시스템 컨테이너", "전체 OS 환경을 담는 VM 같은 컨테이너"],
      ["비특권 컨테이너", "컨테이너 root를 호스트의 일반 사용자로 매핑한 컨테이너"],
      ["LXD / Incus", "LXC를 관리하는 상위 도구"],
    ],
  },
];
