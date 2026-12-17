/* 챕터 15. 실습 환경·자격증 */
window.BOOK.chapters.find((c) => c.id === "ch15").concepts = [
  /* ---------- 15-1 시뮬레이터 & Packet Tracer ---------- */
  {
    id: "simulators", file: "ch15/01-simulators.html",
    title: "네트워크 시뮬레이터와 Cisco Packet Tracer",
    summary: "장비를 사지 않고 노트북 안에 네트워크를 만든다. 첫 실습은 무료이고 가벼운 Packet Tracer로",
    analogy: {
      icon: "✈️", title: "비행 시뮬레이터",
      text: [
        "조종사는 진짜 비행기를 띄우기 전에 <b>시뮬레이터</b>에서 수백 번 연습해요. 추락해도 아무 일 없고, 위험한 상황을 일부러 만들어 볼 수도 있어요.",
        "네트워크도 마찬가지예요. 라우팅 루프를 만들고, 케이블을 뽑고, 설정을 날려도 <b>리셋 버튼 하나</b>면 돼요.",
      ],
    },
    scene: {
      nodes: [
        { id: "lap", icon: "💻", label: "내 노트북", x: 100, y: 175, size: 60 },
        { id: "z", kind: "zone", label: "Packet Tracer 작업 공간", x: 230, y: 20, w: 555, h: 320, color: "blue", hidden: true },
        { id: "r1", icon: "🔀", label: "R1 (ISR)", x: 400, y: 80, size: 46, hidden: true },
        { id: "r2", icon: "🔀", label: "R2", x: 640, y: 80, size: 46, hidden: true },
        { id: "s1", icon: "🔌", label: "SW1", x: 400, y: 200, size: 44, hidden: true },
        { id: "s2", icon: "🔌", label: "SW2", x: 640, y: 200, size: 44, hidden: true },
        { id: "p1", icon: "🖥️", label: "PC-A", x: 330, y: 295, size: 38, hidden: true },
        { id: "p2", icon: "🖥️", label: "PC-B", x: 470, y: 295, size: 38, hidden: true },
        { id: "p3", icon: "🖥️", label: "PC-C", x: 640, y: 295, size: 38, hidden: true },
      ],
      links: [
        { id: "a", from: "r1", to: "r2", label: "OSPF", hidden: true }, { id: "b", from: "r1", to: "s1", hidden: true }, { id: "c", from: "r2", to: "s2", hidden: true },
        { id: "d", from: "s1", to: "p1", hidden: true }, { id: "e", from: "s1", to: "p2", hidden: true }, { id: "f", from: "s2", to: "p3", hidden: true },
      ],
    },
    steps: [
      { title: "왜 실습 환경이 필요한가", text: "개념은 이 책으로 이해해도, <b>손으로 명령을 쳐 보고 깨뜨려 봐야</b> 기억에 남아요. 실제 장비는 비싸고 소음·전력도 크니, 처음엔 소프트웨어로 시작해요.",
        do: [{ hl: "lap" }] },
      { title: "Packet Tracer: 끌어다 놓기", text: "<b>Cisco Packet Tracer</b>는 Cisco Networking Academy에 무료 가입하면 받을 수 있는 시뮬레이터예요. 라우터·스위치·PC를 <b>드래그해서 놓고 케이블로 연결</b>해요.",
        do: [{ show: "z r1 r2 s1 s2 p1 p2 p3 a b c d e f" }] },
      { title: "CLI 실습", text: "장비를 클릭하면 <b>Cisco IOS와 비슷한 CLI</b>가 열려요. VLAN, 트렁크, OSPF, ACL, NAT, DHCP 같은 CCNA 범위의 명령을 대부분 연습할 수 있어요.",
        do: [{ hl: "r1 r2" }, { note: { id: "n1", x: 520, y: 135, text: "R1(config)# router ospf 1", color: "gray" } }] },
      { title: "시뮬레이션 모드: 패킷을 눈으로", text: "<b>Simulation 모드</b>에서는 패킷이 한 단계씩 이동하는 걸 보며, 각 장비에서 <b>OSI 계층별로 무엇을 했는지</b> 클릭해 볼 수 있어요. 이 책의 애니메이션을 직접 해 보는 셈이에요.",
        do: [{ clearNotes: true }, { move: { path: "p1 s1 r1 r2 s2 p3", label: "ICMP", color: "orange" } }] },
      { title: "한계", text: "Packet Tracer는 <b>흉내(시뮬레이션)</b>라서 실제 IOS의 모든 명령·동작을 지원하지 않고, 다른 제조사 장비나 리눅스는 못 넣어요. 더 실제에 가깝게 하려면 다음 페이지의 <b>에뮬레이터</b>로 가요.",
        do: [{ note: { id: "n2", x: 520, y: 135, text: "일부 명령 미지원 · Cisco 전용", color: "orange" } }] },
    ],
    explain: [
      "<b>네트워크 시뮬레이터(Network Simulators)</b>는 장비 동작을 소프트웨어로 <b>흉내 내는</b> 도구이고, <b>에뮬레이터</b>는 실제 장비 OS 이미지를 가상 머신·컨테이너로 <b>그대로 실행</b>하는 도구예요. 시뮬레이터는 가볍고 쉬우며, 에뮬레이터는 현실에 가깝지만 무겁고 OS 이미지(라이선스)가 필요해요. 그 밖에 클라우드 랩(Cisco DevNet Sandbox, Cisco Modeling Labs), 중고 실장비 랩도 선택지예요.",
      "<b>Cisco Packet Tracer</b>: Cisco Networking Academy(netacad.com) 계정으로 무료 다운로드(Windows·macOS·Linux). 기능: 드래그 앤 드롭 토폴로지, IOS 유사 CLI, <b>Realtime / Simulation 모드</b>(패킷 단위 진행과 계층별 PDU 정보), 서버 서비스(DNS·DHCP·HTTP·Email), 무선·IoT 장치, 실습 채점(Activity Wizard). CCNA 학습의 표준 도구예요.",
      "추천 실습 순서(이 책의 챕터와 대응): ① PC 2대 + 스위치로 같은 서브넷 ping(챕터 1~4) ② VLAN 2개 + 트렁크 + 라우터 온 어 스틱(챕터 6) ③ 라우터 3대 정적 → OSPF(챕터 7) ④ DHCP·NAT·ACL(챕터 4·5·10) ⑤ HSRP(챕터 8). 각 실습 후 설정을 저장(.pkt)하고 일부러 고장 내 트러블슈팅(챕터 14)까지 해 보세요.",
    ],
    points: [
      "<b>시뮬레이터</b> = 흉내(가벼움) / <b>에뮬레이터</b> = 실제 OS 실행(현실적)",
      "<b>Packet Tracer</b> = Netacad 무료, CCNA 범위 실습의 표준",
      "<b>Simulation 모드</b>로 패킷의 계층별 처리 과정을 관찰",
      "한계: 일부 명령 미지원, <b>Cisco 전용</b>",
    ],
    practice: [
      { tag: "학습 팁", text: "이 개념서의 애니메이션 하나를 고른 뒤 Packet Tracer로 같은 토폴로지를 만들어 Simulation 모드로 패킷을 따라가 보세요. '본 것'이 '해 본 것'으로 바뀌어요." },
      { tag: "개발자 관점", text: "Docker Compose로 컨테이너 여러 개와 네트워크를 만들어 보는 것도 훌륭한 실습이에요. bridge 네트워크 2개 + 라우팅 컨테이너 + iptables로 NAT·방화벽을 직접 구성해 볼 수 있어요." },
    ],
    tables: [{
      title: "실습 환경 비교",
      head: ["", "Packet Tracer", "GNS3 / EVE-NG", "클라우드 랩", "실장비"],
      rows: [
        ["방식", "시뮬레이션", "에뮬레이션 (실제 OS)", "원격 실장비·가상 장비", "물리 장비"],
        ["비용", "무료", "무료~유료 + OS 이미지", "무료~유료", "높음 (중고 구매)"],
        ["난이도", "쉬움", "보통~어려움", "쉬움", "어려움 (배선·전원)"],
        ["멀티벤더", "불가 (Cisco)", "가능", "제공 범위에 따라", "구매한 장비만"],
        ["적합", "입문, CCNA", "CCNP, 실무 검증", "API·자동화 실습", "물리 계층 감각"],
      ],
    }],
    terms: [
      ["시뮬레이터", "장비 동작을 소프트웨어로 흉내 내는 도구"],
      ["에뮬레이터", "실제 장비 OS를 가상 환경에서 그대로 실행하는 도구"],
      ["Cisco Networking Academy", "Cisco의 교육 플랫폼 (Packet Tracer 배포처)"],
      [".pkt", "Packet Tracer 실습 파일 형식"],
    ],
  },

  /* ---------- 15-2 GNS3 & EVE-NG ---------- */
  {
    id: "emulators", file: "ch15/02-emulators.html",
    title: "GNS3와 EVE-NG (에뮬레이터)",
    summary: "실제 라우터·방화벽 OS를 가상으로 돌리는 랩. 멀티벤더·리눅스·자동화 서버까지 한 토폴로지에",
    analogy: {
      icon: "🎮", title: "게임 그래픽 데모 vs 실제 게임 엔진",
      text: [
        "Packet Tracer가 <b>'게임처럼 보이게 만든 영상'</b>이라면, GNS3·EVE-NG는 <b>실제 게임 엔진</b>을 돌리는 거예요. 진짜 프로그램이 돌아가니 진짜 버그와 진짜 동작이 나와요.",
        "대신 컴퓨터 사양(메모리)을 많이 먹고, 게임 파일(장비 OS 이미지)은 <b>직접 구해야</b> 해요.",
      ],
    },
    scene: {
      nodes: [
        { id: "host", kind: "zone", label: "랩 서버 (VM / 베어메탈) — 메모리 32GB+", x: 15, y: 20, w: 770, h: 320, color: "purple" },
        { id: "csr", icon: "🔀", label: "Cisco IOSv", x: 140, y: 100, size: 46 },
        { id: "vjx", icon: "🔀", label: "Juniper vJunos", x: 400, y: 100, size: 46 },
        { id: "fgt", icon: "🧱", label: "FortiGate VM", x: 650, y: 100, size: 46 },
        { id: "lx", icon: "🐧", label: "Ubuntu (Ansible)", x: 140, y: 260, size: 46 },
        { id: "web", icon: "🐳", label: "Docker (Django)", x: 400, y: 260, size: 46 },
        { id: "cloud", icon: "🌐", label: "Cloud 노드 → 실제 인터넷", x: 650, y: 260, size: 46, hidden: true },
      ],
      links: [
        { from: "csr", to: "vjx", label: "BGP" }, { from: "vjx", to: "fgt" }, { from: "lx", to: "csr", dashed: true, color: "purple" },
        { from: "csr", to: "web" }, { id: "cl", from: "fgt", to: "cloud", hidden: true },
      ],
    },
    steps: [
      { title: "실제 OS 이미지를 실행", text: "GNS3·EVE-NG는 <b>QEMU/KVM</b> 같은 가상화로 Cisco IOSv·NX-OSv, Juniper vJunos, Arista cEOS, FortiGate, Palo Alto 같은 <b>진짜 네트워크 OS</b>를 띄워요.",
        do: [{ hl: "csr vjx fgt" }] },
      { title: "멀티벤더 실습", text: "Cisco와 Juniper 사이에 <b>BGP</b>를 맺고, 그 앞에 FortiGate 방화벽을 두는 것처럼 실제 회사와 같은 <b>여러 제조사 혼합 구성</b>을 만들 수 있어요.",
        do: [{ move: [{ path: "csr vjx", label: "BGP OPEN", color: "purple" }, { path: "vjx csr", label: "BGP OPEN", color: "purple", delay: 1000 }] }] },
      { title: "리눅스·컨테이너도 같은 랩에", text: "Ubuntu VM에 Ansible·Python을 깔아 <b>장비를 자동화</b>(챕터 13)하고, Docker 컨테이너로 웹 서버를 붙여 실제 서비스 트래픽까지 흘려볼 수 있어요.",
        do: [{ move: [{ path: "lx csr", label: "ansible-playbook", color: "green" }, { path: "web csr vjx", label: "HTTP", color: "blue", delay: 900 }] }] },
      { title: "외부와 연결 · 패킷 캡처", text: "<b>Cloud/NAT 노드</b>로 랩을 실제 인터넷·사내망에 연결할 수 있고, 링크를 우클릭하면 바로 <b>Wireshark 캡처</b>가 시작돼요(챕터 14).",
        do: [{ show: "cloud cl" }, { move: { path: "fgt cloud", label: "인터넷", color: "orange" } }] },
      { title: "GNS3 vs EVE-NG", text: "<b>GNS3</b>: 무료·오픈소스, 데스크톱 앱 + GNS3 VM. <b>EVE-NG</b>: 서버에 설치하고 <b>웹 브라우저</b>로 접속, 여러 사람이 랩을 공유하기 좋아요(Community 무료, PRO 유료). 둘 다 <b>OS 이미지는 정식 라이선스로</b> 구해야 해요.",
        do: [{ note: { id: "n1", x: 400, y: 175, text: "GNS3 = 데스크톱 앱 / EVE-NG = 웹 기반", color: "purple" } }] },
    ],
    explain: [
      "<b>GNS3</b>(Graphical Network Simulator-3): 오픈소스 네트워크 에뮬레이터. 구성: <b>GNS3 GUI</b>(토폴로지 편집) + <b>GNS3 서버/GNS3 VM</b>(실제 장비 실행, QEMU·Dynamips·Docker·VPCS). 설치형이라 개인 학습에 많이 쓰이고, 수많은 커뮤니티 어플라이언스 템플릿이 있어요. Windows에서는 VMware Workstation/Player 위의 GNS3 VM을 권장해요.",
      "<b>EVE-NG</b>(Emulated Virtual Environment – Next Generation): 리눅스 서버(또는 VM)에 설치하고 <b>브라우저 HTML5 UI</b>로 사용하는 에뮬레이터예요. Community(무료)와 PRO(유료: 다중 사용자, 실행 중 노드 연결 변경, Docker 노드 등) 에디션이 있어요. 교육 기관·팀 랩·고객 PoC 환경에 자주 쓰여요.",
      "주의할 점: ① <b>OS 이미지 라이선스</b>: Cisco 이미지는 Cisco Modeling Labs(CML) 구독 등 정식 경로로 받아야 해요. Arista cEOS·Juniper vJunos·Nokia SR Linux처럼 무료 등록으로 받을 수 있는 이미지도 있어요. ② <b>사양</b>: 장비 VM 하나에 수백 MB~수 GB 메모리, 중첩 가상화(VT-x/AMD-V) 필요. ③ 컨테이너 기반 경량 대안으로 <b>containerlab</b>(YAML로 토폴로지 정의, CI에서 자동 생성)이 자동화 실습에 인기예요.",
    ],
    points: [
      "<b>에뮬레이터</b> = 실제 네트워크 OS 이미지를 가상으로 실행",
      "<b>멀티벤더 + 리눅스 + 컨테이너</b>를 한 랩에, 링크 캡처도 쉬움",
      "<b>GNS3</b> = 데스크톱 앱 + VM / <b>EVE-NG</b> = 웹 기반, 팀 공유",
      "<b>OS 이미지 라이선스</b>·메모리 사양 주의, 경량 대안 <b>containerlab</b>",
    ],
    practice: [
      { tag: "자동화 실습", text: "containerlab + Arista cEOS(무료 등록) + Nokia SR Linux로 3노드 토폴로지를 YAML로 정의하고, 챕터 13의 Ansible·NAPALM·RESTCONF를 그대로 연습해 보세요. GitHub Actions에서도 띄울 수 있어 '네트워크 설정 CI'까지 체험할 수 있어요." },
      { tag: "PM", text: "고객사 네트워크 변경 전에 EVE-NG로 같은 구성을 재현해 검증(PoC)하면, 작업 당일 리스크와 롤백 시간을 크게 줄일 수 있어요. 제안서의 '검증 환경 구축' 항목으로 넣기 좋아요." },
    ],
    tables: [{
      title: "GNS3 vs EVE-NG vs containerlab",
      head: ["", "GNS3", "EVE-NG", "containerlab"],
      rows: [
        ["형태", "데스크톱 GUI + 서버/VM", "서버 설치 + 웹 UI", "CLI + YAML (컨테이너)"],
        ["비용", "무료 (오픈소스)", "Community 무료 / PRO 유료", "무료 (오픈소스)"],
        ["장점", "커뮤니티 템플릿, 개인 학습", "브라우저 접속, 다중 사용자", "가볍고 빠름, 코드로 랩 정의, CI 연동"],
        ["약점", "설치 구성이 다소 복잡", "서버 자원 필요", "컨테이너형 NOS 위주"],
      ],
    }],
    terms: [
      ["GNS3", "오픈소스 네트워크 에뮬레이터"],
      ["EVE-NG", "웹 기반 네트워크 에뮬레이션 플랫폼"],
      ["QEMU / KVM", "리눅스의 가상화 기술 (장비 VM 실행)"],
      ["Cisco Modeling Labs (CML)", "Cisco 공식 가상 랩 제품 (정식 이미지 포함)"],
      ["containerlab", "컨테이너 기반 네트워크 랩을 YAML로 만드는 도구"],
    ],
  },

  /* ---------- 15-3 Cisco 자격증 ---------- */
  {
    id: "cisco-certs", file: "ch15/03-cisco-certs.html",
    title: "Cisco 자격증: CCNA · CCNP",
    summary: "네트워크 엔지니어의 대표 자격증. CCNA는 기초 전반, CCNP는 특정 분야의 실무 깊이",
    analogy: {
      icon: "🥋", title: "태권도 띠",
      text: [
        "<b>CCNA</b>는 <b>유단자 입문(검은띠 1단)</b>이에요. 기본기를 빠짐없이 갖췄다는 증명이에요. <b>CCNP</b>는 <b>사범 자격</b>으로, 특정 분야(기업망·보안·데이터센터)에서 실무를 이끌 수 있다는 뜻이에요.",
        "그 위의 <b>CCIE</b>는 8시간 실기 시험을 통과한 <b>최고 단</b>이에요.",
      ],
    },
    scene: {
      nodes: [
        { id: "ccna", kind: "box", label: "CCNA (200-301) · 기초 전반", x: 40, y: 260, w: 240, h: 44, color: "green" },
        { id: "core", kind: "box", label: "CCNP 코어 시험 (예: ENCOR)", x: 290, y: 160, w: 240, h: 44, color: "blue", hidden: true },
        { id: "conc", kind: "box", label: "+ 집중 시험 1개 (예: ENARSI)", x: 290, y: 215, w: 240, h: 40, color: "blue", hidden: true },
        { id: "ccie", kind: "box", label: "CCIE · 코어 + 8시간 실기 랩", x: 540, y: 50, w: 230, h: 44, color: "purple", hidden: true },
        { id: "me", icon: "🧑‍💻", label: "나", x: 160, y: 120, size: 50 },
      ],
      links: [{ id: "u1", from: "ccna", to: "core", dashed: true, hidden: true }, { id: "u2", from: "core", to: "ccie", dashed: true, hidden: true }],
    },
    steps: [
      { title: "CCNA: 기초를 빠짐없이", text: "<b>CCNA(200-301)</b>는 시험 하나로 네트워크 기초·IP 연결·IP 서비스·보안 기초·자동화 기초를 다뤄요. 이 개념서의 챕터 1~10, 13 범위와 크게 겹쳐요. 응시 자격 제한은 없어요.",
        do: [{ hl: "ccna" }, { move: { path: "me ccna", label: "첫 목표", color: "green" } }] },
      { title: "2027년 2월 개정 (v2.0)", text: "현재는 <b>v1.1</b>이고, Cisco는 2026년 5월에 <b>v2.0</b>을 발표했어요. <b>2027년 2월 3일</b>부터 v2.0만 응시할 수 있어요(시험 번호 200-301은 유지). 시험 직전에 공식 블루프린트를 꼭 확인하세요.",
        do: [{ note: { id: "n1", x: 160, y: 320, text: "2027-02-03부터 v2.0", color: "orange" } }] },
      { title: "CCNP: 코어 + 집중 시험", text: "<b>CCNP</b>는 분야별 <b>코어 시험 1개 + 집중(Concentration) 시험 1개</b>로 취득해요. 예: CCNP Enterprise = ENCOR(350-401) + ENARSI(고급 라우팅) 또는 ENAUTO(자동화) 등. CCNA가 필수 전제는 아니에요.",
        do: [{ clearNotes: true }, { show: "core conc u1" }, { hl: "core conc" }] },
      { title: "분야를 고른다", text: "Enterprise(기업망), Security, Data Center, Service Provider, Collaboration, 그리고 자동화 트랙(구 DevNet, 현재 'Automation' 계열로 재편)이 있어요. 풀스택 개발자라면 <b>Enterprise + 자동화</b> 조합이 강점을 살리기 좋아요.",
        do: [{ note: { id: "n2", x: 520, y: 312, text: "Enterprise · Security · DC · SP · 자동화", color: "blue" } }] },
      { title: "CCIE와 유효 기간", text: "<b>CCIE</b>는 같은 분야의 코어 시험 + <b>8시간 실기 랩</b>이에요. Cisco 자격은 <b>3년마다</b> 재시험이나 CE(계속 교육) 크레딧으로 갱신해요.",
        do: [{ clearNotes: true }, { show: "ccie u2" }, { hl: "ccie" }] },
    ],
    explain: [
      "<b>CCNA</b>(Cisco Certified Network Associate, 200-301): 시험 1개, 약 120분, 객관식·드래그 앤 드롭·시뮬레이션 문제. 출제 영역(v1.1): 네트워크 기초, 네트워크 접근(VLAN·STP·무선), IP 연결(라우팅·OSPF), IP 서비스(NAT·DHCP·NTP·QoS), 보안 기초, 자동화와 프로그래머빌리티. Cisco는 2026년 5월 Cisco Live에서 <b>CCNA v2.0</b>을 발표했고, <b>2027년 2월 3일</b>부터 v2.0으로 전환돼요. 일본어로도 응시할 수 있어요.",
      "<b>CCNP</b>(Professional): 트랙별 <b>코어 시험</b>(예: Enterprise의 ENCOR 350-401) + <b>집중 시험</b> 1개. 코어 시험은 CCIE 필기 자격도 겸해요. 집중 시험 하나만 합격해도 'Cisco Certified Specialist' 자격을 받아요. <b>CCIE</b>(Expert): 코어 시험 + 8시간 실기 랩. 모든 자격은 <b>3년 유효</b>, 재시험 또는 CE 크레딧으로 갱신해요.",
      "Cisco 자격 체계는 최근에도 개편이 이어지고 있어서(예: DevNet 계열의 자동화 트랙 재편, CCNA v2.0의 AI·자동화 비중 확대), 실제 응시 전에는 반드시 <b>Cisco Learning Network의 최신 Exam Topics</b>를 확인하세요. 공부 방법: 공식 가이드(OCG) 또는 동영상 강의 + <b>Packet Tracer 실습</b> + 문제 풀이, 보통 직장인 기준 3~6개월이 일반적인 준비 기간이에요.",
    ],
    points: [
      "<b>CCNA (200-301)</b> = 기초 전반, 시험 1개, 일본어 응시 가능",
      "<b>2027-02-03</b>부터 <b>CCNA v2.0</b> (번호 유지)",
      "<b>CCNP</b> = 코어 1개 + 집중 1개, 분야 선택",
      "<b>CCIE</b> = 코어 + 8시간 랩, 모든 자격은 <b>3년 갱신</b>",
    ],
    practice: [
      { tag: "커리어", text: "SES 업계에서 CCNA는 인프라 안건 단가·배정에 직접 영향을 주는 경우가 많아요. 풀스택 + CCNA + AWS 자격 조합은 '앱부터 네트워크까지 볼 수 있는 사람'이라는 차별점이 돼요." },
      { tag: "학습 계획", text: "이 개념서 챕터 1~10을 퀴즈 80% 이상으로 통과한 뒤, CCNA 공식 Exam Topics의 각 항목을 개념서 페이지에 매핑해 보세요. 비어 있는 부분(예: 무선 컨트롤러 GUI 설정, IOS 명령 세부)만 추가로 공부하면 돼요." },
    ],
    tables: [{
      title: "Cisco 자격 단계",
      head: ["단계", "자격", "시험 구성", "대상"],
      rows: [
        ["Associate", "CCNA", "200-301 1개", "입문~2년 차"],
        ["Professional", "CCNP (Enterprise 등)", "코어 1개 + 집중 1개", "실무 3~5년 차"],
        ["Expert", "CCIE", "코어 + 8시간 실기 랩", "분야 전문가"],
      ],
    }],
    terms: [
      ["CCNA", "Cisco Certified Network Associate. 네트워크 기초 자격"],
      ["CCNP", "Cisco Certified Network Professional. 분야별 실무 자격"],
      ["ENCOR", "CCNP Enterprise 코어 시험 (350-401)"],
      ["CCIE", "Cisco Certified Internetwork Expert. 최상위 자격"],
      ["CE 크레딧", "교육 이수로 자격을 갱신하는 제도"],
    ],
  },

  /* ---------- 15-4 CompTIA Network+ · Security+ ---------- */
  {
    id: "comptia", file: "ch15/04-comptia.html",
    title: "CompTIA Network+ · Security+",
    summary: "특정 제조사에 치우치지 않는 '벤더 중립' 자격. Network+는 네트워크 전반, Security+는 보안 기초의 국제 표준",
    analogy: {
      icon: "🚗", title: "운전면허 vs 특정 차종 전문 자격",
      text: [
        "<b>CompTIA</b> 자격은 <b>운전면허</b>예요. 어느 회사 차든 운전할 수 있다는 기본 증명이에요.",
        "<b>Cisco</b> 자격은 <b>특정 브랜드 차량 정비 자격</b>에 가까워요. 그 브랜드에 깊이가 있지만 범위는 그 브랜드 중심이에요.",
      ],
    },
    scene: {
      nodes: [
        { id: "a", kind: "box", label: "A+ (IT 기초)", x: 40, y: 270, w: 170, h: 40, color: "gray" },
        { id: "n", kind: "box", label: "Network+ (N10-009)", x: 250, y: 200, w: 200, h: 44, color: "blue" },
        { id: "s", kind: "box", label: "Security+ (SY0-701 → 801)", x: 490, y: 130, w: 240, h: 44, color: "green", hidden: true },
        { id: "adv", kind: "box", label: "CySA+ · PenTest+ · SecurityX", x: 520, y: 40, w: 250, h: 40, color: "purple", hidden: true },
        { id: "c", kind: "box", label: "Cloud+ · Linux+", x: 250, y: 300, w: 200, h: 40, color: "orange", hidden: true },
      ],
      links: [
        { from: "a", to: "n", dashed: true }, { id: "l1", from: "n", to: "s", dashed: true, hidden: true },
        { id: "l2", from: "s", to: "adv", dashed: true, hidden: true }, { id: "l3", from: "n", to: "c", dashed: true, hidden: true },
      ],
    },
    steps: [
      { title: "벤더 중립 자격", text: "<b>CompTIA</b>는 특정 제조사 장비가 아니라 <b>개념과 원리</b>를 시험해요. 미국 정부·기업 채용 요건(DoD 8140 등)에 자주 들어가는 국제 표준 자격이에요.",
        do: [{ hl: "a n" }] },
      { title: "Network+ (N10-009)", text: "네트워크 개념, 구현, 운영, 보안, <b>트러블슈팅</b>을 다뤄요. 2024년부터 <b>N10-009</b>가 현재 버전이에요. 이 개념서 전체가 Network+ 범위와 거의 겹쳐요. 최대 90문항, 객관식 + 실습형(PBQ), 90분.",
        do: [{ hl: "n" }, { note: { id: "n1", x: 350, y: 140, text: "개념 · 구현 · 운영 · 보안 · 트러블슈팅", color: "blue" } }] },
      { title: "Security+ (곧 개정)", text: "보안 기초의 대표 자격이에요. 현재 <b>SY0-701</b>이고, CompTIA는 <b>SY0-801</b>을 <b>2026년 11월 17일</b> 출시 예정으로 안내하고 있어요(영어판 SY0-701은 2027년 6월 11일 종료 예정). 이 책의 챕터 10과 많이 겹쳐요.",
        do: [{ clearNotes: true }, { show: "s l1" }, { hl: "s" }] },
      { title: "그다음 단계", text: "보안 쪽은 <b>CySA+</b>(분석·관제), <b>PenTest+</b>(침투 테스트), <b>SecurityX</b>(구 CASP+, 고급). 인프라 쪽은 <b>Cloud+</b>, <b>Linux+</b>로 넓혀요.",
        do: [{ show: "adv c l2 l3" }] },
      { title: "유효 기간과 갱신", text: "CompTIA 자격은 <b>3년 유효</b>이고, CE 프로그램(교육 이수·상위 자격 취득)으로 갱신해요. 상위 자격을 따면 하위 자격도 함께 갱신돼요.",
        do: [{ note: { id: "n2", x: 350, y: 140, text: "3년 유효 · CE로 갱신", color: "gray" } }] },
    ],
    explain: [
      "<b>CompTIA Network+</b>(N10-009, 2024년 6월~): 벤더 중립 네트워크 자격. 영역: Networking Concepts, Network Implementation, Network Operations, Network Security, Network Troubleshooting. 최대 90문항(객관식 + Performance-Based Questions), 90분. CCNA보다 특정 장비 명령은 적고 <b>원리와 트러블슈팅 절차</b>(챕터 14 방법론이 그대로 출제)에 초점이 있어요.",
      "<b>CompTIA Security+</b>: 보안 기초 자격(위협·공격, 아키텍처, 보안 운영, 거버넌스·리스크·컴플라이언스). 현재 <b>SY0-701</b>(2023년 11월~). CompTIA는 Security+ V8인 <b>SY0-801</b>의 출시를 <b>2026년 11월 17일</b>로 안내하고 있고, SY0-701 영어판은 2027년 6월 11일, 일본어 등은 2027년 8월 13일 종료 예정이에요. 출시 일정은 바뀔 수 있으니 응시 전에 공식 페이지를 확인하세요.",
      "선택 가이드: 네트워크 엔지니어 실무 → <b>CCNA</b>(장비 실무) 또는 <b>Network+</b>(원리 중심). 보안 직무·외국계·공공 → <b>Security+</b>. 일본에서는 IPA의 <b>ネットワークスペシャリスト</b>·<b>情報処理安全確保支援士</b>도 높은 평가를 받는 국가 자격이라 함께 고려할 만해요.",
    ],
    points: [
      "CompTIA = <b>벤더 중립</b>, 원리·절차 중심",
      "<b>Network+ N10-009</b> = 네트워크 전반 + 트러블슈팅",
      "<b>Security+</b>: 현재 SY0-701, <b>SY0-801 2026-11-17 출시 예정</b>",
      "3년 유효, <b>CE로 갱신</b> / 일본은 IPA 국가 자격도 함께 고려",
    ],
    practice: [
      { tag: "일본 커리어", text: "IPA 시험을 준비 중이라면 ネットワークスペシャリスト(NW)는 이 개념서의 챕터 2~9, 情報処理安全確保支援士(SC)는 챕터 10·12와 범위가 많이 겹쳐요. 같은 공부로 국내외 자격을 함께 노릴 수 있어요." },
      { tag: "선택", text: "Security+는 개정 직후 몇 달은 교재·문제집이 부족해요. 지금 공부를 시작했다면 SY0-701로 2027년 상반기 안에 응시하는 것도 방법이에요(자격 가치는 같아요)." },
    ],
    tables: [{
      title: "네트워크·보안 입문 자격 비교",
      head: ["", "CCNA", "Network+", "Security+"],
      rows: [
        ["주관", "Cisco", "CompTIA", "CompTIA"],
        ["성격", "벤더 특화 (Cisco 명령 포함)", "벤더 중립", "벤더 중립"],
        ["초점", "구성·운영 실무", "원리·운영·트러블슈팅", "보안 개념·운영"],
        ["현재 버전", "200-301 v1.1 (2027-02 v2.0)", "N10-009", "SY0-701 (SY0-801 출시 예정)"],
        ["유효 기간", "3년", "3년", "3년"],
      ],
    }],
    terms: [
      ["CompTIA", "벤더 중립 IT 자격을 운영하는 미국 비영리 단체"],
      ["PBQ", "Performance-Based Question. 실습형 문제"],
      ["벤더 중립", "특정 제조사 제품에 치우치지 않음"],
      ["ネットワークスペシャリスト", "일본 IPA의 네트워크 고도 국가 자격"],
    ],
  },

  /* ---------- 15-5 클라우드 자격증 & 로드맵 ---------- */
  {
    id: "cloud-certs", file: "ch15/05-cloud-certs.html",
    title: "클라우드 자격증과 나의 학습 로드맵",
    summary: "AWS·Azure·GCP의 네트워크 전문 자격, 그리고 이 개념서를 마친 다음의 순서",
    analogy: {
      icon: "🗺️", title: "등산 지도",
      text: [
        "정상(목표 직무)을 정하면 <b>어느 길로, 어느 순서로</b> 오를지 지도가 필요해요. 처음부터 가장 험한 길로 가면 지쳐요.",
        "이 개념서로 <b>베이스캠프</b>까지 왔어요. 이제 자격증이라는 <b>중간 캠프</b>를 하나씩 찍으며 올라가면 돼요.",
      ],
    },
    scene: {
      nodes: [
        { id: "b", kind: "box", label: "① 이 개념서 + 퀴즈 (기초)", x: 30, y: 280, w: 230, h: 44, color: "gray" },
        { id: "s1", kind: "box", label: "② AWS SAA (아키텍트 기초)", x: 140, y: 210, w: 230, h: 44, color: "orange", hidden: true },
        { id: "s2", kind: "box", label: "③ CCNA 또는 Network+", x: 270, y: 140, w: 230, h: 44, color: "green", hidden: true },
        { id: "s3", kind: "box", label: "④ AWS Advanced Networking", x: 400, y: 70, w: 250, h: 44, color: "orange", hidden: true },
        { id: "s4", kind: "box", label: "⑤ CCNP / Security+ / 자동화", x: 530, y: 10, w: 250, h: 44, color: "purple", hidden: true },
      ],
      links: [
        { id: "k1", from: "b", to: "s1", dashed: true, hidden: true }, { id: "k2", from: "s1", to: "s2", dashed: true, hidden: true },
        { id: "k3", from: "s2", to: "s3", dashed: true, hidden: true }, { id: "k4", from: "s3", to: "s4", dashed: true, hidden: true },
      ],
    },
    steps: [
      { title: "클라우드 네트워크 전문 자격", text: "세 클라우드 모두 네트워크 전문 자격이 있어요: <b>AWS Certified Advanced Networking – Specialty</b>, <b>Microsoft Azure Network Engineer Associate(AZ-700)</b>, <b>Google Professional Cloud Network Engineer</b>. 하이브리드 연결·라우팅·보안·DNS를 깊게 다뤄요.",
        do: [{ hl: "b" }] },
      { title: "② 먼저 아키텍트 기초", text: "AWS를 실무에서 쓰고 있다면 <b>Solutions Architect – Associate(SAA)</b>가 가장 빠른 성과예요. VPC·보안 그룹·ELB·Route 53(챕터 12)이 큰 비중이라, 이 책의 내용이 그대로 점수가 돼요.",
        do: [{ show: "s1 k1" }, { hl: "s1" }] },
      { title: "③ 네트워크 기초 자격", text: "<b>CCNA</b>(장비 실무) 또는 <b>Network+</b>(원리 중심)로 온프레미스 네트워크 기초를 공식적으로 증명해요. 챕터 1~10과 Packet Tracer 실습이 핵심이에요.",
        do: [{ show: "s2 k2" }, { hl: "s2" }] },
      { title: "④ 클라우드 네트워크 전문", text: "<b>AWS Advanced Networking</b>은 Direct Connect·Transit Gateway·하이브리드 DNS·BGP 등 어려운 범위예요. ②·③을 마친 뒤에 도전하면 '온프레미스 + 클라우드 네트워크'를 모두 아는 사람이 돼요.",
        do: [{ show: "s3 k3" }, { hl: "s3" }] },
      { title: "⑤ 방향에 따라 넓히기", text: "PM·컨설팅으로 가려면 폭(Security+, 클라우드 아키텍트 Professional), 엔지니어 깊이로 가려면 CCNP, 개발자 강점을 살리려면 <b>자동화</b>(챕터 13) 쪽으로 넓혀요. 자격 유효 기간(대부분 3년)도 계획에 넣어요.",
        do: [{ show: "s4 k4" }, { hl: "s4" }] },
    ],
    explain: [
      "<b>클라우드 자격증(Cloud Certifications)</b> 중 네트워크 관련: ① <b>AWS</b>: Solutions Architect – Associate(SAA, 아키텍처 기초), <b>Advanced Networking – Specialty</b>(하이브리드·대규모 네트워크), Security – Specialty ② <b>Azure</b>: AZ-900(기초), AZ-104(관리자), <b>AZ-700 Network Engineer Associate</b> ③ <b>Google Cloud</b>: Associate Cloud Engineer, <b>Professional Cloud Network Engineer</b>. 클라우드 자격은 보통 <b>2~3년 유효</b>이고 시험 버전이 자주 바뀌어요.",
      "학습 방법: 공식 시험 가이드(Exam Guide)의 도메인 비중을 먼저 보고, 실제 계정에서 직접 구성(VPC·TGW·VPN·Route 53 Resolver)해 보는 것이 가장 효과적이에요. 프리 티어·샌드박스를 쓰고, NAT 게이트웨이·Transit Gateway·VPN처럼 <b>시간당 과금되는 리소스는 실습 후 바로 삭제</b>하세요(Terraform으로 만들고 destroy하면 편해요, 챕터 13).",
      "이 개념서의 사용법: ① 챕터별 퀴즈 80% 이상을 1차 목표로 ② 틀린 문제만 다시 풀기로 약점 보완 ③ 각 개념의 '실무 연결' 항목을 실제 업무(AMSWeT, 사내 AWS 관리)에 하나씩 적용 ④ 자격증 시험 범위를 개념서 페이지에 매핑해 빈 곳만 추가 학습. 엔지니어 종류는 앞으로 다른 분야(클라우드·보안·데이터 등)도 같은 형식으로 추가할 수 있어요.",
    ],
    points: [
      "네트워크 전문: <b>AWS Advanced Networking · Azure AZ-700 · Google PCNE</b>",
      "AWS 실무자라면 <b>SAA → CCNA/Network+ → Advanced Networking</b>",
      "실습은 실제 계정에서, <b>과금 리소스는 바로 삭제</b>",
      "개념서: <b>퀴즈 80% → 오답 복습 → 업무 적용 → 시험 범위 매핑</b>",
    ],
    practice: [
      { tag: "커리어", text: "PM·IT 컨설팅 방향이라면 'AWS SAA + CCNA(또는 Network+) + 실무 사례'가 고객 앞에서 인프라 전반을 설명할 수 있는 근거가 돼요. 자격증 자체보다 '그 지식으로 무엇을 설계·개선했는가'를 사례로 남겨 두세요." },
      { tag: "학습 관리", text: "목차 화면의 '이해했어요' 진도와 챕터별 퀴즈 최고 점수가 지금 위치를 보여 줘요. 매주 한 챕터씩 오답만 다시 풀면 2~3개월 안에 전 범위를 한 바퀴 더 돌 수 있어요." },
    ],
    tables: [{
      title: "클라우드 네트워크 관련 자격",
      head: ["클라우드", "기초·아키텍트", "네트워크 전문", "보안"],
      rows: [
        ["AWS", "Cloud Practitioner, Solutions Architect – Associate", "Advanced Networking – Specialty", "Security – Specialty"],
        ["Azure", "AZ-900, AZ-104, AZ-305", "AZ-700 Network Engineer Associate", "AZ-500"],
        ["Google Cloud", "Associate Cloud Engineer", "Professional Cloud Network Engineer", "Professional Cloud Security Engineer"],
      ],
    }, {
      title: "이 개념서 챕터 ↔ 자격 범위",
      head: ["챕터", "CCNA", "Network+", "Security+", "AWS SAA / ANS"],
      rows: [
        ["1~5 기초·주소·프로토콜", "◎", "◎", "○", "○"],
        ["6~9 스위칭·라우팅·HA·설계", "◎", "◎", "△", "○"],
        ["10 보안", "○", "○", "◎", "○"],
        ["11 무선", "◎", "◎", "○", "—"],
        ["12 클라우드", "△", "○", "○", "◎"],
        ["13 자동화", "○", "△", "△", "○"],
        ["14 트러블슈팅·모니터링", "○", "◎", "○", "○"],
      ],
    }],
    terms: [
      ["SAA", "AWS Certified Solutions Architect – Associate"],
      ["ANS", "AWS Certified Advanced Networking – Specialty"],
      ["AZ-700", "Microsoft Azure Network Engineer Associate 시험"],
      ["PCNE", "Google Professional Cloud Network Engineer"],
      ["Exam Guide", "시험 범위·비중을 정리한 공식 문서"],
    ],
  },
];
