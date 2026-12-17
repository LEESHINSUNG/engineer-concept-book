/* 챕터 10. 네트워크 보안 (1) */
window.BOOK.chapters.find((c) => c.id === "ch10").concepts = [
  /* ---------- 10-1 네트워크 공격 ---------- */
  {
    id: "attacks", file: "ch10/01-attacks.html",
    title: "네트워크 공격의 종류",
    summary: "엿듣기(스니핑), 사칭(스푸핑), 중간자(MITM), 정찰(포트 스캔). 공격을 알아야 막을 곳이 보인다",
    analogy: {
      icon: "🕵️", title: "우편물을 노리는 사람들",
      text: [
        "누군가는 우편함을 <b>몰래 열어 읽고</b>(스니핑), 누군가는 <b>남의 이름으로 편지를 보내고</b>(스푸핑), 누군가는 <b>집배원인 척 중간에서 받아 고쳐서 전달</b>해요(중간자 공격).",
        "도둑은 털기 전에 <b>어느 집 창문이 열려 있나</b> 동네를 돌아보죠. 그게 포트 스캔이에요.",
      ],
    },
    scene: {
      nodes: [
        { id: "pc", icon: "💻", label: "내 PC", x: 110, y: 110, size: 54, sub: "10.0.0.10" },
        { id: "sw", icon: "🔌", label: "스위치", x: 380, y: 110, size: 54 },
        { id: "gw", icon: "📡", label: "게이트웨이", x: 650, y: 110, size: 54, sub: "10.0.0.1" },
        { id: "atk", icon: "🦹", label: "공격자", x: 380, y: 265, size: 54, sub: "같은 LAN" },
        { id: "srv", icon: "🖥️", label: "서버", x: 650, y: 265, size: 54, hidden: true },
      ],
      links: [
        { id: "l1", from: "pc", to: "sw" }, { id: "l2", from: "sw", to: "gw" }, { id: "l3", from: "sw", to: "atk" },
        { id: "l4", from: "atk", to: "srv", dashed: true, hidden: true },
      ],
    },
    steps: [
      { title: "정상 통신", text: "내 PC는 게이트웨이(공유기)를 통해 인터넷으로 나가요. 같은 LAN에 <b>공격자</b>도 연결되어 있다고 해 볼게요(카페 와이파이, 사내망).",
        do: [{ move: { path: "pc sw gw", label: "요청" } }] },
      { title: "스니핑: 엿듣기", text: "암호화되지 않은(HTTP, FTP, Telnet) 트래픽은 중간에서 잡으면 <b>내용이 그대로 보여요</b>. 허브 환경이나 미러링된 포트에서는 패킷을 바로 엿볼 수 있어요.",
        do: [{ move: [{ path: "pc sw gw", label: "id=kim&pw=1234" }, { path: "sw atk", label: "👀 복사", color: "red", delay: 500 }] }] },
      { title: "ARP 스푸핑: 사칭", text: "공격자가 \"<b>10.0.0.1(게이트웨이)의 MAC은 나야!</b>\"라는 가짜 ARP 응답을 계속 보내요. 내 PC의 ARP 표가 오염되어, 게이트웨이로 보낼 프레임이 공격자에게 가요.",
        do: [{ move: { path: "atk sw pc", label: "나 게이트웨이야", color: "red" } }, { note: { id: "n1", x: 130, y: 180, text: "ARP 표: 10.0.0.1 → 공격자 MAC", color: "red" } }] },
      { title: "중간자 공격 (MITM)", text: "이제 내 트래픽은 <b>공격자를 거쳐</b> 게이트웨이로 가요. 공격자는 내용을 읽고, 바꾸고, 다시 전달하므로 나는 눈치채기 어려워요.",
        do: [{ hl: "atk" }, { move: { path: "pc sw atk sw gw", label: "가로채기", color: "red" } }] },
      { title: "포트 스캔: 정찰", text: "공격자는 서버의 포트를 하나씩 두드려 <b>열린 포트·서비스 버전</b>을 찾아요(nmap). 열려 있는 22, 3306, 6379가 다음 공격 목표가 됩니다.",
        do: [{ clearNotes: true }, { show: "srv l4" }, { move: [{ path: "atk srv", label: ":22 열림", color: "red" }, { path: "atk srv", label: ":3306 열림", color: "red", delay: 700 }, { path: "atk srv", label: ":6379 열림", color: "red", delay: 1400 }] }] },
      { title: "방어의 기본", text: "<b>암호화</b>(HTTPS·SSH·VPN)로 엿들어도 못 읽게, <b>스위치 보안</b>(DAI·포트 보안)으로 사칭을 막고, <b>필요한 포트만 열어</b> 정찰에 걸릴 것을 줄여요.",
        do: [{ note: { id: "n2", x: 160, y: 205, text: "암호화 · DAI · 최소 포트 개방", color: "green" } }] },
    ],
    explain: [
      "네트워크 공격은 보안의 세 목표 <b>CIA</b>를 노려요: <b>기밀성</b>(Confidentiality, 엿보지 못하게), <b>무결성</b>(Integrity, 바꾸지 못하게), <b>가용성</b>(Availability, 서비스가 멈추지 않게).",
      "대표 유형: ① <b>스니핑</b>(도청, 기밀성 침해) ② <b>스푸핑</b>(IP·MAC·ARP·DNS 사칭) ③ <b>중간자 공격(MITM)</b>(가로채기·변조, 무결성 침해) ④ <b>정찰/포트 스캔</b> ⑤ <b>DoS/DDoS</b>(가용성 침해, 다음 페이지) ⑥ <b>무차별 대입</b>(SSH·로그인 비밀번호 추측) ⑦ <b>피싱·악성코드</b>(사람과 단말을 노림).",
      "LAN 안의 공격(ARP 스푸핑 등)은 스위치 기능으로 막아요: <b>DHCP Snooping</b>(가짜 DHCP 서버 차단), <b>DAI(Dynamic ARP Inspection)</b>(가짜 ARP 차단), <b>포트 보안</b>. 그리고 무엇보다 <b>모든 구간 암호화</b>가 기본이에요.",
    ],
    points: [
      "보안 목표 <b>CIA</b> = 기밀성 · 무결성 · 가용성",
      "<b>스니핑</b>은 엿듣기, <b>스푸핑</b>은 사칭, <b>MITM</b>은 가로채기·변조",
      "<b>포트 스캔</b>은 공격 전 정찰 → 열린 포트를 최소로",
      "암호화하면 가로채도 <b>읽을 수 없다</b>",
    ],
    practice: [
      { tag: "AWS", text: "보안 그룹에서 22번(SSH)·5432번(DB)을 0.0.0.0/0으로 열면 몇 분 안에 전 세계 스캐너가 두드려요. SSH는 내 IP만, DB는 앱 서버 보안 그룹만 허용하고, 가능하면 SSM Session Manager로 22번 자체를 닫으세요." },
      { tag: "Django", text: "운영에서 SECURE_SSL_REDIRECT, SESSION_COOKIE_SECURE, CSRF_COOKIE_SECURE, SECURE_HSTS_SECONDS를 켜면 공용 와이파이의 스니핑·MITM으로 세션 쿠키가 털리는 걸 막을 수 있어요." },
      { tag: "Docker", text: "Redis·PostgreSQL 컨테이너를 ports로 호스트에 공개하지 마세요. 같은 compose 네트워크 안에서만 접근하게 두면 외부 스캔에 노출되지 않아요." },
    ],
    tables: [{
      title: "공격 유형 정리",
      head: ["공격", "하는 일", "침해 목표", "대표 방어"],
      rows: [
        ["스니핑", "트래픽 엿듣기", "기밀성", "암호화(TLS·SSH·VPN)"],
        ["ARP 스푸핑", "게이트웨이 사칭", "기밀성·무결성", "DAI, 정적 ARP"],
        ["DNS 스푸핑", "가짜 IP 응답", "무결성", "DNSSEC, DoH"],
        ["MITM", "가로채서 읽고·변조", "기밀성·무결성", "TLS 인증서 검증, HSTS"],
        ["포트 스캔", "열린 포트 탐색", "(정찰)", "최소 개방, IDS"],
        ["무차별 대입", "비밀번호 추측", "기밀성", "키 인증, 잠금, MFA"],
      ],
    }],
    terms: [
      ["CIA 3요소", "기밀성·무결성·가용성. 보안의 세 목표"],
      ["스니핑 (Sniffing)", "네트워크 트래픽을 몰래 엿보는 것"],
      ["스푸핑 (Spoofing)", "주소나 신원을 속이는 것"],
      ["MITM", "Man-in-the-Middle. 통신 중간에 끼어드는 공격"],
      ["DAI", "Dynamic ARP Inspection. 스위치가 가짜 ARP를 차단"],
    ],
  },

  /* ---------- 10-2 DoS & DDoS ---------- */
  {
    id: "ddos", file: "ch10/02-ddos.html",
    title: "DoS와 DDoS",
    summary: "가짜 요청을 쏟아부어 진짜 사용자가 쓸 수 없게 만드는 공격. 막기보다 '흡수하고 걸러내는' 싸움",
    analogy: {
      icon: "📞", title: "가게에 쏟아지는 장난 전화",
      text: [
        "한 사람이 가게에 장난 전화를 계속 걸면(<b>DoS</b>) 그 번호만 차단하면 돼요. 그런데 <b>수만 명이 동시에</b> 걸면(<b>DDoS</b>) 누가 진짜 손님인지 구분도 안 되고, 전화선이 꽉 차서 진짜 주문이 못 들어와요.",
        "그래서 큰 가게는 <b>대형 콜센터(CDN·스크러빙 센터)</b>에 먼저 받게 하고, 진짜 주문만 넘겨받아요.",
      ],
    },
    scene: {
      nodes: [
        { id: "b1", icon: "🤖", label: "봇 1", x: 70, y: 45, size: 44 },
        { id: "b2", icon: "🤖", label: "봇 2", x: 70, y: 135, size: 44 },
        { id: "b3", icon: "🤖", label: "봇 3", x: 70, y: 225, size: 44 },
        { id: "u", icon: "🙂", label: "진짜 사용자", x: 70, y: 310, size: 44 },
        { id: "cc", icon: "🦹", label: "C&C (조종)", x: 230, y: 45, size: 44, hidden: true },
        { id: "sc", icon: "🛡️", label: "CDN / 스크러빙", x: 420, y: 175, size: 56, hidden: true },
        { id: "srv", icon: "🖥️", label: "웹 서버", x: 680, y: 175, size: 60, sub: "정상" },
      ],
      links: [
        { id: "k1", from: "cc", to: "b1", dashed: true, hidden: true }, { id: "k2", from: "cc", to: "b2", dashed: true, hidden: true }, { id: "k3", from: "cc", to: "b3", dashed: true, hidden: true },
        { id: "a1", from: "b1", to: "srv" }, { id: "a2", from: "b2", to: "srv" }, { id: "a3", from: "b3", to: "srv" }, { id: "a4", from: "u", to: "srv" },
        { id: "s1", from: "b1", to: "sc", hidden: true }, { id: "s2", from: "b2", to: "sc", hidden: true }, { id: "s3", from: "b3", to: "sc", hidden: true }, { id: "s4", from: "u", to: "sc", hidden: true },
        { id: "s5", from: "sc", to: "srv", hidden: true },
      ],
    },
    steps: [
      { title: "정상 상태", text: "웹 서버는 진짜 사용자의 요청을 처리해요. 서버의 CPU·메모리·회선·연결 수에는 모두 <b>한계</b>가 있어요.",
        do: [{ hide: "a1 a2 a3" }, { move: { path: "u srv", label: "GET /" } }] },
      { title: "봇넷이 깨어난다", text: "공격자는 악성코드에 감염된 수많은 기기(PC, IP 카메라, 공유기)를 <b>봇넷</b>으로 묶어 원격 조종(C&C)해요. 기기 주인은 감염 사실도 몰라요.",
        do: [{ show: "cc k1 k2 k3" }, { move: [{ path: "cc b1", label: "공격!", color: "red" }, { path: "cc b2", label: "공격!", color: "red" }, { path: "cc b3", label: "공격!", color: "red" }] }] },
      { title: "DDoS: 동시에 쏟아붓기", text: "수만 대가 동시에 요청을 보내면 서버나 회선이 <b>포화</b>되어 진짜 사용자의 요청이 처리되지 못해요. 출발지가 수만 개라 IP 하나 막는 걸로는 안 됩니다.",
        do: [{ show: "a1 a2 a3" }, { sub: { srv: "과부하 🔥" } }, { color: { srv: "red" } }, { hl: "srv" },
          { move: [{ path: "b1 srv", label: "SYN", color: "red" }, { path: "b2 srv", label: "SYN", color: "red", delay: 200 }, { path: "b3 srv", label: "SYN", color: "red", delay: 400 }, { path: "u srv", label: "GET", delay: 600, stay: false }] }] },
      { title: "공격의 3가지 계층", text: "<b>대역폭 공격</b>(UDP·DNS 증폭으로 회선을 채움), <b>프로토콜 공격</b>(SYN Flood로 연결 표를 채움), <b>애플리케이션 공격</b>(HTTP Flood, 무거운 검색 API를 반복 호출).",
        do: [{ note: { id: "n1", x: 400, y: 290, text: "L3/4: 회선·연결 고갈  /  L7: 앱 자원 고갈", color: "red" } }] },
      { title: "대응: 앞에서 흡수하고 걸러내기", text: "서버 앞에 <b>CDN·DDoS 방어 서비스(스크러빙 센터)</b>를 두면, 거대한 대역폭으로 공격을 흡수하고 패턴을 분석해 <b>정상 트래픽만</b> 서버로 보내요.",
        do: [{ clearNotes: true }, { hide: "a1 a2 a3 a4" }, { show: "sc s1 s2 s3 s4 s5" }, { sub: { srv: "정상" } }, { color: { srv: "green" } },
          { move: [{ path: "b1 sc", label: "차단", color: "red" }, { path: "b2 sc", label: "차단", color: "red" }, { path: "b3 sc", label: "차단", color: "red" }, { path: "u sc srv", label: "GET", color: "green", delay: 300 }] }] },
      { title: "앱 쪽의 방어", text: "L7 공격은 <b>레이트 리밋</b>(IP·사용자당 요청 수 제한), <b>WAF 규칙</b>, <b>캐시</b>, <b>오토스케일링</b>으로 함께 막아요. 무거운 API일수록 제한을 엄격하게.",
        do: [{ note: { id: "n2", x: 560, y: 265, text: "레이트 리밋 · WAF · 캐시 · 오토스케일", color: "green" } }] },
    ],
    explain: [
      "<b>DoS(Denial of Service)</b>는 서비스 거부 공격, <b>DDoS(Distributed DoS)</b>는 봇넷 등 <b>여러 곳에서 동시에</b> 하는 서비스 거부 공격이에요. 목표는 가용성(CIA의 A) 파괴입니다.",
      "<b>SYN Flood</b>: SYN만 잔뜩 보내고 ACK를 안 보내서 서버의 '반쯤 열린 연결' 표를 채워요(대응: SYN 쿠키). <b>증폭(Amplification) 공격</b>: 출발지를 피해자 IP로 위조해 DNS·NTP·memcached 서버에 작은 질의를 보내면 수십~수만 배 큰 응답이 피해자에게 쏟아져요. 그래서 UDP 기반 서비스를 인터넷에 열린 채로 두면(오픈 리졸버) 공격에 악용돼요.",
      "방어는 계층별로: 회선·L3/4는 <b>통신사·CDN·클라우드 DDoS 방어</b>(대역폭으로 흡수), L7은 <b>WAF·레이트 리밋·봇 탐지·캐시</b>. 평소에 <b>트래픽 기준선</b>을 알아야 이상을 빨리 알아챌 수 있어요.",
    ],
    points: [
      "DoS = 한 곳에서, <b>DDoS = 봇넷으로 여러 곳에서 동시에</b>",
      "<b>SYN Flood</b>는 연결 표 고갈, <b>증폭 공격</b>은 회선 고갈",
      "L7 공격(HTTP Flood)은 정상 요청처럼 보여 탐지가 어렵다",
      "방어 = <b>앞단에서 흡수(CDN·Shield) + 앱에서 제한(WAF·레이트 리밋)</b>",
    ],
    practice: [
      { tag: "AWS", text: "CloudFront·ALB·Route 53에는 AWS Shield Standard(L3/4 방어)가 무료로 적용돼요. 그 위에 AWS WAF의 rate-based rule(예: 5분에 IP당 2,000건)을 걸면 기본적인 HTTP Flood를 막을 수 있어요." },
      { tag: "Django", text: "로그인·검색·비밀번호 재설정처럼 무거운 API에는 DRF의 throttling(AnonRateThrottle, UserRateThrottle)이나 django-ratelimit을 걸어 두세요. Nginx의 limit_req로 앞단에서 먼저 자르면 더 좋아요." },
    ],
    tables: [{
      title: "DDoS 유형별 비교",
      head: ["유형", "예시", "고갈시키는 것", "대응"],
      rows: [
        ["대역폭(볼륨)", "UDP Flood, DNS·NTP 증폭", "회선 대역폭", "통신사·CDN 흡수, 스크러빙"],
        ["프로토콜", "SYN Flood, Ping of Death", "연결 표, 장비 자원", "SYN 쿠키, 방화벽·LB"],
        ["애플리케이션(L7)", "HTTP Flood, Slowloris", "앱 CPU·DB·워커", "WAF, 레이트 리밋, 캐시"],
      ],
    }],
    terms: [
      ["봇넷 (Botnet)", "감염되어 원격 조종되는 기기들의 집단"],
      ["C&C 서버", "봇넷에 명령을 내리는 조종 서버"],
      ["SYN Flood", "SYN만 대량으로 보내 연결 자원을 고갈시키는 공격"],
      ["증폭 공격", "작은 요청으로 큰 응답을 피해자에게 보내게 하는 공격"],
      ["스크러빙 센터", "공격 트래픽을 걸러 정상 트래픽만 넘겨주는 방어 시설"],
      ["레이트 리밋", "일정 시간당 요청 수를 제한하는 것"],
    ],
  },

  /* ---------- 10-3 Packet Filtering & Stateful ---------- */
  {
    id: "packet-filter", file: "ch10/03-packet-filter.html",
    title: "패킷 필터링과 상태 기반 검사",
    summary: "헤더만 보고 규칙대로 통과·차단하는 1세대 방화벽, 그리고 '연결의 상태'를 기억하는 2세대 방화벽",
    analogy: {
      icon: "🏢", title: "출입증만 보는 경비 vs 방문 기록부를 쓰는 경비",
      text: [
        "<b>패킷 필터링</b>은 출입증(주소·포트)만 보고 들여보내는 경비예요. 빨라요. 하지만 '방금 나간 직원이 돌아오는 것'인지 모르니, 들어오는 문도 넓게 열어 둬야 해요.",
        "<b>상태 기반 검사</b>는 <b>방문 기록부</b>를 써요. \"김 대리가 3시에 외출했으니, 돌아오는 김 대리는 통과\". 나간 것에 대한 응답만 들여보내니 훨씬 안전해요.",
      ],
    },
    scene: {
      nodes: [
        { id: "zin", kind: "zone", label: "내부망", x: 15, y: 20, w: 220, h: 320, color: "green" },
        { id: "zout", kind: "zone", label: "인터넷", x: 565, y: 20, w: 220, h: 320, color: "gray" },
        { id: "pc", icon: "💻", label: "내부 PC", x: 125, y: 150, size: 54, sub: "10.0.0.5" },
        { id: "fw", icon: "🧱", label: "방화벽", x: 400, y: 150, size: 60 },
        { id: "web", icon: "🌐", label: "웹 서버", x: 675, y: 100, size: 50, sub: "93.184.216.34" },
        { id: "atk", icon: "🦹", label: "공격자", x: 675, y: 240, size: 50 },
        { id: "rules", kind: "box", label: "규칙: 허용 TCP 80,443 / 그 외 거부", x: 250, y: 290, w: 300, h: 38, color: "blue" },
        { id: "tbl", kind: "box", label: "상태 표: 10.0.0.5:51000 ↔ 웹 서버:443", x: 245, y: 25, w: 310, h: 38, color: "purple", hidden: true },
      ],
      links: [{ from: "pc", to: "fw" }, { from: "fw", to: "web" }, { from: "fw", to: "atk" }],
    },
    steps: [
      { title: "패킷 필터링: 헤더만 본다", text: "방화벽은 패킷마다 <b>출발지·목적지 IP, 프로토콜, 포트</b>를 규칙과 비교해 허용/거부해요. 내용(페이로드)은 보지 않아서 빠르지만 단순해요.",
        do: [{ hl: "rules" }, { move: { path: "pc fw web", label: "→ :443 허용", color: "green" } }] },
      { title: "규칙에 없으면 차단", text: "공격자가 내부 PC의 3389(원격 데스크톱)로 접속을 시도하면 규칙에 없으므로 <b>거부</b>돼요.",
        do: [{ move: { path: "atk fw", label: "→ :3389 ✕", color: "red" } }] },
      { title: "문제: 응답은 어떻게 들어오지?", text: "웹 서버의 응답은 <b>출발지 포트 443 → 내 PC의 임의 포트(51000 등)</b>로 와요. 상태를 모르는 필터는 이걸 받으려면 '1024~65535번 포트로 들어오는 것 허용' 같은 <b>넓은 구멍</b>을 열어야 해요.",
        do: [{ move: { path: "web fw pc", label: "443 → :51000 ?" } }, { note: { id: "n1", x: 400, y: 215, text: "응답용으로 고포트를 넓게 열어야 함 😥", color: "orange" } }] },
      { title: "상태 기반 검사: 연결을 기억", text: "상태 기반(Stateful) 방화벽은 내부에서 나간 연결을 <b>상태 표</b>에 기록해요. 그래서 그 연결의 응답만 자동으로 통과시키고 나머지는 차단해요.",
        do: [{ clearNotes: true }, { show: "tbl" }, { hl: "tbl" }, { move: [{ path: "pc fw web", label: "SYN", color: "green" }, { path: "web fw pc", label: "SYN-ACK ✓", color: "green", delay: 1200 }] }] },
      { title: "기록에 없는 '응답'은 차단", text: "공격자가 응답인 척 ACK 패킷을 보내도, 상태 표에 그런 연결이 없으면 <b>차단</b>돼요. TCP 순서 번호까지 확인하는 방화벽도 있어요.",
        do: [{ move: { path: "atk fw", label: "가짜 ACK ✕", color: "red" } }, { note: { id: "n2", x: 400, y: 215, text: "상태 표에 없음 → 차단", color: "red" } }] },
    ],
    explain: [
      "<b>패킷 필터링(Packet Filtering)</b> 방화벽은 1세대 방화벽으로, 패킷 헤더의 <b>5-튜플</b>(출발지 IP·목적지 IP·출발지 포트·목적지 포트·프로토콜)만 보고 규칙 순서대로 허용/거부해요. 패킷을 하나하나 독립적으로 판단하므로 <b>상태 비저장(Stateless)</b>이에요. 라우터 ACL, AWS NACL이 이 방식이에요.",
      "<b>상태 기반 검사(Stateful Inspection)</b> 방화벽은 2세대로, 연결의 상태(TCP 핸드셰이크 진행, 순서 번호, UDP 세션 타이머)를 <b>상태 표(State Table)</b>에 기록해요. 허용된 연결의 응답은 자동으로 통과시키고, 표에 없는 패킷은 차단해요. AWS 보안 그룹, iptables의 conntrack, 대부분의 현대 방화벽이 여기 해당해요.",
      "둘 다 <b>내용은 보지 않는다</b>는 한계가 있어요. 443번으로 들어오는 악성 요청(SQL 인젝션 등)은 '허용된 포트'라서 통과해요. 이를 막기 위해 차세대 방화벽(NGFW)과 WAF가 등장했어요.",
    ],
    points: [
      "<b>패킷 필터링</b> = 헤더(5-튜플)만 보고 판단, 상태 비저장",
      "<b>상태 기반 검사</b> = 연결을 기억, 응답은 자동 허용",
      "상태 비저장은 응답용 포트를 <b>넓게</b> 열어야 함",
      "둘 다 <b>페이로드(내용)는 검사하지 않음</b>",
    ],
    practice: [
      { tag: "AWS", text: "보안 그룹(Stateful)은 인바운드 443만 열면 응답이 자동으로 나가요. NACL(Stateless)은 인바운드 443과 함께 아웃바운드 1024-65535(임시 포트)도 열어야 응답이 나가요. NACL을 건드렸더니 통신이 끊겼다면 대부분 이 문제예요." },
      { tag: "Docker", text: "Linux 호스트의 iptables와 conntrack이 상태 기반 방화벽이에요. Docker가 ports를 공개하면 iptables DOCKER 체인에 규칙을 직접 넣어서 ufw 규칙을 우회할 수 있으니, 공개 포트는 127.0.0.1:8000:8000처럼 바인딩을 제한하세요." },
    ],
    tables: [{
      title: "상태 비저장 vs 상태 기반",
      head: ["", "패킷 필터링 (Stateless)", "상태 기반 (Stateful)"],
      rows: [
        ["판단 기준", "패킷 하나의 헤더", "헤더 + 연결 상태 표"],
        ["응답 트래픽", "따로 규칙 필요(넓게 열림)", "자동 허용"],
        ["속도·자원", "매우 빠름, 메모리 적음", "상태 표 유지에 자원 필요"],
        ["위조 패킷", "막기 어려움", "표에 없으면 차단"],
        ["예시", "라우터 ACL, AWS NACL", "AWS 보안 그룹, iptables conntrack"],
      ],
    }],
    terms: [
      ["5-튜플", "출발지 IP·목적지 IP·출발지 포트·목적지 포트·프로토콜"],
      ["상태 표 (State Table)", "방화벽이 기억하는 현재 연결 목록"],
      ["임시 포트 (Ephemeral Port)", "클라이언트가 연결마다 임시로 쓰는 높은 번호 포트"],
      ["conntrack", "Linux 커널의 연결 추적 기능"],
    ],
  },

  /* ---------- 10-4 Circuit Level & NGFW ---------- */
  {
    id: "ngfw", file: "ch10/04-ngfw.html",
    title: "회로 레벨 게이트웨이와 차세대 방화벽",
    summary: "연결(세션) 자체를 대신 맺어 주는 방화벽, 그리고 앱·사용자·위협까지 알아보는 NGFW",
    analogy: {
      icon: "🛃", title: "전화 교환원과 공항 보안 검색대",
      text: [
        "<b>회로 레벨 게이트웨이</b>는 <b>전화 교환원</b> 같아요. \"누구에게 연결해 드릴까요?\" 하고 확인한 뒤 대신 선을 이어 줘요. 하지만 통화 내용은 듣지 않아요.",
        "<b>차세대 방화벽(NGFW)</b>은 <b>공항 보안 검색대</b>예요. 여권(주소)만 보는 게 아니라 <b>누구인지(사용자)</b>, <b>가방 안에 뭐가 있는지(앱·위협)</b>까지 엑스레이로 확인해요.",
      ],
    },
    scene: {
      nodes: [
        { id: "pc", icon: "💻", label: "직원 PC", x: 100, y: 150, size: 54, sub: "김개발" },
        { id: "fw", icon: "🧱", label: "회로 레벨 GW", x: 390, y: 150, size: 62 },
        { id: "srv", icon: "🌐", label: "외부 서버", x: 690, y: 150, size: 54 },
        { id: "c1", kind: "box", label: "연결 ①: PC ↔ GW", x: 120, y: 40, w: 180, h: 36, color: "blue", hidden: true },
        { id: "c2", kind: "box", label: "연결 ②: GW ↔ 서버", x: 490, y: 40, w: 190, h: 36, color: "blue", hidden: true },
        { id: "i1", kind: "box", label: "앱 식별: YouTube", x: 230, y: 250, w: 150, h: 34, color: "purple", hidden: true },
        { id: "i2", kind: "box", label: "사용자: 김개발", x: 400, y: 250, w: 140, h: 34, color: "purple", hidden: true },
        { id: "i3", kind: "box", label: "IPS: 악성코드 검사", x: 560, y: 250, w: 170, h: 34, color: "red", hidden: true },
        { id: "i4", kind: "box", label: "TLS 복호화", x: 80, y: 250, w: 130, h: 34, color: "orange", hidden: true },
      ],
      links: [{ from: "pc", to: "fw" }, { from: "fw", to: "srv" }],
    },
    steps: [
      { title: "회로 레벨 게이트웨이", text: "세션 계층(5층)에서 동작해요. PC는 서버가 아니라 <b>게이트웨이와</b> 연결하고, 게이트웨이가 허용 여부를 확인한 뒤 <b>서버와 따로 연결</b>을 맺어 중계해요.",
        do: [{ show: "c1 c2" }, { move: [{ path: "pc fw", label: "연결 요청", color: "blue" }, { path: "fw srv", label: "대신 연결", color: "blue", delay: 900 }] }] },
      { title: "장점과 한계", text: "내부 PC의 주소가 밖에 드러나지 않고, TCP 핸드셰이크가 정상인지 확인해요(SOCKS 프록시가 대표 예). 하지만 연결이 맺어진 뒤 <b>오가는 내용은 검사하지 않아요</b>.",
        do: [{ move: { path: "pc fw srv", label: "내용은 그대로 통과" } }, { note: { id: "n1", x: 390, y: 300, text: "세션은 확인, 내용은 미검사", color: "orange" } }] },
      { title: "차세대 방화벽(NGFW)의 등장", text: "요즘은 거의 모든 앱이 443번 포트를 써요. 포트만 봐서는 업무 SaaS인지, 유튜브인지, 악성코드 통신인지 알 수 없어요. NGFW는 <b>트래픽 내용을 보고 앱을 식별</b>해요.",
        do: [{ clearNotes: true }, { hide: "c1 c2" }, { text: { fw: "NGFW" } }, { show: "i1" }, { hl: "i1" }] },
      { title: "사용자와 위협까지", text: "IP가 아니라 <b>사용자·그룹</b>(AD·SSO 연동)으로 정책을 걸고, <b>IPS·안티바이러스·URL 필터링</b>을 한 장비에서 처리해요. \"개발팀은 GitHub 허용, 영업팀은 차단\" 같은 정책이 가능해요.",
        do: [{ show: "i2 i3" }, { hl: "i2 i3" }] },
      { title: "TLS 복호화", text: "트래픽 대부분이 HTTPS라 내용을 보려면 방화벽이 <b>중간에서 복호화</b>해서 검사하고 다시 암호화해요. 회사 PC에 방화벽의 루트 인증서를 미리 설치해 둡니다. 개인정보·금융 사이트는 예외 처리해요.",
        do: [{ show: "i4" }, { hl: "i4" }, { move: { path: "pc fw srv", label: "🔓 검사 후 🔒", color: "green" } }] },
    ],
    explain: [
      "<b>회로 레벨 게이트웨이(Circuit-Level Gateway)</b>는 OSI 5층(세션)에서 동작하는 방화벽으로, 클라이언트와 서버 사이의 연결을 <b>대신 맺어 중계</b>해요. TCP 핸드셰이크가 정당한지 확인하고 내부 주소를 숨기지만, 패킷 내용은 검사하지 않아요. SOCKS 프록시가 대표적이에요.",
      "참고로 방화벽 세대를 보면: ① 패킷 필터링 → ② 상태 기반 검사 → ③ 애플리케이션 게이트웨이(프록시 방화벽, 7층 내용까지 검사) → ④ <b>차세대 방화벽(NGFW)</b>으로 발전했어요.",
      "<b>NGFW(Next-Generation Firewall)</b>는 상태 기반 방화벽에 ① <b>애플리케이션 식별·제어</b>(포트가 아니라 앱으로) ② <b>사용자 식별</b>(AD·SSO 연동) ③ <b>IPS</b> ④ <b>URL·안티바이러스·샌드박스</b> ⑤ <b>TLS 복호화 검사</b>를 통합한 장비예요. Palo Alto, Fortinet, Check Point가 대표적이고, 클라우드에서는 AWS Network Firewall 같은 서비스가 있어요.",
    ],
    points: [
      "<b>회로 레벨 GW</b> = 세션을 대신 맺어 중계, 내용은 안 봄 (SOCKS)",
      "<b>NGFW</b> = 상태 기반 + 앱 식별 + 사용자 식별 + IPS",
      "포트가 아니라 <b>앱·사용자 단위 정책</b>",
      "HTTPS 내용 검사는 <b>TLS 복호화</b>가 필요 (예외 처리 중요)",
    ],
    practice: [
      { tag: "실무", text: "회사망에서 pip install이나 npm install 시 'SSL: CERTIFICATE_VERIFY_FAILED'가 난다면 NGFW의 TLS 복호화 때문인 경우가 많아요. 회사 루트 인증서를 REQUESTS_CA_BUNDLE, NODE_EXTRA_CA_CERTS에 지정하면 해결돼요." },
      { tag: "SSH", text: "ssh -D 1080 서버 명령은 내 PC에 SOCKS 프록시를 띄워요. 브라우저 프록시를 localhost:1080으로 설정하면 서버를 경유해 접속하는데, 이것이 회로 레벨 중계의 예예요." },
    ],
    tables: [{
      title: "방화벽 세대 비교",
      head: ["종류", "동작 층", "보는 것", "한계"],
      rows: [
        ["패킷 필터링", "L3~L4", "IP·포트 헤더", "상태·내용 모름"],
        ["상태 기반 검사", "L3~L4", "헤더 + 연결 상태", "내용 모름"],
        ["회로 레벨 GW", "L5", "세션 수립의 정당성", "내용 모름"],
        ["애플리케이션 GW (프록시)", "L7", "프로토콜 내용", "느림, 프로토콜별 프록시 필요"],
        ["NGFW", "L3~L7", "앱·사용자·위협·내용", "비용, TLS 복호화 부담"],
      ],
    }],
    terms: [
      ["회로 레벨 게이트웨이", "세션 계층에서 연결을 대신 맺어 주는 방화벽"],
      ["SOCKS", "범용 회로 레벨 프록시 프로토콜"],
      ["NGFW", "앱·사용자·위협을 식별하는 차세대 방화벽"],
      ["TLS 복호화 (SSL Inspection)", "암호화된 트래픽을 방화벽이 풀어서 검사하는 것"],
    ],
  },

  /* ---------- 10-5 WAF ---------- */
  {
    id: "waf", file: "ch10/05-waf.html",
    title: "웹 애플리케이션 방화벽 (WAF)",
    summary: "HTTP 요청의 '내용'을 보고 SQL 인젝션·XSS 같은 웹 공격을 막는 7계층 방화벽",
    analogy: {
      icon: "📮", title: "편지 내용을 읽는 검열관",
      text: [
        "일반 방화벽은 <b>봉투의 주소</b>만 확인해요. 주소가 맞으면 폭발물이 든 편지도 통과합니다.",
        "WAF는 웹 서버 앞에서 <b>편지를 열어 내용을 읽는</b> 검열관이에요. \"이 편지에 '모든 회원 정보를 지워라'라는 명령이 숨어 있네?\" 하고 걸러내요.",
      ],
    },
    scene: {
      nodes: [
        { id: "u", icon: "🙂", label: "사용자", x: 90, y: 80, size: 50 },
        { id: "atk", icon: "🦹", label: "공격자", x: 90, y: 250, size: 50 },
        { id: "fw", icon: "🧱", label: "방화벽", x: 280, y: 165, size: 50, sub: "443 허용" },
        { id: "waf", icon: "🛡️", label: "WAF", x: 470, y: 165, size: 58, hidden: true },
        { id: "app", icon: "🐍", label: "Django", x: 680, y: 165, size: 58 },
      ],
      links: [
        { from: "u", to: "fw" }, { from: "atk", to: "fw" },
        { id: "d", from: "fw", to: "app" },
        { id: "w1", from: "fw", to: "waf", hidden: true }, { id: "w2", from: "waf", to: "app", hidden: true },
      ],
    },
    steps: [
      { title: "방화벽은 포트만 본다", text: "웹 서비스는 443을 열어야 하니, 방화벽은 443번으로 오는 요청을 <b>모두 통과</b>시켜요. 정상 요청이든 공격이든 똑같이 보여요.",
        do: [{ move: [{ path: "u fw app", label: "GET /items?q=신발", color: "green" }, { path: "atk fw app", label: "q=' OR 1=1--", color: "red", delay: 600 }] }] },
      { title: "웹 공격은 '내용'에 숨어 있다", text: "<b>SQL 인젝션</b>(쿼리 조작), <b>XSS</b>(악성 스크립트 삽입), <b>경로 조작</b>(../../etc/passwd), <b>명령 주입</b>은 모두 정상적인 HTTP 요청 안에 들어 있어요.",
        do: [{ note: { id: "n1", x: 480, y: 255, text: "SQLi · XSS · 경로 조작 · 명령 주입", color: "red" } }] },
      { title: "WAF를 앞에 둔다", text: "WAF는 HTTP 요청의 <b>URL, 헤더, 쿠키, 본문</b>을 검사해 공격 패턴(시그니처)을 찾으면 차단해요. 보통 리버스 프록시·로드밸런서·CDN 위치에 붙여요.",
        do: [{ clearNotes: true }, { hide: "d" }, { show: "waf w1 w2" }, { hl: "waf" }] },
      { title: "정상은 통과, 공격은 403", text: "정상 요청은 그대로 Django로 가고, 공격 패턴이 담긴 요청은 WAF에서 <b>403 Forbidden</b>으로 차단돼요. 앱 코드에 도달하지 않아요.",
        do: [{ move: [{ path: "u fw waf app", label: "q=신발 ✓", color: "green" }, { path: "atk fw waf", label: "' OR 1=1 ✕ 403", color: "red", delay: 500 }] }] },
      { title: "WAF는 보조 수단", text: "WAF는 알려진 패턴을 막는 <b>추가 방어선</b>이에요. 오탐(정상 요청 차단)도 있고 우회 기법도 있어서, 근본 해결은 <b>ORM·파라미터 바인딩, 출력 이스케이프</b> 같은 안전한 코드예요.",
        do: [{ note: { id: "n2", x: 470, y: 255, text: "1차 방어 = 안전한 코드 / WAF = 추가 방어선", color: "blue" } }] },
    ],
    explain: [
      "<b>WAF(Web Application Firewall)</b>는 HTTP/HTTPS 트래픽의 내용을 검사하는 <b>7계층 방화벽</b>이에요. roadmap.sh의 'Web Application' 방화벽 토픽이 바로 이것이에요.",
      "검사 방식: ① <b>시그니처(블랙리스트)</b>: OWASP Core Rule Set 같은 알려진 공격 패턴 ② <b>화이트리스트(포지티브 모델)</b>: 허용된 형식만 통과 ③ <b>이상 점수</b>: 의심 요소를 점수로 합산. 더불어 레이트 리밋, 봇 차단, 국가 차단, 가상 패치 기능을 제공해요.",
      "운영 팁: 처음에는 <b>탐지(Count) 모드</b>로 켜서 오탐을 확인하고, 문제없으면 <b>차단(Block) 모드</b>로 바꿔요. 파일 업로드, 리치 텍스트 에디터, JSON API는 오탐이 잦아서 경로별 예외가 필요할 때가 많아요.",
    ],
    points: [
      "WAF = HTTP <b>내용</b>을 검사하는 L7 방화벽",
      "막는 것: <b>SQL 인젝션, XSS</b>, 경로 조작, 악성 봇, L7 DDoS",
      "위치: <b>CDN·LB·리버스 프록시</b> 앞단",
      "WAF는 보조 수단, <b>안전한 코드가 1차 방어</b>",
    ],
    practice: [
      { tag: "AWS", text: "ALB나 CloudFront에 AWS WAF Web ACL을 연결하고 AWS Managed Rules(Core rule set, SQL database, Known bad inputs)를 추가하면 기본 방어가 완성돼요. 처음엔 Count로 두고 CloudWatch에서 차단될 요청을 확인한 뒤 Block으로 바꾸세요." },
      { tag: "Django", text: "Django ORM은 기본적으로 파라미터 바인딩을 해서 SQL 인젝션에 안전해요. raw()나 extra()에 f-string으로 값을 넣는 순간 위험해집니다. 템플릿 자동 이스케이프도 끄지 마세요(|safe 남용 주의)." },
      { tag: "React", text: "React는 JSX 출력을 자동 이스케이프해서 XSS에 강하지만, dangerouslySetInnerHTML에 사용자 입력을 넣으면 그대로 뚫려요. 꼭 써야 하면 DOMPurify로 정화하세요." },
    ],
    tables: [{
      title: "방화벽 vs WAF",
      head: ["", "네트워크 방화벽", "WAF"],
      rows: [
        ["동작 층", "L3~L4 (NGFW는 L7 일부)", "L7 (HTTP 전용)"],
        ["보는 것", "IP, 포트, 연결 상태", "URL, 헤더, 쿠키, 본문"],
        ["막는 것", "허용 안 된 포트·주소", "SQLi, XSS, 봇, L7 DDoS"],
        ["위치", "네트워크 경계", "웹 서버 앞 (CDN·LB·프록시)"],
        ["예시", "보안 그룹, Palo Alto", "AWS WAF, Cloudflare WAF, ModSecurity"],
      ],
    }],
    terms: [
      ["WAF", "Web Application Firewall. 웹 요청 내용을 검사하는 방화벽"],
      ["SQL 인젝션", "입력값으로 SQL 쿼리를 조작하는 공격"],
      ["XSS", "웹 페이지에 악성 스크립트를 심는 공격"],
      ["OWASP CRS", "오픈소스 WAF 공격 탐지 규칙 모음"],
      ["오탐 (False Positive)", "정상 요청을 공격으로 잘못 판단하는 것"],
    ],
  },

  /* ---------- 10-6 ACL ---------- */
  {
    id: "acl", file: "ch10/06-acl.html",
    title: "ACL (접근 제어 목록)",
    summary: "라우터·스위치에 거는 '허용/거부 규칙 목록'. 위에서부터 차례로 비교하고, 맨 끝에는 보이지 않는 '모두 거부'",
    analogy: {
      icon: "📋", title: "클럽 입구의 명단",
      text: [
        "입구 직원이 명단을 <b>위에서부터</b> 읽어요. \"1. VIP는 입장 2. 미성년자는 거절 3. 정장 차림은 입장\". <b>처음 맞는 줄</b>에서 바로 결정하고 아래는 보지 않아요.",
        "명단 어디에도 해당하지 않으면? <b>입장 불가</b>. 이게 ACL 맨 끝의 '보이지 않는 거부(implicit deny)'예요.",
      ],
    },
    scene: {
      nodes: [
        { id: "dev", icon: "💻", label: "개발팀", x: 80, y: 70, size: 48, sub: "10.1.10.0/24" },
        { id: "sales", icon: "💻", label: "영업팀", x: 80, y: 190, size: 48, sub: "10.1.20.0/24" },
        { id: "guest", icon: "📱", label: "게스트", x: 80, y: 290, size: 44, sub: "10.1.99.0/24" },
        { id: "r", icon: "🔀", label: "라우터", x: 280, y: 190, size: 56 },
        { id: "db", icon: "🗄️", label: "DB 서버", x: 710, y: 195, size: 50, sub: "10.2.0.10:5432" },
        { id: "web", icon: "🌐", label: "사내 웹", x: 560, y: 285, size: 50, sub: "10.2.0.20:443" },
        { id: "a1", kind: "box", label: "10 permit 10.1.10.0/24 → DB :5432", x: 380, y: 20, w: 260, h: 32, color: "green" },
        { id: "a2", kind: "box", label: "20 deny   any → DB :5432", x: 380, y: 58, w: 260, h: 32, color: "red" },
        { id: "a3", kind: "box", label: "30 permit 10.1.0.0/16 → 웹 :443", x: 380, y: 96, w: 260, h: 32, color: "green" },
        { id: "a4", kind: "box", label: "(암묵적) deny any any", x: 380, y: 134, w: 260, h: 32, color: "gray" },
      ],
      links: [{ from: "dev", to: "r" }, { from: "sales", to: "r" }, { from: "guest", to: "r" }, { from: "r", to: "db" }, { from: "r", to: "web" }],
    },
    steps: [
      { title: "규칙 목록 (위에서부터)", text: "라우터 인터페이스에 ACL을 걸었어요. 패킷이 오면 <b>10번 → 20번 → 30번</b> 순서로 비교하고, <b>처음 일치하는 규칙</b>으로 결정해요.",
        do: [{ hl: "a1 a2 a3 a4" }] },
      { title: "개발팀 → DB", text: "개발팀(10.1.10.x)이 DB 5432로 접속: <b>10번 규칙에 일치 → 허용</b>. 아래 규칙은 보지 않아요.",
        do: [{ hl: "a1" }, { move: { path: "dev r db", label: "→ :5432 ✓", color: "green" } }] },
      { title: "영업팀 → DB", text: "영업팀(10.1.20.x)이 DB 접속: 10번 불일치 → <b>20번 'any → DB 거부'에 일치 → 차단</b>.",
        do: [{ hl: "a2" }, { move: { path: "sales r", label: "→ :5432 ✕", color: "red" } }] },
      { title: "영업팀 → 사내 웹", text: "영업팀이 사내 웹 443 접속: 10·20번 불일치 → <b>30번(10.1.0.0/16 → 웹 허용)에 일치 → 허용</b>.",
        do: [{ hl: "a3" }, { move: { path: "sales r web", label: "→ :443 ✓", color: "green" } }] },
      { title: "게스트 → 사내 웹", text: "게스트(10.1.99.x)도 10.1.0.0/16 범위에 <b>포함</b>되므로 30번에 일치 → <b>의도와 달리 허용</b>돼요! 게스트를 막으려면 30번 <b>위에</b> 'deny 10.1.99.0/24' 규칙을 넣어야 해요. 순서가 중요한 이유예요.",
        do: [{ hl: "a3" }, { move: { path: "guest r web", label: "허용돼 버림 😱", color: "orange" } }, { note: { id: "n1", x: 420, y: 205, text: "구체적인 규칙을 위에!", color: "orange" } }] },
      { title: "아무것도 안 맞으면", text: "어떤 규칙에도 맞지 않는 패킷(예: 게스트 → DB 22번)은 맨 끝의 <b>암묵적 거부</b>로 버려져요. 그래서 허용 규칙을 빠뜨리면 통신이 안 돼요.",
        do: [{ clearNotes: true }, { hl: "a4" }, { move: { path: "guest r", label: "→ :22 ✕", color: "gray" } }] },
    ],
    explain: [
      "<b>ACL(Access Control List)</b>은 라우터·L3 스위치·방화벽에 거는 <b>순서가 있는 허용(permit)/거부(deny) 규칙 목록</b>이에요. 인터페이스의 <b>인바운드</b>(들어올 때) 또는 <b>아웃바운드</b>(나갈 때)에 적용해요.",
      "규칙 평가 원칙: ① <b>위에서부터 순서대로</b> ② <b>처음 일치하는 규칙</b>에서 결정하고 멈춤 ③ 아무것도 안 맞으면 <b>암묵적 거부(implicit deny)</b>. 그래서 <b>구체적인 규칙을 위에</b>, 넓은 규칙을 아래에 둬요.",
      "종류: <b>표준 ACL</b>(출발지 IP만 비교, Cisco 1~99번), <b>확장 ACL</b>(출발지·목적지 IP, 프로토콜, 포트까지 비교, 100~199번), <b>이름 기반 ACL</b>. Cisco 장비에서는 서브넷을 <b>와일드카드 마스크</b>(서브넷 마스크를 뒤집은 것, /24 → 0.0.0.255)로 써요.",
    ],
    points: [
      "ACL = <b>순서 있는</b> permit/deny 목록",
      "<b>첫 번째 일치</b>에서 결정, 이후 규칙은 무시",
      "끝에는 보이지 않는 <b>deny any</b>",
      "<b>구체적인 규칙을 위로</b>, 넓은 규칙은 아래로",
    ],
    practice: [
      { tag: "AWS", text: "NACL이 바로 ACL이에요. 규칙 번호(100, 200…) 순서로 평가하고 첫 일치에서 멈추며, 맨 끝에 '*' 거부 규칙이 있어요. 번호를 100 단위로 띄워 두면 나중에 사이에 규칙을 끼워 넣기 쉬워요." },
      { tag: "Nginx", text: "Nginx의 allow 10.1.10.0/24; deny all; 도 위에서부터 첫 일치로 동작하는 ACL이에요. /admin 경로를 사내 IP에서만 열 때 자주 써요(프록시 뒤라면 real_ip 설정 필수)." },
    ],
    tables: [{
      title: "ACL 종류 (Cisco 기준)",
      head: ["종류", "비교 항목", "번호", "권장 위치"],
      rows: [
        ["표준 ACL", "출발지 IP", "1~99, 1300~1999", "목적지에 가깝게"],
        ["확장 ACL", "출발지·목적지 IP, 프로토콜, 포트", "100~199, 2000~2699", "출발지에 가깝게"],
        ["이름 기반 ACL", "표준/확장과 같음", "이름 사용", "용도에 따라"],
      ],
    }, {
      title: "와일드카드 마스크",
      head: ["CIDR", "서브넷 마스크", "와일드카드 마스크"],
      rows: [["/24", "255.255.255.0", "0.0.0.255"], ["/16", "255.255.0.0", "0.0.255.255"], ["/32 (호스트 1개)", "255.255.255.255", "0.0.0.0 (host)"]],
    }],
    terms: [
      ["ACL", "Access Control List. 허용/거부 규칙 목록"],
      ["암묵적 거부", "목록 끝에 숨어 있는 '나머지 모두 거부'"],
      ["인바운드 / 아웃바운드", "인터페이스로 들어올 때 / 나갈 때 적용"],
      ["와일드카드 마스크", "서브넷 마스크의 비트를 뒤집은 값 (Cisco ACL용)"],
    ],
  },
];
