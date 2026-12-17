/* 챕터 14. 트러블슈팅·모니터링 (2) */
window.BOOK.chapters.find((c) => c.id === "ch14").concepts.push(
  /* ---------- 14-5 패킷 분석 & Wireshark ---------- */
  {
    id: "wireshark", file: "ch14/05-wireshark.html",
    title: "패킷 분석과 Wireshark",
    summary: "추측을 멈추고 실제로 오간 패킷을 본다. 캡처 → 필터 → 흐름 따라가기",
    analogy: {
      icon: "📹", title: "블랙박스 영상 돌려 보기",
      text: [
        "사고가 났을 때 서로 말이 다르면 <b>블랙박스 영상</b>을 봐요. 누가 먼저 출발했는지, 몇 초에 무슨 일이 있었는지 <b>사실</b>이 남아 있어요.",
        "패킷 캡처는 네트워크의 블랙박스예요. \"서버가 응답을 안 줬다\" vs \"요청이 안 왔다\" 논쟁을 <b>증거</b>로 끝내요.",
      ],
    },
    scene: {
      nodes: [
        { id: "cl", icon: "💻", label: "클라이언트", x: 90, y: 110, size: 50, sub: "10.0.0.5" },
        { id: "sv", icon: "🖥️", label: "서버", x: 700, y: 110, size: 50, sub: "10.0.1.20:443" },
        { id: "ws", icon: "🦈", label: "Wireshark / tcpdump", x: 395, y: 290, size: 50 },
        { id: "f", kind: "box", label: "필터: tcp.port == 443 && ip.addr == 10.0.1.20", x: 190, y: 20, w: 420, h: 34, color: "purple", hidden: true },
      ],
      links: [{ from: "cl", to: "sv" }, { id: "cap", from: "ws", to: "cl", dashed: true, color: "blue", hidden: true }],
    },
    steps: [
      { title: "캡처: 어디서 볼 것인가", text: "문제 구간의 <b>양 끝</b>(클라이언트·서버)이나 중간(스위치 미러 포트, TAP)에서 캡처해요. 서버에서는 <code>tcpdump -i eth0 -w cap.pcap port 443</code>으로 파일을 떠서 Wireshark로 열어요.",
        do: [{ show: "cap" }, { hl: "ws" }] },
      { title: "필터로 필요한 것만", text: "캡처는 순식간에 수만 개가 쌓여요. <b>표시 필터</b>로 좁혀요: <code>ip.addr==10.0.1.20</code>, <code>tcp.port==443</code>, <code>dns</code>, <code>http.response.code>=500</code>, <code>tcp.analysis.retransmission</code>.",
        do: [{ show: "f" }, { hl: "f" }] },
      { title: "핸드셰이크 확인", text: "SYN → SYN-ACK → ACK가 정상인지 봐요. <b>SYN만 반복</b>되면 서버까지 못 가거나 응답이 막힌 것(방화벽), <b>SYN 후 RST</b>면 포트에 서비스가 없는 것이에요.",
        do: [{ move: [{ path: "cl sv", label: "SYN", color: "blue" }, { path: "cl sv", label: "SYN (재전송)", color: "orange", delay: 1200 }, { path: "cl sv", label: "SYN (재전송)", color: "red", delay: 2400 }] }] },
      { title: "재전송·지연 찾기", text: "<b>재전송·중복 ACK·윈도 0</b>이 많으면 손실·혼잡·수신 측 처리 지연이에요. 요청 시각과 응답 시각의 차이(<b>Time delta</b>)로 네트워크 지연인지 서버 처리 지연인지 구분해요.",
        do: [{ move: [{ path: "cl sv", label: "GET /api", color: "blue" }, { path: "sv cl", label: "응답 (2.8초 후)", color: "orange", delay: 1500 }] }, { note: { id: "n1", x: 395, y: 180, text: "요청~응답 2.8초 = 서버 처리가 느림", color: "orange" } }] },
      { title: "Follow Stream과 TLS", text: "<b>Follow TCP Stream</b>으로 한 연결의 대화를 처음부터 끝까지 이어 볼 수 있어요. HTTPS 내용은 암호화돼 보이지 않지만, <b>SNI·인증서·TLS 버전·핸드셰이크 실패</b>는 볼 수 있어요. 캡처 파일에는 민감 정보가 있을 수 있으니 취급에 주의해요.",
        do: [{ clearNotes: true }, { move: { path: "sv cl", label: "TLS Alert ✕", color: "red" } }] },
    ],
    explain: [
      "<b>패킷 분석(Packet Analysis)</b>은 실제로 오간 패킷을 캡처해 프로토콜 단위로 해석하는 작업이에요. 어디서 캡처하느냐가 중요해요: 클라이언트·서버 자체(tcpdump, Wireshark), 스위치 <b>SPAN(미러 포트)</b>, 네트워크 <b>TAP</b>, 클라우드의 <b>VPC Traffic Mirroring</b>. 양쪽에서 동시에 캡처하면 '보냈는데 안 왔다'를 증명할 수 있어요.",
      "<b>Wireshark</b>는 가장 널리 쓰이는 GUI 패킷 분석기예요. <b>캡처 필터</b>(BPF 문법, 캡처 시점에 거름: <code>host 10.0.1.20 and port 443</code>)와 <b>표시 필터</b>(보는 시점에 거름: <code>ip.addr == 10.0.1.20 && tcp.port == 443</code>)를 구분해요. 유용한 기능: Follow TCP/HTTP Stream, Statistics → Conversations·IO Graph, Expert Information(재전송·오류 요약), Coloring Rules. 명령줄 버전은 <b>tshark</b>예요.",
      "자주 보는 단서: SYN 재전송(경로·방화벽), RST(포트 닫힘·강제 종료), 중복 ACK·재전송(손실), Zero Window(수신 측 버퍼 가득), ICMP Fragmentation Needed(MTU), DNS 응답 지연·NXDOMAIN, TLS Alert(인증서·버전 불일치). HTTPS 복호화는 브라우저의 <code>SSLKEYLOGFILE</code> 환경 변수로 키를 남겨 Wireshark에 넣으면 가능해요(본인 PC에서만).",
    ],
    points: [
      "추측 대신 <b>증거</b>: 양 끝에서 캡처하면 책임 구간이 보인다",
      "서버는 <b>tcpdump -w</b>로 떠서 Wireshark로 분석",
      "<b>캡처 필터</b>(BPF) vs <b>표시 필터</b>(ip.addr==…)",
      "SYN 재전송 · RST · 재전송 · Zero Window · TLS Alert",
    ],
    practice: [
      { tag: "Docker", text: "컨테이너 간 통신을 보고 싶으면 <code>docker run --rm --net container:대상 nicolaka/netshoot tcpdump -i eth0 -w - port 5432 &gt; db.pcap</code>로 캡처해 Wireshark로 열어요. Django와 PostgreSQL 사이에 실제로 어떤 쿼리 지연이 있는지 보여요." },
      { tag: "개발", text: "브라우저 DevTools의 Network 탭은 '앱 관점의 패킷 분석'이에요. Timing 탭의 DNS Lookup · Initial connection · SSL · Waiting(TTFB)로 어느 단계가 느린지 먼저 보고, 그래도 모르면 Wireshark로 내려가세요." },
    ],
    tables: [{
      title: "자주 쓰는 Wireshark 표시 필터",
      head: ["필터", "의미"],
      rows: [
        ["ip.addr == 10.0.1.20", "해당 IP가 출발지 또는 목적지"],
        ["tcp.port == 443", "TCP 443 포트"],
        ["dns / http / tls", "프로토콜별"],
        ["tcp.flags.syn == 1 && tcp.flags.ack == 0", "SYN 패킷만 (연결 시도)"],
        ["tcp.flags.reset == 1", "RST 패킷 (거부·강제 종료)"],
        ["tcp.analysis.retransmission", "재전송 (손실 의심)"],
        ["http.response.code >= 500", "서버 오류 응답"],
        ["tls.handshake.extensions_server_name contains \"example\"", "SNI로 HTTPS 대상 찾기"],
      ],
    }],
    terms: [
      ["패킷 캡처 (pcap)", "네트워크 패킷을 파일로 기록한 것"],
      ["tcpdump", "명령줄 패킷 캡처 도구"],
      ["Wireshark", "GUI 패킷 분석 도구"],
      ["BPF", "캡처 필터 문법 (Berkeley Packet Filter)"],
      ["TAP", "회선 중간에서 트래픽을 복사하는 하드웨어 장치"],
      ["Zero Window", "수신 측 버퍼가 가득 차 더 받을 수 없다는 신호"],
    ],
  },

  /* ---------- 14-6 Nmap ---------- */
  {
    id: "nmap", file: "ch14/06-nmap.html",
    title: "Nmap (네트워크 스캐너)",
    summary: "어떤 호스트가 살아 있고, 어떤 포트가 열려 있고, 무슨 서비스가 돌고 있나. 내 네트워크를 공격자보다 먼저 점검한다",
    analogy: {
      icon: "🏘️", title: "건물 순찰",
      text: [
        "경비원이 건물을 돌며 <b>어느 집에 사람이 있는지</b>(호스트 탐색), <b>어느 창문·문이 열려 있는지</b>(포트 스캔), <b>그 문 안이 가게인지 창고인지</b>(서비스 탐지) 확인해요.",
        "도둑도 똑같이 돌아봐요(챕터 10의 정찰). 그래서 <b>우리가 먼저</b> 순찰하는 거예요. 단, <b>남의 건물</b>을 허락 없이 순찰하면 안 돼요.",
      ],
    },
    scene: {
      nodes: [
        { id: "nm", icon: "🔭", label: "nmap", x: 90, y: 175, size: 56 },
        { id: "h1", icon: "🖥️", label: "10.0.0.10", x: 560, y: 45, size: 44, sub: "?" },
        { id: "h2", icon: "🖥️", label: "10.0.0.11", x: 560, y: 130, size: 44, sub: "?" },
        { id: "h3", icon: "🗄️", label: "10.0.0.12", x: 560, y: 215, size: 44, sub: "?" },
        { id: "h4", icon: "⬛", label: "10.0.0.13", x: 560, y: 295, size: 34, sub: "?" },
        { id: "auth", kind: "box", label: "⚠️ 허가받은 대상만 스캔", x: 20, y: 20, w: 220, h: 34, color: "red" },
      ],
      links: [{ from: "nm", to: "h1", dashed: true }, { from: "nm", to: "h2", dashed: true }, { from: "nm", to: "h3", dashed: true }, { from: "nm", to: "h4", dashed: true }],
    },
    steps: [
      { title: "호스트 탐색: 누가 살아 있나", text: "<code>nmap -sn 10.0.0.0/24</code>는 포트를 보지 않고 <b>살아 있는 호스트만</b> 찾아요(ping, ARP 등). 같은 LAN이면 ARP로 확실하게 찾아요.",
        do: [{ move: [{ path: "nm h1", label: "있나?", color: "blue" }, { path: "nm h2", label: "있나?", color: "blue" }, { path: "nm h3", label: "있나?", color: "blue" }, { path: "nm h4", label: "있나?", color: "blue" }] },
          { sub: { h1: "up", h2: "up", h3: "up", h4: "down" } }] },
      { title: "포트 스캔: 어떤 문이 열렸나", text: "기본 스캔은 자주 쓰는 <b>1,000개 포트</b>를 확인해요. 결과는 <b>open</b>(서비스가 응답), <b>closed</b>(호스트는 있지만 포트 닫힘), <b>filtered</b>(방화벽이 응답을 막아 알 수 없음).",
        do: [{ sub: { h1: "22 open · 443 open", h2: "22 open · 8000 open", h3: "5432 filtered" } }, { hl: "h1 h2 h3" }] },
      { title: "SYN 스캔의 원리", text: "<code>-sS</code>(기본, 관리자 권한)는 SYN만 보내고 <b>SYN-ACK가 오면 open</b>, <b>RST면 closed</b>, <b>무응답이면 filtered</b>로 판단한 뒤 연결을 끝까지 맺지 않아요(하프 오픈).",
        do: [{ move: [{ path: "nm h1", label: "SYN :443", color: "blue" }, { path: "h1 nm", label: "SYN-ACK → open", color: "green", delay: 1200 }] }] },
      { title: "서비스·버전 탐지", text: "<code>-sV</code>는 열린 포트에 말을 걸어 <b>무슨 소프트웨어 몇 버전</b>인지 알아내요(nginx 1.24, OpenSSH 9.6). 오래된 버전이 보이면 패치 대상이에요. <code>-O</code>는 OS 추정이에요.",
        do: [{ sub: { h1: "443 nginx 1.24", h2: "8000 gunicorn ⚠️ 외부 노출" } }, { note: { id: "n1", x: 320, y: 290, text: "의도하지 않은 열린 포트 = 점검 대상", color: "orange" } }] },
      { title: "방어 관점에서 쓰기", text: "정기적으로 <b>내 서버를 외부에서</b> 스캔해 의도한 포트만 열려 있는지 확인하고, 결과를 이전과 비교(ndiff)해요. 다른 사람·회사의 시스템은 <b>허가 없이 스캔하면 안 돼요</b>.",
        do: [{ clearNotes: true }, { hl: "auth" }] },
    ],
    explain: [
      "<b>Nmap</b>(Network Mapper)은 오픈소스 네트워크 탐색·보안 점검 도구예요. 기능: ① <b>호스트 탐색</b>(<code>-sn</code>) ② <b>포트 스캔</b>(<code>-sS</code> SYN, <code>-sT</code> TCP connect, <code>-sU</code> UDP, <code>-p 22,80,443</code>·<code>-p-</code> 전체) ③ <b>서비스·버전 탐지</b>(<code>-sV</code>) ④ <b>OS 추정</b>(<code>-O</code>) ⑤ <b>NSE 스크립트</b>(<code>--script ssl-enum-ciphers</code>로 TLS 설정 점검 등). 결과는 <code>-oX</code>/<code>-oN</code>으로 저장해요.",
      "포트 상태: <b>open</b>(응답하는 서비스 있음), <b>closed</b>(RST 응답, 호스트는 살아 있음), <b>filtered</b>(무응답·ICMP 불가, 방화벽 존재 추정), open|filtered(UDP에서 흔함). 'filtered'만 보이고 정작 접속이 안 된다면 보안 그룹·방화벽 규칙을 확인하는 단서가 돼요.",
      "<b>윤리와 법</b>: 스캔은 공격 전 정찰 행위로 간주될 수 있어요. 반드시 <b>소유하거나 서면 허가를 받은 대상</b>만 스캔하고, 클라우드 사업자의 침투 테스트 정책도 확인해요. 운영 환경에서는 빠른 타이밍 옵션(<code>-T4/-T5</code>)이 장비·IDS에 부담을 줄 수 있어요. 간단한 포트 확인만 필요하면 <code>nc -zv</code>, Windows <code>Test-NetConnection -Port</code>로 충분해요.",
    ],
    points: [
      "<b>-sn</b> 호스트 탐색 / <b>-sS</b> 포트 스캔 / <b>-sV</b> 버전 / <b>-O</b> OS",
      "상태: <b>open · closed · filtered</b>(방화벽)",
      "목적: <b>의도하지 않은 열린 포트·오래된 버전</b> 찾기",
      "<b>허가받은 대상만</b> 스캔",
    ],
    practice: [
      { tag: "AWS", text: "자기 계정 EC2의 공인 IP를 집 PC에서 nmap -Pn -p 22,80,443,5432,6379,8000 대상IP로 점검해 보세요. 5432·6379·8000이 open이면 보안 그룹이 너무 넓은 거예요(AWS는 자기 리소스에 대한 일반적인 보안 점검을 허용해요)." },
      { tag: "Windows", text: "nmap 없이 포트 하나만 확인할 땐 PowerShell <code>Test-NetConnection db.example.com -Port 5432</code>. TcpTestSucceeded : True/False로 바로 보여요." },
    ],
    tables: [{
      title: "자주 쓰는 Nmap 옵션",
      head: ["옵션", "의미"],
      rows: [
        ["-sn", "호스트 탐색만 (포트 스캔 안 함)"],
        ["-sS / -sT", "SYN 스캔(하프 오픈) / TCP 전체 연결 스캔"],
        ["-sU", "UDP 스캔 (느림)"],
        ["-p 22,443 / -p-", "지정 포트 / 1~65535 전체"],
        ["-sV / -O", "서비스·버전 탐지 / OS 추정"],
        ["-Pn", "ping 생략 (ICMP 막힌 호스트도 스캔)"],
        ["--script", "NSE 스크립트 실행 (예: ssl-enum-ciphers)"],
      ],
    }, {
      title: "포트 상태",
      head: ["상태", "응답", "해석"],
      rows: [["open", "SYN-ACK", "서비스가 대기 중"], ["closed", "RST", "호스트는 있지만 서비스 없음"], ["filtered", "무응답 / ICMP 불가", "방화벽이 막는 중"]],
    }],
    terms: [
      ["Nmap", "호스트·포트·서비스를 탐색하는 네트워크 스캐너"],
      ["SYN 스캔", "SYN만 보내 응답으로 포트 상태를 판단하는 방식"],
      ["filtered", "방화벽 때문에 포트 상태를 알 수 없는 상태"],
      ["NSE", "Nmap Scripting Engine. 추가 점검 스크립트"],
    ],
  },

  /* ---------- 14-7 NetFlow / sFlow ---------- */
  {
    id: "netflow", file: "ch14/07-netflow.html",
    title: "NetFlow · sFlow (트래픽 흐름 분석)",
    summary: "패킷 내용 대신 '누가 누구와, 어떤 포트로, 얼마나' 주고받았는지 요약 기록. 회선을 누가 쓰고 있나에 답한다",
    analogy: {
      icon: "🧾", title: "통화 내용 녹음 vs 통화 내역서",
      text: [
        "패킷 캡처는 <b>통화 내용을 전부 녹음</b>하는 것, NetFlow는 <b>통화 내역서</b>예요. \"누가, 누구에게, 몇 시에, 몇 분 통화\"만 남아요.",
        "내용은 없지만 가볍고 오래 보관할 수 있어서, \"이번 달 회선을 누가 제일 많이 썼지?\"에 답하기 좋아요.",
      ],
    },
    scene: {
      nodes: [
        { id: "pc1", icon: "💻", label: "10.0.0.5", x: 80, y: 80, size: 42 },
        { id: "pc2", icon: "💻", label: "10.0.0.9", x: 80, y: 270, size: 42 },
        { id: "rt", icon: "🔀", label: "라우터 (Exporter)", x: 300, y: 175, size: 56 },
        { id: "net", icon: "🌐", label: "인터넷", x: 520, y: 80, size: 46 },
        { id: "col", icon: "📊", label: "컬렉터·분석기", x: 520, y: 290, size: 50 },
        { id: "rec", kind: "box", label: "10.0.0.9 → 52.x.x.x:443 TCP 18GB", x: 470, y: 175, w: 300, h: 34, color: "purple", hidden: true },
      ],
      links: [{ from: "pc1", to: "rt" }, { from: "pc2", to: "rt" }, { from: "rt", to: "net" }, { id: "ex", from: "rt", to: "col", dashed: true, color: "purple", label: "UDP 2055" }],
    },
    steps: [
      { title: "회선이 꽉 찼다, 범인은?", text: "모니터링에 인터넷 회선 사용률 95%가 떴어요. SNMP는 '<b>얼마나</b>' 쓰는지만 알려 주고, '<b>누가·무엇으로</b>'는 알려 주지 않아요.",
        do: [{ move: [{ path: "pc1 rt net", label: "웹", color: "blue" }, { path: "pc2 rt net", label: "대용량 ⬆", color: "red", delay: 300 }] }] },
      { title: "플로우 = 같은 대화 묶음", text: "라우터는 <b>출발지·목적지 IP, 포트, 프로토콜</b>(5-튜플)이 같은 패킷들을 하나의 <b>플로우</b>로 묶어 바이트·패킷 수·시작·종료 시각을 기록해요.",
        do: [{ show: "rec" }, { hl: "rec" }] },
      { title: "컬렉터로 내보내기", text: "플로우가 끝나거나 일정 시간이 지나면 라우터(<b>Exporter</b>)가 기록을 <b>컬렉터</b>로 보내요(보통 UDP). 분석기는 'Top 사용자', 'Top 애플리케이션', '시간대별 추이'를 그려 줘요.",
        do: [{ move: { path: "rt col", label: "플로우 기록", color: "purple" } }] },
      { title: "범인 발견", text: "10.0.0.9가 클라우드 스토리지로 18GB를 올리고 있었어요(백업 작업 시간 설정 실수). 원인을 알면 QoS로 제한하거나 시간대를 옮겨요(챕터 8).",
        do: [{ hl: "pc2" }, { note: { id: "n1", x: 300, y: 20, text: "Top Talker: 10.0.0.9 (백업)", color: "red" } }] },
      { title: "sFlow: 샘플링 방식", text: "<b>sFlow</b>는 모든 패킷을 세지 않고 <b>N개 중 1개를 샘플링</b>해 패킷 헤더 일부와 인터페이스 통계를 보내요. 고속 스위치에서도 부담이 적고, 대략적인 통계로 충분할 때 써요.",
        do: [{ clearNotes: true }, { note: { id: "n2", x: 300, y: 20, text: "sFlow: 1/1000 샘플링", color: "blue" } }] },
    ],
    explain: [
      "<b>NetFlow</b>(Cisco 개발, 표준화 버전은 <b>IPFIX</b>)는 라우터·스위치·방화벽이 트래픽을 <b>플로우</b>(같은 5-튜플을 가진 패킷 묶음) 단위로 요약해 <b>컬렉터</b>로 내보내는 기술이에요. 기록 항목: 출발지·목적지 IP·포트, 프로토콜, 바이트·패킷 수, 시작·종료 시각, 입출력 인터페이스, ToS/DSCP 등. 버전 v5(고정 형식), v9·IPFIX(템플릿 기반, 확장 가능).",
      "<b>sFlow</b>는 <b>패킷 샘플링</b>(예: 1/1000)과 <b>인터페이스 카운터</b>를 함께 보내는 방식이에요. 모든 플로우를 추적하지 않아 고속 장비에서 부담이 적고, 2층 정보(MAC, VLAN)도 담을 수 있어요. 대략적인 경향 파악·이상 탐지에는 충분하지만 정확한 과금·포렌식에는 NetFlow/IPFIX가 나아요.",
      "활용: <b>Top Talker</b>(누가 많이 쓰나), 애플리케이션별 사용량, 용량 계획, <b>DDoS·이상 트래픽 탐지</b>, 보안 포렌식(누가 언제 어디와 통신했나), 과금. 도구: ntopng, Elastiflow, SolarWinds NTA, PRTG, Kentik. 클라우드에서는 <b>VPC Flow Logs</b>(AWS·GCP), <b>NSG/VNet Flow Logs</b>(Azure)가 같은 역할이에요.",
    ],
    points: [
      "플로우 = <b>5-튜플이 같은 패킷 묶음</b>의 요약 (내용 없음)",
      "<b>Exporter</b>(라우터) → <b>Collector</b>(분석기)",
      "<b>NetFlow/IPFIX</b> = 전체 플로우 추적 / <b>sFlow</b> = 샘플링",
      "용도: <b>Top Talker</b>, 용량 계획, 이상 탐지, 포렌식",
      "클라우드 = <b>VPC Flow Logs</b>",
    ],
    practice: [
      { tag: "AWS", text: "VPC Flow Logs를 S3로 보내고 Athena로 'SELECT srcaddr, sum(bytes) … GROUP BY srcaddr ORDER BY 2 DESC LIMIT 10'을 돌리면 Top Talker가 나와요. REJECT 레코드만 보면 보안 그룹·NACL에 막힌 접근 시도도 보여요." },
      { tag: "비용", text: "NAT 게이트웨이 요금이 갑자기 늘었다면 Flow Logs로 NAT를 경유하는 대상 IP를 뽑아 보세요. S3·ECR 트래픽이 대부분이라면 VPC 엔드포인트로 바꿔 비용을 줄일 수 있어요(챕터 12)." },
    ],
    tables: [{
      title: "SNMP vs 플로우 vs 패킷 캡처",
      head: ["", "SNMP", "NetFlow / sFlow", "패킷 캡처"],
      rows: [
        ["알 수 있는 것", "얼마나 (사용률·에러)", "누가·누구와·무엇으로·얼마나", "모든 내용"],
        ["데이터 양", "아주 적음", "적음", "매우 많음"],
        ["보관 기간", "길게", "길게 (수개월)", "짧게"],
        ["용도", "상태·용량 감시", "사용량 분석, 이상 탐지", "정밀 트러블슈팅"],
      ],
    }, {
      title: "NetFlow vs sFlow",
      head: ["", "NetFlow / IPFIX", "sFlow"],
      rows: [["방식", "모든 플로우 집계 (샘플링 옵션)", "패킷 샘플링 + 카운터"], ["정확도", "높음", "통계적 근사"], ["장비 부담", "상대적으로 높음", "낮음"], ["주 사용처", "라우터·방화벽", "고속 스위치"]],
    }],
    terms: [
      ["플로우", "5-튜플이 같은 패킷들의 묶음"],
      ["NetFlow / IPFIX", "플로우 정보를 내보내는 기술 / 그 표준"],
      ["sFlow", "패킷 샘플링 기반 트래픽 모니터링"],
      ["Exporter / Collector", "플로우를 내보내는 장비 / 받아 저장·분석하는 서버"],
      ["Top Talker", "트래픽을 가장 많이 쓰는 호스트"],
      ["VPC Flow Logs", "클라우드 VPC의 플로우 기록 기능"],
    ],
  },

  /* ---------- 14-8 관측성 · Prometheus · Grafana ---------- */
  {
    id: "observability", file: "ch14/08-observability.html",
    title: "관측성과 Prometheus · Grafana",
    summary: "장애가 나기 전에 알고, 나면 빨리 찾는다. 메트릭·로그·트레이스를 모으고, 그리고, 알린다",
    analogy: {
      icon: "🚘", title: "자동차 계기판과 경고등",
      text: [
        "계기판은 <b>속도·연료·온도</b>를 계속 보여 주고(메트릭), 이상하면 <b>경고등</b>이 켜져요(알림). 정비소에 가면 <b>주행 기록</b>(로그)을 뽑아 무슨 일이 있었는지 봐요.",
        "Prometheus는 <b>센서 값을 주기적으로 모으는 장치</b>, Grafana는 <b>계기판 화면</b>이에요.",
      ],
    },
    scene: {
      nodes: [
        { id: "t1", icon: "🔀", label: "스위치 (SNMP exporter)", x: 90, y: 60, size: 44 },
        { id: "t2", icon: "🖥️", label: "서버 (node_exporter)", x: 90, y: 175, size: 44 },
        { id: "t3", icon: "🐍", label: "Django (/metrics)", x: 90, y: 290, size: 44 },
        { id: "pr", icon: "🔥", label: "Prometheus", x: 370, y: 175, size: 58, sub: "시계열 DB" },
        { id: "gr", icon: "📈", label: "Grafana", x: 640, y: 80, size: 54 },
        { id: "am", icon: "🚨", label: "Alertmanager", x: 640, y: 270, size: 50, hidden: true },
        { id: "sl", icon: "💬", label: "Slack", x: 750, y: 175, size: 40, hidden: true },
      ],
      links: [
        { from: "pr", to: "t1", dashed: true }, { from: "pr", to: "t2", dashed: true }, { from: "pr", to: "t3", dashed: true },
        { from: "pr", to: "gr" }, { id: "a1", from: "pr", to: "am", hidden: true }, { id: "a2", from: "am", to: "sl", hidden: true },
      ],
    },
    steps: [
      { title: "모니터링 vs 관측성", text: "<b>모니터링</b>은 '정해 둔 질문'(CPU 80% 넘었나?)에 답해요. <b>관측성</b>은 '처음 보는 문제'도 데이터로 파고들 수 있는 상태예요. 재료는 <b>메트릭 · 로그 · 트레이스</b> 세 가지예요.",
        do: [{ note: { id: "n1", x: 370, y: 20, text: "메트릭 · 로그 · 트레이스", color: "purple" } }] },
      { title: "Prometheus: 당겨서 모은다 (Pull)", text: "Prometheus는 대상의 <b>/metrics</b> 주소를 15초마다 <b>스크레이프(당겨 가기)</b>해서 시계열 DB에 저장해요. 장비는 SNMP exporter, 서버는 node_exporter, 앱은 클라이언트 라이브러리로 메트릭을 노출해요.",
        do: [{ clearNotes: true }, { move: [{ path: "t1 pr", label: "ifInOctets", color: "orange" }, { path: "t2 pr", label: "cpu, net", color: "orange", delay: 300 }, { path: "t3 pr", label: "http_requests", color: "orange", delay: 600 }] }] },
      { title: "PromQL로 질문하기", text: "<code>rate(http_requests_total{status=~\"5..\"}[5m])</code>처럼 <b>PromQL</b>로 '최근 5분 동안 초당 5xx 오류 수'를 계산해요. 인터페이스 사용률도 바이트 카운터의 rate로 구해요.",
        do: [{ hl: "pr" }] },
      { title: "Grafana: 대시보드", text: "<b>Grafana</b>는 Prometheus·Loki(로그)·CloudWatch 등 여러 데이터 소스를 연결해 <b>대시보드</b>로 그려요. 네트워크라면 회선 사용률·에러·지연, 앱이라면 요청 수·오류율·응답 시간을 한 화면에 둬요.",
        do: [{ move: { path: "pr gr", label: "쿼리 → 그래프", color: "green" } }] },
      { title: "알림: 사람을 깨우는 기준", text: "규칙(예: 5분간 오류율 5% 초과)이 맞으면 <b>Alertmanager</b>가 묶고·중복 제거해 Slack·메일·전화로 보내요. <b>사용자 영향</b> 기준으로 알림을 걸어야 '알림 피로'가 줄어요.",
        do: [{ show: "am sl a1 a2" }, { move: { path: "pr am sl", label: "🚨 오류율 7%", color: "red" } }] },
    ],
    explain: [
      "<b>관측성(Observability)</b>은 시스템이 밖으로 내보내는 데이터만으로 내부 상태를 이해할 수 있는 정도예요. 3대 신호: <b>메트릭</b>(숫자의 시계열: 사용률, 지연, 오류 수), <b>로그</b>(이벤트 기록), <b>트레이스</b>(요청 하나가 여러 서비스를 거친 경로와 구간별 시간). 표준 수집 규격으로 <b>OpenTelemetry</b>가 자리 잡았어요. 네트워크에서는 SNMP·스트리밍 텔레메트리(gNMI)·플로우·syslog가 재료예요.",
      "<b>Prometheus</b>(CNCF 오픈소스)는 <b>풀 방식</b>으로 메트릭을 수집하는 시계열 DB예요. 구성: 서버(스크레이프·저장·규칙 평가), <b>exporter</b>(node_exporter, snmp_exporter, blackbox_exporter로 ping·HTTP·TLS 만료 감시), 클라이언트 라이브러리(django-prometheus 등), <b>PromQL</b>, <b>Alertmanager</b>. 메트릭 타입: counter(증가만), gauge(오르내림), histogram(분포, 응답 시간 백분위).",
      "<b>Grafana</b>는 오픈소스 시각화·대시보드 도구로, Prometheus·Loki·Tempo·Elasticsearch·CloudWatch·MySQL 등을 데이터 소스로 써요. 대시보드 설계 원칙: 서비스는 <b>RED</b>(Rate 요청 수, Errors 오류, Duration 지연), 자원은 <b>USE</b>(Utilization 사용률, Saturation 포화, Errors 오류). 네트워크 대시보드는 회선 사용률(in/out), 에러·드롭, 지연·손실, 인터페이스 상태를 기본으로 둬요.",
    ],
    points: [
      "관측성 재료 = <b>메트릭 · 로그 · 트레이스</b> (OpenTelemetry)",
      "<b>Prometheus</b> = 풀 방식 스크레이프 + 시계열 DB + <b>PromQL</b>",
      "<b>Grafana</b> = 여러 데이터 소스를 대시보드로",
      "서비스는 <b>RED</b>, 자원은 <b>USE</b>, 알림은 <b>사용자 영향</b> 기준",
    ],
    practice: [
      { tag: "Django", text: "django-prometheus를 설치하고 미들웨어를 추가하면 /metrics에 요청 수·응답 시간·DB 쿼리 수가 나와요. docker-compose에 prometheus·grafana 컨테이너를 붙이면 로컬에서도 30분이면 대시보드를 볼 수 있어요." },
      { tag: "네트워크", text: "blackbox_exporter로 사내 주요 URL·VPN 게이트웨이·DNS를 1분마다 HTTP·ICMP·DNS 체크하고, TLS 인증서 만료 14일 전 알림을 걸어 두면 '인증서 만료 장애'를 예방할 수 있어요." },
    ],
    tables: [{
      title: "관측성 3대 신호",
      head: ["신호", "형태", "답하는 질문", "도구 예"],
      rows: [
        ["메트릭", "숫자 시계열", "얼마나? 추세는?", "Prometheus, CloudWatch"],
        ["로그", "이벤트 텍스트", "무슨 일이 있었나?", "Loki, Elasticsearch, CloudWatch Logs"],
        ["트레이스", "요청 경로·구간 시간", "어디서 느려졌나?", "Tempo, Jaeger, X-Ray"],
      ],
    }, {
      title: "대시보드 설계 기준",
      head: ["방법", "대상", "지표"],
      rows: [["RED", "서비스·API", "Rate(요청 수) · Errors(오류) · Duration(지연)"], ["USE", "자원 (CPU·회선·디스크)", "Utilization · Saturation · Errors"], ["골든 시그널", "전체", "지연 · 트래픽 · 오류 · 포화"]],
    }],
    terms: [
      ["관측성", "외부로 나오는 데이터로 내부 상태를 이해할 수 있는 정도"],
      ["메트릭", "시간에 따라 기록되는 숫자 지표"],
      ["스크레이프", "Prometheus가 대상의 메트릭을 주기적으로 가져가는 것"],
      ["exporter", "장비·서버의 상태를 Prometheus 형식으로 노출하는 프로그램"],
      ["PromQL", "Prometheus 쿼리 언어"],
      ["Alertmanager", "알림을 묶고 라우팅해 전달하는 컴포넌트"],
    ],
  },

  /* ---------- 14-9 Datadog · Dynatrace ---------- */
  {
    id: "apm", file: "ch14/09-apm.html",
    title: "상용 관측성 플랫폼: Datadog · Dynatrace",
    summary: "직접 구축하는 대신 SaaS로. 에이전트 하나로 인프라·네트워크·앱·로그를 한 화면에서 연결해 본다",
    analogy: {
      icon: "🏥", title: "직접 차린 진료실 vs 종합병원",
      text: [
        "Prometheus + Grafana는 <b>내가 장비를 사서 차린 진료실</b>이에요. 자유롭고 저렴하지만 장비 관리도 내 몫이에요.",
        "Datadog·Dynatrace는 <b>종합병원</b>이에요. 검사(인프라·앱·네트워크·로그)가 한 건물에 다 있고 결과도 서로 연결돼 있어요. 대신 <b>진료비(요금)</b>가 들어요.",
      ],
    },
    scene: {
      nodes: [
        { id: "z", kind: "zone", label: "우리 시스템", x: 15, y: 20, w: 330, h: 320, color: "gray" },
        { id: "e1", icon: "🖥️", label: "EC2 + 에이전트", x: 100, y: 90, size: 44 },
        { id: "e2", icon: "🐳", label: "ECS + 에이전트", x: 260, y: 90, size: 44 },
        { id: "e3", icon: "🔀", label: "네트워크 장비 (SNMP·Flow)", x: 180, y: 270, size: 44 },
        { id: "dd", icon: "🐶", label: "Datadog", x: 560, y: 110, size: 54, hidden: true },
        { id: "dt", icon: "🟢", label: "Dynatrace", x: 560, y: 260, size: 54, hidden: true },
        { id: "dash", kind: "box", label: "인프라 · APM · 로그 · 네트워크 · 알림", x: 455, y: 20, w: 320, h: 34, color: "purple", hidden: true },
      ],
      links: [
        { id: "d1", from: "e1", to: "dd", dashed: true, hidden: true }, { id: "d2", from: "e2", to: "dd", dashed: true, hidden: true }, { id: "d3", from: "e3", to: "dd", dashed: true, hidden: true },
        { id: "y1", from: "e1", to: "dt", dashed: true, hidden: true }, { id: "y2", from: "e2", to: "dt", dashed: true, hidden: true },
      ],
    },
    steps: [
      { title: "직접 구축의 부담", text: "Prometheus·Grafana·Loki·Tempo를 직접 운영하면 <b>저장소 확장, 고가용성, 업그레이드</b>가 우리 일이 돼요. 작은 팀에게는 이 운영 자체가 부담이에요.",
        do: [{ hl: "z" }] },
      { title: "Datadog: 에이전트 + SaaS", text: "<b>Datadog</b>은 각 호스트·컨테이너에 <b>에이전트</b>를 설치하면 메트릭·로그·트레이스를 SaaS로 보내요. 수백 개의 <b>통합</b>(AWS, nginx, PostgreSQL, Cisco …)으로 대시보드가 바로 생겨요.",
        do: [{ show: "dd d1 d2 d3 dash" }, { move: [{ path: "e1 dd", label: "메트릭", color: "purple" }, { path: "e2 dd", label: "트레이스", color: "purple" }, { path: "e3 dd", label: "NetFlow", color: "purple" }] }] },
      { title: "모두 연결해서 본다", text: "느린 요청 하나의 <b>트레이스</b>에서 그 순간의 <b>호스트 CPU</b>, <b>로그</b>, <b>네트워크 지연</b>으로 클릭 한 번에 넘어가요. Datadog은 NPM(Network Performance Monitoring)·NDM(Network Device Monitoring)으로 네트워크도 다뤄요.",
        do: [{ hl: "dash" }] },
      { title: "Dynatrace: 자동 탐색 + AI 원인 분석", text: "<b>Dynatrace</b>는 <b>OneAgent</b> 하나로 프로세스·서비스·의존 관계를 <b>자동으로 지도화</b>(Smartscape)하고, AI 엔진(Davis)이 수많은 경보 중 <b>근본 원인</b>을 골라 줘요. 대기업 APM에 강해요.",
        do: [{ show: "dt y1 y2" }, { hl: "dt" }, { move: [{ path: "e1 dt", label: "OneAgent", color: "green" }, { path: "e2 dt", label: "OneAgent", color: "green" }] }] },
      { title: "선택 기준: 비용과 운영", text: "SaaS는 <b>호스트 수·로그 양·커스텀 메트릭 수</b>로 과금돼서 규모가 커지면 비싸져요. '직접 구축(오픈소스) vs SaaS'는 <b>팀 인력·규모·예산</b>으로 정해요. OpenTelemetry로 수집하면 나중에 바꾸기 쉬워요.",
        do: [{ note: { id: "n1", x: 560, y: 180, text: "비용 = 호스트 · 로그량 · 메트릭 수", color: "orange" } }] },
    ],
    explain: [
      "<b>Datadog</b>: SaaS 관측성 플랫폼. 제품군: Infrastructure(호스트·컨테이너·클라우드 메트릭), <b>APM</b>(분산 트레이싱), Log Management, RUM(실사용자 브라우저 모니터링), Synthetics(외부에서 주기 테스트), Security, 그리고 네트워크용 <b>NPM</b>(호스트 간 흐름·지연·재전송, eBPF 기반)과 <b>NDM</b>(SNMP·NetFlow로 장비 모니터링). 에이전트 + 600개 이상 통합 + 태그 기반 필터가 특징이에요. Django는 <code>ddtrace</code> 라이브러리로 자동 계측해요.",
      "<b>Dynatrace</b>: 엔터프라이즈 APM·관측성 플랫폼. <b>OneAgent</b>가 호스트의 프로세스를 자동 계측하고, <b>Smartscape</b>로 서비스·호스트·네트워크의 의존 관계를 실시간 토폴로지로 그려요. AI 엔진 <b>Davis</b>가 이상을 탐지하고 연관 경보를 하나의 '문제'로 묶어 근본 원인을 제시해요. 대규모 Java·.NET 환경과 메인프레임까지 다루는 대기업에서 많이 써요.",
      "비교 관점: <b>도입 속도</b>(SaaS가 빠름), <b>비용 구조</b>(SaaS는 사용량 과금, 오픈소스는 인프라·인력 비용), <b>데이터 보관 위치</b>(규제), <b>종속성</b>(OpenTelemetry로 완화). 그 밖에 New Relic, Elastic Observability, Splunk, AWS CloudWatch + X-Ray, Grafana Cloud(관리형 오픈소스 스택)도 선택지예요.",
    ],
    points: [
      "SaaS 관측성 = <b>에이전트 설치 → 메트릭·로그·트레이스 통합</b>",
      "<b>Datadog</b> = 통합(Integration) 폭, NPM·NDM으로 네트워크까지",
      "<b>Dynatrace</b> = OneAgent 자동 탐색 + <b>Davis AI 근본 원인</b>",
      "선택 = <b>팀 규모 · 예산 · 운영 인력</b>, 수집은 <b>OpenTelemetry</b>",
    ],
    practice: [
      { tag: "Django", text: "<code>pip install ddtrace</code> 후 <code>ddtrace-run gunicorn config.wsgi</code>로 실행하면 Django 뷰·ORM 쿼리·외부 HTTP 호출이 자동으로 트레이스돼요. 느린 API가 'DB 때문인지, 외부 API 때문인지, 네트워크 때문인지' 바로 보여요." },
      { tag: "PM", text: "고객사에 모니터링 도구를 제안할 땐 '호스트 수 × 월 단가 + 로그 GB × 단가'로 연간 비용을 계산하고, 오픈소스 직접 구축 시의 인프라·운영 인건비와 같은 표로 비교하면 의사 결정이 빨라요." },
    ],
    tables: [{
      title: "관측성 도구 비교",
      head: ["", "Prometheus + Grafana", "Datadog", "Dynatrace"],
      rows: [
        ["형태", "오픈소스 (직접 구축)", "SaaS", "SaaS / 관리형"],
        ["수집", "exporter + 스크레이프", "Datadog Agent", "OneAgent (자동 계측)"],
        ["강점", "무료, 유연, 클라우드 네이티브 표준", "통합 폭, 사용 편의, 네트워크 기능", "자동 토폴로지, AI 근본 원인 분석"],
        ["약점", "운영 부담, 로그·트레이스는 별도 구성", "규모가 커지면 비용", "비용, 학습 곡선"],
        ["적합", "인력 있는 팀, 비용 민감", "중소~대규모, 빠른 도입", "대기업, 복잡한 레거시 APM"],
      ],
    }],
    terms: [
      ["APM", "Application Performance Monitoring. 앱 성능 모니터링"],
      ["분산 트레이싱", "요청이 여러 서비스를 거치는 경로와 구간 시간을 추적"],
      ["NPM / NDM", "Datadog의 네트워크 성능 / 네트워크 장비 모니터링"],
      ["OneAgent", "Dynatrace의 자동 계측 에이전트"],
      ["OpenTelemetry", "메트릭·로그·트레이스 수집의 오픈 표준"],
    ],
  },
);
