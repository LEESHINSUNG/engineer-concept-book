/* 챕터 4. 데이터베이스 확장 */
window.BOOK.chapters.find((c) => c.id === "ch4").concepts = [
  /* ---------- 4-1 마이그레이션 ---------- */
  {
    id: "migrations", file: "ch4/01-migrations.html",
    title: "데이터베이스 마이그레이션",
    summary: "스키마 변경을 코드로 기록해 모든 환경에 같은 순서로 적용한다. 운영 중 무중단 변경은 '확장 → 이전 → 축소'로",
    analogy: {
      icon: "🏗️", title: "영업 중인 가게의 리모델링",
      text: [
        "가게 구조를 바꿀 땐 <b>공사 일지(마이그레이션 파일)</b>를 순서대로 남겨요. 다른 지점(개발·스테이징·운영)도 그 일지대로 똑같이 공사하면 같은 구조가 돼요.",
        "<b>영업 중</b>이라면 문을 바로 막지 않아요. <b>새 출입구를 먼저 만들고</b> → 손님을 새 문으로 안내하고 → 마지막에 옛 문을 막아요.",
      ],
    },
    scene: {
      nodes: [
        { id: "m1", kind: "box", label: "0001_initial", x: 30, y: 30, w: 170, h: 38, color: "gray" },
        { id: "m2", kind: "box", label: "0002_add_phone", x: 30, y: 80, w: 170, h: 38, color: "gray" },
        { id: "m3", kind: "box", label: "0003_rename_name", x: 30, y: 130, w: 170, h: 38, color: "blue" },
        { id: "git", icon: "📚", label: "Git", x: 300, y: 100, size: 44 },
        { id: "dev", icon: "🗄️", label: "개발 DB", x: 480, y: 40, size: 40, sub: "0003 적용" },
        { id: "stg", icon: "🗄️", label: "스테이징 DB", x: 620, y: 40, size: 40, sub: "0003 적용" },
        { id: "prd", icon: "🗄️", label: "운영 DB", x: 740, y: 40, size: 40, sub: "0002까지" },
        { id: "e1", kind: "box", label: "① 확장: 새 열 추가 (nullable)", x: 220, y: 200, w: 260, h: 34, color: "green", hidden: true },
        { id: "e2", kind: "box", label: "② 이전: 앱이 두 열에 쓰기 + 데이터 복사", x: 220, y: 245, w: 340, h: 34, color: "orange", hidden: true },
        { id: "e3", kind: "box", label: "③ 축소: 옛 열 삭제", x: 220, y: 290, w: 220, h: 34, color: "red", hidden: true },
      ],
      links: [{ from: "m3", to: "git" }, { from: "git", to: "dev", dashed: true }, { from: "git", to: "stg", dashed: true }, { id: "gp", from: "git", to: "prd", dashed: true }],
    },
    steps: [
      { title: "변경을 파일로 기록", text: "모델을 고치면 <code>makemigrations</code>가 '무엇을 바꿀지'를 <b>번호가 붙은 마이그레이션 파일</b>로 만들어요. 이 파일을 코드와 함께 Git에 커밋해요.",
        do: [{ hl: "m1 m2 m3" }, { move: { path: "m3 git", label: "커밋", color: "blue" } }] },
      { title: "모든 환경에 같은 순서로", text: "<code>migrate</code>는 DB에 기록된 '적용 완료 목록'(django_migrations)과 비교해 <b>안 된 것만 순서대로</b> 적용해요. 그래서 개발·스테이징·운영의 스키마가 항상 같아져요.",
        do: [{ move: [{ path: "git dev", label: "migrate", color: "green" }, { path: "git stg", label: "migrate", color: "green", delay: 400 }, { path: "git prd", label: "0003 적용", color: "green", delay: 800 }] }, { sub: { prd: "0003 적용" } }] },
      { title: "위험한 변경: 이름 바꾸기·삭제", text: "배포 중에는 <b>옛 코드와 새 코드가 잠시 함께</b> 돌아요. 열 이름을 바로 바꾸면 옛 코드가 '그런 열 없음' 오류를 내요. 큰 테이블에 기본값 있는 열 추가·인덱스 생성도 <b>잠금</b>으로 서비스를 멈출 수 있어요.",
        do: [{ note: { id: "n1", x: 560, y: 150, text: "옛 코드 + 새 코드가 동시에 실행됨", color: "red" } }] },
      { title: "무중단: 확장 → 이전 → 축소", text: "① 새 열을 <b>추가</b>(옛 코드에 영향 없음) ② 앱이 두 열에 모두 쓰게 배포하고 기존 데이터를 <b>복사</b> ③ 모두 새 열을 읽게 된 뒤 다음 배포에서 옛 열을 <b>삭제</b>. 여러 번의 배포로 나눠요.",
        do: [{ clearNotes: true }, { show: "e1 e2 e3" }, { hl: "e1 e2 e3" }] },
      { title: "되돌리기와 데이터 마이그레이션", text: "마이그레이션은 되돌리기(reverse)를 정의할 수 있지만, <b>삭제한 데이터는 돌아오지 않아요</b>. 그래서 운영 적용 전 <b>백업</b>, 스테이징에서 운영 크기 데이터로 리허설, 데이터 변환은 <b>RunPython</b>으로 따로 작성해요.",
        do: [{ note: { id: "n2", x: 640, y: 210, text: "백업 · 리허설 · RunPython", color: "blue" } }] },
    ],
    explain: [
      "<b>마이그레이션(Migrations / Database Migrations)</b>은 DB 스키마(테이블·열·인덱스·제약) 변경을 <b>버전이 붙은 코드</b>로 관리하는 방식이에요. 장점: 모든 환경에 같은 변경을 같은 순서로 적용, Git으로 이력·리뷰, 자동 배포에 포함 가능. 도구: Django migrations, Alembic(SQLAlchemy), Rails migrations, Laravel migrations, Prisma Migrate, Flyway·Liquibase(Java, SQL 파일 기반).",
      "종류: <b>스키마 마이그레이션</b>(구조 변경)과 <b>데이터 마이그레이션</b>(기존 데이터 변환·채우기). 둘을 한 파일에 섞지 말고 나누는 게 좋아요. 대용량 데이터 변환은 마이그레이션 안에서 한 번에 하지 말고 <b>배치</b>로 나눠 처리해요(긴 트랜잭션·잠금 방지).",
      "<b>무중단 마이그레이션 원칙</b>(Expand-Migrate-Contract): ① 추가는 안전, 삭제·이름 변경은 위험 ② NOT NULL 열 추가는 'nullable로 추가 → 값 채우기 → NOT NULL 제약' 순서로 ③ 큰 테이블 인덱스는 CONCURRENTLY ④ 열 삭제 전에 코드에서 먼저 참조 제거 ⑤ 잠금 대기 시간 제한(lock_timeout) 설정. 배포 파이프라인에서는 '마이그레이션 → 새 코드 배포' 순서가 일반적이라, <b>새 스키마가 옛 코드와도 호환</b>되어야 해요.",
    ],
    points: [
      "스키마 변경을 <b>번호 붙은 코드</b>로 Git에 → 모든 환경에 같은 순서로",
      "배포 중엔 <b>옛 코드 + 새 코드</b>가 함께 돈다",
      "무중단 = <b>확장 → 이전 → 축소</b> (여러 번의 배포)",
      "적용 전 <b>백업</b>, 운영 크기 데이터로 <b>리허설</b>",
    ],
    practice: [
      { tag: "Django", text: "python manage.py sqlmigrate app 0003으로 실제 실행될 SQL을 미리 보세요. 큰 테이블이면 이 SQL이 잠금을 오래 잡는지 확인하고, django-pg-zero-downtime-migrations 같은 도구나 AddIndexConcurrently를 검토해요." },
      { tag: "CI", text: "CI에 python manage.py makemigrations --check --dry-run을 넣으면 '모델은 바꿨는데 마이그레이션 파일을 안 만든' PR을 자동으로 막을 수 있어요. 브랜치 간 마이그레이션 충돌은 makemigrations --merge로 해결해요." },
    ],
    tables: [{
      title: "변경 유형별 위험도 (운영 중)",
      head: ["변경", "위험", "안전한 방법"],
      rows: [
        ["nullable 열 추가", "낮음", "그대로 적용"],
        ["NOT NULL 열 추가", "중간 (기존 행·잠금)", "nullable 추가 → 값 채우기 → 제약 추가"],
        ["열 이름 변경", "높음 (옛 코드 오류)", "새 열 추가 → 이중 쓰기 → 옛 열 삭제"],
        ["열 삭제", "높음", "코드에서 참조 먼저 제거 → 다음 배포에서 삭제"],
        ["큰 테이블 인덱스 추가", "중간 (쓰기 잠금)", "CREATE INDEX CONCURRENTLY"],
        ["열 타입 변경", "높음 (테이블 재작성)", "새 열로 복사 후 교체"],
      ],
    }],
    terms: [
      ["마이그레이션", "스키마 변경을 버전이 붙은 코드로 관리하는 것"],
      ["스키마 / 데이터 마이그레이션", "구조 변경 / 데이터 변환"],
      ["Expand-Contract", "확장 → 이전 → 축소 단계로 나눈 무중단 변경 패턴"],
      ["RunPython", "Django 마이그레이션 안에서 데이터 변환 코드를 실행하는 기능"],
      ["lock_timeout", "잠금을 기다리는 최대 시간 (긴 대기로 인한 장애 방지)"],
    ],
  },

  /* ---------- 4-2 DB 확장 ---------- */
  {
    id: "scaling-db", file: "ch4/02-scaling-db.html",
    title: "데이터베이스 확장 전략",
    summary: "쿼리 최적화 → 커넥션 풀 → 캐시 → 수직 확장 → 읽기 복제 → 파티셔닝 → 샤딩. 싼 것부터 차례로",
    analogy: {
      icon: "🍜", title: "줄 선 라멘집 키우기",
      text: [
        "손님이 늘면 처음부터 2호점을 내지 않아요. 먼저 <b>조리 동선을 개선</b>하고(쿼리 최적화), <b>미리 만들어 둘 수 있는 건 미리</b>(캐시), <b>더 큰 솥</b>을 사고(수직 확장), <b>포장 전용 창구</b>를 내요(읽기 복제).",
        "그래도 안 되면 그때 <b>지점을 나눠요</b>(샤딩). 지점이 생기면 관리가 훨씬 복잡해지니까요.",
      ],
    },
    scene: {
      nodes: [
        { id: "s1", kind: "box", label: "① 쿼리·인덱스 최적화", x: 30, y: 300, w: 200, h: 36, color: "green" },
        { id: "s2", kind: "box", label: "② 커넥션 풀", x: 110, y: 250, w: 170, h: 36, color: "green", hidden: true },
        { id: "s3", kind: "box", label: "③ 캐시 (Redis)", x: 190, y: 200, w: 170, h: 36, color: "blue", hidden: true },
        { id: "s4", kind: "box", label: "④ 수직 확장 (더 큰 서버)", x: 270, y: 150, w: 220, h: 36, color: "blue", hidden: true },
        { id: "s5", kind: "box", label: "⑤ 읽기 복제본", x: 360, y: 100, w: 180, h: 36, color: "orange", hidden: true },
        { id: "s6", kind: "box", label: "⑥ 파티셔닝 · 기능별 분리", x: 440, y: 50, w: 230, h: 36, color: "orange", hidden: true },
        { id: "s7", kind: "box", label: "⑦ 샤딩", x: 600, y: 4, w: 150, h: 36, color: "red", hidden: true },
        { id: "cx", kind: "box", label: "복잡도 ↑", x: 680, y: 300, w: 100, h: 34, color: "gray" },
      ],
      links: [],
    },
    steps: [
      { title: "① 먼저 쿼리부터", text: "DB가 느릴 때 대부분의 원인은 <b>나쁜 쿼리</b>예요. N+1, 인덱스 누락, 필요 없는 열 조회를 고치면(챕터 3) 서버를 늘리지 않고도 몇 배 빨라지는 경우가 많아요. 가장 싸고 효과가 커요.",
        do: [{ hl: "s1" }] },
      { title: "② 커넥션 풀", text: "DB 연결을 맺는 건 비싸고, DB가 받을 수 있는 연결 수에도 한도가 있어요. 앱 서버가 늘면 연결이 폭증하니 <b>PgBouncer·RDS Proxy</b> 같은 풀러로 연결을 재사용해요.",
        do: [{ show: "s2" }, { hl: "s2" }] },
      { title: "③④ 캐시와 수직 확장", text: "자주 읽고 잘 안 바뀌는 데이터는 <b>캐시</b>(챕터 8)로 DB 부하 자체를 줄여요. 그래도 부족하면 CPU·메모리가 큰 인스턴스로 <b>수직 확장</b>(scale up). 코드 변경이 없어 쉽지만 한계와 비용이 있어요.",
        do: [{ show: "s3 s4" }, { hl: "s3 s4" }] },
      { title: "⑤⑥ 읽기 복제와 파티셔닝", text: "읽기가 많으면 <b>읽기 복제본</b>을 두고 조회를 분산해요(4-3). 테이블이 너무 크면 날짜별 <b>파티셔닝</b>으로 나누고, 로그·분석처럼 성격이 다른 데이터는 <b>다른 DB로 분리</b>해요.",
        do: [{ show: "s5 s6" }, { hl: "s5 s6" }] },
      { title: "⑦ 샤딩은 마지막에", text: "<b>쓰기</b>까지 한 서버로 감당이 안 될 때 데이터를 여러 DB로 나누는 <b>샤딩</b>(4-4)을 해요. 강력하지만 JOIN·트랜잭션·운영이 크게 복잡해져서 정말 필요할 때만 해요.",
        do: [{ show: "s7" }, { hl: "s7 cx" }] },
    ],
    explain: [
      "<b>데이터베이스 확장(Scaling Databases)</b>은 데이터 양·요청 수 증가에 대응하는 방법이에요. <b>수직 확장</b>(scale up: 더 큰 서버, 단순하지만 한계·비용·단일 장애점)과 <b>수평 확장</b>(scale out: 서버를 여러 대로, 복제·샤딩, 확장성 높지만 복잡)으로 나뉘어요.",
      "단계별 전략: ① <b>측정</b>: 느린 쿼리 로그, pg_stat_statements, APM(4-7) ② <b>쿼리·인덱스·스키마 최적화</b> ③ <b>커넥션 풀링</b>(PgBouncer, RDS Proxy, Django CONN_MAX_AGE) ④ <b>캐시</b>(결과 캐시, 계산된 집계) ⑤ <b>수직 확장</b> ⑥ <b>읽기 복제본</b>(읽기 분산) ⑦ <b>파티셔닝</b>(한 DB 안에서 테이블을 범위·리스트·해시로 분할) ⑧ <b>기능별 분리</b>(서비스·도메인별 DB) ⑨ <b>샤딩</b>(여러 DB로 수평 분할) 또는 <b>분산 SQL</b>(Aurora, CockroachDB, Spanner, TiDB).",
      "핵심 원칙: '측정 없이 확장하지 않는다'. 대부분의 서비스는 잘 튜닝된 PostgreSQL 한 대 + 읽기 복제 + 캐시로 상당히 큰 규모까지 버틸 수 있어요. 비동기 작업(큐)으로 쓰기 피크를 평탄화하는 것도 효과적이에요(챕터 11·13).",
    ],
    points: [
      "<b>측정 → 쿼리 최적화</b>가 가장 싸고 효과적",
      "<b>커넥션 풀</b>로 연결 폭증 방지",
      "<b>캐시 → 수직 확장 → 읽기 복제 → 파티셔닝 → 샤딩</b> 순으로",
      "수직 = 단순·한계 / 수평 = 확장성·복잡",
    ],
    practice: [
      { tag: "Django", text: "CONN_MAX_AGE=60(또는 CONN_HEALTH_CHECKS=True와 함께)로 요청마다 DB 연결을 새로 맺지 않게 하세요. ECS 태스크·Gunicorn 워커가 많아지면 연결 수 = 태스크 × 워커 수가 되니 RDS max_connections를 넘기 전에 RDS Proxy·PgBouncer를 검토해요." },
      { tag: "AWS", text: "RDS의 인스턴스 클래스 변경(수직 확장)은 몇 분의 재시작이 필요하고, Multi-AZ면 장애 조치로 다운타임을 줄일 수 있어요. 읽기 확장은 Read Replica, 쓰기까지 확장성이 필요하면 Aurora를 검토해요." },
    ],
    tables: [{
      title: "수직 확장 vs 수평 확장",
      head: ["", "수직 확장 (Scale Up)", "수평 확장 (Scale Out)"],
      rows: [
        ["방법", "더 큰 서버로 교체", "서버를 여러 대로 (복제·샤딩)"],
        ["코드 변경", "거의 없음", "읽기/쓰기 분리, 샤드 키 등 필요"],
        ["한계", "하드웨어 최대치", "이론상 크게 확장"],
        ["장애", "단일 장애점", "일부 장애에 견딤"],
        ["복잡도", "낮음", "높음"],
      ],
    }],
    terms: [
      ["수직 확장 (Scale Up)", "서버 한 대의 성능을 높이는 것"],
      ["수평 확장 (Scale Out)", "서버 수를 늘려 부하를 나누는 것"],
      ["커넥션 풀", "DB 연결을 미리 만들어 재사용하는 것"],
      ["파티셔닝", "한 DB 안에서 큰 테이블을 여러 조각으로 나누는 것"],
      ["분산 SQL", "SQL과 트랜잭션을 유지하며 여러 노드로 확장하는 DB"],
    ],
  },

  /* ---------- 4-3 복제 ---------- */
  {
    id: "replication", file: "ch4/03-replication.html",
    title: "데이터 복제 (Replication)",
    summary: "같은 데이터를 여러 서버에 복사한다. 읽기를 나누고, 장애 시 넘겨받는다. 대신 '복제 지연'을 이해해야 한다",
    analogy: {
      icon: "📰", title: "본사 공지와 지점 게시판",
      text: [
        "공지는 <b>본사(프라이머리)</b>에서만 써요. 지점 게시판(복제본)은 본사 공지를 <b>복사해 붙여요</b>. 손님은 가까운 지점 게시판을 읽으면 되니 본사가 덜 붐벼요.",
        "하지만 복사에는 시간이 걸려서, 방금 바뀐 공지가 지점엔 <b>아직 안 붙어 있을 수</b> 있어요(복제 지연).",
      ],
    },
    scene: {
      nodes: [
        { id: "app", icon: "🐍", label: "앱", x: 90, y: 175, size: 54 },
        { id: "p", icon: "🗄️", label: "Primary (쓰기)", x: 380, y: 80, size: 56 },
        { id: "r1", icon: "🗄️", label: "Replica 1 (읽기)", x: 640, y: 80, size: 46 },
        { id: "r2", icon: "🗄️", label: "Replica 2 (읽기)", x: 640, y: 270, size: 46 },
        { id: "sb", icon: "🗄️", label: "Standby (다른 AZ)", x: 380, y: 285, size: 46, hidden: true },
      ],
      links: [
        { id: "w", from: "app", to: "p" }, { id: "rd1", from: "app", to: "r1", dashed: true }, { id: "rd2", from: "app", to: "r2", dashed: true },
        { id: "x1", from: "p", to: "r1", color: "purple", label: "비동기 복제" }, { id: "x2", from: "p", to: "r2", color: "purple" },
        { id: "x3", from: "p", to: "sb", color: "green", label: "동기 복제", hidden: true },
      ],
    },
    steps: [
      { title: "쓰기는 프라이머리로", text: "INSERT·UPDATE·DELETE는 <b>프라이머리 한 곳</b>에서만 해요. 프라이머리는 변경 내용을 로그(PostgreSQL WAL, MySQL binlog)로 남겨요.",
        do: [{ move: { path: "app p", label: "INSERT order", color: "blue" } }] },
      { title: "로그를 복제본으로", text: "복제본은 프라이머리의 변경 로그를 받아 <b>같은 순서로 재실행</b>해 똑같은 데이터를 유지해요.",
        do: [{ move: [{ path: "p r1", label: "WAL", color: "purple" }, { path: "p r2", label: "WAL", color: "purple" }] }] },
      { title: "읽기를 나눈다", text: "목록·검색·리포트 같은 <b>읽기 요청을 복제본으로</b> 보내 프라이머리 부하를 줄여요. 대부분의 웹 서비스는 읽기가 쓰기보다 훨씬 많아서 효과가 커요.",
        do: [{ move: [{ path: "app r1", label: "SELECT", color: "green" }, { path: "app r2", label: "SELECT", color: "green", delay: 300 }] }] },
      { title: "복제 지연 (Replication Lag)", text: "비동기 복제는 보통 수 ms~수 초 늦어요. 주문 직후 '내 주문 목록'을 복제본에서 읽으면 <b>방금 주문이 안 보일 수</b> 있어요. 그래서 <b>방금 쓴 사용자의 읽기는 프라이머리</b>로 보내는 규칙(read-your-writes)이 필요해요.",
        do: [{ move: [{ path: "app p", label: "주문 생성", color: "blue" }, { path: "app r1", label: "목록 조회 → 없음?", color: "red", delay: 700 }] }, { note: { id: "n1", x: 420, y: 215, text: "복제 지연: 방금 쓴 데이터가 아직 없음", color: "red" } }] },
      { title: "고가용성: 동기 대기 서버", text: "다른 AZ에 <b>동기 복제</b>되는 대기 서버를 두면, 프라이머리가 죽었을 때 데이터 손실 없이 <b>자동 승격(페일오버)</b>돼요(RDS Multi-AZ). 대신 쓰기마다 대기 서버의 확인을 기다려 조금 느려져요.",
        do: [{ clearNotes: true }, { show: "sb x3" }, { hl: "sb" }] },
    ],
    explain: [
      "<b>데이터 복제(Data Replication)</b>는 같은 데이터를 여러 노드에 유지하는 것이에요. 목적: ① <b>읽기 확장</b> ② <b>고가용성</b>(장애 조치) ③ <b>지리적 분산</b>(사용자 가까운 리전) ④ 백업·분석 부하 분리. 구조: <b>Primary-Replica</b>(단일 리더, 가장 흔함), <b>Multi-Primary</b>(여러 곳에서 쓰기, 충돌 해결 필요), <b>Leaderless</b>(Cassandra·DynamoDB 계열, 쿼럼 읽기/쓰기, 챕터 5).",
      "<b>동기 vs 비동기</b>: 동기 복제는 복제본이 받았다고 확인한 뒤 커밋을 완료해 데이터 손실이 없지만 지연이 늘어요. 비동기 복제는 빠르지만 프라이머리 장애 시 아직 전달 안 된 최근 쓰기가 사라질 수 있어요. 실무에서는 '같은 리전 대기 서버는 동기(또는 반동기), 읽기 복제본은 비동기'가 흔해요.",
      "앱 쪽 고려 사항: ① 읽기/쓰기 라우팅(Django DB 라우터, 프록시) ② <b>복제 지연</b> 대응(방금 쓴 사용자는 프라이머리에서 읽기, 일정 시간 고정) ③ 페일오버 시 접속 주소(엔드포인트 DNS)가 바뀌므로 DNS TTL·재연결 처리 ④ 복제본에서는 쓰기 불가. 복제는 <b>백업이 아니에요</b>: 실수로 DELETE하면 복제본에도 그대로 복제돼요(4-6).",
    ],
    points: [
      "<b>쓰기는 프라이머리</b>, 변경 로그(WAL)로 <b>복제본</b>에 전달",
      "읽기 분산 + <b>고가용성(자동 페일오버)</b>",
      "비동기 복제 = <b>복제 지연</b> → 방금 쓴 건 프라이머리에서 읽기",
      "동기 = 손실 없음·느림 / 비동기 = 빠름·손실 가능",
      "복제는 <b>백업이 아니다</b>",
    ],
    practice: [
      { tag: "Django", text: "settings.DATABASES에 'default'(프라이머리)와 'replica'를 두고 DATABASE_ROUTERS로 db_for_read는 replica, db_for_write는 default를 반환하게 하면 돼요. 주문 직후 화면처럼 일관성이 중요한 곳은 Order.objects.using('default')로 명시하세요." },
      { tag: "AWS", text: "RDS Multi-AZ(동기 대기, 읽기 불가)와 Read Replica(비동기, 읽기 가능)는 목적이 달라요. Aurora는 Reader 엔드포인트 하나로 여러 복제본에 읽기를 자동 분산해요. CloudWatch의 ReplicaLag 지표를 모니터링하세요." },
    ],
    tables: [{
      title: "동기 vs 비동기 복제",
      head: ["", "동기 복제", "비동기 복제"],
      rows: [
        ["커밋 완료 시점", "복제본 확인 후", "프라이머리 기록 즉시"],
        ["쓰기 지연", "늘어남", "거의 없음"],
        ["프라이머리 장애 시 손실", "없음", "최근 쓰기 일부 손실 가능"],
        ["주 용도", "고가용성 대기 서버", "읽기 복제본, 원격 리전"],
        ["예", "RDS Multi-AZ", "RDS Read Replica"],
      ],
    }],
    terms: [
      ["Primary / Replica", "쓰기를 받는 주 서버 / 복사본 서버"],
      ["복제 지연", "프라이머리 변경이 복제본에 반영되기까지의 시간 차"],
      ["페일오버", "장애 시 대기 서버가 주 서버 역할을 넘겨받는 것"],
      ["read-your-writes", "자기가 쓴 데이터는 바로 읽을 수 있게 보장하는 일관성"],
      ["WAL / binlog", "PostgreSQL / MySQL의 변경 로그"],
    ],
  },

  /* ---------- 4-4 샤딩 ---------- */
  {
    id: "sharding", file: "ch4/04-sharding.html",
    title: "샤딩 전략",
    summary: "데이터를 키 기준으로 여러 DB에 나눠 담아 쓰기까지 확장한다. 어떤 키로, 어떻게 나누느냐가 전부",
    analogy: {
      icon: "📮", title: "우편물 분류 창구",
      text: [
        "우체국이 너무 붐벼서 창구를 나눴어요. <b>'ㄱ~ㅁ 성씨는 1번, ㅂ~ㅅ은 2번…'</b>(범위), 또는 <b>'생일 끝자리로'</b>(해시), 또는 <b>'지역별로'</b>(디렉터리).",
        "어떤 기준이냐에 따라 한 창구에만 줄이 몰리기도 하고(핫스팟), 두 창구에 걸친 업무는 처리하기 어려워져요(크로스 샤드).",
      ],
    },
    scene: {
      nodes: [
        { id: "app", icon: "🐍", label: "앱 / 라우터", x: 90, y: 175, size: 54 },
        { id: "rt", kind: "box", label: "샤드 키: tenant_id", x: 20, y: 40, w: 170, h: 36, color: "purple" },
        { id: "d1", icon: "🗄️", label: "Shard 1", x: 600, y: 50, size: 46, sub: "tenant 1~1000" },
        { id: "d2", icon: "🗄️", label: "Shard 2", x: 600, y: 175, size: 46, sub: "tenant 1001~2000" },
        { id: "d3", icon: "🗄️", label: "Shard 3", x: 600, y: 300, size: 46, sub: "tenant 2001~3000" },
      ],
      links: [{ from: "app", to: "d1" }, { from: "app", to: "d2" }, { from: "app", to: "d3" }],
    },
    steps: [
      { title: "샤드 키로 위치를 정한다", text: "모든 데이터를 <b>샤드 키</b>(예: tenant_id, user_id) 기준으로 나눠요. 앱이나 라우터가 키를 보고 <b>어느 DB로 갈지</b> 계산해요. 각 샤드는 데이터 일부만 가져서 쓰기도 분산돼요.",
        do: [{ hl: "rt" }, { move: { path: "app d2", label: "tenant 1534", color: "purple" } }] },
      { title: "범위 샤딩", text: "키의 <b>범위</b>로 나눠요(1~1000은 샤드 1). 범위 조회가 쉽지만, 신규 사용자가 몰리는 마지막 샤드에만 쓰기가 집중되는 <b>핫스팟</b>이 생기기 쉬워요.",
        do: [{ move: [{ path: "app d3", label: "신규", color: "red" }, { path: "app d3", label: "신규", color: "red", delay: 300 }, { path: "app d3", label: "신규", color: "red", delay: 600 }] }, { note: { id: "n1", x: 360, y: 300, text: "핫스팟: 마지막 샤드에 몰림", color: "red" } }] },
      { title: "해시 샤딩", text: "<b>hash(키) % 샤드 수</b>로 나눠 고르게 분산해요. 대신 범위 조회는 모든 샤드를 봐야 하고, 샤드 수를 바꾸면 대부분의 데이터가 이동해요. <b>일관된 해싱</b>으로 이동량을 줄여요.",
        do: [{ clearNotes: true }, { sub: { d1: "hash % 3 = 0", d2: "hash % 3 = 1", d3: "hash % 3 = 2" } },
          { move: [{ path: "app d1", label: "A", color: "green" }, { path: "app d2", label: "B", color: "green", delay: 200 }, { path: "app d3", label: "C", color: "green", delay: 400 }] }] },
      { title: "디렉터리 샤딩", text: "'어느 키가 어느 샤드에 있는지' <b>조회 테이블</b>을 따로 둬요. 큰 고객만 전용 샤드로 옮기는 식으로 유연하지만, 조회 테이블이 병목·단일 장애점이 되지 않게 해야 해요.",
        do: [{ text: { rt: "디렉터리: tenant → shard" } }, { hl: "rt" }] },
      { title: "샤딩의 대가", text: "<b>샤드를 넘는 JOIN·트랜잭션</b>이 어려워지고, 전역 유니크 ID·리샤딩·백업·스키마 변경이 모두 N배로 복잡해져요. 그래서 <b>같이 조회되는 데이터가 같은 샤드에 모이도록</b> 키를 고르는 게 핵심이에요(SaaS면 tenant_id).",
        do: [{ note: { id: "n2", x: 360, y: 300, text: "함께 조회되는 데이터 = 같은 샤드", color: "purple" } }] },
    ],
    explain: [
      "<b>샤딩(Sharding)</b>은 하나의 논리적 데이터셋을 여러 DB 인스턴스에 <b>수평 분할</b>하는 거예요(각 샤드는 같은 스키마, 다른 행). 읽기뿐 아니라 <b>쓰기·저장 용량</b>까지 확장할 수 있어요. 파티셔닝이 '한 DB 안'의 분할이라면, 샤딩은 '여러 DB'로의 분할이에요.",
      "<b>샤딩 전략(Sharding strategies)</b>: ① <b>범위(Range)</b>: 키 범위별, 범위 조회 유리, 핫스팟 위험 ② <b>해시(Hash)</b>: 균등 분산, 범위 조회 불리, 일관된 해싱으로 리샤딩 비용 감소 ③ <b>디렉터리(Lookup)</b>: 매핑 테이블, 유연, 조회 테이블 관리 필요 ④ <b>지리(Geo)</b>: 지역별, 데이터 주권·지연 감소 ⑤ <b>테넌트별</b>: SaaS에서 고객사 단위(큰 고객은 전용 샤드).",
      "샤드 키 선택 기준: 카디널리티가 높고(값 종류가 많고), 접근이 고르게 분산되며, <b>대부분의 쿼리에 포함</b>되는 키. 함께 쓰이는 데이터를 같은 샤드에 모으면 크로스 샤드 작업을 피할 수 있어요. 직접 구현 대신 <b>Citus</b>(PostgreSQL 확장), <b>Vitess</b>(MySQL), MongoDB·Cassandra의 내장 샤딩, <b>분산 SQL</b>(CockroachDB, Spanner, TiDB, Aurora Limitless) 같은 솔루션을 먼저 검토하는 게 일반적이에요.",
    ],
    points: [
      "샤딩 = <b>여러 DB로 수평 분할</b>, 쓰기까지 확장",
      "<b>범위</b>(핫스팟 주의) · <b>해시</b>(균등, 범위 조회 불리) · <b>디렉터리</b>(유연)",
      "샤드 키 = <b>쿼리에 늘 포함 + 고르게 분산</b> (SaaS는 tenant_id)",
      "대가: <b>크로스 샤드 JOIN·트랜잭션</b>, 리샤딩, 운영 복잡도",
    ],
    practice: [
      { tag: "SaaS 설계", text: "멀티 테넌트 SaaS라면 처음부터 모든 테이블에 tenant_id를 두고 모든 쿼리를 tenant_id로 필터하세요(django-tenants나 매니저 커스터마이즈). 샤딩을 안 하더라도 보안(데이터 격리)에 좋고, 나중에 Citus 등으로 테넌트 샤딩할 때 그대로 샤드 키가 돼요." },
      { tag: "ID", text: "여러 샤드에서 유일해야 하는 ID는 DB 자동 증가 대신 UUID(v7은 시간순 정렬 가능)나 Snowflake 방식 ID를 써요. Django는 UUIDField(default=uuid.uuid4) 또는 uuid7 라이브러리를 써요." },
    ],
    tables: [{
      title: "샤딩 전략 비교",
      head: ["전략", "분배 방식", "장점", "단점"],
      rows: [
        ["범위", "키 범위별", "범위 조회 쉬움, 단순", "핫스팟, 불균형"],
        ["해시", "hash(키) % N", "균등 분산", "범위 조회 어려움, 리샤딩 비용"],
        ["일관된 해싱", "해시 링", "노드 추가 시 이동 최소", "구현 복잡"],
        ["디렉터리", "매핑 테이블 조회", "유연한 재배치", "조회 테이블 병목·관리"],
        ["지리 / 테넌트", "지역·고객 단위", "지연·규제·격리에 유리", "규모 차이로 불균형"],
      ],
    }],
    terms: [
      ["샤드", "분할된 데이터 조각을 가진 DB 하나"],
      ["샤드 키", "데이터를 어느 샤드에 둘지 정하는 기준 열"],
      ["핫스팟", "특정 샤드에 부하가 몰리는 현상"],
      ["일관된 해싱", "노드가 바뀌어도 이동할 데이터를 최소화하는 해시 방식"],
      ["리샤딩", "샤드 수·경계를 바꿔 데이터를 재배치하는 작업"],
    ],
  },

  /* ---------- 4-5 CAP ---------- */
  {
    id: "cap", file: "ch4/05-cap.html",
    title: "CAP 정리",
    summary: "네트워크가 끊겼을 때(P), 최신 데이터를 보장할지(C) 응답을 계속할지(A) 둘 중 하나를 골라야 한다",
    analogy: {
      icon: "📞", title: "전화가 끊긴 두 지점의 예약 창구",
      text: [
        "서울·부산 두 지점이 같은 콘서트 좌석을 팔아요. 두 지점 사이 <b>전화가 끊겼어요(분할)</b>. 이때 선택지는 둘이에요.",
        "<b>판매를 멈춘다</b>(일관성: 중복 판매 없음, 대신 손님은 못 삼) 또는 <b>각자 계속 판다</b>(가용성: 손님은 살 수 있지만 같은 좌석이 두 번 팔릴 수 있음).",
      ],
    },
    scene: {
      nodes: [
        { id: "n1", icon: "🗄️", label: "노드 A (서울)", x: 200, y: 120, size: 54, sub: "좌석 A1: 남음" },
        { id: "n2", icon: "🗄️", label: "노드 B (부산)", x: 600, y: 120, size: 54, sub: "좌석 A1: 남음" },
        { id: "u1", icon: "🙂", label: "손님 1", x: 120, y: 290, size: 42 },
        { id: "u2", icon: "🙂", label: "손님 2", x: 680, y: 290, size: 42 },
        { id: "cut", kind: "box", label: "✂ 네트워크 분할 (P)", x: 320, y: 40, w: 160, h: 34, color: "red", hidden: true },
      ],
      links: [{ id: "sync", from: "n1", to: "n2", color: "purple", label: "복제" }, { from: "u1", to: "n1", dashed: true }, { from: "u2", to: "n2", dashed: true }],
    },
    steps: [
      { title: "평소: 복제로 같은 상태", text: "분산 DB의 두 노드는 복제로 같은 데이터를 유지해요. 네트워크가 멀쩡할 때는 <b>일관성(C)과 가용성(A)을 둘 다</b> 누릴 수 있어요.",
        do: [{ move: { path: "n1 n2", label: "동기화", color: "purple" } }] },
      { title: "네트워크 분할 발생", text: "두 노드 사이 연결이 끊겼어요. 분산 시스템에서 <b>분할(P)은 피할 수 없는 현실</b>이라, 실제 선택은 '분할이 났을 때 C와 A 중 무엇을 지킬까'예요.",
        do: [{ hide: "sync" }, { show: "cut" }, { hl: "cut" }] },
      { title: "CP 선택: 일관성 우선", text: "상대 노드와 확인할 수 없으니 <b>요청을 거절하거나 대기</b>해요. 틀린 데이터를 주지 않지만 사용자는 오류를 봐요. 은행 잔고·재고·좌석 같은 데이터에 맞아요.",
        do: [{ move: { path: "u1 n1", label: "A1 예약", color: "blue" } }, { move: { path: "n1 u1", label: "❌ 잠시 후 다시", color: "orange", delay: 1000 } }] },
      { title: "AP 선택: 가용성 우선", text: "각 노드가 <b>그냥 응답</b>해요. 둘 다 A1을 팔아 버릴 수 있어요(충돌). 분할이 풀린 뒤 합치면서 충돌을 해결해야 해요(<b>최종 일관성</b>). 좋아요 수·피드·장바구니에 맞아요.",
        do: [{ sub: { n1: "A1: 손님1", n2: "A1: 손님2 ⚠️" } }, { move: [{ path: "u1 n1", label: "예약 OK", color: "green" }, { path: "u2 n2", label: "예약 OK", color: "green" }] }] },
      { title: "현실: PACELC", text: "분할이 없을 때도 <b>지연(L) vs 일관성(C)</b>의 선택이 있어요. 동기 복제(일관성)는 느리고, 비동기(빠름)는 잠깐 옛 값을 보여 줘요. 많은 DB는 요청별로 일관성 수준을 고르게 해 줘요.",
        do: [{ note: { id: "n3", x: 400, y: 200, text: "분할 시 C vs A, 평소엔 L vs C", color: "purple" } }] },
    ],
    explain: [
      "<b>CAP 정리(CAP Theorem)</b>: 분산 데이터 시스템은 <b>Consistency</b>(모든 노드가 같은 최신 데이터를 보여 줌, 선형화 가능성), <b>Availability</b>(장애가 없는 모든 노드가 항상 응답), <b>Partition tolerance</b>(노드 간 통신이 끊겨도 동작) 세 가지를 동시에 완벽히 만족할 수 없다는 정리예요(Eric Brewer). 네트워크 분할은 피할 수 없으므로, 실질적인 선택은 <b>분할 시 CP냐 AP냐</b>예요.",
      "<b>CP 시스템</b>: 분할 시 일부 요청을 거부해 일관성 유지(예: 단일 리더 RDB 클러스터, etcd, ZooKeeper, HBase, MongoDB 기본 설정). <b>AP 시스템</b>: 분할 시에도 응답하고 나중에 수렴(예: Cassandra, DynamoDB의 기본 최종 일관성 읽기, CouchDB, DNS). 단일 서버 RDB는 분산이 아니라서 CAP의 대상이 아니에요.",
      "보완 개념: <b>PACELC</b>(분할 P 시엔 A vs C, 그 외 E 엔 L(지연) vs C), <b>최종 일관성</b>(시간이 지나면 모든 노드가 같아짐), <b>튜너블 일관성</b>(Cassandra의 QUORUM, DynamoDB의 강한 일관성 읽기 옵션). 실무 판단은 '이 데이터가 잠깐 틀려도 되는가?'예요. 돈·재고는 CP, 카운터·피드·추천은 AP가 일반적이에요.",
    ],
    points: [
      "C(일관성) · A(가용성) · P(분할 내성) 중 <b>동시에 셋 다는 불가</b>",
      "분할은 피할 수 없다 → <b>분할 시 CP냐 AP냐</b>",
      "<b>CP</b> = 거절해서라도 정확 (돈·재고) / <b>AP</b> = 응답 우선, 최종 일관성 (피드·카운터)",
      "평소엔 <b>지연 vs 일관성</b> (PACELC)",
    ],
    practice: [
      { tag: "설계", text: "기능마다 '잠깐 틀려도 되는가?'를 표로 정리해 보세요. 잔고·재고·결제 = 강한 일관성(RDB 트랜잭션), 조회수·좋아요·알림 배지 = 최종 일관성(Redis 카운터 후 배치 반영) 식으로 저장소와 처리 방식을 고를 수 있어요." },
      { tag: "AWS", text: "DynamoDB의 GetItem은 기본이 최종 일관성 읽기이고 ConsistentRead=True로 강한 일관성 읽기를 고를 수 있어요(비용 2배). 글로벌 테이블(여러 리전)은 리전 간 최종 일관성이에요." },
    ],
    tables: [{
      title: "CP vs AP",
      head: ["", "CP", "AP"],
      rows: [
        ["분할 시 동작", "일부 요청 거부·대기", "모든 노드가 응답"],
        ["데이터", "항상 최신 (틀린 값 없음)", "잠깐 옛 값·충돌 가능 → 나중에 수렴"],
        ["예", "etcd, ZooKeeper, 단일 리더 RDB 클러스터", "Cassandra, DynamoDB(기본 읽기), CouchDB"],
        ["적합", "잔고, 재고, 좌석, 분산 락", "피드, 카운터, 장바구니, 세션"],
      ],
    }],
    terms: [
      ["CAP 정리", "분산 시스템에서 C·A·P를 동시에 모두 만족할 수 없다는 정리"],
      ["네트워크 분할", "노드 사이 통신이 끊겨 그룹이 나뉜 상태"],
      ["최종 일관성", "시간이 지나면 모든 복제본이 같은 값으로 수렴하는 성질"],
      ["PACELC", "분할 시 A vs C, 평소엔 지연 vs C를 고려하는 확장 모델"],
      ["쿼럼", "과반 노드의 응답으로 읽기·쓰기를 확정하는 방식"],
    ],
  },

  /* ---------- 4-6 장애 유형 ---------- */
  {
    id: "failure-modes", file: "ch4/06-failure-modes.html",
    title: "데이터베이스 장애 유형과 대비",
    summary: "디스크 고장, 실수로 지운 데이터, 꽉 찬 디스크, 데드락, 복제 지연, 리전 장애. 장애별로 다른 대비책",
    analogy: {
      icon: "🧯", title: "가게의 사고 대비",
      text: [
        "화재엔 소화기와 보험, 도둑엔 CCTV와 금고, 정전엔 비상 발전기처럼 <b>사고마다 대비책이 달라요</b>.",
        "특히 '직원이 실수로 장부를 버린 경우'는 복사본(복제)이 있어도 소용없어요. 복사본도 같이 버려지니까요. 그래서 <b>날짜별 사본(백업)</b>이 따로 필요해요.",
      ],
    },
    scene: {
      nodes: [
        { id: "p", icon: "🗄️", label: "Primary", x: 220, y: 150, size: 56 },
        { id: "sb", icon: "🗄️", label: "Standby (다른 AZ)", x: 520, y: 150, size: 50 },
        { id: "bk", icon: "💾", label: "백업 + PITR 로그 (S3)", x: 220, y: 300, size: 46 },
        { id: "rg", icon: "🌏", label: "다른 리전 사본", x: 700, y: 300, size: 44 },
        { id: "f1", kind: "box", label: "① 하드웨어·AZ 장애", x: 20, y: 20, w: 190, h: 34, color: "red", hidden: true },
        { id: "f2", kind: "box", label: "② 실수로 DELETE · 잘못된 배포", x: 230, y: 20, w: 270, h: 34, color: "red", hidden: true },
        { id: "f3", kind: "box", label: "③ 디스크 가득 · 연결 고갈 · 데드락", x: 520, y: 20, w: 270, h: 34, color: "orange", hidden: true },
      ],
      links: [{ from: "p", to: "sb", color: "green" }, { from: "p", to: "bk", dashed: true }, { from: "bk", to: "rg", dashed: true }],
    },
    steps: [
      { title: "① 하드웨어·AZ 장애 → 페일오버", text: "디스크·서버·데이터센터(AZ)가 고장 나면 <b>다른 AZ의 대기 서버로 자동 페일오버</b>해요. 보통 1~2분 안에 복구되고, 앱은 같은 접속 주소로 재연결해요.",
        do: [{ show: "f1" }, { color: { p: "red" } }, { move: { path: "p sb", label: "승격!", color: "green" } }] },
      { title: "② 사람의 실수 → 백업", text: "WHERE 없는 DELETE, 잘못된 마이그레이션은 <b>대기 서버에도 즉시 복제</b>돼요. 이때 필요한 건 <b>백업</b>, 특히 '어제 14:03:00 시점'으로 되돌리는 <b>PITR</b>(특정 시점 복구)이에요.",
        do: [{ show: "f2" }, { move: { path: "bk p", label: "14:03 시점으로 복구", color: "blue" } }] },
      { title: "③ 자원 고갈 → 모니터링", text: "<b>디스크 가득 참</b>(쓰기 중단), <b>연결 수 초과</b>, <b>데드락</b>, 장시간 쿼리·잠금, <b>복제 지연</b> 폭증은 고장이 아니라 '서서히 다가오는' 장애예요. 임계값 알림으로 미리 막아요.",
        do: [{ show: "f3" }, { note: { id: "n1", x: 520, y: 240, text: "디스크 80% · 연결 수 · 복제 지연 알림", color: "orange" } }] },
      { title: "④ 리전 장애 → 원격 사본", text: "리전 전체 장애·랜섬웨어 같은 큰 재해에 대비해 <b>다른 리전·다른 계정</b>에 백업 사본을 둬요. 복구 목표(RTO·RPO)에 따라 비용이 크게 달라져요.",
        do: [{ clearNotes: true }, { move: { path: "bk rg", label: "교차 리전 복사", color: "purple" } }] },
      { title: "백업은 복원해 봐야 백업", text: "백업이 있어도 <b>복원 절차를 실제로 해 보지 않으면</b> 장애 당일 실패해요. 정기적으로 복원 리허설을 하고 걸린 시간을 기록해요.",
        do: [{ note: { id: "n2", x: 520, y: 240, text: "정기 복원 리허설 = 진짜 백업", color: "green" } }] },
    ],
    explain: [
      "<b>장애 유형(Failure Modes)</b>: ① <b>하드웨어·인프라</b>(디스크·서버·AZ·리전) ② <b>소프트웨어 버그</b>(DB 엔진, 드라이버) ③ <b>사람의 실수</b>(잘못된 DELETE·UPDATE, 잘못된 마이그레이션, 테이블 삭제) ④ <b>데이터 손상</b>(디스크 오류, 불완전한 쓰기) ⑤ <b>성능 저하</b>(느린 쿼리, 잠금 경합, 부풀어 오른 테이블) ⑥ <b>자원 고갈</b>(디스크, 연결 수, 메모리, 트랜잭션 ID wraparound) ⑦ <b>분산 시스템 문제</b>(복제 지연, 스플릿 브레인, 페일오버 중 쓰기 손실) ⑧ <b>보안 사고</b>(유출, 랜섬웨어).",
      "대비책 매핑: 하드웨어·AZ → <b>복제 + 자동 페일오버</b>(Multi-AZ) / 사람의 실수·손상 → <b>백업 + PITR</b>(WAL 아카이브), 삭제 보호, 운영 DB 직접 쓰기 권한 최소화 / 자원 고갈 → <b>모니터링·알림</b>, 자동 스토리지 확장, 커넥션 풀 / 리전·랜섬웨어 → <b>교차 리전·교차 계정 백업</b>, 변경 불가(immutable) 백업.",
      "목표 정의: <b>RPO</b>(Recovery Point Objective, 얼마나 최근 데이터까지 살릴지: 예 5분) · <b>RTO</b>(Recovery Time Objective, 얼마나 빨리 복구할지: 예 1시간). RPO·RTO가 짧을수록 비용이 커지니 데이터 중요도별로 정해요. 그리고 <b>런북</b>(장애별 대응 절차)을 문서화하고 리허설해요.",
    ],
    points: [
      "하드웨어·AZ → <b>복제 + 자동 페일오버</b>",
      "사람의 실수 → <b>백업 + PITR</b> (복제는 실수도 복제한다)",
      "자원 고갈 → <b>모니터링·알림</b> (디스크·연결·복제 지연)",
      "목표는 <b>RPO(얼마나 최근까지)</b>·<b>RTO(얼마나 빨리)</b>",
      "<b>복원 리허설</b>을 해 봐야 진짜 백업",
    ],
    practice: [
      { tag: "AWS", text: "RDS 자동 백업 보존 기간(최대 35일)을 켜면 그 기간 안의 아무 시점으로 PITR이 가능해요(새 인스턴스로 복원). 삭제 보호(DeletionProtection)와 AWS Backup의 교차 리전·교차 계정 복사, Vault Lock(변경 불가)을 함께 설정하세요." },
      { tag: "Django", text: "운영 DB에서 수동 데이터 수정이 필요하면 python manage.py shell에서 바로 하지 말고, 먼저 SELECT로 대상 건수를 확인한 뒤 transaction.atomic() 안에서 실행하고 건수가 다르면 롤백하는 습관을 들이세요. 가능하면 데이터 마이그레이션이나 관리 명령으로 리뷰를 거쳐요." },
    ],
    tables: [{
      title: "장애 유형별 대비",
      head: ["장애", "예", "대비책"],
      rows: [
        ["하드웨어·AZ", "디스크·서버·데이터센터 고장", "Multi-AZ 동기 복제, 자동 페일오버"],
        ["사람의 실수", "WHERE 없는 DELETE, 잘못된 마이그레이션", "백업 + PITR, 권한 최소화, 리뷰"],
        ["자원 고갈", "디스크 가득, 연결 수 초과", "알림, 스토리지 자동 확장, 커넥션 풀"],
        ["성능 저하", "긴 잠금, 데드락, 느린 쿼리", "statement/lock timeout, 성능 분석"],
        ["분산 문제", "복제 지연, 스플릿 브레인", "지연 모니터링, 쿼럼·펜싱"],
        ["재해·보안", "리전 장애, 랜섬웨어", "교차 리전·계정 백업, 변경 불가 백업"],
      ],
    }],
    terms: [
      ["PITR", "Point-In-Time Recovery. 특정 시각 상태로 복구"],
      ["RPO", "복구 시 허용하는 데이터 손실 시간"],
      ["RTO", "복구까지 허용하는 시간"],
      ["런북", "장애 대응 절차를 정리한 문서"],
      ["Multi-AZ", "다른 가용 영역에 대기 서버를 두는 고가용성 구성"],
    ],
  },

  /* ---------- 4-7 성능 분석 ---------- */
  {
    id: "profiling", file: "ch4/07-profiling.html",
    title: "성능 분석 (프로파일링)",
    summary: "'느린 것 같다'를 숫자로 바꾼다. 어디서 시간이 쓰이는지 측정하고, 가장 큰 것부터 고친다",
    analogy: {
      icon: "🧾", title: "가계부 쓰기",
      text: [
        "\"돈이 부족한 것 같아\"라는 느낌으로는 절약할 수 없어요. <b>가계부</b>를 써 보면 커피값보다 <b>매달 나가는 구독료</b>가 훨씬 크다는 걸 알게 돼요.",
        "성능도 같아요. 측정해 보면 예상과 다른 곳(쿼리 하나, 외부 API 하나)이 시간 대부분을 쓰고 있어요.",
      ],
    },
    scene: {
      nodes: [
        { id: "req", kind: "box", label: "GET /api/orders  총 1,200ms", x: 30, y: 30, w: 740, h: 40, color: "gray" },
        { id: "a", kind: "box", label: "미들웨어 20", x: 30, y: 90, w: 95, h: 40, color: "gray", hidden: true },
        { id: "b", kind: "box", label: "DB 쿼리 51개 · 820ms", x: 125, y: 90, w: 430, h: 40, color: "red", hidden: true },
        { id: "c", kind: "box", label: "외부 API 260", x: 555, y: 90, w: 125, h: 40, color: "orange", hidden: true },
        { id: "d", kind: "box", label: "직렬화 100", x: 680, y: 90, w: 90, h: 40, color: "blue", hidden: true },
        { id: "fix", kind: "box", label: "개선 후 총 380ms: 쿼리 3개 · 60ms + 외부 API 캐시", x: 30, y: 200, w: 520, h: 40, color: "green", hidden: true },
        { id: "tool", kind: "box", label: "도구: debug-toolbar · APM · EXPLAIN ANALYZE · pg_stat_statements · cProfile", x: 30, y: 290, w: 740, h: 40, color: "purple", hidden: true },
      ],
      links: [],
    },
    steps: [
      { title: "먼저 전체 시간을 잰다", text: "요청 하나가 1.2초 걸려요. 감으로 고치기 전에 <b>어디에 시간이 쓰이는지</b> 나눠 봐야 해요.",
        do: [{ hl: "req" }] },
      { title: "구간별로 나눈다 (트레이스)", text: "APM이나 debug-toolbar로 쪼개 보니 <b>DB 쿼리 51개가 820ms</b>, 외부 API가 260ms였어요. 범인은 N+1이었어요.",
        do: [{ show: "a b c d" }, { hl: "b" }] },
      { title: "가장 큰 것부터 고친다", text: "전체의 70%인 DB부터 손대요. select_related로 쿼리를 3개로 줄이고, 외부 API 결과는 5분 캐시. <b>1,200ms → 380ms</b>. 직렬화 100ms를 먼저 고쳤다면 효과는 8%뿐이었을 거예요.",
        do: [{ show: "fix" }, { hl: "fix" }] },
      { title: "느린 쿼리는 EXPLAIN으로", text: "특정 쿼리가 느리면 <b>EXPLAIN ANALYZE</b>로 실행 계획(Seq Scan인가, 몇 행을 읽었나, 어디서 시간이 걸렸나)을 보고 인덱스·쿼리를 고쳐요. 서비스 전체에서는 <b>pg_stat_statements</b>로 '총 소요 시간 상위 쿼리'를 찾아요.",
        do: [{ show: "tool" }, { hl: "tool" }] },
      { title: "고친 뒤 다시 측정", text: "개선 전후를 <b>같은 조건</b>(데이터 양, 동시 요청 수)에서 비교하고, 부하 테스트(k6, Locust)로 동시 요청에서도 확인해요. 그리고 알림 기준(p95 응답 시간)을 정해 회귀를 막아요.",
        do: [{ note: { id: "n1", x: 650, y: 200, text: "측정 → 수정 → 재측정", color: "green" } }] },
    ],
    explain: [
      "<b>성능 분석(Profiling Performance)</b>은 시스템이 어디에서 시간·메모리·CPU를 쓰는지 측정하는 거예요. 원칙: ① <b>추측하지 말고 측정</b> ② <b>가장 큰 병목부터</b>(암달의 법칙: 전체의 5%인 부분을 아무리 빠르게 해도 전체는 5%까지만 빨라짐) ③ 고친 뒤 <b>다시 측정</b> ④ 평균이 아니라 <b>백분위수(p95·p99)</b>를 봐요(일부 사용자의 극단적 지연이 평균에 숨어요).",
      "층별 도구: <b>요청 단위</b>(APM: Datadog, New Relic, Sentry Performance, OpenTelemetry 트레이스 / 개발: django-debug-toolbar, Django Silk) · <b>DB</b>(EXPLAIN ANALYZE, pg_stat_statements, slow query log, RDS Performance Insights, 잠금 대기 pg_locks) · <b>코드</b>(cProfile, py-spy 샘플링 프로파일러, line_profiler, memray 메모리) · <b>부하</b>(k6, Locust, JMeter).",
      "DB에서 자주 보는 원인: 인덱스 누락(Seq Scan), N+1, 너무 많은 행·열 조회, 비효율적 JOIN·서브쿼리, 잠금 경합, 통계 정보 오래됨(ANALYZE), 테이블 부풀음(VACUUM), 커넥션 부족, 캐시 히트율 저하(메모리 부족). 앱에서: 동기 외부 API 호출, 반복문 속 쿼리, 큰 JSON 직렬화, 템플릿 렌더링.",
    ],
    points: [
      "<b>추측 말고 측정</b>, 평균 말고 <b>p95·p99</b>",
      "<b>가장 큰 병목부터</b> (암달의 법칙)",
      "요청은 <b>APM·트레이스</b>, 쿼리는 <b>EXPLAIN ANALYZE·pg_stat_statements</b>",
      "코드는 <b>cProfile·py-spy</b>, 동시성은 <b>부하 테스트</b>",
      "<b>측정 → 수정 → 재측정</b>",
    ],
    practice: [
      { tag: "Django", text: "운영에서 바로 debug-toolbar를 쓸 순 없으니 Sentry(Performance)나 OpenTelemetry로 트레이스를 보내세요. 느린 엔드포인트에서 쿼리 수·각 쿼리 시간이 보여요. 로컬에선 django-silk로 요청별 프로파일을 기록할 수 있어요." },
      { tag: "PostgreSQL", text: "SELECT query, calls, total_exec_time, mean_exec_time FROM pg_stat_statements ORDER BY total_exec_time DESC LIMIT 10; 이 결과 상위 쿼리를 EXPLAIN (ANALYZE, BUFFERS)로 분석하는 것이 DB 튜닝의 출발점이에요." },
    ],
    tables: [{
      title: "층별 성능 분석 도구",
      head: ["층", "도구", "알 수 있는 것"],
      rows: [
        ["요청·서비스", "APM (Datadog, Sentry), OpenTelemetry", "엔드포인트별 지연, 구간별 시간"],
        ["개발 중 요청", "django-debug-toolbar, Silk", "쿼리 수·시간, 중복 쿼리"],
        ["쿼리 하나", "EXPLAIN ANALYZE", "실행 계획, 스캔 방식, 실제 시간"],
        ["DB 전체", "pg_stat_statements, Performance Insights", "총 시간 상위 쿼리, 대기 이벤트"],
        ["코드", "cProfile, py-spy, memray", "함수별 CPU 시간, 메모리"],
        ["동시 부하", "k6, Locust", "처리량, p95 지연, 한계점"],
      ],
    }],
    terms: [
      ["프로파일링", "프로그램의 시간·자원 사용을 측정하는 것"],
      ["p95 / p99", "요청의 95% / 99%가 이보다 빠른 응답 시간"],
      ["암달의 법칙", "일부를 개선해도 전체 개선은 그 비중에 제한된다는 법칙"],
      ["APM", "애플리케이션 성능 모니터링 도구"],
      ["pg_stat_statements", "PostgreSQL의 쿼리별 실행 통계 확장"],
    ],
  },
];
