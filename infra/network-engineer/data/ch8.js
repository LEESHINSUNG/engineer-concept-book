/* 챕터 8. 고가용성·트래픽 관리 */
(function () {
  // 게이트웨이 이중화 공통 장면
  const gwScene = (l1, s1, l2, s2) => ({
    nodes: [
      { id: "pc", icon: "💻", label: "PC들", sub: "게이트웨이 = 192.168.1.1", x: 100, y: 180 },
      { id: "r1", icon: "🔀", label: l1, sub: s1, x: 400, y: 75 },
      { id: "r2", icon: "🔀", label: l2, sub: s2, x: 400, y: 285 },
      { id: "net", icon: "🌐", label: "인터넷", x: 700, y: 180 },
    ],
    links: [{ id: "p1", from: "pc", to: "r1" }, { id: "p2", from: "pc", to: "r2" }, { from: "r1", to: "net" }, { from: "r2", to: "net" },
      { id: "hb", from: "r1", to: "r2", dashed: true, color: "purple" }],
  });
  // 로드밸런서 공통 장면
  const lbScene = (subs) => ({
    nodes: [
      { id: "u", icon: "👥", label: "사용자들", x: 90, y: 180 },
      { id: "lb", icon: "⚖️", label: "로드밸런서", x: 340, y: 180, size: 66 },
      { id: "s1", icon: "🖥️", label: "서버 1", sub: subs[0], x: 660, y: 65, size: 56 },
      { id: "s2", icon: "🖥️", label: "서버 2", sub: subs[1], x: 660, y: 180, size: 56 },
      { id: "s3", icon: "🖥️", label: "서버 3", sub: subs[2], x: 660, y: 295, size: 56 },
    ],
    links: [{ from: "u", to: "lb" }, { from: "lb", to: "s1" }, { from: "lb", to: "s2" }, { from: "lb", to: "s3" }],
  });
  // 트래픽 종류 공통 장면
  const trafficScene = (extra) => ({
    nodes: [
      { id: "voice", icon: "📞", label: "음성 통화", x: 80, y: 70, size: 54 },
      { id: "biz", icon: "💼", label: "업무 시스템", x: 80, y: 180, size: 54 },
      { id: "bak", icon: "💾", label: "백업 전송", x: 80, y: 290, size: 54 },
      { id: "rt", icon: "🔀", label: "라우터", x: 400, y: 180, size: 66 },
      { id: "wan", icon: "🌐", label: "WAN 회선", sub: "100Mbps", x: 710, y: 180 },
      ...(extra || []),
    ],
    links: [{ from: "voice", to: "rt", color: "green" }, { from: "biz", to: "rt", color: "blue" }, { from: "bak", to: "rt", color: "gray" }, { id: "up", from: "rt", to: "wan" }],
  });

  window.BOOK.chapters.find((c) => c.id === "ch8").concepts = [
    /* ---------- 8-1 ---------- */
    {
      id: "ha", file: "ch8/01-ha.html",
      title: "고가용성 (High Availability)",
      summary: "어느 한 부분이 고장 나도 서비스가 멈추지 않도록, 단일 장애점을 없애고 이중화하는 설계",
      analogy: {
        icon: "✈️", title: "엔진이 두 개인 비행기",
        text: [
          "여객기는 엔진이 하나 꺼져도 남은 엔진으로 안전하게 착륙할 수 있게 <b>엔진을 두 개 이상</b> 달아요. 조종사도 두 명이고요.",
          "고가용성은 이렇게 '<b>하나가 망가지면 전체가 멈추는 부분(단일 장애점)</b>'을 찾아 모두 둘 이상으로 만드는 거예요.",
        ],
      },
      scene: {
        nodes: [
          { id: "u", icon: "👥", label: "사용자", x: 80, y: 180 },
          { id: "lb", icon: "⚖️", label: "로드밸런서", x: 260, y: 180 },
          { id: "a1", icon: "🖥️", label: "앱 서버 1", x: 460, y: 85 },
          { id: "a2", icon: "🖥️", label: "앱 서버 2", x: 460, y: 280, hidden: true },
          { id: "d1", icon: "🗄️", label: "DB (주)", x: 680, y: 85 },
          { id: "d2", icon: "🗄️", label: "DB (예비)", x: 680, y: 280, hidden: true },
        ],
        links: [{ from: "u", to: "lb" }, { from: "lb", to: "a1" }, { from: "a1", to: "d1" },
          { from: "lb", to: "a2", hidden: true }, { from: "a2", to: "d1", hidden: true }, { id: "rep", from: "d1", to: "d2", dashed: true, color: "purple", label: "복제", hidden: true }],
      },
      steps: [
        { title: "한 줄로 이어진 시스템", text: "사용자 → 로드밸런서 → 앱 서버 1대 → DB 1대. 평소엔 잘 동작해요.",
          do: [{ move: { path: "u lb a1 d1", label: "요청" } }] },
        { title: "단일 장애점 (SPOF)", text: "DB가 고장 나면? 앞단이 다 멀쩡해도 <b>서비스 전체가 멈춰요</b>. 이렇게 '혼자라서 멈추면 끝'인 부분이 <b>단일 장애점(SPOF)</b>이에요. 지금은 앱 서버도, DB도 SPOF예요.",
          do: [{ color: { d1: "red" } }, { sub: { d1: "❌ 장애" } }, { move: { path: "u lb a1 d1", label: "요청 ✖", color: "red", stay: false } }, { note: { id: "n", x: 460, y: 318, text: "SPOF = 하나가 죽으면 전체가 죽는 곳", color: "red" } }] },
        { title: "이중화", text: "앱 서버를 2대로 늘리고, DB는 <b>예비 DB에 실시간 복제</b>해 둬요. 로드밸런서도 실제로는 이중화합니다(AWS ELB는 기본으로 여러 AZ에 분산).",
          do: [{ clearNotes: true }, { color: { d1: "gray" } }, { sub: { d1: "" } }, { show: "a2 d2 lb-a2 a2-d1 rep" }] },
        { title: "고장 나도 계속", text: "앱 서버 1이 죽으면 로드밸런서가 2로 보내고, DB 주 서버가 죽으면 예비가 이어받아요(페일오버). 사용자는 거의 눈치채지 못합니다.",
          do: [{ color: { a1: "red" } }, { move: { path: "u lb a2 d1", label: "요청 ✓", color: "green" } }] },
        { title: "가용성 = 몇 개의 9", text: "가용성은 '1년 중 정상 시간 비율'로 말해요. <b>99.9%</b>는 연간 약 8.8시간, <b>99.99%</b>는 약 53분까지만 멈출 수 있어요. 9가 하나 늘 때마다 비용은 크게 올라가요.",
          do: [{ note: { id: "n2", x: 230, y: 25, text: "99.9% = 연 8.8시간 / 99.99% = 연 53분", color: "blue" } }] },
      ],
      explain: [
        "<b>고가용성(HA)</b>은 장애가 나도 서비스가 계속 제공되도록 설계하는 것이에요. 핵심은 ① <b>단일 장애점(SPOF) 제거</b> ② <b>이중화(Redundancy)</b> ③ 장애를 빠르게 감지하고 자동으로 넘기는 <b>페일오버</b>예요.",
        "네트워크에서는 회선(이중 회선, 다른 통신사), 장비(스위치·라우터 이중화), 링크(링크 애그리게이션, 챕터 6), 게이트웨이(HSRP·VRRP, 다음 페이지), 전원(이중 전원·UPS)까지 층마다 이중화해요.",
        "가용성은 <b>SLA</b>(서비스 수준 약속)로 숫자로 정해요. 다만 높이면 높일수록 비용·복잡도가 커지므로, 서비스의 중요도에 맞는 목표를 정하는 게 설계의 시작입니다.",
      ],
      points: [
        "HA = <b>SPOF 제거 + 이중화 + 자동 페일오버</b>",
        "회선·장비·링크·게이트웨이·전원까지 <b>층마다</b> 이중화",
        "가용성은 <b>몇 개의 9</b>로 표현 (99.99% = 연 53분)",
        "목표 가용성은 <b>비용과의 균형</b>으로 정한다",
      ],
      practice: [
        { tag: "AWS", text: "EC2를 <b>두 개 이상의 가용 영역(AZ)</b>에 두고 ALB로 묶고, RDS는 <b>Multi-AZ</b>로 켜는 게 AWS의 기본 고가용성 설계예요. AZ 하나가 통째로 멈춰도 서비스가 이어집니다." },
        { tag: "PM", text: "요구사항 정의 때 '가용성 99.9%'처럼 숫자가 나오면, 그걸 만족하려면 어디를 이중화해야 하는지(SPOF 목록)와 비용을 같이 제시해야 해요." },
      ],
      tables: [{
        title: "가용성과 허용 중단 시간",
        head: ["가용성", "연간 중단 허용", "월간 중단 허용", "흔한 예"],
        rows: [
          ["99%", "약 3.65일", "약 7.3시간", "사내 테스트 시스템"],
          ["99.9%", "약 8.8시간", "약 44분", "일반 업무 시스템"],
          ["99.99%", "약 53분", "약 4.4분", "중요 온라인 서비스"],
          ["99.999%", "약 5분", "약 26초", "통신·금융 핵심 시스템"],
        ],
      }],
      terms: [
        ["고가용성 (HA)", "장애에도 서비스가 계속되도록 하는 설계"],
        ["SPOF", "Single Point of Failure. 단일 장애점"],
        ["이중화", "같은 역할을 둘 이상 두는 것"],
        ["SLA", "서비스 수준 계약. 가용성 목표 등을 약속"],
        ["가용 영역 (AZ)", "AWS 리전 안의 독립된 데이터센터 묶음"],
      ],
    },

    /* ---------- 8-2 HSRP ---------- */
    {
      id: "hsrp", file: "ch8/02-hsrp.html",
      title: "HSRP (게이트웨이 이중화)",
      summary: "라우터 두 대가 '가상 게이트웨이 주소' 하나를 함께 지켜, 한 대가 죽어도 PC 설정 변경 없이 계속 통신하게 하는 Cisco 프로토콜",
      analogy: {
        icon: "☎️", title: "당번이 받는 대표 전화",
        text: [
          "가게 대표번호는 하나인데, 받는 사람은 두 명이에요. 평소엔 <b>당번(Active)</b>이 받고, 예비(Standby)는 당번이 잘 있는지 계속 확인해요.",
          "당번이 자리를 비우면 예비가 <b>같은 번호</b>로 바로 전화를 받아요. 손님은 번호를 바꿀 필요가 없죠.",
        ],
      },
      scene: gwScene("R1 (Active)", "실제 IP .2 · 우선순위 110", "R2 (Standby)", "실제 IP .3 · 우선순위 100"),
      steps: [
        { title: "게이트웨이는 PC에 하나만", text: "PC는 게이트웨이를 <b>하나만</b> 설정할 수 있어요. 그 라우터가 죽으면 인터넷이 끊기죠. 게이트웨이도 SPOF예요(챕터 3-4).",
          do: [{ hl: "pc" }] },
        { title: "가상 IP를 함께 쓴다", text: "R1과 R2가 <b>가상 IP 192.168.1.1</b>과 가상 MAC을 공유해요. PC는 이 가상 IP를 게이트웨이로 씁니다. 실제로 받는 건 <b>Active(우선순위가 높은 R1)</b>예요.",
          do: [{ note: { id: "v", x: 640, y: 300, text: "가상 IP .1 = Active가 응답", color: "purple" } }, { move: { path: "pc r1 net", label: "→ 인터넷" } }, { hl: "r1" }] },
        { title: "Hello로 서로 확인", text: "둘은 3초마다 <b>Hello</b>를 주고받아요. Standby는 Active가 살아 있는지 계속 지켜봐요.",
          do: [{ move: [{ path: "r1 r2", label: "Hello", color: "purple" }, { path: "r2 r1", label: "Hello", color: "purple", delay: 900 }] }, { hl: "hb" }] },
        { title: "Active 장애 → Standby가 인수", text: "R1이 죽어 Hello가 끊기면(기본 10초), <b>R2가 Active가 되어 가상 IP·MAC을 이어받아요</b>. PC는 같은 게이트웨이로 계속 보내고, 아무 설정도 바꾸지 않아요.",
          do: [{ color: { r1: "red" } }, { sub: { r1: "❌ 장애" } }, { text: { r2: "R2 (Active)" } }, { move: { path: "pc r2 net", label: "→ 인터넷 ✓", color: "green" } }] },
        { title: "복구와 프리엠프트", text: "R1이 돌아왔을 때 <b>프리엠프트(preempt)</b>를 켜 두면 우선순위가 높은 R1이 다시 Active를 가져와요. 끄면 R2가 계속 Active예요.",
          do: [{ color: { r1: "gray" } }, { sub: { r1: "복구 · preempt로 Active 복귀" } }, { text: { r1: "R1 (Active)", r2: "R2 (Standby)" } }, { move: { path: "pc r1 net", label: "→ 인터넷" } }] },
      ],
      explain: [
        "<b>FHRP(First Hop Redundancy Protocol)</b>는 PC가 처음 만나는 라우터(기본 게이트웨이)를 이중화하는 프로토콜 계열이에요. 대표적으로 <b>HSRP</b>(Cisco), <b>VRRP</b>(표준), <b>GLBP</b>(Cisco)가 있어요.",
        "<b>HSRP(Hot Standby Router Protocol)</b>는 여러 라우터가 하나의 그룹을 만들어 <b>가상 IP·가상 MAC</b>을 공유해요. 우선순위(기본 100)가 가장 높은 라우터가 <b>Active</b>, 다음이 <b>Standby</b>가 됩니다. Hello 3초, Hold 10초가 기본값이에요.",
        "한 그룹에서는 Active 한 대만 트래픽을 처리해요. 그래서 VLAN별로 Active를 다르게 정해(VLAN 10은 R1, VLAN 20은 R2) 부하를 나누기도 합니다.",
      ],
      points: [
        "FHRP = <b>기본 게이트웨이 이중화</b>",
        "HSRP = Cisco, <b>가상 IP·MAC 공유</b>",
        "우선순위로 <b>Active / Standby</b>, Hello로 상태 확인",
        "장애 시 Standby가 인수, PC는 <b>설정 변경 없음</b>",
      ],
      practice: [
        { tag: "사내망", text: "코어 스위치(L3 스위치) 2대가 VLAN마다 HSRP/VRRP로 게이트웨이를 맡는 구성이 기업망의 정석이에요. 구성도에서 'VIP .1, 실제 .2/.3'처럼 적힌 걸 보면 이 구성입니다." },
        { tag: "AWS", text: "AWS VPC에서는 게이트웨이(VPC 라우터)가 AWS가 관리하는 이중화된 서비스라 HSRP 같은 설정이 필요 없어요. 대신 EC2에 붙인 가상 IP를 옮기는 방식의 이중화는 직접 설계해야 합니다." },
      ],
      terms: [
        ["FHRP", "First Hop Redundancy Protocol. 게이트웨이 이중화 계열"],
        ["가상 IP / 가상 MAC", "여러 라우터가 공유하는 게이트웨이 주소"],
        ["Active / Standby", "현재 처리 중인 라우터 / 대기 라우터"],
        ["프리엠프트", "우선순위가 높은 장비가 복구되면 다시 Active를 가져오는 설정"],
      ],
    },

    /* ---------- 8-3 VRRP ---------- */
    {
      id: "vrrp", file: "ch8/03-vrrp.html",
      title: "VRRP",
      summary: "HSRP와 같은 게이트웨이 이중화를 표준으로 정한 프로토콜. 제조사가 달라도 쓸 수 있다",
      analogy: {
        icon: "🌍", title: "국제 표준 당번 규칙",
        text: [
          "HSRP가 한 회사(Cisco)의 사내 규칙이라면, VRRP는 <b>어느 회사 직원이든 함께 따를 수 있는 공통 규칙</b>이에요.",
          "<b>마스터</b>가 1초마다 \"나 여기 있어\"를 알리고, 소식이 끊기면 백업이 곧바로 대표 번호를 이어받아요.",
        ],
      },
      scene: gwScene("R1 (Master)", "우선순위 200", "R2 (Backup)", "우선순위 100"),
      steps: [
        { title: "표준 게이트웨이 이중화", text: "VRRP는 <b>IETF 표준(RFC 5798)</b>이라 Cisco·Juniper·Yamaha·리눅스(keepalived) 등 다른 제조사 장비끼리도 함께 쓸 수 있어요.",
          do: [{ note: { id: "v", x: 640, y: 300, text: "가상 IP .1 = Master가 응답", color: "purple" } }, { hl: "r1 r2" }] },
        { title: "마스터가 주기적으로 광고", text: "<b>마스터</b>만 1초마다 멀티캐스트(224.0.0.18)로 Advertisement를 보내요. 백업은 듣기만 해요(HSRP는 양쪽이 Hello를 보냄).",
          do: [{ move: [{ path: "r1 r2", label: "Advert", color: "purple" }, { path: "r1 r2", label: "Advert", color: "purple", delay: 1000 }] }, { move: { path: "pc r1 net", label: "→ 인터넷", delay: 400 } }] },
        { title: "광고가 끊기면 백업이 승격", text: "약 3초 동안 광고가 없으면 백업이 <b>마스터로 승격</b>해 가상 IP를 이어받아요. HSRP 기본값(10초)보다 전환이 빠릅니다.",
          do: [{ color: { r1: "red" } }, { sub: { r1: "❌ 장애" } }, { text: { r2: "R2 (Master)" } }, { move: { path: "pc r2 net", label: "→ 인터넷 ✓", color: "green" } }] },
        { title: "실제 IP를 가상 IP로 써도 된다", text: "VRRP는 라우터의 <b>실제 인터페이스 주소를 그대로 가상 IP로</b> 쓸 수 있어요(그 라우터가 '주소 소유자'로 우선순위 255). 주소를 하나 아낄 수 있죠. 기본으로 프리엠프트가 켜져 있어요.",
          do: [{ color: { r1: "gray" } }, { sub: { r1: "복구 → Master 복귀 (preempt 기본 ON)" } }, { text: { r1: "R1 (Master)", r2: "R2 (Backup)" } }] },
      ],
      explain: [
        "<b>VRRP(Virtual Router Redundancy Protocol)</b>는 FHRP의 <b>표준</b> 버전이에요. 개념은 HSRP와 거의 같고, 용어가 <b>Master / Backup</b>이에요. IPv4·IPv6 모두 지원(v3)합니다.",
        "차이점: ① 표준이라 <b>멀티 벤더</b> 가능 ② 마스터만 광고를 보냄(기본 1초) ③ 실제 IP를 가상 IP로 쓸 수 있음 ④ 프리엠프트 기본 ON. 가상 MAC은 <code>00-00-5E-00-01-{그룹 번호}</code> 형식이에요.",
        "서버 세계에서는 리눅스의 <b>keepalived</b>가 VRRP를 구현해서, 로드밸런서(HAProxy·Nginx) 2대가 가상 IP를 나눠 갖는 이중화에 아주 많이 쓰여요.",
      ],
      points: [
        "VRRP = <b>표준</b> 게이트웨이 이중화 (RFC 5798)",
        "<b>Master / Backup</b>, 마스터만 1초마다 광고",
        "실제 IP를 가상 IP로 사용 가능, preempt 기본 ON",
        "리눅스 <b>keepalived</b>로 서버 이중화에도 사용",
      ],
      practice: [
        { tag: "Linux", text: "온프레미스에서 Nginx·HAProxy 2대를 keepalived(VRRP)로 묶어 가상 IP 하나로 서비스하는 구성은 아주 흔해요. 한 대가 죽으면 가상 IP가 다른 서버로 넘어갑니다." },
        { tag: "AWS", text: "AWS VPC는 멀티캐스트와 가짜 MAC 이동을 막아 keepalived(VRRP)가 그대로는 동작하지 않아요. 대신 ELB를 쓰거나, 장애 시 API로 Elastic IP·보조 사설 IP를 옮기는 방식을 씁니다." },
      ],
      tables: [{
        title: "HSRP vs VRRP vs GLBP",
        head: ["비교", "HSRP", "VRRP", "GLBP"],
        rows: [
          ["표준", "Cisco", "IETF 표준", "Cisco"],
          ["역할 이름", "Active / Standby", "Master / Backup", "AVG / AVF"],
          ["동시에 처리하는 라우터", "1대", "1대", "여러 대 (부하 분산)"],
          ["기본 타이머", "Hello 3초 / Hold 10초", "광고 1초 / 약 3초", "Hello 3초 / Hold 10초"],
          ["프리엠프트 기본값", "OFF", "ON", "OFF"],
        ],
      }],
      terms: [
        ["VRRP", "Virtual Router Redundancy Protocol"],
        ["Master / Backup", "VRRP의 처리 라우터 / 대기 라우터"],
        ["주소 소유자", "실제 IP가 가상 IP와 같은 라우터 (우선순위 255)"],
        ["keepalived", "리눅스용 VRRP·헬스 체크 데몬"],
      ],
    },

    /* ---------- 8-4 GLBP ---------- */
    {
      id: "glbp", file: "ch8/04-glbp.html",
      title: "GLBP",
      summary: "가상 게이트웨이 하나를 여러 라우터가 '동시에' 나눠 맡아, 이중화와 부하 분산을 함께 하는 Cisco 프로토콜",
      analogy: {
        icon: "🏪", title: "대표 번호 하나, 창구 여러 개",
        text: [
          "HSRP·VRRP는 창구가 여러 개 있어도 <b>한 곳만 열고</b> 나머지는 대기해요. 아깝죠.",
          "GLBP는 대표 번호는 하나지만, 안내원(<b>AVG</b>)이 손님마다 <b>다른 창구 번호</b>를 알려 줘서 모든 창구(<b>AVF</b>)가 동시에 일해요. 한 창구가 닫으면 다른 창구가 그 손님들까지 맡아요.",
        ],
      },
      scene: {
        nodes: [
          { id: "p1", icon: "💻", label: "PC 1", x: 100, y: 70, size: 52 },
          { id: "p2", icon: "💻", label: "PC 2", x: 100, y: 180, size: 52 },
          { id: "p3", icon: "💻", label: "PC 3", x: 100, y: 290, size: 52 },
          { id: "r1", icon: "🔀", label: "R1 (AVG + AVF)", sub: "가상 MAC-1", x: 420, y: 70, size: 54 },
          { id: "r2", icon: "🔀", label: "R2 (AVF)", sub: "가상 MAC-2", x: 420, y: 180, size: 54 },
          { id: "r3", icon: "🔀", label: "R3 (AVF)", sub: "가상 MAC-3", x: 420, y: 290, size: 54 },
          { id: "net", icon: "🌐", label: "인터넷", x: 710, y: 180 },
        ],
        links: [
          { from: "p1", to: "r1" }, { from: "p2", to: "r2" }, { from: "p3", to: "r3" },
          { from: "p1", to: "r2", dashed: true }, { from: "p2", to: "r1", dashed: true }, { from: "p3", to: "r2", dashed: true },
          { from: "r1", to: "net" }, { from: "r2", to: "net" }, { from: "r3", to: "net" },
        ],
      },
      steps: [
        { title: "HSRP·VRRP의 아쉬움", text: "라우터가 3대 있어도 HSRP·VRRP에서는 <b>한 대만 일하고</b> 나머지는 대기만 해요. 장비와 회선이 놀고 있죠.",
          do: [{ hl: "r1" }, { note: { id: "n", x: 600, y: 300, text: "HSRP/VRRP: 1대만 일함", color: "orange" } }] },
        { title: "AVG가 ARP에 다르게 답한다", text: "PC들이 게이트웨이(가상 IP)의 MAC을 ARP로 물으면, 대표 라우터 <b>AVG</b>가 PC마다 <b>다른 가상 MAC</b>을 알려 줘요.",
          do: [{ clearNotes: true }, { move: [{ path: "r1 p1", label: "MAC-1", color: "purple" }, { path: "r1 p2", label: "MAC-2", color: "purple", delay: 300 }, { path: "r1 r2 p3", label: "MAC-3", color: "purple", delay: 600 }] }, { hl: "r1" }] },
        { title: "모든 라우터가 동시에 일한다", text: "PC 1은 R1, PC 2는 R2, PC 3은 R3로 보내요. 같은 게이트웨이 주소를 쓰는데도 <b>트래픽이 자연스럽게 나뉩니다</b>. 실제로 전달하는 라우터를 <b>AVF</b>라고 해요.",
          do: [{ move: [{ path: "p1 r1 net", label: "PC1" }, { path: "p2 r2 net", label: "PC2", color: "green" }, { path: "p3 r3 net", label: "PC3", color: "purple" }] }] },
        { title: "한 대가 죽으면 MAC을 대신 맡는다", text: "R3가 죽으면 다른 AVF가 <b>MAC-3까지 대신 응답</b>해요. PC 3은 아무것도 바꾸지 않고 계속 통신합니다.",
          do: [{ color: { r3: "red" } }, { sub: { r3: "❌ 장애 → MAC-3은 R2가 대신" } }, { move: { path: "p3 r2 net", label: "PC3 ✓", color: "green" } }] },
      ],
      explain: [
        "<b>GLBP(Gateway Load Balancing Protocol)</b>는 Cisco의 FHRP로, <b>이중화와 부하 분산을 동시에</b> 제공해요. 하나의 가상 IP에 여러 개의 가상 MAC을 두는 것이 핵심이에요.",
        "그룹 안에서 <b>AVG</b>(Active Virtual Gateway) 한 대가 ARP 응답을 담당하며 가상 MAC을 나눠 주고, 최대 4대의 <b>AVF</b>(Active Virtual Forwarder)가 각자 받은 MAC으로 트래픽을 전달해요. 분배 방식은 라운드 로빈(기본), 가중치, 호스트 고정 중에서 고를 수 있어요.",
        "Cisco 전용이라 멀티 벤더 환경에선 쓸 수 없어요. 그래서 실무에서는 VLAN마다 HSRP/VRRP의 Active를 다르게 두는 방식으로 부하를 나누는 경우가 더 많습니다.",
      ],
      points: [
        "GLBP = <b>이중화 + 부하 분산</b> (Cisco)",
        "가상 IP 1개, <b>가상 MAC 여러 개</b>",
        "<b>AVG</b>가 ARP로 MAC을 나눠 주고, <b>AVF</b>들이 동시에 전달",
        "장애 시 다른 AVF가 그 MAC을 대신 맡음",
      ],
      practice: [
        { tag: "설계", text: "게이트웨이 부하 분산이 필요할 때 선택지는 ① GLBP(Cisco 전용) ② VLAN별로 HSRP/VRRP의 Active를 엇갈리게 배치. 장비가 섞여 있다면 ②가 현실적이에요." },
        { tag: "시험", text: "CCNP에서 'FHRP 중 부하 분산이 기본으로 되는 것은?' → GLBP. AVG·AVF 역할 구분을 자주 물어봐요." },
      ],
      terms: [
        ["GLBP", "Gateway Load Balancing Protocol"],
        ["AVG", "Active Virtual Gateway. ARP에 응답하며 가상 MAC을 배정"],
        ["AVF", "Active Virtual Forwarder. 배정된 가상 MAC으로 실제 전달"],
      ],
    },

    /* ---------- 8-5 Failover ---------- */
    {
      id: "failover", file: "ch8/05-failover.html",
      title: "페일오버 (Failover)",
      summary: "장애를 감지하면 예비 시스템이 자동으로 역할을 넘겨받는 것. 그리고 그 과정의 함정(스플릿 브레인)",
      analogy: {
        icon: "🎤", title: "공연 대역 배우",
        text: [
          "주연 배우가 갑자기 아프면 <b>대역 배우</b>가 바로 무대에 올라 공연을 이어가요. 대역은 주연이 괜찮은지 무대 뒤에서 계속 지켜보고 있죠(하트비트).",
          "그런데 무전기가 고장 나서 서로 연락이 끊겼는데 둘 다 \"상대가 쓰러졌나 봐\" 하고 동시에 무대에 오르면? 무대가 엉망이 돼요. 이게 <b>스플릿 브레인</b>이에요.",
        ],
      },
      scene: {
        nodes: [
          { id: "cl", icon: "👥", label: "클라이언트", sub: "VIP 10.0.0.100으로 접속", x: 100, y: 180 },
          { id: "p", icon: "🖥️", label: "주 서버 (Active)", sub: "VIP 보유", x: 420, y: 75 },
          { id: "s", icon: "🖥️", label: "예비 서버 (Standby)", x: 420, y: 285 },
          { id: "w", icon: "⚖️", label: "감시 노드 (쿼럼)", x: 700, y: 180, hidden: true },
        ],
        links: [{ id: "cp", from: "cl", to: "p" }, { id: "cs", from: "cl", to: "s", dashed: true },
          { id: "hb", from: "p", to: "s", dashed: true, color: "purple", label: "하트비트" },
          { id: "wp", from: "w", to: "p", dashed: true, hidden: true }, { id: "ws", from: "w", to: "s", dashed: true, hidden: true }],
      },
      steps: [
        { title: "Active-Standby", text: "평소엔 <b>주 서버</b>가 가상 IP(VIP)를 가지고 일하고, 예비 서버는 데이터를 복제받으며 대기해요. 둘은 <b>하트비트</b>로 서로의 생존을 확인합니다.",
          do: [{ move: [{ path: "cl p", label: "요청" }, { path: "p s", label: "💓", color: "purple", delay: 500 }, { path: "s p", label: "💓", color: "purple", delay: 1200 }] }] },
        { title: "장애 감지 → 페일오버", text: "주 서버가 죽어 하트비트가 끊기면, 예비 서버가 <b>VIP를 가져와 Active로 승격</b>해요. 클라이언트는 같은 주소로 계속 접속합니다.",
          do: [{ color: { p: "red" } }, { sub: { p: "❌ 장애", s: "VIP 인수 ✓" } }, { text: { s: "예비 → Active" } }, { move: { path: "cl s", label: "요청 ✓", color: "green" } }] },
        { title: "함정: 스플릿 브레인", text: "만약 <b>하트비트 선만 끊기고</b> 둘 다 살아 있다면? 서로 상대가 죽었다고 판단해 <b>둘 다 Active</b>가 돼요. 같은 VIP·같은 데이터를 둘이 동시에 쓰면 데이터가 깨집니다.",
          do: [{ color: { p: "orange", s: "orange" } }, { text: { p: "주 서버 (Active?!)", s: "예비 서버 (Active?!)" } }, { sub: { p: "VIP 보유", s: "VIP 보유" } }, { note: { id: "n", x: 420, y: 180, text: "💥 둘 다 Active = 스플릿 브레인", color: "red" } }] },
        { title: "방지: 쿼럼과 펜싱", text: "제3의 <b>감시 노드</b>를 두고 '과반의 표를 얻은 쪽만 Active'(쿼럼)로 정해요. 또 상대를 확실히 끄는 <b>펜싱(STONITH)</b>으로 동시 Active를 막아요.",
          do: [{ clearNotes: true }, { show: "w wp ws" }, { color: { p: "gray", s: "gray" } }, { text: { p: "주 서버 (Active ✓ 2표)", s: "예비 서버 (대기, 1표)" } }, { sub: { p: "VIP 보유", s: "" } }, { hl: "w" }] },
        { title: "Active-Active와 페일백", text: "두 대가 <b>동시에 일하는 Active-Active</b>도 있어요(자원 효율↑, 설계 복잡↑). 주 서버가 복구된 뒤 원래대로 되돌리는 것을 <b>페일백</b>이라 하고, 보통 사람이 확인 후 진행해요.",
          do: [{ move: [{ path: "cl p", label: "요청" }, { path: "cl s", label: "요청", color: "green", delay: 300 }] }] },
      ],
      explain: [
        "<b>페일오버(Failover)</b>는 운영 중인 시스템에 장애가 생겼을 때 예비 시스템으로 <b>자동 전환</b>하는 것이에요. 구성 요소는 ① 장애 <b>감지</b>(하트비트·헬스 체크) ② 역할 <b>전환</b>(VIP 이동, DNS 변경, 승격) ③ 데이터 <b>일관성</b>(복제)이에요.",
        "방식은 <b>Active-Standby</b>(하나만 일함, 단순·안전)와 <b>Active-Active</b>(모두 일함, 효율·복잡)로 나뉘어요. 예비가 항상 켜져 있는 Hot, 켜져는 있지만 준비가 덜 된 Warm, 꺼져 있다가 켜는 Cold 스탠바이도 있어요.",
        "가장 위험한 실패는 <b>스플릿 브레인</b>이에요. 감지 통로가 끊겼을 뿐인데 둘 다 Active가 되는 상황으로, <b>쿼럼</b>(과반 투표)과 <b>펜싱</b>(상대 강제 차단)으로 막아요. 페일오버는 '되는지' <b>정기적으로 훈련</b>해야 실제 장애 때 믿을 수 있어요.",
      ],
      points: [
        "페일오버 = 장애 <b>감지 → 예비로 자동 전환</b>",
        "<b>Active-Standby</b>(단순) vs <b>Active-Active</b>(효율)",
        "위험: <b>스플릿 브레인</b> → <b>쿼럼·펜싱</b>으로 방지",
        "<b>페일백</b>은 보통 확인 후 수동으로, 전환은 정기 훈련",
      ],
      practice: [
        { tag: "AWS", text: "RDS Multi-AZ는 장애 시 예비 DB가 승격하고 <b>DNS 엔드포인트가 새 주 DB를 가리키게</b> 바뀌어요(보통 1~2분). 그래서 Django의 DB HOST는 IP가 아니라 RDS 엔드포인트 이름을 써야 하고, 재연결 로직도 중요해요." },
        { tag: "Route 53", text: "Route 53의 <b>페일오버 라우팅</b>은 헬스 체크가 실패하면 DNS 답을 예비 사이트(예: S3 정적 점검 페이지)로 바꿔 줘요." },
      ],
      tables: [{
        title: "스탠바이 방식 비교",
        head: ["방식", "예비 상태", "전환 시간", "비용"],
        rows: [
          ["Hot Standby", "켜져 있고 실시간 동기화", "초 단위", "높음"],
          ["Warm Standby", "켜져 있으나 일부만 준비", "분 단위", "중간"],
          ["Cold Standby", "꺼져 있음, 필요 시 구축", "시간 단위", "낮음"],
        ],
      }],
      terms: [
        ["페일오버 / 페일백", "예비로 전환 / 원래대로 되돌리기"],
        ["하트비트", "서로 살아 있는지 주기적으로 확인하는 신호"],
        ["VIP", "Virtual IP. 장애 시 서버 사이를 옮겨 다니는 서비스 주소"],
        ["스플릿 브레인", "양쪽이 동시에 Active가 되는 사고"],
        ["쿼럼 / 펜싱", "과반 투표로 결정 / 상대 노드를 강제로 차단"],
      ],
    },

    /* ---------- 8-6 Load Balancing ---------- */
    {
      id: "load-balancing", file: "ch8/06-load-balancing.html",
      title: "로드밸런싱 알고리즘",
      summary: "로드밸런서가 '다음 요청을 어느 서버로 보낼지' 정하는 방법들. 정적 방식과 동적 방식이 있다",
      analogy: {
        icon: "🍽️", title: "식당 직원이 손님 배정하기",
        text: [
          "손님을 테이블 담당 직원에게 배정하는 방법은 여러 가지예요. 순서대로 돌아가며(<b>라운드 로빈</b>), 지금 가장 한가한 직원에게(<b>최소 연결</b>), 단골은 늘 같은 직원에게(<b>해시·고정</b>).",
          "신입은 덜 받고 베테랑은 더 받게(<b>가중치</b>) 할 수도 있죠. 로드밸런서도 상황에 맞는 배정 규칙을 고릅니다.",
        ],
      },
      scene: lbScene(["접속 3", "접속 9", "접속 2"]),
      steps: [
        { title: "로드밸런서의 질문", text: "요청이 올 때마다 로드밸런서는 \"<b>이번엔 누구에게?</b>\"를 결정해야 해요. 그 규칙이 알고리즘이에요. 물론 그 전에 <b>헬스 체크로 살아 있는 서버만</b> 후보로 둡니다(챕터 3-8).",
          do: [{ hl: "lb" }] },
        { title: "정적 방식: 라운드 로빈", text: "서버 상태를 보지 않고 <b>정해진 순서</b>대로 돌아가며 보내요. 단순하고 예측 가능해요(다음 페이지).",
          do: [{ move: [{ path: "u lb s1", label: "1" }, { path: "u lb s2", label: "2", delay: 400 }, { path: "u lb s3", label: "3", delay: 800 }] }] },
        { title: "동적 방식: 최소 연결", text: "서버의 <b>현재 상태</b>(연결 수, 응답 시간)를 보고 가장 여유 있는 서버에 보내요. 지금은 접속이 2개뿐인 서버 3이 선택돼요(다다음 페이지).",
          do: [{ move: { path: "u lb s3", label: "→ 가장 한가한 곳", color: "green" } }, { hl: "s3" }] },
        { title: "해시: 같은 사용자는 같은 서버로", text: "클라이언트 IP나 쿠키를 <b>해시</b>해서 서버를 정하면, 같은 사용자는 늘 같은 서버로 가요(세션 고정). 서버 메모리에 세션을 두는 앱에 필요하지만, 부하가 고르지 않을 수 있어요.",
          do: [{ move: [{ path: "u lb s2", label: "IP 1.2.3.4", color: "purple" }, { path: "u lb s2", label: "IP 1.2.3.4", color: "purple", delay: 700 }] }] },
        { title: "고르는 기준", text: "요청 처리 시간이 비슷하면 <b>라운드 로빈</b>, 처리 시간이 들쭉날쭉하거나 연결이 오래 가면 <b>최소 연결</b>, 세션을 서버에 두면 <b>해시/스티키</b>. 서버 성능이 다르면 <b>가중치</b>를 함께 써요.",
          do: [{ note: { id: "n", x: 340, y: 40, text: "요청 균일 → RR / 들쭉날쭉 → 최소 연결 / 세션 → 해시", color: "blue" } }] },
      ],
      explain: [
        "<b>로드밸런싱(Load Balancing)</b>은 트래픽을 여러 서버(또는 링크)에 나눠 처리량을 늘리고 장애에 강하게 만드는 기술이에요. 로드밸런서의 핵심 결정은 <b>분배 알고리즘</b>과 <b>헬스 체크</b>입니다.",
        "<b>정적 알고리즘</b>은 서버 상태를 보지 않아요: 라운드 로빈, 가중 라운드 로빈, IP 해시. <b>동적 알고리즘</b>은 실시간 상태를 봐요: 최소 연결, 가중 최소 연결, 최소 응답 시간.",
        "서버만이 아니라 DNS(여러 IP를 돌려 답하기), 지역(GSLB, 가까운 데이터센터로), 링크(링크 애그리게이션, ECMP) 수준에서도 로드밸런싱을 해요. 대규모 서비스는 여러 층의 로드밸런싱이 겹쳐 있습니다.",
      ],
      points: [
        "정적: <b>라운드 로빈 · 가중치 · 해시</b>",
        "동적: <b>최소 연결 · 최소 응답 시간</b>",
        "<b>해시/스티키</b> = 같은 사용자 → 같은 서버",
        "항상 <b>헬스 체크</b>로 살아 있는 서버만 대상",
      ],
      practice: [
        { tag: "AWS", text: "ALB의 대상 그룹 설정에서 알고리즘을 '라운드 로빈' 또는 '최소 미처리 요청(Least outstanding requests)'으로 고를 수 있어요. 처리 시간이 들쭉날쭉한 API라면 후자가 유리합니다. 스티키 세션도 대상 그룹 옵션이에요." },
        { tag: "Nginx", text: "<code>upstream</code> 블록에 아무것도 안 쓰면 라운드 로빈, <code>least_conn;</code>은 최소 연결, <code>ip_hash;</code>는 IP 해시, <code>server a weight=3;</code>은 가중치예요." },
      ],
      tables: [{
        title: "알고리즘 한눈에 비교",
        head: ["알고리즘", "종류", "기준", "적합한 경우"],
        rows: [
          ["라운드 로빈", "정적", "순서대로", "요청 처리 시간이 비슷할 때"],
          ["가중 라운드 로빈", "정적", "순서 + 서버별 비율", "서버 성능이 다를 때"],
          ["IP / 쿠키 해시", "정적", "사용자 식별값", "세션 고정이 필요할 때"],
          ["최소 연결", "동적", "현재 연결 수", "연결 시간이 들쭉날쭉할 때"],
          ["최소 응답 시간", "동적", "응답 속도 + 연결 수", "서버 상태 차이가 클 때"],
        ],
      }],
      terms: [
        ["정적 / 동적 알고리즘", "서버 상태를 보지 않음 / 실시간 상태를 봄"],
        ["가중치", "서버별로 받을 비율"],
        ["스티키 세션", "같은 사용자를 같은 서버로 고정"],
        ["GSLB", "지역(데이터센터) 단위 로드밸런싱"],
      ],
    },

    /* ---------- 8-7 Round Robin ---------- */
    {
      id: "round-robin", file: "ch8/07-round-robin.html",
      title: "라운드 로빈 (Round Robin)",
      summary: "서버 목록을 순서대로 돌아가며 요청을 하나씩 나눠 주는 가장 단순한 분배 방식",
      analogy: {
        icon: "🃏", title: "카드 돌리기",
        text: [
          "카드 게임에서 딜러가 1번, 2번, 3번, 다시 1번… 순서대로 한 장씩 나눠 주죠. 누가 카드를 많이 가졌는지는 보지 않아요.",
          "라운드 로빈이 바로 이거예요. <b>공평하고 단순하지만</b>, 어떤 카드(요청)가 유난히 무거운지는 고려하지 않아요.",
        ],
      },
      scene: lbScene(["8 vCPU", "8 vCPU", "8 vCPU"]),
      steps: [
        { title: "순서대로 한 번씩", text: "요청 1 → 서버 1, 요청 2 → 서버 2, 요청 3 → 서버 3, 요청 4 → 다시 서버 1… 정해진 순서를 계속 반복해요.",
          do: [{ move: [1, 2, 3, 4, 5, 6].map((n, i) => ({ path: `u lb s${((n - 1) % 3) + 1}`, label: `${n}`, delay: i * 350, dur: 1300 })) }] },
        { title: "장점: 단순하고 고르다", text: "계산이 거의 없어서 빠르고, 요청들의 처리 시간이 비슷하면 <b>부하가 아주 고르게</b> 나뉘어요. 그래서 대부분의 로드밸런서 기본값이에요.",
          do: [{ sub: { s1: "요청 2개", s2: "요청 2개", s3: "요청 2개" } }, { hl: "s1 s2 s3" }] },
        { title: "약점: 무거운 요청이 몰리면", text: "우연히 무거운 요청(리포트 생성 10초짜리)이 서버 2에만 연달아 가도, 라운드 로빈은 신경 쓰지 않고 순서대로 계속 보내요. 서버 2만 밀리게 됩니다.",
          do: [{ color: { s2: "red" } }, { sub: { s2: "무거운 요청 밀림 ⏳" } }, { move: { path: "u lb s2", label: "또 보냄", color: "red" } }] },
        { title: "가중 라운드 로빈", text: "서버 성능이 다르면 <b>가중치</b>를 줘요. 서버 1이 두 배 크다면 가중치 2:1:1 → 4개 중 2개를 서버 1로 보냅니다.",
          do: [{ color: { s2: "gray" } }, { sub: { s1: "16 vCPU · 가중치 2", s2: "가중치 1", s3: "가중치 1" } },
            { move: [{ path: "u lb s1", label: "1" }, { path: "u lb s1", label: "2", delay: 350 }, { path: "u lb s2", label: "3", delay: 700 }, { path: "u lb s3", label: "4", delay: 1050 }] }] },
      ],
      explain: [
        "<b>라운드 로빈(Round Robin)</b>은 서버 목록을 순환하며 요청을 하나씩 배정하는 <b>정적</b> 알고리즘이에요. 서버 상태를 보지 않기 때문에 구현이 간단하고 오버헤드가 거의 없어요.",
        "요청의 크기·처리 시간이 비슷하고 서버 성능이 같을 때 가장 잘 동작해요. 성능이 다르면 <b>가중 라운드 로빈</b>으로 비율을 조절합니다.",
        "<b>DNS 라운드 로빈</b>은 한 도메인에 IP를 여러 개 등록해 질의마다 순서를 바꿔 답하는 방식이에요. 간단하지만 헬스 체크가 없고 캐시 때문에 고르게 나뉘지 않을 수 있어요.",
      ],
      points: [
        "라운드 로빈 = <b>순서대로 돌아가며</b> 배정",
        "단순·빠름, 요청이 <b>균일하면</b> 아주 고르게 분배",
        "서버 상태를 안 봐서 <b>무거운 요청 쏠림</b>에 약함",
        "성능이 다르면 <b>가중 라운드 로빈</b>",
      ],
      practice: [
        { tag: "AWS", text: "ALB 기본값이 라운드 로빈이에요. 새 서버가 들어오자마자 요청이 몰려 느려지면 '슬로 스타트' 옵션으로 몇 분에 걸쳐 서서히 비율을 올려 줄 수 있어요." },
        { tag: "Kubernetes", text: "쿠버네티스 Service(kube-proxy iptables 모드)는 사실 무작위에 가까운 분배를 해요. 라운드 로빈이 꼭 필요하면 IPVS 모드나 Ingress 컨트롤러 설정을 봐야 해요." },
      ],
      terms: [
        ["라운드 로빈", "순서대로 돌아가며 배정하는 방식"],
        ["가중 라운드 로빈", "서버별 가중치 비율로 순환 배정"],
        ["DNS 라운드 로빈", "DNS가 여러 IP를 번갈아 답하는 방식"],
        ["슬로 스타트", "새 서버에 트래픽을 천천히 늘려 주는 기능"],
      ],
    },

    /* ---------- 8-8 Least Connections ---------- */
    {
      id: "least-connections", file: "ch8/08-least-connections.html",
      title: "최소 연결 (Least Connections)",
      summary: "지금 처리 중인 연결이 가장 적은 서버에 새 요청을 보내는 동적 분배 방식",
      analogy: {
        icon: "🛒", title: "마트 계산대 줄 고르기",
        text: [
          "마트에서 계산대를 고를 때, 순서대로 가지 않고 <b>지금 줄이 가장 짧은 계산대</b>로 가죠. 앞사람이 카트를 가득 채워 오래 걸리는 줄은 자연스럽게 피하게 돼요.",
          "최소 연결은 로드밸런서가 서버마다 '지금 몇 명 처리 중인지'를 세어서, <b>가장 한가한 서버</b>로 보내는 방식이에요.",
        ],
      },
      scene: lbScene(["연결 5", "연결 12", "연결 3"]),
      steps: [
        { title: "현재 연결 수를 센다", text: "로드밸런서는 서버마다 <b>열려 있는 연결 수</b>를 실시간으로 알고 있어요. 서버 2는 무거운 요청이 많아서 연결이 쌓여 있어요.",
          do: [{ hl: "s1 s2 s3" }] },
        { title: "가장 적은 곳으로", text: "새 요청은 연결이 <b>3개뿐인 서버 3</b>으로 가요. 라운드 로빈이었다면 바쁜 서버 2에도 똑같이 보냈을 거예요.",
          do: [{ move: { path: "u lb s3", label: "→ 연결 3", color: "green" } }, { sub: { s3: "연결 4" } }, { hl: "s3" }] },
        { title: "계속 균형을 맞춘다", text: "연결이 끝나면 숫자가 줄고, 다음 요청은 다시 그 순간 가장 한가한 곳으로 가요. 처리 시간이 <b>들쭉날쭉한 서비스</b>에서 부하가 자연스럽게 균형을 찾아요.",
          do: [{ move: [{ path: "u lb s3", label: "→ s3", color: "green" }, { path: "u lb s1", label: "→ s1", color: "green", delay: 500 }, { path: "u lb s3", label: "→ s3", color: "green", delay: 1000 }] },
            { sub: { s1: "연결 6", s3: "연결 6", s2: "연결 9 (줄어드는 중)" } }] },
        { title: "WebSocket·DB 연결처럼 오래 가는 연결", text: "WebSocket처럼 <b>연결이 몇 시간씩 유지</b>되는 서비스는 라운드 로빈이면 특정 서버에 장기 연결이 쌓이기 쉬워요. 최소 연결이 특히 효과적이에요.",
          do: [{ note: { id: "n", x: 340, y: 40, text: "장기 연결 · 처리 시간 편차 큼 → 최소 연결 ✓", color: "blue" } }] },
        { title: "가중 최소 연결", text: "서버 성능이 다르면 '연결 수 ÷ 가중치'로 비교하는 <b>가중 최소 연결</b>을 써요. 큰 서버는 연결을 더 많이 받아도 '한가하다'고 판단돼요.",
          do: [{ clearNotes: true }, { sub: { s1: "연결 6 ÷ 가중치 2 = 3" } }, { move: { path: "u lb s1", label: "→ 큰 서버", color: "purple" } }] },
      ],
      explain: [
        "<b>최소 연결(Least Connections)</b>은 활성 연결 수가 가장 적은 서버를 고르는 <b>동적</b> 알고리즘이에요. 서버의 실제 부하를 반영하기 때문에 요청 처리 시간이 다양하거나 연결이 오래 유지되는 서비스에 적합해요.",
        "로드밸런서가 연결 상태를 추적해야 하므로 라운드 로빈보다 약간의 계산이 더 들고, 새로 추가된 서버는 연결이 0이라 <b>한꺼번에 몰릴</b> 수 있어 슬로 스타트와 함께 쓰는 게 좋아요.",
        "비슷한 동적 방식으로 응답 시간까지 고려하는 <b>최소 응답 시간</b>, 처리 대기 중인 요청 수를 보는 AWS ALB의 <b>최소 미처리 요청(LOR)</b>이 있어요.",
      ],
      points: [
        "최소 연결 = <b>현재 연결이 가장 적은 서버</b>로",
        "처리 시간이 <b>들쭉날쭉</b>하거나 <b>장기 연결</b>에 강함",
        "성능이 다르면 <b>가중 최소 연결</b>",
        "새 서버 쏠림 주의 → <b>슬로 스타트</b>",
      ],
      practice: [
        { tag: "Django", text: "CSV 리포트처럼 몇십 초 걸리는 API와 가벼운 API가 섞인 Django 서비스라면, ALB를 '최소 미처리 요청'으로 바꾸는 것만으로 응답 지연이 줄어드는 경우가 많아요." },
        { tag: "Nginx", text: "<code>upstream app { least_conn; server a:8000; server b:8000; }</code> 한 줄로 최소 연결 방식이 됩니다." },
      ],
      tables: [{
        title: "라운드 로빈 vs 최소 연결",
        head: ["비교", "라운드 로빈", "최소 연결"],
        rows: [
          ["종류", "정적", "동적"],
          ["기준", "순서", "현재 연결 수"],
          ["계산 비용", "매우 낮음", "낮음 (연결 추적 필요)"],
          ["잘 맞는 서비스", "짧고 균일한 요청", "처리 시간 편차가 큰 요청, 장기 연결"],
          ["주의점", "무거운 요청 쏠림", "새 서버로의 순간 쏠림"],
        ],
      }],
      terms: [
        ["최소 연결", "활성 연결이 가장 적은 서버를 고르는 방식"],
        ["활성 연결", "현재 열려서 처리 중인 연결"],
        ["가중 최소 연결", "연결 수 ÷ 가중치로 비교"],
        ["LOR", "Least Outstanding Requests. AWS ALB의 최소 미처리 요청 방식"],
      ],
    },

    /* ---------- 8-9 Traffic Management ---------- */
    {
      id: "traffic-management", file: "ch8/09-traffic-management.html",
      title: "트래픽 관리 개요",
      summary: "한정된 회선에서 중요한 트래픽을 지키기 위해, 분류하고 우선순위를 주고 속도를 조절하는 기술들의 모음",
      analogy: {
        icon: "🚦", title: "출퇴근길 교통 관리",
        text: [
          "도로(회선)는 한정돼 있는데 차가 몰리면 구급차도 갇혀요. 그래서 <b>버스 전용 차로(우선순위)</b>, <b>진입 램프 신호등(셰이핑)</b>, <b>과속 단속(폴리싱)</b> 같은 장치를 둬요.",
          "트래픽 관리는 네트워크에서 이런 교통 정책을 운영하는 거예요.",
        ],
      },
      scene: trafficScene(),
      steps: [
        { title: "회선은 한정돼 있다", text: "100Mbps WAN 회선을 음성 통화, 업무 시스템, 대용량 백업이 함께 써요. 평소엔 괜찮지만…",
          do: [{ move: [{ path: "voice rt wan", label: "📞", color: "green" }, { path: "biz rt wan", label: "💼", color: "blue", delay: 300 }, { path: "bak rt wan", label: "💾", color: "gray", delay: 600 }] }] },
        { title: "몰리면 중요한 게 먼저 망가진다", text: "백업이 회선을 꽉 채우면 <b>음성 패킷이 대기열에서 밀리고 버려져</b> 통화가 끊겨요. 음성은 조금만 늦어도 바로 티가 나요.",
          do: [{ move: [0, 150, 300, 450, 600].map((d) => ({ path: "bak rt wan", label: "💾", color: "gray", delay: d, dur: 1400 })) },
            { move: { path: "voice rt", label: "📞 ✖", color: "red", delay: 300, stay: false } }, { note: { id: "n", x: 560, y: 70, text: "회선 혼잡 → 음성 끊김", color: "red" } }] },
        { title: "① 분류: 무엇인지 알아본다", text: "먼저 패킷이 <b>어떤 종류</b>인지 구분해요(포트, IP, 앱 식별). 그리고 헤더에 등급 표시를 붙여요(마킹).",
          do: [{ clearNotes: true }, { note: { id: "n2", x: 400, y: 30, text: "음성 = EF / 업무 = AF / 백업 = 기본", color: "purple" } }] },
        { title: "② 우선순위 · ③ 속도 조절", text: "음성은 <b>항상 먼저</b> 보내고(우선순위 큐), 백업은 <b>최대 30Mbps로 제한</b>해요(셰이핑). 업무 시스템은 최소 대역폭을 보장해요.",
          do: [{ clearNotes: true }, { move: [{ path: "voice rt wan", label: "📞 먼저", color: "green" }, { path: "biz rt wan", label: "💼", color: "blue", delay: 400 }, { path: "bak rt wan", label: "💾 ≤30M", color: "gray", delay: 900, dur: 2600 }] }] },
        { title: "트래픽 관리 도구 상자", text: "<b>QoS</b>(분류·마킹·큐잉), <b>셰이핑·폴리싱</b>(속도 제한), <b>로드밸런싱</b>(분산), <b>레이트 리밋</b>(API 요청 수 제한), <b>CDN·캐시</b>(트래픽 자체를 줄임). 다음 페이지들에서 핵심을 봐요.",
          do: [{ note: { id: "n3", x: 400, y: 318, text: "QoS · 셰이핑 · 폴리싱 · 로드밸런싱 · 레이트 리밋 · CDN", color: "blue" } }] },
      ],
      explain: [
        "<b>트래픽 관리(Traffic Management)</b>는 네트워크 자원(대역폭·대기열)을 정책에 따라 배분해 중요한 서비스의 품질을 지키는 활동 전반이에요. 대역폭을 무한정 늘리는 대신, 있는 회선을 <b>똑똑하게 나눠 쓰는</b> 방법입니다.",
        "기본 흐름은 ① <b>분류</b>(Classification) ② <b>마킹</b>(Marking) ③ 대기열·스케줄링(<b>큐잉</b>) ④ <b>셰이핑/폴리싱</b>(속도 제어) ⑤ <b>모니터링</b>이에요. 이걸 묶어서 QoS라고 부르는 경우가 많아요.",
        "애플리케이션 계층에서도 트래픽 관리를 해요. API 게이트웨이의 <b>레이트 리밋</b>, CDN 캐시, 서킷 브레이커 등이 대표적이고, 네트워크 엔지니어와 백엔드 개발자가 함께 고민하는 영역이에요.",
      ],
      points: [
        "트래픽 관리 = 한정된 회선을 <b>정책대로 나눠 쓰기</b>",
        "흐름: <b>분류 → 마킹 → 큐잉 → 셰이핑/폴리싱</b>",
        "혼잡 시 가장 약한 것은 <b>음성·영상 같은 실시간 트래픽</b>",
        "앱 계층의 <b>레이트 리밋·CDN</b>도 트래픽 관리",
      ],
      practice: [
        { tag: "DRF", text: "DRF의 <code>DEFAULT_THROTTLE_RATES</code>(예: 'user': '1000/day')는 애플리케이션 수준의 트래픽 관리(레이트 리밋)예요. 네트워크 QoS와 목적은 같고 층만 달라요." },
        { tag: "AWS", text: "API Gateway의 스로틀링, CloudFront 캐시, WAF의 레이트 기반 규칙도 트래픽 관리 도구예요. 갑작스러운 트래픽 폭증(또는 공격)에서 백엔드를 지켜 줍니다." },
      ],
      terms: [
        ["트래픽 관리", "네트워크 자원을 정책에 따라 배분하는 것"],
        ["혼잡 (Congestion)", "보낼 양이 회선 용량을 넘어 대기열이 차는 상태"],
        ["레이트 리밋", "일정 시간당 요청 수를 제한하는 것"],
        ["CDN", "콘텐츠를 사용자 가까운 곳에 캐시해 원 서버 트래픽을 줄이는 서비스"],
      ],
    },

    /* ---------- 8-10 QoS ---------- */
    {
      id: "qos", file: "ch8/10-qos.html",
      title: "QoS (Quality of Service)",
      summary: "패킷을 종류별로 분류·표시하고 대기열을 나눠, 중요한 트래픽에 필요한 품질(지연·손실·대역폭)을 보장하는 기술",
      analogy: {
        icon: "✈️", title: "공항 탑승 수속 줄",
        text: [
          "공항에는 퍼스트 클래스, 비즈니스, 일반석 <b>줄이 따로</b> 있어요. 승객은 탑승권 등급(<b>마킹</b>)으로 구분되고, 줄마다 처리 속도와 순서가 정해져 있죠.",
          "QoS는 패킷에 등급표를 붙이고, 라우터 출구에 등급별 줄(큐)을 만들어 처리 순서를 정해요.",
        ],
      },
      scene: trafficScene([
        { id: "q1", kind: "box", label: "우선 큐 (EF)", x: 470, y: 40, w: 160, h: 40, color: "green", hidden: true },
        { id: "q2", kind: "box", label: "보장 큐 (AF)", x: 470, y: 100, w: 160, h: 40, color: "blue", hidden: true },
        { id: "q3", kind: "box", label: "기본 큐 (BE)", x: 470, y: 270, w: 160, h: 40, color: "gray", hidden: true },
      ]),
      steps: [
        { title: "① 분류 (Classification)", text: "라우터(또는 스위치)가 들어오는 패킷이 <b>무엇인지</b> 판별해요. 포트·IP·프로토콜, 또는 앱 식별(NBAR)로 '음성 / 업무 / 기타'를 나눠요.",
          do: [{ hl: "rt" }, { move: [{ path: "voice rt", label: "음성?", color: "green" }, { path: "biz rt", label: "업무?", color: "blue", delay: 700 }, { path: "bak rt", label: "기타?", color: "gray", delay: 1400 }] }] },
        { title: "② 마킹 (Marking)", text: "분류 결과를 IP 헤더의 <b>DSCP</b> 필드에 적어요. 음성 = <b>EF(46)</b>, 업무 = <b>AF31(26)</b>, 나머지 = <b>BE(0)</b>. 다음 장비들은 이 표시만 보고 바로 처리할 수 있어요.",
          do: [{ note: { id: "n", x: 400, y: 318, text: "IP 헤더 DSCP: EF=46 / AF31=26 / BE=0", color: "purple" } }] },
        { title: "③ 큐잉 (Queuing)", text: "출구 인터페이스에 <b>등급별 대기열</b>을 만들어요. 음성은 우선 큐, 업무는 대역폭 보장 큐, 나머지는 기본 큐로 들어가요.",
          do: [{ clearNotes: true }, { show: "q1 q2 q3" }, { move: [{ path: "rt q1", label: "📞", color: "green" }, { path: "rt q2", label: "💼", color: "blue" }, { path: "rt q3", label: "💾", color: "gray" }] }] },
        { title: "④ 스케줄링", text: "회선으로 내보낼 때 <b>우선 큐를 먼저</b> 비우고, 나머지는 정해진 비율대로 꺼내요. 혼잡해도 음성은 지연·손실 없이 지나가요.",
          do: [{ move: [{ path: "q1 wan", label: "📞 1순위", color: "green" }, { path: "q2 wan", label: "💼 보장", color: "blue", delay: 500 }, { path: "q3 wan", label: "💾 남는 만큼", color: "gray", delay: 1000 }] }] },
        { title: "끝에서 끝까지 일관되게", text: "QoS는 <b>경로 전체</b>에서 같은 정책이어야 효과가 있어요. 한 곳만 해 두면 다른 곳에서 막혀요. 또 PC가 마음대로 EF를 붙이지 못하게 <b>신뢰 경계</b>에서 마킹을 다시 정해요.",
          do: [{ note: { id: "n2", x: 400, y: 318, text: "인터넷 구간은 QoS 보장 불가 (통신사 망 밖)", color: "orange" } }] },
      ],
      explain: [
        "<b>QoS(Quality of Service)</b>는 네트워크가 혼잡할 때 트래픽 종류별로 <b>지연·지터·손실·대역폭</b>을 차등 보장하는 기술이에요. 대역폭을 늘리지 않고 중요한 서비스의 품질을 지키는 방법이에요.",
        "가장 널리 쓰는 모델은 <b>DiffServ</b>로, ① 분류 ② <b>DSCP 마킹</b>(IP 헤더 6비트) ③ 큐잉(우선 큐·가중 공정 큐) ④ 혼잡 회피(WRED: 큐가 차기 전에 일부 미리 버림) ⑤ 셰이핑·폴리싱으로 구성돼요. 2층에서는 VLAN 태그의 <b>CoS(802.1p)</b> 3비트를 써요.",
        "QoS는 <b>내가 관리하는 구간</b>(사내망, MPLS 폐역망)에서만 의미가 있어요. 인터넷 구간은 통신사들이 표시를 지키지 않으므로, 품질이 중요한 회선은 MPLS나 SD-WAN의 경로 선택을 함께 써요.",
      ],
      points: [
        "QoS = 혼잡 시 <b>중요한 트래픽의 품질 보장</b>",
        "<b>분류 → 마킹(DSCP) → 큐잉 → 스케줄링</b>",
        "음성 = <b>EF(46)</b>, 업무 = <b>AF</b>, 나머지 = <b>BE(0)</b>",
        "<b>경로 전체에서 일관되게</b>, 인터넷 구간은 보장 불가",
      ],
      practice: [
        { tag: "사무실", text: "Teams·Zoom 통화가 업무 시간에만 끊긴다면, 사내 회선이 혼잡하고 QoS가 없을 가능성이 높아요. Microsoft·Zoom은 미디어 트래픽용 포트와 DSCP 값을 공식 문서로 안내하고 있어요." },
        { tag: "AWS", text: "AWS VPC 안에서는 사용자가 QoS 큐를 설정할 수 없어요. 대신 인스턴스 크기(네트워크 대역폭)를 키우거나, 트래픽 종류별로 인스턴스·ENI를 나누는 방식으로 대응합니다." },
      ],
      tables: [{
        title: "트래픽 종류별 요구 품질과 DSCP",
        head: ["트래픽", "DSCP", "지연", "손실", "대역폭"],
        rows: [
          ["음성 (VoIP)", "EF (46)", "150ms 이하", "1% 이하", "적음 (통화당 ~100kbps)"],
          ["화상회의", "AF41 (34)", "낮게", "적게", "중간~큼"],
          ["업무 시스템", "AF31 (26)", "보통", "적게", "중간"],
          ["일반 웹·메일", "BE (0)", "관대", "재전송으로 복구", "가변"],
          ["백업·대용량 전송", "CS1 (8, 낮은 우선)", "무관", "재전송으로 복구", "큼"],
        ],
      }],
      terms: [
        ["QoS", "Quality of Service. 서비스 품질 보장 기술"],
        ["DSCP", "IP 헤더의 QoS 표시 필드 (6비트, 0~63)"],
        ["EF / AF / BE", "최우선 / 보장 / 최선 노력(기본) 등급"],
        ["CoS (802.1p)", "이더넷(VLAN 태그)의 3비트 우선순위"],
        ["신뢰 경계", "그 안쪽의 마킹을 믿기 시작하는 지점"],
      ],
    },

    /* ---------- 8-11 Traffic Shaping ---------- */
    {
      id: "shaping", file: "ch8/11-shaping.html",
      title: "트래픽 셰이핑과 폴리싱",
      summary: "정해진 속도를 넘는 트래픽을, 잠시 담아 두었다 천천히 내보내거나(셰이핑) 그냥 버리는(폴리싱) 두 가지 속도 제어",
      analogy: {
        icon: "🚰", title: "물탱크 vs 넘치면 버리는 배수구",
        text: [
          "수돗물이 한꺼번에 쏟아질 때, <b>물탱크</b>에 받아 두었다가 정해진 속도로 흘려보낼 수 있어요(셰이핑). 늦어지지만 버리진 않죠.",
          "반대로 <b>정해진 양을 넘는 물은 그냥 배수구로 버리는</b> 방법도 있어요(폴리싱). 빠르지만 버려진 만큼은 다시 보내야 해요.",
        ],
      },
      scene: {
        nodes: [
          { id: "src", icon: "💻", label: "지점 네트워크", sub: "순간 100Mbps 버스트", x: 90, y: 180 },
          { id: "sh", kind: "box", label: "🧺 셰이핑: 담았다 천천히", x: 300, y: 55, w: 220, h: 50, color: "blue" },
          { id: "po", kind: "box", label: "✂️ 폴리싱: 넘치면 버림", x: 300, y: 260, w: 220, h: 50, color: "red" },
          { id: "drop", icon: "", label: "", x: 560, y: 330, hidden: true },
          { id: "dst", icon: "🌐", label: "통신사 회선", sub: "계약 50Mbps", x: 710, y: 180 },
        ],
        links: [{ from: "src", to: "sh" }, { from: "sh", to: "dst" }, { from: "src", to: "po" }, { from: "po", to: "dst" }],
      },
      steps: [
        { title: "계약 속도를 넘는 버스트", text: "통신사와 <b>50Mbps</b>로 계약했는데, 지점에서 순간적으로 100Mbps가 몰려 나가요. 넘는 부분은 어떻게 할까요?",
          do: [{ hl: "src dst" }] },
        { title: "폴리싱: 초과분은 버린다", text: "<b>폴리싱</b>은 속도를 넘는 패킷을 즉시 <b>버리거나</b>(또는 등급을 낮춰 표시해요). 지연은 없지만, 버려진 TCP 패킷은 재전송되어 오히려 속도가 출렁여요. 통신사가 들어오는 쪽에서 주로 해요.",
          do: [{ move: [0, 200, 400, 600].map((d, i) => ({ path: i % 2 ? "src po drop" : "src po dst", label: i % 2 ? "✖ 버림" : "📦", color: i % 2 ? "red" : "orange", delay: d, dur: 1500, stay: i % 2 ? false : undefined })) }, { hl: "po" }] },
        { title: "셰이핑: 담았다가 천천히", text: "<b>셰이핑</b>은 넘치는 패킷을 <b>버퍼에 담아 두었다가</b> 계약 속도에 맞춰 고르게 내보내요. 약간 늦어지지만 버리는 패킷이 줄어 전체적으로 매끄러워요. 보내는 쪽(우리 라우터)에서 해요.",
          do: [{ move: [0, 200, 400, 600].map((d) => ({ path: "src sh", label: "📦", delay: d, dur: 900 })) },
            { move: [0, 700, 1400, 2100].map((d) => ({ path: "sh dst", label: "📦", color: "blue", delay: 900 + d, dur: 900 })) }, { hl: "sh" }] },
        { title: "토큰 버킷", text: "둘 다 보통 <b>토큰 버킷</b>으로 구현해요. 일정 속도로 토큰이 쌓이고, 패킷은 토큰이 있어야 나가요. 토큰이 없을 때 <b>기다리면 셰이핑, 버리면 폴리싱</b>이에요.",
          do: [{ note: { id: "n", x: 400, y: 175, text: "🪙 토큰 없음 → 기다림(셰이핑) / 버림(폴리싱)", color: "purple" } }] },
        { title: "짝을 맞추는 게 핵심", text: "통신사가 50Mbps로 <b>폴리싱</b>한다면, 우리 쪽에서 <b>미리 50Mbps로 셰이핑</b>해 보내야 패킷을 덜 잃어요. 그리고 셰이핑 안에서 QoS로 음성을 먼저 보내요.",
          do: [{ clearNotes: true }, { move: { path: "src sh dst", label: "50M로 맞춰 송신", color: "green" } }] },
      ],
      explain: [
        "<b>트래픽 셰이핑(Shaping)</b>은 정해진 속도(CIR)를 넘는 트래픽을 <b>버퍼에 저장해 지연시킨 뒤</b> 고르게 내보내는 방식이에요. 손실은 줄지만 지연과 지터가 생기고, 주로 <b>나가는 방향</b>에 적용해요.",
        "<b>트래픽 폴리싱(Policing)</b>은 초과 트래픽을 <b>즉시 버리거나 마킹을 낮추는</b> 방식이에요. 지연은 없지만 TCP 재전송이 늘어나요. 주로 통신사가 고객 트래픽을 <b>받는 쪽</b>에서 계약 속도를 지키게 할 때 써요.",
        "둘 다 <b>토큰 버킷</b> 알고리즘을 쓰고, 순간적으로 허용하는 양(버스트 크기)을 함께 정해요. 실무에서는 '통신사 폴리싱 속도 = 우리 셰이핑 속도'로 맞추고, 셰이핑 큐 안에서 QoS 우선순위를 적용하는 계층형 구성(HQoS)을 많이 써요.",
      ],
      points: [
        "<b>셰이핑</b> = 초과분을 <b>버퍼에 담아 지연</b> 후 송신 (보내는 쪽)",
        "<b>폴리싱</b> = 초과분을 <b>버림/강등</b> (받는 쪽)",
        "둘 다 <b>토큰 버킷</b>, 토큰 없을 때 기다리면 셰이핑",
        "통신사 폴리싱 속도에 맞춰 <b>우리가 셰이핑</b>",
      ],
      practice: [
        { tag: "AWS", text: "EC2·EBS의 'burst' 성능(크레딧)이나 API Gateway 스로틀링(초과 시 429)은 토큰 버킷 개념이에요. 429가 돌아오는 건 폴리싱처럼 '초과분을 거절'한 것이고, 클라이언트는 재시도 간격을 두는 백오프로 대응해요." },
        { tag: "Linux", text: "리눅스의 <code>tc</code> 명령(tbf, htb)으로 서버에서 직접 셰이핑을 걸 수 있어요. 테스트 환경에서 '느린 회선'을 흉내 낼 때도 씁니다(<code>tc qdisc add dev eth0 root netem delay 100ms</code>)." },
      ],
      tables: [{
        title: "셰이핑 vs 폴리싱",
        head: ["비교", "셰이핑", "폴리싱"],
        rows: [
          ["초과 트래픽", "버퍼에 담아 나중에 송신", "버림 또는 마킹 강등"],
          ["지연", "늘어남", "없음"],
          ["손실", "적음 (버퍼가 차면 발생)", "많음"],
          ["적용 방향", "주로 나가는 쪽", "주로 들어오는 쪽"],
          ["주로 하는 곳", "고객 라우터", "통신사 장비, API 게이트웨이"],
        ],
      }],
      terms: [
        ["셰이핑", "초과 트래픽을 지연시켜 속도에 맞추는 것"],
        ["폴리싱", "초과 트래픽을 버리거나 강등하는 것"],
        ["CIR", "Committed Information Rate. 계약 속도"],
        ["토큰 버킷", "토큰이 쌓이는 속도로 전송량을 제한하는 알고리즘"],
        ["버스트", "짧은 순간 몰리는 트래픽"],
      ],
    },

    /* ---------- 8-12 Packet Prioritization ---------- */
    {
      id: "prioritization", file: "ch8/12-prioritization.html",
      title: "패킷 우선순위 (큐잉 방식)",
      summary: "라우터 출구에서 어떤 패킷을 먼저 내보낼지 정하는 방법들. FIFO, 우선순위 큐, 가중 공정 큐, LLQ",
      analogy: {
        icon: "🏥", title: "응급실 분류",
        text: [
          "응급실은 먼저 온 순서(FIFO)가 아니라 <b>위급한 환자부터</b> 진료해요(우선순위). 그런데 위급 환자만 계속 보면 가벼운 환자는 하루 종일 기다리겠죠(<b>기아 상태</b>).",
          "그래서 '위급 환자 우선, 단 전체 의사의 30%까지만', '나머지는 공평하게 나눠서'처럼 규칙을 섞어요. 이게 <b>LLQ</b>예요.",
        ],
      },
      scene: trafficScene([
        { id: "q", kind: "box", label: "출구 대기열", x: 410, y: 285, w: 320, h: 44, color: "orange" },
      ]),
      steps: [
        { title: "FIFO: 먼저 온 순서", text: "기본 대기열은 <b>먼저 들어온 순서</b>대로 내보내요. 큰 백업 패킷들이 먼저 와 있으면, 뒤에 온 음성 패킷은 그 뒤에서 <b>기다려야</b> 해요.",
          do: [{ text: { q: "📦💾💾💾💾 → 📞" } }, { move: [{ path: "bak rt wan", label: "💾" }, { path: "bak rt wan", label: "💾", delay: 400 }, { path: "voice rt wan", label: "📞 늦음", color: "red", delay: 1200 }] }] },
        { title: "우선순위 큐 (PQ)", text: "큐를 여러 개 두고 <b>높은 큐가 비어 있을 때만</b> 낮은 큐를 내보내요. 음성은 지연이 거의 없어져요.",
          do: [{ text: { q: "높음: 📞  /  낮음: 💾💾💾" } }, { move: [{ path: "voice rt wan", label: "📞 먼저", color: "green" }, { path: "bak rt wan", label: "💾", delay: 900 }] }] },
        { title: "문제: 기아 상태", text: "높은 우선순위 트래픽이 많으면 낮은 큐는 <b>영원히 못 나가요</b>(Starvation). 우선순위를 무작정 주면 다른 서비스가 멈출 수 있어요.",
          do: [{ move: [0, 300, 600, 900].map((d) => ({ path: "voice rt wan", label: "📞", color: "green", delay: d, dur: 1300 })) }, { move: { path: "bak rt", label: "💾 ⏳", color: "red", stay: false } },
            { note: { id: "n", x: 560, y: 70, text: "낮은 큐 굶주림 😵", color: "red" } }] },
        { title: "가중 공정 큐 (WFQ / CBWFQ)", text: "클래스마다 <b>대역폭 비율</b>을 정해 돌아가며 내보내요. 업무 40%, 일반 30%, 백업 30%처럼. 모두가 최소한은 보장받아요.",
          do: [{ clearNotes: true }, { text: { q: "업무 40% / 일반 30% / 백업 30%" } }, { move: [{ path: "biz rt wan", label: "💼", color: "blue" }, { path: "bak rt wan", label: "💾", delay: 350 }, { path: "biz rt wan", label: "💼", color: "blue", delay: 700 }] }] },
        { title: "LLQ: 둘의 장점을 합친 표준", text: "<b>LLQ</b> = 우선 큐 하나(음성, 단 상한선 예: 20%) + 나머지는 CBWFQ. 음성은 항상 먼저, 그러면서도 다른 트래픽이 굶지 않아요. 기업망 QoS의 사실상 표준이에요.",
          do: [{ text: { q: "📞 우선(≤20%) + 나머지 비율 배분" } }, { move: [{ path: "voice rt wan", label: "📞", color: "green" }, { path: "biz rt wan", label: "💼", color: "blue", delay: 300 }, { path: "bak rt wan", label: "💾", delay: 600 }] }] },
      ],
      explain: [
        "<b>패킷 우선순위(Packet Prioritization)</b>는 출구 인터페이스가 혼잡할 때 <b>어떤 순서로 패킷을 내보낼지</b> 정하는 스케줄링이에요. QoS에서 '큐잉' 단계에 해당합니다.",
        "대표 방식: ① <b>FIFO</b>(먼저 온 순서, 기본) ② <b>PQ</b>(엄격한 우선순위, 기아 위험) ③ <b>WFQ/CBWFQ</b>(클래스별 대역폭 비율 보장) ④ <b>LLQ</b>(우선 큐 + CBWFQ, 우선 큐에 상한선). 실시간 트래픽이 있는 망에서는 LLQ가 기본이에요.",
        "우선순위 표시는 3층 <b>DSCP</b>, 2층 <b>CoS(802.1p)</b>, 무선 <b>WMM</b>에서 각각 쓰이고, 장비들이 서로 매핑해 줘요. 원칙은 '우선순위는 꼭 필요한 소수에게만'이에요. 모두가 우선이면 아무도 우선이 아니니까요.",
      ],
      points: [
        "<b>FIFO</b> = 순서대로 (기본)",
        "<b>PQ</b> = 엄격한 우선, <b>기아 상태</b> 위험",
        "<b>CBWFQ</b> = 클래스별 대역폭 비율 보장",
        "<b>LLQ</b> = 우선 큐(상한선) + CBWFQ, 실무 표준",
      ],
      practice: [
        { tag: "Wi-Fi", text: "공유기의 'WMM(Wi-Fi Multimedia)' 설정이 무선 구간의 우선순위 큐예요. 음성·영상·일반·백그라운드 4개 큐로 나뉘어서, 화상회의 품질에 영향을 줍니다." },
        { tag: "개발", text: "Celery·RQ 같은 작업 큐에서 '긴급 큐 / 일반 큐 / 대량 큐'를 나누고 워커 수를 비율로 배정하는 것도 같은 사고방식이에요. 긴급 큐에만 워커를 다 주면 대량 작업이 굶어요." },
      ],
      tables: [{
        title: "큐잉 방식 비교",
        head: ["방식", "동작", "장점", "단점"],
        rows: [
          ["FIFO", "도착 순서대로", "단순", "중요 트래픽이 밀림"],
          ["PQ", "높은 큐가 빌 때만 낮은 큐", "최소 지연", "낮은 큐 기아"],
          ["WFQ / CBWFQ", "클래스별 비율로 순환", "공정성, 최소 보장", "실시간 지연 보장은 약함"],
          ["LLQ", "우선 큐(상한) + CBWFQ", "지연 보장 + 공정성", "설계·설정 필요"],
        ],
      }],
      terms: [
        ["FIFO", "First In First Out. 먼저 온 순서대로"],
        ["PQ", "Priority Queuing. 엄격한 우선순위 큐"],
        ["CBWFQ", "Class-Based Weighted Fair Queuing. 클래스별 가중 공정 큐"],
        ["LLQ", "Low Latency Queuing. 우선 큐 + CBWFQ"],
        ["기아 상태 (Starvation)", "낮은 우선순위가 계속 처리되지 못하는 상태"],
      ],
    },
  ];
})();
