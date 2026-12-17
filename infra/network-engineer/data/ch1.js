/* 챕터 1. 네트워크 기초 */
window.BOOK.chapters.find((c) => c.id === "ch1").concepts = [
  /* ---------- 1-1 ---------- */
  {
    id: "network", file: "ch1/01-network.html",
    title: "네트워크란?",
    summary: "기기끼리 선(또는 전파)으로 연결해서 데이터를 주고받을 수 있게 만든 것",
    analogy: {
      icon: "📝", title: "교실에서 쪽지 돌리기",
      text: [
        "교실에 학생 4명이 따로 앉아 있으면 서로 말을 걸 수가 없어요. 그런데 책상 사이에 <b>쪽지를 전달하는 길</b>을 만들어 두면, 누구든 누구에게나 쪽지를 보낼 수 있죠.",
        "여기서 학생 = <b>컴퓨터</b>, 쪽지 = <b>데이터</b>, 쪽지가 지나가는 길 = <b>케이블·와이파이</b>입니다. 이 '연결된 상태' 전체를 <b>네트워크</b>라고 불러요.",
      ],
    },
    scene: {
      nodes: [
        { id: "a", icon: "💻", label: "PC A", x: 140, y: 90 },
        { id: "b", icon: "💻", label: "PC B", x: 660, y: 90 },
        { id: "c", icon: "💻", label: "PC C", x: 140, y: 260 },
        { id: "d", icon: "🖨️", label: "프린터", x: 660, y: 260 },
        { id: "sw", icon: "🔀", label: "연결 장치", x: 400, y: 170, hidden: true },
      ],
      links: [
        { from: "a", to: "sw", hidden: true }, { from: "b", to: "sw", hidden: true },
        { from: "c", to: "sw", hidden: true }, { from: "d", to: "sw", hidden: true },
      ],
    },
    steps: [
      { title: "따로 떨어진 기기들", text: "컴퓨터 3대와 프린터 1대가 있지만 <b>아무것도 연결되어 있지 않아요.</b> PC A의 파일을 PC B로 옮기려면 USB를 들고 걸어가야 합니다.",
        do: [{ note: { id: "n1", x: 400, y: 150, text: "연결 없음 → 대화 불가" } }] },
      { title: "선으로 이어 주기", text: "가운데에 연결 장치(스위치 등)를 두고 모든 기기를 선으로 이었어요. 이제 이 기기들은 <b>하나의 네트워크</b>에 속합니다.",
        do: [{ clearNotes: true }, { show: "sw a-sw b-sw c-sw d-sw" }, { hl: "sw" }] },
      { title: "데이터 보내기", text: "PC A가 PC B에게 파일을 보냅니다. 데이터는 선을 따라 연결 장치를 거쳐 B에 도착해요.",
        do: [{ move: { path: "a sw b", label: "📄 파일" } }] },
      { title: "자원 함께 쓰기", text: "PC C가 프린터로 인쇄 명령을 보냅니다. 프린터를 한 대만 사도 <b>모두가 함께 쓸 수 있는 것</b> — 이게 네트워크의 큰 장점이에요.",
        do: [{ move: { path: "c sw d", label: "🖨️ 인쇄", color: "green" } }, { hl: "d" }] },
      { title: "정리", text: "네트워크 = <b>기기(노드)</b> + <b>연결(링크)</b> + <b>주고받는 데이터</b>. 이 세 가지만 기억하면 됩니다.",
        do: [{ note: [{ id: "n2", x: 400, y: 290, text: "노드 + 링크 + 데이터 = 네트워크", color: "blue" }] }] },
    ],
    explain: [
      "네트워크(Network)는 <b>두 대 이상의 기기가 연결되어 데이터를 주고받을 수 있는 상태</b>를 말해요. 연결 수단은 랜선 같은 유선일 수도, 와이파이 같은 무선일 수도 있습니다.",
      "네트워크에 연결된 기기 하나하나를 <b>노드(Node)</b> 또는 <b>호스트(Host)</b>라고 불러요. 컴퓨터, 스마트폰, 프린터, 서버 모두 노드가 될 수 있죠.",
      "네트워크를 만드는 이유는 크게 세 가지예요. ① 데이터를 빠르게 공유하고, ② 프린터·저장소 같은 자원을 함께 쓰고, ③ 멀리 있는 사람·서비스와 소통하기 위해서입니다.",
    ],
    points: [
      "네트워크는 <b>기기 + 연결 + 데이터</b>로 이루어진다",
      "연결된 기기를 <b>노드</b>(또는 호스트)라고 부른다",
      "목적은 <b>공유</b>(데이터·자원)와 <b>소통</b>이다",
      "인터넷도 결국 '아주 큰 네트워크들의 연결'일 뿐이다",
    ],
    practice: [
      { tag: "Docker", text: "<code>docker compose up</code>을 하면 Django 컨테이너와 PostgreSQL 컨테이너가 <b>같은 가상 네트워크</b>에 들어가요. 그래서 Django 설정에서 DB 주소를 <code>db</code>라는 이름만으로 찾을 수 있는 거예요." },
      { tag: "AWS", text: "AWS의 <b>VPC</b>는 '클라우드 안에 만든 나만의 네트워크'입니다. EC2와 RDS가 같은 VPC 안에 있어야 서로 통신할 수 있어요." },
      { tag: "사무실", text: "회사 와이파이에 연결하면 공용 프린터가 바로 보이죠? 같은 네트워크에 있어서 그래요." },
    ],
    terms: [
      ["노드 (Node)", "네트워크에 연결된 기기 하나. 점(●)이라고 생각하면 됨"],
      ["호스트 (Host)", "IP 주소를 가지고 통신하는 기기. 실무에선 노드와 거의 같은 뜻"],
      ["링크 (Link)", "노드와 노드를 잇는 연결(케이블, 전파)"],
    ],
  },

  /* ---------- 1-2 ---------- */
  {
    id: "internet", file: "ch1/02-internet.html",
    title: "인터넷은 어떻게 동작할까?",
    summary: "전 세계의 수많은 네트워크가 서로 연결된 '네트워크의 네트워크'",
    analogy: {
      icon: "📮", title: "국제 우편",
      text: [
        "서울에서 뉴욕에 편지를 보내면, 동네 우체통 → 동네 우체국 → 중앙 우편집중국 → 국제 항공편 → 뉴욕 우체국 → 받는 사람 집 순서로 이동하죠. 각 우체국은 '다음에 어디로 보낼지'만 알면 됩니다.",
        "인터넷도 똑같아요. 내 PC → 공유기 → 통신사(ISP) → 여러 라우터 → 상대 서버. <b>각 라우터는 다음 길만 알려 주는 우체국</b>이에요.",
      ],
    },
    scene: {
      nodes: [
        { id: "home", kind: "zone", label: "우리 집 네트워크", x: 20, y: 40, w: 230, h: 280, color: "blue" },
        { id: "net", kind: "zone", label: "인터넷 (통신사들의 네트워크)", x: 270, y: 40, w: 300, h: 280, color: "gray" },
        { id: "dc", kind: "zone", label: "서비스 회사 네트워크", x: 590, y: 40, w: 190, h: 280, color: "green" },
        { id: "pc", icon: "💻", label: "내 PC", x: 80, y: 180 },
        { id: "rt", icon: "📶", label: "공유기", x: 190, y: 180 },
        { id: "isp", icon: "🏢", label: "통신사(ISP)", x: 330, y: 120 },
        { id: "r1", icon: "🔀", label: "라우터", x: 430, y: 240 },
        { id: "r2", icon: "🔀", label: "라우터", x: 520, y: 120 },
        { id: "srv", icon: "🖥️", label: "웹 서버", x: 685, y: 180 },
      ],
      links: [
        { from: "pc", to: "rt" }, { from: "rt", to: "isp" }, { from: "isp", to: "r1" },
        { from: "r1", to: "r2" }, { from: "isp", to: "r2", dashed: true }, { from: "r2", to: "srv" },
      ],
    },
    steps: [
      { title: "세 개의 네트워크", text: "우리 집, 통신사들, 서비스 회사는 각자 <b>별개의 네트워크</b>예요. 이 네트워크들이 서로 연결된 전체가 바로 <b>인터넷</b>입니다.",
        do: [{ hl: "home net dc" }] },
      { title: "요청 출발", text: "브라우저에 주소를 입력하면, 내 PC는 요청을 <b>공유기</b>에게 넘겨요. 공유기는 집 밖으로 나가는 출입문 역할을 합니다.",
        do: [{ move: { path: "pc rt", label: "요청" } }, { hl: "rt" }] },
      { title: "통신사로", text: "공유기는 요청을 우리가 가입한 <b>통신사(ISP)</b>로 보냅니다. KT·NTT 같은 회사가 이 역할을 해요.",
        do: [{ move: { path: "pc rt isp", label: "요청" } }, { hl: "isp" }] },
      { title: "라우터를 거쳐 거쳐", text: "요청은 여러 <b>라우터</b>를 거치며 목적지로 다가가요. 각 라우터는 '이 주소면 저쪽 길'처럼 <b>다음 길만</b> 정해 줍니다. 점선처럼 다른 길도 있어서 하나가 막혀도 우회할 수 있어요.",
        do: [{ move: { path: "pc rt isp r1 r2 srv", label: "요청" } }, { hl: "r1 r2" }] },
      { title: "응답 돌아오기", text: "웹 서버가 HTML을 만들어 같은 방식으로 되돌려 보냅니다. 이 왕복이 보통 <b>0.1초 안팎</b>에 끝나요.",
        do: [{ move: { path: "srv r2 r1 isp rt pc", label: "응답 HTML", color: "green" } }, { hl: "pc" }] },
    ],
    explain: [
      "인터넷(Internet)은 이름 그대로 <b>inter(사이) + network</b>, 즉 네트워크와 네트워크를 이어 놓은 거대한 연결망이에요. 중앙에서 모든 걸 관리하는 컴퓨터는 없고, 수많은 네트워크가 서로 약속(프로토콜)을 지키며 연결되어 있을 뿐입니다.",
      "데이터는 출발지에서 목적지까지 한 번에 날아가지 않고 <b>라우터를 여러 번 건너뛰며(홉, hop)</b> 이동해요. 각 라우터는 목적지 주소를 보고 다음으로 보낼 곳을 고릅니다.",
      "우리가 인터넷을 쓰려면 <b>ISP(인터넷 서비스 제공자)</b>에 가입해야 해요. ISP들끼리는 서로 연결 계약을 맺어서, 다른 통신사 고객이나 해외 서버와도 통할 수 있게 됩니다.",
    ],
    points: [
      "인터넷 = <b>네트워크들의 네트워크</b>",
      "데이터는 <b>라우터를 여러 번 거쳐(홉)</b> 목적지에 도착한다",
      "라우터는 전체 경로가 아니라 <b>다음 한 걸음</b>만 결정한다",
      "길이 여러 개라서 한 곳이 고장 나도 <b>우회</b>할 수 있다",
    ],
    practice: [
      { tag: "React", text: "<code>fetch('/api/items')</code>를 호출하면 이 페이지에서 본 흐름이 그대로 일어나요. 브라우저 개발자 도구 Network 탭의 'Time'이 바로 이 왕복 시간입니다." },
      { tag: "AWS", text: "EC2를 인터넷에 공개하려면 VPC에 <b>인터넷 게이트웨이</b>를 붙이죠. 이게 이 그림의 '공유기(출입문)' 역할이에요." },
      { tag: "진단", text: "<code>tracert google.com</code>(Windows)을 실행하면 거쳐 가는 라우터 목록이 줄줄이 나와요. 챕터 6에서 직접 해 봅니다." },
    ],
    terms: [
      ["ISP", "Internet Service Provider. 인터넷 회선을 제공하는 통신사"],
      ["라우터 (Router)", "목적지 주소를 보고 다음 길을 정해 주는 장비. 네트워크의 우체국"],
      ["홉 (Hop)", "라우터 하나를 건너는 한 번의 이동"],
      ["인터넷 게이트웨이", "내부 네트워크와 인터넷 사이의 출입문"],
    ],
  },

  /* ---------- 1-3 ---------- */
  {
    id: "network-types", file: "ch1/03-network-types.html",
    title: "네트워크의 종류 (PAN·LAN·MAN·WAN·WLAN·SAN)",
    summary: "네트워크는 '얼마나 넓은 범위를 연결하느냐'에 따라 이름이 달라진다",
    analogy: {
      icon: "🏘️", title: "내 방 → 우리 집 → 우리 동네 → 전국",
      text: [
        "대화 범위를 생각해 보세요. 내 몸 주변(이어폰과 폰), 우리 집 안(가족끼리), 우리 도시(시내버스 노선), 전국(고속도로)처럼 범위가 커질수록 필요한 도로와 관리 주체가 달라지죠.",
        "네트워크도 범위에 따라 <b>PAN → LAN → MAN → WAN</b>으로 커집니다.",
      ],
    },
    scene: {
      nodes: [
        { id: "wan", kind: "zone", label: "WAN — 국가·대륙 (인터넷, 본사↔지사)", x: 15, y: 15, w: 770, h: 330, color: "purple", hidden: true },
        { id: "man", kind: "zone", label: "MAN — 도시 하나", x: 40, y: 50, w: 520, h: 280, color: "green", hidden: true },
        { id: "lan", kind: "zone", label: "LAN — 집·사무실", x: 65, y: 85, w: 330, h: 230, color: "blue", hidden: true },
        { id: "pan", kind: "zone", label: "PAN — 내 몸 주변", x: 90, y: 120, w: 170, h: 180, color: "orange" },
        { id: "phone", icon: "📱", label: "스마트폰", x: 140, y: 190, size: 54 },
        { id: "ear", icon: "🎧", label: "이어폰", x: 215, y: 250, size: 50 },
        { id: "pc", icon: "💻", label: "회사 PC", x: 330, y: 200, hidden: true, size: 54 },
        { id: "city", icon: "🏙️", label: "같은 도시 지점", x: 480, y: 210, hidden: true, size: 54 },
        { id: "far", icon: "🌏", label: "해외 서버", x: 680, y: 190, hidden: true },
      ],
      links: [
        { from: "phone", to: "ear", dashed: true, label: "블루투스" },
        { from: "phone", to: "pc", hidden: true }, { from: "pc", to: "city", hidden: true }, { from: "city", to: "far", hidden: true },
      ],
    },
    steps: [
      { title: "PAN (개인 영역)", text: "폰과 무선 이어폰처럼 <b>몇 미터 안</b>의 기기를 잇는 아주 작은 네트워크예요. 블루투스가 대표적입니다.",
        do: [{ hl: "pan" }, { move: { path: "phone ear", label: "🎵" } }] },
      { title: "LAN (근거리)", text: "집이나 사무실 <b>건물 하나</b> 정도 범위예요. 공유기에 물린 PC·폰·프린터가 하나의 LAN입니다. 가장 많이 듣게 될 단어예요.",
        do: [{ show: "lan pc phone-pc" }, { hl: "lan" }] },
      { title: "MAN (도시권)", text: "한 <b>도시</b> 안의 여러 건물(대학 캠퍼스, 시청과 구청 등)을 묶은 네트워크예요. 실무에서 자주 쓰는 말은 아닙니다.",
        do: [{ show: "man city pc-city" }, { hl: "man" }] },
      { title: "WAN (광역)", text: "도시·국가·대륙을 넘어서는 넓은 네트워크예요. <b>인터넷이 세계 최대의 WAN</b>이고, 회사의 본사↔지사 전용망도 WAN입니다.",
        do: [{ show: "wan far city-far" }, { hl: "wan" }, { move: { path: "phone pc city far", label: "데이터" } }] },
    ],
    explain: [
      "네트워크는 연결하는 <b>지리적 범위</b>로 분류해요. 작은 것부터 PAN(Personal) → LAN(Local) → MAN(Metropolitan) → WAN(Wide)입니다.",
      "실무에서 가장 중요한 구분은 <b>LAN과 WAN</b>이에요. LAN은 우리가 직접 장비를 사서 관리하는 내부망이고, WAN은 통신사 회선을 빌려서 멀리 연결하는 바깥망이라고 생각하면 됩니다.",
      "무선 LAN을 따로 <b>WLAN</b>(우리가 아는 와이파이), 저장장치 전용 고속망을 <b>SAN</b>이라고 부르기도 해요.",
    ],
    points: [
      "범위 순서: <b>PAN &lt; LAN &lt; MAN &lt; WAN</b>",
      "LAN = 건물 안 내부망, 내가 관리",
      "WAN = 멀리 잇는 바깥망, 통신사 회선 이용",
      "인터넷은 세상에서 가장 큰 WAN",
      "WLAN = 무선 LAN(와이파이), SAN = 저장장치 전용망",
    ],
    practice: [
      { tag: "사무실", text: "회사 사무실 안의 PC들은 하나의 <b>LAN</b>이에요. 같은 LAN에 있는 파일 서버는 빠르지만, 원격 접속(VPN)으로 붙으면 WAN을 거쳐서 느려지는 이유가 이것입니다." },
      { tag: "AWS", text: "VPC 안의 서브넷은 클라우드 속 <b>LAN</b>이라고 보면 돼요. 도쿄 리전과 다른 리전을 잇는 건 WAN 구간입니다." },
    ],
    tables: [{
      title: "한눈에 비교",
      head: ["종류", "범위", "예시", "누가 관리?"],
      rows: [
        ["PAN", "몇 m", "폰 ↔ 이어폰, 스마트워치", "나"],
        ["LAN", "건물 하나", "집 와이파이, 사무실 망", "나 / 회사"],
        ["MAN", "도시 하나", "대학 캠퍼스, 시 행정망", "기관 / 통신사"],
        ["WAN", "국가·대륙", "인터넷, 본사↔지사 전용선", "통신사"],
        ["WLAN", "건물 하나 (무선)", "와이파이", "나 / 회사"],
        ["SAN", "데이터센터 안", "서버 ↔ 스토리지 전용 고속망", "인프라 팀"],
      ],
    }],
    terms: [
      ["LAN", "Local Area Network. 근거리 통신망"],
      ["WAN", "Wide Area Network. 광역 통신망"],
      ["WLAN", "Wireless LAN. 무선 LAN = 와이파이"],
      ["SAN", "Storage Area Network. 서버와 저장장치만 잇는 전용 고속망"],
    ],
  },

  /* ---------- 1-4 ---------- */
  {
    id: "client-server", file: "ch1/04-client-server.html",
    title: "호스트·클라이언트·서버 (C/S vs P2P)",
    summary: "네트워크의 참여자(호스트)가 요청하는 쪽·응답하는 쪽 중 어느 역할을 하느냐에 따라 나뉘는 두 가지 구조",
    analogy: {
      icon: "🍕", title: "피자 가게 vs 반찬 나눔",
      text: [
        "<b>클라이언트-서버</b>는 피자 가게예요. 손님(클라이언트)들은 주문만 하고, 가게(서버)가 모든 피자를 만들어 줍니다. 가게가 문을 닫으면 아무도 피자를 못 먹죠.",
        "<b>P2P</b>는 이웃끼리 반찬 나눔이에요. 각 집이 손님이자 가게라서, 서로 가진 걸 주고받습니다. 한 집이 빠져도 나눔은 계속돼요.",
      ],
    },
    scene: {
      nodes: [
        { id: "srv", icon: "🖥️", label: "서버", sub: "Django API", x: 400, y: 70 },
        { id: "c1", icon: "💻", label: "클라이언트", x: 150, y: 250 },
        { id: "c2", icon: "📱", label: "클라이언트", x: 400, y: 260 },
        { id: "c3", icon: "💻", label: "클라이언트", x: 650, y: 250 },
      ],
      links: [
        { from: "c1", to: "srv" }, { from: "c2", to: "srv" }, { from: "c3", to: "srv" },
        { id: "p12", from: "c1", to: "c2", hidden: true, dashed: true, color: "purple" },
        { id: "p23", from: "c2", to: "c3", hidden: true, dashed: true, color: "purple" },
        { id: "p13", from: "c1", to: "c3", hidden: true, dashed: true, color: "purple" },
      ],
    },
    steps: [
      { title: "클라이언트-서버 구조", text: "가운데 <b>서버</b>가 있고, 여러 <b>클라이언트</b>가 서버에만 연결돼요. 웹 서비스 대부분이 이 구조입니다.",
        do: [{ hl: "srv" }] },
      { title: "요청 (Request)", text: "클라이언트가 먼저 \"목록 주세요\" 하고 <b>요청</b>을 보냅니다. 대화는 항상 클라이언트가 시작해요.",
        do: [{ move: [{ path: "c1 srv", label: "요청" }, { path: "c3 srv", label: "요청", delay: 300 }] }] },
      { title: "응답 (Response)", text: "서버는 요청을 처리해 <b>응답</b>을 돌려줍니다. 데이터는 서버 한 곳에 모여 있어서 관리가 쉬워요.",
        do: [{ move: [{ path: "srv c1", label: "응답", color: "green" }, { path: "srv c3", label: "응답", color: "green", delay: 300 }] }] },
      { title: "약점: 서버가 멈추면", text: "서버가 다운되면 <b>모든 클라이언트가 함께 멈춥니다</b>. 그래서 실무에선 서버를 여러 대 두고 로드밸런서로 나누죠.",
        do: [{ text: { srv: "서버 다운" } }, { sub: { srv: "❌ 응답 없음" } }, { color: { srv: "red" } }, { hl: "srv" }] },
      { title: "P2P 구조", text: "이번엔 서버 없이 <b>각 기기가 서로 직접</b> 연결돼요. 모두가 클라이언트이자 서버(피어, Peer)입니다.",
        do: [{ hide: "srv c1-srv c2-srv c3-srv" }, { show: "p12 p23 p13" }, { text: { c1: "피어", c2: "피어", c3: "피어" } }] },
      { title: "P2P 데이터 교환", text: "각 피어가 가진 조각을 서로 나눠 줍니다. 한 대가 빠져도 나머지끼리 계속 주고받을 수 있어요. 토렌트, 화상통화(WebRTC)가 이런 방식이에요.",
        do: [{ move: [{ path: "c1 c2", label: "조각1", color: "purple" }, { path: "c3 c1", label: "조각2", color: "purple", delay: 400 }, { path: "c2 c3", label: "조각3", color: "purple", delay: 800 }] }] },
    ],
    explain: [
      "<b>호스트(Host)</b>는 IP 주소를 가지고 네트워크에서 데이터를 주고받는 <b>모든 기기</b>예요. PC, 서버, 프린터, 스마트폰 모두 호스트입니다. 호스트가 <b>요청하는 역할</b>을 하면 <b>클라이언트</b>, <b>요청을 기다렸다가 응답하는 역할</b>을 하면 <b>서버</b>라고 불러요.",
      "<b>클라이언트-서버(Client-Server)</b> 구조에서는 역할이 딱 나뉘어요. 클라이언트는 요청하고, 서버는 요청을 받아 처리하고 응답합니다. 데이터와 로직이 서버에 모여 있어 <b>보안·관리가 쉽지만</b>, 서버에 부하가 몰리고 서버가 죽으면 서비스 전체가 멈춰요.",
      "<b>P2P(Peer-to-Peer)</b> 구조에서는 모든 기기가 동등한 '피어'예요. 서로 직접 데이터를 주고받기 때문에 <b>서버 비용이 적고 한 곳이 죽어도 버티지만</b>, 데이터가 흩어져 있어 관리와 보안이 어렵습니다.",
      "참고로 '서버'는 특별한 컴퓨터가 아니라 <b>역할</b>이에요. 내 노트북에서 <code>runserver</code>를 켜면 내 노트북이 서버가 됩니다.",
    ],
    points: [
      "클라이언트 = <b>요청하는 쪽</b>, 서버 = <b>응답하는 쪽</b>",
      "통신은 항상 <b>클라이언트가 먼저</b> 시작한다 (HTTP 기준)",
      "서버는 기계 종류가 아니라 <b>역할</b>이다 (둘 다 결국 <b>호스트</b>)",
      "P2P는 모두가 클라이언트이자 서버 — 분산되어 튼튼하지만 관리가 어렵다",
    ],
    practice: [
      { tag: "React+Django", text: "지금 만드는 구조가 정확히 클라이언트-서버예요. 브라우저의 React 앱이 클라이언트, DRF API가 서버입니다." },
      { tag: "Django+DB", text: "재미있는 점: Django는 브라우저에게는 서버지만, PostgreSQL에게는 <b>클라이언트</b>예요. 역할은 상대에 따라 바뀝니다." },
      { tag: "Teams/Zoom", text: "화상회의는 기본은 서버를 거치지만, 1:1 통화에선 P2P 연결을 시도하기도 해요." },
    ],
    tables: [{
      title: "클라이언트-서버 vs P2P",
      head: ["비교", "클라이언트-서버", "P2P"],
      rows: [
        ["역할", "요청자 / 응답자로 고정", "모두가 둘 다"],
        ["데이터 위치", "서버에 모여 있음", "피어들에 흩어져 있음"],
        ["장점", "관리·보안·백업이 쉬움", "서버 비용 적음, 장애에 강함"],
        ["단점", "서버가 죽으면 전체 중단, 부하 집중", "관리·보안이 어려움"],
        ["예시", "웹사이트, 앱 API, 메일", "토렌트, WebRTC, 블록체인"],
      ],
    }],
    terms: [
      ["호스트 (Host)", "IP 주소를 가지고 통신하는 모든 기기"],
      ["클라이언트 (Client)", "서비스를 요청하는 쪽. 브라우저, 앱"],
      ["서버 (Server)", "요청을 받아 처리하고 응답하는 쪽"],
      ["피어 (Peer)", "P2P에서 동등한 위치의 참여자"],
      ["요청 / 응답", "Request / Response. 클라이언트-서버 대화의 기본 단위"],
    ],
  },

  /* ---------- 1-5 ---------- */
  {
    id: "protocol", file: "ch1/05-protocol.html",
    title: "프로토콜",
    summary: "기기끼리 대화하기 위해 미리 정해 둔 '말하는 규칙'",
    analogy: {
      icon: "📞", title: "전화 받을 때의 약속",
      text: [
        "전화를 받으면 \"여보세요\" → 상대가 \"저 OO인데요\" → 용건 → \"끊을게요\" 순서로 대화하죠. 이 순서를 모르는 사람과 통화하면 엉망이 될 거예요.",
        "컴퓨터도 같아요. <b>어떤 순서로, 어떤 형식으로, 무슨 뜻의 데이터를 보낼지</b> 미리 정한 규칙이 프로토콜입니다. 같은 프로토콜을 써야 대화가 통해요.",
      ],
    },
    scene: {
      nodes: [
        { id: "a", icon: "💻", label: "브라우저", x: 130, y: 170 },
        { id: "b", icon: "🖥️", label: "웹 서버", x: 670, y: 170 },
        { id: "rule", kind: "box", label: "📜 공통 규칙: HTTP", x: 290, y: 40, w: 220, h: 44, color: "purple", hidden: true },
      ],
      links: [{ from: "a", to: "b" }],
    },
    steps: [
      { title: "규칙이 없다면", text: "브라우저가 자기 마음대로 \"파일줘!!\"라고 보내면, 서버는 무슨 뜻인지 해석할 수가 없어요.",
        do: [{ move: { path: "a b", label: "파일줘!!", color: "red" } }, { note: { id: "q", x: 670, y: 260, text: "??? 뭔 소리지", color: "red" } }] },
      { title: "규칙을 정하자", text: "그래서 양쪽이 <b>같은 프로토콜(HTTP)</b>을 쓰기로 약속합니다. 요청은 이런 형식, 응답은 저런 형식으로 보내자고요.",
        do: [{ clearNotes: true }, { show: "rule" }, { hl: "rule" }] },
      { title: "형식에 맞춘 요청", text: "이제 브라우저는 <code>GET /index.html</code>처럼 <b>정해진 형식</b>으로 요청합니다. '방법 + 경로'라는 약속을 지킨 거예요.",
        do: [{ move: { path: "a b", label: "GET /index.html" } }] },
      { title: "형식에 맞춘 응답", text: "서버도 약속대로 <code>200 OK</code>라는 <b>상태 코드</b>와 함께 내용을 돌려줘요. 브라우저는 200을 보고 '성공했구나' 하고 이해합니다.",
        do: [{ move: { path: "b a", label: "200 OK + HTML", color: "green" } }, { note: { id: "ok", x: 130, y: 260, text: "성공이구나!", color: "green" } }] },
      { title: "프로토콜은 여러 개", text: "웹은 HTTP, 메일은 SMTP, 원격 접속은 SSH, 주소 찾기는 DNS… <b>용도마다 다른 프로토콜</b>이 있고, 여러 개가 층층이 함께 동작해요(챕터 2).",
        do: [{ clearNotes: true }, { text: { rule: "📜 HTTP · SSH · DNS · TCP …" } }, { hl: "rule" }] },
    ],
    explain: [
      "프로토콜(Protocol)은 <b>통신 규약</b>, 즉 데이터를 주고받는 방법에 대한 약속이에요. 보통 세 가지를 정합니다: ① <b>문법</b>(데이터 형식), ② <b>의미</b>(각 부분이 무슨 뜻인지), ③ <b>타이밍</b>(언제, 어떤 순서로 보낼지).",
      "프로토콜은 한 회사가 아니라 IETF 같은 표준 기관이 문서(RFC)로 정해 공개해요. 그래서 삼성 폰과 애플 서버처럼 <b>제조사가 달라도</b> 대화할 수 있습니다.",
      "네트워크에서는 프로토콜 하나만 쓰지 않아요. 웹 페이지 하나를 볼 때도 HTTP(내용) 위에 TLS(암호화), 그 아래 TCP(전달 보장), IP(주소)가 겹겹이 함께 일합니다.",
    ],
    points: [
      "프로토콜 = 통신을 위한 <b>약속(형식·의미·순서)</b>",
      "양쪽이 <b>같은 프로토콜</b>을 써야 대화가 된다",
      "표준이라서 <b>제조사가 달라도</b> 통한다",
      "여러 프로토콜이 <b>층층이</b> 함께 동작한다",
    ],
    practice: [
      { tag: "DRF", text: "API에서 <code>return Response(status=201)</code>로 상태 코드를 정하는 것, React에서 <code>res.status === 404</code>를 체크하는 것 — 모두 HTTP 프로토콜의 약속을 따르는 거예요." },
      { tag: "URL", text: "<code>https://</code>, <code>ssh://</code>, <code>postgres://</code>처럼 URL 맨 앞에 붙는 것이 '어떤 프로토콜로 대화할지'를 나타냅니다." },
    ],
    tables: [{
      title: "자주 만나는 프로토콜",
      head: ["프로토콜", "하는 일", "내가 만나는 곳"],
      rows: [
        ["HTTP / HTTPS", "웹 페이지·API 주고받기", "React ↔ Django"],
        ["SSH", "서버 원격 접속", "EC2 접속"],
        ["DNS", "도메인 → IP 주소 변환", "도메인 연결, Route 53"],
        ["TCP / UDP", "데이터 전달 방식", "모든 통신의 바닥"],
        ["SMTP", "메일 보내기", "Django 메일 발송 설정"],
      ],
    }],
    terms: [
      ["프로토콜 (Protocol)", "통신 규약. 데이터를 주고받는 약속"],
      ["RFC", "인터넷 표준을 정리한 공개 문서"],
      ["상태 코드", "HTTP 응답의 결과를 숫자로 알려 주는 약속 (200 성공, 404 없음, 500 서버 오류)"],
    ],
  },

  /* ---------- 1-6 ---------- */
  {
    id: "packet", file: "ch1/06-packet.html",
    title: "패킷과 프레임",
    summary: "큰 데이터를 작게 쪼갠 조각(패킷)에 주소를 붙여 보내고, 도착하면 다시 합친다",
    analogy: {
      icon: "📦", title: "이삿짐 박스",
      text: [
        "침대를 통째로 택배로 보낼 수는 없죠. 분해해서 <b>여러 박스</b>에 나눠 담고, 박스마다 <b>받는 주소와 '3개 중 1번'</b> 같은 번호를 적어 보냅니다. 박스들은 서로 다른 트럭을 타도 괜찮아요. 도착한 뒤 번호대로 조립하면 되니까요.",
        "네트워크에서 이 박스가 <b>패킷</b>이에요. 그리고 박스를 트럭에 실을 때 트럭 회사가 붙이는 '이번 구간 운송장'이 <b>프레임</b>이라고 생각하면 됩니다.",
      ],
    },
    scene: {
      nodes: [
        { id: "file", kind: "box", label: "🖼️ 사진 파일 (3MB)", x: 40, y: 150, w: 170, h: 50, color: "blue" },
        { id: "p1", kind: "box", label: "[헤더] 1/3", x: 60, y: 60, w: 120, h: 36, color: "orange", hidden: true },
        { id: "p2", kind: "box", label: "[헤더] 2/3", x: 60, y: 157, w: 120, h: 36, color: "orange", hidden: true },
        { id: "p3", kind: "box", label: "[헤더] 3/3", x: 60, y: 254, w: 120, h: 36, color: "orange", hidden: true },
        { id: "ra", icon: "🔀", label: "라우터 A", x: 390, y: 90 },
        { id: "rb", icon: "🔀", label: "라우터 B", x: 390, y: 260 },
        { id: "dst", icon: "🖥️", label: "받는 쪽", x: 690, y: 175 },
        { id: "out", kind: "box", label: "🖼️ 다시 합친 사진", x: 610, y: 285, w: 160, h: 44, color: "green", hidden: true },
      ],
      links: [
        { id: "l1", from: "p1", to: "ra", hidden: true }, { id: "l2", from: "p2", to: "rb", hidden: true },
        { id: "l3", from: "p3", to: "rb", hidden: true },
        { from: "ra", to: "dst" }, { from: "rb", to: "dst" }, { from: "ra", to: "rb", dashed: true },
      ],
    },
    steps: [
      { title: "보낼 데이터", text: "3MB짜리 사진 한 장을 보내려고 해요. 이걸 통째로 보내면 중간에 하나만 깨져도 전부 다시 보내야 하고, 회선도 오래 독점하게 돼요.",
        do: [{ hl: "file" }] },
      { title: "쪼개기 (패킷화)", text: "데이터를 <b>작은 조각</b>으로 나눕니다. 각 조각 앞에는 <b>헤더</b>(받는 주소, 보내는 주소, 순서 번호)를 붙여요. 이 조각 하나가 <b>패킷</b>입니다.",
        do: [{ hide: "file" }, { show: "p1 p2 p3" }, { hl: "p1 p2 p3" }] },
      { title: "각자 다른 길로", text: "패킷들은 <b>각자 따로</b> 출발해요. 라우터는 패킷마다 그때그때 덜 막히는 길을 골라 줍니다. 그래서 도착 순서가 뒤죽박죽일 수도 있어요.",
        do: [{ show: "l1 l2 l3" }, { move: [{ path: "p1 ra dst", label: "1" }, { path: "p2 rb dst", label: "2", delay: 200 }, { path: "p3 rb ra dst", label: "3", delay: 100 }] }] },
      { title: "구간마다 프레임으로 포장", text: "패킷이 라우터 사이의 <b>한 구간</b>을 건널 때마다, 그 구간용 겉봉투가 씌워져요. 이게 <b>프레임</b>입니다. 라우터를 지날 때마다 겉봉투(프레임)는 새로 바뀌지만, 안의 패킷 주소는 그대로예요.",
        do: [{ move: [{ path: "ra dst", label: "[프레임[패킷1]]", color: "purple" }] }, { note: { id: "fn", x: 560, y: 60, text: "프레임 = 이번 구간용 포장" } }] },
      { title: "도착 후 다시 합치기", text: "받는 쪽은 헤더의 <b>순서 번호</b>를 보고 1→2→3 순으로 정렬해 원래 사진으로 복원합니다. 빠진 조각이 있으면 그 조각만 다시 요청해요.",
        do: [{ clearNotes: true }, { show: "out" }, { hl: "out" }] },
    ],
    explain: [
      "<b>패킷(Packet)</b>은 네트워크로 보내기 위해 잘게 나눈 데이터 조각이에요. 각 패킷은 <b>헤더</b>(주소·순서 같은 정보) + <b>페이로드</b>(실제 데이터 조각)로 구성됩니다.",
      "이렇게 쪼개서 보내는 방식을 <b>패킷 교환</b>이라고 해요. 회선 하나를 여러 사람이 잘게 나눠 쓸 수 있고, 일부가 깨져도 그 부분만 다시 보내면 되어서 효율적입니다.",
      "<b>프레임(Frame)</b>은 같은 네트워크 안(한 구간)에서 쓰는 전달 단위예요. 패킷을 프레임에 넣어서 옆 장비로 넘기고, 다음 구간에서는 새 프레임으로 갈아 끼웁니다. 정확한 차이는 챕터 2(OSI 계층)에서 다시 정리해요.",
    ],
    points: [
      "패킷 = <b>헤더(주소·순서) + 데이터 조각</b>",
      "패킷들은 <b>각자 다른 길</b>로 갈 수 있고, 도착 후 순서대로 합친다",
      "깨진 조각만 <b>다시 보내면</b> 되어서 효율적이다",
      "프레임 = 패킷을 <b>한 구간</b> 건너게 하는 겉포장 (구간마다 교체)",
    ],
    practice: [
      { tag: "업로드", text: "Django에서 큰 파일 업로드가 느리거나 중간에 끊길 때, 실제로는 수천 개의 패킷이 오가고 있어요. 일부 패킷이 계속 유실되면 재전송이 늘어서 느려집니다." },
      { tag: "Docker/AWS", text: "가끔 보는 <b>MTU</b>(한 번에 보낼 수 있는 최대 크기, 보통 1500바이트) 설정이 바로 패킷 크기의 상한이에요. VPN이나 Docker 네트워크에서 MTU가 안 맞으면 큰 요청만 실패하는 이상한 현상이 생깁니다." },
    ],
    tables: [{
      title: "패킷 vs 프레임",
      head: ["비교", "패킷", "프레임"],
      rows: [
        ["범위", "출발지 → 최종 목적지 (끝에서 끝)", "장비 → 바로 옆 장비 (한 구간)"],
        ["들어 있는 주소", "IP 주소", "MAC 주소"],
        ["중간에 바뀌나?", "거의 그대로 유지", "라우터를 지날 때마다 새로 만듦"],
        ["비유", "이삿짐 박스 (최종 주소)", "구간별 트럭 운송장"],
      ],
    }],
    terms: [
      ["패킷 (Packet)", "주소가 붙은 데이터 조각"],
      ["헤더 (Header)", "패킷 앞에 붙는 정보표 (주소, 순서, 길이 등)"],
      ["페이로드 (Payload)", "헤더를 뺀 실제 내용물"],
      ["프레임 (Frame)", "한 구간 전달용 포장 단위"],
      ["패키지 (Package)", "로드맵에서 패킷을 부르는 다른 표현. 같은 뜻"],
      ["MTU", "한 번에 보낼 수 있는 최대 크기. 이더넷은 보통 1500바이트"],
    ],
  },

  /* ---------- 1-7 ---------- */
  {
    id: "port-socket", file: "ch1/07-port-socket.html",
    title: "포트와 소켓",
    summary: "IP 주소가 '건물'이라면 포트는 '호수'. 한 서버 안에서 어느 프로그램에게 갈지 정한다",
    analogy: {
      icon: "🏢", title: "아파트 주소와 호수",
      text: [
        "택배 주소에 \"OO아파트\"만 쓰면 어느 집에 줘야 할지 모르죠. <b>\"OO아파트 443호\"</b>까지 써야 정확히 배달됩니다.",
        "서버 한 대(IP 주소 = 아파트) 안에는 웹 서버, DB, SSH 같은 여러 프로그램이 살고 있어요. 각 프로그램이 사는 <b>호수가 포트 번호</b>입니다. 그리고 '보내는 집 주소+호수 ↔ 받는 집 주소+호수'로 이어진 통화 연결 하나가 <b>소켓</b>이에요.",
      ],
    },
    scene: {
      nodes: [
        { id: "pc", icon: "💻", label: "내 PC", sub: "192.168.0.5", x: 110, y: 180 },
        { id: "srv", kind: "zone", label: "서버 한 대 — IP 13.112.0.10", x: 360, y: 20, w: 420, h: 320, color: "blue" },
        { id: "p22", kind: "box", label: "22번 · SSH", x: 400, y: 60, w: 160, h: 44, color: "gray" },
        { id: "p443", kind: "box", label: "443번 · 웹(Nginx)", x: 400, y: 130, w: 160, h: 44, color: "gray" },
        { id: "p8000", kind: "box", label: "8000번 · Django", x: 400, y: 200, w: 160, h: 44, color: "gray" },
        { id: "p5432", kind: "box", label: "5432번 · PostgreSQL", x: 400, y: 270, w: 160, h: 44, color: "gray" },
        { id: "sock", kind: "box", label: "소켓", x: 595, y: 130, w: 165, h: 44, color: "purple", hidden: true },
      ],
      links: [],
    },
    steps: [
      { title: "서버 한 대, 프로그램 여러 개", text: "서버 IP는 하나인데, 안에서는 SSH·웹 서버·Django·DB가 동시에 돌고 있어요. 들어온 데이터를 <b>누구에게 줘야 할까요?</b>",
        do: [{ hl: "srv" }] },
      { title: "포트 = 프로그램의 호수", text: "각 프로그램은 자기 <b>포트 번호</b>를 열고 기다려요(listen). 22번은 SSH, 443번은 HTTPS, 5432번은 PostgreSQL처럼요.",
        do: [{ hl: "p22 p443 p8000 p5432" }] },
      { title: "주소:포트로 보내기", text: "브라우저로 <code>https://13.112.0.10</code>에 접속하면, 생략되어 있지만 사실 <code>13.112.0.10:443</code>으로 보내는 거예요. 데이터는 443번 문으로 들어가 웹 서버에게 전달됩니다.",
        do: [{ move: { path: "pc p443", label: ":443 요청" } }, { color: { p443: "orange" } }, { hl: "p443" }] },
      { title: "다른 포트, 다른 프로그램", text: "같은 서버라도 <code>ssh</code>로 접속하면 22번 문으로 들어가 SSH 프로그램과 대화해요. <b>IP는 같아도 포트가 다르면 상대가 다릅니다.</b>",
        do: [{ move: { path: "pc p22", label: ":22 접속", color: "purple" } }, { color: { p22: "purple" } }] },
      { title: "소켓 = 연결 한 줄", text: "<b>내 IP:내 포트 ↔ 서버 IP:서버 포트</b> 네 개 값으로 정해지는 연결 통로가 소켓이에요. 내 PC 쪽 포트는 운영체제가 임시 번호(예: 52311)를 자동으로 붙여 줍니다.",
        do: [{ show: "sock" }, { text: { sock: "🔌 소켓 연결" } }, { sub: { pc: "192.168.0.5:52311" } },
          { note: { id: "sn", x: 180, y: 50, text: "내 PC 192.168.0.5:52311\n↔ 서버 13.112.0.10:443", color: "purple" } }, { move: { path: "pc p443", label: "연결 유지", color: "purple", stay: false } }, { hl: "sock p443" }] },
    ],
    explain: [
      "<b>포트(Port)</b>는 0~65535 사이의 번호로, 한 기기 안에서 <b>어느 프로그램(프로세스)</b>에게 데이터를 줄지 구분해요. IP 주소가 기기를 찾는다면, 포트는 기기 안의 프로그램을 찾습니다.",
      "0~1023번은 <b>잘 알려진 포트(Well-known)</b>로, 22(SSH)·80(HTTP)·443(HTTPS)처럼 용도가 정해져 있어요. 그 위의 번호는 3000(React 개발 서버), 8000(Django), 5432(PostgreSQL)처럼 프로그램들이 관례적으로 씁니다.",
      "<b>소켓(Socket)</b>은 프로그램이 네트워크와 대화하기 위한 창구이자, '출발 IP·포트 + 도착 IP·포트(+프로토콜)'로 식별되는 <b>연결 하나</b>를 뜻해요. 한 서버의 443번 포트에 사용자 천 명이 붙으면, 소켓은 천 개가 생깁니다.",
    ],
    points: [
      "IP = 기기 찾기, <b>포트 = 기기 안의 프로그램</b> 찾기",
      "형식은 <code>IP:포트</code> (예: <code>127.0.0.1:8000</code>)",
      "22 SSH · 80 HTTP · 443 HTTPS · 5432 PostgreSQL 은 외워 두기",
      "소켓 = <b>양쪽의 IP:포트 쌍</b>으로 정해지는 연결 하나",
    ],
    practice: [
      { tag: "Django", text: "<code>python manage.py runserver 0.0.0.0:8000</code>은 'IP 상관없이 8000번 포트에서 기다리겠다'는 뜻이에요. 포트가 이미 쓰이고 있으면 <code>Address already in use</code> 에러가 납니다." },
      { tag: "Docker", text: "<code>ports: \"8000:8000\"</code>은 '내 PC의 8000번 문 → 컨테이너의 8000번 문'으로 연결하라는 포트 매핑이에요. 앞이 호스트, 뒤가 컨테이너입니다." },
      { tag: "AWS", text: "보안 그룹 인바운드 규칙에서 22, 443을 여는 건 '이 호수의 문만 열어 두기'예요. 5432(DB)를 0.0.0.0/0에 열면 전 세계가 DB 문을 두드릴 수 있어 위험합니다." },
    ],
    tables: [{
      title: "꼭 알아 둘 포트 번호",
      head: ["포트", "용도", "내가 만나는 곳"],
      rows: [
        ["22", "SSH (원격 접속)", "EC2 접속"],
        ["80", "HTTP", "Nginx, 리다이렉트용"],
        ["443", "HTTPS", "운영 웹사이트"],
        ["3000", "React/Next.js 개발 서버", "npm run dev"],
        ["8000", "Django 개발 서버", "runserver"],
        ["5432", "PostgreSQL", "DB 접속, docker-compose"],
        ["53", "DNS", "도메인 조회"],
      ],
    }],
    terms: [
      ["포트 (Port)", "기기 안에서 프로그램을 구분하는 번호 (0~65535)"],
      ["listen", "프로그램이 특정 포트를 열고 접속을 기다리는 상태"],
      ["임시 포트", "클라이언트 쪽에 OS가 자동으로 붙이는 번호 (보통 49152번 이상)"],
      ["소켓 (Socket)", "IP:포트 쌍으로 이루어진 통신 연결 / 그 연결을 다루는 프로그래밍 창구"],
      ["0.0.0.0", "'이 기기의 모든 IP에서 받겠다'는 뜻의 특수 주소"],
    ],
  },

  /* ---------- 1-8 ---------- */
  {
    id: "media", file: "ch1/08-media.html",
    title: "전송 매체 (유선·광·무선)",
    summary: "데이터가 실제로 지나가는 길 — 구리선, 광케이블, 전파",
    analogy: {
      icon: "🛣️", title: "동네 길, 고속도로, 하늘길",
      text: [
        "<b>구리선(랜선)</b>은 동네 도로예요. 싸고 어디나 깔 수 있지만 멀리 가면 힘이 빠져요(약 100m).",
        "<b>광케이블</b>은 고속도로예요. 빛으로 달려서 엄청 빠르고 수십 km를 가지만 공사비가 비싸죠. <b>무선(와이파이)</b>은 하늘길이에요. 선이 없어 자유롭지만 벽이나 날씨(간섭)에 약합니다.",
      ],
    },
    scene: {
      nodes: [
        { id: "a1", icon: "💻", label: "PC", x: 90, y: 70, size: 54 },
        { id: "b1", icon: "🔀", label: "스위치", x: 330, y: 70, size: 54 },
        { id: "a2", icon: "🏢", label: "건물 A", x: 90, y: 185, size: 54 },
        { id: "b2", icon: "🏢", label: "건물 B (수 km)", x: 690, y: 185, size: 54 },
        { id: "a3", icon: "📶", label: "와이파이 AP", x: 90, y: 300, size: 54 },
        { id: "b3", icon: "📱", label: "스마트폰", x: 470, y: 300, size: 54 },
        { id: "wall", kind: "box", label: "🧱 벽", x: 330, y: 280, w: 60, h: 40, color: "gray", hidden: true },
      ],
      links: [
        { id: "cu", from: "a1", to: "b1", label: "구리선 (UTP) · ~100m", color: "orange" },
        { id: "fb", from: "a2", to: "b2", label: "광케이블 · 수십 km", color: "green", hidden: true },
        { id: "wl", from: "a3", to: "b3", label: "전파 (무선)", dashed: true, color: "blue", hidden: true },
      ],
    },
    steps: [
      { title: "구리선 (랜선, UTP)", text: "사무실에서 흔히 보는 랜선이에요. <b>전기 신호</b>로 데이터를 보냅니다. 싸고 다루기 쉽지만 약 <b>100m</b>를 넘으면 신호가 약해져요.",
        do: [{ hl: "cu" }, { move: { path: "a1 b1", label: "⚡ 전기" } }] },
      { title: "광케이블", text: "유리 섬유 안으로 <b>빛</b>을 쏴서 보냅니다. 매우 빠르고 수십 km를 가도 끄떡없고, 전기 잡음 영향도 없어요. 건물 사이, 데이터센터, 해저 케이블에 씁니다.",
        do: [{ show: "fb" }, { hl: "fb" }, { move: { path: "a2 b2", label: "💡 빛", color: "green", dur: 900 } }] },
      { title: "무선 (전파)", text: "선 없이 <b>전파</b>로 보냅니다. 와이파이, 블루투스, LTE/5G가 여기에 속해요. 자유롭게 움직일 수 있지만…",
        do: [{ show: "wl" }, { hl: "wl" }, { move: { path: "a3 b3", label: "📡 전파", color: "blue" } }] },
      { title: "무선의 약점", text: "벽·거리·다른 기기의 전파 <b>간섭</b>에 따라 속도가 크게 흔들려요. 그래서 서버나 중요한 장비는 거의 항상 <b>유선</b>으로 연결합니다.",
        do: [{ show: "wall" }, { hl: "wall" }, { move: { path: "a3 b3", label: "📡 약해짐…", color: "red", dur: 2400 } }] },
    ],
    explain: [
      "전송 매체(Transmission Media)는 데이터가 물리적으로 지나가는 통로예요. 결국 모든 데이터는 <b>0과 1을 전기·빛·전파 신호로 바꿔서</b> 이동합니다.",
      "<b>유선</b>에는 구리선(UTP 랜선, 동축 케이블)과 광케이블이 있어요. 랜선은 Cat5e·Cat6처럼 등급이 높을수록 더 빠른 속도를 지원합니다.",
      "<b>무선</b>은 설치가 쉽고 이동성이 좋지만, 같은 공간의 사용자들이 전파를 나눠 쓰기 때문에 사람이 많을수록 느려지고 보안에도 더 신경 써야 해요.",
    ],
    points: [
      "구리선 = <b>전기</b>, 광케이블 = <b>빛</b>, 무선 = <b>전파</b>",
      "랜선은 약 <b>100m</b>까지, 광케이블은 <b>수십 km</b>",
      "무선은 편하지만 <b>간섭·거리·벽</b>에 약하다",
      "서버·핵심 장비는 <b>유선</b>이 기본",
    ],
    practice: [
      { tag: "재택", text: "화상회의가 자주 끊기면 와이파이 대신 랜선을 꽂아 보세요. 간섭이 사라져 속도가 안정됩니다." },
      { tag: "AWS", text: "AWS 리전과 리전, 일본과 미국을 잇는 것도 결국 바다 밑 <b>광케이블</b>이에요. 도쿄 리전이 미국 리전보다 응답이 빠른 이유는 물리적 거리 차이입니다." },
    ],
    tables: [{
      title: "전송 매체 비교",
      head: ["매체", "신호", "거리", "속도", "장점 / 단점"],
      rows: [
        ["구리선 (UTP)", "전기", "~100m", "1~10Gbps", "싸고 쉬움 / 거리 짧고 잡음에 약함"],
        ["광케이블", "빛", "수십 km 이상", "10Gbps~ 매우 빠름", "빠르고 멀리 감 / 비싸고 시공 어려움"],
        ["무선 (Wi-Fi)", "전파", "수십 m", "환경에 따라 변동", "선 없음·이동성 / 간섭·보안"],
      ],
    }],
    terms: [
      ["UTP", "꼬임 쌍선 구리 케이블. 흔히 말하는 랜선"],
      ["광케이블 (Fiber)", "빛으로 데이터를 보내는 유리 섬유 케이블"],
      ["간섭 (Interference)", "다른 전파·잡음이 신호를 방해하는 것"],
      ["bps", "bits per second. 1초에 보낼 수 있는 비트 수 (속도 단위)"],
    ],
  },
];
