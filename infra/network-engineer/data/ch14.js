/* 챕터 14. 트러블슈팅·모니터링 (1) */
window.BOOK.chapters.find((c) => c.id === "ch14").concepts = [
  /* ---------- 14-1 트러블슈팅 방법론 ---------- */
  {
    id: "methodology", file: "ch14/01-methodology.html",
    title: "트러블슈팅 방법론",
    summary: "감으로 이것저것 바꾸지 않는다. 증상을 정의하고, 층을 따라 범위를 좁히고, 한 번에 하나만 바꾸고, 기록한다",
    analogy: {
      icon: "🩺", title: "의사의 진찰",
      text: [
        "좋은 의사는 \"배가 아파요\"라는 말에 바로 수술하지 않아요. <b>언제부터, 어디가, 어떻게</b> 아픈지 묻고(증상 정의), 체온·혈압부터 재고(기본 검사), 원인을 <b>하나씩 배제</b>해요.",
        "약은 <b>한 번에 하나</b>만 바꿔야 무엇이 효과였는지 알 수 있고, 진료 기록을 남겨야 다음 의사가 이어서 볼 수 있어요.",
      ],
    },
    scene: {
      nodes: [
        { id: "l7", kind: "box", label: "7 응용 — HTTP 응답 코드, 앱 로그", x: 230, y: 15, w: 340, h: 36, color: "purple" },
        { id: "l4", kind: "box", label: "4 전송 — 포트 열림? 방화벽?", x: 230, y: 63, w: 340, h: 36, color: "blue" },
        { id: "ld", kind: "box", label: "DNS — 이름이 IP로 바뀌나?", x: 230, y: 111, w: 340, h: 36, color: "blue" },
        { id: "l3", kind: "box", label: "3 네트워크 — IP·게이트웨이·ping", x: 230, y: 159, w: 340, h: 36, color: "green" },
        { id: "l2", kind: "box", label: "2 데이터링크 — 링크 up? VLAN?", x: 230, y: 207, w: 340, h: 36, color: "orange" },
        { id: "l1", kind: "box", label: "1 물리 — 케이블·전원·LED", x: 230, y: 255, w: 340, h: 36, color: "gray" },
        { id: "u", icon: "😩", label: "\"사이트가 안 열려요\"", x: 90, y: 160, size: 52 },
      ],
      links: [],
    },
    steps: [
      { title: "1. 증상을 정확히 정의", text: "\"인터넷이 안 돼요\"는 증상이 아니에요. <b>누가(한 명? 전원?), 무엇이(특정 사이트? 전부?), 언제부터, 무엇이 바뀌었나</b>를 확인해요. 장애의 상당수는 <b>최근 변경</b>에서 시작돼요.",
        do: [{ hl: "u" }, { note: { id: "n1", x: 690, y: 60, text: "누가 · 무엇이\n언제부터 · 무엇이 바뀌었나", color: "orange" } }] },
      { title: "2. 아래에서 위로 (Bottom-Up)", text: "<b>1층(케이블·LED)부터</b> 하나씩 올라가며 확인해요. 확실하지만 시간이 걸려요. 물리적 변화(이사, 공사)가 있었거나 원인을 전혀 모를 때 써요.",
        do: [{ clearNotes: true }, { hl: "l1" }, { note: { id: "n2", x: 680, y: 260, text: "↑ 물리부터 차례로", color: "gray" } }] },
      { title: "3. 위에서 아래로 (Top-Down)", text: "<b>앱 쪽(HTTP 응답, 로그)부터</b> 내려가요. 다른 앱은 되는데 이 앱만 안 된다면 위층 문제일 가능성이 높아요. 개발자에게 익숙한 방식이에요.",
        do: [{ clearNotes: true }, { hl: "l7" }, { note: { id: "n3", x: 680, y: 20, text: "↓ 앱부터 차례로", color: "purple" } }] },
      { title: "4. 가운데부터 (Divide & Conquer)", text: "가장 효율적인 건 <b>3층 ping부터</b> 해 보는 거예요. <b>성공하면 위쪽</b>(DNS·포트·앱), <b>실패하면 아래쪽</b>(IP·게이트웨이·링크·케이블)으로 범위를 반씩 줄여요.",
        do: [{ clearNotes: true }, { hl: "l3" }, { note: { id: "n4", x: 680, y: 150, text: "ping 성공 → 위로\nping 실패 → 아래로", color: "green" } }] },
      { title: "5. 가설 → 하나만 변경 → 검증 → 기록", text: "가설을 세우고, <b>한 번에 하나만</b> 바꾸고, 결과를 확인해요. 효과가 없으면 <b>되돌려요</b>. 마지막으로 원인·조치·재발 방지책을 기록해요(포스트모템).",
        do: [{ clearNotes: true }, { hl: "l7 l4 ld l3 l2 l1" }, { note: { id: "n5", x: 400, y: 305, text: "가설 · 하나만 변경 · 검증 · 되돌리기 · 기록", color: "blue" } }] },
    ],
    explain: [
      "<b>트러블슈팅(Troubleshooting)</b>은 장애의 원인을 찾아 해결하는 체계적인 과정이에요. 일반적인 절차(CompTIA Network+ 기준): ① 문제 파악(증상 수집, 사용자 질문, 최근 변경 확인, 재현) ② 원인 가설 수립 ③ 가설 검증 ④ 해결 계획 수립과 영향 평가 ⑤ 조치 실행 또는 상위 전달 ⑥ 전체 기능 확인과 예방 조치 ⑦ 결과·원인·조치 문서화.",
      "<b>트러블슈팅 방법론(Troubleshooting Methodologies)</b>: <b>Bottom-Up</b>(물리층부터, 확실하지만 느림), <b>Top-Down</b>(응용층부터, 앱 하나만 문제일 때), <b>Divide & Conquer</b>(중간층, 보통 ping부터 시작해 반씩 좁힘), <b>Follow the Path</b>(출발지에서 목적지까지 경로를 따라 장비별로 확인), <b>Swap Components</b>(의심 부품을 정상품으로 교체), <b>Compare Configurations</b>(정상 장비와 설정 비교).",
      "좋은 습관: 원인을 모르면 <b>범위(scope)</b>부터 정의(한 명·한 층·전사·특정 서비스), <b>정상 기준선(baseline)</b>을 평소에 알아 두기, 변경 전 백업과 롤백 계획, 동시에 여러 개를 바꾸지 않기, 타임라인 기록. 장애 후에는 책임 추궁 없는 <b>포스트모템</b>으로 재발 방지책을 남겨요.",
    ],
    points: [
      "먼저 <b>증상과 범위</b>: 누가·무엇이·언제부터·<b>무엇이 바뀌었나</b>",
      "<b>Bottom-Up · Top-Down · Divide & Conquer(ping부터)</b>",
      "<b>한 번에 하나만</b> 바꾸고 효과 없으면 되돌린다",
      "끝나면 <b>문서화와 포스트모템</b>",
    ],
    practice: [
      { tag: "개발", text: "\"API가 안 돼요\"라는 문의가 오면: 1) 다른 API는 되나(범위) 2) 브라우저 DevTools의 상태 코드(4xx는 요청 쪽, 5xx는 서버 쪽, 응답 없음은 네트워크 쪽) 3) 서버에서 curl localhost로 직접 호출 4) 프록시·LB 로그 순으로 좁혀 가요." },
      { tag: "PM", text: "장애 보고서(障害報告書) 템플릿에 '발생 일시 / 영향 범위 / 타임라인 / 원인 / 임시 조치 / 영구 대책 / 재발 방지책'을 고정해 두면, 일본 고객사 보고에도 바로 쓸 수 있어요." },
    ],
    tables: [{
      title: "트러블슈팅 접근 방식",
      head: ["방식", "시작점", "적합한 상황"],
      rows: [
        ["Bottom-Up", "1층 (케이블·LED)", "물리적 변경 후, 원인을 전혀 모를 때"],
        ["Top-Down", "7층 (앱·응답)", "특정 앱만 문제일 때"],
        ["Divide & Conquer", "3층 (ping)", "대부분의 경우 (가장 효율적)"],
        ["Follow the Path", "출발지 → 목적지 장비별", "경로상 어디서 끊기는지 찾을 때"],
        ["Compare Configs", "정상 장비와 비교", "같은 구성인데 하나만 이상할 때"],
      ],
    }],
    terms: [
      ["트러블슈팅", "장애 원인을 체계적으로 찾아 해결하는 과정"],
      ["범위 (Scope)", "문제가 영향을 미치는 대상의 범위"],
      ["기준선 (Baseline)", "정상 상태의 지표 값"],
      ["포스트모템", "장애 후 원인·대응·재발 방지를 정리하는 회고"],
    ],
  },

  /* ---------- 14-2 흔한 네트워크 문제 ---------- */
  {
    id: "common-issues", file: "ch14/02-common-issues.html",
    title: "흔한 네트워크 문제",
    summary: "\"인터넷이 안 돼요\"의 대부분은 몇 가지 패턴이다. 증상을 보고 의심할 곳을 바로 떠올리는 연습",
    analogy: {
      icon: "🚗", title: "자동차가 안 움직일 때 확인할 것",
      text: [
        "차가 안 움직이면 정비사는 먼저 <b>연료·배터리·타이어</b>를 봐요. 엔진을 분해하는 건 마지막이에요.",
        "네트워크도 <b>케이블·IP·게이트웨이·DNS·포트</b> 같은 '연료와 배터리'가 대부분의 원인이에요.",
      ],
    },
    scene: {
      nodes: [
        { id: "pc", icon: "💻", label: "내 PC", x: 80, y: 175, size: 52 },
        { id: "sw", icon: "🔌", label: "스위치", x: 230, y: 175, size: 46 },
        { id: "gw", icon: "📡", label: "게이트웨이", x: 380, y: 175, size: 46 },
        { id: "dns", icon: "📖", label: "DNS 서버", x: 530, y: 60, size: 44 },
        { id: "fw", icon: "🧱", label: "방화벽", x: 530, y: 175, size: 44 },
        { id: "srv", icon: "🖥️", label: "웹 서버", x: 700, y: 175, size: 50 },
      ],
      links: [{ id: "a", from: "pc", to: "sw" }, { id: "b", from: "sw", to: "gw" }, { id: "c", from: "gw", to: "fw" }, { id: "d", from: "fw", to: "srv" }, { id: "e", from: "gw", to: "dns" }],
    },
    steps: [
      { title: "IP를 못 받음: 169.254.x.x", text: "PC의 IP가 <b>169.254.x.x</b>(APIPA)라면 DHCP 서버에서 주소를 못 받은 거예요. 케이블·무선 연결, 스위치 포트 VLAN, DHCP 서버 상태(주소 풀 고갈)를 의심해요.",
        do: [{ hl: "pc" }, { sub: { pc: "169.254.12.3 ⚠️" } }, { move: { path: "pc sw", label: "DHCP Discover…", color: "red" } }] },
      { title: "게이트웨이 문제", text: "사내 서버는 되는데 인터넷만 안 되면 <b>기본 게이트웨이</b> 설정·장애를 봐요. <b>IP 충돌</b>(같은 IP를 두 기기가 사용)이 생기면 연결이 들쭉날쭉해져요.",
        do: [{ sub: { pc: "10.0.0.5" } }, { hl: "gw" }, { move: { path: "pc sw gw", label: "게이트웨이 응답 없음", color: "red" } }] },
      { title: "DNS 문제", text: "<b>IP로는 되는데 이름으로는 안 된다</b>면 DNS 문제예요(ping 8.8.8.8 성공, ping google.com 실패). DNS 서버 주소, 캐시에 남은 옛 레코드(TTL), 사내 전용 도메인 설정을 봐요.",
        do: [{ hl: "dns" }, { move: { path: "pc sw gw dns", label: "google.com ?", color: "red" } }] },
      { title: "방화벽·포트 문제", text: "<b>ping은 되는데 웹·DB 접속이 안 되면</b> 포트가 막혔거나 서비스가 안 떠 있어요. 보안 그룹, OS 방화벽, 앱이 127.0.0.1에만 바인딩됐는지 확인해요. <b>Connection refused</b>(포트 닫힘)와 <b>timeout</b>(중간에서 버림)을 구분하면 원인이 빨리 보여요.",
        do: [{ hl: "fw" }, { move: { path: "pc sw gw fw", label: ":5432 timeout", color: "red" } }] },
      { title: "느림: 대역폭·지연·손실·MTU", text: "느리면 <b>링크 사용률(혼잡), 패킷 손실, 듀플렉스 불일치, 무선 간섭, MTU</b>(VPN 경유 시 큰 패킷만 멈춤)를 의심해요. '느리다'는 숫자로 측정해야 해결할 수 있어요.",
        do: [{ hl: "srv" }, { move: { path: "pc sw gw fw srv", label: "느림 🐢", color: "orange", dur: 3500 } }] },
    ],
    explain: [
      "<b>흔한 네트워크 문제(Common Network Issues)</b>: ① <b>물리</b>: 케이블 불량·빠짐, 포트 고장, 듀플렉스·속도 불일치 ② <b>주소</b>: DHCP 실패(APIPA 169.254.x.x), <b>IP 충돌</b>, 잘못된 서브넷 마스크·게이트웨이 ③ <b>DNS</b>: 잘못된 DNS 서버, 레코드 오류, 캐시·TTL ④ <b>방화벽·ACL·보안 그룹</b> 차단 ⑤ <b>라우팅</b>: 경로 없음, 비대칭 경로, 라우팅 루프 ⑥ <b>2층</b>: VLAN 오배정, 브로드캐스트 스톰(STP) ⑦ <b>성능</b>: 혼잡, 패킷 손실, 지터, MTU/MSS ⑧ <b>무선</b>: 간섭, 약한 신호, 채널 겹침 ⑨ <b>인증서·시간</b>: TLS 인증서 만료, NTP 어긋남.",
      "에러 메시지가 힌트예요: <b>Connection refused</b> = 목적지까지 갔지만 그 포트에 프로그램이 없음(또는 RST로 거부) / <b>Connection timed out</b> = 응답이 아예 없음(방화벽이 조용히 버리거나 경로 문제) / <b>Name or service not known</b>(NXDOMAIN) = DNS / <b>No route to host</b> = 라우팅·ARP 실패 / <b>certificate has expired</b> = TLS.",
      "증상별 첫 확인: 한 명만 → 그 PC(IP·케이블·무선) / 한 층·한 VLAN → 스위치·DHCP / 전사 → 게이트웨이·인터넷 회선·DNS / 특정 서비스만 → 서버·방화벽·앱 / 가끔·특정 시간 → 혼잡·예약 작업·DHCP 임대 만료.",
    ],
    points: [
      "<b>169.254.x.x</b> = DHCP 실패",
      "IP는 되고 이름은 안 됨 = <b>DNS</b>",
      "ping은 되고 서비스는 안 됨 = <b>포트·방화벽·앱</b>",
      "<b>refused</b>(포트에 아무도 없음) vs <b>timeout</b>(중간에서 버림)",
      "느림 = 혼잡·손실·간섭·<b>MTU</b>를 숫자로 측정",
    ],
    practice: [
      { tag: "Django", text: "Docker로 띄운 Django에 접속이 안 될 때 흔한 원인: runserver가 127.0.0.1:8000에만 바인딩(→ 0.0.0.0:8000), ALLOWED_HOSTS 누락(400 Bad Request), 컨테이너 포트 매핑 누락. 각각 증상이 달라서 에러 메시지를 정확히 보는 게 중요해요." },
      { tag: "AWS", text: "EC2 접속이 timeout이면 보안 그룹·NACL·라우트(IGW)·공인 IP를, refused면 인스턴스 안의 서비스(sshd·nginx)가 떠 있는지를 먼저 봐요." },
    ],
    tables: [{
      title: "증상 → 의심할 곳",
      head: ["증상", "의심할 곳", "확인 명령"],
      rows: [
        ["IP가 169.254.x.x", "DHCP, 케이블, VLAN", "ipconfig /all, ip a"],
        ["사내는 되고 인터넷만 안 됨", "게이트웨이, NAT, 회선", "ping 게이트웨이, traceroute"],
        ["IP는 되고 도메인은 안 됨", "DNS", "nslookup, dig"],
        ["ping은 되고 웹·DB는 안 됨", "방화벽, 포트, 서비스", "Test-NetConnection, nc, ss"],
        ["Connection refused", "서비스 미기동, 바인딩 주소", "ss -tlnp"],
        ["Connection timed out", "방화벽 드롭, 라우팅", "traceroute, 보안 그룹"],
        ["가끔 끊김·느림", "손실, 혼잡, 간섭, IP 충돌", "ping -t, mtr, arp -a"],
        ["큰 파일·특정 페이지만 멈춤", "MTU / MSS (VPN)", "ping -f -l 1400 (Windows)"],
      ],
    }],
    terms: [
      ["APIPA", "DHCP 실패 시 자동으로 붙는 169.254.x.x 주소"],
      ["IP 충돌", "같은 IP를 두 기기가 쓰는 상태"],
      ["Connection refused", "목적지 포트에서 연결을 거부(RST)"],
      ["Connection timed out", "응답이 없어 연결 시도가 시간 초과"],
      ["듀플렉스 불일치", "양쪽의 전이중·반이중 설정이 달라 성능이 떨어지는 상태"],
    ],
  },

  /* ---------- 14-3 ipconfig · ping · traceroute ---------- */
  {
    id: "ping-trace", file: "ch14/03-ping-trace.html",
    title: "기본 진단 명령어 ① ipconfig/ifconfig · ping · traceroute",
    summary: "내 주소 확인 → 상대가 살아 있나 → 어디까지 가나. 장애 대응의 첫 세 걸음",
    analogy: {
      icon: "📍", title: "길 잃었을 때",
      text: [
        "먼저 <b>내가 어디 있는지</b> 지도 앱으로 확인하고(ipconfig), 친구에게 <b>\"들려?\"</b>라고 외쳐 보고(ping), 친구까지 가는 길에 <b>어느 정류장까지 갔는지</b> 하나씩 확인해요(traceroute).",
      ],
    },
    scene: {
      nodes: [
        { id: "pc", icon: "💻", label: "내 PC", x: 70, y: 175, size: 52, sub: "10.0.0.5/24" },
        { id: "r1", icon: "📡", label: "게이트웨이", x: 230, y: 175, size: 46, sub: "10.0.0.1" },
        { id: "r2", icon: "🔀", label: "ISP 라우터", x: 390, y: 175, size: 46 },
        { id: "r3", icon: "🔀", label: "백본 라우터", x: 550, y: 175, size: 46 },
        { id: "srv", icon: "🖥️", label: "example.com", x: 710, y: 175, size: 50 },
        { id: "cfg", kind: "box", label: "IP 10.0.0.5 · 마스크 /24 · GW 10.0.0.1 · DNS 8.8.8.8", x: 20, y: 20, w: 420, h: 36, color: "gray", hidden: true },
      ],
      links: [{ from: "pc", to: "r1" }, { from: "r1", to: "r2" }, { from: "r2", to: "r3" }, { from: "r3", to: "srv" }],
    },
    steps: [
      { title: "ipconfig / ifconfig / ip a: 내 설정 확인", text: "Windows <code>ipconfig /all</code>, Mac <code>ifconfig</code>, Linux <code>ip a</code>로 <b>IP·서브넷 마스크·게이트웨이·DNS</b>를 확인해요. 여기서 169.254나 잘못된 게이트웨이가 보이면 더 볼 필요가 없어요.",
        do: [{ show: "cfg" }, { hl: "pc cfg" }] },
      { title: "ping: 살아 있나?", text: "<code>ping</code>은 ICMP Echo Request를 보내고 Reply를 기다려요. <b>응답 시간(RTT)·손실률</b>을 보여 줘요. 먼저 <b>게이트웨이</b>, 다음 <b>8.8.8.8</b>, 마지막으로 <b>도메인 이름</b> 순서로 ping하면 문제 위치가 좁혀져요.",
        do: [{ move: [{ path: "pc r1", label: "Echo Request", color: "blue" }, { path: "r1 pc", label: "Reply 1ms", color: "green", delay: 900 }] }] },
      { title: "ping이 실패해도 서버가 죽은 건 아니다", text: "방화벽·보안 그룹이 <b>ICMP를 막아 두는 경우</b>가 많아요(AWS에서 새로 만든 보안 그룹은 ICMP를 허용하지 않아요). ping 실패 = 장애로 단정하지 말고 TCP 포트 확인과 함께 판단해요.",
        do: [{ move: { path: "pc r1 r2 r3 srv", label: "ICMP ✕ (차단)", color: "orange" } }, { note: { id: "n1", x: 560, y: 260, text: "ping 실패 ≠ 서버 다운", color: "orange" } }] },
      { title: "traceroute / tracert: 어디까지 갔나", text: "TTL을 1, 2, 3…으로 늘리며 보내서 각 라우터가 돌려주는 <b>Time Exceeded</b>로 경로를 한 칸씩 보여 줘요(챕터 5). 응답이 끊기는 지점 근처가 의심 구간이에요.",
        do: [{ clearNotes: true }, { move: [{ path: "pc r1", label: "TTL=1", color: "purple" }, { path: "pc r1 r2", label: "TTL=2", color: "purple", delay: 700 }, { path: "pc r1 r2 r3", label: "TTL=3", color: "purple", delay: 1400 }] }] },
      { title: "* * * 의 의미", text: "중간에 <code>* * *</code>가 나와도 <b>그 라우터가 응답을 안 할 뿐</b> 다음 홉으로는 잘 가는 경우가 흔해요. 마지막까지 *만 이어지면 그 근처가 막힌 거예요. <code>mtr</code>(Windows는 pathping)은 ping과 traceroute를 합쳐 홉별 손실률을 보여 줘요.",
        do: [{ sub: { r2: "* * * (응답 안 함)" } }, { move: { path: "pc r1 r2 r3 srv", label: "목적지 도달 ✓", color: "green" } }] },
    ],
    explain: [
      "<b>ipconfig / ifconfig</b>: 인터페이스의 IP 설정을 확인하는 명령. Windows <code>ipconfig</code>(<code>/all</code> 상세, <code>/release</code>·<code>/renew</code> DHCP 재요청, <code>/flushdns</code> DNS 캐시 삭제), macOS·구형 Linux <code>ifconfig</code>, 현대 Linux <code>ip addr</code>·<code>ip route</code>. 확인 순서: IP가 있는가 → 서브넷이 맞는가 → 게이트웨이·DNS가 맞는가.",
      "<b>ping</b>: ICMP Echo로 도달성과 RTT·손실을 측정해요. 옵션: Linux <code>-c 4</code>(횟수), Windows <code>-t</code>(계속), <code>-n</code>(횟수), MTU 확인은 Windows <code>ping -f -l 1472</code>, Linux <code>ping -M do -s 1472</code>(조각화 금지 + 크기 지정). 순서: 자기 자신(127.0.0.1) → 게이트웨이 → 외부 IP(8.8.8.8) → 도메인.",
      "<b>traceroute / tracert</b>: TTL을 늘려 가며 경로상의 각 홉과 지연을 표시해요. Linux·macOS <code>traceroute</code>(기본 UDP, <code>-I</code> ICMP, <code>-T</code> TCP), Windows <code>tracert</code>(ICMP). 방화벽이 ICMP·UDP를 막으면 <code>tcptraceroute</code>·<code>traceroute -T -p 443</code>이 유용해요. 홉 지연이 갑자기 커지고 이후에도 계속 크면 그 구간의 지연이에요.",
    ],
    points: [
      "<b>ipconfig/ifconfig/ip a</b>: IP·마스크·게이트웨이·DNS부터",
      "<b>ping 순서</b>: 게이트웨이 → 8.8.8.8 → 도메인",
      "ping 실패 ≠ 서버 다운 (<b>ICMP 차단</b> 흔함)",
      "<b>traceroute</b> = TTL로 홉별 경로, 중간 *는 흔함, <b>mtr</b>로 손실까지",
    ],
    practice: [
      { tag: "Windows", text: "IP 문제 기본 세트: <code>ipconfig /all</code> → <code>ipconfig /release</code> → <code>ipconfig /renew</code> → <code>ipconfig /flushdns</code>. 사내 헬프데스크에서 가장 많이 쓰는 4줄이에요." },
      { tag: "AWS", text: "EC2에 ping이 안 되는 건 정상일 수 있어요. 보안 그룹에 ICMP(Echo Request)를 허용해야 해요. 서비스 확인은 ping 대신 nc -zv 호스트 443이나 curl로 해요." },
    ],
    tables: [{
      title: "OS별 명령어",
      head: ["목적", "Windows", "macOS", "Linux"],
      rows: [
        ["IP 설정 확인", "ipconfig /all", "ifconfig", "ip a"],
        ["라우팅 테이블", "route print", "netstat -rn", "ip r"],
        ["도달 확인", "ping -n 4", "ping -c 4", "ping -c 4"],
        ["경로 추적", "tracert", "traceroute", "traceroute / mtr"],
        ["경로 + 손실", "pathping", "mtr (설치)", "mtr"],
        ["DNS 캐시 삭제", "ipconfig /flushdns", "sudo dscacheutil -flushcache", "resolvectl flush-caches"],
      ],
    }],
    terms: [
      ["ICMP Echo", "ping이 사용하는 요청·응답 메시지"],
      ["RTT", "Round Trip Time. 왕복 시간"],
      ["TTL", "패킷이 지날 수 있는 최대 라우터 수"],
      ["홉 (Hop)", "경로상의 라우터 하나를 지나는 단위"],
      ["mtr", "ping + traceroute를 합친 실시간 경로 진단 도구"],
    ],
  },

  /* ---------- 14-4 nslookup · netstat · speedtest ---------- */
  {
    id: "dns-port-speed", file: "ch14/04-dns-port-speed.html",
    title: "기본 진단 명령어 ② nslookup · netstat · speedtest",
    summary: "이름이 제대로 풀리나(DNS), 포트가 열려 있고 누가 연결 중인가(netstat), 회선은 얼마나 나오나(speedtest)",
    analogy: {
      icon: "🔍", title: "전화번호부 · 교환대 · 수도 수압",
      text: [
        "<b>nslookup</b>은 전화번호부에서 번호를 찾아보는 것, <b>netstat</b>은 우리 회사 교환대에서 <b>어떤 내선이 통화 중이고 어떤 내선이 대기 중인지</b> 보는 것이에요.",
        "<b>speedtest</b>는 수도꼭지를 틀어 <b>실제 수압</b>을 재 보는 것이에요. 계약서에 적힌 수압(회선 속도)과 다를 수 있죠.",
      ],
    },
    scene: {
      nodes: [
        { id: "pc", icon: "💻", label: "내 PC / 서버", x: 100, y: 175, size: 56 },
        { id: "dns", icon: "📖", label: "DNS 서버", x: 420, y: 55, size: 48 },
        { id: "ports", kind: "box", label: "LISTEN :443 nginx · :8000 gunicorn · ESTAB 37개", x: 200, y: 285, w: 400, h: 36, color: "blue", hidden: true },
        { id: "st", icon: "🏎️", label: "speedtest 서버", x: 700, y: 175, size: 50 },
      ],
      links: [{ from: "pc", to: "dns", dashed: true }, { from: "pc", to: "st", dashed: true }],
    },
    steps: [
      { title: "nslookup: 이름 → IP 확인", text: "<code>nslookup example.com</code>은 지금 쓰는 DNS 서버에 물어 IP를 보여 줘요. <code>nslookup example.com 8.8.8.8</code>처럼 <b>DNS 서버를 바꿔서</b> 물어보면 사내 DNS 문제인지 바로 알 수 있어요.",
        do: [{ move: [{ path: "pc dns", label: "example.com ?", color: "blue" }, { path: "dns pc", label: "93.184.216.34", color: "green", delay: 1200 }] }] },
      { title: "레코드 종류와 dig", text: "<code>nslookup -type=MX</code>·<code>-type=TXT</code>로 메일·인증 레코드를 확인해요. Linux·Mac에서는 <b>dig</b>가 더 자세해요(<code>dig +short</code>, <code>dig +trace</code>로 루트부터 추적, TTL 표시).",
        do: [{ note: { id: "n1", x: 620, y: 105, text: "A · AAAA · CNAME · MX · TXT", color: "blue" } }] },
      { title: "netstat / ss: 포트와 연결", text: "<code>netstat -ano</code>(Windows), <code>ss -tlnp</code>(Linux)로 <b>LISTEN 중인 포트</b>와 프로세스, <b>연결 상태</b>(ESTABLISHED, TIME_WAIT, CLOSE_WAIT)를 봐요. \"서버가 정말 떠 있나, 어느 주소에 바인딩됐나\"를 확인하는 첫 명령이에요.",
        do: [{ clearNotes: true }, { show: "ports" }, { hl: "ports" }] },
      { title: "연결 상태로 문제 읽기", text: "<b>CLOSE_WAIT가 계속 쌓이면</b> 앱이 연결을 안 닫는 버그, <b>TIME_WAIT가 폭증</b>하면 연결을 너무 자주 새로 맺는 것(커넥션 풀 필요), <b>SYN_SENT에 멈춤</b>은 상대가 응답 없음(방화벽)이에요.",
        do: [{ note: { id: "n2", x: 400, y: 200, text: "CLOSE_WAIT 누적 = 앱이 연결을 안 닫음", color: "orange" } }] },
      { title: "speedtest: 실제 속도 측정", text: "<b>speedtest</b>(Ookla CLI, fast.com 등)는 가까운 측정 서버와 <b>다운로드·업로드·지연·지터</b>를 재요. 결과는 측정 서버까지의 구간만 의미해요. 서버 간 측정에는 <b>iperf3</b>를 써요.",
        do: [{ clearNotes: true }, { move: [{ path: "pc st", label: "⬇ 412Mbps", color: "green" }, { path: "st pc", label: "⬆ 95Mbps · 8ms", color: "blue", delay: 1000 }] }] },
    ],
    explain: [
      "<b>nslookup</b>: DNS 조회 도구(Windows·Mac·Linux 공통). 사용법: <code>nslookup 도메인 [DNS서버]</code>, <code>-type=A/AAAA/MX/TXT/NS/CNAME</code>. 'Non-authoritative answer'는 캐시된 답이라는 뜻이에요. Linux·Mac에서는 <b>dig</b>(<code>dig 도메인 +short</code>, <code>@8.8.8.8</code>, <code>+trace</code>)가 표준이에요. 결과가 DNS 서버마다 다르면 전파 중이거나 사내 split-horizon DNS일 수 있어요.",
      "<b>netstat</b>: 연결·리스닝 포트·라우팅·인터페이스 통계를 보여 줘요. Windows <code>netstat -ano</code>(PID 포함) → <code>tasklist | findstr PID</code>로 프로세스 확인, <code>netstat -rn</code>(라우팅). Linux에서는 netstat이 지원 중단 추세라 <b>ss</b>(<code>ss -tlnp</code>, <code>ss -tan state established</code>)를 써요. 연결 상태: LISTEN, SYN_SENT, ESTABLISHED, FIN_WAIT, CLOSE_WAIT, TIME_WAIT.",
      "<b>speedtest</b>: 인터넷 회선의 실측 속도. 무선이 아니라 <b>유선</b>으로, 다른 트래픽이 없을 때, <b>여러 번·여러 서버</b>로 측정해야 의미가 있어요. 사내 구간·서버 간 대역폭은 <b>iperf3</b>(<code>iperf3 -s</code> / <code>iperf3 -c 서버</code>)로 측정해요. 속도뿐 아니라 <b>지연·지터·손실</b>이 화상 회의 품질을 좌우해요.",
    ],
    points: [
      "<b>nslookup 도메인 8.8.8.8</b>로 DNS 서버를 바꿔 비교",
      "Linux·Mac은 <b>dig</b> (+short, +trace)",
      "<b>netstat -ano / ss -tlnp</b>: 리스닝 포트·프로세스·연결 상태",
      "<b>speedtest</b> = 인터넷 실측, 내부 구간은 <b>iperf3</b>",
    ],
    practice: [
      { tag: "Windows", text: "\"8000번 포트가 이미 사용 중\" 에러가 나면 <code>netstat -ano | findstr :8000</code>으로 PID를 찾고 <code>tasklist | findstr PID</code>로 어떤 프로그램인지 확인하세요. 예전에 띄워 둔 runserver인 경우가 많아요." },
      { tag: "Django", text: "운영 서버에서 CLOSE_WAIT가 계속 쌓이면 외부 API를 requests로 부를 때 Session을 닫지 않거나 timeout이 없는 경우가 많아요. <code>requests.get(url, timeout=(3, 10))</code>처럼 타임아웃은 항상 지정하세요." },
    ],
    tables: [{
      title: "TCP 연결 상태 읽기",
      head: ["상태", "의미", "많이 보이면"],
      rows: [
        ["LISTEN", "연결을 기다리는 중", "정상 (서버 포트)"],
        ["ESTABLISHED", "연결되어 통신 중", "현재 동시 접속 수"],
        ["SYN_SENT", "연결 요청 후 응답 대기", "상대 방화벽·다운"],
        ["TIME_WAIT", "내가 먼저 닫은 뒤 잠시 대기", "연결 재사용 부족 (커넥션 풀)"],
        ["CLOSE_WAIT", "상대가 닫았는데 내가 아직 안 닫음", "앱의 연결 누수 버그"],
      ],
    }],
    terms: [
      ["nslookup / dig", "DNS 레코드를 조회하는 명령"],
      ["netstat / ss", "연결·포트·라우팅 상태를 보여 주는 명령"],
      ["iperf3", "두 지점 간 대역폭을 측정하는 도구"],
      ["지터 (Jitter)", "지연 시간의 흔들림"],
      ["CLOSE_WAIT", "상대가 연결을 닫았지만 내 쪽이 아직 닫지 않은 상태"],
    ],
  },
];
