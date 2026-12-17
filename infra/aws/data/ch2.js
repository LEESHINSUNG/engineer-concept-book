/* 챕터 2. EC2 */
window.BOOK.chapters.find((c) => c.id === "ch2").concepts = [
  /* ---------- 2-1 EC2 ---------- */
  {
    id: "ec2", file: "ch2/01-ec2.html",
    title: "EC2: 클라우드의 가상 서버",
    summary: "EC2는 몇 분 만에 만들고 지울 수 있는 가상 서버다. AMI·인스턴스 유형·네트워크·보안 그룹·스토리지를 골라 시작한다",
    analogy: {
      icon: "🚙", title: "옵션을 골라 바로 받는 렌터카",
      text: [
        "렌터카는 <b>차종(인스턴스 유형)</b>, <b>내비·짐칸(스토리지)</b>, <b>주차 구역(VPC·서브넷)</b>을 고르면 바로 받아요. 반납하면 요금이 멈추죠.",
        "EC2도 설정을 골라 <b>시작(launch)</b>하고, 필요 없으면 <b>중지</b>하거나 <b>종료</b>해요. 차 열쇠는 <b>키 페어</b>예요.",
      ],
    },
    scene: {
      nodes: [
        { id: "ami", kind: "box", label: "AMI: OS · 소프트웨어 이미지", x: 30, y: 30, w: 260, h: 42, color: "blue" },
        { id: "type", kind: "box", label: "인스턴스 유형: CPU · 메모리", x: 30, y: 85, w: 260, h: 42, color: "orange" },
        { id: "net", kind: "box", label: "VPC · 서브넷 · 보안 그룹", x: 30, y: 140, w: 260, h: 42, color: "purple" },
        { id: "sto", kind: "box", label: "스토리지: EBS 볼륨", x: 30, y: 195, w: 260, h: 42, color: "green" },
        { id: "key", kind: "box", label: "키 페어 · IAM 역할 · 사용자 데이터", x: 30, y: 250, w: 260, h: 42, color: "red" },
        { id: "inst", kind: "box", label: "EC2 인스턴스 (running)", x: 380, y: 135, w: 200, h: 52, color: "orange" },
        { id: "life", kind: "box", label: "pending → running ⇄ stopped → terminated", x: 350, y: 270, w: 420, h: 46, color: "blue", hidden: true },
        { id: "meta", kind: "box", label: "메타데이터 IMDSv2", x: 620, y: 135, w: 150, h: 52, color: "purple", hidden: true },
      ],
      links: [{ from: "ami", to: "inst" }, { from: "type", to: "inst" }, { from: "net", to: "inst" }, { from: "sto", to: "inst" }, { from: "key", to: "inst" }, { id: "lm", from: "inst", to: "meta", dashed: true, hidden: true }],
    },
    steps: [
      { title: "EC2", text: "Elastic Compute Cloud는 AWS의 <b>가상 서버</b> 서비스예요. 서버 한 대를 <b>인스턴스</b>라고 불러요.",
        do: [{ hl: "inst" }] },
      { title: "시작할 때 고르는 것", text: "<b>AMI</b>(OS 이미지), <b>인스턴스 유형</b>, <b>VPC·서브넷·보안 그룹</b>, <b>EBS 볼륨</b>, 키 페어·IAM 역할·사용자 데이터를 정해요.",
        do: [{ hl: "ami type net sto key" }, { move: [{ path: "ami inst", label: "이미지", color: "blue" }, { path: "type inst", label: "사양", color: "orange", delay: 200 }] }] },
      { title: "수명 주기", text: "<b>중지(stop)</b>하면 컴퓨팅 요금은 멈추고 EBS는 남아요. <b>종료(terminate)</b>하면 인스턴스가 삭제돼요.",
        do: [{ show: "life" }, { hl: "life" }] },
      { title: "과금", text: "실행 중인 시간만큼 과금돼요(리눅스는 <b>초 단위</b>, 최소 60초). 중지 상태여도 EBS·Elastic IP 요금은 나가요.",
        do: [{ hl: "inst sto" }] },
      { title: "인스턴스 메타데이터", text: "인스턴스 안에서 <b>메타데이터 서비스</b>로 자기 ID·IP·IAM 역할 자격 증명을 조회해요. 보안상 <b>IMDSv2</b>(토큰 방식)를 써요.",
        do: [{ show: "meta lm" }, { move: { path: "inst meta", label: "조회", color: "purple" } }] },
    ],
    explain: [
      "<b>Amazon EC2(Elastic Compute Cloud)</b>는 크기를 조절할 수 있는 가상 서버를 제공하는 AWS의 가장 기본적인 컴퓨팅 서비스예요(IaaS). 물리 서버 위에서 하이퍼바이저(현재는 AWS Nitro 시스템)가 여러 인스턴스를 격리해 실행해요. 인스턴스를 시작할 때 (1) <b>AMI</b>(OS와 소프트웨어가 담긴 이미지, 챕터 5), (2) <b>인스턴스 유형</b>(2-2), (3) <b>네트워크</b>(VPC·서브넷·퍼블릭 IP 여부, 챕터 3), (4) <b>보안 그룹</b>(방화벽), (5) <b>스토리지</b>(2-4), (6) <b>키 페어</b>(2-5), (7) <b>IAM 인스턴스 프로파일</b>(챕터 4), (8) <b>사용자 데이터</b>(2-6)를 정해요.",
      "<b>수명 주기</b>: pending → running → (stopping → stopped → pending → running) → shutting-down → terminated. <b>중지</b>하면 컴퓨팅 요금은 멈추고 EBS 볼륨은 유지되지만, 다시 시작하면 보통 다른 물리 호스트로 옮겨지고 자동 할당 퍼블릭 IP가 바뀌어요. <b>종료</b>하면 인스턴스가 사라지고, 기본 설정상 루트 EBS 볼륨도 함께 삭제돼요(DeleteOnTermination). 실수로 지우지 않게 <b>종료 방지</b> 옵션을 켤 수 있어요. 리눅스 인스턴스는 보통 초 단위로 과금돼요.",
      "<b>운영 기본</b>: (1) 접속은 SSH 키 대신 <b>Systems Manager Session Manager</b>를 쓰면 22번 포트를 열 필요가 없어요, (2) 인스턴스 안에서 AWS API를 호출할 땐 액세스 키를 넣지 말고 <b>IAM 역할</b>을 붙여요(자격 증명은 메타데이터 서비스로 자동 제공), (3) 메타데이터는 <b>IMDSv2</b>(세션 토큰 필수)로 강제해 SSRF 공격 위험을 줄여요, (4) 서버 한 대는 언제든 장애가 날 수 있다고 보고 여러 AZ·오토 스케일링(챕터 5)으로 설계해요.",
    ],
    points: [
      "EC2 = AWS의 <b>가상 서버</b> (IaaS)",
      "시작: <b>AMI · 유형 · 네트워크 · 보안 그룹 · 스토리지 · 키</b>",
      "<b>중지</b>는 EBS 유지, <b>종료</b>는 삭제",
      "AWS API는 <b>IAM 역할</b>로, 메타데이터는 <b>IMDSv2</b>",
      "접속은 <b>Session Manager</b>로 포트 22 닫기",
    ],
    practice: [
      { tag: "Django", text: "EC2에서 Django를 띄울 때 settings에 AWS 액세스 키를 넣지 말고, S3 권한이 있는 IAM 역할을 인스턴스에 붙이세요. boto3·django-storages가 메타데이터 서비스에서 임시 자격 증명을 자동으로 가져와요." },
      { tag: "AWS", text: "테스트용 인스턴스를 자주 만든다면 이름 태그와 'Owner', 'Expire' 같은 태그를 붙이는 습관을 들이세요. 비용 탐색기에서 태그별로 비용을 보고, 잊힌 인스턴스를 찾기 쉬워져요." },
    ],
    tables: [{
      title: "중지 vs 종료",
      head: ["", "중지 (stop)", "종료 (terminate)"],
      rows: [
        ["컴퓨팅 요금", "멈춤", "멈춤"],
        ["EBS 루트 볼륨", "유지 (요금 발생)", "기본적으로 삭제"],
        ["자동 퍼블릭 IP", "재시작 시 변경", "반납"],
        ["인스턴스 스토어 데이터", "사라짐", "사라짐"],
        ["다시 시작", "가능", "불가"],
      ],
    }],
    terms: [
      ["EC2", "AWS의 크기 조절 가능한 가상 서버 서비스"],
      ["인스턴스", "EC2에서 실행되는 가상 서버 한 대"],
      ["Nitro", "EC2 인스턴스를 실행하는 AWS의 가상화 시스템"],
      ["IMDSv2", "토큰 기반으로 보호된 인스턴스 메타데이터 서비스"],
      ["Session Manager", "포트를 열지 않고 인스턴스에 접속하는 SSM 기능"],
    ],
  },

  /* ---------- 2-2 인스턴스 유형 ---------- */
  {
    id: "instance-types", file: "ch2/02-instance-types.html",
    title: "인스턴스 유형",
    summary: "인스턴스 유형은 CPU·메모리·스토리지·네트워크 조합이다. 이름(m7g.large)에 패밀리·세대·속성·크기가 담겨 있다",
    analogy: {
      icon: "🚚", title: "용도별 차종",
      text: [
        "짐을 많이 실으면 <b>트럭</b>, 빨리 달리려면 <b>스포츠카</b>, 무난하게는 <b>세단</b>을 고르죠.",
        "EC2도 <b>범용(M)·컴퓨팅(C)·메모리(R)·스토리지(I)·가속(G·P)</b> 같은 패밀리가 있고, 같은 차종 안에서 크기(large, xlarge…)를 골라요.",
      ],
    },
    scene: {
      nodes: [
        { id: "name", kind: "box", label: "m 7 g . large", x: 230, y: 25, w: 340, h: 60, color: "blue" },
        { id: "f", kind: "box", label: "패밀리: m = 범용", x: 30, y: 130, w: 175, h: 46, color: "orange", hidden: true },
        { id: "g", kind: "box", label: "세대: 7", x: 220, y: 130, w: 170, h: 46, color: "green", hidden: true },
        { id: "a", kind: "box", label: "속성: g = Graviton", x: 405, y: 130, w: 175, h: 46, color: "purple", hidden: true },
        { id: "s", kind: "box", label: "크기: large", x: 595, y: 130, w: 175, h: 46, color: "red", hidden: true },
        { id: "fam", kind: "box", label: "T 버스터블 · M 범용 · C 컴퓨팅 · R 메모리 · I 스토리지 · G/P 가속", x: 30, y: 220, w: 740, h: 46, color: "blue", hidden: true },
        { id: "how", kind: "box", label: "작게 시작 → CloudWatch로 측정 → 크기 조정 (right-sizing)", x: 30, y: 285, w: 740, h: 46, color: "green", hidden: true },
      ],
      links: [{ id: "l1", from: "name", to: "f", hidden: true }, { id: "l2", from: "name", to: "g", hidden: true }, { id: "l3", from: "name", to: "a", hidden: true }, { id: "l4", from: "name", to: "s", hidden: true }],
    },
    steps: [
      { title: "이름 읽기", text: "<b>m7g.large</b>처럼 이름 하나에 정보가 다 들어 있어요. 앞에서부터 패밀리·세대·속성·크기예요.",
        do: [{ hl: "name" }] },
      { title: "패밀리와 세대", text: "<b>m</b>은 범용 패밀리, <b>7</b>은 세대예요. 같은 패밀리면 보통 <b>최신 세대가 가격 대비 성능</b>이 좋아요.",
        do: [{ show: "f g l1 l2" }, { hl: "f g" }] },
      { title: "속성과 크기", text: "<b>g</b>=Graviton(ARM), i=Intel, a=AMD, d=로컬 NVMe, n=고성능 네트워크 등. <b>크기</b>가 한 단계 커질 때마다 vCPU·메모리가 대략 두 배예요.",
        do: [{ show: "a s l3 l4" }, { hl: "a s" }] },
      { title: "패밀리 고르기", text: "웹 서버는 <b>M·T</b>, 배치·인코딩은 <b>C</b>, 캐시·DB는 <b>R</b>, 고IO DB는 <b>I</b>, ML·그래픽은 <b>G·P</b> 같은 식으로 고르기 시작해요.",
        do: [{ show: "fam" }, { hl: "fam" }] },
      { title: "알맞은 크기", text: "처음부터 크게 잡지 말고 <b>측정 후 조정</b>(right-sizing)해요. 중지 → 유형 변경 → 시작으로 바꿀 수 있어요.",
        do: [{ show: "how" }, { hl: "how" }] },
    ],
    explain: [
      "<b>인스턴스 유형</b>은 vCPU 수, 메모리, 스토리지, 네트워크 성능의 조합이에요. 이름 규칙은 <b>패밀리 + 세대 + 추가 속성 . 크기</b>예요. 예: <b>m7g.large</b> = 범용(m) 7세대, Graviton 프로세서(g), large 크기. <b>c6i.2xlarge</b> = 컴퓨팅 최적화 6세대 Intel, 2xlarge. 속성 글자로는 g(AWS Graviton, ARM), i(Intel), a(AMD), d(로컬 NVMe 인스턴스 스토어), n(향상된 네트워크), e(추가 메모리·스토리지) 등이 있어요.",
      "<b>주요 패밀리</b>: (1) <b>범용</b> — T(버스터블, 2-3), M(균형 잡힌 CPU·메모리, 웹·앱 서버), (2) <b>컴퓨팅 최적화</b> — C(배치, 인코딩, 고성능 웹, 게임 서버), (3) <b>메모리 최적화</b> — R, X(인메모리 DB·캐시·대용량 분석), (4) <b>스토리지 최적화</b> — I, D(고 IOPS DB, 데이터 웨어하우스), (5) <b>가속 컴퓨팅</b> — P, G, Inf, Trn(머신러닝 학습·추론, 그래픽). 크기는 nano, micro, small, medium, large, xlarge, 2xlarge…로 커지고 보통 한 단계마다 자원과 가격이 두 배예요. 물리 서버 전체를 쓰는 .metal 크기도 있어요.",
      "<b>선택 요령</b>: (1) 워크로드의 병목이 CPU인지 메모리인지 IO인지 파악, (2) 같은 패밀리면 최신 세대 우선, (3) ARM 기반 <b>Graviton</b>은 같은 성능에서 가격이 낮은 경우가 많아 Python·Node·Java·컨테이너 워크로드에 검토할 만해요(네이티브 라이브러리의 ARM 지원 확인), (4) 작게 시작해 CloudWatch 지표와 AWS Compute Optimizer 권고로 <b>크기를 조정</b>, (5) 리전·AZ마다 제공되는 유형이 다를 수 있어요. 유형 변경은 EBS 기반 인스턴스라면 중지 후 바꾸고 다시 시작하면 돼요.",
    ],
    points: [
      "이름 = <b>패밀리 · 세대 · 속성 . 크기</b> (m7g.large)",
      "<b>T·M</b> 범용, <b>C</b> 컴퓨팅, <b>R·X</b> 메모리, <b>I·D</b> 스토리지, <b>G·P</b> 가속",
      "크기 한 단계 ≈ <b>자원·가격 두 배</b>",
      "<b>최신 세대 · Graviton</b> 검토",
      "<b>측정 후 크기 조정</b>(right-sizing)",
    ],
    practice: [
      { tag: "Django", text: "작은 Django 앱은 t4g.small(또는 t3.small) 정도로 시작해 CPU·메모리 지표를 1~2주 관찰하세요. Gunicorn 워커가 메모리를 많이 먹는다면 C보다 M이나 R 패밀리가 맞을 수 있어요." },
      { tag: "AWS", text: "Graviton으로 바꿀 때는 Docker 이미지를 linux/arm64용으로도 빌드해야 해요. psycopg2·Pillow 같은 네이티브 확장은 대부분 ARM 휠을 제공하지만, 배포 전에 스테이징에서 먼저 확인하세요." },
    ],
    tables: [{
      title: "패밀리별 용도",
      head: ["분류", "패밀리 예", "적합한 워크로드"],
      rows: [
        ["범용", "T · M", "웹·앱 서버, 개발 환경"],
        ["컴퓨팅 최적화", "C", "배치, 인코딩, 고성능 API"],
        ["메모리 최적화", "R · X", "캐시, 인메모리 DB, 분석"],
        ["스토리지 최적화", "I · D", "고 IOPS DB, 로그 처리"],
        ["가속 컴퓨팅", "P · G · Inf · Trn", "ML 학습·추론, 그래픽"],
      ],
    }],
    terms: [
      ["인스턴스 유형", "vCPU·메모리·스토리지·네트워크의 조합"],
      ["vCPU", "인스턴스에 할당된 가상 CPU 스레드"],
      ["Graviton", "AWS가 설계한 ARM 기반 프로세서"],
      ["right-sizing", "실제 사용량에 맞게 인스턴스 크기를 조정하는 것"],
    ],
  },

  /* ---------- 2-3 CPU 크레딧 ---------- */
  {
    id: "cpu-credits", file: "ch2/03-cpu-credits.html",
    title: "버스터블 인스턴스와 CPU 크레딧",
    summary: "T 패밀리는 평소 기준 성능 이하로 돌며 크레딧을 모으고, 필요할 때 크레딧을 써서 순간적으로 CPU를 높인다",
    analogy: {
      icon: "🔋", title: "보조 배터리",
      text: [
        "평소에 조금만 쓰면 <b>보조 배터리가 충전</b>되고, 급할 때 그 배터리로 <b>고속 충전</b>을 해요.",
        "T 인스턴스는 <b>기준 성능 이하</b>로 쓸 때 크레딧이 쌓이고, 바쁠 때 크레딧을 써서 <b>버스트</b>해요. 배터리가 다 떨어지면 느려지거나(standard) 추가 요금으로 버텨요(unlimited).",
      ],
    },
    scene: {
      nodes: [
        { id: "base", kind: "box", label: "기준 성능: 예) vCPU의 20%", x: 30, y: 40, w: 300, h: 46, color: "blue" },
        { id: "earn", kind: "box", label: "기준 이하 사용 → 크레딧 적립", x: 30, y: 120, w: 300, h: 46, color: "green" },
        { id: "bank", kind: "box", label: "크레딧 잔액 (최대 한도 있음)", x: 420, y: 120, w: 350, h: 46, color: "orange" },
        { id: "spend", kind: "box", label: "기준 초과 사용 → 크레딧 소모 (버스트)", x: 420, y: 40, w: 350, h: 46, color: "red" },
        { id: "std", kind: "box", label: "standard: 잔액 0 → 기준 성능으로 제한", x: 30, y: 220, w: 360, h: 46, color: "purple", hidden: true },
        { id: "unl", kind: "box", label: "unlimited: 계속 버스트 → 초과분 과금", x: 410, y: 220, w: 360, h: 46, color: "red", hidden: true },
        { id: "mon", kind: "box", label: "CloudWatch: CPUCreditBalance 감시", x: 200, y: 290, w: 400, h: 44, color: "green", hidden: true },
      ],
      links: [{ from: "earn", to: "bank" }, { from: "bank", to: "spend" }],
    },
    steps: [
      { title: "기준 성능", text: "T 인스턴스는 유형마다 <b>기준 성능</b>(vCPU의 일정 %)이 정해져 있어요. 대부분 시간은 이 정도면 충분한 워크로드용이에요.",
        do: [{ hl: "base" }] },
      { title: "크레딧 적립", text: "기준보다 적게 쓰면 <b>CPU 크레딧</b>이 쌓여요. 1 크레딧 = vCPU 1개를 1분 동안 100% 쓰는 양이에요.",
        do: [{ move: { path: "earn bank", label: "적립", color: "green" } }] },
      { title: "버스트", text: "트래픽이 몰리면 쌓인 크레딧을 써서 <b>기준 이상으로</b> CPU를 써요.",
        do: [{ move: { path: "bank spend", label: "소모", color: "red" } }] },
      { title: "잔액이 바닥나면", text: "<b>standard</b> 모드는 기준 성능으로 묶여 느려지고, <b>unlimited</b> 모드는 계속 쓰되 초과분이 과금돼요.",
        do: [{ show: "std unl" }, { hl: "std unl" }] },
      { title: "모니터링", text: "<b>CPUCreditBalance</b>·CPUSurplusCreditBalance를 감시해요. 항상 기준 이상으로 쓴다면 M·C 패밀리가 더 싸고 안정적이에요.",
        do: [{ show: "mon" }, { hl: "mon" }] },
    ],
    explain: [
      "<b>버스터블 성능 인스턴스</b>(T2·T3·T3a·T4g 등)는 평소 낮은 CPU 사용률을 보이다가 가끔 높아지는 워크로드(소규모 웹사이트, 개발·테스트 환경, 마이크로서비스, 사내 도구)를 싸게 돌리기 위한 유형이에요. 유형마다 <b>기준 성능(baseline)</b>이 vCPU 사용률 %로 정해져 있고, 기준보다 적게 쓰는 동안 <b>CPU 크레딧</b>이 시간당 일정량씩 쌓여요(최대 적립 한도 있음). <b>1 CPU 크레딧 = vCPU 하나를 1분간 100% 사용</b>하는 양(또는 50%로 2분 등 같은 총량)이에요.",
      "<b>두 가지 모드</b>: (1) <b>standard</b> — 크레딧 잔액 안에서만 버스트하고, 잔액이 0이 되면 기준 성능으로 제한돼요. 비용은 예측 가능하지만 트래픽이 길게 몰리면 느려져요. (2) <b>unlimited</b> — 잔액이 없어도 계속 버스트할 수 있고, 일정 기간 평균 사용률이 기준을 넘는 만큼 <b>추가 요금(surplus credits)</b>이 붙어요. T3·T4g 등 최신 T 계열은 기본이 unlimited예요(설정으로 변경 가능). 모드는 실행 중에도 바꿀 수 있어요.",
      "<b>운영 팁</b>: CloudWatch의 <b>CPUCreditBalance</b>(잔액), CPUCreditUsage(사용량), CPUSurplusCreditBalance(unlimited 초과분)를 확인해요. standard에서 잔액이 자주 0이 되거나, unlimited에서 초과 요금이 계속 나온다면 워크로드가 '버스트형'이 아니라는 뜻이니 <b>M·C 같은 고정 성능 유형</b>이 더 싸고 성능도 안정적이에요. 반대로 사용률이 늘 낮은 서버를 M으로 돌리고 있다면 T로 바꿔 비용을 줄일 수 있어요.",
    ],
    points: [
      "T 패밀리 = <b>기준 성능 + 버스트</b>",
      "기준 이하 → <b>크레딧 적립</b>, 초과 → <b>소모</b>",
      "1 크레딧 = <b>vCPU 1개 × 100% × 1분</b>",
      "<b>standard</b>: 잔액 0이면 제한 / <b>unlimited</b>: 초과 과금",
      "늘 높은 사용률이면 <b>M·C 패밀리</b>로",
    ],
    practice: [
      { tag: "Django", text: "t3.small에서 돌던 Django 관리 화면이 월말 대량 CSV 출력 때만 느려진다면 CPUCreditBalance 그래프를 먼저 보세요. 잔액이 0까지 떨어졌다면 standard 모드 제한이 원인이에요. 대량 작업은 Celery 배치로 분리하는 것도 방법이에요." },
      { tag: "AWS", text: "CloudWatch 경보를 'CPUCreditBalance < 20' 또는 'CPUSurplusCreditsCharged > 0'으로 걸어 두면 성능 저하나 예상 밖 추가 요금을 빨리 알아챌 수 있어요." },
    ],
    tables: [{
      title: "standard vs unlimited",
      head: ["", "standard", "unlimited"],
      rows: [
        ["잔액 0일 때", "기준 성능으로 제한", "계속 버스트"],
        ["추가 요금", "없음", "기준 초과분 과금"],
        ["장점", "비용 예측 가능", "성능 유지"],
        ["주의", "피크 길면 느려짐", "늘 높으면 M·C보다 비쌈"],
      ],
    }],
    terms: [
      ["버스터블 인스턴스", "기준 성능 위로 일시적으로 CPU를 높일 수 있는 T 계열"],
      ["기준 성능", "크레딧 소모 없이 쓸 수 있는 CPU 사용률"],
      ["CPU 크레딧", "버스트에 쓰는 CPU 사용량 단위"],
      ["unlimited 모드", "잔액이 없어도 버스트하고 초과분을 과금하는 모드"],
    ],
  },

  /* ---------- 2-4 스토리지와 볼륨 ---------- */
  {
    id: "storage", file: "ch2/04-storage.html",
    title: "스토리지와 볼륨 (EBS · 인스턴스 스토어)",
    summary: "EC2의 디스크는 네트워크로 붙는 영구 볼륨 EBS와, 호스트에 붙은 빠르지만 임시인 인스턴스 스토어로 나뉜다",
    analogy: {
      icon: "💾", title: "외장 SSD vs 메모장",
      text: [
        "<b>EBS</b>는 케이블로 꽂는 <b>외장 SSD</b>예요. 컴퓨터를 바꿔도 빼서 다른 컴퓨터에 꽂으면 데이터가 그대로예요.",
        "<b>인스턴스 스토어</b>는 책상 위 <b>메모장</b>이에요. 빠르게 쓰기 좋지만 자리를 옮기면(중지·종료) 버려져요.",
      ],
    },
    scene: {
      nodes: [
        { id: "az", kind: "zone", label: "가용 영역 a", x: 30, y: 20, w: 500, h: 310, color: "blue" },
        { id: "host", kind: "zone", label: "물리 호스트", x: 50, y: 60, w: 220, h: 130, color: "orange" },
        { id: "ec2", kind: "box", label: "EC2 인스턴스", x: 70, y: 92, w: 180, h: 40, color: "orange" },
        { id: "is", kind: "box", label: "인스턴스 스토어 (임시)", x: 70, y: 145, w: 180, h: 38, color: "red" },
        { id: "ebs", kind: "box", label: "EBS 볼륨 (영구)", x: 320, y: 95, w: 190, h: 50, color: "green" },
        { id: "snap", kind: "box", label: "스냅샷 → S3에 저장 (리전 단위)", x: 560, y: 95, w: 210, h: 60, color: "purple", hidden: true },
        { id: "types", kind: "box", label: "gp3 범용 · io2 고IOPS · st1/sc1 HDD", x: 50, y: 230, w: 460, h: 44, color: "green", hidden: true },
        { id: "efs", kind: "box", label: "공유 파일은 EFS (NFS)", x: 560, y: 230, w: 210, h: 60, color: "blue", hidden: true },
      ],
      links: [{ from: "ec2", to: "ebs" }, { id: "ls", from: "ebs", to: "snap", hidden: true }],
    },
    steps: [
      { title: "EBS", text: "<b>EBS</b>는 네트워크로 연결되는 블록 스토리지예요. 인스턴스를 중지해도 데이터가 남고, 떼서 다른 인스턴스에 붙일 수 있어요.",
        do: [{ hl: "ebs" }, { move: { path: "ec2 ebs", label: "읽기·쓰기", color: "green" } }] },
      { title: "AZ에 묶인다", text: "EBS 볼륨은 <b>같은 AZ</b>의 인스턴스에만 붙일 수 있어요. AZ 안에서 자동 복제돼 내구성이 높아요.",
        do: [{ hl: "az" }] },
      { title: "볼륨 유형", text: "대부분은 <b>gp3</b>(범용 SSD, IOPS·처리량 따로 설정), 고성능 DB는 <b>io2</b>, 대용량 순차 읽기는 HDD(st1·sc1)를 써요.",
        do: [{ show: "types" }, { hl: "types" }] },
      { title: "스냅샷", text: "<b>스냅샷</b>은 볼륨의 증분 백업으로 S3에 저장돼요. 다른 AZ·리전에 볼륨을 복원하거나 AMI를 만드는 데 써요.",
        do: [{ show: "snap ls" }, { move: { path: "ebs snap", label: "백업", color: "purple" } }] },
      { title: "인스턴스 스토어와 EFS", text: "<b>인스턴스 스토어</b>는 호스트의 로컬 디스크라 매우 빠르지만 중지·종료하면 사라져요. 여러 서버가 함께 쓰려면 <b>EFS</b>를 써요.",
        do: [{ hl: "is" }, { show: "efs" }] },
    ],
    explain: [
      "<b>Amazon EBS(Elastic Block Store)</b>는 EC2에 붙이는 네트워크 기반 <b>블록 스토리지</b>예요. OS 입장에서는 일반 디스크(/dev/xvda, nvme…)로 보이고, 파일 시스템을 만들어 써요. 특징은 (1) 인스턴스 수명과 독립된 <b>영구 저장</b>, (2) <b>하나의 AZ</b>에 존재하고 같은 AZ 인스턴스에만 연결(AZ 내 자동 복제), (3) 실행 중에도 크기·유형·성능 변경 가능, (4) <b>암호화</b>(KMS) 지원 — 계정 기본 암호화를 켜 두는 게 좋아요, (5) 보통 한 번에 한 인스턴스에 연결(io1·io2는 Multi-Attach 예외).",
      "<b>볼륨 유형</b>: <b>gp3</b>(범용 SSD — 크기와 별개로 IOPS·처리량을 설정, 대부분의 기본값), gp2(이전 세대, 크기에 비례한 IOPS), <b>io2 / io2 Block Express</b>(프로비저닝 IOPS SSD — 지연에 민감한 대형 DB), <b>st1</b>(처리량 최적화 HDD — 빅데이터·로그 순차 처리), <b>sc1</b>(콜드 HDD — 드물게 접근하는 대용량). 부팅 볼륨은 SSD 유형만 쓸 수 있어요. <b>스냅샷</b>은 S3에 저장되는 증분 백업으로, 다른 AZ에 볼륨을 복원하거나 다른 리전으로 복사하고 AMI를 만드는 기반이에요. Data Lifecycle Manager나 AWS Backup으로 자동화해요.",
      "<b>인스턴스 스토어</b>는 호스트 서버에 물리적으로 붙은 로컬 디스크(NVMe 등)로, 매우 낮은 지연과 높은 IOPS를 제공하지만 <b>임시(ephemeral)</b>예요 — 인스턴스 중지·종료나 호스트 장애 시 데이터가 사라지고(재부팅은 유지), 일부 유형(d 속성 등)에서만 제공돼요. 캐시·버퍼·임시 파일·복제되는 데이터에 적합해요. 여러 인스턴스가 같은 파일을 공유해야 하면 <b>EFS</b>(관리형 NFS, 여러 AZ에서 동시 마운트)를, 객체 저장(업로드 파일·정적 파일)은 <b>S3</b>(챕터 10)를 써요.",
    ],
    points: [
      "<b>EBS</b>: 네트워크 블록 스토리지, <b>영구 · AZ 단위</b>",
      "기본은 <b>gp3</b>, 고성능 DB는 <b>io2</b>, 대용량 순차는 <b>st1·sc1</b>",
      "<b>스냅샷</b> = S3에 증분 백업, 다른 AZ·리전 복원",
      "<b>인스턴스 스토어</b>: 빠르지만 <b>중지·종료 시 사라짐</b>",
      "공유는 <b>EFS</b>, 파일 객체는 <b>S3</b>",
    ],
    practice: [
      { tag: "Django", text: "사용자 업로드 파일(MEDIA)을 EC2의 EBS에 저장하면 서버를 늘리거나 교체할 때 파일이 흩어져요. django-storages로 S3에 저장하고, EBS에는 OS·앱 코드·임시 파일만 두는 게 확장에 유리해요." },
      { tag: "AWS", text: "gp2 볼륨이 남아 있다면 gp3로 바꾸는 것만으로 같은 성능에서 비용이 줄어드는 경우가 많아요. 변경은 온라인으로 가능하지만, 변경 중에는 성능 최적화 상태가 될 때까지 시간이 걸려요." },
    ],
    tables: [{
      title: "EC2 스토리지 비교",
      head: ["", "EBS", "인스턴스 스토어", "EFS"],
      rows: [
        ["형태", "블록 (네트워크)", "블록 (로컬)", "파일 (NFS)"],
        ["지속성", "영구", "임시", "영구"],
        ["범위", "한 AZ, 한 인스턴스", "그 호스트", "여러 AZ, 여러 인스턴스"],
        ["용도", "OS·DB·앱 데이터", "캐시·임시 파일", "공유 파일"],
      ],
    }],
    terms: [
      ["EBS", "EC2용 네트워크 블록 스토리지"],
      ["gp3", "IOPS·처리량을 따로 설정하는 범용 SSD 볼륨"],
      ["스냅샷", "S3에 저장되는 EBS 볼륨의 증분 백업"],
      ["인스턴스 스토어", "호스트에 붙은 임시 로컬 디스크"],
      ["EFS", "여러 인스턴스가 공유하는 관리형 NFS 파일 시스템"],
    ],
  },

  /* ---------- 2-5 키 페어와 Elastic IP ---------- */
  {
    id: "access", file: "ch2/05-access.html",
    title: "키 페어와 Elastic IP",
    summary: "키 페어는 인스턴스 로그인용 공개키·개인키 쌍, Elastic IP는 인스턴스를 바꿔도 유지되는 고정 퍼블릭 IPv4 주소다",
    analogy: {
      icon: "🔑", title: "현관 자물쇠와 고정 주소",
      text: [
        "<b>키 페어</b>: AWS는 현관에 <b>자물쇠(공개키)</b>만 달아 두고, <b>열쇠(개인키)</b>는 처음 한 번만 나에게 줘요. 잃어버리면 복사본이 없어요.",
        "<b>Elastic IP</b>: 이사(인스턴스 교체)를 해도 <b>우편 주소가 그대로</b>인 사서함 같아요.",
      ],
    },
    scene: {
      nodes: [
        { id: "me", kind: "device", icon: "👩‍💻", label: "개발자 (개인키 .pem)", x: 80, y: 90, size: 56 },
        { id: "inst", kind: "box", label: "EC2 (공개키 authorized_keys)", x: 280, y: 65, w: 240, h: 50, color: "orange" },
        { id: "alt", kind: "box", label: "대안: Session Manager 등", x: 280, y: 145, w: 240, h: 44, color: "green", hidden: true },
        { id: "eip", kind: "box", label: "Elastic IP 203.0.113.10", x: 580, y: 65, w: 190, h: 50, color: "purple", hidden: true },
        { id: "inst2", kind: "box", label: "새 EC2 (교체)", x: 580, y: 220, w: 190, h: 46, color: "orange", hidden: true },
        { id: "cost", kind: "box", label: "퍼블릭 IPv4는 과금 · 대안: ELB · Route 53", x: 30, y: 280, w: 490, h: 46, color: "red", hidden: true },
      ],
      links: [{ from: "me", to: "inst" }, { id: "le", from: "eip", to: "inst", hidden: true }, { id: "le2", from: "eip", to: "inst2", dashed: true, hidden: true }],
    },
    steps: [
      { title: "키 페어", text: "인스턴스 생성 시 키 페어를 고르면 <b>공개키</b>가 인스턴스에 들어가고, <b>개인키(.pem)</b>는 생성할 때 <b>한 번만</b> 내려받아요.",
        do: [{ hl: "me inst" }] },
      { title: "SSH 접속", text: "ssh -i key.pem ec2-user@IP 처럼 개인키로 접속해요. 개인키는 권한을 400으로, <b>절대 저장소에 올리지 않아요</b>.",
        do: [{ move: { path: "me inst", label: "SSH 22", color: "orange" } }] },
      { title: "키 없는 접속", text: "<b>Session Manager</b>나 EC2 Instance Connect를 쓰면 키 관리·22번 포트 개방 없이 IAM 권한으로 접속해요.",
        do: [{ show: "alt" }, { hl: "alt" }] },
      { title: "Elastic IP", text: "자동 퍼블릭 IP는 <b>중지·시작하면 바뀌어요</b>. Elastic IP는 계정에 할당된 <b>고정 퍼블릭 IPv4</b>예요.",
        do: [{ show: "eip le" }, { hl: "eip" }] },
      { title: "재연결과 비용", text: "장애 시 같은 IP를 <b>새 인스턴스로 옮길</b> 수 있어요. 다만 퍼블릭 IPv4는 과금되고, 보통은 <b>ELB·Route 53</b>을 쓰는 설계가 더 나아요.",
        do: [{ show: "inst2 le2 cost" }, { move: { path: "eip inst2", label: "재연결", color: "purple" } }] },
    ],
    explain: [
      "<b>키 페어(Key Pair)</b>는 EC2 인스턴스 로그인에 쓰는 공개키·개인키 쌍이에요(RSA 또는 ED25519). AWS는 <b>공개키만 저장</b>하고, 리눅스 인스턴스는 시작할 때 그 공개키를 기본 사용자의 ~/.ssh/authorized_keys에 넣어요. 개인키는 생성 시 <b>한 번만</b> 내려받을 수 있고 AWS는 보관하지 않아서, 잃어버리면 다시 받을 방법이 없어요(볼륨을 다른 인스턴스에 붙여 키를 교체하는 등의 우회만 가능). 윈도우 인스턴스에서는 개인키로 관리자 비밀번호를 복호화해요. 직접 만든 공개키를 가져올(import) 수도 있어요.",
      "<b>키 관리와 대안</b>: 개인키는 파일 권한을 400으로 하고, 코드 저장소·공유 드라이브에 두지 않아요. 여러 명이 같은 키를 쓰면 퇴사자 관리가 어려워요. 그래서 요즘은 (1) <b>Session Manager</b>(SSM 에이전트 + IAM 권한, 포트 개방 불필요, 접속 기록 로깅), (2) <b>EC2 Instance Connect</b>(IAM 권한으로 일회용 공개키를 잠깐 밀어 넣는 방식) 같은 키 없는 접속이 권장돼요.",
      "<b>Elastic IP</b>는 계정에 할당해 두는 <b>고정 퍼블릭 IPv4 주소</b>예요. 일반적으로 자동 할당된 퍼블릭 IP는 중지·시작 때 바뀌지만, Elastic IP를 붙이면 유지돼요. 장애 시 같은 주소를 다른 인스턴스로 빠르게 다시 연결할 수 있고, 리전 단위로 관리돼요. 주의점: (1) AWS는 <b>퍼블릭 IPv4 주소에 시간당 요금</b>을 부과해요(사용 중인 Elastic IP 포함 — 세부 요금은 공식 문서 확인), (2) 할당만 하고 안 쓰는 주소도 과금, (3) 계정당 기본 한도가 있어요. 대부분의 웹 서비스는 IP를 고정하기보다 <b>ELB 뒤에 인스턴스를 두고 Route 53 도메인</b>으로 접근하는 설계가 더 유연해요. 외부 시스템이 IP 화이트리스트를 요구할 때는 Elastic IP(또는 NAT 게이트웨이의 EIP)가 유용해요.",
    ],
    points: [
      "키 페어: AWS는 <b>공개키</b>, 나는 <b>개인키(한 번만 다운로드)</b>",
      "개인키 분실 = <b>복구 불가</b>, 저장소에 올리지 않기",
      "권장: <b>Session Manager · Instance Connect</b>",
      "<b>Elastic IP</b>: 고정 퍼블릭 IPv4, 인스턴스 간 재연결",
      "퍼블릭 IPv4는 <b>과금</b> → 보통 <b>ELB + Route 53</b>",
    ],
    practice: [
      { tag: "AWS", text: "거래처 API가 '고정 IP에서만 호출 허용'을 요구하면, 앱 서버를 프라이빗 서브넷에 두고 NAT 게이트웨이에 Elastic IP를 붙여 나가는 트래픽의 출발지 IP를 고정하세요. 서버를 늘려도 등록할 IP는 하나예요." },
      { tag: "실무", text: "팀원마다 같은 .pem 파일을 메신저로 돌려 쓰고 있다면 Session Manager로 전환하세요. IAM 사용자별로 접속 권한을 주고 빼기만 하면 되고, 누가 언제 접속했는지 기록도 남아요." },
    ],
    tables: [{
      title: "퍼블릭 IP 종류",
      head: ["", "자동 할당 퍼블릭 IP", "Elastic IP"],
      rows: [
        ["중지·시작 시", "바뀜", "유지"],
        ["다른 인스턴스로 이동", "불가", "가능"],
        ["소유", "인스턴스에 일시 부여", "계정에 할당"],
        ["요금", "퍼블릭 IPv4 요금", "퍼블릭 IPv4 요금 (미사용도 과금)"],
      ],
    }],
    terms: [
      ["키 페어", "EC2 로그인에 쓰는 공개키·개인키 쌍"],
      ["authorized_keys", "SSH 접속을 허용할 공개키 목록 파일"],
      ["EC2 Instance Connect", "IAM 권한으로 일회용 키를 넣어 접속하는 기능"],
      ["Elastic IP", "계정에 할당되는 고정 퍼블릭 IPv4 주소"],
    ],
  },

  /* ---------- 2-6 사용자 데이터 ---------- */
  {
    id: "user-data", file: "ch2/06-user-data.html",
    title: "사용자 데이터 스크립트",
    summary: "인스턴스가 처음 부팅될 때 자동 실행되는 스크립트. 패키지 설치·설정·앱 시작을 자동화해 같은 서버를 반복해서 만든다",
    analogy: {
      icon: "📋", title: "입주 첫날 체크리스트",
      text: [
        "새 사무실에 들어가면 <b>첫날 체크리스트</b>대로 책상 배치·PC 설치·와이파이 연결을 해요.",
        "사용자 데이터는 인스턴스의 <b>첫 부팅 체크리스트</b>예요. 사람이 접속해 하나하나 설치하지 않아도 <b>자동으로 같은 상태</b>가 돼요.",
      ],
    },
    scene: {
      nodes: [
        { id: "ud", kind: "box", label: "사용자 데이터: #!/bin/bash ...", x: 30, y: 40, w: 260, h: 50, color: "blue" },
        { id: "boot", kind: "box", label: "첫 부팅 → cloud-init", x: 340, y: 40, w: 200, h: 50, color: "purple" },
        { id: "s1", kind: "box", label: "패키지 설치 (dnf · apt)", x: 590, y: 20, w: 180, h: 40, color: "green" },
        { id: "s2", kind: "box", label: "설정 파일 작성", x: 590, y: 75, w: 180, h: 40, color: "green" },
        { id: "s3", kind: "box", label: "앱·에이전트 시작", x: 590, y: 130, w: 180, h: 40, color: "green" },
        { id: "log", kind: "box", label: "로그: /var/log/cloud-init-output.log", x: 30, y: 200, w: 360, h: 46, color: "orange", hidden: true },
        { id: "warn", kind: "box", label: "비밀 값 금지 → SSM 파라미터 · Secrets Manager", x: 410, y: 200, w: 360, h: 46, color: "red", hidden: true },
        { id: "bake", kind: "box", label: "오래 걸리면 미리 AMI로 굽기 (골든 AMI)", x: 200, y: 280, w: 400, h: 46, color: "blue", hidden: true },
      ],
      links: [{ from: "ud", to: "boot" }, { from: "boot", to: "s1" }, { from: "boot", to: "s2" }, { from: "boot", to: "s3" }],
    },
    steps: [
      { title: "스크립트 전달", text: "인스턴스를 시작할 때 <b>사용자 데이터</b>로 셸 스크립트나 cloud-config를 넣어요.",
        do: [{ hl: "ud" }, { move: { path: "ud boot", label: "스크립트", color: "blue" } }] },
      { title: "첫 부팅 시 실행", text: "<b>cloud-init</b>이 첫 부팅 때 <b>root 권한</b>으로 실행해요. 기본적으로 한 번만 실행돼요.",
        do: [{ hl: "boot" }] },
      { title: "자동 구성", text: "패키지 설치, 설정 파일 작성, 코드 내려받기, 서비스 시작까지 <b>자동화</b>해요. 오토 스케일링으로 늘어나는 서버도 같은 상태가 돼요.",
        do: [{ move: [{ path: "boot s1", label: "설치", color: "green" }, { path: "boot s3", label: "시작", color: "green", delay: 300 }] }] },
      { title: "디버깅과 보안", text: "결과는 <b>cloud-init 로그</b>에서 확인해요. 사용자 데이터는 메타데이터로 조회되니 <b>비밀번호·키를 넣지 마세요</b>.",
        do: [{ show: "log warn" }, { hl: "log warn" }] },
      { title: "AMI와 나누기", text: "설치가 오래 걸리면 공통 부분은 <b>AMI로 미리 굽고</b>, 사용자 데이터는 환경별 설정만 하게 나눠 부팅을 빠르게 해요.",
        do: [{ show: "bake" }, { hl: "bake" }] },
    ],
    explain: [
      "<b>사용자 데이터(User Data)</b>는 EC2 인스턴스를 시작할 때 전달하는 스크립트나 설정으로, 리눅스에서는 <b>cloud-init</b>이 첫 부팅 때 <b>root 권한</b>으로 실행해요(윈도우는 EC2Launch가 PowerShell 스크립트 실행). 형식은 (1) #!/bin/bash로 시작하는 <b>셸 스크립트</b>, (2) #cloud-config로 시작하는 <b>YAML 선언형 설정</b>(패키지·사용자·파일·명령) 등이 있어요. 크기 제한(인코딩 전 16KB)이 있어서 긴 작업은 S3에서 스크립트를 받아 실행하는 식으로 해요.",
      "<b>동작 특징</b>: 기본적으로 <b>최초 부팅 때 한 번</b>만 실행돼요(매 부팅 실행은 cloud-init 설정으로 가능). 실행 결과는 /var/log/cloud-init-output.log에서 확인하고, 인스턴스 안에서는 메타데이터 서비스(…/latest/user-data)로 내용을 조회할 수 있어요. 인스턴스를 중지한 상태에서 내용을 수정할 수 있지만 이미 실행된 스크립트가 다시 돌지는 않아요. 그리고 <b>사용자 데이터는 암호화된 비밀 저장소가 아니에요</b> — 인스턴스 안의 누구나, 그리고 권한 있는 IAM 사용자가 볼 수 있으니 비밀번호·API 키는 SSM Parameter Store나 Secrets Manager에 두고 IAM 역할로 읽어 와요.",
      "<b>설계 패턴</b>: (1) 시작할 때마다 모든 걸 설치하면 부팅이 느리고 외부 저장소 장애에 취약해요. 그래서 OS 업데이트·런타임·에이전트 같은 공통 부분은 <b>골든 AMI</b>로 미리 굽고(Packer·EC2 Image Builder), 사용자 데이터는 환경 변수·최신 코드 배포·서비스 시작처럼 <b>얇게</b> 유지해요. (2) 오토 스케일링의 시작 템플릿(챕터 5)에 사용자 데이터를 넣으면 늘어나는 모든 인스턴스가 같은 절차로 구성돼요. (3) 스크립트는 <b>멱등</b>하게(여러 번 실행해도 같은 결과) 작성하고 실패 시 빨리 드러나게 set -euo pipefail을 써요.",
    ],
    points: [
      "사용자 데이터 = <b>첫 부팅 자동 실행</b> 스크립트",
      "<b>cloud-init</b>이 <b>root</b>로 실행, 기본 <b>한 번</b>",
      "로그: <b>/var/log/cloud-init-output.log</b>",
      "<b>비밀 값 금지</b> → Parameter Store · Secrets Manager",
      "공통은 <b>골든 AMI</b>, 사용자 데이터는 <b>얇게</b>",
    ],
    practice: [
      { tag: "Django", text: "사용자 데이터에서 'aws ssm get-parameter'로 DB 비밀번호를 읽어 .env를 만들고, git pull 또는 S3에서 빌드 산출물을 받은 뒤 systemctl start gunicorn까지 하면 사람 손 없이 서버가 준비돼요. 인스턴스에는 해당 파라미터를 읽을 IAM 역할을 붙여요." },
      { tag: "AWS", text: "사용자 데이터가 실패해도 인스턴스는 'running'으로 보여서 놓치기 쉬워요. 스크립트 끝에서 헬스 체크용 파일을 만들거나, ELB 헬스 체크로 앱이 실제로 떴는지 확인하는 구조를 두세요." },
    ],
    tables: [{
      title: "사용자 데이터 vs AMI 굽기",
      head: ["", "사용자 데이터", "골든 AMI"],
      rows: [
        ["실행 시점", "매 인스턴스 첫 부팅", "미리 한 번"],
        ["부팅 속도", "설치량만큼 느림", "빠름"],
        ["변경 반영", "템플릿만 고치면 됨", "AMI 다시 빌드"],
        ["적합", "환경별 설정·최신 코드", "OS·런타임·에이전트"],
      ],
    }],
    terms: [
      ["사용자 데이터", "인스턴스 시작 시 전달해 첫 부팅에 실행하는 스크립트"],
      ["cloud-init", "클라우드 인스턴스 초기 설정을 실행하는 도구"],
      ["골든 AMI", "공통 설정을 미리 구워 둔 표준 이미지"],
      ["멱등성", "여러 번 실행해도 결과가 같은 성질"],
    ],
  },

  /* ---------- 2-7 구매 옵션 ---------- */
  {
    id: "purchasing", file: "ch2/07-purchasing.html",
    title: "구매 옵션",
    summary: "같은 인스턴스도 사는 방법에 따라 가격이 크게 다르다. 온디맨드·Savings Plans·예약 인스턴스·스팟·전용 호스트를 워크로드에 맞게 섞는다",
    analogy: {
      icon: "🎫", title: "교통 요금제",
      text: [
        "가끔 타면 <b>1회권(온디맨드)</b>, 매일 출퇴근하면 <b>정기권(Savings Plans·예약)</b>, 시간 유연하면 <b>남는 좌석 할인(스팟)</b>.",
        "AWS도 <b>약정과 유연성</b>을 맞바꿔 할인을 받아요. 늘 켜 두는 서버를 1회권 요금으로 계속 내는 건 손해예요.",
      ],
    },
    scene: {
      nodes: [
        { id: "od", kind: "box", label: "온디맨드: 약정 없음 · 정가", x: 30, y: 30, w: 360, h: 46, color: "blue" },
        { id: "sp", kind: "box", label: "Savings Plans: 시간당 사용액 1·3년 약정", x: 30, y: 95, w: 360, h: 46, color: "green" },
        { id: "ri", kind: "box", label: "예약 인스턴스: 유형·리전 1·3년 약정", x: 30, y: 160, w: 360, h: 46, color: "green" },
        { id: "spot", kind: "box", label: "스팟: 남는 용량 · 큰 할인 · 회수 가능", x: 30, y: 225, w: 360, h: 46, color: "orange" },
        { id: "ded", kind: "box", label: "전용 호스트·인스턴스: 라이선스·규제", x: 30, y: 290, w: 360, h: 46, color: "red" },
        { id: "mix", kind: "box", label: "기본=약정 · 변동=온디맨드 · 배치=스팟", x: 440, y: 140, w: 330, h: 80, color: "purple", hidden: true },
      ],
      links: [{ id: "l1", from: "sp", to: "mix", hidden: true }, { id: "l2", from: "spot", to: "mix", hidden: true }, { id: "l3", from: "od", to: "mix", hidden: true }],
    },
    steps: [
      { title: "온디맨드", text: "약정 없이 <b>쓴 만큼 정가</b>로 내요. 짧은 실험, 예측이 어려운 부하, 시작 단계에 적합해요.",
        do: [{ hl: "od" }] },
      { title: "Savings Plans", text: "<b>시간당 사용 금액</b>을 1년·3년 약정하면 할인돼요. Compute Savings Plans는 유형·리전·Fargate·Lambda까지 유연하게 적용돼요.",
        do: [{ hl: "sp" }] },
      { title: "예약 인스턴스", text: "특정 <b>인스턴스 유형·리전</b>을 1년·3년 예약해 할인받는 이전 방식이에요. RDS·ElastiCache 같은 다른 서비스에도 예약 개념이 있어요.",
        do: [{ hl: "ri" }] },
      { title: "스팟", text: "AWS의 <b>남는 용량</b>을 크게 할인된 가격에 써요. 대신 <b>2분 전 통지 후 회수</b>될 수 있어 중단에 강한 작업에 써요.",
        do: [{ hl: "spot" }] },
      { title: "섞어 쓰기", text: "항상 켜진 <b>기본 부하는 약정</b>, 변동분은 <b>온디맨드</b>, 배치·CI는 <b>스팟</b>. 라이선스·규제 요건이 있으면 <b>전용 호스트</b>를 써요.",
        do: [{ show: "mix l1 l2 l3" }, { hl: "mix" }] },
    ],
    explain: [
      "<b>온디맨드(On-Demand)</b>는 약정 없이 초·시간 단위로 정가를 내는 방식으로, 가장 유연하지만 가장 비싸요. <b>Savings Plans</b>는 '시간당 X달러 사용'을 1년 또는 3년 약정하고 할인받는 방식이에요. <b>Compute Savings Plans</b>는 인스턴스 패밀리·크기·리전·OS와 무관하게 EC2·Fargate·Lambda에 적용돼 유연하고, <b>EC2 Instance Savings Plans</b>는 특정 리전·패밀리로 묶이는 대신 할인율이 더 커요. 선결제 정도(전체·부분·없음)에 따라 할인율이 달라져요.",
      "<b>예약 인스턴스(Reserved Instances, RI)</b>는 특정 인스턴스 속성(유형·리전·OS·테넌시)을 1년·3년 약정하는 방식이에요. Standard RI(할인 큼, 변경 제한)와 Convertible RI(유형 교환 가능)가 있고, 특정 AZ의 용량 예약 효과를 함께 얻을 수도 있어요. EC2에서는 Savings Plans가 더 유연해 많이 권장되지만, RDS·ElastiCache·Redshift·OpenSearch 같은 서비스는 여전히 예약 방식을 써요. 할인율은 대략 온디맨드 대비 최대 70% 안팎이에요(조건별로 다르니 공식 요금 확인).",
      "<b>스팟 인스턴스</b>는 AWS의 미사용 용량을 온디맨드 대비 최대 약 90%까지 할인된 가격으로 쓰는 방식이에요. AWS가 용량이 필요하면 <b>2분 전 통지 후 회수</b>(중지·종료·최대 절전)할 수 있어서, 배치 처리·CI 빌드·데이터 분석·컨테이너 워커·이미지 렌더링처럼 <b>중단돼도 다시 할 수 있는 작업</b>에 적합해요. 여러 인스턴스 유형·AZ를 섞어 회수 위험을 분산해요. 그 밖에 <b>전용 인스턴스</b>(다른 고객과 하드웨어를 공유하지 않음), <b>전용 호스트</b>(물리 서버 전체 할당 — 소켓·코어 단위 소프트웨어 라이선스, 규제 대응), <b>온디맨드 용량 예약</b>(특정 AZ에 용량 확보, 할인 없음)이 있어요.",
    ],
    points: [
      "<b>온디맨드</b>: 약정 없음, 가장 유연·비쌈",
      "<b>Savings Plans</b>: 시간당 사용액 약정, 유연한 할인",
      "<b>예약 인스턴스</b>: 속성 약정 (RDS 등에도)",
      "<b>스팟</b>: 큰 할인, <b>2분 통지 후 회수</b>",
      "<b>기본 부하 약정 + 변동 온디맨드 + 배치 스팟</b>",
    ],
    practice: [
      { tag: "AWS", text: "운영 중인 서비스가 몇 달 안정적으로 돌고 있다면 Cost Explorer의 Savings Plans 권장 사항을 확인하세요. 최근 사용 패턴을 기준으로 약정 금액과 예상 절감액을 계산해 줘요. 처음엔 기본 부하의 일부만 약정하는 게 안전해요." },
      { tag: "실무", text: "GitHub Actions 셀프 호스티드 러너나 야간 데이터 처리처럼 실패하면 다시 돌리면 되는 작업은 스팟으로 옮기기 좋은 첫 후보예요. 오토 스케일링 그룹에서 여러 인스턴스 유형을 지정하면 회수 위험이 줄어요." },
    ],
    tables: [{
      title: "구매 옵션 비교",
      head: ["옵션", "약정", "할인", "적합한 워크로드"],
      rows: [
        ["온디맨드", "없음", "없음", "단기·예측 불가"],
        ["Savings Plans", "1·3년 사용액", "큼", "꾸준한 기본 부하"],
        ["예약 인스턴스", "1·3년 속성", "큼", "고정된 구성, RDS 등"],
        ["스팟", "없음", "매우 큼", "중단 가능한 배치"],
        ["전용 호스트", "선택", "-", "라이선스·규제"],
      ],
    }],
    terms: [
      ["온디맨드", "약정 없이 사용한 만큼 정가를 내는 구매 방식"],
      ["Savings Plans", "시간당 사용 금액을 약정해 할인받는 방식"],
      ["예약 인스턴스", "특정 인스턴스 속성을 약정해 할인받는 방식"],
      ["스팟 인스턴스", "미사용 용량을 할인가로 쓰되 회수될 수 있는 인스턴스"],
      ["전용 호스트", "물리 서버 한 대를 통째로 할당받는 옵션"],
    ],
  },
];
