/* 챕터 10. S3 */
window.BOOK.chapters.find((c) => c.id === "ch10").concepts = [
  /* ---------- 10-1 S3 ---------- */
  {
    id: "s3", file: "ch10/01-s3.html",
    title: "Amazon S3",
    summary: "S3는 사실상 무제한으로 파일(객체)을 저장하는 객체 스토리지다. 매우 높은 내구성, HTTP 접근, 세밀한 권한·암호화·버전 관리를 제공한다",
    analogy: {
      icon: "🏦", title: "무한히 넓은 대여 금고",
      text: [
        "은행 금고에 <b>번호표(키)</b>를 붙여 물건(객체)을 맡기면, 번호표만 있으면 언제든 꺼낼 수 있어요. 금고는 <b>필요한 만큼 계속 늘어나요</b>.",
        "금고는 여러 건물에 <b>복사본</b>을 보관해서 사실상 잃어버리지 않아요. 누가 열 수 있는지는 <b>출입 명부(정책)</b>로 정해요.",
      ],
    },
    scene: {
      nodes: [
        { id: "app", kind: "box", label: "앱 · CLI · 브라우저", x: 30, y: 140, w: 180, h: 56, color: "blue" },
        { id: "bkt", kind: "zone", label: "버킷 my-app-media (도쿄 리전)", x: 260, y: 20, w: 320, h: 230, color: "green" },
        { id: "o1", kind: "box", label: "uploads/2026/photo.jpg", x: 280, y: 60, w: 280, h: 40, color: "green" },
        { id: "o2", kind: "box", label: "reports/sales.csv", x: 280, y: 115, w: 280, h: 40, color: "green" },
        { id: "o3", kind: "box", label: "static/app.3f9a.js", x: 280, y: 170, w: 280, h: 40, color: "green" },
        { id: "az", kind: "box", label: "여러 AZ에 자동 복제 → 매우 높은 내구성", x: 260, y: 270, w: 320, h: 50, color: "purple", hidden: true },
        { id: "sec", kind: "box", label: "차단·정책·암호화", x: 610, y: 60, w: 160, h: 80, color: "red", hidden: true },
        { id: "use", kind: "box", label: "정적·백업·분석", x: 610, y: 170, w: 160, h: 80, color: "orange", hidden: true },
      ],
      links: [{ from: "app", to: "o1" }, { from: "app", to: "o2" }],
    },
    steps: [
      { title: "객체 스토리지", text: "S3는 파일을 <b>버킷</b> 안에 <b>키(이름) + 데이터 + 메타데이터</b>로 저장해요. 디스크처럼 마운트하지 않고 <b>HTTP API</b>로 읽고 써요.",
        do: [{ move: { path: "app o1", label: "PUT", color: "blue" } }] },
      { title: "무제한·고내구성", text: "용량 제한 없이 저장하고(객체 하나 최대 5TB), 데이터를 <b>여러 AZ에 자동 복제</b>해 매우 높은 내구성을 제공해요.",
        do: [{ show: "az" }, { hl: "az" }] },
      { title: "강한 일관성", text: "쓰기 직후 읽으면 <b>항상 최신 데이터</b>가 보여요(강한 읽기-쓰기 일관성). 목록 조회도 즉시 반영돼요.",
        do: [{ move: { path: "app o2", label: "GET 최신", color: "green" } }] },
      { title: "보안 기본값", text: "새 버킷은 <b>퍼블릭 액세스 차단</b>이 켜져 있고, 저장 데이터는 <b>기본 암호화</b>돼요. 접근은 IAM·버킷 정책으로 제어해요.",
        do: [{ show: "sec" }, { hl: "sec" }] },
      { title: "쓰임새", text: "<b>정적 웹 자원, 업로드 파일, 백업·아카이브, 로그, 데이터 레이크</b> 등 거의 모든 파일 저장의 기본이에요.",
        do: [{ show: "use" }, { hl: "use" }] },
    ],
    explain: [
      "<b>Amazon S3(Simple Storage Service)</b>는 객체 스토리지 서비스예요. 블록 스토리지(EBS)처럼 OS에 디스크로 붙이는 게 아니라, <b>버킷</b>이라는 컨테이너에 <b>객체</b>(파일 데이터 + 메타데이터)를 키로 저장하고 HTTP(S) API로 접근해요. 저장 용량은 사실상 무제한이고 객체 하나는 최대 5TB(큰 파일은 멀티파트 업로드)예요. S3 Standard 기준으로 데이터를 리전 안 여러 AZ에 중복 저장해 <b>99.999999999%(11 nines)</b>의 내구성을 목표로 설계돼 있어요.",
      "<b>핵심 특징</b>: (1) <b>강한 읽기-쓰기 일관성</b> — PUT·DELETE 직후의 GET·LIST에 즉시 반영, (2) <b>리전 서비스</b>(버킷 이름은 전 세계에서 유일), (3) <b>버전 관리</b> — 덮어쓰기·삭제 전 버전 보존, (4) <b>암호화</b> — 새 객체는 기본으로 SSE-S3 암호화, 필요하면 SSE-KMS, (5) <b>보안 기본값</b> — 퍼블릭 액세스 차단 켜짐, ACL 비활성화(버킷 소유자가 모든 객체 소유), (6) <b>이벤트 알림</b>(업로드 시 Lambda·SQS·EventBridge), (7) <b>복제</b>(다른 리전·계정으로 자동 복사), (8) <b>미리 서명된 URL</b>(임시 다운로드·업로드 링크), (9) 정적 웹사이트 호스팅.",
      "<b>쓰임새와 요금</b>: 웹 정적 자원(CloudFront 오리진), 사용자 업로드 파일, 백업·스냅샷, 로그 보관, 데이터 레이크(Athena·Glue로 분석), 머신러닝 데이터셋 등이에요. 요금은 <b>저장량(GB·월) + 요청 수 + 데이터 전송(인터넷 아웃) + 검색 요금(일부 클래스)</b>으로 구성되고, 스토리지 클래스(10-4)와 수명 주기(10-3)로 비용을 크게 줄일 수 있어요. 접근 제어는 IAM 정책과 버킷 정책(챕터 4)으로 하고, 공개가 필요한 콘텐츠도 버킷을 열지 말고 CloudFront(OAC)나 미리 서명된 URL로 제공하는 게 원칙이에요.",
    ],
    points: [
      "S3 = <b>객체 스토리지</b>, 버킷 + 키 + 객체, HTTP API",
      "<b>무제한 용량</b>, 객체 최대 <b>5TB</b>, <b>11 nines</b> 내구성",
      "<b>강한 일관성</b> · 버전 관리 · 복제 · 이벤트",
      "기본값: <b>퍼블릭 차단 · 기본 암호화 · ACL 비활성화</b>",
      "공개는 <b>CloudFront·미리 서명된 URL</b>로",
    ],
    practice: [
      { tag: "Django", text: "사용자가 큰 파일을 올릴 때 Django 서버를 거치지 말고, 서버에서 boto3의 generate_presigned_post로 업로드 URL을 발급해 브라우저가 S3로 직접 올리게 하세요. 앱 서버의 메모리·대역폭 부담이 사라지고 타임아웃 문제도 없어져요." },
      { tag: "React", text: "React에서 presigned URL로 업로드할 때는 버킷의 CORS 설정에 프론트 도메인과 PUT(또는 POST) 메서드를 허용해야 해요. CORS 오류가 나면 먼저 버킷 CORS 구성을 확인하세요." },
    ],
    tables: [{
      title: "스토리지 종류 비교",
      head: ["", "S3 (객체)", "EBS (블록)", "EFS (파일)"],
      rows: [
        ["접근 방식", "HTTP API", "OS 디스크", "NFS 마운트"],
        ["범위", "리전 (여러 AZ)", "AZ 하나", "리전 (여러 AZ)"],
        ["용량", "사실상 무제한", "볼륨 크기 지정", "자동 확장"],
        ["대표 용도", "파일·백업·정적 자원", "OS·DB", "공유 파일"],
      ],
    }],
    terms: [
      ["객체 스토리지", "파일을 키와 메타데이터를 가진 객체로 저장하는 방식"],
      ["내구성", "저장한 데이터를 잃지 않을 확률"],
      ["강한 일관성", "쓰기 직후 읽기에 항상 최신 데이터가 보이는 성질"],
      ["미리 서명된 URL", "제한 시간 동안 객체에 접근하게 하는 서명된 링크"],
      ["멀티파트 업로드", "큰 파일을 여러 조각으로 나눠 올리는 방식"],
    ],
  },

  /* ---------- 10-2 버킷과 객체 ---------- */
  {
    id: "buckets-objects", file: "ch10/02-buckets-objects.html",
    title: "버킷과 객체",
    summary: "버킷은 리전에 속한 전역 유일 이름의 컨테이너, 객체는 키·데이터·메타데이터·버전으로 이뤄진다. 폴더는 키의 접두사일 뿐이다",
    analogy: {
      icon: "🗄️", title: "서랍장과 이름표 붙은 봉투",
      text: [
        "<b>버킷</b>은 이름이 세상에 하나뿐인 서랍장이에요. 그 안의 <b>봉투(객체)</b>에는 'uploads/2026/photo.jpg' 같은 <b>긴 이름표(키)</b>가 붙어 있어요.",
        "이름표의 '/'는 칸막이처럼 보이지만 <b>실제 칸막이(폴더)는 없어요</b>. 이름이 비슷한 봉투를 모아 보여 줄 뿐이에요.",
      ],
    },
    scene: {
      nodes: [
        { id: "bkt", kind: "zone", label: "버킷: my-app-media (전역 유일 · 리전 소속)", x: 30, y: 20, w: 470, h: 310, color: "green" },
        { id: "key", kind: "box", label: "키: uploads/2026/11/photo.jpg", x: 50, y: 60, w: 430, h: 40, color: "blue" },
        { id: "data", kind: "box", label: "데이터: 바이트 (최대 5TB)", x: 50, y: 115, w: 430, h: 40, color: "green" },
        { id: "meta", kind: "box", label: "메타데이터: Content-Type · 사용자 정의", x: 50, y: 170, w: 430, h: 40, color: "orange" },
        { id: "ver", kind: "box", label: "버전 ID · 태그 · 스토리지 클래스", x: 50, y: 225, w: 430, h: 40, color: "purple" },
        { id: "pre", kind: "box", label: "접두사 = 폴더처럼 보일 뿐", x: 530, y: 60, w: 240, h: 60, color: "blue", hidden: true },
        { id: "vers", kind: "box", label: "버전 관리: 이전 버전 보존", x: 530, y: 170, w: 240, h: 60, color: "purple", hidden: true },
        { id: "perf", kind: "box", label: "접두사별 높은 요청 처리량", x: 530, y: 270, w: 240, h: 50, color: "orange", hidden: true },
      ],
      links: [],
    },
    steps: [
      { title: "버킷", text: "버킷 이름은 <b>전 세계에서 유일</b>해야 하고(소문자·숫자·하이픈), 버킷은 <b>특정 리전</b>에 만들어져요.",
        do: [{ hl: "bkt" }] },
      { title: "객체", text: "객체 = <b>키</b>(버킷 안의 전체 이름) + <b>데이터</b> + <b>메타데이터</b>(Content-Type 등) + 버전 ID·태그·스토리지 클래스예요.",
        do: [{ hl: "key data meta ver" }] },
      { title: "폴더는 없다", text: "S3는 평평한 구조예요. 'uploads/2026/'은 <b>키의 접두사(prefix)</b>일 뿐이고, 콘솔이 폴더처럼 보여 줘요.",
        do: [{ show: "pre" }, { hl: "key pre" }] },
      { title: "버전 관리", text: "<b>버전 관리</b>를 켜면 덮어쓰기·삭제해도 이전 버전이 남아요. 삭제는 '삭제 마커'가 붙는 것이라 복구할 수 있어요.",
        do: [{ show: "vers" }, { hl: "ver vers" }] },
      { title: "성능", text: "S3는 <b>접두사마다</b> 초당 수천 건의 요청을 처리해요. 접두사를 나누면 처리량을 더 늘릴 수 있어요.",
        do: [{ show: "perf" }, { hl: "perf" }] },
    ],
    explain: [
      "<b>버킷(Bucket)</b>은 객체를 담는 최상위 컨테이너예요. (1) 이름은 <b>모든 AWS 계정·리전에서 유일</b>해야 하고 3~63자, 소문자·숫자·하이픈(·점)만 써요, (2) 만들 때 <b>리전</b>을 지정하며 데이터는 그 리전에 저장돼요, (3) 계정당 버킷 수에 기본 한도가 있어요, (4) 버킷 단위로 퍼블릭 액세스 차단, 버전 관리, 기본 암호화, 수명 주기, 복제, 로깅, 이벤트 알림, 버킷 정책, CORS를 설정해요. 일반 용도 버킷 외에 초저지연용 S3 Express One Zone의 <b>디렉터리 버킷</b> 같은 유형도 있어요.",
      "<b>객체(Object)</b>는 (1) <b>키</b> — 버킷 안에서 객체를 식별하는 전체 이름(최대 1024바이트), (2) <b>값</b> — 데이터 바이트, (3) <b>메타데이터</b> — 시스템 메타데이터(Content-Type, Content-Length, Last-Modified, ETag)와 x-amz-meta-로 시작하는 사용자 정의 메타데이터, (4) <b>버전 ID</b>, (5) <b>태그</b>(최대 10개, 수명 주기·권한·비용 분류에 사용), (6) 스토리지 클래스로 구성돼요. S3의 네임스페이스는 <b>평평(flat)</b>해서 실제 폴더가 없고, '/'가 들어간 키의 앞부분(<b>접두사</b>)을 콘솔이 폴더처럼 보여 줘요. 그래서 '폴더 이름 변경'은 실제로는 모든 객체 복사 + 삭제예요.",
      "<b>버전 관리와 성능</b>: 버전 관리를 켜면 같은 키에 쓸 때마다 새 버전 ID가 생기고 이전 버전이 보존돼요. 삭제 요청은 <b>삭제 마커</b>를 추가할 뿐이라 마커를 지우면 복구돼요(특정 버전 ID를 지정한 삭제만 영구 삭제). 실수·랜섬웨어 대비에 필수이지만 이전 버전도 저장 요금이 나가므로 수명 주기로 정리해요. 버전 관리는 한 번 켜면 끌 수 없고 '일시 중지'만 가능해요. 성능 면에서 S3는 <b>접두사당 초당 PUT·POST·DELETE 3,500건, GET 5,500건 이상</b>을 처리하고 접두사를 나누면 병렬로 확장돼요. MFA Delete, <b>Object Lock</b>(WORM, 규정 준수 보관)으로 삭제 보호를 강화할 수 있어요.",
    ],
    points: [
      "버킷: <b>전역 유일 이름 · 리전 소속</b> · 설정 단위",
      "객체: <b>키 + 데이터 + 메타데이터 + 버전 · 태그</b>",
      "폴더 없음 — <b>접두사</b>가 폴더처럼 보일 뿐",
      "<b>버전 관리</b>: 이전 버전 보존, 삭제 = 삭제 마커",
      "<b>접두사별</b> 높은 처리량 · <b>Object Lock</b>",
    ],
    practice: [
      { tag: "Django", text: "업로드 파일 키를 'uploads/{user_id}/{uuid}.jpg'처럼 원본 파일명 대신 UUID로 만드세요. 같은 이름 파일의 덮어쓰기를 막고, 사용자 입력이 키에 그대로 들어가 생기는 문제(특수문자·경로 조작)도 피할 수 있어요. 원본 이름은 DB나 메타데이터에 저장해요." },
      { tag: "AWS", text: "중요 데이터 버킷은 버전 관리를 켜고, 수명 주기로 '이전 버전은 30일 후 삭제'를 함께 설정하세요. 실수로 덮어쓴 파일을 한 달 동안 복구할 수 있으면서 저장 비용이 무한히 늘지 않아요." },
    ],
    tables: [{
      title: "객체 구성 요소",
      head: ["요소", "설명", "예"],
      rows: [
        ["키", "버킷 안의 전체 이름", "uploads/2026/photo.jpg"],
        ["데이터", "파일 바이트", "최대 5TB"],
        ["시스템 메타데이터", "S3가 관리하는 속성", "Content-Type · ETag"],
        ["사용자 메타데이터", "x-amz-meta-*", "x-amz-meta-owner"],
        ["버전 ID · 태그", "버전 식별 · 분류", "project=web"],
      ],
    }],
    terms: [
      ["버킷", "S3 객체를 담는 전역 유일 이름의 컨테이너"],
      ["키", "버킷 안에서 객체를 식별하는 전체 이름"],
      ["접두사(prefix)", "키의 앞부분, 폴더처럼 쓰이는 문자열"],
      ["삭제 마커", "버전 관리 버킷에서 삭제를 표시하는 특수 버전"],
      ["Object Lock", "일정 기간 객체 삭제·덮어쓰기를 막는 기능"],
    ],
  },

  /* ---------- 10-3 수명 주기 ---------- */
  {
    id: "lifecycle", file: "ch10/03-lifecycle.html",
    title: "버킷·객체 수명 주기",
    summary: "수명 주기 규칙으로 객체를 일정 기간 후 더 저렴한 스토리지 클래스로 옮기거나 자동 삭제해 비용을 줄인다",
    analogy: {
      icon: "📦", title: "창고 재고 순환",
      text: [
        "자주 꺼내는 물건은 <b>매장 진열대</b>, 가끔 찾는 건 <b>뒤쪽 창고</b>, 거의 안 보는 서류는 <b>외곽 보관 창고</b>로 옮겨요. 보관 기한이 지나면 <b>폐기</b>해요.",
        "수명 주기 규칙은 이 순환을 <b>날짜 기준으로 자동</b>으로 해 줘요.",
      ],
    },
    scene: {
      nodes: [
        { id: "st", kind: "box", label: "Standard (생성)", x: 30, y: 60, w: 160, h: 50, color: "green" },
        { id: "ia", kind: "box", label: "Standard-IA (30일 후)", x: 220, y: 60, w: 170, h: 50, color: "blue" },
        { id: "gl", kind: "box", label: "Glacier Flexible (90일 후)", x: 420, y: 60, w: 180, h: 50, color: "purple" },
        { id: "ex", kind: "box", label: "삭제 (365일 후)", x: 630, y: 60, w: 140, h: 50, color: "red" },
        { id: "flt", kind: "box", label: "필터: 접두사 logs/ · 태그 · 객체 크기", x: 30, y: 170, w: 370, h: 46, color: "orange", hidden: true },
        { id: "nv", kind: "box", label: "이전 버전 30일 후 삭제", x: 420, y: 170, w: 350, h: 46, color: "red", hidden: true },
        { id: "mp", kind: "box", label: "미완료 멀티파트 업로드 7일 후 중단", x: 30, y: 250, w: 370, h: 46, color: "orange", hidden: true },
        { id: "min", kind: "box", label: "주의: 최소 보관 기간 · 작은 객체 · 전환 요금", x: 420, y: 250, w: 350, h: 46, color: "purple", hidden: true },
      ],
      links: [{ from: "st", to: "ia" }, { from: "ia", to: "gl" }, { from: "gl", to: "ex" }],
    },
    steps: [
      { title: "전환 작업", text: "<b>전환(Transition)</b> 규칙은 생성 후 N일이 지난 객체를 더 싼 스토리지 클래스로 옮겨요.",
        do: [{ move: { path: "st ia gl", label: "시간 경과", color: "blue" } }] },
      { title: "만료 작업", text: "<b>만료(Expiration)</b> 규칙은 N일이 지난 객체를 자동 삭제해요. 로그·임시 파일에 딱 맞아요.",
        do: [{ move: { path: "gl ex", label: "만료", color: "red" } }] },
      { title: "필터", text: "규칙은 <b>접두사·태그·객체 크기</b>로 범위를 정해요. logs/만, 또는 temp=true 태그만 대상으로 할 수 있어요.",
        do: [{ show: "flt" }, { hl: "flt" }] },
      { title: "버전·멀티파트 정리", text: "<b>이전 버전</b>을 N일 후 삭제하고, 실패해 남은 <b>미완료 멀티파트 업로드</b>를 정리해요. 보이지 않는 비용의 주범이에요.",
        do: [{ show: "nv mp" }, { hl: "nv mp" }] },
      { title: "주의점", text: "IA·Glacier는 <b>최소 보관 기간</b>이 있어 일찍 지우면 남은 기간도 과금돼요. 아주 작은 객체는 전환 요금이 더 클 수 있어요.",
        do: [{ show: "min" }, { hl: "min" }] },
    ],
    explain: [
      "<b>S3 수명 주기(Lifecycle) 구성</b>은 버킷에 설정하는 규칙 모음으로, 객체의 나이(생성 후 일수)나 날짜에 따라 자동 작업을 해요. 작업은 (1) <b>전환 작업(Transition)</b> — 다른 스토리지 클래스로 이동(예: 30일 후 Standard-IA, 90일 후 Glacier Flexible Retrieval, 180일 후 Deep Archive), (2) <b>만료 작업(Expiration)</b> — 객체 삭제(버전 관리 버킷에서는 현재 버전에 삭제 마커 추가)예요. 규칙마다 <b>필터</b>(접두사, 객체 태그, 객체 크기 최소·최대)로 대상을 정하고, 한 버킷에 여러 규칙을 둘 수 있어요. 규칙은 하루 한 번 정도 비동기로 적용돼요.",
      "<b>버전 관리 버킷과 정리 작업</b>: (1) <b>이전(noncurrent) 버전 전환·만료</b> — 덮어써지거나 삭제된 이전 버전을 N일 후 싼 클래스로 옮기거나 삭제, 보존할 최근 이전 버전 개수 지정 가능, (2) <b>만료된 삭제 마커 제거</b> — 이전 버전이 모두 없어진 삭제 마커 정리, (3) <b>미완료 멀티파트 업로드 중단</b> — 업로드 도중 실패해 남은 조각들은 목록에 보이지 않지만 저장 요금이 나가므로 '7일 후 중단' 규칙을 모든 버킷에 두는 게 좋아요.",
      "<b>비용 주의점</b>: (1) <b>최소 보관 기간</b> — Standard-IA·One Zone-IA는 30일, Glacier Instant·Flexible Retrieval은 90일, Deep Archive는 180일이라 그 전에 삭제·전환하면 남은 기간만큼 과금돼요, (2) Standard에서 IA로는 생성 후 최소 30일이 지나야 전환할 수 있어요, (3) <b>전환 요청 요금</b>이 객체 수만큼 붙어서 아주 작은 객체가 많으면 절약보다 비용이 더 클 수 있어요(128KB 미만 객체는 기본적으로 전환하지 않도록 동작), (4) IA·Glacier에는 <b>검색 요금</b>이 있어요. 접근 패턴을 모르면 수명 주기 대신 <b>S3 Intelligent-Tiering</b>(10-4)을 쓰는 게 안전해요. S3 Storage Lens·스토리지 클래스 분석으로 접근 패턴을 먼저 확인해요.",
    ],
    points: [
      "<b>전환</b>: N일 후 더 싼 클래스로 / <b>만료</b>: N일 후 삭제",
      "필터: <b>접두사 · 태그 · 객체 크기</b>",
      "<b>이전 버전 · 삭제 마커 · 미완료 멀티파트</b> 정리",
      "<b>최소 보관 기간</b>(30·90·180일) · 전환 요금",
      "접근 패턴 모르면 <b>Intelligent-Tiering</b>",
    ],
    practice: [
      { tag: "AWS", text: "ALB·CloudFront 액세스 로그 버킷에는 '30일 후 Standard-IA, 90일 후 Glacier Flexible Retrieval, 365일 후 삭제' 규칙을 두세요. 로그는 최근 것만 자주 보고 오래된 건 감사용으로만 보관하므로 비용이 크게 줄어요." },
      { tag: "Django", text: "엑셀 내보내기처럼 임시로 만드는 파일은 'exports/' 접두사에 저장하고 '1일 후 만료' 규칙을 걸어 두세요. 삭제 배치 작업을 따로 만들 필요가 없어요." },
    ],
    tables: [{
      title: "수명 주기 규칙 예",
      head: ["대상", "규칙", "목적"],
      rows: [
        ["logs/", "30일 IA → 90일 Glacier → 365일 삭제", "로그 보관 비용"],
        ["exports/", "1일 후 만료", "임시 파일 자동 정리"],
        ["이전 버전", "30일 후 삭제", "버전 관리 비용"],
        ["모든 객체", "미완료 멀티파트 7일 후 중단", "숨은 비용 제거"],
      ],
    }],
    terms: [
      ["수명 주기 구성", "객체를 자동 전환·삭제하는 버킷 규칙"],
      ["전환 작업", "객체를 다른 스토리지 클래스로 옮기는 규칙"],
      ["만료 작업", "객체를 자동 삭제하는 규칙"],
      ["최소 보관 기간", "그 전에 삭제해도 과금되는 최소 저장 기간"],
      ["이전 버전", "버전 관리에서 현재가 아닌 과거 버전"],
    ],
  },

  /* ---------- 10-4 스토리지 클래스 ---------- */
  {
    id: "storage-classes", file: "ch10/04-storage-classes.html",
    title: "스토리지 클래스: Standard와 S3-IA",
    summary: "S3는 접근 빈도에 따라 가격이 다른 스토리지 클래스를 제공한다. 자주 쓰면 Standard, 가끔이면 Standard-IA, 패턴을 모르면 Intelligent-Tiering",
    analogy: {
      icon: "🅿️", title: "주차장 요금제",
      text: [
        "<b>매일 쓰는 차</b>는 집 앞 주차장(Standard) — 월 요금은 비싸도 꺼낼 때 돈이 안 들어요.",
        "<b>가끔 쓰는 차</b>는 외곽 주차장(Standard-IA) — 월 요금은 싸지만 <b>꺼낼 때마다 출차 요금</b>이 있어요. 어떻게 쓸지 모르겠으면 <b>자동으로 옮겨 주는 서비스</b>(Intelligent-Tiering)를 써요.",
      ],
    },
    scene: {
      nodes: [
        { id: "std", kind: "box", label: "Standard: 자주 접근 · 검색 요금 없음", x: 30, y: 30, w: 360, h: 50, color: "green" },
        { id: "it", kind: "box", label: "Intelligent-Tiering: 자동 계층 이동", x: 30, y: 100, w: 360, h: 50, color: "purple" },
        { id: "ia", kind: "box", label: "Standard-IA: 가끔 접근 · 검색 요금", x: 30, y: 170, w: 360, h: 50, color: "blue" },
        { id: "oz", kind: "box", label: "One Zone-IA: AZ 1개 · 더 저렴", x: 30, y: 240, w: 360, h: 50, color: "orange" },
        { id: "gla", kind: "box", label: "Glacier 계열: 아카이브 (10-5)", x: 30, y: 305, w: 360, h: 36, color: "red" },
        { id: "axis", kind: "box", label: "아래로 갈수록: 저장 요금↓ · 검색 비용·제약↑", x: 440, y: 120, w: 330, h: 60, color: "purple", hidden: true },
        { id: "rule", kind: "box", label: "IA 주의: 최소 30일 · 최소 128KB 과금", x: 440, y: 220, w: 330, h: 60, color: "red", hidden: true },
      ],
      links: [],
    },
    steps: [
      { title: "Standard", text: "기본 클래스예요. <b>여러 AZ</b>에 저장되고, 밀리초 접근, <b>검색 요금 없음</b>. 자주 읽는 데이터에 써요.",
        do: [{ hl: "std" }] },
      { title: "Standard-IA", text: "<b>자주 접근하지 않지만 필요하면 바로</b> 꺼내야 하는 데이터용이에요. 저장 요금이 싸지만 <b>GB당 검색 요금</b>이 있어요.",
        do: [{ hl: "ia" }] },
      { title: "One Zone-IA", text: "IA와 같지만 <b>AZ 하나</b>에만 저장해 더 싸요. AZ가 사라지면 데이터도 잃으니 <b>다시 만들 수 있는 데이터</b>에만 써요.",
        do: [{ hl: "oz" }] },
      { title: "Intelligent-Tiering", text: "접근 패턴을 <b>자동 감시</b>해 안 쓰는 객체를 싼 계층으로, 다시 쓰면 빠른 계층으로 옮겨요. 검색 요금은 없고 작은 모니터링 요금만 있어요.",
        do: [{ hl: "it" }] },
      { title: "고르는 기준", text: "아래로 갈수록 저장은 싸고 꺼내는 비용·제약은 커져요. IA는 <b>최소 30일·최소 128KB</b> 과금이 있어 작은 파일·짧은 보관엔 손해예요.",
        do: [{ show: "axis rule" }, { hl: "axis rule" }] },
    ],
    explain: [
      "<b>스토리지 클래스</b>는 같은 S3 객체를 접근 빈도·지연·내구성 요구에 따라 다른 가격으로 저장하는 옵션이에요. 객체마다 지정하고(업로드 시 또는 수명 주기 전환), 모든 클래스가 같은 S3 API로 접근돼요. 주요 클래스: (1) <b>S3 Standard</b> — 기본값. 3개 이상 AZ에 저장, 밀리초 지연, 높은 처리량, 검색 요금·최소 보관 기간 없음. 웹 콘텐츠, 자주 쓰는 데이터. (2) <b>S3 Intelligent-Tiering</b> — 객체별 접근을 모니터링해 30일 미접근 시 Infrequent Access 계층, 90일 미접근 시 Archive Instant Access 계층으로 자동 이동(선택적으로 더 깊은 아카이브 계층), 다시 접근하면 Frequent로 복귀. 검색 요금이 없고 객체당 소액 모니터링 요금(128KB 미만은 대상 외).",
      "(3) <b>S3 Standard-IA(Infrequent Access)</b> — 자주 접근하지 않지만 필요할 때 밀리초로 꺼내야 하는 데이터. 저장 요금이 Standard보다 낮은 대신 <b>GB당 검색 요금</b>이 있고, <b>최소 보관 기간 30일</b>, <b>객체당 최소 과금 크기 128KB</b>가 있어요. 백업, 재해 복구용 사본, 오래된 사용자 파일에 적합. (4) <b>S3 One Zone-IA</b> — Standard-IA와 같지만 <b>단일 AZ</b>에만 저장해 더 저렴. AZ 장애·파괴 시 데이터가 손실될 수 있어 재생성 가능한 데이터(썸네일, 다른 곳에 원본이 있는 사본)에만 써요. 그 밖에 아카이브용 <b>Glacier 계열</b>(10-5)과 초저지연·단일 AZ인 <b>S3 Express One Zone</b>이 있어요.",
      "<b>선택 방법</b>: (1) 자주 읽으면 Standard, (2) 한 달에 한 번 이하로 읽지만 즉시 필요하면 Standard-IA, (3) 다시 만들 수 있으면 One Zone-IA, (4) 접근 패턴을 예측하기 어렵거나 객체마다 다르면 <b>Intelligent-Tiering</b>, (5) 거의 안 보는 보관용은 Glacier. 계산할 땐 저장 요금만 보지 말고 <b>검색 요금 × 예상 읽기량, 요청 요금, 최소 보관 기간, 최소 객체 크기</b>를 함께 따져야 해요. 작은 파일이 아주 많거나 금방 지울 데이터는 IA로 옮기면 오히려 비싸질 수 있어요.",
    ],
    points: [
      "<b>Standard</b>: 자주 접근, 검색 요금·최소 기간 없음",
      "<b>Standard-IA</b>: 가끔 접근, <b>검색 요금 · 30일 · 128KB</b>",
      "<b>One Zone-IA</b>: AZ 1개, 재생성 가능한 데이터만",
      "<b>Intelligent-Tiering</b>: 접근 패턴 자동 계층화",
      "저장 요금 + <b>검색·요청·최소 기간</b>까지 계산",
    ],
    practice: [
      { tag: "Django", text: "사용자 업로드 원본은 Standard로 받고, 수명 주기로 90일 후 Standard-IA로 옮기세요. 썸네일처럼 원본에서 다시 만들 수 있는 파생 파일은 처음부터 One Zone-IA나 Intelligent-Tiering을 검토할 수 있어요." },
      { tag: "AWS", text: "어떤 클래스가 맞는지 모르겠다면 S3 스토리지 클래스 분석(Storage Class Analysis)을 켜서 접두사별 접근 패턴을 몇 주 관찰하세요. 데이터 없이 IA로 옮겼다가 검색 요금이 더 나오는 실수를 막을 수 있어요." },
    ],
    tables: [{
      title: "주요 스토리지 클래스 비교",
      head: ["클래스", "AZ", "검색 요금", "최소 기간", "용도"],
      rows: [
        ["Standard", "3개 이상", "없음", "없음", "자주 접근"],
        ["Intelligent-Tiering", "3개 이상", "없음 (모니터링 요금)", "없음", "패턴 불명확"],
        ["Standard-IA", "3개 이상", "있음", "30일", "가끔 접근·백업"],
        ["One Zone-IA", "1개", "있음", "30일", "재생성 가능 데이터"],
        ["Glacier 계열", "3개 이상", "있음", "90~180일", "아카이브 (10-5)"],
      ],
    }],
    terms: [
      ["스토리지 클래스", "접근 빈도별로 가격이 다른 S3 저장 옵션"],
      ["Standard-IA", "가끔 접근하는 데이터용 저렴한 클래스"],
      ["One Zone-IA", "단일 AZ에 저장하는 저렴한 IA 클래스"],
      ["Intelligent-Tiering", "접근 패턴에 따라 자동으로 계층을 옮기는 클래스"],
      ["검색 요금", "데이터를 읽을 때 GB당 부과되는 요금"],
    ],
  },

  /* ---------- 10-5 Glacier ---------- */
  {
    id: "glacier", file: "ch10/05-glacier.html",
    title: "S3 Glacier 아카이브 클래스",
    summary: "Glacier 계열은 거의 접근하지 않는 장기 보관 데이터를 아주 싸게 저장한다. 즉시 검색·유연한 검색·Deep Archive로 나뉘며 검색 시간과 비용이 다르다",
    analogy: {
      icon: "🏔️", title: "산속 문서 보관소",
      text: [
        "법적으로 오래 보관해야 하지만 거의 보지 않는 서류는 <b>임대료가 아주 싼 산속 보관소</b>에 맡겨요.",
        "꺼내려면 <b>신청 후 기다려야</b> 하고, 급행은 비싸요. 다만 '분기에 한 번은 바로 꺼내야 하는' 서류용 <b>즉시 꺼내기 칸</b>도 있어요.",
      ],
    },
    scene: {
      nodes: [
        { id: "gir", kind: "box", label: "Glacier Instant Retrieval: 밀리초 · 분기 1회 접근", x: 30, y: 30, w: 450, h: 50, color: "blue" },
        { id: "gfr", kind: "box", label: "Glacier Flexible Retrieval: 분 ~ 시간", x: 30, y: 105, w: 450, h: 50, color: "purple" },
        { id: "gda", kind: "box", label: "Glacier Deep Archive: 12 ~ 48시간 · 가장 저렴", x: 30, y: 180, w: 450, h: 50, color: "red" },
        { id: "rest", kind: "box", label: "복원 요청 → 임시 사본 (N일)", x: 530, y: 105, w: 240, h: 50, color: "orange", hidden: true },
        { id: "tier", kind: "box", label: "신속 · 표준 · 대량 검색 옵션", x: 530, y: 180, w: 240, h: 50, color: "orange", hidden: true },
        { id: "lock", kind: "box", label: "규정 준수 보관: Object Lock (WORM)", x: 30, y: 270, w: 450, h: 46, color: "green", hidden: true },
      ],
      links: [{ id: "lr", from: "gfr", to: "rest", hidden: true }],
    },
    steps: [
      { title: "Instant Retrieval", text: "<b>밀리초</b>로 바로 꺼낼 수 있는 아카이브예요. 분기에 한 번 정도 보는 데이터(의료 영상, 오래된 사진)에 적합해요.",
        do: [{ hl: "gir" }] },
      { title: "Flexible Retrieval", text: "꺼내려면 <b>복원 요청</b>을 해야 해요. 신속(분 단위)·표준(몇 시간)·대량(더 오래, 저렴) 중 골라요.",
        do: [{ hl: "gfr" }] },
      { title: "Deep Archive", text: "<b>가장 저렴</b>한 클래스예요. 복원에 <b>12~48시간</b>이 걸려요. 수년 보관해야 하는 규정·감사 데이터용이에요.",
        do: [{ hl: "gda" }] },
      { title: "복원", text: "Flexible·Deep Archive는 <b>복원 요청</b> 후 지정한 기간 동안 <b>임시 사본</b>이 만들어져 읽을 수 있어요. 원본은 그대로 아카이브에 남아요.",
        do: [{ show: "rest tier lr" }, { move: { path: "gfr rest", label: "RestoreObject", color: "orange" } }] },
      { title: "규정 준수", text: "<b>Object Lock</b>(WORM)으로 일정 기간 삭제·변경을 막아 법적 보관 요건을 지켜요. 최소 보관 기간(90·180일)도 기억해요.",
        do: [{ show: "lock" }, { hl: "lock" }] },
    ],
    explain: [
      "<b>S3 Glacier 스토리지 클래스</b>는 장기 보관(아카이브)용으로 저장 요금이 매우 낮은 대신 검색 비용·시간이 드는 클래스들이에요. (1) <b>S3 Glacier Instant Retrieval</b> — 밀리초 검색, 분기 1회 정도 접근하는 데이터, Standard-IA보다 저장은 더 싸고 검색은 더 비쌈, 최소 보관 90일·최소 과금 128KB. (2) <b>S3 Glacier Flexible Retrieval</b>(구 S3 Glacier) — 객체를 읽으려면 먼저 <b>복원</b>해야 하고, 검색 옵션은 <b>신속</b>(보통 1~5분), <b>표준</b>(보통 3~5시간), <b>대량</b>(보통 5~12시간, 무료 또는 매우 저렴). 최소 보관 90일. (3) <b>S3 Glacier Deep Archive</b> — 가장 저렴, 표준 검색 12시간 이내·대량 48시간 이내, 최소 보관 180일. 수년~수십 년 보관용 테이프 대체예요.",
      "<b>복원(Restore)</b>: Flexible Retrieval·Deep Archive 객체는 GET 전에 RestoreObject로 복원을 요청하고, 지정한 일수 동안 Standard 클래스의 <b>임시 사본</b>이 만들어져요(그 기간만큼 사본 저장 요금 추가). 복원 완료는 S3 이벤트 알림·EventBridge로 받을 수 있고, S3 Batch Operations로 대량 복원을 할 수 있어요. 원본 객체는 아카이브 클래스에 그대로 남아요. 영구적으로 다른 클래스로 옮기려면 복원 후 복사해야 해요.",
      "<b>쓰임과 주의</b>: 법정 보관 의무가 있는 회계·의료·로그 데이터, 원본 미디어 아카이브, 오래된 백업이 대표 용도예요. <b>Object Lock</b>(거버넌스·규정 준수 모드, 법적 보존)으로 WORM 보관을 강제할 수 있어요. 주의할 점은 (1) <b>최소 보관 기간</b>(90·180일) 전 삭제 시 남은 기간 과금, (2) 객체당 메타데이터 오버헤드 때문에 아주 작은 파일이 많으면 비효율 — 묶어서(tar·zip) 저장, (3) 검색 시간이 서비스 복구 목표(RTO)에 맞는지 확인이에요. 참고로 별도 서비스였던 'S3 Glacier 볼트(Vault)' API는 예전 방식이고, 지금은 S3 버킷의 스토리지 클래스로 쓰는 게 일반적이에요.",
    ],
    points: [
      "<b>Instant Retrieval</b>: 밀리초, 분기 1회 접근",
      "<b>Flexible Retrieval</b>: 복원 필요, 신속·표준·대량 (분~시간)",
      "<b>Deep Archive</b>: 최저가, 12~48시간",
      "복원 = <b>임시 사본</b>, 최소 보관 <b>90·180일</b>",
      "<b>Object Lock</b>으로 규정 준수 보관",
    ],
    practice: [
      { tag: "AWS", text: "법적으로 7년 보관해야 하는 회계 PDF는 업로드 시 바로 Glacier Deep Archive로 저장하거나, 1년 후 Deep Archive로 전환하는 수명 주기를 걸고, Object Lock 규정 준수 모드로 보존 기간을 지정하세요. 관리자도 기간 내에는 삭제할 수 없어요." },
      { tag: "실무", text: "재해 복구 계획에 Glacier 백업을 넣었다면 복원 시간을 실제로 측정해 보세요. Deep Archive는 수십 시간이 걸릴 수 있어 '몇 시간 안에 복구' 같은 목표에는 맞지 않아요. 목표 복구 시간에 맞게 최근 백업은 Standard-IA, 오래된 백업만 Glacier에 두는 식으로 나눠요." },
    ],
    tables: [{
      title: "Glacier 계열 비교",
      head: ["클래스", "검색 시간", "최소 보관", "용도"],
      rows: [
        ["Instant Retrieval", "밀리초", "90일", "분기 1회 접근 아카이브"],
        ["Flexible Retrieval", "신속 분 · 표준 시간 · 대량 반나절", "90일", "백업 · 가끔 복원"],
        ["Deep Archive", "표준 12시간 · 대량 48시간 이내", "180일", "장기 규정 보관"],
      ],
    }],
    terms: [
      ["아카이브", "거의 접근하지 않는 데이터의 장기 보관"],
      ["복원(Restore)", "아카이브 객체의 임시 읽기용 사본을 만드는 작업"],
      ["신속 검색", "추가 요금으로 분 단위에 복원하는 옵션"],
      ["Object Lock", "일정 기간 객체 삭제·변경을 막는 WORM 기능"],
      ["RTO", "장애 후 서비스를 복구해야 하는 목표 시간"],
    ],
  },
];
