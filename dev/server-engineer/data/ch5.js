/* 챕터 5. NoSQL과 검색 엔진 */
window.BOOK.chapters.find((c) => c.id === "ch5").concepts = [
  /* ---------- 5-1 NoSQL 개요 ---------- */
  {
    id: "nosql", file: "ch5/01-nosql.html",
    title: "NoSQL 데이터베이스 개요",
    summary: "표가 아닌 다른 모양으로 저장한다. 문서·키-값·와이드 컬럼·그래프·시계열. 접근 패턴에 맞춰 고른다",
    analogy: {
      icon: "🗄️", title: "수납 도구 고르기",
      text: [
        "옷은 서랍장, 서류는 파일철, 열쇠는 열쇠고리, 사진은 앨범에 둬요. <b>물건 모양과 꺼내는 방식</b>에 맞는 수납 도구가 따로 있어요.",
        "관계형 DB는 만능 서랍장이고, NoSQL은 <b>특정 용도에 최적화된 수납 도구들</b>이에요. 무엇을 어떻게 꺼낼지 먼저 정해야 골라요.",
      ],
    },
    scene: {
      nodes: [
        { id: "rdb", kind: "box", label: "관계형: 테이블 + JOIN + 트랜잭션", x: 250, y: 20, w: 300, h: 40, color: "gray" },
        { id: "doc", kind: "box", label: "문서: {JSON}", x: 20, y: 120, w: 170, h: 44, color: "green" },
        { id: "kv", kind: "box", label: "키-값: key → value", x: 210, y: 120, w: 180, h: 44, color: "red" },
        { id: "wc", kind: "box", label: "와이드 컬럼", x: 410, y: 120, w: 170, h: 44, color: "orange" },
        { id: "gr", kind: "box", label: "그래프: 노드 + 관계", x: 600, y: 120, w: 180, h: 44, color: "purple" },
        { id: "ts", kind: "box", label: "시계열 · 컬럼형 분석", x: 110, y: 220, w: 240, h: 44, color: "blue" },
        { id: "se", kind: "box", label: "검색 엔진 (역색인)", x: 450, y: 220, w: 240, h: 44, color: "blue" },
        { id: "q", kind: "box", label: "질문: 어떤 키로, 어떤 패턴으로 읽고 쓰는가?", x: 160, y: 305, w: 480, h: 40, color: "purple", hidden: true },
      ],
      links: [],
    },
    steps: [
      { title: "관계형이 기본", text: "관계형 DB는 정합성·유연한 조회·JOIN이 강한 <b>만능 선택</b>이에요. 대부분의 서비스는 여기서 시작해요.",
        do: [{ hl: "rdb" }] },
      { title: "문서·키-값", text: "<b>문서 DB</b>는 JSON 같은 문서를 통째로 저장(스키마 유연), <b>키-값</b>은 키 하나로 값을 초고속 조회(캐시·세션·카운터)해요.",
        do: [{ hl: "doc kv" }] },
      { title: "와이드 컬럼·그래프", text: "<b>와이드 컬럼</b>은 대량 쓰기와 수평 확장(로그·이벤트·IoT), <b>그래프</b>는 관계를 따라가는 질문(친구의 친구, 추천, 사기 탐지)에 강해요.",
        do: [{ hl: "wc gr" }] },
      { title: "시계열·분석·검색", text: "<b>시계열 DB</b>는 시간순 측정값, <b>컬럼형 분석 DB</b>는 수억 행 집계, <b>검색 엔진</b>은 전문 검색과 관련도 순위에 특화돼 있어요.",
        do: [{ hl: "ts se" }] },
      { title: "고르는 질문", text: "NoSQL은 '스키마가 없어서 편한 DB'가 아니라 <b>특정 접근 패턴에 최적화된 DB</b>예요. 그래서 '어떤 키로 어떻게 읽고 쓰는가'를 먼저 정하고, 보통 <b>RDB + 보조 저장소</b> 조합으로 써요(폴리글랏 퍼시스턴스).",
        do: [{ show: "q" }, { hl: "q" }] },
    ],
    explain: [
      "<b>NoSQL 데이터베이스(NoSQL databases)</b>는 관계형 테이블이 아닌 데이터 모델을 쓰는 DB들의 총칭이에요('Not only SQL'). 등장 배경: 웹 규모의 대량 데이터·트래픽, 수평 확장 요구, 유연한 스키마, 특수한 접근 패턴. 종류: <b>문서</b>(MongoDB, CouchDB, Firestore), <b>키-값</b>(Redis, DynamoDB), <b>와이드 컬럼</b>(Cassandra, ScyllaDB, HBase), <b>그래프</b>(Neo4j, Neptune), <b>시계열</b>(InfluxDB, TimescaleDB), <b>검색</b>(Elasticsearch, OpenSearch, Solr).",
      "공통 특징(제품마다 다름): 수평 확장(샤딩·복제 내장), 스키마 유연성, 특정 쿼리 패턴에 최적화, 대신 JOIN·복잡한 트랜잭션은 제한적이거나 비용이 큼(최근엔 MongoDB·DynamoDB도 다중 문서 트랜잭션 지원). 많은 제품이 CAP에서 AP 쪽 또는 조정 가능한 일관성을 제공해요(챕터 4).",
      "설계 방식의 차이: RDB는 <b>데이터 중심</b>으로 정규화하고 쿼리는 나중에 자유롭게. NoSQL(특히 DynamoDB·Cassandra)은 <b>쿼리 중심</b>으로, 필요한 접근 패턴을 먼저 정하고 그에 맞춰 데이터를 비정규화해 저장해요. 그래서 요구가 자주 바뀌는 초기 서비스에는 RDB가 유리한 경우가 많아요.",
    ],
    points: [
      "NoSQL = <b>문서 · 키-값 · 와이드 컬럼 · 그래프 · 시계열 · 검색</b>",
      "스키마가 없어서가 아니라 <b>접근 패턴에 최적화</b>",
      "RDB = 데이터 중심 설계 / NoSQL = <b>쿼리 중심 설계</b>",
      "실무는 <b>RDB + 보조 저장소</b> (폴리글랏 퍼시스턴스)",
    ],
    practice: [
      { tag: "설계", text: "PostgreSQL은 JSONB(문서), hstore(키-값), pgvector(벡터), TimescaleDB(시계열), 전문 검색까지 확장으로 꽤 많은 NoSQL 역할을 대신할 수 있어요. 새 저장소를 추가하기 전에 '정말 PostgreSQL로 안 되나?'를 먼저 검토하면 운영 부담이 줄어요." },
      { tag: "Django", text: "Django는 RDB 중심 ORM이라 MongoDB 등은 공식 지원이 제한적이에요(최근 MongoDB 공식 백엔드 django-mongodb-backend가 나왔어요). 보통은 RDB를 주 저장소로 두고 Redis(캐시)·Elasticsearch(검색)를 보조로 붙이는 구성이 가장 흔해요." },
    ],
    tables: [{
      title: "NoSQL 유형 한눈에 보기",
      head: ["유형", "데이터 모양", "강점", "대표 제품"],
      rows: [
        ["문서", "JSON 문서", "유연한 스키마, 객체 그대로 저장", "MongoDB, CouchDB, Firestore"],
        ["키-값", "key → value", "초고속 단건 조회", "Redis, DynamoDB"],
        ["와이드 컬럼", "파티션 키 + 정렬 키 + 열", "대량 쓰기, 선형 확장", "Cassandra, ScyllaDB"],
        ["그래프", "노드 + 관계", "관계 탐색", "Neo4j, Neptune, Dgraph"],
        ["시계열", "시간 + 측정값", "시간 범위 집계, 압축", "InfluxDB, TimescaleDB"],
        ["컬럼형 분석", "열 단위 저장", "대규모 집계(OLAP)", "ClickHouse"],
        ["검색", "역색인", "전문 검색, 관련도", "Elasticsearch, Solr"],
      ],
    }],
    terms: [
      ["NoSQL", "관계형 테이블 외의 데이터 모델을 쓰는 DB의 총칭"],
      ["스키마리스", "미리 정한 구조 없이 저장할 수 있는 성질"],
      ["쿼리 중심 설계", "접근 패턴을 먼저 정하고 그에 맞게 데이터를 배치하는 방식"],
      ["폴리글랏 퍼시스턴스", "용도별로 여러 종류의 저장소를 함께 쓰는 것"],
    ],
  },

  /* ---------- 5-2 문서 DB ---------- */
  {
    id: "document", file: "ch5/02-document.html",
    title: "문서 DB: MongoDB · CouchDB · Firebase · RethinkDB",
    summary: "객체를 JSON 문서로 통째로 저장한다. 함께 읽는 데이터는 하나의 문서에 넣는 것이 설계의 핵심",
    analogy: {
      icon: "📁", title: "서류 봉투 보관",
      text: [
        "관계형 DB가 고객·주문·상품 정보를 <b>각각의 장부</b>에 나눠 적는다면, 문서 DB는 주문 한 건에 필요한 서류를 <b>봉투 하나</b>에 다 넣어 보관해요.",
        "봉투 하나만 꺼내면 끝이라 빠르지만, 고객 주소가 바뀌면 그 고객의 <b>모든 봉투</b>를 열어 고쳐야 할 수도 있어요.",
      ],
    },
    scene: {
      nodes: [
        { id: "docbox", kind: "box", label: "{ _id, customer: {name}, items: [{sku, qty}], total }", x: 30, y: 30, w: 480, h: 44, color: "green" },
        { id: "app", icon: "📱", label: "앱", x: 90, y: 200, size: 50 },
        { id: "mg", icon: "🍃", label: "MongoDB", x: 400, y: 200, size: 54 },
        { id: "fb", icon: "🔥", label: "Firebase (Firestore)", x: 680, y: 110, size: 46, hidden: true },
        { id: "cd", icon: "🛋️", label: "CouchDB (동기화)", x: 680, y: 290, size: 44, hidden: true },
      ],
      links: [{ from: "app", to: "mg" }, { id: "f", from: "app", to: "fb", dashed: true, hidden: true }, { id: "c", from: "mg", to: "cd", dashed: true, hidden: true }],
    },
    steps: [
      { title: "문서 = JSON 객체", text: "주문 한 건을 <b>하나의 문서</b>로 저장해요. 고객 이름과 주문 항목 배열이 문서 안에 <b>중첩</b>돼 있어서, JOIN 없이 한 번에 읽어요.",
        do: [{ hl: "docbox" }, { move: [{ path: "app mg", label: "find({_id})", color: "green" }, { path: "mg app", label: "문서 전체", color: "green", delay: 1000 }] }] },
      { title: "임베드 vs 참조", text: "<b>함께 읽고, 함께 바뀌는 것은 임베드</b>(주문 항목), 독립적으로 자주 바뀌거나 무한히 커지는 것은 <b>참조</b>(고객 ID만 저장). 이 판단이 문서 DB 설계의 전부라고 해도 될 정도예요.",
        do: [{ note: { id: "n1", x: 270, y: 100, text: "같이 읽으면 임베드 · 따로 크면 참조", color: "green" }}] },
      { title: "MongoDB", text: "가장 널리 쓰이는 문서 DB예요. 유연한 스키마, 강력한 쿼리·집계 파이프라인, 인덱스, 복제 세트·샤딩 내장, 다중 문서 트랜잭션 지원. 관리형은 <b>MongoDB Atlas</b>예요.",
        do: [{ clearNotes: true }, { hl: "mg" }] },
      { title: "Firebase: 앱이 직접 접속", text: "<b>Firebase(Firestore·Realtime Database)</b>는 모바일·웹 앱이 SDK로 <b>DB에 직접</b> 읽고 쓰고, 변경을 <b>실시간</b>으로 받아요. 백엔드 서버 없이 빠르게 만들 수 있지만 <b>보안 규칙</b>을 잘못 쓰면 데이터가 전부 노출돼요.",
        do: [{ show: "fb f" }, { move: { path: "app fb", label: "onSnapshot (실시간)", color: "orange" } }] },
      { title: "CouchDB·RethinkDB", text: "<b>CouchDB</b>는 HTTP/JSON API와 <b>오프라인 동기화</b>(PouchDB와 양방향 복제)가 강점이에요. <b>RethinkDB</b>는 쿼리 결과의 변경을 실시간으로 푸시(changefeed)하는 개념을 대중화했어요.",
        do: [{ show: "cd c" }, { move: { path: "mg cd", label: "동기화", color: "purple" } }] },
    ],
    explain: [
      "<b>문서 DB</b>는 JSON(또는 BSON) 문서를 단위로 저장해요. 장점: 애플리케이션 객체와 모양이 같아 매핑이 쉬움, 스키마 변경이 유연, 한 문서 읽기로 필요한 데이터를 다 가져옴. 단점: 문서 간 관계·JOIN이 약함(MongoDB $lookup은 가능하지만 비쌈), 중복 데이터 갱신 부담, '스키마 없음'이 곧 '데이터 품질 관리 부재'가 되기 쉬움(스키마 검증 기능을 켜는 게 좋아요).",
      "<b>MongoDB</b>: BSON 문서, 컬렉션, 풍부한 쿼리·집계 파이프라인·인덱스(복합·텍스트·지리), Replica Set(자동 페일오버), Sharded Cluster, 4.0+ 다중 문서 ACID 트랜잭션, Atlas(관리형, 벡터 검색 포함). <b>CouchDB</b>(Apache): HTTP REST API, MVCC, 멀티 마스터 복제와 오프라인 우선 동기화, 맵리듀스 뷰. <b>RethinkDB</b>: 실시간 changefeed로 유명한 오픈소스 문서 DB(현재는 커뮤니티 유지보수).",
      "<b>Firebase</b>(Google): BaaS(Backend as a Service)로, <b>Cloud Firestore</b>(문서·컬렉션, 실시간 리스너, 오프라인 캐시)와 Realtime Database(하나의 큰 JSON 트리)를 제공하고 Authentication·Storage·Functions·Hosting과 묶여 있어요. 클라이언트가 직접 DB에 접근하므로 <b>Security Rules</b>가 곧 백엔드 권한 검사예요. 읽기·쓰기 횟수 과금이라 설계에 따라 비용이 급증할 수 있어요.",
    ],
    points: [
      "문서 = <b>JSON 통째로</b>, JOIN 없이 한 번에 읽기",
      "<b>함께 읽고 함께 바뀌면 임베드</b>, 따로 크면 참조",
      "<b>MongoDB</b> = 대표 문서 DB, 집계·샤딩·트랜잭션",
      "<b>Firebase</b> = 앱이 직접 접속 + 실시간, <b>Security Rules가 곧 권한</b>",
      "<b>CouchDB</b> = 오프라인 동기화 / <b>RethinkDB</b> = 실시간 changefeed",
    ],
    practice: [
      { tag: "PostgreSQL", text: "Django에서도 JSONField(PostgreSQL JSONB)로 문서형 데이터를 저장하고 data__settings__theme='dark'처럼 조회할 수 있어요. 설문 응답·외부 API 원본·설정값처럼 구조가 자주 바뀌는 데이터에 좋고, GIN 인덱스로 검색을 빠르게 해요." },
      { tag: "Firebase", text: "Firestore 보안 규칙의 기본값 'allow read, write: if true'로 출시하는 사고가 많아요. request.auth.uid == resource.data.ownerId처럼 소유자 검사를 반드시 넣고, Firebase 에뮬레이터로 규칙 테스트를 CI에 넣으세요." },
    ],
    tables: [{
      title: "문서 DB 비교",
      head: ["", "MongoDB", "Firestore", "CouchDB", "RethinkDB"],
      rows: [
        ["접근", "드라이버 (서버)", "클라이언트 SDK 직접", "HTTP REST", "드라이버 + changefeed"],
        ["강점", "쿼리·집계·확장", "실시간·오프라인·서버리스", "멀티 마스터·오프라인 동기화", "실시간 푸시"],
        ["트랜잭션", "다중 문서 지원", "지원", "문서 단위", "문서 단위"],
        ["관리형", "Atlas", "Google 관리형", "IBM Cloudant 등", "—"],
      ],
    }],
    terms: [
      ["문서 (Document)", "JSON 형태의 데이터 단위"],
      ["컬렉션", "문서들의 묶음 (RDB의 테이블에 해당)"],
      ["임베드 / 참조", "관련 데이터를 문서 안에 넣기 / ID로 가리키기"],
      ["BaaS", "백엔드 기능을 서비스로 제공 (Firebase 등)"],
      ["Changefeed", "데이터 변경을 실시간으로 받아 보는 기능"],
    ],
  },

  /* ---------- 5-3 키-값 ---------- */
  {
    id: "key-value", file: "ch5/03-key-value.html",
    title: "키-값 저장소: Redis · DynamoDB",
    summary: "키 하나로 값을 바로 꺼낸다. 메모리 속 다용도 도구 Redis, 무한 확장 관리형 DB DynamoDB",
    analogy: {
      icon: "🔑", title: "코인 로커",
      text: [
        "<b>로커 번호(키)</b>만 알면 그 칸의 짐(값)을 바로 꺼내요. 안에 무엇이 들었는지 검색하거나 여러 칸을 묶어 비교하는 건 잘 못해요.",
        "<b>Redis</b>는 입구 바로 옆의 아주 빠른 로커(메모리), <b>DynamoDB</b>는 끝없이 늘어나는 거대한 물류 창고 로커예요.",
      ],
    },
    scene: {
      nodes: [
        { id: "app", icon: "🐍", label: "앱", x: 90, y: 175, size: 52 },
        { id: "rd", icon: "🟥", label: "Redis (메모리)", x: 390, y: 80, size: 54 },
        { id: "rdt", kind: "box", label: "String · Hash · List · Set · Sorted Set · Stream", x: 470, y: 20, w: 320, h: 34, color: "red", hidden: true },
        { id: "dy", icon: "⚡", label: "DynamoDB", x: 390, y: 280, size: 54 },
        { id: "dyt", kind: "box", label: "PK: USER#42 · SK: ORDER#2026-11-03", x: 470, y: 320, w: 320, h: 34, color: "orange", hidden: true },
      ],
      links: [{ from: "app", to: "rd" }, { from: "app", to: "dy" }],
    },
    steps: [
      { title: "키 → 값", text: "<code>GET session:abc123</code>처럼 <b>키로 바로</b> 값을 가져와요. 해시 테이블 구조라 데이터 양과 상관없이 아주 빨라요.",
        do: [{ move: [{ path: "app rd", label: "GET session:abc", color: "red" }, { path: "rd app", label: "<1ms", color: "green", delay: 900 }] }] },
      { title: "Redis: 메모리 위의 자료구조", text: "<b>Redis</b>는 값으로 문자열뿐 아니라 해시·리스트·셋·<b>정렬된 셋</b>(랭킹)·스트림을 지원해요. 캐시, 세션, 레이트 리밋 카운터, 실시간 랭킹, 간단한 큐·Pub/Sub, 분산 락에 쓰여요.",
        do: [{ show: "rdt" }, { hl: "rdt" }, { move: { path: "app rd", label: "ZINCRBY ranking 1 user:42", color: "red" } }] },
      { title: "Redis의 영속성", text: "기본적으로 <b>메모리</b>에 있어서 빠르지만 재시작하면 날아갈 수 있어요. RDB 스냅숏·AOF 로그로 디스크에 남길 수 있지만, 보통은 <b>원본은 RDB, Redis는 사라져도 되는 데이터</b>로 써요.",
        do: [{ note: { id: "n1", x: 470, y: 140, text: "원본 ≠ Redis (재생성 가능하게)", color: "orange" } }] },
      { title: "DynamoDB: 관리형 무한 확장", text: "<b>DynamoDB</b>는 AWS의 서버리스 키-값·문서 DB예요. <b>파티션 키</b>로 데이터를 자동 분산하고, <b>정렬 키</b>로 같은 파티션 안에서 범위 조회(사용자의 최근 주문)를 해요. 규모와 상관없이 한 자릿수 ms 응답이 목표예요.",
        do: [{ clearNotes: true }, { show: "dyt" }, { hl: "dyt" }, { move: { path: "app dy", label: "Query PK=USER#42", color: "orange" } }] },
      { title: "접근 패턴 먼저", text: "DynamoDB는 <b>키로만 효율적으로 조회</b>돼요(Scan은 비싸요). 그래서 '어떤 화면에서 무엇으로 찾는가'를 먼저 정하고 키·보조 인덱스(GSI)를 설계해요. 여러 엔터티를 한 테이블에 넣는 <b>싱글 테이블 설계</b>도 흔해요.",
        do: [{ note: { id: "n2", x: 470, y: 200, text: "접근 패턴 → 키 설계 → GSI", color: "purple" } }] },
    ],
    explain: [
      "<b>키-값 저장소</b>는 고유 키로 값을 저장·조회하는 가장 단순한 모델이에요. 값 내부 검색·JOIN은 못 하지만 단건 조회·쓰기가 매우 빠르고 수평 확장이 쉬워요.",
      "<b>Redis</b>: 인메모리 데이터 구조 서버. 자료형(String, Hash, List, Set, Sorted Set, Stream, Bitmap, HyperLogLog, Geo), TTL(자동 만료), 원자적 명령(INCR), Lua 스크립트, Pub/Sub, 복제·Sentinel·Cluster. 영속성은 RDB 스냅숏·AOF. 2024년 라이선스 변경 이후 오픈소스 포크 <b>Valkey</b>가 나왔고(AWS ElastiCache·MemoryDB 지원), Redis 8부터는 다시 AGPL 선택지가 생겼어요. 용도: 캐시(챕터 8), 세션, 레이트 리밋, 랭킹, 분산 락, Celery 브로커.",
      "<b>DynamoDB</b>: AWS 완전 관리형 NoSQL(키-값 + 문서). 테이블 = 파티션 키(+ 정렬 키), GSI·LSI(보조 인덱스), 온디맨드·프로비저닝 용량, TTL, Streams(변경 이벤트 → Lambda), 트랜잭션, 글로벌 테이블(다중 리전). 설계 원칙: 접근 패턴 우선, 고르게 분산되는 파티션 키(핫 파티션 방지), Scan 피하기, 필요하면 싱글 테이블 설계. 서버리스(Lambda) 아키텍처와 궁합이 좋아요.",
    ],
    points: [
      "키-값 = <b>키로 바로 조회</b>, 내용 검색·JOIN은 약함",
      "<b>Redis</b> = 메모리 + 다양한 자료구조 (캐시·세션·랭킹·락·큐)",
      "Redis는 <b>사라져도 되는 데이터</b>에 (원본은 RDB)",
      "<b>DynamoDB</b> = 관리형 무한 확장, <b>파티션 키 + 정렬 키</b>",
      "DynamoDB는 <b>접근 패턴 먼저</b>, Scan 피하기",
    ],
    practice: [
      { tag: "Django", text: "Redis 하나로 CACHES(django-redis), SESSION_ENGINE='django.contrib.sessions.backends.cache', Celery 브로커, DRF 스로틀링 카운터를 모두 처리할 수 있어요. 단 역할별로 DB 번호(/0, /1)나 인스턴스를 나눠야 캐시 비우기(FLUSHDB)가 세션을 날리지 않아요." },
      { tag: "AWS", text: "DynamoDB는 '로그인 기록', '알림 목록', 'IoT 디바이스 상태'처럼 키로만 읽는 대량 데이터를 RDS에서 떼어 낼 때 좋아요. 반대로 관리 화면에서 여러 조건으로 검색해야 하는 데이터는 RDB에 두는 게 맞아요." },
    ],
    tables: [{
      title: "Redis vs DynamoDB",
      head: ["", "Redis", "DynamoDB"],
      rows: [
        ["저장 위치", "메모리 (디스크 영속 옵션)", "디스크 (관리형, 3 AZ 복제)"],
        ["지연", "1ms 미만", "한 자릿수 ms"],
        ["데이터 모델", "다양한 자료구조", "파티션 키 + 정렬 키 + 문서 속성"],
        ["확장", "Cluster로 샤딩 (메모리 한계)", "자동·사실상 무제한"],
        ["주 용도", "캐시, 세션, 랭킹, 락, 큐", "대량 키 조회, 서버리스 백엔드"],
        ["관리형", "ElastiCache, MemoryDB (Valkey/Redis)", "DynamoDB 자체가 관리형"],
      ],
    }],
    terms: [
      ["키-값 저장소", "키로 값을 저장·조회하는 DB"],
      ["TTL", "Time To Live. 지정 시간 후 자동 삭제"],
      ["Sorted Set", "점수로 정렬되는 Redis 집합 (랭킹에 사용)"],
      ["파티션 키 / 정렬 키", "DynamoDB에서 데이터 분산 위치 / 파티션 내 정렬 기준"],
      ["GSI", "Global Secondary Index. 다른 키로 조회하기 위한 보조 인덱스"],
      ["Valkey", "Redis에서 갈라져 나온 오픈소스 포크"],
    ],
  },

  /* ---------- 5-4 와이드 컬럼 ---------- */
  {
    id: "wide-column", file: "ch5/04-wide-column.html",
    title: "와이드 컬럼 DB: Cassandra · ScyllaDB",
    summary: "리더 없이 모든 노드가 쓰기를 받는다. 초당 수십만 건의 쓰기와 노드를 더하는 만큼 늘어나는 확장성",
    analogy: {
      icon: "🏤", title: "본사 없는 전국 지점망",
      text: [
        "본사 승인 없이 <b>어느 지점이든</b> 접수를 받고, 접수된 서류는 <b>정해진 3개 지점</b>에 복사해 보관해요. 한 지점이 문을 닫아도 다른 지점이 받아요.",
        "대신 '전국 서류를 조건으로 검색'하는 일은 잘 못해요. <b>접수 번호(파티션 키)</b>로 찾는 일에 특화돼 있어요.",
      ],
    },
    scene: {
      nodes: [
        { id: "c", icon: "🐍", label: "클라이언트", x: 90, y: 175, size: 50 },
        { id: "n1", icon: "🟢", label: "노드 1", x: 470, y: 40, size: 42 },
        { id: "n2", icon: "🟢", label: "노드 2", x: 620, y: 110, size: 42 },
        { id: "n3", icon: "🟢", label: "노드 3", x: 650, y: 250, size: 42 },
        { id: "n4", icon: "🟢", label: "노드 4", x: 500, y: 310, size: 42 },
        { id: "n5", icon: "🟢", label: "노드 5", x: 360, y: 230, size: 42 },
        { id: "n6", icon: "🟢", label: "노드 6", x: 340, y: 100, size: 42 },
        { id: "key", kind: "box", label: "PRIMARY KEY ((device_id), ts)", x: 20, y: 290, w: 260, h: 36, color: "orange", hidden: true },
      ],
      links: [
        { from: "n1", to: "n2" }, { from: "n2", to: "n3" }, { from: "n3", to: "n4" }, { from: "n4", to: "n5" }, { from: "n5", to: "n6" }, { from: "n6", to: "n1" },
        { id: "cc", from: "c", to: "n5", dashed: true },
      ],
    },
    steps: [
      { title: "링 구조, 리더 없음", text: "노드들이 <b>해시 링</b>을 이루고, 각 노드가 키 범위 일부를 맡아요. 특정 '주 서버'가 없어서 <b>아무 노드</b>나 요청을 받아 담당 노드로 전달해요(코디네이터).",
        do: [{ hl: "n1 n2 n3 n4 n5 n6" }] },
      { title: "쓰기는 복제 계수만큼", text: "복제 계수(RF)가 3이면 파티션 키 해시로 정해진 <b>3개 노드</b>에 저장돼요. 쓰기는 메모리 + 커밋 로그에 <b>추가만</b> 해서 매우 빨라요.",
        do: [{ move: [{ path: "c n5 n6", label: "write", color: "green" }, { path: "c n5 n1", label: "복제", color: "green", delay: 300 }, { path: "c n5 n2", label: "복제", color: "green", delay: 600 }] }] },
      { title: "일관성 수준 고르기", text: "요청마다 <b>ONE</b>(가장 빠름), <b>QUORUM</b>(과반 응답), <b>ALL</b>을 고를 수 있어요. 쓰기·읽기 모두 QUORUM이면 최신 값을 읽을 수 있어요(R + W > RF). 노드 하나가 죽어도 계속 동작해요.",
        do: [{ hl: "n6 n1 n2" }, { note: { id: "n7", x: 680, y: 4, text: "QUORUM: 3개 중 2개 응답", color: "purple" } }] },
      { title: "쿼리 중심 테이블 설계", text: "테이블은 <b>파티션 키 + 클러스터링 키</b>로 설계해요. 예: 'device_id별 최근 측정값' → PRIMARY KEY((device_id), ts). <b>파티션 키 없이 검색은 거의 불가</b>라, 질의마다 테이블을 따로 만들기도 해요.",
        do: [{ clearNotes: true }, { show: "key" }, { hl: "key" }] },
      { title: "ScyllaDB: C++로 다시 만든 Cassandra", text: "<b>ScyllaDB</b>는 Cassandra와 호환되는 API(CQL)를 C++로 다시 구현해 <b>코어당 처리량</b>을 크게 높이고 GC 멈춤을 없앴어요. DynamoDB 호환 API(Alternator)도 제공해요.",
        do: [{ note: { id: "n8", x: 680, y: 4, text: "CQL 호환 · 더 높은 처리량", color: "green" } }] },
    ],
    explain: [
      "<b>와이드 컬럼 DB</b>(Bigtable·Dynamo 계열)는 행마다 다른 열을 가질 수 있고, 데이터가 <b>파티션 키</b>로 분산·<b>클러스터링 키</b>로 정렬되어 저장돼요. 쓰기 경로는 커밋 로그 + 메모테이블 → SSTable(LSM 트리)로, 대량 쓰기에 최적화돼 있어요. 대신 읽기는 여러 SSTable을 합쳐야 해서 컴팩션 관리가 필요해요.",
      "<b>Apache Cassandra</b>: 리더 없는(마스터리스) 피어 구조, 일관된 해싱 링, 복제 계수·데이터센터 인식 복제, 튜너블 일관성(ONE/QUORUM/ALL/LOCAL_QUORUM), CQL(SQL과 비슷하지만 JOIN 없음), 노드 추가로 선형 확장. Netflix·Apple·Discord(나중에 ScyllaDB로 이전) 등 초대규모 쓰기 워크로드에서 사용. 관리형: Amazon Keyspaces, DataStax Astra.",
      "<b>ScyllaDB</b>: Cassandra 호환(CQL, 드라이버), C++·Seastar 프레임워크의 shard-per-core 구조로 높은 처리량과 낮은 꼬리 지연, 자동 튜닝. DynamoDB 호환 API 제공. 적합한 곳: 시계열·이벤트 로그·메시지 저장·IoT·사용자 활동 기록처럼 <b>키로 접근하고 쓰기가 많은</b> 데이터. 부적합: 임의 조건 검색, 집계·리포트, 강한 트랜잭션이 필요한 데이터.",
    ],
    points: [
      "<b>리더 없는 링</b>, 아무 노드나 쓰기 수신 → 고가용성",
      "<b>복제 계수</b>만큼 저장, 요청별 <b>일관성 수준</b>(ONE·QUORUM·ALL)",
      "<b>파티션 키 + 클러스터링 키</b>, 쿼리마다 테이블 설계",
      "대량 쓰기·선형 확장에 강함, 임의 검색·JOIN은 약함",
      "<b>ScyllaDB</b> = C++ Cassandra 호환, 더 높은 처리량",
    ],
    practice: [
      { tag: "판단", text: "초당 수천 건 이하의 쓰기라면 PostgreSQL(+ 파티셔닝)로도 충분한 경우가 대부분이에요. Cassandra 계열은 운영 난도가 높으니 '쓰기가 정말 RDB 한계를 넘는가'를 측정한 뒤 선택하세요. AWS라면 Amazon Keyspaces(관리형 Cassandra 호환)도 있어요." },
    ],
    tables: [{
      title: "Cassandra vs ScyllaDB",
      head: ["", "Cassandra", "ScyllaDB"],
      rows: [
        ["구현 언어", "Java (JVM)", "C++ (Seastar)"],
        ["API", "CQL", "CQL 호환 + DynamoDB 호환"],
        ["성능", "높음, GC 튜닝 필요", "코어당 처리량 높음, 낮은 꼬리 지연"],
        ["관리형", "Amazon Keyspaces, Astra", "ScyllaDB Cloud"],
      ],
    }, {
      title: "일관성 수준 (RF = 3)",
      head: ["수준", "응답 필요 노드", "특징"],
      rows: [["ONE", "1", "가장 빠름, 옛 값 가능"], ["QUORUM", "2", "R+W>RF면 최신 값, 1대 장애 허용"], ["ALL", "3", "가장 강함, 1대만 죽어도 실패"]],
    }],
    terms: [
      ["와이드 컬럼", "행마다 다른 열을 가질 수 있고 파티션으로 분산되는 모델"],
      ["복제 계수 (RF)", "같은 데이터를 저장하는 노드 수"],
      ["튜너블 일관성", "요청마다 일관성 수준을 고르는 기능"],
      ["CQL", "Cassandra Query Language"],
      ["LSM 트리", "쓰기를 메모리·로그에 모았다가 파일로 합치는 쓰기 최적화 구조"],
    ],
  },

  /* ---------- 5-5 시계열 · 분석 ---------- */
  {
    id: "timeseries", file: "ch5/05-timeseries.html",
    title: "시계열·분석 DB: InfluxDB · TimescaleDB · ClickHouse",
    summary: "시간순으로 쌓이는 측정값과 수억 행 집계. 행이 아니라 열로, 시간 단위로 잘라 저장한다",
    analogy: {
      icon: "🌡️", title: "기상 관측 기록",
      text: [
        "기상청은 1분마다 온도·습도를 기록해요. 이 기록은 <b>추가만 되고 수정되지 않으며</b>, 질문은 대부분 \"지난주 평균 온도는?\" 같은 <b>시간 범위 집계</b>예요.",
        "그래서 기록을 <b>날짜별 공책</b>으로 나누고, 오래된 공책은 <b>요약본만 남기고</b> 버려요.",
      ],
    },
    scene: {
      nodes: [
        { id: "src", icon: "📡", label: "센서 · 서버 지표 · 이벤트", x: 90, y: 175, size: 50 },
        { id: "c1", kind: "box", label: "11-01 청크", x: 300, y: 60, w: 130, h: 36, color: "blue" },
        { id: "c2", kind: "box", label: "11-02 청크", x: 300, y: 110, w: 130, h: 36, color: "blue" },
        { id: "c3", kind: "box", label: "11-03 청크", x: 300, y: 160, w: 130, h: 36, color: "blue" },
        { id: "roll", kind: "box", label: "1시간 평균 (다운샘플링)", x: 300, y: 250, w: 210, h: 36, color: "green", hidden: true },
        { id: "col", kind: "box", label: "열 단위 저장: ts | temp | host …", x: 500, y: 60, w: 280, h: 36, color: "purple", hidden: true },
        { id: "q", kind: "box", label: "SELECT avg(temp) … GROUP BY time(1h)", x: 470, y: 160, w: 310, h: 36, color: "orange", hidden: true },
      ],
      links: [{ from: "src", to: "c3" }],
    },
    steps: [
      { title: "시간순으로 추가만", text: "시계열 데이터는 <b>타임스탬프 + 측정값 + 태그</b>(host, region)로, 거의 <b>추가만</b> 되고 수정은 드물어요. 초당 수만 건이 들어오기도 해요.",
        do: [{ move: [{ path: "src c3", label: "temp=23.4", color: "blue" }, { path: "src c3", label: "temp=23.5", color: "blue", delay: 400 }, { path: "src c3", label: "cpu=71%", color: "blue", delay: 800 }] }] },
      { title: "시간 단위로 잘라 저장", text: "데이터를 <b>시간 청크(파티션)</b>로 나눠 저장해요. '지난 1시간' 조회는 최근 청크만 보고, 오래된 데이터는 <b>청크째 삭제</b>(보존 정책)해서 빠르고 싸요.",
        do: [{ hl: "c1 c2 c3" }] },
      { title: "다운샘플링과 압축", text: "1초 단위 원본은 7일만, 이후엔 <b>1시간 평균</b>만 남기는 식으로 줄여요. 비슷한 값이 연속되니 <b>압축률</b>도 매우 높아요(10배 이상).",
        do: [{ show: "roll" }, { move: { path: "c1 roll", label: "요약", color: "green" } }] },
      { title: "컬럼형 저장 (ClickHouse)", text: "분석 DB는 데이터를 <b>열 단위</b>로 저장해요. avg(temp)를 계산할 때 temp 열만 읽으면 돼서, 수억 행 집계도 초 단위로 끝나요(OLAP).",
        do: [{ show: "col" }, { hl: "col" }] },
      { title: "시간 범위 집계 쿼리", text: "<b>GROUP BY 시간 간격</b>(1분·1시간), 이동 평균, 최근 값 같은 시계열 함수가 기본 제공돼요. Grafana 대시보드의 데이터 원천으로 자주 쓰여요.",
        do: [{ show: "q" }, { hl: "q" }] },
    ],
    explain: [
      "<b>시계열 DB</b>는 시간에 따라 기록되는 측정값(서버 지표, IoT 센서, 주가, 앱 이벤트)에 최적화된 DB예요. 특징: 추가 위주 쓰기, 시간 범위 조회·집계, 시간 기반 파티셔닝, 보존 정책(오래된 데이터 자동 삭제), 다운샘플링(연속 집계), 높은 압축률.",
      "<b>InfluxDB</b>: 대표 전용 시계열 DB. measurement·tag·field 모델, 버전 3에서 Apache Arrow·Parquet 기반 컬럼형 엔진으로 재설계(SQL·InfluxQL 지원), Telegraf 수집기. <b>TimescaleDB</b>: <b>PostgreSQL 확장</b>으로 하이퍼테이블(자동 시간 청크), 연속 집계, 압축, 보존 정책을 제공. 그냥 PostgreSQL이라 SQL·JOIN·기존 도구·Django ORM을 그대로 쓸 수 있는 게 큰 장점이에요.",
      "<b>ClickHouse</b>: 오픈소스 <b>컬럼형 OLAP DB</b>. 열 단위 저장·벡터화 실행·강력한 압축으로 수십억 행 집계를 실시간에 가깝게 처리해요. 로그·이벤트 분석, 웹 분석, 관측성 백엔드에 많이 쓰여요. 단건 갱신·삭제와 트랜잭션은 약하고, 대량 일괄 삽입이 유리해요. <b>OLTP</b>(주문 처리 같은 짧은 트랜잭션: PostgreSQL)와 <b>OLAP</b>(대규모 분석: ClickHouse, BigQuery, Redshift)를 구분해서 쓰는 게 핵심이에요.",
    ],
    points: [
      "시계열 = <b>시간순 추가 + 시간 범위 집계</b>",
      "<b>시간 청크 · 보존 정책 · 다운샘플링 · 압축</b>",
      "<b>InfluxDB</b> 전용 / <b>TimescaleDB</b> = PostgreSQL 확장 (SQL 그대로)",
      "<b>ClickHouse</b> = 컬럼형 OLAP, 수억 행 집계",
      "<b>OLTP</b>(거래) vs <b>OLAP</b>(분석) 구분",
    ],
    practice: [
      { tag: "Django", text: "AMSWeT 같은 업무 시스템에서 측정·로그 데이터가 쌓인다면 별도 DB를 들이기 전에 TimescaleDB 확장을 검토하세요. 기존 PostgreSQL에 확장만 설치하고 테이블을 하이퍼테이블로 바꾸면, Django 모델과 쿼리는 거의 그대로 쓰면서 시간 범위 조회가 빨라져요." },
      { tag: "분석", text: "운영 DB(PostgreSQL)에서 무거운 통계 쿼리를 돌리면 서비스가 느려져요. 집계·리포트용 데이터는 ClickHouse나 BigQuery로 복제(CDC)해서 분석은 그쪽에서 하는 구조가 일반적이에요." },
    ],
    tables: [{
      title: "시계열·분석 DB 비교",
      head: ["", "InfluxDB", "TimescaleDB", "ClickHouse"],
      rows: [
        ["형태", "전용 시계열 DB", "PostgreSQL 확장", "컬럼형 OLAP DB"],
        ["쿼리", "SQL / InfluxQL", "표준 SQL (PostgreSQL)", "SQL (방언)"],
        ["강점", "지표 수집 생태계 (Telegraf)", "SQL·JOIN·기존 도구 그대로", "수십억 행 집계 속도"],
        ["약점", "관계형 JOIN 약함", "초대규모 분석은 한계", "단건 갱신·트랜잭션 약함"],
        ["주 용도", "인프라·IoT 지표", "업무 데이터 + 시계열 혼합", "로그·이벤트 분석, 관측성"],
      ],
    }, {
      title: "OLTP vs OLAP",
      head: ["", "OLTP", "OLAP"],
      rows: [["작업", "짧은 읽기·쓰기 다수 (주문·결제)", "대량 데이터 집계·분석"], ["저장", "행 단위", "열 단위"], ["예", "PostgreSQL, MySQL", "ClickHouse, BigQuery, Redshift"]],
    }],
    terms: [
      ["시계열 데이터", "시간 순서로 기록되는 측정값"],
      ["다운샘플링", "세밀한 데이터를 큰 시간 단위 요약으로 줄이는 것"],
      ["보존 정책", "일정 기간이 지난 데이터를 자동 삭제하는 규칙"],
      ["하이퍼테이블", "TimescaleDB의 시간 기반 자동 파티션 테이블"],
      ["컬럼형 저장", "데이터를 열 단위로 저장해 집계를 빠르게 하는 방식"],
      ["OLAP", "Online Analytical Processing. 대규모 분석 처리"],
    ],
  },

  /* ---------- 5-6 그래프 ---------- */
  {
    id: "graph", file: "ch5/06-graph.html",
    title: "그래프 DB: Neo4j · Amazon Neptune · Dgraph",
    summary: "관계 자체를 데이터로 저장한다. '친구의 친구의 친구'처럼 여러 단계를 따라가는 질문이 빠르다",
    analogy: {
      icon: "🕸️", title: "인맥 지도",
      text: [
        "엑셀 명단으로 '내 친구의 친구 중 같은 회사 사람'을 찾으려면 표를 몇 번이나 대조해야 해요.",
        "인맥을 <b>점(사람)과 선(관계)</b>으로 그린 지도에서는 내 점에서 <b>선을 따라 두 칸</b>만 가면 돼요. 그래프 DB는 이 지도를 그대로 저장해요.",
      ],
    },
    scene: {
      nodes: [
        { id: "me", icon: "🧑", label: "나", x: 110, y: 175, size: 50 },
        { id: "a", icon: "👩", label: "지수", x: 300, y: 80, size: 44 },
        { id: "b", icon: "👨", label: "민호", x: 300, y: 270, size: 44 },
        { id: "c", icon: "👩", label: "유나", x: 500, y: 60, size: 44 },
        { id: "d", icon: "👨", label: "준", x: 520, y: 200, size: 44 },
        { id: "co", icon: "🏢", label: "Astaone", x: 700, y: 130, size: 46 },
        { id: "q", kind: "box", label: "MATCH (me)-[:FRIEND*2]-(p)-[:WORKS_AT]->(:Company {name:'Astaone'})", x: 20, y: 320, w: 760, h: 36, color: "purple", hidden: true },
      ],
      links: [
        { from: "me", to: "a", label: "FRIEND" }, { from: "me", to: "b", label: "FRIEND" },
        { from: "a", to: "c", label: "FRIEND" }, { from: "b", to: "d", label: "FRIEND" },
        { id: "w1", from: "c", to: "co", label: "WORKS_AT" }, { id: "w2", from: "d", to: "co", label: "WORKS_AT" },
      ],
    },
    steps: [
      { title: "노드와 관계", text: "사람·회사 같은 것은 <b>노드</b>, '친구다·다닌다'는 <b>관계(엣지)</b>로 저장해요. 노드와 관계 모두 속성(이름, 시작일)을 가질 수 있어요.",
        do: [{ hl: "me a b c d co" }] },
      { title: "관계를 따라 이동", text: "'친구의 친구'는 관계를 <b>두 번 따라가기</b>예요. 관계가 포인터처럼 직접 연결돼 있어서, 전체 데이터가 커져도 <b>따라가는 경로만큼만</b> 비용이 들어요.",
        do: [{ move: [{ path: "me a c", label: "2단계", color: "purple" }, { path: "me b d", label: "2단계", color: "purple", delay: 300 }] }] },
      { title: "패턴으로 묻는다 (Cypher)", text: "Neo4j의 <b>Cypher</b>는 그림 그리듯 패턴을 써요. '나에서 친구 2단계 떨어진 사람 중 Astaone에 다니는 사람'.",
        do: [{ show: "q" }, { hl: "q" }, { move: { path: "me a c co", label: "패턴 일치", color: "green" } }] },
      { title: "RDB로 하면?", text: "RDB에서는 단계마다 <b>JOIN이 하나씩</b> 늘어나요. 2~3단계까진 괜찮지만, 6단계·가변 깊이 탐색은 쿼리도 복잡하고 급격히 느려져요.",
        do: [{ note: { id: "n1", x: 20, y: 16, text: "RDB: 단계마다 JOIN 추가", color: "orange" } }] },
      { title: "어디에 쓰나", text: "<b>추천</b>(이 상품을 산 사람이 산 다른 상품), <b>사기 탐지</b>(계좌·기기·주소의 숨은 연결), <b>권한 그래프</b>, 네트워크 토폴로지, <b>지식 그래프</b>(GraphRAG, 챕터 14).",
        do: [{ clearNotes: true }, { note: { id: "n2", x: 20, y: 16, text: "추천 · 사기 탐지 · 지식 그래프", color: "purple" } }] },
    ],
    explain: [
      "<b>그래프 DB</b>는 데이터를 <b>노드(정점)</b>와 <b>관계(엣지)</b>로 저장하고, 관계 탐색을 일급 연산으로 다뤄요. 모델: <b>프로퍼티 그래프</b>(노드·관계에 라벨과 속성, Neo4j·Neptune openCypher/Gremlin)와 <b>RDF</b>(주어-서술어-목적어 트리플, SPARQL, Neptune 지원). 표준 질의 언어 <b>GQL</b>(ISO, 2024)이 Cypher를 바탕으로 제정됐어요.",
      "<b>Neo4j</b>: 가장 대표적인 그래프 DB, Cypher, ACID 트랜잭션, 그래프 알고리즘 라이브러리(최단 경로, PageRank, 커뮤니티 탐지), 관리형 AuraDB, 벡터 인덱스(GraphRAG). <b>Amazon Neptune</b>: AWS 관리형 그래프 DB, Gremlin·openCypher·SPARQL 지원, Neptune Analytics. <b>Dgraph</b>: 분산·수평 확장 그래프 DB, GraphQL을 기본 쿼리 인터페이스로 제공(DQL).",
      "언제 쓰나: 관계의 <b>깊이가 가변적</b>이거나, 관계 자체가 분석 대상일 때. 언제 안 쓰나: 단순 CRUD·집계 위주(관계형이 낫다), 관계가 1~2단계로 고정된 경우(JOIN으로 충분). PostgreSQL의 재귀 CTE(WITH RECURSIVE)나 Apache AGE 확장으로 가벼운 그래프 질의를 처리하는 방법도 있어요.",
    ],
    points: [
      "그래프 = <b>노드 + 관계</b>, 관계 탐색이 핵심 연산",
      "다단계 탐색이 빠름 (<b>따라가는 경로만큼만</b> 비용)",
      "<b>Neo4j</b>(Cypher) · <b>Neptune</b>(AWS 관리형) · <b>Dgraph</b>(분산, GraphQL)",
      "추천 · 사기 탐지 · 권한 · 지식 그래프",
      "1~2단계 고정 관계면 <b>RDB JOIN</b>으로 충분",
    ],
    practice: [
      { tag: "PostgreSQL", text: "조직도·카테고리 트리·댓글 스레드처럼 깊이가 가변인 계층은 그래프 DB 없이도 WITH RECURSIVE 쿼리나 django-treebeard·django-mptt로 처리할 수 있어요. 진짜 그래프 DB가 필요한 건 '여러 종류의 관계를 깊게 탐색'할 때예요." },
      { tag: "AI", text: "GraphRAG는 문서에서 엔터티와 관계를 뽑아 지식 그래프로 저장하고, 질문에 관련된 이웃 노드를 찾아 LLM에 넘겨 답의 정확도를 높이는 방식이에요(챕터 14에서 RAG와 함께 다뤄요)." },
    ],
    tables: [{
      title: "그래프 DB 비교",
      head: ["", "Neo4j", "Amazon Neptune", "Dgraph"],
      rows: [
        ["쿼리 언어", "Cypher (GQL)", "Gremlin, openCypher, SPARQL", "DQL, GraphQL"],
        ["형태", "단일·클러스터, AuraDB 관리형", "AWS 완전 관리형", "분산 (수평 확장)"],
        ["모델", "프로퍼티 그래프", "프로퍼티 그래프 + RDF", "프로퍼티 그래프"],
        ["강점", "생태계·알고리즘·도구", "AWS 통합, RDF 지원", "GraphQL 네이티브, 확장"],
      ],
    }],
    terms: [
      ["노드 / 엣지", "그래프의 점 / 점을 잇는 관계"],
      ["프로퍼티 그래프", "노드·관계에 라벨과 속성을 붙이는 그래프 모델"],
      ["Cypher", "Neo4j의 패턴 기반 그래프 질의 언어"],
      ["RDF / SPARQL", "트리플 기반 그래프 모델 / 그 질의 언어"],
      ["지식 그래프", "개체와 관계를 그래프로 표현한 지식 저장소"],
    ],
  },

  /* ---------- 5-7 검색 엔진 ---------- */
  {
    id: "search", file: "ch5/07-search.html",
    title: "검색 엔진: Elasticsearch · Solr",
    summary: "LIKE '%키워드%'로는 안 되는 검색. 단어를 쪼개 역색인을 만들고, 관련도 순으로 돌려준다",
    analogy: {
      icon: "📚", title: "도서관 색인 카드",
      text: [
        "책을 한 권씩 펼쳐 '네트워크'라는 단어를 찾으면 몇 년이 걸려요. 사서는 미리 <b>단어별 색인 카드</b>를 만들어 둬요: '네트워크 → 3번, 17번, 42번 책'.",
        "그리고 단어가 제목에 있는 책, 여러 번 나오는 책을 <b>먼저</b> 추천해 줘요(관련도 순위).",
      ],
    },
    scene: {
      nodes: [
        { id: "d1", kind: "box", label: "문서1: 네트워크 기초 입문", x: 20, y: 30, w: 230, h: 36, color: "gray" },
        { id: "d2", kind: "box", label: "문서2: 클라우드 네트워크 설계", x: 20, y: 80, w: 230, h: 36, color: "gray" },
        { id: "d3", kind: "box", label: "문서3: 파이썬 기초", x: 20, y: 130, w: 230, h: 36, color: "gray" },
        { id: "an", icon: "✂️", label: "분석기 (토큰화)", x: 330, y: 100, size: 48 },
        { id: "inv", kind: "box", label: "네트워크 → [1, 2] · 기초 → [1, 3] · 클라우드 → [2]", x: 410, y: 30, w: 370, h: 40, color: "green", hidden: true },
        { id: "q", icon: "🔍", label: "\"네트워크 기초\"", x: 330, y: 280, size: 46 },
        { id: "res", kind: "box", label: "1위 문서1 (두 단어 모두) · 2위 문서2 · 3위 문서3", x: 430, y: 270, w: 350, h: 40, color: "orange", hidden: true },
      ],
      links: [{ from: "d2", to: "an", dashed: true }, { id: "l1", from: "an", to: "inv", hidden: true }, { id: "l2", from: "q", to: "inv", dashed: true, hidden: true }],
    },
    steps: [
      { title: "LIKE 검색의 한계", text: "<code>WHERE title LIKE '%네트워크%'</code>는 인덱스를 못 타서 <b>전체 스캔</b>이고, 형태소(네트워크를/네트워크의)·동의어·오타·관련도 순위를 처리하지 못해요.",
        do: [{ hl: "d1 d2 d3" }] },
      { title: "분석기: 단어로 쪼갠다", text: "문서를 저장할 때 <b>분석기</b>가 텍스트를 토큰으로 쪼개고(토큰화), 소문자화·조사 제거·어간 추출을 해요. 한국어·일본어는 <b>형태소 분석기</b>(Nori, Kuromoji)가 필요해요.",
        do: [{ move: { path: "d2 an", label: "클라우드|네트워크|설계", color: "blue" } }] },
      { title: "역색인", text: "토큰마다 <b>그 단어가 들어 있는 문서 목록</b>을 만들어요(역색인). 검색은 문서를 훑는 게 아니라 <b>단어의 목록을 바로 찾아</b> 교집합·합집합을 계산해요.",
        do: [{ show: "inv l1" }, { hl: "inv" }] },
      { title: "관련도 점수 (BM25)", text: "검색어 단어가 <b>많이·드물게·짧은 문서에</b> 나올수록 점수가 높아요. 결과를 점수 순으로 돌려주고, 필드별 가중치(제목 ×3)도 줄 수 있어요.",
        do: [{ show: "q l2 res" }, { move: { path: "q inv", label: "검색", color: "orange" } }, { hl: "res" }] },
      { title: "그 밖의 기능과 운영", text: "자동 완성, 오타 교정, 패싯(카테고리별 개수), 하이라이트, 지리 검색, 그리고 로그 분석(ELK). 검색 엔진은 <b>원본 DB가 아니라 복사본</b>이라 DB와 <b>동기화</b>(이벤트·배치)가 필요해요.",
        do: [{ note: { id: "n1", x: 630, y: 196, text: "원본은 DB · 검색 엔진은 복사본", color: "purple" } }] },
    ],
    explain: [
      "<b>검색 엔진(Search Engines)</b>은 전문(full-text) 검색에 특화된 저장소예요. 핵심 구조는 <b>역색인</b>(토큰 → 문서 목록), 핵심 처리는 <b>분석</b>(토큰화, 정규화, 불용어 제거, 어간·형태소 분석, 동의어)과 <b>관련도 점수</b>(TF-IDF → 기본 BM25). 기반 라이브러리는 대부분 <b>Apache Lucene</b>이에요.",
      "<b>Elasticsearch</b>: Lucene 기반 분산 검색·분석 엔진. REST/JSON API, 인덱스·샤드·레플리카로 수평 확장, Query DSL, 집계(aggregation), Kibana·Logstash·Beats와 함께 <b>ELK 스택</b>(로그 분석)으로 유명. 2021년 라이선스 변경 후 AWS가 포크한 <b>OpenSearch</b>가 생겼고(AWS OpenSearch Service), Elasticsearch도 2024년에 AGPL 선택지를 추가했어요. 최근엔 벡터 검색(kNN)과 키워드 검색을 합친 <b>하이브리드 검색</b>이 중요해졌어요(챕터 14).",
      "<b>Apache Solr</b>: Lucene 기반의 오래된 엔터프라이즈 검색 플랫폼. 스키마 설정, 패싯 검색, SolrCloud(분산, ZooKeeper), 강력한 텍스트 분석. 전자상거래·도서관·사내 문서 검색에서 오래 쓰였어요. 가벼운 대안으로 <b>Meilisearch</b>·<b>Typesense</b>(빠른 설정, 오타 허용), DB 내장 검색으로 <b>PostgreSQL 전문 검색</b>(tsvector + GIN, pg_bigm·PGroonga로 한·일 지원)이 있어요.",
    ],
    points: [
      "LIKE '%…%' = 전체 스캔, 형태소·관련도 처리 불가",
      "<b>분석기</b>(토큰화·형태소) → <b>역색인</b>(단어 → 문서 목록)",
      "<b>BM25</b> 관련도 순위, 필드 가중치",
      "<b>Elasticsearch/OpenSearch</b>(분산·ELK) · <b>Solr</b>(엔터프라이즈 검색)",
      "검색 엔진은 <b>복사본</b> → DB와 동기화 필요",
    ],
    practice: [
      { tag: "Django", text: "검색 요구가 단순하면 먼저 django.contrib.postgres.search(SearchVector, SearchRank, GIN 인덱스)를 써 보세요. 일본어·한국어 부분 일치가 중요하면 pg_bigm 확장이나 trigram(pg_trgm)이 실용적이에요. 규모가 커지면 django-elasticsearch-dsl로 모델 저장 시 인덱스를 자동 갱신해요." },
      { tag: "AWS", text: "AWS OpenSearch Service는 검색과 로그 분석(CloudWatch Logs 구독 → OpenSearch → Dashboards)을 모두 할 수 있어요. 노드 수·스토리지 비용이 크니 소규모라면 Meilisearch·Typesense나 PostgreSQL 전문 검색과 비교해 보세요." },
    ],
    tables: [{
      title: "검색 선택지 비교",
      head: ["", "PostgreSQL 전문 검색", "Elasticsearch / OpenSearch", "Solr", "Meilisearch / Typesense"],
      rows: [
        ["구성", "DB 내장 (추가 서버 없음)", "별도 클러스터", "별도 클러스터", "별도 서버 (가벼움)"],
        ["강점", "동기화 불필요, 트랜잭션", "확장·집계·로그 분석·벡터", "엔터프라이즈 검색·패싯", "설정 간단, 오타 허용, 빠름"],
        ["한·일 형태소", "pg_bigm, PGroonga 등 확장", "Nori, Kuromoji", "Kuromoji 등", "내장 지원 (제한적)"],
        ["적합", "중소 규모 서비스 검색", "대규모 검색·로그", "기존 엔터프라이즈", "앱 검색창·자동 완성"],
      ],
    }],
    terms: [
      ["전문 검색", "텍스트 내용 전체를 대상으로 하는 검색"],
      ["역색인", "단어마다 그 단어가 들어 있는 문서 목록을 저장한 구조"],
      ["분석기", "텍스트를 검색용 토큰으로 바꾸는 처리기"],
      ["BM25", "널리 쓰이는 검색 관련도 점수 공식"],
      ["Lucene", "Elasticsearch·Solr의 기반 검색 라이브러리"],
      ["ELK", "Elasticsearch·Logstash·Kibana 로그 분석 스택"],
    ],
  },
];
