/* 챕터 6. 스위칭 */
window.BOOK.chapters.find((c) => c.id === "ch6").concepts = [
  /* ---------- 6-1 ---------- */
  {
    id: "switching", file: "ch6/01-switching.html",
    title: "스위칭의 동작 원리",
    summary: "스위치가 프레임을 받아 배우고(학습), 모르면 뿌리고(플러딩), 알면 보내고(포워딩), 필요 없으면 버리는(필터링) 과정",
    analogy: {
      icon: "🏢", title: "새로 온 아파트 경비원",
      text: [
        "새 경비원은 처음엔 누가 몇 호에 사는지 몰라요. 택배가 오면 일단 <b>전체 방송</b>을 하고, 누가 받으러 오는지 보고 <b>\"민수 = 305호\"</b>라고 수첩에 적어요.",
        "며칠 지나면 수첩만 보고 정확한 집으로 바로 갖다주죠. 스위치의 <b>학습 → 플러딩 → 포워딩</b>이 정확히 이 과정이에요.",
      ],
    },
    scene: {
      nodes: [
        { id: "sw", icon: "🔌", label: "스위치", x: 400, y: 170, size: 68 },
        { id: "A", icon: "💻", label: "PC A (1번 포트)", sub: "AA:AA", x: 130, y: 70 },
        { id: "B", icon: "💻", label: "PC B (2번 포트)", sub: "BB:BB", x: 670, y: 70 },
        { id: "C", icon: "💻", label: "PC C (3번 포트)", sub: "CC:CC", x: 130, y: 260 },
        { id: "D", icon: "💻", label: "PC D (4번 포트)", sub: "DD:DD", x: 670, y: 260 },
        { id: "tbl", kind: "box", label: "📋 MAC표: (비어 있음)", x: 270, y: 300, w: 260, h: 44, color: "orange" },
      ],
      links: [{ from: "A", to: "sw" }, { from: "B", to: "sw" }, { from: "C", to: "sw" }, { from: "D", to: "sw" }],
    },
    steps: [
      { title: "① 학습 (Learning)", text: "A가 D에게 프레임을 보내요. 스위치는 먼저 <b>출발지 MAC</b>을 보고 \"AA:AA는 1번 포트에 있구나\"라고 <b>MAC 표에 기록</b>합니다.",
        do: [{ move: { path: "A sw", label: "AA → DD" } }, { text: { tbl: "📋 AA:AA → 1번" } }, { hl: "tbl" }] },
      { title: "② 플러딩 (Flooding)", text: "목적지 DD:DD는 아직 표에 없어요. 스위치는 들어온 포트를 <b>뺀 나머지 모든 포트</b>로 프레임을 복사해 보냅니다.",
        do: [{ move: [{ path: "sw B", label: "→DD?" }, { path: "sw C", label: "→DD?" }, { path: "sw D", label: "→DD?" }] }] },
      { title: "③ 응답으로 또 학습", text: "D가 답장을 보내면, 스위치는 이번엔 <b>DD:DD = 4번 포트</b>를 배워요. B와 C는 자기 것이 아니라서 아까 받은 프레임을 버렸어요.",
        do: [{ move: { path: "D sw A", label: "DD → AA", color: "green" } }, { text: { tbl: "📋 AA:AA → 1번 · DD:DD → 4번" } }, { hl: "tbl" }] },
      { title: "④ 포워딩 (Forwarding)", text: "이제 A → D 프레임은 표를 보고 <b>4번 포트로만</b> 정확히 보내요. 나머지 PC는 아무것도 받지 않습니다.",
        do: [{ move: { path: "A sw D", label: "AA → DD" } }, { hl: "D" }] },
      { title: "⑤ 필터링과 전달 방식", text: "목적지가 들어온 포트와 같으면 <b>버려요(필터링)</b>. 그리고 스위치는 프레임을 <b>전부 받아 오류(FCS)를 검사한 뒤 보내거나</b>(Store-and-Forward, 일반적), <b>목적지 주소만 읽고 바로 보내요</b>(Cut-Through, 초저지연).",
        do: [{ note: { id: "n", x: 400, y: 30, text: "Store-and-Forward: 안전 / Cut-Through: 빠름", color: "purple" } }] },
    ],
    explain: [
      "<b>스위칭(Switching)</b>은 같은 네트워크(LAN) 안에서 프레임을 <b>목적지 MAC 주소</b>를 보고 알맞은 포트로 전달하는 2층의 동작이에요. 스위치는 프레임마다 학습·플러딩·포워딩·필터링 중 하나를 합니다.",
      "스위치는 포트마다 <b>충돌 도메인을 분리</b>하고 <b>전이중</b>으로 동작해서, 여러 쌍이 동시에 통신해도 서로 방해하지 않아요. 다만 브로드캐스트(FF:FF:FF:FF:FF:FF)는 모든 포트로 보내기 때문에, 스위치로 연결된 전체가 하나의 <b>브로드캐스트 도메인</b>이에요(→ VLAN으로 나눔).",
      "<b>L2 스위치</b>는 MAC만 보고, <b>L3 스위치</b>는 라우팅 기능까지 있어서 VLAN 사이를 빠르게 연결해요. 사내망의 중심(코어·분배 계층)에는 보통 L3 스위치를 둡니다(챕터 9).",
    ],
    points: [
      "<b>학습</b>: 출발지 MAC → 포트 기록",
      "<b>플러딩</b>: 모르는 목적지·브로드캐스트는 전체로",
      "<b>포워딩</b>: 아는 목적지는 그 포트로만",
      "<b>필터링</b>: 같은 포트로 돌아갈 프레임은 버림",
    ],
    practice: [
      { tag: "Docker", text: "Docker 브리지와 리눅스 브리지(<code>bridge fdb show</code>)도 이 방식으로 MAC을 학습하는 소프트웨어 스위치예요. AWS VPC 안에서는 이 과정이 AWS의 가상 네트워크에 숨겨져 있어서, 사용자는 브로드캐스트나 ARP 플러딩을 거의 신경 쓰지 않아도 됩니다." },
      { tag: "사무실", text: "사무실 스위치를 고를 때 '관리형(Managed)'이면 VLAN·포트 상태·MAC 표를 볼 수 있고, '비관리형'이면 꽂기만 하는 단순 스위치예요." },
    ],
    tables: [{
      title: "스위치의 네 가지 동작",
      head: ["동작", "언제", "결과"],
      rows: [
        ["학습", "프레임이 들어올 때마다", "출발지 MAC ↔ 포트를 표에 기록"],
        ["플러딩", "목적지를 모르거나 브로드캐스트", "들어온 포트 외 전체로 복사"],
        ["포워딩", "목적지가 표에 있음", "해당 포트로만 전송"],
        ["필터링", "목적지가 같은 포트 쪽", "버림"],
      ],
    }],
    terms: [
      ["프레임 스위칭", "MAC 주소를 보고 프레임을 전달하는 것"],
      ["Store-and-Forward", "프레임 전체를 받아 검사 후 전달"],
      ["Cut-Through", "목적지 주소만 읽고 바로 전달 (저지연)"],
      ["L3 스위치", "라우팅 기능을 가진 스위치"],
    ],
  },

  /* ---------- 6-2 ---------- */
  {
    id: "mac-table", file: "ch6/02-mac-table.html",
    title: "MAC 주소 테이블",
    summary: "스위치가 'MAC 주소 → 포트 번호'를 기억하는 표. 시간이 지나면 지우고, 가득 차면 위험해진다",
    analogy: {
      icon: "📒", title: "경비원의 입주자 수첩",
      text: [
        "경비원의 수첩에는 \"민수 = 305호\"처럼 적혀 있어요. 이사 간 사람을 계속 적어 두면 틀린 정보가 되니까, <b>한동안 안 보이면 지워요</b>.",
        "그런데 누가 가짜 이름을 수천 개 불러서 수첩을 꽉 채우면? 경비원은 더 적을 곳이 없어서 <b>모든 택배를 전체 방송</b>하게 되고, 엿듣는 사람이 생겨요. 이게 MAC 플러딩 공격이에요.",
      ],
    },
    scene: {
      nodes: [
        { id: "sw", icon: "🔌", label: "스위치", x: 400, y: 140, size: 66 },
        { id: "A", icon: "💻", label: "PC A", sub: "1번 포트", x: 130, y: 70 },
        { id: "B", icon: "💻", label: "PC B", sub: "2번 포트", x: 670, y: 70 },
        { id: "H", icon: "😈", label: "공격자", sub: "3번 포트", x: 130, y: 265 },
        { id: "tbl", kind: "box", label: "📋 MAC 표 (0 / 8,192)", x: 420, y: 255, w: 360, h: 50, color: "orange" },
      ],
      links: [{ from: "A", to: "sw" }, { from: "B", to: "sw" }, { from: "H", to: "sw" }],
    },
    steps: [
      { title: "표의 모양", text: "MAC 주소 테이블은 <b>MAC 주소 · 포트 · VLAN · 남은 시간</b>으로 이루어져요. 스위치 안의 고속 메모리(CAM)에 저장되어 아주 빠르게 찾아요.",
        do: [{ hl: "tbl" }] },
      { title: "프레임이 오면 기록", text: "A와 B가 통신하면 두 MAC이 자동으로 기록돼요. 관리자가 직접 적을 필요가 없어요(동적 학습).",
        do: [{ move: [{ path: "A sw B", label: "AA→BB" }, { path: "B sw A", label: "BB→AA", color: "green", delay: 1200 }] },
          { text: { tbl: "📋 AA:AA→1 (300초) · BB:BB→2 (300초)" } }] },
      { title: "에이징: 안 쓰면 지운다", text: "일정 시간(보통 <b>300초</b>) 동안 그 MAC에서 프레임이 안 오면 항목을 <b>지워요</b>. PC를 다른 포트로 옮겨도 표가 자연스럽게 갱신됩니다.",
        do: [{ text: { tbl: "📋 AA:AA→1 (12초) · BB:BB→2 (300초)" } }, { note: { id: "n1", x: 600, y: 320, text: "⏳ 0초가 되면 삭제", color: "orange" } }] },
      { title: "공격: 가짜 MAC으로 표 채우기", text: "공격자가 <b>가짜 출발지 MAC</b>을 붙인 프레임을 초당 수만 개 보내요. 스위치는 전부 학습해서 표가 <b>가득 차요</b>.",
        do: [{ clearNotes: true }, { move: [0, 200, 400, 600].map((d) => ({ path: "H sw", label: "가짜 MAC", color: "red", delay: d, dur: 900 })) },
          { text: { tbl: "📋 8,192 / 8,192 가득 참 ⚠️" } }, { color: { tbl: "red" } }] },
      { title: "스위치가 허브처럼 된다", text: "표에 자리가 없으니 A → B 프레임도 목적지를 몰라 <b>플러딩</b>돼요. 공격자 포트에도 복사되어 <b>도청</b>이 가능해집니다.",
        do: [{ move: [{ path: "A sw B", label: "AA→BB" }, { path: "A sw H", label: "AA→BB 👀", color: "red" }] }, { hl: "H" }] },
      { title: "방어: 포트 보안", text: "<b>포트 보안(Port Security)</b>으로 포트마다 학습할 수 있는 MAC 수를 제한(예: 2개)하고, 넘으면 포트를 차단해요.",
        do: [{ color: { tbl: "green" } }, { text: { tbl: "📋 포트당 MAC 최대 2개 → 3번 포트 차단 🔒" } }, { note: { id: "n2", x: 250, y: 220, text: "3번 포트 차단!", color: "green" } }] },
    ],
    explain: [
      "<b>MAC 주소 테이블</b>(CAM 테이블)은 스위치가 프레임을 어디로 보낼지 결정하는 표예요. 항목은 <b>MAC 주소, 포트, VLAN, 에이징 타이머</b>로 구성되고, 프레임이 들어올 때마다 자동으로 학습·갱신됩니다.",
      "<b>에이징 타임</b>(기본 300초) 동안 소식이 없는 항목은 지워져요. 관리자가 직접 넣는 <b>정적 항목</b>은 지워지지 않습니다. 표 크기는 장비마다 정해져 있어요(수천~수십만 개).",
      "표를 가득 채워 스위치를 허브처럼 만드는 <b>MAC 플러딩 공격</b>은 <b>포트 보안</b>으로 막아요. 또 같은 MAC이 여러 포트를 오가면(MAC flapping) 루프나 설정 오류의 신호이므로 로그를 확인합니다.",
    ],
    points: [
      "MAC 테이블 = <b>MAC · 포트 · VLAN · 타이머</b>",
      "프레임이 오면 <b>자동 학습</b>, 안 쓰면 <b>에이징으로 삭제</b> (기본 300초)",
      "표가 가득 차면 <b>플러딩</b> → 도청 위험",
      "방어: <b>포트 보안</b>(포트당 MAC 수 제한)",
    ],
    practice: [
      { tag: "장비", text: "Cisco 스위치에서 <code>show mac address-table</code>로 표를 보고, 'PC가 어느 포트에 꽂혀 있나?'를 찾을 때 써요. 사무실 랜선 추적의 단골 명령입니다." },
      { tag: "Linux", text: "리눅스 브리지는 <code>bridge fdb show</code>, ARP 표(IP↔MAC)는 <code>ip neigh</code>로 확인해요. MAC 테이블(MAC↔포트)과 ARP 표(IP↔MAC)는 다른 표라는 점을 기억하세요." },
    ],
    tables: [{
      title: "MAC 테이블 vs ARP 테이블",
      head: ["비교", "MAC 주소 테이블", "ARP 테이블"],
      rows: [
        ["가진 장비", "스위치", "PC·서버·라우터"],
        ["내용", "MAC → 포트", "IP → MAC"],
        ["층", "2층", "2·3층 사이"],
        ["채우는 방법", "들어오는 프레임에서 학습", "ARP 요청·응답"],
        ["보는 명령", "show mac address-table", "arp -a / ip neigh"],
      ],
    }],
    terms: [
      ["CAM 테이블", "MAC 주소 테이블의 다른 이름 (저장 메모리 이름에서 유래)"],
      ["에이징 타임", "항목이 지워지기까지의 유휴 시간"],
      ["MAC 플러딩", "가짜 MAC으로 표를 채워 스위치를 허브처럼 만드는 공격"],
      ["포트 보안", "포트당 허용 MAC 수·종류를 제한하는 기능"],
    ],
  },

  /* ---------- 6-3 ---------- */
  {
    id: "vlan", file: "ch6/03-vlan.html",
    title: "VLAN",
    summary: "스위치 한 대를 소프트웨어로 여러 개의 독립된 네트워크처럼 나눠 쓰는 기술",
    analogy: {
      icon: "🏫", title: "한 교실을 반별로 칸막이",
      text: [
        "큰 교실 하나에 1반과 2반이 같이 있으면, 1반 선생님의 공지가 2반에게도 다 들려요. 그래서 <b>투명 칸막이</b>를 세워 같은 교실이지만 소리가 반끼리만 들리게 해요.",
        "VLAN은 <b>스위치를 새로 사지 않고</b> 설정만으로 이 칸막이를 세우는 거예요. 같은 스위치에 꽂혀 있어도 다른 VLAN이면 <b>다른 네트워크</b>입니다.",
      ],
    },
    scene: {
      nodes: [
        { id: "z10", kind: "zone", label: "VLAN 10 · 영업", x: 15, y: 15, w: 230, h: 330, color: "blue", hidden: true },
        { id: "z20", kind: "zone", label: "VLAN 20 · 개발", x: 555, y: 15, w: 230, h: 330, color: "green", hidden: true },
        { id: "sw", icon: "🔌", label: "스위치 1대", x: 400, y: 180, size: 70 },
        { id: "s1", icon: "💻", label: "영업 1", x: 130, y: 90 },
        { id: "s2", icon: "💻", label: "영업 2", x: 130, y: 260 },
        { id: "d1", icon: "💻", label: "개발 1", x: 670, y: 90 },
        { id: "d2", icon: "💻", label: "개발 2", x: 670, y: 260 },
      ],
      links: [{ from: "s1", to: "sw" }, { from: "s2", to: "sw" }, { from: "d1", to: "sw" }, { from: "d2", to: "sw" }],
    },
    steps: [
      { title: "VLAN이 없으면", text: "스위치 하나에 모두 연결되어 <b>하나의 브로드캐스트 도메인</b>이에요. 영업 1이 브로드캐스트를 하면 개발팀 PC까지 <b>전부</b> 받아요.",
        do: [{ move: [{ path: "s1 sw s2", label: "📢" }, { path: "s1 sw d1", label: "📢" }, { path: "s1 sw d2", label: "📢" }] }] },
      { title: "포트에 VLAN 번호 붙이기", text: "관리자가 스위치 포트마다 VLAN을 지정해요. 영업 포트는 <b>VLAN 10</b>, 개발 포트는 <b>VLAN 20</b>. 이런 포트를 <b>액세스 포트</b>라고 해요.",
        do: [{ show: "z10 z20" }, { sub: { s1: "VLAN 10", s2: "VLAN 10", d1: "VLAN 20", d2: "VLAN 20" } }] },
      { title: "브로드캐스트가 VLAN 안에서만", text: "이제 영업 1의 브로드캐스트는 <b>VLAN 10 안에서만</b> 퍼져요. 개발팀은 조용합니다.",
        do: [{ move: { path: "s1 sw s2", label: "📢" } }, { hl: "z10" }] },
      { title: "VLAN끼리는 직접 못 간다", text: "영업 1 → 개발 1은 같은 스위치에 꽂혀 있어도 <b>다른 네트워크</b>라서 직접 통신할 수 없어요. 통신하려면 <b>라우터(또는 L3 스위치)</b>를 거쳐야 하고, 거기서 방화벽 규칙도 걸 수 있어요(다음 페이지).",
        do: [{ move: { path: "s1 sw", label: "→ 개발 1 ✖", color: "red", stay: false } }, { note: { id: "n", x: 400, y: 50, text: "VLAN 10 ↔ 20: 라우터 필요", color: "red" } }] },
      { title: "VLAN의 장점", text: "① 브로드캐스트 감소(성능) ② 부서별 격리(보안) ③ 자리 이동 시 <b>설정만 바꾸면</b> 소속 변경(유연성). 보통 <b>VLAN 하나 = 서브넷 하나</b>로 맞춰요(VLAN 10 = 192.168.10.0/24).",
        do: [{ clearNotes: true }, { hl: "z10 z20" }] },
    ],
    explain: [
      "<b>VLAN(Virtual LAN)</b>은 물리적으로 같은 스위치에 연결돼 있어도 <b>논리적으로 서로 다른 LAN</b>으로 나누는 기술이에요. 각 VLAN은 1~4094 사이의 번호(VLAN ID)로 구분하고, VLAN 하나가 <b>브로드캐스트 도메인 하나</b>입니다.",
      "포트를 VLAN에 넣는 방식은 보통 포트마다 고정하는 <b>정적 VLAN(액세스 포트)</b>을 써요. 한 포트로 여러 VLAN을 실어 나르는 <b>트렁크 포트</b>는 다음 페이지에서 봐요.",
      "VLAN을 나누면 같은 층에 있어도 영업·개발·게스트 와이파이·IP 전화·서버를 분리할 수 있어요. 실무에서는 <b>VLAN ID와 서브넷을 1:1로 맞추는</b> 것이 관리하기 가장 쉬워요(VLAN 10 ↔ 10.0.10.0/24).",
    ],
    points: [
      "VLAN = 스위치를 <b>논리적으로 나누기</b>",
      "VLAN 하나 = <b>브로드캐스트 도메인 하나</b> = 보통 서브넷 하나",
      "VLAN끼리는 <b>라우터/L3 스위치</b>를 거쳐야 통신",
      "<b>액세스 포트</b> = VLAN 하나에 속한 포트",
    ],
    practice: [
      { tag: "사무실", text: "회사 '게스트 와이파이'는 보통 별도 VLAN이에요. 손님 노트북이 사내 서버와 같은 네트워크에 들어오지 않게 막는 가장 기본적인 방법입니다." },
      { tag: "AWS", text: "AWS VPC의 <b>서브넷</b>이 개념적으로 VLAN과 비슷한 역할을 해요. 물리 장비 없이 퍼블릭·프라이빗·DB 서브넷을 나누고, 그 사이는 라우트 테이블과 보안 그룹으로 통제합니다." },
    ],
    tables: [{
      title: "VLAN 설계 예",
      head: ["VLAN", "용도", "서브넷", "비고"],
      rows: [
        ["10", "영업", "10.0.10.0/24", "일반 PC"],
        ["20", "개발", "10.0.20.0/24", "개발 서버 접근 허용"],
        ["30", "IP 전화", "10.0.30.0/24", "QoS 우선 처리"],
        ["99", "게스트 Wi-Fi", "10.0.99.0/24", "인터넷만 허용"],
        ["100", "관리", "10.0.100.0/24", "스위치·AP 관리 접속 전용"],
      ],
    }],
    terms: [
      ["VLAN", "Virtual LAN. 논리적으로 나눈 LAN"],
      ["VLAN ID", "VLAN 번호 (1~4094)"],
      ["액세스 포트", "하나의 VLAN에만 속한 스위치 포트"],
      ["브로드캐스트 도메인", "브로드캐스트가 전달되는 범위"],
    ],
  },

  /* ---------- 6-4 ---------- */
  {
    id: "trunk", file: "ch6/04-trunk.html",
    title: "트렁크(802.1Q)와 VLAN 간 라우팅",
    summary: "여러 VLAN을 선 하나로 실어 나르는 트렁크, 그리고 VLAN끼리 통신하게 해 주는 라우팅",
    analogy: {
      icon: "🚌", title: "노선 번호표를 붙인 셔틀버스",
      text: [
        "1층과 2층 사이를 오가는 셔틀이 반마다 따로 있으면 버스가 너무 많아요. 그래서 버스 <b>한 대</b>에 태우되, 학생마다 <b>\"1반\", \"2반\" 번호표</b>를 붙여요. 내릴 때는 번호표를 보고 각 반으로 보내고, 번호표는 떼요.",
        "<b>트렁크</b>가 이 셔틀이고, 번호표가 <b>802.1Q 태그</b>예요. 반끼리 오가려면 교무실(라우터)을 거쳐야 하고요.",
      ],
    },
    scene: {
      nodes: [
        { id: "sw1", icon: "🔌", label: "1층 스위치", x: 260, y: 190, size: 62 },
        { id: "sw2", icon: "🔌", label: "2층 스위치", x: 540, y: 190, size: 62 },
        { id: "a10", icon: "💻", label: "영업 (VLAN 10)", x: 90, y: 100, size: 52 },
        { id: "a20", icon: "💻", label: "개발 (VLAN 20)", x: 90, y: 290, size: 52 },
        { id: "b10", icon: "💻", label: "영업 (VLAN 10)", x: 710, y: 100, size: 52 },
        { id: "b20", icon: "💻", label: "개발 (VLAN 20)", x: 710, y: 290, size: 52 },
        { id: "rt", icon: "🔀", label: "L3 스위치 / 라우터", x: 400, y: 50, size: 54, hidden: true },
      ],
      links: [
        { from: "a10", to: "sw1", color: "blue" }, { from: "a20", to: "sw1", color: "green" },
        { from: "b10", to: "sw2", color: "blue" }, { from: "b20", to: "sw2", color: "green" },
        { id: "tr", from: "sw1", to: "sw2", label: "트렁크 (VLAN 10, 20)", color: "purple" },
        { id: "up", from: "sw1", to: "rt", hidden: true, color: "purple" },
      ],
    },
    steps: [
      { title: "스위치가 2대라면?", text: "영업·개발이 1층·2층에 흩어져 있어요. VLAN마다 스위치 사이 선을 따로 깔면 VLAN이 늘 때마다 선도 늘어나죠.",
        do: [{ hl: "sw1 sw2" }] },
      { title: "트렁크: 선 하나에 여러 VLAN", text: "스위치 사이의 포트를 <b>트렁크</b>로 설정하면, 선 하나로 VLAN 10과 20을 함께 실어 날라요. 섞이지 않게 프레임마다 <b>VLAN 번호표(태그)</b>를 붙입니다.",
        do: [{ hl: "tr" }, { move: [{ path: "a10 sw1 sw2 b10", label: "[10] 프레임", color: "blue" }, { path: "a20 sw1 sw2 b20", label: "[20] 프레임", color: "green", delay: 500 }] }] },
      { title: "태그는 트렁크 위에서만", text: "PC는 태그를 몰라요. 스위치가 트렁크로 내보낼 때 <b>4바이트 802.1Q 태그</b>를 끼우고, 반대편 스위치가 해당 VLAN의 액세스 포트로 내보낼 때 <b>떼어 냅니다</b>.",
        do: [{ note: { id: "n", x: 400, y: 260, text: "[이더넷 헤더 | 802.1Q 태그(VLAN ID) | IP …]", color: "purple" } }] },
      { title: "VLAN 간 라우팅", text: "영업(10) → 개발(20)은 다른 네트워크라 <b>라우터를 거쳐야</b> 해요. 스위치가 트렁크로 L3 스위치(또는 라우터)에 올려 보내면, 거기서 VLAN 20으로 바꿔 다시 내려보냅니다.",
        do: [{ clearNotes: true }, { show: "rt up" }, { move: { path: "a10 sw1 rt sw1 a20", label: "10 → 20", color: "orange" } }, { hl: "rt" }] },
      { title: "라우터에서 통제할 수 있다", text: "VLAN 사이 통신이 모두 라우터를 지나니까, 여기에 ACL·방화벽 규칙을 걸어 \"게스트 → 사내 서버 차단\" 같은 정책을 적용할 수 있어요.",
        do: [{ note: { id: "n2", x: 400, y: 300, text: "ACL: VLAN 99 → 10.0.20.0/24 차단", color: "red" } }] },
    ],
    explain: [
      "<b>트렁크 포트(Trunk Port)</b>는 여러 VLAN의 트래픽을 하나의 링크로 전달하는 포트예요. 표준 방식인 <b>IEEE 802.1Q</b>는 이더넷 프레임에 4바이트 태그를 넣어 VLAN ID(12비트, 1~4094)를 표시합니다. 스위치 ↔ 스위치, 스위치 ↔ 라우터, 스위치 ↔ 가상화 서버 사이에 주로 써요.",
      "트렁크에서 태그 없이 보내는 VLAN을 <b>네이티브 VLAN</b>이라고 해요(기본 VLAN 1). 양쪽 설정이 다르면 트래픽이 엉뚱한 VLAN으로 새는 문제가 생기고, 보안상 VLAN 1을 그대로 쓰지 않는 게 권장돼요.",
      "<b>VLAN 간 라우팅</b>은 ① 라우터 하나에 트렁크로 연결해 서브 인터페이스로 처리하는 <b>Router-on-a-Stick</b>, ② <b>L3 스위치</b>의 VLAN 인터페이스(SVI)로 처리하는 방식이 있어요. 성능 때문에 요즘은 대부분 L3 스위치를 씁니다.",
    ],
    points: [
      "<b>트렁크</b> = 선 하나에 여러 VLAN",
      "<b>802.1Q 태그</b>(4바이트)로 VLAN ID 표시, 액세스 포트에서는 떼어 냄",
      "VLAN 간 통신 = <b>라우팅</b> 필요 (L3 스위치·라우터)",
      "라우팅 지점에서 <b>ACL로 VLAN 간 통제</b>",
    ],
    practice: [
      { tag: "가상화", text: "VMware·Proxmox 같은 가상화 서버는 물리 NIC 하나를 트렁크로 받아, VM마다 다른 VLAN을 붙여요. Docker의 <code>macvlan</code> 드라이버도 VLAN 서브 인터페이스(eth0.10)를 쓸 수 있습니다." },
      { tag: "장비", text: "Cisco에서 <code>switchport mode trunk</code>, <code>switchport trunk allowed vlan 10,20</code>처럼 트렁크에 허용할 VLAN을 꼭 지정하는 게 좋아요. 모두 허용하면 불필요한 브로드캐스트까지 실려 다닙니다." },
    ],
    tables: [{
      title: "액세스 포트 vs 트렁크 포트",
      head: ["비교", "액세스 포트", "트렁크 포트"],
      rows: [
        ["VLAN 수", "1개", "여러 개"],
        ["태그", "없음 (PC는 태그 모름)", "802.1Q 태그 사용"],
        ["연결 대상", "PC, 프린터, AP(단일 SSID)", "스위치, 라우터, 가상화 서버, AP(여러 SSID)"],
      ],
    }],
    terms: [
      ["트렁크 포트", "여러 VLAN을 운반하는 포트"],
      ["802.1Q", "VLAN 태그 표준"],
      ["네이티브 VLAN", "트렁크에서 태그 없이 보내는 VLAN"],
      ["Router-on-a-Stick", "라우터 포트 하나에 트렁크로 여러 VLAN을 라우팅하는 방식"],
      ["SVI", "L3 스위치의 VLAN 가상 인터페이스 (VLAN의 게이트웨이)"],
    ],
  },

  /* ---------- 6-5 ---------- */
  {
    id: "stp", file: "ch6/05-stp.html",
    title: "STP (스패닝 트리 프로토콜)",
    summary: "스위치를 이중으로 연결했을 때 생기는 '무한 루프'를 막기 위해 일부 포트를 자동으로 막아 두는 프로토콜",
    analogy: {
      icon: "🔄", title: "회전교차로의 무한 순환",
      text: [
        "길이 고리 모양으로 연결돼 있으면, 목적지를 모르는 차는 <b>영원히 빙빙</b> 돌 수 있어요. 차가 계속 늘면 결국 도로가 꽉 막히죠.",
        "STP는 고리 중 <b>한 구간에 '통행 금지' 표지판</b>을 세워 길을 나무(트리) 모양으로 만들어요. 다른 구간이 공사로 막히면 그때 표지판을 치워 우회로로 씁니다.",
      ],
    },
    scene: {
      nodes: [
        { id: "s1", icon: "🔌", label: "스위치 1", x: 400, y: 60, size: 62 },
        { id: "s2", icon: "🔌", label: "스위치 2", x: 170, y: 270, size: 62 },
        { id: "s3", icon: "🔌", label: "스위치 3", x: 630, y: 270, size: 62 },
      ],
      links: [
        { id: "l12", from: "s1", to: "s2" }, { id: "l13", from: "s1", to: "s3" },
        { id: "l23", from: "s2", to: "s3" },
        { id: "l23b", from: "s2", to: "s3", dashed: true, color: "red", label: "차단 (Blocking)", hidden: true },
      ],
    },
    steps: [
      { title: "이중화: 선을 하나 더", text: "선 하나가 끊겨도 통신이 되도록 스위치 3대를 <b>삼각형</b>으로 연결했어요. 좋은 생각 같지만 <b>고리(루프)</b>가 생겼습니다.",
        do: [{ hl: "l12 l13 l23" }] },
      { title: "브로드캐스트 스톰", text: "2층 프레임에는 TTL이 없어요. 브로드캐스트가 고리를 따라 <b>끝없이 돌고</b>, 스위치마다 복사되어 몇 초 만에 네트워크가 <b>마비</b>돼요. MAC 표도 계속 바뀌어 엉망이 됩니다.",
        do: [{ move: [0, 700, 1400].map((d) => ({ path: "s1 s2 s3 s1 s2 s3 s1", label: "📢", color: "red", delay: d, dur: 3600 })) },
          { note: { id: "n1", x: 400, y: 175, text: "💥 브로드캐스트 스톰!", color: "red" } }] },
      { title: "루트 브리지 선출", text: "STP를 켜면 스위치들이 <b>BPDU</b>라는 메시지를 주고받아 <b>브리지 ID가 가장 작은 스위치</b>를 '루트 브리지(나무의 뿌리)'로 뽑아요. 여기서는 스위치 1이에요.",
        do: [{ clearNotes: true }, { text: { s1: "스위치 1 👑 루트" } }, { hl: "s1" }, { move: [{ path: "s1 s2", label: "BPDU", color: "purple" }, { path: "s1 s3", label: "BPDU", color: "purple" }] }] },
      { title: "한 포트를 막는다", text: "각 스위치는 루트까지 <b>가장 싼 길</b>만 남기고, 고리를 만드는 나머지 포트 하나를 <b>Blocking</b> 상태로 둬요. 이제 길이 나무 모양이라 루프가 없습니다.",
        do: [{ hide: "l23" }, { show: "l23b" }, { move: { path: "s2 s1 s3", label: "📢 한 번만", color: "green" } }] },
      { title: "장애 시 자동 우회", text: "스위치 1 ↔ 2 선이 끊기면, STP가 이를 감지해 막아 뒀던 포트를 <b>열어요</b>. 원래 STP는 30~50초가 걸렸지만, 개선된 <b>RSTP</b>는 수 초 안에 전환합니다.",
        do: [{ hide: "l12 l23b" }, { show: "l23" }, { hl: "l23" }, { move: { path: "s2 s3 s1", label: "우회 경로", color: "green" } }] },
    ],
    explain: [
      "<b>STP(Spanning Tree Protocol, IEEE 802.1D)</b>는 이중으로 연결된 스위치 네트워크에서 <b>루프를 자동으로 없애는</b> 프로토콜이에요. 2층 프레임에는 TTL이 없어서 루프가 생기면 <b>브로드캐스트 스톰</b>과 <b>MAC 테이블 불안정</b>으로 네트워크가 멈춥니다.",
      "동작은 ① <b>루트 브리지 선출</b>(브리지 우선순위 + MAC이 가장 작은 스위치) ② 각 스위치가 루트로 가는 <b>루트 포트</b> 선택(경로 비용 최소) ③ 링크마다 <b>지정 포트</b> 선택 ④ 나머지는 <b>Blocking</b>. 결과적으로 루프 없는 나무 구조가 됩니다.",
      "기존 STP는 수렴(재계산)에 30~50초가 걸려요. 그래서 지금은 빠른 <b>RSTP(802.1w)</b>, VLAN별로 트리를 따로 만드는 <b>PVST+/MSTP</b>를 주로 써요. 루트 브리지는 우연히 정해지지 않도록 코어 스위치의 우선순위를 직접 낮춰 지정하는 게 좋습니다.",
    ],
    points: [
      "2층 루프 = <b>브로드캐스트 스톰</b> → 네트워크 마비",
      "STP = <b>루트 브리지</b>를 뽑고 <b>일부 포트를 Blocking</b>",
      "장애 시 막아 둔 포트를 열어 <b>자동 우회</b>",
      "요즘은 빠른 <b>RSTP</b> / VLAN별 <b>PVST+·MSTP</b>",
    ],
    practice: [
      { tag: "사무실", text: "'누가 책상 밑 작은 스위치에 랜선 양 끝을 둘 다 꽂았더니 사무실 전체 인터넷이 멈췄다'는 실제로 자주 있는 사고예요. 바로 루프입니다. 관리형 스위치의 STP와 BPDU Guard가 이걸 막아 줘요." },
      { tag: "장비", text: "PC가 꽂히는 포트에는 <b>PortFast</b>(바로 전달 상태로)와 <b>BPDU Guard</b>(스위치가 꽂히면 포트 차단)를 켜는 게 정석이에요. PortFast가 없으면 PC 부팅 직후 30초간 DHCP를 못 받기도 합니다." },
    ],
    tables: [{
      title: "STP 계열 비교",
      head: ["프로토콜", "표준", "수렴 시간", "특징"],
      rows: [
        ["STP", "802.1D", "30~50초", "원조, 트리 하나"],
        ["RSTP", "802.1w", "1~수 초", "빠른 전환, 현재 기본"],
        ["PVST+ / Rapid PVST+", "Cisco", "STP / RSTP 수준", "VLAN마다 트리 따로 (부하 분산 가능)"],
        ["MSTP", "802.1s", "RSTP 수준", "여러 VLAN을 묶어 트리 몇 개로"],
      ],
    }],
    terms: [
      ["루프", "프레임이 같은 길을 계속 도는 고리 구조"],
      ["브로드캐스트 스톰", "루프로 브로드캐스트가 폭증하는 현상"],
      ["루트 브리지", "STP 트리의 기준(뿌리) 스위치"],
      ["BPDU", "STP 정보를 주고받는 메시지"],
      ["Blocking", "루프 방지를 위해 데이터를 보내지 않는 포트 상태"],
    ],
  },

  /* ---------- 6-6 ---------- */
  {
    id: "lag", file: "ch6/06-lag.html",
    title: "링크 애그리게이션 (LACP)",
    summary: "여러 개의 물리 링크를 하나의 논리 링크로 묶어 속도와 안정성을 함께 높이는 기술",
    analogy: {
      icon: "🛣️", title: "1차선 도로를 4차선으로",
      text: [
        "도로가 1차선이면 차가 몰릴 때 막히고, 공사하면 길이 끊겨요. 차선을 <b>4개로 늘리면</b> 더 많은 차가 동시에 다니고, 한 차선이 막혀도 나머지로 계속 다닐 수 있죠.",
        "링크 애그리게이션은 랜선 여러 개를 <b>하나의 굵은 길</b>로 묶는 거예요. STP도 이걸 '선 하나'로 보기 때문에 막지 않아요.",
      ],
    },
    scene: {
      nodes: [
        { id: "a", icon: "🔌", label: "스위치 A", x: 140, y: 180, size: 66 },
        { id: "b", icon: "🖥️", label: "스위치 B / 서버", x: 660, y: 180, size: 66 },
        { id: "w1", icon: "", label: "", x: 400, y: 75, hidden: true },
        { id: "w2", icon: "", label: "", x: 400, y: 145, hidden: true },
        { id: "w3", icon: "", label: "", x: 400, y: 215, hidden: true },
        { id: "w4", icon: "", label: "", x: 400, y: 285, hidden: true },
        { id: "bundle", kind: "box", label: "🔗 LAG: 논리 링크 1개 = 4Gbps", x: 260, y: 310, w: 280, h: 40, color: "purple", hidden: true },
      ],
      links: [
        { id: "a1", from: "a", to: "w1" }, { id: "b1", from: "w1", to: "b" },
        { id: "a2", from: "a", to: "w2", hidden: true }, { id: "b2", from: "w2", to: "b", hidden: true },
        { id: "a3", from: "a", to: "w3", hidden: true }, { id: "b3", from: "w3", to: "b", hidden: true },
        { id: "a4", from: "a", to: "w4", hidden: true }, { id: "b4", from: "w4", to: "b", hidden: true },
      ],
    },
    steps: [
      { title: "링크 하나 = 병목", text: "스위치 사이가 <b>1Gbps 선 하나</b>예요. 트래픽이 몰리면 막히고, 선이 빠지면 끊깁니다.",
        do: [{ move: [0, 250, 500, 750].map((d) => ({ path: "a w1 b", label: "📦", delay: d, dur: 1600 })) }, { hl: "a1 b1" }] },
      { title: "선을 늘리면? STP가 막는다", text: "선을 3개 더 꽂아도, 그냥 꽂으면 STP가 <b>루프로 보고 3개를 막아요</b>. 결국 쓰는 건 여전히 하나뿐이에요.",
        do: [{ show: "a2 b2 a3 b3 a4 b4" }, { note: { id: "n1", x: 400, y: 30, text: "STP: 루프 감지 → 3개 Blocking ✖", color: "red" } }] },
      { title: "하나로 묶기 (LACP)", text: "양쪽 포트 4개를 <b>하나의 논리 포트(포트 채널)</b>로 묶어요. <b>LACP</b> 프로토콜이 양쪽 설정이 맞는지 협상합니다. STP는 이걸 선 1개로 봐서 막지 않아요.",
        do: [{ clearNotes: true }, { show: "bundle" }, { hl: "bundle" }] },
      { title: "트래픽을 나눠 싣기", text: "흐름(출발·목적지 MAC/IP/포트 조합)마다 <b>해시</b>로 어느 선을 쓸지 정해 골고루 나눠요. 전체 4Gbps를 쓸 수 있어요. 단, <b>연결 하나</b>는 선 하나만 쓰므로 최대 1Gbps예요.",
        do: [{ move: [{ path: "a w1 b", label: "흐름1" }, { path: "a w2 b", label: "흐름2", color: "green" }, { path: "a w3 b", label: "흐름3", color: "purple" }, { path: "a w4 b", label: "흐름4", color: "blue" }] }] },
      { title: "선 하나가 끊겨도 계속", text: "2번 선이 빠졌어요. 남은 3개로 <b>자동으로 다시 나눠</b> 보내고, 통신은 끊기지 않아요(대역폭만 3Gbps로).",
        do: [{ hide: "a2 b2" }, { text: { bundle: "🔗 LAG: 3개로 계속 동작 (3Gbps)" } }, { move: [{ path: "a w1 b", label: "흐름1" }, { path: "a w3 b", label: "흐름2", color: "green" }, { path: "a w4 b", label: "흐름3", color: "purple" }] }] },
    ],
    explain: [
      "<b>링크 애그리게이션(Link Aggregation)</b>은 여러 물리 링크를 <b>하나의 논리 링크</b>로 묶어 대역폭을 늘리고 이중화하는 기술이에요. 표준은 <b>IEEE 802.3ad / 802.1AX</b>이고, 협상 프로토콜이 <b>LACP</b>예요. Cisco는 EtherChannel(포트 채널)이라고 부릅니다.",
      "트래픽은 흐름 단위의 <b>해시</b>로 링크에 나뉘어요. 그래서 여러 흐름이 동시에 있으면 전체 대역폭을 쓰지만, 큰 파일 하나를 보내는 <b>단일 흐름은 링크 하나의 속도</b>를 넘지 못해요.",
      "묶는 링크는 속도·이중 모드·VLAN 설정이 같아야 해요. 서버 쪽에서는 NIC 두 장을 묶는 <b>본딩(bonding)/팀(teaming)</b>으로 같은 일을 하고, 두 대의 스위치에 걸쳐 묶는 <b>MLAG/vPC</b>를 쓰면 스위치 한 대가 죽어도 버틸 수 있어요.",
    ],
    points: [
      "여러 링크를 <b>논리 링크 하나</b>로 = 대역폭↑ + 이중화",
      "협상 프로토콜 = <b>LACP</b> (Cisco: EtherChannel)",
      "STP가 <b>막지 않음</b> (하나로 보이므로)",
      "흐름별 <b>해시 분배</b> → 단일 흐름은 링크 1개 속도까지",
    ],
    practice: [
      { tag: "서버", text: "리눅스 서버의 <code>bond0</code>(mode 802.3ad)가 LACP 링크 애그리게이션이에요. 스위치 쪽 포트 채널 설정과 짝이 맞아야 동작합니다." },
      { tag: "AWS", text: "AWS Direct Connect도 회선 여러 개를 LAG로 묶어 하나의 연결처럼 쓸 수 있어요. 데이터센터와 AWS 사이 전용선을 이중화할 때 씁니다." },
    ],
    tables: [{
      title: "이중화 방법 비교",
      head: ["방법", "링크 사용", "장애 전환", "특징"],
      rows: [
        ["그냥 여러 선 + STP", "1개만 사용", "STP 재계산 (RSTP 수 초)", "대역폭 증가 없음"],
        ["링크 애그리게이션", "모두 사용", "즉시 (남은 링크로)", "같은 스위치 두 대 사이"],
        ["MLAG / vPC", "모두 사용", "즉시", "스위치 2대에 걸쳐 묶기 (장비 장애도 대비)"],
      ],
    }],
    terms: [
      ["링크 애그리게이션 / LAG", "여러 링크를 하나로 묶는 것"],
      ["LACP", "Link Aggregation Control Protocol. 묶음을 자동 협상"],
      ["EtherChannel / 포트 채널", "Cisco의 링크 애그리게이션 이름"],
      ["본딩 / 티밍", "서버 NIC 여러 장을 묶는 것"],
      ["해시 분배", "흐름 정보를 계산해 어느 링크를 쓸지 정하는 방식"],
    ],
  },
];
