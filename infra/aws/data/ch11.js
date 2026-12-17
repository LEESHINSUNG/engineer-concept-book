/* 챕터 11. RDS와 ElastiCache */
window.BOOK.chapters.find((c) => c.id === "ch11").concepts = [
  /* ---------- 11-1 RDS ---------- */
  {
    id: "rds", file: "ch11/01-rds.html",
    title: "Amazon RDS",
    summary: "RDS는 MySQL·PostgreSQL 같은 관계형 DB를 관리형으로 제공한다. 설치·패치·백업·장애 조치·모니터링을 AWS가 맡고, 우리는 스키마와 쿼리에 집중한다",
    analogy: {
      icon: "🏨", title: "호텔식 장기 숙박",
      text: [
        "집을 직접 사면 <b>수리·청소·보안</b>을 다 해야 하지만, 호텔 장기 숙박은 그걸 호텔이 해 줘요. 나는 <b>방 안 생활(데이터)</b>에만 신경 써요.",
        "대신 <b>건물 구조(OS)</b>는 마음대로 고칠 수 없어요. RDS도 DB 서버의 OS에 들어갈 수는 없어요.",
      ],
    },
    scene: {
      nodes: [
        { id: "app", kind: "box", label: "Django 앱 (프라이빗 서브넷)", x: 30, y: 140, w: 210, h: 56, color: "blue" },
        { id: "rds", kind: "zone", label: "Amazon RDS", x: 290, y: 20, w: 280, h: 320, color: "green" },
        { id: "eng", kind: "box", label: "엔진: PostgreSQL · MySQL · …", x: 310, y: 60, w: 240, h: 42, color: "green" },
        { id: "aws1", kind: "box", label: "설치 · 패치 · 백업", x: 310, y: 120, w: 240, h: 42, color: "orange" },
        { id: "aws2", kind: "box", label: "Multi-AZ 장애 조치", x: 310, y: 180, w: 240, h: 42, color: "orange" },
        { id: "aws3", kind: "box", label: "읽기 복제본 · 모니터링", x: 310, y: 240, w: 240, h: 42, color: "orange" },
        { id: "me", kind: "box", label: "우리 몫: 스키마·쿼리", x: 600, y: 120, w: 170, h: 100, color: "purple", hidden: true },
        { id: "aur", kind: "box", label: "Aurora: 고성능 엔진", x: 600, y: 250, w: 170, h: 70, color: "blue", hidden: true },
      ],
      links: [{ from: "app", to: "eng" }],
    },
    steps: [
      { title: "관리형 관계형 DB", text: "RDS는 <b>MySQL·PostgreSQL·MariaDB·Oracle·SQL Server</b> 등을 제공해요. 앱은 일반 DB처럼 엔드포인트로 접속해요.",
        do: [{ move: { path: "app eng", label: "5432", color: "blue" } }] },
      { title: "AWS가 하는 일", text: "<b>설치, OS·엔진 패치, 자동 백업, 스토리지 확장</b>을 AWS가 해요. 유지 관리 기간에 패치가 적용돼요.",
        do: [{ hl: "aws1" }] },
      { title: "고가용성·확장", text: "<b>Multi-AZ</b>로 다른 AZ에 대기 DB를 두고 자동 장애 조치, <b>읽기 복제본</b>으로 읽기 부하를 나눠요.",
        do: [{ hl: "aws2 aws3" }] },
      { title: "우리 몫", text: "<b>스키마 설계, 쿼리·인덱스 튜닝, DB 사용자 권한, 보안 그룹, 파라미터</b>는 여전히 우리가 해요. OS 접속은 안 돼요.",
        do: [{ show: "me" }, { hl: "me" }] },
      { title: "Aurora", text: "<b>Aurora</b>는 MySQL·PostgreSQL과 호환되는 AWS 자체 엔진으로, 분산 스토리지 기반의 고성능·고가용성 옵션이에요.",
        do: [{ show: "aur" }, { hl: "aur" }] },
    ],
    explain: [
      "<b>Amazon RDS(Relational Database Service)</b>는 관계형 데이터베이스를 클라우드에서 쉽게 설정·운영·확장하게 해 주는 관리형 서비스예요. 지원 엔진은 <b>MySQL, PostgreSQL, MariaDB, Oracle, Microsoft SQL Server, Db2</b>, 그리고 AWS가 만든 MySQL·PostgreSQL 호환 엔진 <b>Amazon Aurora</b>예요. EC2에 DB를 직접 설치하는 것과 비교해 하드웨어 준비, DB 설치, OS·엔진 패치, 백업, 장애 감지·복구, 스토리지 확장 같은 '차별화되지 않는 작업'을 AWS가 맡아요(공동 책임 모델, 챕터 1).",
      "<b>주요 기능</b>: (1) <b>자동 백업과 시점 복구</b>(11-4), (2) <b>Multi-AZ 배포</b> — 다른 AZ에 동기 복제된 대기 인스턴스를 두고 장애·유지 관리 시 자동 장애 조치, (3) <b>읽기 복제본</b> — 비동기 복제로 읽기 확장, 다른 리전에도 가능, (4) <b>스토리지 자동 확장</b>, (5) <b>암호화</b> — KMS로 저장 데이터·백업 암호화, SSL/TLS 연결, (6) <b>모니터링</b> — CloudWatch 지표, 확장 모니터링(OS 지표), Performance Insights·Database Insights(쿼리 부하 분석), (7) <b>RDS Proxy</b> — 연결 풀링으로 Lambda처럼 연결이 많은 워크로드 지원, (8) IAM DB 인증·Secrets Manager 비밀번호 관리.",
      "<b>제약과 선택 기준</b>: RDS 인스턴스의 OS에 SSH로 접속하거나 슈퍼유저 권한을 완전히 가질 수 없고, 지원하지 않는 확장·설정은 쓸 수 없어요(필요하면 RDS Custom이나 EC2 자체 설치). 일반적인 웹 서비스 DB라면 RDS가 운영 부담·안정성 면에서 가장 무난한 선택이고, 트래픽이 크고 고가용성이 중요하면 Aurora, 키-값 위주의 대규모 접근이면 DynamoDB(챕터 12)를 검토해요. RDS는 항상 <b>프라이빗 서브넷</b>(DB 서브넷 그룹)에 두고, 보안 그룹으로 앱 서버에서만 접근하게 해요.",
    ],
    points: [
      "RDS = <b>관리형 관계형 DB</b> (MySQL·PostgreSQL·… · Aurora)",
      "AWS: <b>설치 · 패치 · 백업 · 장애 조치 · 확장</b>",
      "<b>Multi-AZ</b>(가용성) · <b>읽기 복제본</b>(읽기 확장)",
      "우리: <b>스키마 · 쿼리 · 권한 · 보안 그룹</b>, OS 접속 불가",
      "<b>프라이빗 서브넷</b> + SG 참조로 접근 제한",
    ],
    practice: [
      { tag: "Django", text: "Django DATABASES의 HOST에 RDS 엔드포인트를 넣고, 비밀번호는 Secrets Manager(RDS 관리형 비밀)에서 읽어 오세요. CONN_MAX_AGE로 연결을 재사용하면 요청마다 새 연결을 맺는 비용이 줄고, 연결 수가 많다면 RDS Proxy를 앞에 둬요." },
      { tag: "AWS", text: "RDS 콘솔의 'Performance Insights(또는 Database Insights)'를 켜 두면 어떤 SQL이 DB 부하를 가장 많이 차지하는지 바로 보여요. 느린 화면 원인을 찾을 때 Django Debug Toolbar와 함께 쓰면 효과적이에요." },
    ],
    tables: [{
      title: "EC2에 직접 설치 vs RDS",
      head: ["작업", "EC2 + 직접 설치", "RDS"],
      rows: [
        ["DB 설치·OS 패치", "직접", "AWS"],
        ["백업·시점 복구", "직접 구성", "자동"],
        ["장애 조치", "직접 구성", "Multi-AZ 자동"],
        ["OS 접근·자유도", "완전", "불가 (제한된 설정)"],
        ["스키마·쿼리·인덱스", "직접", "직접"],
      ],
    }],
    terms: [
      ["RDS", "AWS의 관리형 관계형 데이터베이스 서비스"],
      ["Aurora", "MySQL·PostgreSQL 호환 AWS 자체 DB 엔진"],
      ["Multi-AZ", "다른 AZ에 대기 DB를 두는 고가용성 구성"],
      ["읽기 복제본", "비동기 복제로 읽기를 분산하는 DB 사본"],
      ["RDS Proxy", "DB 연결을 풀링하는 관리형 프록시"],
    ],
  },

  /* ---------- 11-2 DB 인스턴스 ---------- */
  {
    id: "db-instances", file: "ch11/02-db-instances.html",
    title: "DB 인스턴스",
    summary: "DB 인스턴스는 RDS의 기본 단위인 격리된 DB 환경이다. 인스턴스 클래스, 서브넷 그룹, 파라미터 그룹, Multi-AZ, 읽기 복제본으로 구성한다",
    analogy: {
      icon: "🏢", title: "본점·대기 점포·분점",
      text: [
        "<b>본점(기본 인스턴스)</b>이 모든 주문을 받고, 옆 동네에 <b>똑같이 준비된 대기 점포(Multi-AZ 대기)</b>가 있어 본점이 문을 닫으면 바로 영업을 이어 가요.",
        "손님이 많으면 메뉴 조회만 하는 <b>분점(읽기 복제본)</b>을 열어 본점의 부담을 덜어요.",
      ],
    },
    scene: {
      nodes: [
        { id: "app", kind: "box", label: "앱", x: 30, y: 150, w: 110, h: 50, color: "blue" },
        { id: "ep", kind: "box", label: "엔드포인트 (DNS)", x: 180, y: 150, w: 150, h: 50, color: "purple" },
        { id: "pri", kind: "box", label: "기본 DB (AZ a) · db.m7g.large", x: 380, y: 60, w: 240, h: 50, color: "green" },
        { id: "sby", kind: "box", label: "대기 DB (AZ c) · 동기 복제", x: 380, y: 160, w: 240, h: 50, color: "orange", hidden: true },
        { id: "rr", kind: "box", label: "읽기 복제본 · 비동기", x: 380, y: 260, w: 240, h: 50, color: "blue", hidden: true },
        { id: "cfg", kind: "box", label: "서브넷 그룹 · 파라미터 그룹 · SG", x: 30, y: 40, w: 300, h: 46, color: "red", hidden: true },
      ],
      links: [{ from: "app", to: "ep" }, { from: "ep", to: "pri" }, { id: "ls", from: "pri", to: "sby", hidden: true }, { id: "lr", from: "pri", to: "rr", dashed: true, hidden: true }],
    },
    steps: [
      { title: "인스턴스 클래스", text: "<b>db.t4g·db.m7g·db.r7g</b>처럼 CPU·메모리를 정해요. DB는 메모리가 성능을 좌우해서 운영에는 M·R 계열을 많이 써요.",
        do: [{ hl: "pri" }] },
      { title: "엔드포인트", text: "앱은 IP가 아닌 <b>DNS 엔드포인트</b>로 접속해요. 장애 조치가 일어나면 엔드포인트가 새 기본 DB를 가리켜요.",
        do: [{ move: { path: "app ep pri", label: "SQL", color: "blue" } }] },
      { title: "Multi-AZ", text: "다른 AZ에 <b>동기 복제되는 대기 DB</b>를 둬요. 기본 DB 장애 시 보통 1~2분 안에 자동 전환돼요. 대기 DB는 읽기에 쓰지 않아요.",
        do: [{ show: "sby ls" }, { move: { path: "pri sby", label: "동기 복제", color: "orange" } }] },
      { title: "읽기 복제본", text: "<b>비동기 복제</b>되는 읽기 전용 사본으로 조회 부하를 나눠요. 약간의 지연(복제 지연)이 있고, 승격해 독립 DB로 쓸 수도 있어요.",
        do: [{ show: "rr lr" }, { move: { path: "pri rr", label: "비동기", color: "blue" } }] },
      { title: "구성 요소", text: "<b>DB 서브넷 그룹</b>(어느 서브넷에), <b>파라미터 그룹</b>(엔진 설정), <b>보안 그룹</b>, 유지 관리·백업 기간을 함께 정해요.",
        do: [{ show: "cfg" }, { hl: "cfg" }] },
    ],
    explain: [
      "<b>DB 인스턴스</b>는 RDS의 기본 구성 단위로, 클라우드에서 실행되는 격리된 DB 환경이에요. 하나의 인스턴스에 여러 데이터베이스(스키마)를 만들 수 있어요. 만들 때 정하는 것: (1) <b>엔진과 버전</b>, (2) <b>DB 인스턴스 클래스</b> — 범용 db.m·버스터블 db.t·메모리 최적화 db.r 계열(Graviton은 g), (3) <b>스토리지</b>(11-3), (4) <b>DB 인스턴스 식별자</b>와 마스터 사용자, (5) <b>DB 서브넷 그룹</b> — 배치할 프라이빗 서브넷 목록(2개 이상 AZ), (6) <b>보안 그룹</b>, (7) <b>파라미터 그룹</b> — 엔진 설정값(max_connections, 타임존 등), 옵션 그룹(일부 엔진의 추가 기능), (8) 백업 보존 기간·유지 관리 기간, (9) 퍼블릭 접근 여부(운영은 '아니요').",
      "<b>고가용성 — Multi-AZ</b>: (1) <b>Multi-AZ DB 인스턴스 배포</b> — 다른 AZ에 <b>동기 복제</b>되는 대기 인스턴스를 두고, 기본 인스턴스·AZ 장애나 유지 관리 시 자동으로 장애 조치(보통 1~2분). 엔드포인트 DNS가 대기 쪽으로 바뀌므로 앱은 재연결만 하면 돼요. 대기 인스턴스는 읽기 트래픽을 받지 않아요. (2) <b>Multi-AZ DB 클러스터 배포</b>(MySQL·PostgreSQL) — 읽을 수 있는 대기 인스턴스 2개를 두는 방식으로, 더 빠른 장애 조치와 읽기 확장을 함께 제공해요.",
      "<b>확장 — 읽기 복제본</b>: 기본 인스턴스의 변경을 <b>비동기</b>로 복제하는 읽기 전용 인스턴스예요. 리포트·검색처럼 무거운 조회를 분산하고, 다른 리전에 만들어 재해 복구나 해외 사용자 읽기 지연 개선에 써요. 비동기라 <b>복제 지연</b>이 생길 수 있어 '방금 쓴 데이터를 바로 읽어야 하는' 요청은 기본 인스턴스로 보내야 해요. 읽기 복제본을 <b>승격</b>하면 독립 DB가 돼요. 수직 확장(인스턴스 클래스 변경)은 짧은 중단이 있고 Multi-AZ에서는 대기부터 변경해 중단을 줄여요.",
    ],
    points: [
      "DB 인스턴스 = RDS의 <b>격리된 DB 환경</b>, <b>엔드포인트</b>로 접속",
      "클래스: <b>db.t · db.m · db.r</b> (DB는 메모리 중요)",
      "<b>서브넷 그룹 · 파라미터 그룹 · SG</b>",
      "<b>Multi-AZ</b>: 동기 대기, 자동 장애 조치 (가용성)",
      "<b>읽기 복제본</b>: 비동기, 읽기 확장 · <b>복제 지연</b> 주의",
    ],
    practice: [
      { tag: "Django", text: "읽기 복제본을 만들었다면 DATABASES에 'replica'를 추가하고 DATABASE_ROUTERS로 조회는 replica, 쓰기는 default로 보내세요. 단, 저장 직후 상세 화면으로 이동하는 흐름은 복제 지연 때문에 옛 데이터가 보일 수 있으니 그 요청만 default를 쓰게 해요." },
      { tag: "AWS", text: "운영 RDS는 '퍼블릭 액세스: 아니요'로 만들고, 로컬에서 접속해야 할 땐 Session Manager 포트 포워딩(배스천 EC2 경유)으로 터널을 여세요. DB를 인터넷에 여는 것보다 훨씬 안전해요." },
    ],
    tables: [{
      title: "Multi-AZ vs 읽기 복제본",
      head: ["", "Multi-AZ (인스턴스)", "읽기 복제본"],
      rows: [
        ["목적", "고가용성 · 장애 조치", "읽기 확장 · DR"],
        ["복제", "동기", "비동기 (지연 가능)"],
        ["읽기 트래픽", "대기는 받지 않음", "받음"],
        ["위치", "같은 리전 다른 AZ", "같은·다른 리전"],
        ["장애 시", "자동 전환", "수동 승격"],
      ],
    }],
    terms: [
      ["DB 인스턴스", "RDS에서 실행되는 격리된 DB 환경"],
      ["DB 서브넷 그룹", "RDS를 배치할 서브넷 목록"],
      ["파라미터 그룹", "DB 엔진 설정값의 묶음"],
      ["장애 조치(Failover)", "기본 DB 장애 시 대기 DB로 전환하는 것"],
      ["복제 지연", "읽기 복제본이 기본 DB보다 늦게 반영되는 시간"],
    ],
  },

  /* ---------- 11-3 스토리지 유형 ---------- */
  {
    id: "rds-storage", file: "ch11/03-rds-storage.html",
    title: "RDS 스토리지 유형: 범용 · 프로비저닝 IOPS · 마그네틱",
    summary: "RDS 스토리지는 대부분 범용 SSD(gp3), 지연에 민감한 대형 DB는 프로비저닝 IOPS SSD(io2), 마그네틱은 이전 세대로 새로 쓰지 않는다",
    analogy: {
      icon: "🛣️", title: "도로 차선",
      text: [
        "<b>일반 도로(범용 SSD)</b>는 대부분의 차가 무리 없이 다녀요. <b>전용 고속 차선(프로비저닝 IOPS)</b>은 돈을 더 내고 정해진 속도를 보장받아요.",
        "<b>옛 비포장 도로(마그네틱)</b>는 아직 남아 있지만 새로 다니지 않아요.",
      ],
    },
    scene: {
      nodes: [
        { id: "gp", kind: "box", label: "범용 SSD gp3: 기본 IOPS·처리량 + 추가 설정", x: 30, y: 40, w: 460, h: 54, color: "green" },
        { id: "io", kind: "box", label: "프로비저닝 IOPS io2: 원하는 IOPS 보장 · 저지연", x: 30, y: 130, w: 460, h: 54, color: "orange" },
        { id: "mg", kind: "box", label: "마그네틱: 이전 세대 · 신규 비권장", x: 30, y: 220, w: 460, h: 54, color: "red" },
        { id: "use1", kind: "box", label: "대부분의 웹 서비스", x: 540, y: 40, w: 230, h: 54, color: "green", hidden: true },
        { id: "use2", kind: "box", label: "IO 집약 대형 OLTP", x: 540, y: 130, w: 230, h: 54, color: "orange", hidden: true },
        { id: "auto", kind: "box", label: "스토리지 자동 확장 · 축소는 불가", x: 30, y: 295, w: 740, h: 42, color: "blue", hidden: true },
      ],
      links: [{ id: "l1", from: "gp", to: "use1", hidden: true }, { id: "l2", from: "io", to: "use2", hidden: true }],
    },
    steps: [
      { title: "범용 SSD", text: "<b>gp3</b>는 크기와 상관없이 기본 IOPS·처리량을 주고, 필요하면 IOPS·처리량을 따로 늘려요. 대부분의 DB에 이걸로 충분해요.",
        do: [{ show: "use1 l1" }, { hl: "gp use1" }] },
      { title: "gp2와의 차이", text: "이전 <b>gp2</b>는 용량에 비례해 IOPS가 정해져서, 성능을 위해 필요 없는 용량을 늘리기도 했어요. gp3는 이 둘을 분리했어요.",
        do: [{ hl: "gp" }] },
      { title: "프로비저닝 IOPS", text: "<b>io1·io2</b>는 원하는 IOPS를 <b>프로비저닝해 일관되게 보장</b>받아요. 지연에 민감하고 IO가 많은 대형 OLTP DB용이에요.",
        do: [{ show: "use2 l2" }, { hl: "io use2" }] },
      { title: "마그네틱", text: "<b>마그네틱</b>은 하위 호환용 이전 세대 HDD 스토리지예요. 용량·성능 한계가 있어 새 DB에는 쓰지 않아요.",
        do: [{ hl: "mg" }] },
      { title: "용량 관리", text: "<b>스토리지 자동 확장</b>으로 여유 공간이 부족하면 자동으로 늘려요. 단, RDS 스토리지는 <b>줄일 수 없어요</b>.",
        do: [{ show: "auto" }, { hl: "auto" }] },
    ],
    explain: [
      "RDS 스토리지는 EBS 기반이며 세 가지 유형이 있어요. (1) <b>범용 SSD(General Purpose)</b> — <b>gp3</b>와 이전 세대 gp2. gp3는 저장 용량과 무관하게 기본 IOPS와 처리량(엔진·용량 구간에 따라 다름)을 제공하고, 일정 용량 이상에서는 IOPS·처리량을 추가로 프로비저닝할 수 있어 비용 대비 효율이 좋아요. gp2는 GB당 일정 IOPS(용량에 비례) + 작은 볼륨의 버스트 크레딧 방식이라, 성능을 얻으려고 용량을 과하게 늘리는 일이 생겼어요. 개발·테스트부터 중간 규모 운영 DB까지 대부분 범용 SSD로 충분해요.",
      "(2) <b>프로비저닝 IOPS SSD(Provisioned IOPS)</b> — <b>io1</b>, <b>io2 Block Express</b>. 필요한 IOPS를 직접 지정해 <b>일관된 높은 IO 성능과 낮은 지연</b>을 보장받아요. 트랜잭션이 많은 대형 OLTP, 지연에 민감한 핵심 업무 DB에 써요. io2는 더 높은 내구성과 지연 성능을 제공해요. 비싸므로 CloudWatch의 ReadIOPS·WriteIOPS·DiskQueueDepth·지연 지표로 실제 IO 병목이 확인될 때 선택해요. (3) <b>마그네틱(Magnetic, standard)</b> — 하위 호환을 위한 이전 세대 HDD 기반 스토리지로, 최대 용량·IOPS가 낮고 새 기능을 지원하지 않아 AWS도 신규 사용을 권장하지 않아요.",
      "<b>용량 관리</b>: (1) <b>스토리지 자동 확장</b>을 켜면 여유 공간이 일정 비율 아래로 떨어질 때 최대 한도까지 자동으로 늘어나요 — 디스크 가득 참으로 인한 장애를 막는 기본 설정이에요. (2) RDS 스토리지는 <b>늘릴 수는 있어도 줄일 수 없어요</b>(줄이려면 새 인스턴스로 데이터 이전). (3) 스토리지 변경 후 일정 시간(약 6시간) 동안 다시 변경할 수 없는 제약이 있어요. (4) FreeStorageSpace 지표에 경보를 걸어 두세요. Aurora는 스토리지가 사용량에 따라 자동으로 늘고 줄어드는 별도 구조라 이 선택이 필요 없어요.",
    ],
    points: [
      "<b>범용 SSD gp3</b>: 기본 선택, IOPS·처리량 별도 설정",
      "<b>gp2</b>: 용량 비례 IOPS (이전 세대)",
      "<b>프로비저닝 IOPS io1·io2</b>: 보장된 IOPS·저지연, 대형 OLTP",
      "<b>마그네틱</b>: 이전 세대, 신규 비권장",
      "<b>스토리지 자동 확장</b>, 축소 불가",
    ],
    practice: [
      { tag: "AWS", text: "gp2로 만든 오래된 RDS가 있다면 gp3로 변경을 검토하세요. 같은 성능을 더 낮은 비용으로 얻는 경우가 많고, 변경은 온라인으로 진행돼요(변경 중 성능 영향이 있을 수 있어 트래픽이 적은 시간에)." },
      { tag: "Django", text: "대량 데이터 마이그레이션이나 인덱스 생성 전에는 CloudWatch에서 FreeStorageSpace를 확인하세요. 인덱스 생성과 임시 테이블이 일시적으로 큰 공간을 쓰는데, 자동 확장이 꺼져 있으면 디스크가 가득 차 DB가 멈출 수 있어요." },
    ],
    tables: [{
      title: "RDS 스토리지 유형 비교",
      head: ["유형", "성능 결정", "적합한 경우"],
      rows: [
        ["범용 SSD gp3", "기본값 + 별도 IOPS·처리량 설정", "대부분의 워크로드"],
        ["범용 SSD gp2", "용량에 비례 + 버스트", "기존 인스턴스 (이전 세대)"],
        ["프로비저닝 IOPS io1·io2", "지정한 IOPS 보장", "IO 집약 대형 OLTP"],
        ["마그네틱", "낮고 고정", "하위 호환만 (신규 비권장)"],
      ],
    }],
    terms: [
      ["IOPS", "초당 입출력 작업 수"],
      ["범용 SSD", "균형 잡힌 가격·성능의 기본 SSD 스토리지"],
      ["프로비저닝 IOPS", "원하는 IOPS를 지정해 보장받는 스토리지"],
      ["스토리지 자동 확장", "여유 공간이 부족하면 자동으로 용량을 늘리는 기능"],
      ["OLTP", "짧은 트랜잭션이 많은 온라인 처리 워크로드"],
    ],
  },

  /* ---------- 11-4 백업과 복원 ---------- */
  {
    id: "rds-backup", file: "ch11/04-rds-backup.html",
    title: "백업과 복원",
    summary: "RDS는 매일 자동 스냅샷과 트랜잭션 로그로 보존 기간 안의 원하는 시점으로 복원(PITR)할 수 있다. 수동 스냅샷은 지울 때까지 남고, 복원은 항상 새 인스턴스로 만들어진다",
    analogy: {
      icon: "⏪", title: "게임 자동 저장 + 수동 저장",
      text: [
        "게임은 <b>매일 자동 저장</b>되고 그 사이의 행동도 <b>몇 분 단위로 기록</b>돼서, 원하는 시각으로 되돌릴 수 있어요.",
        "중요한 보스전 앞에서는 <b>수동 저장</b>을 해 두죠. 수동 저장은 직접 지우기 전까지 남아요.",
      ],
    },
    scene: {
      nodes: [
        { id: "db", kind: "box", label: "운영 DB", x: 30, y: 60, w: 160, h: 50, color: "green" },
        { id: "auto", kind: "box", label: "자동 백업: 일일 스냅샷 + 트랜잭션 로그", x: 240, y: 30, w: 330, h: 46, color: "blue" },
        { id: "ret", kind: "box", label: "보존 기간 1~35일", x: 600, y: 30, w: 170, h: 46, color: "blue" },
        { id: "man", kind: "box", label: "수동 스냅샷: 삭제할 때까지 보존", x: 240, y: 100, w: 330, h: 46, color: "purple" },
        { id: "pitr", kind: "box", label: "시점 복원: 어제 14:32", x: 240, y: 200, w: 250, h: 50, color: "orange", hidden: true },
        { id: "new", kind: "box", label: "새 DB 인스턴스 (새 엔드포인트)", x: 540, y: 200, w: 230, h: 50, color: "green", hidden: true },
        { id: "more", kind: "box", label: "다른 리전 복사 · AWS Backup · 최종 스냅샷", x: 240, y: 285, w: 530, h: 46, color: "red", hidden: true },
      ],
      links: [{ from: "db", to: "auto" }, { from: "db", to: "man" }, { id: "lp", from: "pitr", to: "new", hidden: true }],
    },
    steps: [
      { title: "자동 백업", text: "<b>백업 기간</b>에 매일 스냅샷을 찍고, <b>트랜잭션 로그</b>를 수 분마다 S3에 보관해요. 보존 기간은 <b>1~35일</b>이에요.",
        do: [{ move: { path: "db auto", label: "매일 + 로그", color: "blue" } }] },
      { title: "시점 복원", text: "보존 기간 안의 <b>원하는 초 단위 시각</b>으로 복원할 수 있어요(최근 몇 분 전까지). 실수로 데이터를 지웠을 때의 생명줄이에요.",
        do: [{ show: "pitr" }, { hl: "pitr" }] },
      { title: "새 인스턴스로", text: "복원은 기존 DB를 덮어쓰지 않고 <b>새 DB 인스턴스</b>를 만들어요. 엔드포인트가 달라지니 앱 설정이나 DNS를 바꿔야 해요.",
        do: [{ show: "new lp" }, { move: { path: "pitr new", label: "복원", color: "orange" } }] },
      { title: "수동 스냅샷", text: "배포·마이그레이션 전에 <b>수동 스냅샷</b>을 찍어요. 자동 백업과 달리 <b>직접 지울 때까지</b> 남아요.",
        do: [{ move: { path: "db man", label: "스냅샷", color: "purple" } }] },
      { title: "더 안전하게", text: "스냅샷을 <b>다른 리전·계정으로 복사</b>하고, <b>AWS Backup</b>으로 정책을 일원화하고, 인스턴스 삭제 시 <b>최종 스냅샷</b>을 남겨요.",
        do: [{ show: "more" }, { hl: "more" }] },
    ],
    explain: [
      "<b>자동 백업(Automated Backups)</b>: RDS는 설정한 <b>백업 기간</b>(하루 중 30분 이상의 시간대)에 매일 DB 인스턴스의 스토리지 볼륨 스냅샷을 만들고, 그와 별도로 <b>트랜잭션 로그</b>를 약 5분마다 S3에 업로드해요. 보존 기간은 <b>1~35일</b>(0으로 하면 자동 백업 비활성화 — 운영에서는 금지)이에요. 이 둘을 조합해 보존 기간 안의 임의 시점으로 복원하는 <b>시점 복원(PITR, Point-In-Time Recovery)</b>이 가능하고, 복원 가능한 가장 최근 시각은 보통 현재로부터 몇 분 전이에요. Multi-AZ에서는 대기 인스턴스에서 백업해 기본 인스턴스 IO 영향을 줄여요.",
      "<b>수동 스냅샷(DB Snapshots)</b>: 사용자가 원할 때 만드는 전체 백업으로, 보존 기간과 무관하게 <b>직접 삭제할 때까지</b> 남아요. 스키마 변경·대량 데이터 작업·엔진 버전 업그레이드 전에 찍어 두는 게 기본이에요. 스냅샷은 <b>다른 리전·다른 계정으로 복사·공유</b>할 수 있어 재해 복구와 환경 복제(운영 → 스테이징)에 써요(암호화된 스냅샷 공유 시 KMS 키 권한 필요). 스냅샷을 S3에 Parquet 형식으로 <b>내보내</b> Athena로 분석할 수도 있어요.",
      "<b>복원의 특징과 주의</b>: (1) PITR·스냅샷 복원은 항상 <b>새 DB 인스턴스</b>를 만들어요(기존 인스턴스 덮어쓰기 불가) — 새 엔드포인트가 생기므로 앱 설정을 바꾸거나, 기존 인스턴스 이름을 바꾸고 새 인스턴스에 원래 식별자를 붙이는 방식으로 전환해요. (2) 복원 시 파라미터 그룹·보안 그룹은 기본값이 적용될 수 있어 다시 지정해요. (3) 인스턴스를 삭제할 때 자동 백업은 (옵션에 따라) 함께 삭제되므로 <b>최종 스냅샷</b>을 남기고, 삭제 방지(Deletion protection)를 켜 둬요. (4) <b>AWS Backup</b>으로 RDS·EBS·DynamoDB 등의 백업 정책·보존·리전 간 복사를 일원화할 수 있어요. 무엇보다 <b>정기적으로 복원 연습</b>을 해서 실제로 복구되는지, 얼마나 걸리는지 확인하는 게 중요해요.",
    ],
    points: [
      "자동 백업 = <b>일일 스냅샷 + 트랜잭션 로그</b>, 보존 <b>1~35일</b>",
      "<b>시점 복원(PITR)</b>: 보존 기간 내 원하는 시각",
      "<b>수동 스냅샷</b>: 삭제할 때까지 보존, 리전·계정 복사",
      "복원 = 항상 <b>새 인스턴스</b>(새 엔드포인트)",
      "<b>최종 스냅샷 · 삭제 방지 · AWS Backup · 복원 연습</b>",
    ],
    practice: [
      { tag: "Django", text: "큰 마이그레이션(컬럼 삭제, 대량 UPDATE)을 운영에 적용하기 직전에 'aws rds create-db-snapshot'으로 수동 스냅샷을 찍는 단계를 배포 절차에 넣으세요. 마이그레이션이 잘못돼도 그 시점의 DB를 새 인스턴스로 바로 복원할 수 있어요." },
      { tag: "실무", text: "분기에 한 번 운영 스냅샷을 스테이징 계정으로 복사해 복원하고, 앱을 연결해 정상 동작과 복원 소요 시간을 기록하세요. '백업은 있는데 복원해 본 적은 없다'는 상태가 가장 위험해요(개인정보는 마스킹 후 사용)." },
    ],
    tables: [{
      title: "자동 백업 vs 수동 스냅샷",
      head: ["", "자동 백업", "수동 스냅샷"],
      rows: [
        ["생성", "매일 자동 + 로그", "사용자가 요청"],
        ["보존", "1~35일", "삭제할 때까지"],
        ["시점 복원", "가능 (초 단위)", "스냅샷 시점만"],
        ["인스턴스 삭제 시", "옵션에 따라 삭제", "유지"],
        ["복원 결과", "새 인스턴스", "새 인스턴스"],
      ],
    }],
    terms: [
      ["자동 백업", "RDS가 매일 만드는 스냅샷과 트랜잭션 로그"],
      ["PITR", "보존 기간 내 특정 시점으로 복원하는 기능"],
      ["수동 스냅샷", "사용자가 만들고 직접 삭제할 때까지 남는 백업"],
      ["최종 스냅샷", "인스턴스 삭제 직전에 남기는 스냅샷"],
      ["AWS Backup", "여러 서비스 백업을 정책으로 관리하는 서비스"],
    ],
  },

  /* ---------- 11-5 ElastiCache ---------- */
  {
    id: "elasticache", file: "ch11/05-elasticache.html",
    title: "ElastiCache",
    summary: "ElastiCache는 Redis 호환(Valkey·Redis OSS)·Memcached 인메모리 캐시를 관리형으로 제공한다. 자주 읽는 데이터를 메모리에 두어 DB 부하와 응답 시간을 줄인다",
    analogy: {
      icon: "🗒️", title: "책상 위 메모지",
      text: [
        "자주 찾는 전화번호를 매번 <b>두꺼운 전화번호부(DB)</b>에서 찾지 않고 <b>책상 위 메모지(캐시)</b>에 적어 두면 훨씬 빨라요.",
        "다만 메모지는 공간이 작고 <b>내용이 낡을 수 있어서</b>, 언제 지우고 새로 적을지(TTL·무효화) 규칙이 필요해요.",
      ],
    },
    scene: {
      nodes: [
        { id: "app", kind: "box", label: "앱", x: 30, y: 150, w: 120, h: 50, color: "blue" },
        { id: "cache", kind: "box", label: "ElastiCache (Valkey·Redis)", x: 220, y: 60, w: 240, h: 54, color: "red" },
        { id: "db", kind: "box", label: "RDS", x: 220, y: 240, w: 240, h: 54, color: "green" },
        { id: "hit", kind: "box", label: "적중: 1ms 미만 응답", x: 520, y: 40, w: 250, h: 42, color: "green", hidden: true },
        { id: "miss", kind: "box", label: "미스: DB 조회 → 캐시에 저장(TTL)", x: 520, y: 100, w: 250, h: 42, color: "orange", hidden: true },
        { id: "use", kind: "box", label: "세션 · 랭킹 · 속도 제한 · 큐 · Pub/Sub", x: 520, y: 180, w: 250, h: 60, color: "purple", hidden: true },
        { id: "ha", kind: "box", label: "복제본·Multi-AZ·클러스터", x: 520, y: 260, w: 250, h: 60, color: "blue", hidden: true },
      ],
      links: [{ from: "app", to: "cache" }, { from: "app", to: "db" }],
    },
    steps: [
      { title: "인메모리 캐시", text: "데이터를 <b>메모리</b>에 저장해 <b>밀리초 미만</b>으로 응답해요. 엔진은 <b>Valkey·Redis OSS</b>(풍부한 자료구조)와 <b>Memcached</b>(단순 키-값)예요.",
        do: [{ hl: "cache" }] },
      { title: "캐시 적중", text: "앱은 먼저 캐시를 확인해요. 있으면(<b>Hit</b>) DB에 가지 않고 바로 응답해요.",
        do: [{ show: "hit" }, { move: { path: "app cache", label: "GET", color: "red" } }] },
      { title: "캐시 미스", text: "없으면(<b>Miss</b>) DB에서 읽어 응답하고 <b>TTL과 함께 캐시에 저장</b>해요. 이 패턴을 <b>캐시 어사이드(지연 로딩)</b>라고 해요.",
        do: [{ show: "miss" }, { move: { path: "app db", label: "Miss → 조회", color: "green" } }] },
      { title: "캐시 말고도", text: "Redis 계열은 <b>세션 저장소, 랭킹(Sorted Set), 속도 제한, 작업 큐, Pub/Sub</b>에도 많이 쓰여요.",
        do: [{ show: "use" }, { hl: "use" }] },
      { title: "가용성·확장", text: "<b>복제본과 Multi-AZ 자동 장애 조치</b>, 데이터를 샤드로 나누는 <b>클러스터 모드</b>, 용량 관리가 필요 없는 <b>서버리스</b> 옵션이 있어요.",
        do: [{ show: "ha" }, { hl: "ha" }] },
    ],
    explain: [
      "<b>Amazon ElastiCache</b>는 관리형 인메모리 데이터 스토어로, <b>Valkey</b>(Redis OSS에서 포크된 오픈소스), <b>Redis OSS</b>, <b>Memcached</b> 엔진을 제공해요. 프로비저닝, 패치, 장애 감지·교체, 백업(Redis 계열)을 AWS가 맡아요. 데이터가 메모리에 있어 <b>밀리초 미만</b>의 지연으로 응답하므로, 자주 읽는 DB 결과·API 응답·렌더링된 조각을 캐시해 <b>DB 부하와 응답 시간을 크게 줄여요</b>. 배포 형태는 노드 유형·개수를 직접 정하는 <b>노드 기반 클러스터</b>와, 용량을 자동으로 조정하는 <b>서버리스</b>가 있어요.",
      "<b>캐시 전략</b>: (1) <b>캐시 어사이드(지연 로딩)</b> — 읽을 때 캐시 확인 → 없으면 DB 조회 후 캐시에 저장. 필요한 데이터만 캐시되지만 첫 요청은 느리고 데이터가 낡을 수 있어요. (2) <b>라이트 스루(Write-through)</b> — DB에 쓸 때 캐시도 함께 갱신. 항상 최신이지만 안 읽는 데이터도 캐시돼요. (3) <b>TTL</b> — 모든 캐시 키에 만료 시간을 둬 낡은 데이터와 메모리 낭비를 제한. (4) <b>무효화</b> — 데이터 변경 시 관련 키 삭제. 메모리가 가득 차면 <b>축출 정책</b>(예: LRU)에 따라 오래 안 쓴 키가 지워지고, 동시에 많은 키가 만료돼 DB로 요청이 몰리는 '캐시 쇄도'를 TTL 분산으로 막아요.",
      "<b>Redis 계열 vs Memcached</b>: Valkey·Redis는 문자열 외에 해시·리스트·셋·<b>정렬된 셋</b>·스트림 같은 자료구조, 복제와 <b>Multi-AZ 자동 장애 조치</b>, 백업·복원, Pub/Sub, 트랜잭션, 클러스터 모드(샤딩)를 지원해 <b>세션 저장소, 실시간 랭킹, 속도 제한, 작업 큐</b>까지 쓰여요. Memcached는 단순 키-값 캐시에 멀티스레드로 가볍지만 복제·영속성이 없어요. 대부분의 새 프로젝트는 Valkey·Redis 계열을 고르고, ElastiCache는 VPC 안 프라이빗 서브넷에 두고 보안 그룹으로 앱 서버만 접근하게 하며, 전송 중·저장 시 암호화와 AUTH·IAM 인증을 켜요.",
    ],
    points: [
      "ElastiCache = 관리형 <b>인메모리</b> 캐시 (<b>Valkey·Redis · Memcached</b>)",
      "<b>밀리초 미만</b> 응답 → DB 부하·지연 감소",
      "<b>캐시 어사이드 · 라이트 스루 · TTL · 무효화</b>",
      "Redis 계열: <b>세션 · 랭킹 · 속도 제한 · 큐 · Pub/Sub</b>",
      "<b>복제본 · Multi-AZ · 클러스터 모드 · 서버리스</b>",
    ],
    practice: [
      { tag: "Django", text: "CACHES에 django-redis(또는 Django 기본 RedisCache)로 ElastiCache 엔드포인트를 지정하고, SESSION_ENGINE을 'django.contrib.sessions.backends.cache'로 바꾸면 세션이 Redis에 저장돼 여러 앱 서버가 세션을 공유해요. 오토 스케일링의 전제 조건(stateless)을 만족시켜요." },
      { tag: "실무", text: "캐시를 도입할 때는 '무엇을 캐시하나'보다 '언제 지우나'를 먼저 정하세요. 상품 정보를 캐시했다면 관리자 화면에서 수정할 때 해당 키를 삭제하는 코드와 짧은 TTL을 함께 두면, 오래된 가격이 보이는 사고를 막을 수 있어요." },
    ],
    tables: [{
      title: "Valkey·Redis vs Memcached",
      head: ["", "Valkey · Redis OSS", "Memcached"],
      rows: [
        ["자료구조", "문자열·해시·리스트·셋·정렬된 셋 등", "단순 키-값"],
        ["복제·장애 조치", "지원 (Multi-AZ)", "없음"],
        ["백업·영속성", "지원", "없음"],
        ["대표 용도", "캐시·세션·랭킹·큐·Pub/Sub", "단순 캐시"],
      ],
    }],
    terms: [
      ["인메모리 캐시", "데이터를 메모리에 두고 빠르게 응답하는 저장소"],
      ["캐시 어사이드", "읽을 때 캐시를 먼저 확인하고 없으면 채우는 패턴"],
      ["TTL", "캐시 키가 자동 만료되기까지의 시간"],
      ["축출 정책", "메모리가 가득 찰 때 지울 키를 고르는 규칙"],
      ["Valkey", "Redis OSS에서 포크된 오픈소스 인메모리 데이터 스토어"],
    ],
  },

  /* ---------- 11-6 할당량 ---------- */
  {
    id: "ec-quotas", file: "ch11/06-ec-quotas.html",
    title: "ElastiCache 할당량",
    summary: "ElastiCache에는 리전별로 클러스터·노드·파라미터 그룹·서브넷 그룹 수 등의 할당량이 있다. 사용량을 확인하고 필요하면 Service Quotas로 증가를 요청한다",
    analogy: {
      icon: "🎟️", title: "주차장 배정 대수",
      text: [
        "회사 주차장은 부서마다 <b>배정 대수</b>가 정해져 있어요. 실수로 차를 너무 많이 가져오는 걸 막고, 꼭 필요하면 <b>신청해서 늘려요</b>.",
        "AWS 할당량도 같아요. 기본 한도는 <b>실수·폭주를 막는 안전장치</b>이고, 계획된 확장이라면 미리 증가를 요청해요.",
      ],
    },
    scene: {
      nodes: [
        { id: "q1", kind: "box", label: "리전당 노드 수", x: 30, y: 40, w: 230, h: 44, color: "orange" },
        { id: "q2", kind: "box", label: "클러스터당 노드·샤드 수", x: 30, y: 100, w: 230, h: 44, color: "orange" },
        { id: "q3", kind: "box", label: "파라미터 그룹 · 서브넷 그룹 수", x: 30, y: 160, w: 230, h: 44, color: "orange" },
        { id: "q4", kind: "box", label: "서버리스 캐시 수 · 기타", x: 30, y: 220, w: 230, h: 44, color: "orange" },
        { id: "sq", kind: "box", label: "Service Quotas 콘솔: 현재값 · 사용량", x: 320, y: 100, w: 260, h: 60, color: "blue" },
        { id: "req", kind: "box", label: "증가 요청 → 승인", x: 620, y: 100, w: 150, h: 60, color: "green", hidden: true },
        { id: "mon", kind: "box", label: "사용량 경보 · 확장 계획 전 미리 요청", x: 320, y: 230, w: 450, h: 50, color: "purple", hidden: true },
      ],
      links: [{ from: "q1", to: "sq" }, { from: "q2", to: "sq" }, { from: "q3", to: "sq" }, { id: "lr", from: "sq", to: "req", hidden: true }],
    },
    steps: [
      { title: "할당량이란", text: "계정이 <b>리전마다</b> 만들 수 있는 리소스 수의 상한이에요. 의도치 않은 과다 생성과 비용 폭주를 막아요.",
        do: [{ hl: "q1 q2 q3 q4" }] },
      { title: "ElastiCache 할당량", text: "<b>리전당 노드 수, 클러스터당 노드·샤드 수, 파라미터 그룹·서브넷 그룹 수</b> 등이 있어요. 값은 리전·계정마다 다를 수 있어요.",
        do: [{ hl: "q1 q2" }] },
      { title: "확인", text: "<b>Service Quotas</b> 콘솔에서 현재 한도와 사용량을 확인해요. 조정 가능한 항목인지도 표시돼요.",
        do: [{ move: { path: "q1 sq", label: "확인", color: "blue" } }] },
      { title: "증가 요청", text: "조정 가능한 할당량은 Service Quotas에서 <b>증가를 요청</b>해요. 승인까지 시간이 걸릴 수 있어요.",
        do: [{ show: "req lr" }, { move: { path: "sq req", label: "요청", color: "green" } }] },
      { title: "미리 대비", text: "할당량에 걸리면 확장이 <b>실패</b>해요. 사용량 경보를 걸고, 큰 행사·확장 계획 전에는 <b>미리</b> 늘려 둬요.",
        do: [{ show: "mon" }, { hl: "mon" }] },
    ],
    explain: [
      "<b>할당량(Quotas, 예전 이름 서비스 한도)</b>은 AWS 계정이 리전별로 만들 수 있는 리소스의 최대 개수나 처리량의 상한이에요. 목적은 (1) 실수나 자동화 오류로 인한 리소스 과다 생성·비용 폭주 방지, (2) AWS 인프라의 공정한 사용이에요. 할당량은 대부분 <b>리전 단위</b>이고, 일부는 조정 가능(adjustable)하고 일부는 고정(hard limit)이에요.",
      "<b>ElastiCache의 주요 할당량</b>: (1) <b>리전당 노드 수</b>(모든 클러스터 합계), (2) <b>클러스터(복제 그룹)당 노드 수</b> 및 클러스터 모드에서의 <b>샤드(노드 그룹) 수</b>, 샤드당 복제본 수, (3) <b>파라미터 그룹 수</b>, (4) <b>서브넷 그룹 수</b>와 서브넷 그룹당 서브넷 수, (5) 서버리스 캐시 수, 사용자·사용자 그룹 수 등이에요. 구체적인 기본값은 엔진·리전·계정에 따라 다르고 바뀔 수 있으니 공식 문서와 Service Quotas 콘솔에서 확인해야 해요.",
      "<b>관리 방법</b>: (1) <b>Service Quotas</b> 콘솔(또는 API)에서 서비스별 현재 할당량·기본값·사용량을 확인, (2) 조정 가능한 항목은 같은 곳에서 <b>증가 요청</b>(지원 케이스로 처리되며 시간이 걸릴 수 있음), (3) 일부 할당량은 CloudWatch 사용량 지표가 제공돼 '사용률 80%' 같은 <b>경보</b>를 걸 수 있어요, (4) 대규모 이벤트·마이그레이션·새 환경 구축 전에는 필요한 노드 수를 계산해 <b>미리 요청</b>, (5) AWS Organizations의 할당량 요청 템플릿으로 새 계정에 기본 증가를 자동 적용할 수 있어요. 이 원리는 RDS(인스턴스 수·스토리지), EC2(vCPU 기반 온디맨드 한도), Lambda(동시 실행) 등 모든 서비스에 똑같이 적용돼요.",
    ],
    points: [
      "할당량 = 리전별 <b>리소스 상한</b> (과다 생성 방지)",
      "ElastiCache: <b>노드 · 샤드 · 파라미터 그룹 · 서브넷 그룹</b>",
      "<b>조정 가능</b> vs <b>고정</b> 할당량",
      "<b>Service Quotas</b>에서 확인·증가 요청",
      "<b>사용량 경보</b>, 확장 전 <b>미리</b> 요청",
    ],
    practice: [
      { tag: "AWS", text: "스테이징·운영 등 여러 환경의 ElastiCache를 한 계정·리전에 두면 '리전당 노드 수' 할당량에 생각보다 빨리 닿아요. 새 환경을 IaC로 만들기 전에 Service Quotas에서 현재 사용량을 확인하고, 부족하면 먼저 증가를 요청하세요." },
      { tag: "실무", text: "할당량 초과 오류는 배포 파이프라인 중간에 'LimitExceeded' 같은 메시지로 나타나 원인을 놓치기 쉬워요. 운영 체크리스트에 '주요 서비스 할당량 사용률 점검'을 분기마다 넣어 두세요." },
    ],
    tables: [{
      title: "ElastiCache 할당량 예 (값은 환경에 따라 다름)",
      head: ["항목", "범위", "조정"],
      rows: [
        ["노드 수", "리전당 (전체 합계)", "가능"],
        ["클러스터당 노드·샤드 수", "클러스터당", "일부 가능"],
        ["파라미터 그룹 수", "리전당", "가능"],
        ["서브넷 그룹 수", "리전당", "가능"],
        ["서브넷 그룹당 서브넷 수", "그룹당", "확인 필요"],
      ],
    }],
    terms: [
      ["할당량(Quota)", "계정이 리전별로 쓸 수 있는 리소스 상한"],
      ["Service Quotas", "할당량 확인과 증가 요청을 하는 AWS 서비스"],
      ["조정 가능한 할당량", "요청으로 늘릴 수 있는 할당량"],
      ["샤드(노드 그룹)", "클러스터 모드에서 데이터를 나눠 담는 단위"],
    ],
  },
];
