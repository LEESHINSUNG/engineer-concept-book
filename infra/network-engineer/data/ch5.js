/* 챕터 5. 핵심 프로토콜 */
(function () {
  const C = (label, sub) => ({ id: "c", icon: "💻", label, sub, x: 110, y: 170 });
  const S = (label, sub, icon) => ({ id: "s", icon: icon || "🖥️", label, sub, x: 690, y: 170 });

  window.BOOK.chapters.find((c) => c.id === "ch5").concepts = [
    /* ---------- 5-1 TCP ---------- */
    {
      id: "tcp", file: "ch5/01-tcp.html",
      title: "TCP",
      summary: "연결을 먼저 맺고, 순서·도착을 확인하며 빠짐없이 전달하는 신뢰성 있는 전송 프로토콜",
      analogy: {
        icon: "☎️", title: "전화 통화",
        text: [
          "전화는 먼저 <b>\"여보세요?\" → \"네, 여보세요\" → \"아, 저 민수예요\"</b>로 서로 들리는지 확인하고 시작하죠. 말하는 중에도 \"응, 응\" 하고 맞장구로 잘 듣고 있다고 알려 줘요.",
          "끝낼 때도 \"끊을게\" → \"응\" → \"나도 끊을게\" → \"응\"으로 정리합니다. TCP가 정확히 이렇게 <b>연결 확인 → 확인하며 대화 → 정리</b>를 해요.",
        ],
      },
      scene: { nodes: [C("클라이언트", "브라우저 :52311"), S("서버", ":443")], links: [{ from: "c", to: "s" }] },
      steps: [
        { title: "① SYN: 연결할래?", text: "클라이언트가 <b>SYN</b>(연결 요청) 신호와 함께 자기 시작 번호(seq=100)를 보내요.",
          do: [{ move: { path: "c s", label: "SYN seq=100" } }] },
        { title: "② SYN-ACK: 좋아, 너도 들리니?", text: "서버는 \"잘 받았어(ACK=101), 나도 연결할게(SYN seq=300)\"를 한 번에 보내요.",
          do: [{ move: { path: "s c", label: "SYN-ACK", color: "green" } }] },
        { title: "③ ACK: 들려! 시작하자", text: "클라이언트가 마지막으로 확인(ACK=301)을 보내면 <b>연결 완료</b>. 이 3번의 인사를 <b>3-way handshake</b>라고 해요.",
          do: [{ move: { path: "c s", label: "ACK" } }, { note: { id: "n1", x: 400, y: 60, text: "연결 수립 ✓ (3-way handshake)", color: "green" } }] },
        { title: "데이터 + 확인 응답", text: "이제 데이터를 보내고, 받는 쪽은 <b>ACK</b>로 \"여기까지 받았어\"를 알려요. ACK가 안 오면 보내는 쪽이 <b>재전송</b>합니다. 받는 쪽 처리 속도에 맞춰 보내는 양도 조절해요(흐름 제어·혼잡 제어).",
          do: [{ clearNotes: true }, { move: [{ path: "c s", label: "데이터 1" }, { path: "c s", label: "데이터 2", delay: 500 }, { path: "s c", label: "ACK ~2", color: "green", delay: 1400 }] }] },
        { title: "④ 연결 끊기: 4-way", text: "끝낼 때는 <b>FIN → ACK → FIN → ACK</b> 네 번 주고받아 양쪽 모두 정리해요. 먼저 끊은 쪽은 잠시 <b>TIME_WAIT</b> 상태로 남아 늦게 오는 패킷을 처리합니다.",
          do: [{ move: [{ path: "c s", label: "FIN" }, { path: "s c", label: "ACK", color: "green", delay: 700 }, { path: "s c", label: "FIN", color: "green", delay: 1400 }, { path: "c s", label: "ACK", delay: 2100 }] }] },
      ],
      explain: [
        "<b>TCP(Transmission Control Protocol)</b>는 4층 전송 프로토콜로, <b>연결 지향</b>·<b>신뢰성</b>·<b>순서 보장</b>이 특징이에요. HTTP(1·2), SSH, DB 접속, 메일처럼 데이터가 하나라도 빠지면 안 되는 통신은 대부분 TCP 위에서 동작합니다.",
        "신뢰성은 <b>순서 번호(seq)</b>, <b>확인 응답(ACK)</b>, <b>재전송</b>으로 만들고, 받는 쪽 버퍼에 맞춰 양을 조절하는 <b>흐름 제어</b>, 네트워크가 막히면 속도를 줄이는 <b>혼잡 제어</b>도 해요.",
        "단점은 연결을 맺는 데 왕복 시간이 들고(지연), 헤더가 크다는 거예요. 그래서 연결을 매번 새로 만들지 않고 <b>재사용</b>하는 게 성능의 핵심입니다(keep-alive, 커넥션 풀).",
      ],
      points: [
        "연결 시작 = <b>3-way handshake</b> (SYN → SYN-ACK → ACK)",
        "<b>seq·ACK·재전송</b>으로 빠짐없이, 순서대로",
        "연결 종료 = <b>4-way</b> (FIN·ACK × 2)",
        "연결 생성 비용이 크니 <b>재사용</b>이 중요",
      ],
      practice: [
        { tag: "Django", text: "<code>CONN_MAX_AGE</code>를 설정하면 요청마다 PostgreSQL TCP 연결을 새로 맺지 않고 재사용해서 응답이 빨라져요." },
        { tag: "Linux", text: "<code>ss -tan</code>(또는 netstat)으로 보면 ESTABLISHED(연결 중), TIME_WAIT(정리 대기), LISTEN(대기) 같은 TCP 상태가 보여요. TIME_WAIT가 수만 개 쌓이면 연결을 너무 자주 새로 만든다는 신호입니다." },
        { tag: "장애", text: "'connection refused' = 서버가 RST로 거절(포트에 아무도 안 듣는 중), 'connection timed out' = SYN에 대답이 없음(방화벽·보안 그룹이 막는 중). 원인이 완전히 다릅니다." },
      ],
      tables: [{
        title: "TCP 제어 플래그",
        head: ["플래그", "의미", "언제"],
        rows: [
          ["SYN", "연결 시작 요청", "handshake 1·2단계"],
          ["ACK", "잘 받았음", "거의 모든 패킷"],
          ["FIN", "보낼 것 다 보냈음, 끝내자", "연결 종료"],
          ["RST", "강제 종료·거절", "포트가 닫혔거나 비정상 상황"],
          ["PSH", "버퍼에 쌓지 말고 바로 넘겨", "대화형 데이터"],
        ],
      }],
      terms: [
        ["3-way handshake", "TCP 연결을 맺는 3단계 인사"],
        ["seq / ACK 번호", "보낸 데이터의 순서 번호 / 다음에 받을 번호"],
        ["흐름 제어", "받는 쪽이 감당할 만큼만 보내기"],
        ["혼잡 제어", "네트워크가 막히면 보내는 속도 줄이기"],
        ["TIME_WAIT", "연결 종료 후 잠시 남아 있는 상태"],
      ],
    },

    /* ---------- 5-2 UDP ---------- */
    {
      id: "udp", file: "ch5/02-udp.html",
      title: "UDP",
      summary: "연결도 확인도 없이 바로 보내는 가볍고 빠른 전송 프로토콜",
      analogy: {
        icon: "📻", title: "라디오 생방송",
        text: [
          "라디오는 청취자가 잘 듣고 있는지 확인하지 않고 그냥 계속 방송해요. 중간에 잡음으로 한 단어를 놓쳐도 <b>다시 틀어 주지 않죠</b>. 대신 실시간이에요.",
          "UDP가 이래요. 인사도 확인도 재전송도 없이 <b>그냥 보냅니다</b>. 늦게 오는 정확한 데이터보다 <b>지금 오는 데이터</b>가 중요한 곳에 씁니다.",
        ],
      },
      scene: {
        nodes: [C("화상회의 앱"), { id: "mid", icon: "", label: "", x: 400, y: 170, hidden: true }, S("상대방", "", "🧑‍💻")],
        links: [{ from: "c", to: "s" }],
      },
      steps: [
        { title: "인사 없이 바로 전송", text: "UDP는 연결 과정이 없어요. 보내고 싶으면 <b>바로</b> 보냅니다. 각 조각(데이터그램)은 서로 독립적이에요.",
          do: [{ move: [0, 300, 600, 900].map((d, i) => ({ path: "c s", label: `🎥${i + 1}`, delay: d, dur: 1300 })) }] },
        { title: "잃어버려도 다시 안 보낸다", text: "중간에 3번 조각이 사라졌어요. UDP는 <b>모르는 척</b> 다음 조각을 계속 보내요. 화면이 잠깐 깨지지만 대화는 끊기지 않습니다.",
          do: [{ move: [{ path: "c s", label: "🎥1", dur: 1300 }, { path: "c s", label: "🎥2", delay: 300, dur: 1300 },
            { path: "c mid", label: "🎥3 ✖", color: "red", delay: 600, stay: false, dur: 700 }, { path: "c s", label: "🎥4", delay: 900, dur: 1300 }] }] },
        { title: "왜 그게 더 낫나?", text: "TCP처럼 3번을 다시 받으려고 기다리면, 그동안 4·5·6번이 줄줄이 늦어져요. 실시간 영상·음성·게임에서는 <b>지연이 유실보다 더 나빠요</b>.",
          do: [{ note: { id: "n", x: 400, y: 60, text: "늦은 정확함 < 지금의 대충", color: "purple" } }] },
        { title: "짧은 질문-답에도 딱", text: "DNS 조회처럼 <b>질문 하나, 답 하나</b>면 연결을 맺는 게 오히려 낭비예요. 답이 안 오면 앱이 한 번 더 물어보면 됩니다.",
          do: [{ clearNotes: true }, { move: [{ path: "c s", label: "DNS: example.com?" }, { path: "s c", label: "93.184.216.34", color: "green", delay: 1200 }] }] },
      ],
      explain: [
        "<b>UDP(User Datagram Protocol)</b>는 4층 전송 프로토콜로, <b>비연결</b>·<b>비신뢰</b> 방식이에요. 헤더가 8바이트로 작고(TCP는 20바이트 이상), 연결 설정이 없어서 지연이 적습니다.",
        "순서 보장·재전송·흐름 제어가 필요하면 <b>애플리케이션이 직접</b> 구현해요. 대표적인 예가 HTTP/3가 쓰는 <b>QUIC</b>으로, UDP 위에서 TCP의 장점을 다시 만들면서 연결 시작을 더 빠르게 했어요.",
        "브로드캐스트·멀티캐스트(여러 명에게 동시에)는 연결이 없는 UDP라서 가능해요. DHCP가 UDP를 쓰는 이유이기도 합니다.",
      ],
      points: [
        "UDP = 연결·확인·재전송 <b>없음</b>",
        "<b>빠르고 가볍다</b> (헤더 8바이트)",
        "실시간 음성·영상·게임, DNS, DHCP에 사용",
        "신뢰성이 필요하면 <b>앱이 직접</b> (예: QUIC)",
      ],
      practice: [
        { tag: "AWS", text: "보안 그룹에서 DNS 서버나 게임 서버를 열 때 프로토콜을 'UDP'로 따로 골라야 해요. TCP 53만 열면 DNS가 안 됩니다." },
        { tag: "디버깅", text: "UDP는 연결이 없어서 '포트가 열렸는지'를 TCP처럼 쉽게 확인할 수 없어요. <code>nc -u</code>로 보내 보고 응답이 오는지로 판단합니다." },
      ],
      tables: [{
        title: "UDP를 쓰는 대표 프로토콜",
        head: ["프로토콜", "포트", "UDP를 쓰는 이유"],
        rows: [
          ["DNS", "53", "짧은 질문-답, 빠름"],
          ["DHCP", "67 / 68", "IP가 없어서 브로드캐스트가 필요"],
          ["NTP", "123", "작은 시간 정보, 지연이 정확도에 영향"],
          ["SNMP", "161 / 162", "가벼운 상태 조회"],
          ["QUIC (HTTP/3)", "443", "TCP보다 빠른 연결 + 자체 신뢰성"],
          ["VoIP·화상회의 (RTP)", "다양", "실시간성"],
        ],
      }],
      terms: [
        ["데이터그램", "UDP의 데이터 단위"],
        ["비연결형", "연결을 맺지 않고 보내는 방식"],
        ["멀티캐스트", "특정 그룹 여러 명에게 한 번에 보내기"],
        ["QUIC", "UDP 기반의 빠르고 신뢰성 있는 전송 프로토콜"],
      ],
    },

    /* ---------- 5-3 ICMP ---------- */
    {
      id: "icmp", file: "ch5/03-icmp.html",
      title: "ICMP",
      summary: "네트워크 상태와 오류를 알려 주는 '안내 방송' 프로토콜. ping과 traceroute가 이걸 쓴다",
      analogy: {
        icon: "📢", title: "택배 회사의 안내 문자",
        text: [
          "택배가 잘못된 주소로 가면 \"주소지 불명으로 반송됩니다\" 문자가 오죠. 또 \"이 택배 살아 있어요?\"라고 물어보면 \"네, 배송 중\"이라고 답해 줘요.",
          "ICMP는 이런 <b>안내·오류 메시지</b>를 위한 프로토콜이에요. 데이터를 나르는 게 아니라 <b>\"닿았다/안 닿는다/너무 멀다\"</b>를 알려 줍니다.",
        ],
      },
      scene: {
        nodes: [
          { id: "pc", icon: "💻", label: "내 PC", x: 90, y: 170 },
          { id: "r1", icon: "🔀", label: "라우터 1", x: 300, y: 170 },
          { id: "r2", icon: "🔀", label: "라우터 2", x: 500, y: 170 },
          { id: "s", icon: "🖥️", label: "서버", x: 710, y: 170 },
        ],
        links: [{ from: "pc", to: "r1" }, { from: "r1", to: "r2" }, { from: "r2", to: "s" }],
      },
      steps: [
        { title: "ping: 살아 있니?", text: "<code>ping</code>은 ICMP <b>Echo Request</b>를 보내고, 서버는 <b>Echo Reply</b>로 답해요. 왕복 시간(RTT)도 함께 잽니다.",
          do: [{ move: [{ path: "pc r1 r2 s", label: "Echo Request" }, { path: "s r2 r1 pc", label: "Echo Reply", color: "green", delay: 1800 }] }] },
        { title: "목적지에 갈 수 없음", text: "라우터 2가 목적지로 가는 길을 모르면 <b>Destination Unreachable</b> 메시지를 보낸 사람에게 돌려보내요.",
          do: [{ move: [{ path: "pc r1 r2", label: "→ 10.9.9.9" }, { path: "r2 r1 pc", label: "Unreachable", color: "red", delay: 1300 }] }, { hl: "r2" }] },
        { title: "TTL: 패킷의 수명", text: "모든 IP 패킷에는 <b>TTL</b>(남은 수명) 숫자가 있어요. 라우터를 하나 지날 때마다 1씩 줄고, <b>0이 되면 버려져요</b>. 길을 잘못 들어 영원히 도는 것을 막기 위해서예요.",
          do: [{ move: { path: "pc r1 r2 s", label: "TTL 64→63→62" } }, { note: { id: "n", x: 400, y: 60, text: "라우터를 지날 때마다 TTL −1", color: "blue" } }] },
        { title: "Time Exceeded → traceroute", text: "TTL이 0이 된 곳의 라우터는 <b>Time Exceeded</b>를 돌려보내요. traceroute는 TTL을 1, 2, 3…으로 늘려 보내면서 <b>어느 라우터가 답하는지</b>로 경로를 알아냅니다.",
          do: [{ clearNotes: true }, { move: [{ path: "pc r1", label: "TTL=1" }, { path: "r1 pc", label: "Time Exceeded (라우터1)", color: "orange", delay: 900 },
            { path: "pc r1 r2", label: "TTL=2", delay: 1800 }, { path: "r2 r1 pc", label: "Time Exceeded (라우터2)", color: "orange", delay: 3000 }] }] },
        { title: "ping이 안 돼도 서버는 살아 있을 수 있다", text: "보안을 위해 ICMP를 막아 두는 서버가 많아요(AWS 보안 그룹 기본값도 ICMP 차단). 그래서 <b>ping 실패 = 서버 다운은 아니에요</b>. 웹 포트로 직접 확인해 보세요.",
          do: [{ note: { id: "n2", x: 600, y: 60, text: "ICMP 차단 중 → ping ✖ / 웹 ✓", color: "red" } }, { hl: "s" }] },
      ],
      explain: [
        "<b>ICMP(Internet Control Message Protocol)</b>는 IP 네트워크에서 <b>오류와 진단 정보</b>를 주고받는 3층 프로토콜이에요. 포트 번호가 없고, 대신 <b>타입·코드</b>로 메시지 종류를 구분합니다.",
        "자주 보는 메시지는 Echo Request/Reply(ping), Destination Unreachable(갈 수 없음), Time Exceeded(TTL 만료), 그리고 경로 MTU를 알려 주는 'Fragmentation Needed'예요. 마지막 것을 막아 버리면 큰 패킷만 실패하는 이상한 장애가 생기기도 합니다.",
        "ICMP 자체는 공격(ping flood, 정찰)에 쓰일 수 있어서 외부에서는 막는 경우가 많아요. 다만 무조건 전부 막기보다 필요한 종류는 허용하는 게 좋습니다.",
      ],
      points: [
        "ICMP = 네트워크의 <b>안내·오류 메시지</b> (3층, 포트 없음)",
        "ping = <b>Echo Request / Reply</b>",
        "traceroute = <b>TTL</b>을 늘리며 <b>Time Exceeded</b> 수집",
        "ping 실패 ≠ 서버 다운 (ICMP 차단일 수 있음)",
      ],
      practice: [
        { tag: "AWS", text: "EC2에 ping이 안 가면 보안 그룹 인바운드에 'ICMP - IPv4 / Echo Request'를 추가해야 해요. 기본으로는 막혀 있습니다." },
        { tag: "진단", text: "<code>ping -c 4</code>(Linux) / <code>ping -n 4</code>(Windows)로 지연과 손실률을, <code>tracert</code>로 어디서 느려지는지 확인해요. 챕터 14에서 실습합니다." },
      ],
      tables: [{
        title: "자주 보는 ICMP 메시지",
        head: ["타입", "이름", "의미", "누가 씀"],
        rows: [
          ["8 / 0", "Echo Request / Reply", "살아 있니? / 응", "ping"],
          ["3", "Destination Unreachable", "목적지(망·호스트·포트)에 갈 수 없음", "라우터·호스트"],
          ["11", "Time Exceeded", "TTL이 0이 되어 버림", "traceroute"],
          ["3 / 4", "Fragmentation Needed", "패킷이 너무 큼 (MTU 초과)", "경로 MTU 탐색"],
        ],
      }],
      terms: [
        ["ICMP", "Internet Control Message Protocol. 제어·오류 메시지"],
        ["TTL", "Time To Live. 패킷이 지날 수 있는 남은 라우터 수"],
        ["RTT", "왕복 시간. ping 결과의 time 값"],
        ["Echo Request / Reply", "ping이 보내는 질문 / 대답"],
      ],
    },

    /* ---------- 5-4 DNS ---------- */
    {
      id: "dns", file: "ch5/04-dns.html",
      title: "DNS",
      summary: "example.com 같은 도메인 이름을 IP 주소로 바꿔 주는 인터넷의 전화번호부",
      analogy: {
        icon: "📒", title: "전화번호부와 114 안내",
        text: [
          "친구 이름은 기억해도 전화번호는 기억하기 어렵죠. 그래서 <b>이름으로 번호를 찾아 주는 전화번호부</b>가 있어요.",
          "DNS는 인터넷의 전화번호부예요. 사람은 <code>google.com</code>을 입력하고, DNS가 <code>142.250.x.x</code> 같은 IP로 바꿔 줍니다. 전 세계 번호를 한 권에 다 담을 수 없어서 <b>층층이 나눠 관리</b>해요.",
        ],
      },
      scene: {
        nodes: [
          { id: "pc", icon: "💻", label: "내 PC", x: 90, y: 175 },
          { id: "res", icon: "🧭", label: "리졸버", sub: "통신사 DNS / 8.8.8.8", x: 320, y: 175 },
          { id: "root", icon: "🌳", label: "루트 서버 (.)", x: 620, y: 50, size: 56 },
          { id: "tld", icon: "🏷️", label: ".com 서버 (TLD)", x: 690, y: 175, size: 56 },
          { id: "auth", icon: "📗", label: "example.com 권한 서버", x: 620, y: 295, size: 56 },
        ],
        links: [{ from: "pc", to: "res" }, { from: "res", to: "root", dashed: true }, { from: "res", to: "tld", dashed: true }, { from: "res", to: "auth", dashed: true }],
      },
      steps: [
        { title: "① 리졸버에게 묻기", text: "브라우저에 example.com을 입력하면, PC는 먼저 자기 캐시를 보고 없으면 <b>리졸버</b>(보통 통신사나 공용 DNS)에게 \"example.com의 IP가 뭐야?\"라고 물어요.",
          do: [{ move: { path: "pc res", label: "example.com?" } }] },
        { title: "② 루트 서버", text: "리졸버도 모르면 맨 꼭대기 <b>루트 서버</b>에 물어요. 루트는 답 대신 \".com은 저 서버에게 물어봐\"라고 <b>안내</b>만 해 줍니다.",
          do: [{ move: [{ path: "res root", label: "example.com?", color: "purple" }, { path: "root res", label: ".com은 저기", color: "gray", delay: 1100 }] }] },
        { title: "③ TLD 서버 (.com)", text: ".com 서버도 \"example.com은 <b>이 권한 서버</b>가 관리해\"라고 안내해요.",
          do: [{ move: [{ path: "res tld", label: "example.com?", color: "purple" }, { path: "tld res", label: "권한 서버는 저기", color: "gray", delay: 1100 }] }] },
        { title: "④ 권한 서버: 진짜 답", text: "example.com의 <b>권한(authoritative) 서버</b>가 드디어 답을 줘요: <b>93.184.216.34</b>. 이 기록을 관리하는 곳이 바로 도메인을 산 곳의 DNS 설정(예: Route 53)입니다.",
          do: [{ move: [{ path: "res auth", label: "example.com?", color: "purple" }, { path: "auth res", label: "A 93.184.216.34", color: "green", delay: 1100 }] }, { hl: "auth" }] },
        { title: "⑤ 답 전달 + 캐시", text: "리졸버는 답을 PC에 주고 <b>TTL</b>(예: 300초) 동안 기억해요. 그동안 같은 질문은 루트까지 가지 않고 <b>바로</b> 답합니다.",
          do: [{ move: { path: "res pc", label: "93.184.216.34", color: "green" } }, { note: { id: "n", x: 320, y: 280, text: "캐시: TTL 300초 동안 기억", color: "orange" } }] },
      ],
      explain: [
        "<b>DNS(Domain Name System)</b>는 도메인 이름 ↔ IP 주소를 변환하는 <b>분산 데이터베이스</b>예요. 주로 UDP 53번(응답이 크면 TCP 53)을 씁니다.",
        "구조는 트리 모양이에요. <b>루트(.)</b> → <b>TLD</b>(.com, .jp, .kr) → <b>도메인의 권한 서버</b>. 리졸버가 위에서부터 차례로 물어 가는 과정을 <b>재귀 질의</b>(PC→리졸버)와 <b>반복 질의</b>(리졸버→각 서버)로 나눠 부르기도 해요.",
        "DNS에는 여러 <b>레코드 종류</b>가 있어요(아래 표). 레코드를 바꿔도 전 세계 리졸버의 캐시(TTL)가 만료되기 전까지는 옛 값이 보일 수 있는데, 이걸 흔히 'DNS 전파 시간'이라고 부릅니다.",
      ],
      points: [
        "DNS = <b>도메인 → IP</b> 전화번호부 (UDP/TCP 53)",
        "질의 순서: <b>리졸버 → 루트 → TLD → 권한 서버</b>",
        "답은 <b>TTL</b> 동안 캐시된다",
        "레코드: <b>A · AAAA · CNAME · MX · TXT · NS</b>",
      ],
      practice: [
        { tag: "AWS", text: "Route 53의 '호스팅 영역'이 권한 서버예요. ALB에 도메인을 붙일 때 CNAME 대신 <b>별칭(Alias) A 레코드</b>를 쓰면 루트 도메인(example.com)에도 붙일 수 있습니다." },
        { tag: "Docker", text: "docker-compose에서 Django가 <code>HOST: db</code>로 PostgreSQL을 찾는 건 Docker 내장 DNS(127.0.0.11)가 서비스 이름을 컨테이너 IP로 바꿔 주기 때문이에요." },
        { tag: "작업 팁", text: "도메인을 다른 서버로 옮기기 하루 전에 TTL을 60초로 낮춰 두면, 전환 후 옛 IP가 오래 남지 않아요. <code>nslookup</code>·<code>dig</code>로 확인합니다." },
      ],
      tables: [{
        title: "주요 DNS 레코드",
        head: ["레코드", "의미", "예"],
        rows: [
          ["A", "도메인 → IPv4", "example.com → 93.184.216.34"],
          ["AAAA", "도메인 → IPv6", "example.com → 2606:2800::1"],
          ["CNAME", "도메인 → 다른 도메인 (별명)", "www → example.com"],
          ["MX", "메일 받을 서버", "example.com → mail.example.com"],
          ["TXT", "임의 텍스트 (인증·SPF 등)", "v=spf1 include:amazonses.com ~all"],
          ["NS", "이 도메인의 권한 서버", "ns-123.awsdns-15.com"],
        ],
      }],
      terms: [
        ["리졸버 (Resolver)", "사용자 대신 DNS를 끝까지 찾아 주는 서버"],
        ["권한 서버 (Authoritative)", "해당 도메인의 정답을 가진 DNS 서버"],
        ["TLD", "Top Level Domain. .com, .jp 같은 최상위 도메인"],
        ["TTL", "DNS 답을 캐시해 두는 시간(초)"],
        ["hosts 파일", "DNS보다 먼저 확인하는 로컬 이름표 (/etc/hosts)"],
      ],
    },

    /* ---------- 5-5 Public DNS ---------- */
    {
      id: "public-dns", file: "ch5/05-public-dns.html",
      title: "공용 DNS (Google · Cloudflare · OpenDNS · Quad9)",
      summary: "누구나 쓸 수 있도록 공개된 DNS 리졸버. 속도·개인 정보·보안 필터링에 따라 고른다",
      analogy: {
        icon: "📞", title: "어느 114에 물어볼까",
        text: [
          "번호 안내는 통신사 114에 물어도 되지만, 더 빠르거나 친절하거나 스팸 번호를 걸러 주는 다른 안내 서비스를 골라 쓸 수도 있어요.",
          "DNS 리졸버도 기본은 통신사 것이지만, <b>Google·Cloudflare·OpenDNS·Quad9</b> 같은 공용 리졸버로 바꿀 수 있습니다. 각자 강점이 달라요.",
        ],
      },
      scene: {
        nodes: [
          { id: "pc", icon: "💻", label: "내 PC", x: 100, y: 170 },
          { id: "isp", kind: "box", label: "통신사 DNS (기본값)", x: 230, y: 300, w: 230, h: 44, color: "gray" },
          { id: "g", kind: "box", label: "Google  8.8.8.8", x: 510, y: 20, w: 270, h: 52, color: "blue" },
          { id: "cf", kind: "box", label: "Cloudflare  1.1.1.1", x: 510, y: 95, w: 270, h: 52, color: "orange" },
          { id: "od", kind: "box", label: "OpenDNS  208.67.222.222", x: 510, y: 170, w: 270, h: 52, color: "purple" },
          { id: "q9", kind: "box", label: "Quad9  9.9.9.9", x: 510, y: 245, w: 270, h: 52, color: "green" },
        ],
        links: [{ from: "pc", to: "isp", dashed: true }, { from: "pc", to: "g" }, { from: "pc", to: "cf" }, { from: "pc", to: "od" }, { from: "pc", to: "q9" }],
      },
      steps: [
        { title: "기본값: 통신사 DNS", text: "아무 설정도 안 하면 공유기가 DHCP로 알려 준 <b>통신사 DNS</b>를 써요. 대부분 문제없지만, 느리거나 장애가 날 때도 있어요.",
          do: [{ move: { path: "pc isp", label: "질의" } }, { hl: "isp" }] },
        { title: "Google Public DNS (8.8.8.8)", text: "가장 유명한 공용 DNS예요. 전 세계에 서버가 있어 <b>안정적</b>이고 외우기 쉬워요. 보조는 8.8.4.4.",
          do: [{ move: { path: "pc g", label: "질의" } }, { hl: "g" }] },
        { title: "Cloudflare (1.1.1.1)", text: "<b>빠른 응답 속도</b>와 <b>개인 정보 보호</b>(질의 기록을 짧게만 보관)를 내세워요. 악성 사이트 차단판(1.1.1.2), 성인물 차단판(1.1.1.3)도 있어요.",
          do: [{ move: { path: "pc cf", label: "질의", color: "orange" } }, { hl: "cf" }] },
        { title: "OpenDNS (Cisco)", text: "<b>필터링</b>에 강해요. 회사·학교가 계정을 만들어 성인·도박·피싱 사이트 차단 정책을 걸 수 있어요. 가족용 FamilyShield도 있습니다.",
          do: [{ move: { path: "pc od", label: "질의", color: "purple" } }, { hl: "od" }] },
        { title: "Quad9 (9.9.9.9)", text: "<b>보안</b>에 특화됐어요. 위협 정보 업체들의 데이터로 <b>악성 도메인을 자동 차단</b>하고, 비영리 단체가 운영해요.",
          do: [{ move: { path: "pc q9", label: "질의", color: "green" } }, { hl: "q9" }] },
        { title: "DNS도 암호화한다", text: "일반 DNS는 평문이라 중간에서 어디에 접속하는지 보여요. 그래서 공용 DNS들은 <b>DoH</b>(DNS over HTTPS)·<b>DoT</b>(DNS over TLS)로 질의를 암호화하는 방식도 지원합니다.",
          do: [{ note: { id: "n", x: 260, y: 40, text: "🔒 DoH · DoT 로 DNS 질의 암호화", color: "purple" } }] },
      ],
      explain: [
        "<b>공용 DNS 리졸버</b>는 ISP와 관계없이 누구나 쓸 수 있는 DNS 서버예요. PC·공유기·서버의 DNS 설정에 주소만 넣으면 바로 바꿀 수 있습니다.",
        "고르는 기준은 ① <b>속도</b>(내 위치에서 가까운 서버가 있는지) ② <b>개인 정보</b>(질의 기록을 얼마나 보관하는지) ③ <b>필터링</b>(악성·유해 사이트 차단) ④ <b>암호화 지원</b>(DoH/DoT)이에요.",
        "회사 네트워크에서는 내부 서버 이름(사내 도메인)을 풀어야 해서 사내 DNS를 쓰는 경우가 많아요. 마음대로 공용 DNS로 바꾸면 사내 시스템에 접속이 안 될 수 있으니 주의하세요.",
      ],
      points: [
        "<b>Google 8.8.8.8</b> = 안정성·대중성",
        "<b>Cloudflare 1.1.1.1</b> = 속도·개인 정보",
        "<b>OpenDNS</b> = 정책 필터링 (Cisco)",
        "<b>Quad9 9.9.9.9</b> = 악성 도메인 차단",
      ],
      practice: [
        { tag: "장애 대응", text: "'특정 사이트만 안 열린다'면 <code>nslookup 사이트 8.8.8.8</code>처럼 DNS 서버를 바꿔 질의해 보세요. 결과가 다르면 기본 DNS 쪽 문제입니다." },
        { tag: "AWS", text: "VPC 안의 EC2는 기본으로 Route 53 Resolver(VPC CIDR +2 주소)를 써요. 이걸 바꾸면 프라이빗 호스팅 영역 이름이 안 풀릴 수 있으니 주의하세요." },
      ],
      tables: [{
        title: "공용 DNS 비교",
        head: ["서비스", "주소 (IPv4)", "운영", "특징"],
        rows: [
          ["Google Public DNS", "8.8.8.8 / 8.8.4.4", "Google", "안정성, 대규모 인프라"],
          ["Cloudflare", "1.1.1.1 / 1.0.0.1", "Cloudflare", "빠른 속도, 개인 정보 보호, 필터 버전(1.1.1.2/1.1.1.3)"],
          ["OpenDNS", "208.67.222.222 / 208.67.220.220", "Cisco", "계정 기반 콘텐츠 필터링"],
          ["Quad9", "9.9.9.9 / 149.112.112.112", "비영리 재단", "악성 도메인 차단, 개인 정보 보호"],
        ],
      }],
      terms: [
        ["공용 DNS", "누구나 쓸 수 있는 DNS 리졸버"],
        ["DoH", "DNS over HTTPS. HTTPS로 DNS 질의 암호화"],
        ["DoT", "DNS over TLS. 853번 포트로 DNS 질의 암호화"],
        ["DNS 필터링", "위험·유해 도메인 질의에 답하지 않아 접속을 막는 것"],
      ],
    },

    /* ---------- 5-6 DHCP ---------- */
    {
      id: "dhcp", file: "ch5/06-dhcp.html",
      title: "DHCP",
      summary: "네트워크에 연결한 기기에 IP 주소·게이트웨이·DNS를 자동으로 나눠 주는 프로토콜",
      analogy: {
        icon: "🏨", title: "호텔 체크인",
        text: [
          "호텔에 도착하면 \"빈방 있나요?\" → \"305호 어떠세요?\" → \"305호로 할게요\" → \"네, 열쇠 여기요(2박)\". 방 번호를 직접 고르지 않아도 프런트가 정리해서 줘요.",
          "DHCP가 이 프런트예요. 새 기기가 들어오면 <b>IP 주소·서브넷 마스크·게이트웨이·DNS</b>를 정해진 기간(임대 기간) 동안 빌려줍니다.",
        ],
      },
      scene: { nodes: [C("새 노트북", "IP 없음 (0.0.0.0)"), S("DHCP 서버", "공유기", "🛎️")], links: [{ from: "c", to: "s" }] },
      steps: [
        { title: "D: Discover (빈방 있나요?)", text: "IP가 없는 노트북은 누가 DHCP 서버인지도 몰라요. 그래서 <b>브로드캐스트</b>로 \"DHCP 서버 누구 있어요?\"라고 외칩니다.",
          do: [{ move: { path: "c s", label: "📣 Discover", color: "purple" } }] },
        { title: "O: Offer (이 주소 어때요?)", text: "DHCP 서버가 \"<b>192.168.0.23</b> 쓸래요?\"라고 제안해요. 게이트웨이·DNS·임대 기간 정보도 함께 보냅니다.",
          do: [{ move: { path: "s c", label: "Offer .23", color: "green" } }] },
        { title: "R: Request (그걸로 할게요)", text: "노트북이 \"192.168.0.23을 쓰겠습니다\"라고 요청해요. 서버가 여러 대일 수 있어서 이것도 브로드캐스트로 알립니다.",
          do: [{ move: { path: "c s", label: "Request .23", color: "purple" } }] },
        { title: "A: Ack (확정!)", text: "서버가 <b>확정(ACK)</b>하면 노트북은 IP 설정을 마치고 통신을 시작해요. 네 단계 앞 글자를 따서 <b>DORA</b>라고 외웁니다.",
          do: [{ move: { path: "s c", label: "ACK ✓", color: "green" } }, { sub: { c: "192.168.0.23 · GW .1 · DNS 8.8.8.8" } }, { hl: "c" }] },
        { title: "임대 기간과 갱신", text: "IP는 <b>빌린 것</b>이에요. 임대 기간의 절반쯤 지나면 노트북이 알아서 연장을 요청하고, 나간 기기의 주소는 기간이 끝나면 다른 기기에게 돌아갑니다.",
          do: [{ note: { id: "n", x: 400, y: 60, text: "임대(Lease) 24시간 → 12시간쯤 자동 갱신", color: "orange" } }] },
      ],
      explain: [
        "<b>DHCP(Dynamic Host Configuration Protocol)</b>는 IP 주소와 네트워크 설정을 자동으로 배정하는 프로토콜이에요. UDP 67(서버)·68(클라이언트)을 쓰고, 과정은 <b>Discover → Offer → Request → Ack (DORA)</b>예요.",
        "서버는 관리자가 정한 <b>주소 풀</b>(예: .100~.200)에서 빌려주고, 프린터처럼 주소가 바뀌면 곤란한 기기는 <b>MAC 주소별 고정 예약</b>을 걸어 둬요. 서버들은 보통 DHCP 대신 고정 IP를 직접 설정합니다.",
        "DHCP는 브로드캐스트를 쓰므로 라우터를 넘지 못해요. 서브넷마다 서버를 두거나, 라우터가 요청을 중계하는 <b>DHCP 릴레이</b>를 설정합니다. DHCP 서버를 못 찾으면 PC는 <b>169.254.x.x</b>를 스스로 붙여요.",
      ],
      points: [
        "DHCP = IP·마스크·게이트웨이·DNS <b>자동 배정</b>",
        "순서 <b>DORA</b>: Discover → Offer → Request → Ack",
        "주소는 <b>임대</b>, 기간 내 자동 갱신",
        "169.254.x.x가 보이면 <b>DHCP 실패</b>",
      ],
      practice: [
        { tag: "Windows", text: "<code>ipconfig /release</code> → <code>ipconfig /renew</code>는 DHCP 주소를 반납했다가 다시 받는 명령이에요. 와이파이 연결 문제의 단골 처방입니다." },
        { tag: "AWS", text: "VPC에도 DHCP가 있어서 EC2는 사설 IP·DNS 서버를 자동으로 받아요. 'DHCP 옵션 세트'로 DNS 서버나 도메인 이름을 바꿀 수 있습니다." },
      ],
      tables: [{
        title: "DHCP가 나눠 주는 정보",
        head: ["항목", "예", "없으면?"],
        rows: [
          ["IP 주소", "192.168.0.23", "통신 불가 (169.254.x.x)"],
          ["서브넷 마스크", "255.255.255.0", "같은 네트워크 판단 불가"],
          ["기본 게이트웨이", "192.168.0.1", "사내만 되고 인터넷 불가"],
          ["DNS 서버", "192.168.0.1 또는 8.8.8.8", "IP로는 되는데 도메인으로는 안 됨"],
          ["임대 기간", "24시간", "-"],
        ],
      }],
      terms: [
        ["DORA", "Discover·Offer·Request·Ack 네 단계"],
        ["임대 (Lease)", "IP를 빌려 쓰는 기간"],
        ["DHCP 예약", "특정 MAC 주소에 항상 같은 IP를 주는 설정"],
        ["DHCP 릴레이", "다른 서브넷의 DHCP 요청을 서버로 중계하는 기능"],
      ],
    },

    /* ---------- 5-7 HTTP / HTTPS ---------- */
    {
      id: "http", file: "ch5/07-http.html",
      title: "HTTP / HTTPS",
      summary: "웹에서 요청과 응답을 주고받는 규칙. HTTPS는 여기에 TLS 암호화를 더한 것",
      analogy: {
        icon: "🍽️", title: "식당 주문서",
        text: [
          "손님은 정해진 양식의 <b>주문서</b>(메뉴, 수량, 요청 사항)를 내고, 주방은 <b>음식과 영수증</b>(성공/품절 같은 결과 표시)을 돌려줘요. 주문이 끝나면 주방은 그 손님을 기억하지 않아요.",
          "HTTP의 요청(메서드·경로·헤더·본문)과 응답(상태 코드·헤더·본문)이 이 주문서와 영수증이에요. <b>HTTPS</b>는 주문서를 <b>봉인된 봉투</b>에 넣어 주고받는 것입니다.",
        ],
      },
      scene: { nodes: [C("브라우저 / React", ""), S("Django (DRF)", ":443", "🐍")], links: [{ from: "c", to: "s" }] },
      steps: [
        { title: "요청 (Request)", text: "클라이언트가 <b>메서드 + 경로 + 헤더 (+ 본문)</b>을 보내요. 예: <code>GET /api/items</code>, 헤더에는 Host, Authorization, Content-Type 등이 들어갑니다.",
          do: [{ move: { path: "c s", label: "GET /api/items" } }, { note: { id: "rq", x: 230, y: 40, text: "GET /api/items HTTP/1.1\nHost: app.example.com\nAuthorization: Bearer …" } }] },
        { title: "응답 (Response)", text: "서버는 <b>상태 코드 + 헤더 + 본문</b>을 돌려줘요. <code>200 OK</code>와 JSON 데이터.",
          do: [{ clearNotes: true }, { move: { path: "s c", label: "200 OK + JSON", color: "green" } }, { note: { id: "rs", x: 570, y: 40, text: "HTTP/1.1 200 OK\nContent-Type: application/json\n[{\"id\":1, …}]", color: "green" } }] },
        { title: "무상태 (Stateless)", text: "HTTP는 요청 하나하나가 <b>독립적</b>이라 서버는 이전 요청을 기억하지 않아요. 그래서 로그인 상태는 <b>쿠키·세션·토큰</b>을 매 요청에 실어 보내 유지합니다.",
          do: [{ clearNotes: true }, { move: [{ path: "c s", label: "Cookie: sessionid=…" }, { path: "c s", label: "Cookie: sessionid=…", delay: 800 }] }] },
        { title: "HTTPS = HTTP + TLS", text: "HTTP는 평문이라 중간에서 비밀번호까지 다 보여요. <b>HTTPS</b>는 TLS로 암호화된 통로 안에서 HTTP를 주고받아요(기본 포트 443). 내용은 똑같고 포장만 달라집니다.",
          do: [{ move: [{ path: "c s", label: "🔒 암호화된 요청" }, { path: "s c", label: "🔒 암호화된 응답", color: "green", delay: 1200 }] }] },
        { title: "HTTP 버전의 발전", text: "<b>1.1</b>: 연결 재사용(keep-alive) / <b>2</b>: 한 연결로 여러 요청 동시 처리(멀티플렉싱), 헤더 압축 / <b>3</b>: TCP 대신 <b>QUIC(UDP)</b> 위에서 동작해 연결이 더 빠르고 손실에 강해요.",
          do: [{ note: { id: "v", x: 400, y: 280, text: "HTTP/1.1 → HTTP/2 → HTTP/3 (QUIC)", color: "purple" } }] },
      ],
      explain: [
        "<b>HTTP(HyperText Transfer Protocol)</b>는 웹의 7층 프로토콜로, 클라이언트가 요청하고 서버가 응답하는 구조예요. 요청은 <b>메서드·URL·헤더·본문</b>, 응답은 <b>상태 코드·헤더·본문</b>으로 구성됩니다.",
        "HTTP는 <b>무상태(stateless)</b>라서 서버가 요청 사이의 상태를 기억하지 않아요. 상태가 필요하면 쿠키(Django 세션), JWT 같은 토큰을 매 요청 헤더에 담아 보냅니다.",
        "<b>HTTPS</b>는 HTTP를 <b>TLS</b>로 암호화한 것으로, 도청·변조·가짜 서버를 막아요. 요즘 브라우저는 HTTP 사이트에 '주의 요함'을 표시하고, 쿠키의 Secure 속성, HTTP/2 같은 기능도 사실상 HTTPS에서만 쓸 수 있어요.",
      ],
      points: [
        "요청 = <b>메서드 + URL + 헤더 + 본문</b>",
        "응답 = <b>상태 코드 + 헤더 + 본문</b>",
        "HTTP는 <b>무상태</b> → 쿠키·토큰으로 상태 유지",
        "HTTPS = HTTP + <b>TLS 암호화</b> (443)",
      ],
      practice: [
        { tag: "DRF", text: "ViewSet의 list/retrieve/create/update/destroy가 GET/GET/POST/PUT·PATCH/DELETE에 대응해요. 생성 성공에 <code>201</code>, 검증 실패에 <code>400</code>, 권한 없음에 <code>403</code>을 돌려주는 게 HTTP 약속에 맞는 설계입니다." },
        { tag: "Django", text: "Nginx나 ALB에서 HTTPS를 처리하면 Django는 HTTP로 받아요. <code>SECURE_PROXY_SSL_HEADER</code>, <code>SECURE_SSL_REDIRECT</code>, <code>SESSION_COOKIE_SECURE</code>를 같이 설정해야 리다이렉트 루프나 쿠키 문제가 생기지 않아요." },
        { tag: "React", text: "개발자 도구 Network 탭에서 요청을 클릭하면 Headers / Payload / Response 탭이 이 페이지의 요청·응답 구조와 정확히 같아요." },
      ],
      tables: [
        { title: "주요 메서드", head: ["메서드", "의미", "본문", "멱등성"],
          rows: [["GET", "조회", "없음", "O"], ["POST", "생성·처리", "있음", "X"], ["PUT", "전체 수정(교체)", "있음", "O"], ["PATCH", "일부 수정", "있음", "X"], ["DELETE", "삭제", "보통 없음", "O"]] },
        { title: "상태 코드", head: ["범위", "의미", "자주 보는 코드"],
          rows: [["1xx", "진행 중", "101 Switching Protocols (WebSocket)"], ["2xx", "성공", "200 OK · 201 Created · 204 No Content"], ["3xx", "다른 곳으로", "301 영구 이동 · 302 임시 이동 · 304 캐시 사용"],
            ["4xx", "클라이언트 잘못", "400 · 401 인증 필요 · 403 권한 없음 · 404 · 429 요청 과다"], ["5xx", "서버 잘못", "500 · 502 Bad Gateway · 503 · 504 Gateway Timeout"]] },
      ],
      terms: [
        ["메서드", "요청의 동작 종류 (GET, POST…)"],
        ["상태 코드", "응답 결과를 나타내는 세 자리 숫자"],
        ["무상태", "서버가 이전 요청을 기억하지 않는 성질"],
        ["멱등성", "같은 요청을 여러 번 해도 결과가 같은 성질"],
        ["502 / 504", "리버스 프록시가 뒤의 앱 서버에서 응답을 못 받았을 때 (앱 다운 / 시간 초과)"],
      ],
    },

    /* ---------- 5-8 TLS ---------- */
    {
      id: "tls", file: "ch5/08-tls.html",
      title: "SSL / TLS",
      summary: "통신을 암호화하고, 접속한 서버가 진짜인지 인증서로 확인하는 보안 프로토콜",
      analogy: {
        icon: "🔐", title: "신분증 확인 후 비밀 금고 대화",
        text: [
          "은행 창구에서 직원이 <b>신분증(인증서)</b>을 보여 주고, 그 신분증이 <b>정부(인증기관)</b>가 발급한 진짜인지 확인한 다음, 둘만 아는 <b>암호(세션 키)</b>를 정해서 그걸로 대화해요.",
          "TLS가 정확히 이 순서예요. ① 서버 신원 확인 ② 둘만 아는 키 만들기 ③ 그 키로 암호화된 대화.",
        ],
      },
      scene: {
        nodes: [C("브라우저"), S("웹 서버", "인증서 보유", "🖥️"),
          { id: "ca", icon: "🏛️", label: "인증기관 (CA)", sub: "Let's Encrypt, DigiCert…", x: 400, y: 55, size: 58 }],
        links: [{ from: "c", to: "s" }, { from: "ca", to: "s", dashed: true, label: "인증서 발급" }, { from: "c", to: "ca", dashed: true }],
      },
      steps: [
        { title: "ClientHello", text: "브라우저가 \"안녕, 나는 TLS 1.3이랑 이런 암호 방식들을 쓸 수 있어\" + 난수를 보내요.",
          do: [{ move: { path: "c s", label: "ClientHello" } }] },
        { title: "ServerHello + 인증서", text: "서버가 사용할 암호 방식을 고르고, <b>인증서</b>(도메인 이름, 공개키, 발급 기관의 서명)를 보내요.",
          do: [{ move: { path: "s c", label: "ServerHello + 📜 인증서", color: "green" } }] },
        { title: "인증서 검증", text: "브라우저는 인증서가 ① <b>믿을 수 있는 CA</b>가 서명했는지 ② <b>도메인 이름이 맞는지</b> ③ <b>유효 기간</b> 안인지 확인해요. 하나라도 틀리면 '안전하지 않은 연결' 경고가 떠요.",
          do: [{ hl: "ca c" }, { note: { id: "n1", x: 230, y: 280, text: "✓ CA 서명  ✓ 도메인 일치  ✓ 기간 OK", color: "green" } }] },
        { title: "키 교환 → 세션 키", text: "양쪽이 키 교환(ECDHE)으로 <b>둘만 아는 세션 키</b>를 만들어요. 중간에서 엿본 사람은 이 키를 계산할 수 없습니다.",
          do: [{ clearNotes: true }, { move: [{ path: "c s", label: "키 교환", color: "purple" }, { path: "s c", label: "Finished", color: "purple", delay: 1000 }] },
            { note: { id: "n2", x: 400, y: 280, text: "🔑 세션 키 (양쪽만 앎)", color: "purple" } }] },
        { title: "암호화된 통신", text: "이제 HTTP 요청·응답이 세션 키로 <b>암호화</b>되어 오가요. 중간에서 보면 의미 없는 바이트일 뿐이고, 바꾸면 들통납니다(무결성).",
          do: [{ clearNotes: true }, { move: [{ path: "c s", label: "🔒 a8f3…" }, { path: "s c", label: "🔒 9c1e…", color: "green", delay: 1100 }] }] },
      ],
      explain: [
        "<b>TLS(Transport Layer Security)</b>는 통신의 <b>기밀성</b>(암호화), <b>무결성</b>(변조 탐지), <b>인증</b>(서버가 진짜인지)을 제공하는 프로토콜이에요. <b>SSL</b>은 TLS의 옛 이름이자 이전 버전으로, SSL 3.0·TLS 1.0·1.1은 취약해서 더 이상 쓰지 않아요. 지금 표준은 <b>TLS 1.2와 1.3</b>입니다.",
        "<b>인증서</b>는 \"이 공개키는 example.com의 것\"이라고 <b>인증기관(CA)</b>이 서명한 문서예요. 브라우저와 OS에는 믿을 수 있는 루트 CA 목록이 내장돼 있어서, 서버 인증서 → 중간 CA → 루트 CA로 이어지는 <b>인증서 체인</b>을 따라 검증합니다.",
        "처음 키를 정할 때는 비대칭 암호(공개키·개인키)를, 이후 실제 데이터에는 빠른 대칭 암호(세션 키)를 써요. 둘을 섞는 게 TLS의 핵심 설계예요(챕터 10 암호화 기초).",
      ],
      points: [
        "TLS = <b>암호화 + 무결성 + 서버 인증</b>",
        "SSL은 옛 이름, 지금은 <b>TLS 1.2 / 1.3</b>",
        "인증서 검증: <b>CA 서명 · 도메인 · 유효 기간</b>",
        "핸드셰이크로 <b>세션 키</b>를 만든 뒤 대칭 암호로 통신",
      ],
      practice: [
        { tag: "AWS", text: "<b>ACM</b>(AWS Certificate Manager)에서 무료 인증서를 받아 ALB·CloudFront에 붙이면 갱신까지 자동이에요. 단, EC2에 직접 설치하는 용도로는 내보낼 수 없습니다." },
        { tag: "Nginx", text: "EC2에서 직접 HTTPS를 할 땐 <b>Let's Encrypt + certbot</b>을 많이 써요. 인증서가 90일짜리라 자동 갱신(cron)을 꼭 확인하세요. '인증서 만료'는 아주 흔한 장애 원인입니다." },
        { tag: "디버깅", text: "<code>curl -vI https://도메인</code>이나 브라우저 주소창의 자물쇠를 누르면 인증서의 발급 기관, 만료일, 도메인(SAN)을 볼 수 있어요." },
      ],
      tables: [{
        title: "인증서 종류",
        head: ["종류", "확인 수준", "예"],
        rows: [
          ["DV (도메인 검증)", "도메인 소유만 확인", "Let's Encrypt, ACM"],
          ["OV (조직 검증)", "회사 실재 여부까지 확인", "기업 사이트"],
          ["EV (확장 검증)", "엄격한 조직 심사", "금융기관 (예전엔 주소창 녹색 표시)"],
          ["와일드카드", "*.example.com 하위 도메인 전체", "여러 서브도메인을 하나로"],
        ],
      }],
      terms: [
        ["TLS / SSL", "통신 암호화 프로토콜 / 그 옛 버전 이름"],
        ["인증서", "도메인과 공개키를 CA가 서명으로 보증한 문서"],
        ["CA", "Certificate Authority. 인증서를 발급하는 신뢰 기관"],
        ["핸드셰이크", "암호 방식·키를 정하는 초기 협상 과정"],
        ["SNI", "한 IP에서 여러 도메인 인증서를 구분하려고 ClientHello에 도메인을 넣는 확장"],
      ],
    },

    /* ---------- 5-9 SSH ---------- */
    {
      id: "ssh", file: "ch5/09-ssh.html",
      title: "SSH",
      summary: "원격 서버에 암호화된 통로로 접속해 명령을 실행하는 프로토콜 (포트 22)",
      analogy: {
        icon: "🗝️", title: "전용 열쇠로 여는 비밀 통로",
        text: [
          "회사 서버실에 원격으로 들어가는 <b>비밀 통로</b>가 있어요. 문 앞에서 먼저 \"이 건물이 진짜 우리 회사 건물 맞나?\"를 확인하고(호스트 키), 내가 가진 <b>전용 열쇠(개인키)</b>가 문에 등록된 <b>자물쇠(공개키)</b>에 맞으면 들어갈 수 있어요.",
          "통로 안의 대화는 모두 암호화돼서 밖에서는 알아들을 수 없어요.",
        ],
      },
      scene: {
        nodes: [
          C("내 PC", "개인키 my-key.pem"),
          S("EC2", "authorized_keys에 공개키", "🖥️"),
          { id: "db", icon: "🗄️", label: "RDS (프라이빗)", sub: ":5432", x: 690, y: 282, size: 50, hidden: true },
        ],
        links: [{ from: "c", to: "s", label: ":22" }, { from: "s", to: "db", hidden: true }],
      },
      steps: [
        { title: "접속 + 서버 확인", text: "<code>ssh ec2-user@서버</code>로 22번 포트에 접속하면, 서버가 <b>호스트 키</b>를 보여 줘요. 처음엔 \"이 지문 믿을래?\"라고 묻고, 기억해 둔 키와 다르면 경고합니다(가짜 서버 방지).",
          do: [{ move: [{ path: "c s", label: "접속 :22" }, { path: "s c", label: "호스트 키 🔏", color: "purple", delay: 1000 }] }] },
        { title: "암호화 통로 만들기", text: "TLS처럼 키 교환으로 <b>세션 키</b>를 만들고, 이후 모든 내용(비밀번호 포함)을 암호화해요.",
          do: [{ note: { id: "n1", x: 400, y: 60, text: "🔒 암호화 채널 수립", color: "purple" } }] },
        { title: "키 인증", text: "서버가 \"네가 진짜 열쇠 주인이면 이 문제를 풀어 봐\"라고 내면, PC가 <b>개인키로 서명</b>해 답해요. 서버는 등록된 <b>공개키</b>로 서명을 검증합니다. 개인키는 절대 네트워크로 나가지 않아요.",
          do: [{ clearNotes: true }, { move: [{ path: "s c", label: "문제(챌린지)", color: "orange" }, { path: "c s", label: "개인키 서명 ✍️", delay: 1100 }] }] },
        { title: "로그인 성공", text: "검증이 끝나면 원격 셸이 열려요. 이제 입력하는 명령이 서버에서 실행됩니다.",
          do: [{ hl: "s" }, { move: { path: "c s", label: "$ docker ps", color: "green" } }] },
        { title: "덤: SSH 터널 (포트 포워딩)", text: "프라이빗 서브넷의 RDS처럼 직접 못 가는 곳도, EC2를 <b>발판</b>으로 SSH 통로를 뚫어 접속할 수 있어요. <code>ssh -L 5432:rds주소:5432 ec2</code> 후 내 PC의 localhost:5432로 붙으면 됩니다.",
          do: [{ show: "db s-db" }, { move: { path: "c s db", label: "터널 → :5432", color: "purple" } }] },
      ],
      explain: [
        "<b>SSH(Secure Shell)</b>는 원격 접속을 위한 암호화 프로토콜로, 평문이던 옛 Telnet을 대체했어요. 기본 포트는 <b>TCP 22</b>이고, 원격 명령 실행·파일 전송(SCP/SFTP)·포트 포워딩까지 할 수 있습니다.",
        "인증 방식은 <b>비밀번호</b>와 <b>공개키</b> 두 가지예요. 공개키 방식은 <code>ssh-keygen</code>으로 키 쌍을 만들고, 공개키를 서버의 <code>~/.ssh/authorized_keys</code>에 등록해요. 비밀번호 추측 공격에 강해서 서버에서는 공개키 방식이 표준입니다.",
        "처음 접속한 서버의 호스트 키는 <code>~/.ssh/known_hosts</code>에 저장돼요. 나중에 같은 주소인데 키가 다르면 'REMOTE HOST IDENTIFICATION HAS CHANGED' 경고가 뜨는데, 서버를 새로 만든 게 아니라면 중간자 공격을 의심해야 해요.",
      ],
      points: [
        "SSH = <b>암호화된 원격 접속</b> (TCP 22)",
        "<b>호스트 키</b>로 서버 확인, <b>공개키</b>로 사용자 인증",
        "개인키는 <b>내 PC에만</b>, 공개키는 서버의 authorized_keys에",
        "<b>-L 포트 포워딩</b>으로 프라이빗 자원에 터널 접속",
      ],
      practice: [
        { tag: "AWS", text: "EC2 키 페어의 .pem이 개인키예요. 'UNPROTECTED PRIVATE KEY FILE' 오류가 나면 <code>chmod 400 key.pem</code>으로 권한을 줄이세요. 요즘은 22번을 열지 않고 <b>SSM Session Manager</b>로 접속하는 방식도 권장됩니다." },
        { tag: "보안 그룹", text: "SSH(22)는 <code>0.0.0.0/0</code>이 아니라 회사 IP/32만 허용하는 게 기본이에요. 열어 두면 몇 분 만에 전 세계에서 로그인 시도가 들어옵니다." },
        { tag: "VS Code", text: "VS Code의 Remote-SSH도 SSH 위에서 동작해요. <code>~/.ssh/config</code>에 Host·HostName·User·IdentityFile을 적어 두면 <code>ssh 별명</code>으로 바로 접속할 수 있습니다." },
      ],
      tables: [{
        title: "SSH 관련 파일",
        head: ["파일", "위치", "역할"],
        rows: [
          ["id_ed25519 / key.pem", "내 PC", "개인키 (절대 공유 금지)"],
          ["id_ed25519.pub", "내 PC", "공개키 (서버에 등록)"],
          ["authorized_keys", "서버 ~/.ssh/", "로그인 허용할 공개키 목록"],
          ["known_hosts", "내 PC ~/.ssh/", "접속했던 서버의 호스트 키"],
          ["config", "내 PC ~/.ssh/", "접속 별명·옵션 설정"],
        ],
      }],
      terms: [
        ["SSH", "Secure Shell. 암호화된 원격 접속"],
        ["공개키 / 개인키", "서버에 등록하는 키 / 나만 가진 키"],
        ["호스트 키", "서버가 자신을 증명하는 키"],
        ["포트 포워딩", "SSH 통로로 다른 포트를 중계하는 것"],
        ["배스천 호스트", "프라이빗 자원에 접속하기 위한 발판 서버"],
      ],
    },

    /* ---------- 5-10 FTP / SFTP ---------- */
    {
      id: "ftp", file: "ch5/10-ftp.html",
      title: "FTP / SFTP",
      summary: "파일을 주고받는 프로토콜. 평문인 FTP 대신 SSH 위에서 암호화하는 SFTP를 쓴다",
      analogy: {
        icon: "📦", title: "투명 택배 상자 vs 잠긴 금고 택배",
        text: [
          "<b>FTP</b>는 투명한 상자에 서류와 <b>열쇠(비밀번호)</b>까지 넣어 보내는 거예요. 배달 중에 누구나 들여다볼 수 있어요.",
          "<b>SFTP</b>는 이미 만들어 둔 <b>SSH 금고 통로</b>로 파일을 보내요. 비밀번호도 파일 내용도 밖에서는 보이지 않습니다.",
        ],
      },
      scene: {
        nodes: [C("내 PC"), S("파일 서버", "", "🗂️"), { id: "bad", icon: "😈", label: "도청자", x: 400, y: 300, size: 54 }],
        links: [{ id: "ctl", from: "c", to: "s" }],
      },
      steps: [
        { title: "FTP: 제어 연결 (21번)", text: "FTP는 먼저 <b>21번 포트</b>로 제어 연결을 맺고 USER, PASS, LIST 같은 명령을 주고받아요.",
          do: [{ move: { path: "c s", label: "USER / PASS" } }] },
        { title: "FTP: 데이터는 따로", text: "실제 파일은 <b>별도의 데이터 연결</b>로 보내요(액티브는 20번, 패시브는 서버가 정한 포트). 연결이 두 개라 방화벽·NAT 설정이 까다로워요.",
          do: [{ move: [{ path: "c s", label: "LIST" }, { path: "s c", label: "📄 파일 (데이터 연결)", color: "green", delay: 900 }] }] },
        { title: "FTP의 치명적 문제: 평문", text: "모든 내용이 <b>암호화되지 않아요</b>. 같은 네트워크의 도청자는 <b>비밀번호와 파일 내용</b>을 그대로 볼 수 있습니다.",
          do: [{ hl: "bad" }, { move: { path: "c s", label: "PASS hunter2", color: "red" } }, { note: { id: "n", x: 400, y: 230, text: "👀 PASS hunter2 … 다 보임", color: "red" } }] },
        { title: "SFTP: SSH 위에서", text: "<b>SFTP</b>는 SSH(22번) 연결 <b>하나</b> 안에서 파일을 주고받아요. 인증도 SSH 키를 그대로 쓰고, 모든 내용이 암호화됩니다.",
          do: [{ clearNotes: true }, { move: [{ path: "c s", label: "🔒 SFTP :22" }, { path: "s c", label: "🔒 파일", color: "green", delay: 1100 }] },
            { note: { id: "n2", x: 400, y: 230, text: "도청자: 의미 없는 암호문뿐", color: "green" } }] },
      ],
      explain: [
        "<b>FTP(File Transfer Protocol)</b>는 오래된 파일 전송 프로토콜로, <b>제어 연결(21)</b>과 <b>데이터 연결(20 또는 임의 포트)</b>을 따로 써요. 액티브 모드는 서버가 클라이언트로 데이터 연결을 거는데 NAT 뒤에서는 실패하기 쉬워서, 클라이언트가 연결을 거는 <b>패시브 모드</b>를 주로 씁니다.",
        "FTP는 <b>평문</b>이라 지금은 보안상 쓰지 않는 게 원칙이에요. 대안은 두 가지: <b>FTPS</b>(FTP에 TLS를 입힌 것)와 <b>SFTP</b>(SSH 기반의 전혀 다른 프로토콜). 이름이 비슷하지만 SFTP는 FTP와 관계가 없어요.",
        "실무에서는 SSH가 이미 열려 있는 서버라면 SFTP나 SCP를 쓰고, 거래처와 파일을 정기적으로 주고받는 경우에는 AWS Transfer Family 같은 관리형 SFTP 서비스나 S3를 많이 씁니다.",
      ],
      points: [
        "FTP = <b>제어(21) + 데이터</b> 두 연결, <b>평문</b> → 사용 금지",
        "<b>SFTP</b> = SSH(22) 위의 파일 전송, 암호화",
        "<b>FTPS</b> = FTP + TLS (SFTP와 다름)",
        "패시브 모드 = NAT·방화벽 친화적인 FTP 방식",
      ],
      practice: [
        { tag: "서버", text: "EC2에 파일을 올릴 때 FTP 서버를 따로 설치하지 말고 <code>scp -i key.pem file ec2-user@서버:~/</code>나 WinSCP·FileZilla의 <b>SFTP 모드</b>를 쓰세요. SSH 키 그대로 됩니다." },
        { tag: "업무", text: "고객사가 'FTP로 받아 주세요'라고 하면, FTPS나 SFTP가 가능한지 먼저 확인하는 게 보안상 좋아요. 정말 FTP밖에 안 되면 VPN 안에서만 쓰도록 제한합니다." },
      ],
      tables: [{
        title: "파일 전송 방식 비교",
        head: ["방식", "포트", "암호화", "기반", "특징"],
        rows: [
          ["FTP", "21 (+20/임의)", "없음", "자체", "평문, 연결 2개"],
          ["FTPS", "21 / 990", "TLS", "FTP", "인증서 필요, 방화벽 설정 복잡"],
          ["SFTP", "22", "SSH", "SSH", "연결 1개, SSH 키 사용"],
          ["SCP", "22", "SSH", "SSH", "간단한 복사 전용"],
        ],
      }],
      terms: [
        ["FTP", "File Transfer Protocol. 평문 파일 전송"],
        ["액티브 / 패시브 모드", "데이터 연결을 서버가 / 클라이언트가 거는 방식"],
        ["FTPS", "TLS로 암호화한 FTP"],
        ["SFTP", "SSH File Transfer Protocol"],
      ],
    },

    /* ---------- 5-11 SMTP / IMAP ---------- */
    {
      id: "mail", file: "ch5/11-mail.html",
      title: "SMTP / IMAP (메일 프로토콜)",
      summary: "메일을 보내고 서버끼리 전달하는 SMTP, 받은 메일을 읽고 동기화하는 IMAP",
      analogy: {
        icon: "✉️", title: "우체통과 사서함",
        text: [
          "편지를 <b>우체통에 넣고(SMTP)</b>, 우체국끼리 <b>배송(SMTP)</b>하면, 받는 사람의 <b>사서함</b>에 도착해요. 받는 사람은 사서함을 열어 편지를 <b>읽어요(IMAP)</b>.",
          "보내기와 읽기가 다른 프로토콜이라는 게 핵심이에요. SMTP는 '밀어 넣기', IMAP은 '가져와 보기'입니다.",
        ],
      },
      scene: {
        nodes: [
          { id: "me", icon: "📧", label: "내 메일 앱", x: 80, y: 180, size: 58 },
          { id: "ms", icon: "📮", label: "내 메일 서버", sub: "SMTP", x: 280, y: 180, size: 60 },
          { id: "ts", icon: "📬", label: "상대 메일 서버", sub: "메일함 보관", x: 520, y: 180, size: 60 },
          { id: "you", icon: "📱", label: "상대 메일 앱", x: 720, y: 180, size: 58 },
          { id: "dns", icon: "📒", label: "DNS (MX)", x: 400, y: 50, size: 50 },
        ],
        links: [{ from: "me", to: "ms" }, { from: "ms", to: "ts" }, { from: "ts", to: "you" }, { from: "ms", to: "dns", dashed: true }],
      },
      steps: [
        { title: "① 보내기: 앱 → 내 서버 (SMTP)", text: "메일 앱은 <b>SMTP</b>로 내 메일 서버에 메일을 넘겨요. 보통 <b>587번</b>(제출용, STARTTLS)이나 465번(TLS)을 쓰고, 로그인 인증을 합니다.",
          do: [{ move: { path: "me ms", label: "SMTP :587" } }] },
        { title: "② 받는 서버 찾기 (MX)", text: "내 서버는 받는 주소의 도메인(@example.com)의 <b>MX 레코드</b>를 DNS에 물어 '이 도메인의 메일은 어느 서버가 받나'를 알아내요.",
          do: [{ move: [{ path: "ms dns", label: "MX?", color: "purple" }, { path: "dns ms", label: "mail.example.com", color: "purple", delay: 900 }] }] },
        { title: "③ 서버 → 서버 (SMTP)", text: "메일 서버끼리도 <b>SMTP(25번)</b>로 전달해요. 받은 서버는 상대의 <b>메일함</b>에 저장합니다.",
          do: [{ move: { path: "ms ts", label: "SMTP :25", color: "orange" } }, { hl: "ts" }] },
        { title: "④ 읽기 (IMAP)", text: "상대는 <b>IMAP(993, TLS)</b>으로 메일함을 봐요. 메일은 <b>서버에 남아 있고</b> 읽음·폴더 상태가 동기화되어서, 폰과 PC에서 같은 상태로 보입니다. (옛 방식 POP3는 내려받고 지우는 방식)",
          do: [{ move: [{ path: "you ts", label: "IMAP :993", color: "green" }, { path: "ts you", label: "📩 메일", color: "green", delay: 1000 }] }] },
        { title: "스팸·사칭 막기: SPF·DKIM·DMARC", text: "받는 서버는 DNS의 <b>SPF</b>(보낼 수 있는 서버 목록), <b>DKIM</b>(전자 서명), <b>DMARC</b>(실패 시 처리 정책)를 확인해 사칭 메일을 걸러요. 이게 없으면 내 서비스 메일이 스팸함으로 가요.",
          do: [{ note: { id: "n", x: 520, y: 290, text: "SPF ✓  DKIM ✓  DMARC ✓ → 받은편지함", color: "green" } }] },
      ],
      explain: [
        "<b>SMTP(Simple Mail Transfer Protocol)</b>는 메일을 <b>보내고 전달</b>하는 프로토콜이에요. 클라이언트 → 서버 제출은 587(STARTTLS)·465(TLS), 서버 ↔ 서버 전달은 25번을 씁니다. 받는 서버는 DNS의 <b>MX 레코드</b>로 찾아요.",
        "<b>IMAP(Internet Message Access Protocol)</b>은 서버의 메일함을 <b>원격으로 보고 관리</b>하는 프로토콜이에요(993, TLS). 여러 기기에서 같은 상태를 보여 줘서 지금의 표준입니다. <b>POP3</b>(995)는 메일을 내려받아 로컬에 보관하는 옛 방식이에요.",
        "메일 보안의 핵심은 도메인 인증이에요. <b>SPF·DKIM·DMARC</b>를 DNS TXT 레코드로 설정해야 Gmail 같은 곳에서 스팸 처리되지 않아요. 특히 대량 발송자는 이 설정이 사실상 필수입니다.",
      ],
      points: [
        "<b>SMTP</b> = 보내기·서버 간 전달 (587 / 465 / 25)",
        "<b>IMAP</b> = 서버 메일함 읽기·동기화 (993)",
        "받는 서버는 <b>MX 레코드</b>로 찾는다",
        "<b>SPF·DKIM·DMARC</b> 없으면 스팸함행",
      ],
      practice: [
        { tag: "Django", text: "<code>EMAIL_HOST</code>, <code>EMAIL_PORT = 587</code>, <code>EMAIL_USE_TLS = True</code>가 바로 SMTP 제출 설정이에요. <code>send_mail()</code>이 이 서버로 SMTP 대화를 합니다." },
        { tag: "AWS", text: "AWS는 EC2에서 나가는 <b>25번 포트를 기본으로 막아요</b>(스팸 방지). 서비스 메일은 <b>Amazon SES</b>를 SMTP(587) 또는 API로 쓰고, SES가 알려 주는 DKIM CNAME과 SPF TXT를 Route 53에 등록합니다." },
        { tag: "Gmail", text: "Gmail을 SMTP로 쓸 땐 일반 비밀번호 대신 <b>앱 비밀번호</b>가 필요해요(2단계 인증 계정)." },
      ],
      tables: [{
        title: "메일 프로토콜 비교",
        head: ["프로토콜", "용도", "포트", "특징"],
        rows: [
          ["SMTP", "보내기·전달", "25 (서버 간) / 587 · 465 (제출)", "메일을 '밀어 넣는' 쪽"],
          ["IMAP", "읽기·관리", "143 / 993 (TLS)", "서버에 보관, 여러 기기 동기화"],
          ["POP3", "읽기", "110 / 995 (TLS)", "내려받아 로컬 보관, 동기화 약함"],
        ],
      }],
      terms: [
        ["MX 레코드", "도메인의 메일을 받는 서버를 알려 주는 DNS 레코드"],
        ["STARTTLS", "평문으로 연결한 뒤 TLS로 전환하는 방식"],
        ["SPF", "이 도메인으로 메일을 보낼 수 있는 서버 목록"],
        ["DKIM", "메일에 붙이는 도메인의 전자 서명"],
        ["DMARC", "SPF·DKIM 실패 시 처리 정책과 보고 설정"],
      ],
    },

    /* ---------- 5-12 WebSocket ---------- */
    {
      id: "websocket", file: "ch5/12-websocket.html",
      title: "WebSocket",
      summary: "HTTP로 시작해 '업그레이드'한 뒤, 서버와 브라우저가 연결을 유지하며 양방향으로 실시간 대화하는 프로토콜",
      analogy: {
        icon: "📞", title: "계속 \"왔어?\" 묻기 vs 전화 연결해 두기",
        text: [
          "택배가 왔는지 궁금해서 1분마다 경비실에 \"택배 왔어요?\" 하고 가는 게 HTTP 폴링이에요. 대부분 \"아직요\"라는 헛걸음이죠.",
          "WebSocket은 경비실과 <b>전화를 연결해 둔 채로</b> 있는 거예요. 택배가 오면 경비실이 <b>먼저</b> \"왔어요!\"라고 말해 줍니다.",
        ],
      },
      scene: { nodes: [C("브라우저 (채팅 화면)"), S("서버", "Django Channels", "🐍")], links: [{ id: "ln", from: "c", to: "s" }] },
      steps: [
        { title: "HTTP 폴링의 낭비", text: "HTTP는 클라이언트가 물어봐야만 서버가 답해요. 새 메시지를 알려면 <b>주기적으로 계속 물어야</b> 하고, 대부분 \"없음\"이에요.",
          do: [{ move: [0, 900, 1800].flatMap((d) => [{ path: "c s", label: "새 메시지?", delay: d, dur: 800 }, { path: "s c", label: "없음", color: "gray", delay: d + 450, dur: 800 }]) }] },
        { title: "업그레이드 요청", text: "WebSocket은 HTTP 요청으로 시작해요. 헤더에 <code>Upgrade: websocket</code>을 넣어 \"이 연결을 WebSocket으로 바꾸자\"고 해요.",
          do: [{ move: { path: "c s", label: "GET /ws  Upgrade: websocket", color: "purple" } }] },
        { title: "101 Switching Protocols", text: "서버가 <b>101</b>로 수락하면, 같은 TCP 연결이 <b>WebSocket 연결</b>로 바뀌어 계속 열려 있어요.",
          do: [{ move: { path: "s c", label: "101 Switching Protocols", color: "purple" } }, { hl: "ln" }] },
        { title: "서버가 먼저 보낸다 (푸시)", text: "새 메시지가 생기면 서버가 <b>묻지 않아도 즉시</b> 보내요. 지연도 짧고 헛요청도 없습니다.",
          do: [{ move: [{ path: "s c", label: "💬 새 메시지!", color: "green" }, { path: "s c", label: "🔔 알림", color: "green", delay: 900 }] }] },
        { title: "양방향, 아무 때나", text: "브라우저도 언제든 보낼 수 있어요. 한 연결로 <b>양쪽이 동시에</b> 주고받는 '전이중' 통신이에요. 채팅·실시간 대시보드·협업 편집·게임에 씁니다.",
          do: [{ move: [{ path: "c s", label: "💬 보내기" }, { path: "s c", label: "💬 받기", color: "green", delay: 300 }] }] },
      ],
      explain: [
        "<b>WebSocket</b>은 하나의 TCP 연결 위에서 클라이언트와 서버가 <b>양방향</b>으로 메시지를 주고받는 프로토콜이에요. HTTP 업그레이드로 시작하므로 80·443 포트를 그대로 쓰고, 주소는 <code>ws://</code> 또는 암호화된 <code>wss://</code>예요.",
        "HTTP 폴링보다 <b>지연이 짧고 오버헤드가 적어요</b>. 대신 연결을 계속 열어 두므로 서버가 연결 수만큼 자원을 써야 하고, 로드밸런서·프록시가 오래 유지되는 연결을 지원해야 해요.",
        "서버 → 클라이언트 <b>한 방향</b> 알림만 필요하면 더 단순한 <b>SSE(Server-Sent Events)</b>도 좋은 선택이에요. AI 챗봇의 글자가 한 글자씩 나오는 스트리밍도 대부분 SSE입니다.",
      ],
      points: [
        "WebSocket = <b>한 번 연결, 계속 양방향</b>",
        "HTTP <b>Upgrade → 101</b>로 시작",
        "<b>wss://</b> = TLS로 암호화된 WebSocket",
        "한쪽 방향 푸시만이면 <b>SSE</b>도 고려",
      ],
      practice: [
        { tag: "Django", text: "Django에서는 <b>Channels</b>(ASGI)로 WebSocket을 처리해요. Gunicorn(WSGI) 대신 Daphne·Uvicorn 같은 ASGI 서버가 필요하고, 여러 서버 간 메시지 전달에는 Redis 채널 레이어를 씁니다." },
        { tag: "Nginx", text: "Nginx 뒤에서 WebSocket이 안 되면 <code>proxy_http_version 1.1;</code>, <code>proxy_set_header Upgrade $http_upgrade;</code>, <code>proxy_set_header Connection \"upgrade\";</code> 세 줄을 확인하세요." },
        { tag: "AWS", text: "ALB는 WebSocket을 지원하지만 유휴 타임아웃(기본 60초) 동안 메시지가 없으면 연결을 끊어요. 주기적인 ping 메시지로 연결을 유지합니다." },
      ],
      tables: [{
        title: "실시간 통신 방식 비교",
        head: ["방식", "방향", "연결", "적합한 곳"],
        rows: [
          ["폴링", "클 → 서 (반복 질문)", "매번 새 요청", "간단, 업데이트가 드문 곳"],
          ["롱 폴링", "클 → 서 (답 올 때까지 대기)", "요청 유지 후 재요청", "WebSocket이 어려운 환경"],
          ["SSE", "서 → 클 (한 방향)", "HTTP 연결 유지", "알림, AI 응답 스트리밍"],
          ["WebSocket", "양방향", "연결 유지", "채팅, 게임, 협업 편집"],
        ],
      }],
      terms: [
        ["WebSocket", "지속 연결 기반 양방향 통신 프로토콜"],
        ["Upgrade", "HTTP 연결을 다른 프로토콜로 전환 요청하는 헤더"],
        ["101 Switching Protocols", "프로토콜 전환 수락 응답"],
        ["SSE", "Server-Sent Events. 서버 → 클라이언트 단방향 스트림"],
        ["ASGI", "비동기 파이썬 웹 서버 인터페이스. WebSocket 지원"],
      ],
    },

    /* ---------- 5-13 NTP / SNTP ---------- */
    {
      id: "ntp", file: "ch5/13-ntp.html",
      title: "NTP / SNTP (시간 동기화)",
      summary: "네트워크의 모든 기기가 같은 정확한 시각을 갖도록 맞춰 주는 프로토콜",
      analogy: {
        icon: "⏰", title: "학교 종과 표준시",
        text: [
          "교실마다 시계가 조금씩 빠르거나 느리면 수업 시작이 엉망이 되죠. 그래서 <b>방송실 시계</b>를 기준으로 맞추고, 방송실은 <b>표준시</b>에 맞춰요.",
          "NTP는 원자시계 → 1단계 서버 → 2단계 서버 → 내 PC로 <b>층층이</b> 시간을 전달해 모든 기기의 시계를 맞춥니다.",
        ],
      },
      scene: {
        nodes: [
          { id: "clk", icon: "⚛️", label: "원자시계·GPS", sub: "Stratum 0", x: 400, y: 45, size: 54 },
          { id: "s1", icon: "🕐", label: "NTP 서버", sub: "Stratum 1", x: 400, y: 160, size: 56 },
          { id: "s2", icon: "🕑", label: "사내 NTP 서버", sub: "Stratum 2", x: 170, y: 275, size: 56 },
          { id: "pc", icon: "💻", label: "PC·서버들", sub: "Stratum 3", x: 630, y: 275, size: 56 },
        ],
        links: [{ from: "clk", to: "s1" }, { from: "s1", to: "s2" }, { from: "s2", to: "pc" }],
      },
      steps: [
        { title: "시계는 조금씩 틀어진다", text: "컴퓨터 시계(수정 진동자)는 하루에 몇 초씩 틀어질 수 있어요. 서버마다 시간이 다르면 로그 순서가 뒤죽박죽이 되고 인증이 실패해요.",
          do: [{ sub: { pc: "⏱️ +7초 틀어짐" } }, { color: { pc: "red" } }, { hl: "pc" }] },
        { title: "계층 구조 (Stratum)", text: "가장 정확한 <b>원자시계·GPS(Stratum 0)</b>에 직접 붙은 서버가 Stratum 1, 그 서버에 맞추는 서버가 Stratum 2… 이렇게 숫자가 커질수록 기준에서 한 단계씩 멀어져요.",
          do: [{ hl: "clk s1 s2" }] },
        { title: "시간 묻기 + 지연 보정", text: "PC가 NTP 서버(UDP 123)에 시간을 물을 때 <b>보낸 시각·받은 시각</b>을 기록해요. 왕복 지연을 계산해 빼서, 네트워크로 오는 동안 흐른 시간까지 보정합니다.",
          do: [{ move: [{ path: "pc s2", label: "지금 몇 시? (t1)" }, { path: "s2 pc", label: "t2, t3", color: "green", delay: 1100 }] }, { note: { id: "n", x: 360, y: 318, text: "오차 = ((t2−t1)+(t3−t4))/2", color: "blue" } }] },
        { title: "조금씩 맞춘다", text: "시계를 갑자기 7초 되돌리면 로그 시각이 역전되니까, NTP는 보통 <b>시계 속도를 살짝 조절</b>해서 서서히 맞춰요(slew).",
          do: [{ clearNotes: true }, { sub: { pc: "✓ 오차 1ms 이내" } }, { color: { pc: "green" } }] },
        { title: "SNTP: 가벼운 버전", text: "<b>SNTP</b>는 같은 메시지 형식을 쓰지만 여러 서버 비교·정밀 보정 같은 복잡한 계산을 뺀 <b>간단 버전</b>이에요. 정밀도가 덜 중요한 PC·IoT 기기 같은 클라이언트에서 씁니다.",
          do: [{ note: { id: "n2", x: 630, y: 200, text: "SNTP = 단순 클라이언트용", color: "purple" } }] },
      ],
      explain: [
        "<b>NTP(Network Time Protocol)</b>는 UDP <b>123번</b>으로 기기의 시계를 수 밀리초 단위로 맞추는 프로토콜이에요. 여러 서버에 물어 가장 믿을 만한 값을 고르고, 네트워크 지연을 계산으로 보정합니다.",
        "시간이 맞아야 하는 이유: ① <b>로그 분석</b>(여러 서버의 사건 순서) ② <b>TLS 인증서</b> 유효 기간 판단 ③ <b>Kerberos·AWS 서명(SigV4)·OTP</b> 같은 시간 기반 인증 ④ 예약 작업(cron) 실행 시점.",
        "<b>SNTP(Simple NTP)</b>는 NTP의 단순화 버전으로, 패킷 형식은 같지만 클라이언트 쪽 알고리즘이 간단해요. 정밀한 시간 서버 역할보다는 끝단 기기의 동기화에 적합합니다.",
      ],
      points: [
        "NTP = 네트워크 <b>시간 동기화</b> (UDP 123)",
        "<b>Stratum</b>: 원자시계(0)에서 멀어질수록 숫자 증가",
        "왕복 지연을 <b>계산해서 보정</b>",
        "시간이 틀리면 <b>인증서·로그인·로그</b>가 깨진다",
      ],
      practice: [
        { tag: "AWS", text: "EC2는 <b>Amazon Time Sync Service</b>(169.254.169.123)를 기본으로 쓰도록 chrony가 설정돼 있어요. 시간이 틀어지면 AWS API 호출이 'Signature expired' 오류로 실패합니다." },
        { tag: "Linux", text: "<code>timedatectl</code>로 동기화 여부, <code>chronyc tracking</code>으로 오차를 확인해요. Docker 컨테이너는 호스트 시계를 그대로 씁니다." },
        { tag: "Django", text: "<code>USE_TZ = True</code>로 DB에는 UTC로 저장하고, 화면에서만 <code>Asia/Tokyo</code>로 보여 주는 게 정석이에요. 서버 OS 시간대와 별개로 '정확한 시각'은 NTP가 책임집니다." },
      ],
      tables: [{
        title: "NTP vs SNTP",
        head: ["비교", "NTP", "SNTP"],
        rows: [
          ["정밀도", "높음 (ms 이하)", "보통"],
          ["알고리즘", "여러 서버 비교·필터링·점진 보정", "단순 질의·설정"],
          ["용도", "시간 서버, 중요한 서버", "PC, IoT, 단순 클라이언트"],
          ["포트", "UDP 123", "UDP 123"],
        ],
      }],
      terms: [
        ["NTP", "Network Time Protocol"],
        ["Stratum", "기준 시계로부터의 단계 수"],
        ["오프셋 / 지연", "내 시계와 서버 시계의 차이 / 왕복 시간"],
        ["chrony", "리눅스에서 많이 쓰는 NTP 클라이언트·서버"],
      ],
    },

    /* ---------- 5-14 SNMP ---------- */
    {
      id: "snmp", file: "ch5/14-snmp.html",
      title: "SNMP",
      summary: "라우터·스위치 같은 장비의 상태를 모니터링 서버가 조회하고, 장비가 이상을 알리는 관리 프로토콜",
      analogy: {
        icon: "🩺", title: "회진하는 의사와 호출 벨",
        text: [
          "의사(모니터링 서버)는 정기적으로 병실을 돌며 \"체온은요? 혈압은요?\" 하고 <b>물어봐요(GET)</b>. 그런데 환자에게 급한 일이 생기면 기다리지 않고 <b>호출 벨(TRAP)</b>을 눌러 먼저 알리죠.",
          "SNMP도 이 두 가지 방식으로 수백 대 장비의 건강을 관리합니다.",
        ],
      },
      scene: {
        nodes: [
          { id: "nms", icon: "📊", label: "모니터링 서버", sub: "SNMP 매니저", x: 120, y: 180, size: 64 },
          { id: "sw", icon: "🔌", label: "스위치", sub: "에이전트", x: 640, y: 60, size: 56 },
          { id: "rt", icon: "🔀", label: "라우터", sub: "에이전트", x: 690, y: 180, size: 56 },
          { id: "fw", icon: "🧱", label: "방화벽", sub: "에이전트", x: 640, y: 282, size: 54 },
        ],
        links: [{ from: "nms", to: "sw" }, { from: "nms", to: "rt" }, { from: "nms", to: "fw" }],
      },
      steps: [
        { title: "매니저와 에이전트", text: "모니터링 서버(<b>매니저</b>)가 있고, 각 장비 안에는 상태 정보를 알려 주는 작은 프로그램(<b>에이전트</b>)이 있어요.",
          do: [{ hl: "nms" }] },
        { title: "GET: 정기적으로 묻기 (폴링)", text: "매니저가 UDP <b>161</b>로 \"인터페이스 트래픽 얼마야? CPU는?\"을 주기적으로 물어보고, 에이전트가 답해요. 이 값으로 그래프를 그립니다.",
          do: [{ move: [{ path: "nms sw", label: "GET 트래픽?", color: "blue" }, { path: "sw nms", label: "1.2Gbps", color: "green", delay: 1100 },
            { path: "nms rt", label: "GET CPU?", color: "blue", delay: 300 }, { path: "rt nms", label: "37%", color: "green", delay: 1400 }] }] },
        { title: "MIB와 OID: 질문 목록", text: "물어볼 수 있는 항목은 <b>MIB</b>라는 목록에 정의되고, 각 항목은 <code>1.3.6.1.2.1.1.3.0</code>(가동 시간) 같은 <b>OID</b> 번호로 찾아요.",
          do: [{ note: { id: "n", x: 330, y: 50, text: "OID 1.3.6.1.2.1.1.3.0 = sysUpTime", color: "purple" } }] },
        { title: "TRAP: 장비가 먼저 알림", text: "방화벽의 링크가 끊기면 에이전트가 기다리지 않고 UDP <b>162</b>로 <b>TRAP</b>을 보내 즉시 알려요. 매니저는 이걸 받아 담당자에게 경보를 보냅니다.",
          do: [{ clearNotes: true }, { color: { fw: "red" } }, { move: { path: "fw nms", label: "🚨 TRAP: 링크 다운!", color: "red" } }, { hl: "fw nms" }] },
        { title: "버전과 보안", text: "<b>v1·v2c</b>는 '커뮤니티 문자열'(사실상 평문 비밀번호, 기본값 public)으로 인증해서 위험해요. <b>v3</b>는 사용자 인증과 암호화를 지원하므로 v3를 쓰는 게 원칙입니다.",
          do: [{ note: { id: "n2", x: 330, y: 318, text: "v2c: public (평문) ✖ → v3: 인증+암호화 ✓", color: "orange" } }] },
      ],
      explain: [
        "<b>SNMP(Simple Network Management Protocol)</b>는 네트워크 장비를 <b>모니터링·관리</b>하는 7층 프로토콜이에요. 매니저가 에이전트에게 묻는 <b>GET</b>(UDP 161), 설정을 바꾸는 <b>SET</b>, 장비가 먼저 알리는 <b>TRAP/INFORM</b>(UDP 162)이 핵심 동작입니다.",
        "정보는 <b>MIB</b>(Management Information Base)라는 트리 구조로 정리되고, 각 항목은 <b>OID</b>로 식별해요. 인터페이스별 트래픽, 오류 수, CPU·메모리, 온도 같은 값을 표준 OID로 가져올 수 있습니다.",
        "SNMP는 오래됐지만 여전히 네트워크 장비 모니터링의 기본이에요. 다만 최근에는 장비가 데이터를 스트리밍으로 밀어 주는 <b>텔레메트리</b>(gNMI 등)와 Prometheus 같은 도구가 함께 쓰여요(챕터 13·14).",
      ],
      points: [
        "SNMP = 장비 <b>모니터링·관리</b> 프로토콜",
        "<b>GET</b>(매니저가 묻기, 161) / <b>TRAP</b>(장비가 알리기, 162)",
        "항목은 <b>MIB</b>에 정의, <b>OID</b>로 찾기",
        "<b>v3</b> 사용 (v1·v2c는 평문 커뮤니티)",
      ],
      practice: [
        { tag: "모니터링", text: "Zabbix, PRTG, Datadog, Prometheus(snmp_exporter)는 SNMP로 스위치·라우터의 포트별 트래픽을 수집해 그래프로 보여 줘요. '이 포트가 꽉 찼다'를 찾는 기본 도구입니다." },
        { tag: "보안", text: "장비 점검 때 SNMP 커뮤니티가 기본값 'public'으로 열려 있는지 꼭 확인하세요. 외부에서 장비 정보를 다 읽어 갈 수 있어요." },
      ],
      tables: [{
        title: "SNMP 버전 비교",
        head: ["버전", "인증", "암호화", "비고"],
        rows: [
          ["v1", "커뮤니티 문자열", "없음", "가장 오래됨"],
          ["v2c", "커뮤니티 문자열", "없음", "대량 조회(GetBulk) 추가, 아직 많이 쓰임"],
          ["v3", "사용자 기반 (USM)", "있음", "권장"],
        ],
      }],
      terms: [
        ["매니저 / 에이전트", "정보를 모으는 쪽 / 장비 안에서 정보를 주는 쪽"],
        ["MIB", "관리 정보 항목들의 트리 구조 정의"],
        ["OID", "MIB 항목의 고유 번호 (점으로 구분된 숫자)"],
        ["TRAP", "장비가 이벤트를 매니저에게 먼저 알리는 메시지"],
        ["커뮤니티 문자열", "v1/v2c의 비밀번호 역할 문자열"],
      ],
    },
  ];
})();
