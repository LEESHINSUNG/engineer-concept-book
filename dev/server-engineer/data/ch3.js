/* 챕터 3. 관계형 데이터베이스 */
window.BOOK.chapters.find((c) => c.id === "ch3").concepts = [
  /* ---------- 3-1 데이터베이스와 관계형 DB ---------- */
  {
    id: "rdb", file: "ch3/01-rdb.html",
    title: "데이터베이스와 관계형 데이터베이스",
    summary: "데이터를 표(테이블)로 저장하고, 키로 서로 잇고, SQL로 묻는다. 대부분의 서비스 데이터의 출발점",
    analogy: {
      icon: "📒", title: "엑셀 시트 여러 장과 색인 카드",
      text: [
        "고객 시트, 주문 시트, 상품 시트를 따로 만들고, 주문 시트에는 고객 이름 대신 <b>고객 번호</b>만 적어요. 필요하면 번호로 고객 시트를 찾아가요.",
        "그런데 엑셀과 달리 DB는 <b>여러 사람이 동시에 써도 깨지지 않고</b>, <b>규칙(제약 조건)</b>을 어기는 입력은 거부해요.",
      ],
    },
    scene: {
      nodes: [
        { id: "cu", kind: "box", label: "customers (id, name, email)", x: 40, y: 40, w: 280, h: 44, color: "blue" },
        { id: "or", kind: "box", label: "orders (id, customer_id, created_at)", x: 420, y: 40, w: 340, h: 44, color: "green" },
        { id: "it", kind: "box", label: "order_items (order_id, product_id, qty)", x: 420, y: 180, w: 340, h: 44, color: "orange" },
        { id: "pr", kind: "box", label: "products (id, name, price)", x: 40, y: 180, w: 280, h: 44, color: "purple" },
        { id: "sql", kind: "box", label: "SELECT c.name, SUM(p.price*i.qty) FROM … JOIN … GROUP BY c.name", x: 40, y: 290, w: 720, h: 44, color: "gray", hidden: true },
      ],
      links: [
        { id: "k1", from: "or", to: "cu", label: "customer_id → id", hidden: true },
        { id: "k2", from: "it", to: "or", label: "order_id", hidden: true },
        { id: "k3", from: "it", to: "pr", label: "product_id", hidden: true },
      ],
    },
    steps: [
      { title: "데이터베이스", text: "<b>데이터베이스</b>는 데이터를 오래, 안전하게, 여러 사용자가 동시에 쓸 수 있게 저장하는 시스템이에요. 파일에 직접 쓰는 것과 달리 <b>동시 접근·장애 복구·검색</b>을 DB가 책임져요.",
        do: [{ hl: "cu or it pr" }] },
      { title: "테이블 = 행과 열", text: "관계형 DB는 데이터를 <b>테이블</b>로 저장해요. 열(컬럼)은 타입이 정해진 속성, 행(레코드)은 데이터 한 건이에요. 각 행은 <b>기본 키(PK)</b>로 유일하게 구분돼요.",
        do: [{ hl: "cu" }, { note: { id: "n1", x: 180, y: 100, text: "PK: id  ·  email UNIQUE", color: "blue" } }] },
      { title: "외래 키로 관계를 잇는다", text: "orders.customer_id는 customers.id를 가리키는 <b>외래 키(FK)</b>예요. 없는 고객 번호로 주문을 넣으면 DB가 <b>거부</b>해요. 이게 '관계형'의 의미예요.",
        do: [{ clearNotes: true }, { show: "k1 k2 k3" }, { move: { path: "or cu", label: "FK 확인", color: "green" } }] },
      { title: "SQL로 묻는다", text: "<b>SQL</b>은 '무엇을 원하는지'만 적는 선언형 언어예요. JOIN으로 테이블을 이어 \"고객별 총 구매액\" 같은 질문에 답해요. 어떻게 찾을지(실행 계획)는 DB가 정해요.",
        do: [{ show: "sql" }, { hl: "sql" }] },
      { title: "스키마와 제약 조건", text: "테이블 구조(<b>스키마</b>)를 미리 정하고, NOT NULL·UNIQUE·CHECK·FK 같은 <b>제약 조건</b>으로 잘못된 데이터를 DB 단에서 막아요. 앱 코드에 버그가 있어도 마지막 방어선이 돼요.",
        do: [{ note: { id: "n2", x: 180, y: 108, text: "NOT NULL · UNIQUE\nCHECK · FOREIGN KEY", color: "purple" } }] },
    ],
    explain: [
      "<b>데이터베이스(Databases)</b>는 구조화된 데이터를 저장·조회·수정하는 시스템이고, 이를 관리하는 소프트웨어를 <b>DBMS</b>라고 해요. 파일 저장과 달리 동시성 제어, 트랜잭션, 장애 복구, 인덱스 검색, 권한 관리를 제공해요. 크게 <b>관계형(RDBMS)</b>과 <b>NoSQL</b>(문서·키-값·컬럼·그래프, 챕터 5)로 나뉘어요.",
      "<b>관계형 데이터베이스(Relational Databases)</b>: 데이터를 <b>테이블(릴레이션)</b>로 표현하고 <b>키</b>로 관계를 맺어요. 핵심 요소: 스키마, 기본 키, 외래 키, 제약 조건, <b>SQL</b>(DDL: CREATE/ALTER, DML: SELECT/INSERT/UPDATE/DELETE, DCL: GRANT), <b>ACID 트랜잭션</b>(3-4), 인덱스(3-7), JOIN과 집계.",
      "관계형 DB가 강한 곳: 돈·재고·예약처럼 <b>정합성</b>이 중요한 데이터, 관계가 많은 데이터, 다양한 조건의 조회·집계. 대부분의 웹 서비스는 <b>RDB를 기본</b>으로 두고, 캐시(Redis)·검색(Elasticsearch)·로그(시계열 DB)처럼 특수한 요구만 다른 저장소로 보완해요.",
    ],
    points: [
      "DB = <b>동시 접근 · 장애 복구 · 검색</b>을 책임지는 저장 시스템",
      "관계형 = <b>테이블 + 기본 키 + 외래 키</b>",
      "<b>SQL</b>은 선언형: '무엇'만 적으면 DB가 '어떻게'를 정함",
      "<b>제약 조건</b>은 앱 버그에 대한 마지막 방어선",
    ],
    practice: [
      { tag: "Django", text: "Django 모델의 ForeignKey는 DB에 실제 외래 키 제약을 만들어요(on_delete로 삭제 규칙 지정). unique=True, Meta.constraints의 UniqueConstraint·CheckConstraint도 DB 레벨 제약으로 만들어지니, 중요한 규칙은 모델 검증뿐 아니라 제약으로도 걸어 두세요." },
      { tag: "SQL", text: "ORM만 쓰더라도 python manage.py dbshell로 들어가 SELECT·JOIN·GROUP BY를 직접 써 보는 연습을 하세요. 느린 쿼리를 분석할 때 결국 SQL을 읽어야 해요." },
    ],
    tables: [{
      title: "SQL 명령 분류",
      head: ["분류", "명령", "용도"],
      rows: [
        ["DDL (정의)", "CREATE, ALTER, DROP", "테이블·인덱스 구조 정의"],
        ["DML (조작)", "SELECT, INSERT, UPDATE, DELETE", "데이터 조회·변경"],
        ["DCL (권한)", "GRANT, REVOKE", "접근 권한"],
        ["TCL (트랜잭션)", "BEGIN, COMMIT, ROLLBACK", "트랜잭션 제어"],
      ],
    }],
    terms: [
      ["DBMS", "데이터베이스를 관리하는 소프트웨어"],
      ["기본 키 (PK)", "행을 유일하게 구분하는 열"],
      ["외래 키 (FK)", "다른 테이블의 기본 키를 가리키는 열"],
      ["스키마", "테이블·열·타입·제약의 구조 정의"],
      ["JOIN", "키를 기준으로 여러 테이블을 이어 조회하는 것"],
    ],
  },

  /* ---------- 3-2 RDBMS 비교 ---------- */
  {
    id: "rdbms", file: "ch3/02-rdbms.html",
    title: "PostgreSQL · MySQL · MariaDB · SQL Server · Oracle · SQLite",
    summary: "같은 SQL, 다른 성격. 기능의 PostgreSQL, 보급의 MySQL, 기업의 Oracle·SQL Server, 내장형 SQLite",
    analogy: {
      icon: "🚗", title: "같은 운전 규칙, 다른 차종",
      text: [
        "모든 차가 핸들·브레이크·엑셀(SQL)은 같지만, <b>SUV(PostgreSQL)</b>, <b>국민차(MySQL)</b>, <b>고급 세단(Oracle)</b>, <b>회사 차(SQL Server)</b>, <b>전동 킥보드(SQLite)</b>처럼 성격이 달라요.",
        "운전법은 대부분 같아서 갈아타기 쉽지만, 부가 기능(사투리 SQL)은 차마다 달라요.",
      ],
    },
    scene: {
      nodes: [
        { id: "app", icon: "🐍", label: "Django ORM", x: 400, y: 50, size: 52 },
        { id: "pg", kind: "box", label: "PostgreSQL", x: 20, y: 160, w: 140, h: 40, color: "blue" },
        { id: "my", kind: "box", label: "MySQL", x: 175, y: 160, w: 120, h: 40, color: "orange" },
        { id: "ma", kind: "box", label: "MariaDB", x: 310, y: 160, w: 120, h: 40, color: "orange" },
        { id: "ms", kind: "box", label: "SQL Server", x: 445, y: 160, w: 130, h: 40, color: "purple" },
        { id: "ora", kind: "box", label: "Oracle", x: 590, y: 160, w: 110, h: 40, color: "red" },
        { id: "lite", kind: "box", label: "SQLite (파일 1개)", x: 610, y: 270, w: 170, h: 40, color: "green" },
        { id: "srv", kind: "box", label: "클라이언트-서버형 (네트워크 접속)", x: 20, y: 270, w: 560, h: 40, color: "gray" },
      ],
      links: [
        { from: "app", to: "pg", dashed: true }, { from: "app", to: "my", dashed: true }, { from: "app", to: "ma", dashed: true },
        { from: "app", to: "ms", dashed: true }, { from: "app", to: "ora", dashed: true }, { id: "l6", from: "app", to: "lite", dashed: true },
      ],
    },
    steps: [
      { title: "PostgreSQL: 기능의 왕", text: "<b>PostgreSQL</b>은 표준 SQL 준수, JSONB, 배열, 전문 검색, 윈도 함수, 확장(PostGIS 지도, pgvector 벡터 검색)이 강력한 오픈소스 DB예요. Django 커뮤니티의 사실상 기본 선택이에요.",
        do: [{ hl: "pg" }, { move: { path: "app pg", label: "ENGINE: postgresql", color: "blue" } }] },
      { title: "MySQL과 MariaDB", text: "<b>MySQL</b>은 가장 널리 쓰인 오픈소스 DB(현재 Oracle 소유)로 웹 호스팅·PHP와 함께 퍼졌어요. <b>MariaDB</b>는 MySQL 원 개발자가 만든 <b>포크</b>로, 대부분 호환되지만 버전이 갈수록 차이가 생겨요.",
        do: [{ hl: "my ma" }] },
      { title: "SQL Server와 Oracle", text: "<b>Microsoft SQL Server</b>는 .NET·Windows·Azure 환경, <b>Oracle Database</b>는 금융·통신·대기업 기간계의 표준이에요. 둘 다 상용 라이선스이고, 고급 기능(파티셔닝, RAC 등)과 지원 체계가 강해요.",
        do: [{ hl: "ms ora" }] },
      { title: "SQLite: 파일 하나짜리 DB", text: "<b>SQLite</b>는 서버 없이 <b>앱 안에 내장</b>되는 DB로, DB 전체가 파일 하나예요. 모바일 앱·데스크톱·테스트·개발 환경에 최고지만, 동시 쓰기가 많은 웹 서버에는 맞지 않아요(쓰기 락).",
        do: [{ hl: "lite" }, { move: { path: "app lite", label: "db.sqlite3", color: "green" } }] },
      { title: "고르는 기준", text: "새 프로젝트라면 대부분 <b>PostgreSQL</b>(또는 팀 경험에 따라 MySQL). 기존 기업 환경이면 그쪽 표준(Oracle·SQL Server). <b>개발과 운영은 같은 DB</b>를 쓰세요. SQLite로 개발하고 PostgreSQL로 운영하면 차이에서 버그가 나요.",
        do: [{ note: { id: "n1", x: 400, y: 215, text: "개발 DB = 운영 DB 종류로 맞춘다", color: "orange" } }] },
    ],
    explain: [
      "<b>PostgreSQL</b>: 오픈소스, MVCC 기반 동시성, 강력한 SQL(CTE, 윈도 함수, LATERAL), JSONB·배열·범위 타입, 부분·표현식 인덱스, 확장(PostGIS, pgvector, TimescaleDB, 챕터 5). 관리형: AWS RDS/Aurora PostgreSQL, Cloud SQL, Azure Database. <b>MySQL</b>: InnoDB 엔진(트랜잭션·행 락), 간단한 운영, 대규모 읽기 복제 경험이 풍부. <b>MariaDB</b>: MySQL 포크, 커뮤니티 주도, 일부 고유 기능(시스템 버전 테이블 등).",
      "<b>Microsoft SQL Server(MS SQL)</b>: T-SQL, SSMS, 강력한 BI·리포팅 도구, Azure SQL. <b>Oracle</b>: PL/SQL, RAC(클러스터), Data Guard, 파티셔닝, 일본 대기업·금융 기간계에서 여전히 핵심. 라이선스 비용이 커서 클라우드 이전 시 PostgreSQL로 옮기는 사례(마이그레이션 도구 AWS DMS·SCT)도 많아요.",
      "<b>SQLite</b>: 서버리스 내장형 DB, 단일 파일, 설정 불필요, 매우 빠른 읽기. 쓰기는 DB 전체 단위 락이라 동시 쓰기가 많은 웹 서비스에는 부적합(WAL 모드로 일부 개선). 요즘은 엣지·서버리스용 분산 SQLite(Turso, Cloudflare D1)도 등장했어요. 공통 원칙: DB마다 SQL 방언(LIMIT vs TOP, 날짜 함수, 자동 증가 방식)이 다르니 ORM을 써도 특정 기능은 DB 의존이 생겨요.",
    ],
    points: [
      "<b>PostgreSQL</b> = 기능·표준·확장, Django 기본 선택",
      "<b>MySQL / MariaDB</b> = 보급형·웹 호스팅, MariaDB는 포크",
      "<b>SQL Server · Oracle</b> = 상용, 기업·금융 기간계",
      "<b>SQLite</b> = 파일 하나 내장형, 동시 쓰기 많은 서버엔 부적합",
      "<b>개발 DB = 운영 DB</b> 종류로 맞추기",
    ],
    practice: [
      { tag: "Docker", text: "로컬 개발도 docker-compose에 postgres:16 같은 운영과 같은 버전의 이미지를 띄워 쓰세요. SQLite로 개발하면 대소문자 비교, 날짜 처리, 동시성, JSON 쿼리 차이 때문에 운영에서만 나는 버그가 생겨요." },
      { tag: "AWS", text: "RDS 엔진 선택 화면에 PostgreSQL·MySQL·MariaDB·SQL Server·Oracle·Aurora(MySQL/PostgreSQL 호환)가 모두 있어요. Aurora는 스토리지를 AZ 3곳에 자동 복제하는 AWS 전용 엔진이라 장애 복구·읽기 확장이 빨라요." },
    ],
    tables: [{
      title: "RDBMS 비교",
      head: ["", "PostgreSQL", "MySQL", "MariaDB", "SQL Server", "Oracle", "SQLite"],
      rows: [
        ["라이선스", "오픈소스", "오픈소스 + 상용", "오픈소스", "상용 (Express 무료)", "상용", "퍼블릭 도메인"],
        ["형태", "서버", "서버", "서버", "서버", "서버", "내장 (파일)"],
        ["강점", "기능·확장·표준", "보급·단순", "MySQL 호환·커뮤니티", "MS 생태계·BI", "대규모 기간계", "설정 없음·가벼움"],
        ["절차 언어", "PL/pgSQL", "Stored Procedure", "Stored Procedure", "T-SQL", "PL/SQL", "—"],
        ["주 사용처", "웹·SaaS·GIS", "웹·PHP", "웹·리눅스 배포판", ".NET 기업", "금융·통신", "모바일·테스트"],
      ],
    }],
    terms: [
      ["RDBMS", "관계형 데이터베이스 관리 시스템"],
      ["포크 (Fork)", "기존 오픈소스를 갈라져 나와 따로 개발하는 것"],
      ["MVCC", "읽기와 쓰기가 서로 막지 않도록 여러 버전을 두는 동시성 방식"],
      ["SQL 방언", "DB마다 다른 SQL 문법·함수 차이"],
      ["관리형 DB", "백업·패치·복제를 사업자가 맡는 DB 서비스 (RDS 등)"],
    ],
  },

  /* ---------- 3-3 ORM ---------- */
  {
    id: "orm", file: "ch3/03-orm.html",
    title: "ORM (객체-관계 매핑)",
    summary: "테이블을 클래스로, 행을 객체로. SQL을 몰라도 되는 도구가 아니라 SQL을 덜 반복하게 해 주는 도구",
    analogy: {
      icon: "🗣️", title: "통역사",
      text: [
        "Python은 <b>객체</b>로 말하고 DB는 <b>표와 SQL</b>로 말해요. ORM은 둘 사이의 <b>통역사</b>예요.",
        "통역사가 있어도 상대 언어를 조금은 알아야 해요. 통역이 길고 비효율적일 때(느린 쿼리) 알아챌 수 있어야 하니까요.",
      ],
    },
    scene: {
      nodes: [
        { id: "py", kind: "box", label: "Order.objects.filter(status=\"paid\")[:10]", x: 30, y: 60, w: 330, h: 44, color: "blue" },
        { id: "orm", icon: "🗣️", label: "ORM", x: 400, y: 175, size: 56 },
        { id: "sql", kind: "box", label: "SELECT … FROM orders WHERE status='paid' LIMIT 10", x: 392, y: 60, w: 400, h: 44, color: "gray", hidden: true },
        { id: "db", icon: "🗄️", label: "PostgreSQL", x: 680, y: 260, size: 52 },
        { id: "obj", kind: "box", label: "[<Order 1>, <Order 2>, …] 파이썬 객체", x: 30, y: 270, w: 330, h: 44, color: "green", hidden: true },
      ],
      links: [{ from: "py", to: "orm" }, { from: "orm", to: "db" }, { id: "o", from: "orm", to: "obj", hidden: true }],
    },
    steps: [
      { title: "클래스 = 테이블", text: "모델 클래스가 테이블, 필드가 열, 인스턴스가 행에 대응해요. <code>class Order(models.Model): status = CharField(...)</code>",
        do: [{ hl: "py" }] },
      { title: "코드를 SQL로 번역", text: "<code>filter()</code>·<code>exclude()</code>·<code>order_by()</code>를 체인으로 연결하면 ORM이 <b>SQL로 번역</b>해요. Django QuerySet은 <b>게으르게(lazy)</b> 동작해서, 실제로 값을 쓸 때 한 번만 실행돼요.",
        do: [{ show: "sql" }, { move: { path: "orm db", label: "SQL", color: "purple" } }] },
      { title: "결과를 객체로", text: "DB가 돌려준 행을 <b>Python 객체</b>로 바꿔 줘요. order.customer.name처럼 관계도 속성처럼 접근할 수 있어요. 바로 이 편리함이 N+1 문제(3-5)의 원인이 되기도 해요.",
        do: [{ show: "obj o" }, { move: { path: "db orm obj", label: "rows → 객체", color: "green" } }] },
      { title: "장점", text: "SQL 반복 감소, <b>SQL 인젝션 방어</b>(파라미터 바인딩), DB 종류 차이 흡수, <b>마이그레이션</b>(챕터 4)과 연계, 관리자·폼·시리얼라이저 자동화. 생산성이 크게 올라가요.",
        do: [{ note: { id: "n1", x: 400, y: 115, text: "생산성 · 인젝션 방어 · 마이그레이션", color: "green" } }] },
      { title: "주의할 점", text: "ORM이 만든 SQL을 <b>확인하는 습관</b>이 필요해요. 복잡한 집계·리포트는 raw SQL이 더 명확할 때도 있어요. 대량 처리는 객체를 하나씩 저장하지 말고 <b>bulk_create·update()</b>로 묶어요.",
        do: [{ clearNotes: true }, { note: { id: "n2", x: 400, y: 115, text: "생성된 SQL 확인 · bulk 처리", color: "orange" } }] },
    ],
    explain: [
      "<b>ORM(Object-Relational Mapping)</b>은 객체 지향 코드와 관계형 테이블 사이를 자동으로 변환하는 기술이에요. 두 가지 패턴: <b>Active Record</b>(객체가 자기 저장 방법을 앎: Django ORM, Rails, Laravel Eloquent)와 <b>Data Mapper</b>(별도 매퍼·세션이 저장: SQLAlchemy, Hibernate/JPA, Doctrine).",
      "주요 ORM: Python(Django ORM, SQLAlchemy, SQLModel), JS/TS(Prisma, TypeORM, Drizzle, Sequelize), Java(Hibernate/JPA), C#(Entity Framework Core), PHP(Eloquent, Doctrine), Ruby(Active Record), Go(GORM, 또는 SQL에서 코드를 생성하는 sqlc). 'SQL 우선' 도구(sqlc, jOOQ, MyBatis)는 SQL을 직접 쓰고 타입 안전성만 얻는 반대 방향의 선택지예요.",
      "ORM의 함정: ① <b>N+1 쿼리</b>(3-5) ② 필요 없는 열까지 전부 가져오기(<code>only()</code>/<code>values()</code>로 줄이기) ③ 파이썬 루프에서 하나씩 save(bulk 사용) ④ 경쟁 상태(<code>F()</code> 표현식·<code>select_for_update()</code>로 해결, 3-4) ⑤ 복잡한 쿼리의 비효율적 SQL. 해결의 출발점은 항상 <b>생성된 SQL과 실행 계획(EXPLAIN)</b>을 보는 거예요.",
    ],
    points: [
      "ORM = <b>클래스 ↔ 테이블, 객체 ↔ 행</b> 자동 변환",
      "<b>Active Record</b>(Django) vs <b>Data Mapper</b>(SQLAlchemy)",
      "장점: 생산성 · <b>SQL 인젝션 방어</b> · 마이그레이션 연계",
      "함정: <b>N+1</b> · 과다 조회 · 루프 save → <b>생성 SQL 확인</b>",
    ],
    practice: [
      { tag: "Django", text: "print(queryset.query)로 생성 SQL을 보고, queryset.explain()으로 실행 계획을 볼 수 있어요. 재고 감소 같은 동시 변경은 product.stock -= 1; save() 대신 Product.objects.filter(pk=pk).update(stock=F('stock') - 1)로 DB에서 원자적으로 처리하세요." },
      { tag: "SQL", text: "raw SQL이 필요하면 Model.objects.raw('… WHERE id = %s', [pk])처럼 파라미터를 따로 넘기세요. f-string으로 값을 SQL에 끼워 넣는 순간 ORM의 인젝션 방어가 사라져요(챕터 9)." },
    ],
    tables: [{
      title: "Django ORM ↔ SQL",
      head: ["Django ORM", "SQL"],
      rows: [
        ["Order.objects.filter(status='paid')", "SELECT … WHERE status = 'paid'"],
        [".order_by('-created_at')[:10]", "ORDER BY created_at DESC LIMIT 10"],
        [".select_related('customer')", "… INNER JOIN customers ON …"],
        [".annotate(total=Sum('items__price'))", "SUM(…) … GROUP BY …"],
        [".update(stock=F('stock') - 1)", "UPDATE … SET stock = stock - 1"],
        ["Order.objects.bulk_create([...])", "INSERT … VALUES (…), (…), (…)"],
      ],
    }],
    terms: [
      ["ORM", "객체와 관계형 테이블을 자동으로 매핑하는 기술"],
      ["Active Record", "객체가 자신의 DB 저장 방법을 가진 ORM 패턴"],
      ["Data Mapper", "별도 매퍼가 객체와 DB 사이를 옮기는 ORM 패턴"],
      ["지연 평가 (Lazy)", "실제 값이 필요할 때 쿼리를 실행하는 방식"],
      ["F() 표현식", "Python이 아니라 DB에서 열 값을 계산하게 하는 Django 기능"],
    ],
  },

  /* ---------- 3-4 트랜잭션과 ACID ---------- */
  {
    id: "transactions", file: "ch3/04-transactions.html",
    title: "트랜잭션과 ACID",
    summary: "여러 작업을 '전부 아니면 전무'로 묶는다. 동시에 같은 데이터를 건드릴 때 무엇이 보장되는가",
    analogy: {
      icon: "🏦", title: "계좌 이체",
      text: [
        "A 계좌에서 1만 원을 빼고 B 계좌에 1만 원을 넣는 건 <b>한 묶음</b>이에요. 빼기만 하고 정전이 나면 돈이 사라져요. 그래서 <b>둘 다 성공하거나, 둘 다 없던 일</b>이 되어야 해요.",
        "또 두 사람이 같은 계좌에서 동시에 인출할 때 잔고가 꼬이지 않도록 <b>차례</b>를 정해 줘야 해요.",
      ],
    },
    scene: {
      nodes: [
        { id: "app", icon: "🐍", label: "이체 요청", x: 80, y: 175, size: 52 },
        { id: "tx", kind: "zone", label: "트랜잭션 (BEGIN … COMMIT)", x: 200, y: 40, w: 340, h: 280, color: "purple" },
        { id: "s1", kind: "box", label: "① A 잔고 −10,000", x: 230, y: 90, w: 280, h: 44, color: "blue" },
        { id: "s2", kind: "box", label: "② B 잔고 +10,000", x: 230, y: 200, w: 280, h: 44, color: "blue" },
        { id: "db", icon: "🗄️", label: "DB", x: 690, y: 175, size: 54 },
      ],
      links: [{ from: "app", to: "s1", dashed: true }, { from: "s1", to: "s2" }, { id: "c", from: "s2", to: "db" }],
    },
    steps: [
      { title: "BEGIN → 작업 → COMMIT", text: "트랜잭션은 <b>BEGIN</b>으로 시작해서 여러 작업을 하고, <b>COMMIT</b>으로 확정해요. COMMIT 전까지 다른 사용자에게는 변경이 보이지 않아요.",
        do: [{ hl: "tx" }, { move: { path: "app s1 s2 db", label: "COMMIT", color: "green" } }] },
      { title: "Atomicity: 전부 아니면 전무", text: "②에서 오류가 나면 <b>ROLLBACK</b>으로 ①까지 <b>없던 일</b>이 돼요. A에서만 돈이 빠지는 일은 생기지 않아요.",
        do: [{ color: { s2: "red" } }, { move: { path: "app s1 s2", label: "오류!", color: "red" } }, { note: { id: "n1", x: 370, y: 270, text: "ROLLBACK → ①도 취소", color: "red" } }] },
      { title: "Consistency · Durability", text: "<b>일관성</b>: 트랜잭션 전후로 제약 조건(잔고 ≥ 0, FK)이 지켜져요. <b>지속성</b>: COMMIT이 끝나면 정전이 나도 사라지지 않아요(로그를 디스크에 먼저 기록, WAL).",
        do: [{ clearNotes: true }, { color: { s2: "blue" } }, { hl: "db" }, { note: { id: "n2", x: 370, y: 270, text: "제약 유지 · COMMIT 후 영구 보존", color: "green" } }] },
      { title: "Isolation: 동시 실행의 격리", text: "<b>격리성</b>은 동시에 도는 트랜잭션이 서로의 중간 상태를 얼마나 보게 할지예요. 격리 수준이 높을수록 안전하지만 느려지고 충돌·대기가 늘어요(READ COMMITTED → REPEATABLE READ → SERIALIZABLE).",
        do: [{ clearNotes: true }, { note: { id: "n3", x: 370, y: 270, text: "격리 수준 ↑ = 안전 ↑ · 동시성 ↓", color: "purple" } }] },
      { title: "경쟁 상태와 잠금", text: "두 요청이 동시에 \"재고 1 → 0\"을 하면 둘 다 팔릴 수 있어요. <b>SELECT … FOR UPDATE</b>(행 잠금)나 <b>UPDATE … SET stock = stock − 1 WHERE stock > 0</b>(원자적 갱신)으로 막아요.",
        do: [{ clearNotes: true }, { move: [{ path: "app s1", label: "요청 A", color: "blue" }, { path: "app s1", label: "요청 B (대기)", color: "orange", delay: 400 }] }] },
    ],
    explain: [
      "<b>트랜잭션(Transactions)</b>은 하나의 논리적 작업 단위로 묶인 DB 작업들이에요. <code>BEGIN</code> → 여러 SQL → <code>COMMIT</code>(확정) 또는 <code>ROLLBACK</code>(취소). <code>SAVEPOINT</code>로 중간 지점까지만 되돌릴 수도 있어요.",
      "<b>ACID</b>: <b>Atomicity</b>(원자성, 전부 또는 전무) · <b>Consistency</b>(일관성, 제약 조건 유지) · <b>Isolation</b>(격리성, 동시 실행이 서로 간섭하지 않음) · <b>Durability</b>(지속성, 커밋된 결과는 장애에도 보존, WAL/redo 로그). 격리 수준과 이상 현상: READ UNCOMMITTED(더티 리드), <b>READ COMMITTED</b>(PostgreSQL 기본, 반복 불가능 읽기 가능), <b>REPEATABLE READ</b>(MySQL InnoDB 기본), SERIALIZABLE(가장 엄격, 직렬화 실패 시 재시도 필요).",
      "동시성 제어 방법: ① <b>비관적 락</b>(SELECT … FOR UPDATE로 먼저 잠그기) ② <b>낙관적 락</b>(version 열을 두고 UPDATE … WHERE version = n, 0건이면 재시도) ③ <b>원자적 갱신</b>(UPDATE … SET x = x − 1 WHERE x > 0) ④ <b>유니크 제약</b>(중복 생성 방지). 트랜잭션은 <b>짧게</b> 유지해야 해요. 트랜잭션 안에서 외부 API를 호출하면 락이 오래 잡혀 전체가 느려지고, <b>데드락</b>(서로 상대의 락을 기다림)이 생기기 쉬워요.",
    ],
    points: [
      "트랜잭션 = <b>BEGIN … COMMIT / ROLLBACK</b>",
      "<b>A</b>tomicity · <b>C</b>onsistency · <b>I</b>solation · <b>D</b>urability",
      "격리 수준 ↑ = 안전 ↑ · 동시성 ↓ (PostgreSQL 기본 READ COMMITTED)",
      "경쟁 상태는 <b>FOR UPDATE · 낙관적 락 · 원자적 UPDATE · 유니크 제약</b>",
      "트랜잭션 안에서 <b>외부 API 호출 금지</b>, 짧게",
    ],
    practice: [
      { tag: "Django", text: "with transaction.atomic(): 블록 안에서 Product.objects.select_for_update().get(pk=pk)로 잠그고 재고를 확인·차감하세요. 메일 발송·Celery 작업 등록은 transaction.on_commit(lambda: send_mail_task.delay(...))로 커밋 후에 실행해야 롤백된 주문에 메일이 가지 않아요." },
      { tag: "설정", text: "Django의 ATOMIC_REQUESTS=True는 요청 전체를 트랜잭션으로 묶어 편하지만, 외부 API를 부르는 뷰까지 락을 오래 잡게 돼요. 필요한 구간만 atomic으로 감싸는 쪽이 대규모에서는 안전해요." },
    ],
    tables: [{
      title: "격리 수준과 이상 현상",
      head: ["격리 수준", "더티 리드", "반복 불가능 읽기", "팬텀", "기본값인 DB"],
      rows: [
        ["READ UNCOMMITTED", "가능", "가능", "가능", "—"],
        ["READ COMMITTED", "방지", "가능", "가능", "PostgreSQL, Oracle, SQL Server"],
        ["REPEATABLE READ", "방지", "방지", "가능 (InnoDB는 대부분 방지)", "MySQL InnoDB"],
        ["SERIALIZABLE", "방지", "방지", "방지", "—"],
      ],
    }, {
      title: "동시성 제어 방법",
      head: ["방법", "방식", "적합"],
      rows: [["비관적 락", "SELECT … FOR UPDATE", "충돌이 잦은 재고·좌석"], ["낙관적 락", "version 열 비교 후 재시도", "충돌이 드문 편집"], ["원자적 UPDATE", "SET x = x − 1 WHERE x > 0", "카운터·재고 차감"], ["유니크 제약", "중복 INSERT 거부", "중복 가입·중복 결제 방지"]],
    }],
    terms: [
      ["트랜잭션", "전부 성공하거나 전부 취소되는 작업 묶음"],
      ["ACID", "원자성·일관성·격리성·지속성"],
      ["격리 수준", "동시 트랜잭션이 서로의 변경을 보는 정도"],
      ["데드락", "서로 상대가 가진 락을 기다리며 멈춘 상태"],
      ["WAL", "Write-Ahead Log. 변경을 로그에 먼저 기록해 지속성을 보장"],
    ],
  },

  /* ---------- 3-5 N+1 문제 ---------- */
  {
    id: "n-plus-one", file: "ch3/05-n-plus-one.html",
    title: "N+1 쿼리 문제",
    summary: "목록 1번 + 항목마다 1번씩 N번. ORM의 편리함이 만드는 가장 흔한 성능 문제와 해결법",
    analogy: {
      icon: "🛒", title: "장보기 심부름",
      text: [
        "\"반찬 10가지 사 와\"라는 부탁에 마트를 <b>10번 왕복</b>하는 사람과, 목록을 들고 <b>한 번에</b> 다 사 오는 사람이 있어요.",
        "N+1 문제는 첫 번째 사람이에요. 한 번 다녀오는 시간(쿼리 왕복)은 짧아도 횟수가 쌓이면 엄청 느려져요.",
      ],
    },
    scene: {
      nodes: [
        { id: "view", icon: "🐍", label: "주문 목록 뷰", x: 100, y: 175, size: 56 },
        { id: "db", icon: "🗄️", label: "DB", x: 650, y: 175, size: 56 },
        { id: "cnt", kind: "box", label: "쿼리 수: 1 + 50 = 51", x: 250, y: 300, w: 300, h: 40, color: "red", hidden: true },
        { id: "fix", kind: "box", label: "select_related('customer') → 쿼리 1개 (JOIN)", x: 180, y: 30, w: 440, h: 40, color: "green", hidden: true },
      ],
      links: [{ from: "view", to: "db" }],
    },
    steps: [
      { title: "목록을 가져온다 (1번)", text: "<code>orders = Order.objects.all()[:50]</code> → 주문 50건을 가져오는 쿼리 <b>1번</b>.",
        do: [{ move: { path: "view db", label: "SELECT orders", color: "blue" } }] },
      { title: "항목마다 관계를 읽는다 (N번)", text: "템플릿이나 시리얼라이저에서 <code>order.customer.name</code>을 읽을 때마다 고객을 가져오는 쿼리가 <b>하나씩</b> 나가요. 50건이면 50번.",
        do: [{ move: [{ path: "view db", label: "customer 1", color: "red" }, { path: "view db", label: "customer 2", color: "red", delay: 300 }, { path: "view db", label: "customer 3", color: "red", delay: 600 }, { path: "view db", label: "… 50", color: "red", delay: 900 }] }] },
      { title: "합계 51번 왕복", text: "쿼리 하나는 1ms라도 <b>왕복 51번</b>이면 수십~수백 ms가 돼요. 데이터가 늘면 그만큼 선형으로 느려져요. 개발 데이터 5건일 땐 안 보이다가 운영에서 터지는 전형적인 문제예요.",
        do: [{ show: "cnt" }, { hl: "cnt" }] },
      { title: "해결 ① select_related (JOIN)", text: "ForeignKey·OneToOne처럼 <b>하나</b>를 가리키는 관계는 <b>select_related</b>로 JOIN해서 <b>한 번에</b> 가져와요.",
        do: [{ hide: "cnt" }, { show: "fix" }, { hl: "fix" }, { move: { path: "view db", label: "SELECT … JOIN customers", color: "green" } }] },
      { title: "해결 ② prefetch_related (IN)", text: "역방향 FK·ManyToMany처럼 <b>여러 개</b>인 관계는 <b>prefetch_related</b>로 '주문 목록 1번 + 관련 항목 전체 1번(WHERE order_id IN …)'으로 묶어요. 총 2번.",
        do: [{ text: { fix: "prefetch_related('items') → 쿼리 2개 (IN)" } }, { move: [{ path: "view db", label: "orders", color: "green" }, { path: "view db", label: "items WHERE IN (…)", color: "green", delay: 600 }] }] },
    ],
    explain: [
      "<b>N+1 문제(N plus one problem)</b>는 목록 조회 1번 후, 목록의 각 항목(N개)에 대해 관련 데이터를 따로 조회해 총 N+1번 쿼리가 나가는 현상이에요. ORM의 <b>지연 로딩(lazy loading)</b>이 관계를 접근할 때마다 쿼리를 날리기 때문에 생겨요. 모든 ORM(Django, Rails, Hibernate, Eloquent, Prisma)에서 공통으로 나타나요.",
      "해결 방법: ① <b>즉시 로딩(eager loading)</b>: Django <code>select_related</code>(JOIN, 단일 관계), <code>prefetch_related</code>(IN 쿼리, 다중 관계), <code>Prefetch(queryset=…)</code>로 조건·정렬 지정 ② 필요한 값만 <code>values()</code>·<code>annotate()</code>로 집계해서 가져오기(예: 주문별 항목 수를 Count로) ③ DRF 시리얼라이저 중첩 시 ViewSet의 <code>get_queryset()</code>에서 미리 로딩.",
      "찾는 방법: 개발 중에는 <b>django-debug-toolbar</b>(SQL 패널의 중복 쿼리 표시), 테스트에서는 <code>assertNumQueries()</code>로 쿼리 수를 고정하고, 운영에서는 <b>APM</b>(Datadog, Sentry Performance)이 'N+1 쿼리' 패턴을 자동 탐지해요. 반대로 과한 JOIN·prefetch도 메모리를 많이 쓰니 필요한 관계만 로딩해요.",
    ],
    points: [
      "N+1 = <b>목록 1번 + 항목마다 N번</b> (지연 로딩 때문)",
      "단일 관계(FK) = <b>select_related</b> (JOIN, 1번)",
      "다중 관계(역FK·M2M) = <b>prefetch_related</b> (IN, 2번)",
      "<b>debug-toolbar · assertNumQueries · APM</b>으로 찾기",
    ],
    practice: [
      { tag: "DRF", text: "OrderSerializer가 customer.name과 items를 포함한다면 ViewSet에서 queryset = Order.objects.select_related('customer').prefetch_related('items__product')로 지정하세요. 테스트에 with self.assertNumQueries(3): self.client.get('/api/orders/')를 두면 누군가 필드를 추가해 N+1이 생겨도 CI가 잡아 줘요." },
      { tag: "React", text: "프론트에서 목록을 받은 뒤 항목마다 상세 API를 따로 부르는 것도 같은 N+1이에요(HTTP 버전). 목록 API가 필요한 필드를 함께 주거나, 일괄 조회 API(?ids=1,2,3)를 만들어 해결해요." },
    ],
    tables: [{
      title: "Django 즉시 로딩 비교",
      head: ["", "select_related", "prefetch_related"],
      rows: [
        ["대상 관계", "ForeignKey, OneToOne (정방향)", "역방향 FK, ManyToMany, GenericRelation"],
        ["SQL", "JOIN 1번", "본 쿼리 + IN 쿼리 (관계마다 1번)"],
        ["결합 위치", "DB", "Python (메모리)"],
        ["주의", "JOIN이 많으면 행이 커짐", "관련 항목이 매우 많으면 메모리"],
      ],
    }],
    terms: [
      ["N+1 문제", "목록 1번 + 항목별 N번 쿼리가 나가는 성능 문제"],
      ["지연 로딩", "관계 데이터를 실제로 접근할 때 조회하는 방식"],
      ["즉시 로딩", "관계 데이터를 미리 함께 조회하는 방식"],
      ["select_related", "JOIN으로 단일 관계를 함께 가져오는 Django 메서드"],
      ["prefetch_related", "별도 IN 쿼리로 다중 관계를 가져오는 Django 메서드"],
    ],
  },

  /* ---------- 3-6 정규화 ---------- */
  {
    id: "normalization", file: "ch3/06-normalization.html",
    title: "데이터베이스 정규화",
    summary: "같은 사실은 한 곳에만. 중복을 없애 수정·삽입·삭제 이상을 막는 테이블 설계 원칙, 그리고 의도적 비정규화",
    analogy: {
      icon: "📇", title: "주소록 관리",
      text: [
        "친구 주소를 단톡방 공지·명함·수첩 세 곳에 적어 두면, 이사했을 때 <b>한 곳만 고치고 나머지를 잊어요</b>. 어느 게 맞는 주소인지 모르게 되죠.",
        "정규화는 <b>주소는 주소록 한 곳에만</b> 적고, 다른 곳에선 '주소록의 김철수'를 가리키게 하는 거예요.",
      ],
    },
    scene: {
      nodes: [
        { id: "bad", kind: "box", label: "orders: id · 고객명 · 고객이메일 · 상품1, 상품2, … · 가격", x: 60, y: 30, w: 680, h: 44, color: "red" },
        { id: "t1", kind: "box", label: "customers (id, name, email)", x: 30, y: 200, w: 230, h: 44, color: "blue", hidden: true },
        { id: "t2", kind: "box", label: "orders (id, customer_id)", x: 290, y: 200, w: 220, h: 44, color: "green", hidden: true },
        { id: "t3", kind: "box", label: "order_items (order_id, product_id, qty)", x: 250, y: 290, w: 370, h: 44, color: "orange", hidden: true },
        { id: "t4", kind: "box", label: "products (id, name, price)", x: 540, y: 200, w: 230, h: 44, color: "purple", hidden: true },
      ],
      links: [
        { id: "a", from: "t2", to: "t1", hidden: true }, { id: "b", from: "t3", to: "t2", hidden: true }, { id: "c", from: "t3", to: "t4", hidden: true },
        { id: "s", from: "bad", to: "t2", dashed: true, hidden: true },
      ],
    },
    steps: [
      { title: "정규화 전: 한 테이블에 다 넣기", text: "주문 테이블에 고객 이름·이메일·상품 목록을 다 넣었어요. 간단해 보이지만 <b>고객 이메일이 주문 수만큼 중복</b>되고, 상품이 여러 개면 한 칸에 여러 값이 들어가요.",
        do: [{ hl: "bad" }] },
      { title: "이상 현상", text: "<b>수정 이상</b>: 이메일을 바꾸려면 모든 주문 행을 고쳐야 하고 하나라도 놓치면 불일치. <b>삽입 이상</b>: 주문이 없는 고객은 저장할 곳이 없음. <b>삭제 이상</b>: 마지막 주문을 지우면 고객 정보도 사라짐.",
        do: [{ note: { id: "n1", x: 400, y: 100, text: "수정 이상 · 삽입 이상 · 삭제 이상", color: "red" } }] },
      { title: "1NF: 한 칸에 하나의 값", text: "<b>제1정규형</b>: 각 칸에는 원자적인 값 하나만. '상품1, 상품2' 같은 목록은 <b>order_items</b> 테이블의 여러 행으로 분리해요.",
        do: [{ clearNotes: true }, { show: "s t2 t3 b" }] },
      { title: "2NF·3NF: 각 사실은 자기 테이블에", text: "고객 이름·이메일은 주문이 아니라 <b>고객</b>에 속한 사실이니 customers로, 상품 이름·가격은 products로 옮겨요. 이제 이메일은 <b>한 곳</b>에만 있어요. 이것이 보통 목표로 하는 <b>제3정규형</b>이에요.",
        do: [{ show: "t1 t4 a c" }, { hide: "s" }, { hl: "t1 t2 t3 t4" }] },
      { title: "의도적 비정규화", text: "정규화하면 조회 때 JOIN이 늘어요. 읽기 성능이 중요하면 <b>의도적으로 중복</b>을 두기도 해요. 예: 주문 당시 가격을 order_items.unit_price에 저장(가격이 바뀌어도 주문 금액은 보존), 댓글 수 캐시 열. 단, 중복을 <b>누가 갱신하는지</b> 정해 둬야 해요.",
        do: [{ text: { t3: "order_items (order_id, product_id, qty, unit_price)" } }, { hl: "t3" }] },
    ],
    explain: [
      "<b>정규화(Database Normalization)</b>는 데이터 중복을 줄이고 이상 현상(수정·삽입·삭제 이상)을 막기 위해 테이블을 나누는 설계 과정이에요. 단계: <b>1NF</b>(원자값, 반복 그룹 제거) → <b>2NF</b>(복합 키의 일부에만 종속된 열 분리, 부분 함수 종속 제거) → <b>3NF</b>(키가 아닌 열에 종속된 열 분리, 이행 종속 제거) → <b>BCNF</b>(모든 결정자가 후보 키). 실무에서는 보통 <b>3NF</b>를 기본 목표로 해요.",
      "한 줄 요약: \"모든 열은 <b>키에, 키 전체에, 오직 키에만</b> 의존해야 한다.\" 판단 질문: 이 값이 바뀌면 몇 군데를 고쳐야 하나? 1곳이 아니라면 분리 후보예요.",
      "<b>비정규화(Denormalization)</b>는 성능을 위해 일부러 중복을 허용하는 거예요. 정당한 경우: 과거 시점 값 보존(주문 시점 가격·주소 스냅숏), 자주 쓰는 집계 캐시(좋아요 수), 리포트·분석용 테이블(데이터 웨어하우스의 스타 스키마), 검색 인덱스. 원칙은 <b>먼저 정규화하고, 측정한 뒤 필요한 곳만 비정규화</b>, 그리고 동기화 방법(트리거, 시그널, 배치)을 명확히 하는 거예요.",
    ],
    points: [
      "정규화 = <b>같은 사실은 한 곳에만</b> → 이상 현상 방지",
      "<b>1NF</b> 원자값 · <b>2NF</b> 부분 종속 제거 · <b>3NF</b> 이행 종속 제거",
      "\"키에, 키 전체에, 오직 키에만 의존\"",
      "<b>비정규화</b>는 측정 후 의도적으로 (주문 시점 가격 등)",
    ],
    practice: [
      { tag: "Django", text: "OrderItem에 unit_price = DecimalField를 두고 주문 생성 시 product.price를 복사하세요. 나중에 상품 가격이 바뀌어도 과거 주문 금액·영수증이 변하지 않아요. 배송지도 같은 이유로 주문 시점 스냅숏을 저장하는 게 일반적이에요." },
      { tag: "설계", text: "PM으로 요건을 볼 때 '이 값은 과거 시점 그대로여야 하나, 항상 최신이어야 하나?'를 물어보세요. 그 답이 정규화(참조)와 비정규화(복사)를 결정해요." },
    ],
    tables: [{
      title: "정규형 요약",
      head: ["정규형", "조건", "예시 위반"],
      rows: [
        ["1NF", "한 칸에 원자값 하나, 반복 그룹 없음", "products = '펜, 노트, 지우개'"],
        ["2NF", "1NF + 복합 키의 일부에만 종속된 열 없음", "(order_id, product_id) 키에 product_name"],
        ["3NF", "2NF + 키가 아닌 열에 종속된 열 없음", "orders에 customer_id와 customer_email"],
        ["BCNF", "모든 결정자가 후보 키", "드문 예외 케이스"],
      ],
    }],
    terms: [
      ["정규화", "중복을 줄이도록 테이블을 분리하는 설계"],
      ["이상 현상", "중복 때문에 생기는 수정·삽입·삭제 문제"],
      ["함수 종속", "어떤 열 값이 정해지면 다른 열 값이 정해지는 관계"],
      ["비정규화", "성능을 위해 의도적으로 중복을 허용하는 것"],
    ],
  },

  /* ---------- 3-7 인덱스 ---------- */
  {
    id: "indexes", file: "ch3/07-indexes.html",
    title: "데이터베이스 인덱스",
    summary: "책 뒤의 색인처럼, 전체를 훑지 않고 원하는 행으로 바로 간다. 읽기는 빨라지고 쓰기는 조금 느려진다",
    analogy: {
      icon: "📖", title: "책의 찾아보기(색인)",
      text: [
        "500쪽짜리 책에서 'TCP'가 나오는 곳을 찾을 때, 첫 쪽부터 다 읽으면(<b>전체 스캔</b>) 오래 걸려요. 뒤의 <b>찾아보기</b>를 보면 '213쪽'으로 바로 가요.",
        "대신 책에 내용을 추가할 때마다 찾아보기도 <b>같이 고쳐야</b> 해요. 색인이 너무 많으면 책 만들기가 느려지죠.",
      ],
    },
    scene: {
      nodes: [
        { id: "q", kind: "box", label: "SELECT * FROM users WHERE email = 'kim@…'", x: 30, y: 20, w: 420, h: 40, color: "blue" },
        { id: "tbl", kind: "box", label: "users 테이블 (100만 행)", x: 520, y: 20, w: 250, h: 40, color: "gray" },
        { id: "root", kind: "box", label: "B-tree 루트: a … m … z", x: 260, y: 120, w: 280, h: 40, color: "green", hidden: true },
        { id: "br1", kind: "box", label: "a ~ k", x: 150, y: 210, w: 140, h: 36, color: "green", hidden: true },
        { id: "br2", kind: "box", label: "k ~ z", x: 510, y: 210, w: 140, h: 36, color: "green", hidden: true },
        { id: "leaf", kind: "box", label: "kim@… → 행 위치 #48213", x: 130, y: 295, w: 260, h: 40, color: "orange", hidden: true },
      ],
      links: [
        { id: "k1", from: "root", to: "br1", hidden: true }, { id: "k2", from: "root", to: "br2", hidden: true },
        { id: "k3", from: "br1", to: "leaf", hidden: true }, { id: "k4", from: "leaf", to: "tbl", dashed: true, hidden: true },
      ],
    },
    steps: [
      { title: "인덱스가 없으면: 전체 스캔", text: "email로 찾을 때 인덱스가 없으면 DB는 100만 행을 <b>처음부터 끝까지</b> 읽어요(Seq Scan). 데이터가 늘수록 비례해서 느려져요.",
        do: [{ move: { path: "q tbl", label: "1행… 2행… 100만 행", color: "red", dur: 3000 } }] },
      { title: "B-tree 인덱스", text: "<code>CREATE INDEX ON users(email)</code>를 만들면 email 값이 <b>정렬된 트리</b>로 저장돼요. 루트 → 가지 → 잎으로 몇 단계만 내려가면 돼요. 100만 행도 보통 <b>3~4단계</b>예요.",
        do: [{ show: "root br1 br2 leaf k1 k2 k3" }, { move: { path: "root br1 leaf", label: "k? → a~k → kim", color: "green" } }] },
      { title: "잎에서 행으로", text: "잎에는 값과 <b>행의 위치</b>가 있어서 해당 행만 읽어요(Index Scan). 필요한 열이 전부 인덱스에 있으면 테이블을 아예 안 읽어요(Index Only Scan, 커버링 인덱스).",
        do: [{ show: "k4" }, { move: { path: "leaf tbl", label: "#48213만 읽기", color: "orange" } }] },
      { title: "복합 인덱스와 순서", text: "<code>(customer_id, created_at)</code> 복합 인덱스는 'customer_id로 찾고 created_at으로 정렬'에 강해요. 단 <b>왼쪽 열부터</b> 써야 해요. created_at만으로 찾으면 이 인덱스를 잘 못 써요.",
        do: [{ note: { id: "n1", x: 650, y: 255, text: "왼쪽 열부터\n(leftmost prefix)", color: "purple" } }] },
      { title: "비용과 확인 방법", text: "인덱스는 <b>쓰기(INSERT·UPDATE)마다 갱신</b>되고 디스크를 차지해요. 그래서 '자주 찾는 조건'에만 만들어요. <b>EXPLAIN ANALYZE</b>로 Seq Scan인지 Index Scan인지, 실제 시간이 얼마인지 확인해요.",
        do: [{ clearNotes: true }, { note: { id: "n2", x: 650, y: 255, text: "읽기 ↑ · 쓰기 ↓\nEXPLAIN으로 확인", color: "orange" } }] },
    ],
    explain: [
      "<b>인덱스(Database Indexes)</b>는 특정 열의 값으로 행을 빠르게 찾기 위한 별도의 자료 구조예요. 가장 흔한 <b>B-tree</b>는 정렬된 균형 트리라 등호(=), 범위(<, BETWEEN), 정렬(ORDER BY), 접두사 LIKE 'abc%'에 강해요. 그 밖에 <b>Hash</b>(등호만), PostgreSQL의 <b>GIN</b>(JSONB·배열·전문 검색), <b>GiST</b>(지도·범위), <b>BRIN</b>(시간순 대용량), 벡터 인덱스(HNSW, pgvector)가 있어요.",
      "설계 원칙: ① WHERE·JOIN·ORDER BY에 자주 쓰이는 열 ② <b>선택도</b>가 높은 열(값의 종류가 많을수록 효과적, 성별 같은 열은 효과 적음) ③ 복합 인덱스는 <b>등호 조건 열을 앞에, 범위·정렬 열을 뒤에</b> ④ PK와 UNIQUE 제약은 자동으로 인덱스가 생김 ⑤ PostgreSQL은 FK 열에 인덱스를 자동으로 만들지 않음(Django는 ForeignKey에 db_index=True가 기본이라 만들어 줘요) ⑥ 부분 인덱스(WHERE status='active')·표현식 인덱스(LOWER(email))로 더 작고 정확하게.",
      "인덱스가 안 타는 흔한 이유: 열에 함수 적용(WHERE LOWER(email) = … → 표현식 인덱스 필요), 앞쪽 와일드카드(LIKE '%abc'), 타입 불일치, 복합 인덱스의 왼쪽 열 누락, 통계가 오래됨(ANALYZE), 데이터가 적어 전체 스캔이 더 빠른 경우. 운영 중 큰 테이블에 인덱스를 추가할 때는 PostgreSQL의 <code>CREATE INDEX CONCURRENTLY</code>로 쓰기 잠금을 피해요.",
    ],
    points: [
      "인덱스 = <b>정렬된 색인</b>, 전체 스캔 대신 몇 단계로 찾기",
      "기본은 <b>B-tree</b> (=, 범위, 정렬), JSONB·전문 검색은 <b>GIN</b>",
      "복합 인덱스는 <b>왼쪽 열부터</b>, 등호 열을 앞에",
      "읽기 ↑ · <b>쓰기 비용</b> ↑ → 자주 찾는 조건에만",
      "<b>EXPLAIN ANALYZE</b>로 확인, 운영 추가는 <b>CONCURRENTLY</b>",
    ],
    practice: [
      { tag: "Django", text: "class Meta: indexes = [models.Index(fields=['customer', '-created_at']), models.Index(fields=['status'], condition=Q(status='pending'), name='pending_idx')]처럼 복합·부분 인덱스를 모델에 선언하세요. 대형 테이블엔 django.contrib.postgres.operations.AddIndexConcurrently 마이그레이션을 써요." },
      { tag: "AWS", text: "RDS Performance Insights나 PostgreSQL의 pg_stat_statements로 '총 시간이 가장 긴 쿼리'를 찾고, 그 쿼리를 EXPLAIN ANALYZE해서 Seq Scan이 보이면 인덱스 후보예요(챕터 4 성능 분석)." },
    ],
    tables: [{
      title: "인덱스 종류 (PostgreSQL 기준)",
      head: ["종류", "잘하는 것", "예"],
      rows: [
        ["B-tree (기본)", "=, <, >, BETWEEN, ORDER BY, LIKE 'abc%'", "email, created_at"],
        ["Hash", "= 만", "긴 토큰 값 등호 비교"],
        ["GIN", "JSONB 키, 배열 포함, 전문 검색", "tags @> '{python}'"],
        ["GiST", "지리 공간, 범위 겹침", "PostGIS 위치 검색"],
        ["BRIN", "시간순으로 쌓이는 대용량", "로그 테이블의 created_at"],
        ["HNSW / IVFFlat (pgvector)", "벡터 유사도 (챕터 14)", "임베딩 검색"],
      ],
    }],
    terms: [
      ["인덱스", "열 값으로 행을 빠르게 찾기 위한 자료 구조"],
      ["B-tree", "정렬된 균형 트리, 기본 인덱스 구조"],
      ["Seq Scan / Index Scan", "전체 스캔 / 인덱스를 이용한 스캔"],
      ["복합 인덱스", "여러 열을 묶어 만든 인덱스"],
      ["커버링 인덱스", "필요한 열이 모두 인덱스에 있어 테이블을 안 읽는 경우"],
      ["EXPLAIN ANALYZE", "쿼리 실행 계획과 실제 소요 시간을 보여 주는 명령"],
    ],
  },
];
