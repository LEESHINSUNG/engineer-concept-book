/* 챕터 11. 무선 네트워크 (1) */
window.BOOK.chapters.find((c) => c.id === "ch11").concepts = [
  /* ---------- 11-1 무선 기초 ---------- */
  {
    id: "wireless", file: "ch11/01-wireless.html",
    title: "무선 네트워크의 기초",
    summary: "선 대신 전파로 데이터를 보낸다. 공기는 모두가 나눠 쓰는 하나의 통로라서 '순서 지키기'가 핵심",
    analogy: {
      icon: "🎤", title: "하나의 마이크로 진행하는 회의",
      text: [
        "유선 스위치는 사람마다 <b>전용 전화선</b>이 있는 것과 같아요. 무선은 회의실 하나에서 <b>모두가 같은 공기</b>로 말하는 것과 같아요.",
        "두 사람이 동시에 말하면 아무도 못 알아들으니, <b>조용한지 먼저 듣고, 잠깐 기다렸다가</b> 말해요. 사람이 많아지면 말할 차례가 줄어서 느려지죠. 이게 무선이 붐비면 느려지는 이유예요.",
      ],
    },
    scene: {
      nodes: [
        { id: "sw", icon: "🔌", label: "스위치", x: 110, y: 170, size: 52 },
        { id: "ap", icon: "📶", label: "AP", x: 330, y: 170, size: 58, sub: "SSID: Astaone-Office" },
        { id: "c1", icon: "💻", label: "노트북", x: 600, y: 60, size: 48 },
        { id: "c2", icon: "📱", label: "스마트폰", x: 690, y: 175, size: 46 },
        { id: "c3", icon: "💻", label: "노트북 2", x: 600, y: 290, size: 48 },
        { id: "air", kind: "zone", label: "무선 셀 (공유 매체)", x: 250, y: 15, w: 530, h: 335, color: "blue", hidden: true },
      ],
      links: [
        { id: "wl", from: "sw", to: "ap" },
        { id: "r1", from: "ap", to: "c1", dashed: true }, { id: "r2", from: "ap", to: "c2", dashed: true }, { id: "r3", from: "ap", to: "c3", dashed: true },
      ],
    },
    steps: [
      { title: "AP: 유선과 무선을 잇는 다리", text: "<b>AP(Access Point)</b>는 랜선으로 스위치에 연결되고, 전파로 기기들과 통신해요. 기기는 AP가 알리는 이름(<b>SSID</b>)을 보고 접속해요.",
        do: [{ hl: "ap" }, { move: { path: "ap c1", label: "비컨: Astaone-Office", color: "blue" } }] },
      { title: "모두가 같은 공기를 쓴다", text: "AP와 기기들은 같은 채널(주파수)을 <b>함께 나눠 써요</b>. 스위치처럼 포트마다 독립된 길이 있는 게 아니라, 허브처럼 하나의 매체를 공유해요(반이중).",
        do: [{ show: "air" }, { hl: "air" }] },
      { title: "동시에 보내면 충돌", text: "두 기기가 동시에 전송하면 전파가 섞여 둘 다 깨져요. 무선에서는 충돌을 직접 감지하기 어렵기 때문에 <b>미리 피하는</b> 방식을 써요.",
        do: [{ move: [{ path: "c1 ap", label: "전송", color: "red" }, { path: "c3 ap", label: "전송", color: "red" }] }, { note: { id: "n1", x: 430, y: 160, text: "💥 충돌", color: "red" } }] },
      { title: "CSMA/CA: 듣고, 기다리고, 보낸다", text: "보내기 전에 채널이 조용한지 <b>듣고(Carrier Sense)</b>, 조용하면 <b>무작위 시간만큼 기다렸다가</b> 보내요. 받은 쪽은 <b>ACK</b>로 응답하고, ACK가 없으면 다시 보내요.",
        do: [{ clearNotes: true }, { move: [{ path: "c1 ap", label: "① 전송", color: "green" }, { path: "ap c1", label: "ACK", color: "green", delay: 1200 }, { path: "c3 ap", label: "② 대기 후 전송", color: "blue", delay: 2000 }] }] },
      { title: "그래서 무선은 붐비면 느려진다", text: "속도 표기(예: 1.2Gbps)는 <b>한 셀 전체가 나눠 쓰는 최대치</b>이고, 대기·재전송·헤더 때문에 실제 처리량은 그 절반 이하인 경우가 많아요. 기기가 많을수록 각자 받는 몫은 줄어요.",
        do: [{ note: { id: "n2", x: 460, y: 245, text: "표기 속도 = 셀 전체 공유\n실제는 절반 이하", color: "orange" } }] },
    ],
    explain: [
      "<b>무선 LAN(WLAN, Wi-Fi)</b>은 IEEE 802.11 표준에 따라 전파로 통신하는 LAN이에요. <b>AP</b>가 유선망(2층)과 무선을 잇고, 하나의 AP와 그 기기들이 이루는 영역을 <b>BSS(셀)</b>, AP가 알리는 네트워크 이름을 <b>SSID</b>라고 해요. AP는 주기적으로 <b>비컨</b>을 보내 자신을 알려요.",
      "무선은 모두가 같은 채널을 공유하는 <b>반이중</b> 매체예요. 유선 이더넷의 CSMA/CD(충돌 감지)와 달리 무선은 <b>CSMA/CA(충돌 회피)</b>를 써요: 채널 감지 → 무작위 백오프 대기 → 전송 → ACK 확인. 서로의 전파가 안 들리는 '숨은 노드' 문제는 RTS/CTS로 줄여요.",
      "사용 주파수: <b>2.4GHz</b>(멀리 가고 벽 통과가 좋지만 채널이 적고 전자레인지·블루투스와 간섭), <b>5GHz</b>(채널이 많고 빠르지만 거리가 짧음), <b>6GHz</b>(Wi-Fi 6E/7, 가장 넓고 깨끗하지만 거리가 더 짧음).",
    ],
    points: [
      "<b>AP</b> = 유선과 무선을 잇는 다리, <b>SSID</b> = 무선 네트워크 이름",
      "무선은 <b>공유 매체·반이중</b> → 기기가 많으면 느려짐",
      "<b>CSMA/CA</b>: 듣고 → 무작위 대기 → 전송 → ACK",
      "<b>2.4GHz</b>는 멀리, <b>5/6GHz</b>는 빠르게",
    ],
    practice: [
      { tag: "실무", text: "화상 회의가 와이파이에서만 끊긴다면 대역폭보다는 셀 혼잡·간섭·재전송 문제인 경우가 많아요. 중요한 회의실 PC나 서버는 가능한 한 유선으로 연결하는 게 기본이에요." },
      { tag: "개발", text: "모바일 앱·웹을 테스트할 때 사무실 와이파이(빠름)만 쓰지 말고 Chrome DevTools의 네트워크 스로틀링이나 실제 붐비는 무선 환경에서 확인하세요. 재전송 때문에 지연이 들쭉날쭉해져요." },
    ],
    tables: [{
      title: "유선 이더넷 vs 무선 LAN",
      head: ["", "유선 이더넷 (스위치)", "무선 LAN (Wi-Fi)"],
      rows: [
        ["매체", "포트마다 전용 케이블", "모두가 공유하는 전파"],
        ["통신 방식", "전이중", "반이중 (한 번에 하나)"],
        ["충돌 처리", "스위치라 충돌 없음 (과거 CSMA/CD)", "CSMA/CA로 회피"],
        ["안정성", "높음", "간섭·거리·장애물 영향"],
        ["표준", "IEEE 802.3", "IEEE 802.11"],
      ],
    }],
    terms: [
      ["AP (Access Point)", "무선 기기를 유선망에 연결해 주는 장비"],
      ["SSID", "무선 네트워크의 이름"],
      ["비컨 (Beacon)", "AP가 주기적으로 보내는 '나 여기 있어요' 신호"],
      ["CSMA/CA", "채널을 듣고 기다렸다 보내 충돌을 피하는 방식"],
      ["BSS", "AP 하나와 그에 연결된 기기들의 영역(셀)"],
    ],
  },

  /* ---------- 11-2 Wi-Fi 표준 ---------- */
  {
    id: "wifi-standards", file: "ch11/02-wifi-standards.html",
    title: "Wi-Fi 표준 (802.11 a/b/g/n/ac/ax/be)",
    summary: "802.11 뒤의 알파벳이 세대를 뜻한다. Wi-Fi 4·5·6·7이라는 쉬운 이름과 핵심 기술을 정리",
    analogy: {
      icon: "🛣️", title: "도로 확장의 역사",
      text: [
        "처음엔 <b>1차선 시골길</b>(802.11b)이었는데, 차선을 넓히고(<b>채널 폭</b>), 2층 도로를 올리고(<b>MIMO</b>, 여러 안테나), 트럭 한 대에 여러 집 짐을 나눠 싣는(<b>OFDMA</b>) 식으로 발전했어요.",
        "새 도로가 생겨도 옛날 차(구형 기기)는 옛날 속도로 달려요. 그래서 기기와 AP가 <b>둘 다</b> 새 표준을 지원해야 빨라져요.",
      ],
    },
    scene: {
      nodes: [
        { id: "g1", kind: "box", label: "Wi-Fi 4 · 802.11n · 2009", x: 30, y: 20, w: 230, h: 40, color: "gray" },
        { id: "g2", kind: "box", label: "Wi-Fi 5 · 802.11ac · 2013", x: 30, y: 85, w: 230, h: 40, color: "blue" },
        { id: "g3", kind: "box", label: "Wi-Fi 6/6E · 802.11ax · 2019", x: 30, y: 150, w: 230, h: 40, color: "green" },
        { id: "g4", kind: "box", label: "Wi-Fi 7 · 802.11be · 2024", x: 30, y: 215, w: 230, h: 40, color: "purple" },
        { id: "ap", icon: "📶", label: "AP", x: 400, y: 170, size: 56 },
        { id: "d1", icon: "📱", label: "기기 A", x: 650, y: 60, size: 44 },
        { id: "d2", icon: "💻", label: "기기 B", x: 700, y: 170, size: 44 },
        { id: "d3", icon: "📱", label: "기기 C", x: 650, y: 285, size: 44 },
      ],
      links: [
        { id: "a1", from: "ap", to: "d1", dashed: true }, { id: "a2", from: "ap", to: "d2", dashed: true }, { id: "a3", from: "ap", to: "d3", dashed: true },
      ],
    },
    steps: [
      { title: "Wi-Fi 4 (802.11n): MIMO의 시작", text: "안테나 여러 개로 <b>데이터 흐름(스트림)을 여러 개 동시에</b> 보내는 <b>MIMO</b>와, 채널 두 개를 묶는 40MHz 폭이 도입됐어요. 2.4/5GHz 모두 지원해요.",
        do: [{ hl: "g1" }, { move: [{ path: "ap d2", label: "스트림 1" }, { path: "ap d2", label: "스트림 2", delay: 250 }] }] },
      { title: "Wi-Fi 5 (802.11ac): 5GHz를 넓게", text: "5GHz 전용으로 채널 폭을 <b>80/160MHz</b>까지 넓히고, AP가 여러 기기에 <b>동시에</b> 보내는 <b>MU-MIMO</b>(다운로드 방향)가 들어왔어요.",
        do: [{ hl: "g2" }, { move: [{ path: "ap d1", label: "동시", color: "blue" }, { path: "ap d3", label: "동시", color: "blue" }] }] },
      { title: "Wi-Fi 6 (802.11ax): 붐비는 곳에 강하게", text: "핵심은 속도보다 <b>효율</b>이에요. <b>OFDMA</b>로 채널을 잘게 쪼개 작은 패킷 여러 개를 한 번에 보내고, 업로드 MU-MIMO, 배터리를 아끼는 <b>TWT</b>가 추가됐어요. <b>6E</b>는 6GHz 대역까지 써요.",
        do: [{ hl: "g3" }, { move: [{ path: "ap d1", label: "조각1", color: "green" }, { path: "ap d2", label: "조각2", color: "green" }, { path: "ap d3", label: "조각3", color: "green" }] }] },
      { title: "Wi-Fi 7 (802.11be): 여러 대역을 동시에", text: "채널 폭 <b>320MHz</b>, 더 촘촘한 변조(4096-QAM), 그리고 2.4/5/6GHz를 <b>동시에 묶어 쓰는 MLO</b>로 속도와 안정성을 높였어요.",
        do: [{ hl: "g4" }, { move: [{ path: "ap d2", label: "5GHz", color: "purple" }, { path: "ap d2", label: "6GHz", color: "purple", delay: 250 }] }] },
      { title: "속도는 가장 느린 쪽에 맞춰진다", text: "AP가 Wi-Fi 7이어도 노트북이 Wi-Fi 5면 Wi-Fi 5로 통신해요. 또 구형 기기(802.11b/g)가 섞이면 셀 전체 효율이 떨어져서, 기업망에서는 오래된 속도를 꺼 두기도 해요.",
        do: [{ note: { id: "n1", x: 430, y: 300, text: "AP + 기기 둘 다 지원해야 효과", color: "orange" } }] },
    ],
    explain: [
      "Wi-Fi 표준은 <b>IEEE 802.11</b> 뒤에 붙는 알파벳으로 구분해요. 초기 <b>802.11b</b>(2.4GHz, 11Mbps), <b>a</b>(5GHz, 54Mbps), <b>g</b>(2.4GHz, 54Mbps)를 지나, Wi-Fi Alliance가 <b>n = Wi-Fi 4, ac = Wi-Fi 5, ax = Wi-Fi 6, be = Wi-Fi 7</b>이라는 쉬운 이름을 붙였어요.",
      "속도를 높인 핵심 기술: ① <b>채널 폭 확대</b>(20 → 40 → 80 → 160 → 320MHz) ② <b>MIMO 공간 스트림</b>(안테나 수만큼 동시 전송) ③ <b>변조 고도화</b>(QAM: 한 번에 실어 보내는 비트 수 증가, 대신 신호가 깨끗해야 함) ④ <b>OFDMA·MU-MIMO</b>(여러 기기에 동시 전송).",
      "표에 나오는 최대 속도는 실험실 이론값이에요. 스마트폰은 보통 2개 스트림만 지원하고 채널 폭도 환경에 따라 줄어서, 실제 체감 속도는 한참 낮아요. 기업에서는 <b>Wi-Fi 6 이상</b>을 기본으로, 고밀도 공간은 6GHz(6E/7)를 검토해요.",
    ],
    points: [
      "<b>n = Wi-Fi 4, ac = 5, ax = 6, be = 7</b>",
      "속도 향상 = <b>채널 폭 · MIMO · 변조 · 동시 전송</b>",
      "Wi-Fi 6의 핵심은 속도보다 <b>혼잡 환경 효율(OFDMA)</b>",
      "AP와 기기가 <b>둘 다</b> 지원해야 새 표준의 효과",
    ],
    practice: [
      { tag: "실무", text: "사무실 와이파이가 느리다는 민원이 오면 AP 표준보다 먼저 '노트북 무선 카드가 몇 세대인지, 5GHz로 붙었는지, 채널 폭이 얼마인지'를 확인하세요. Windows는 netsh wlan show interfaces, Mac은 Option 키를 누른 채 Wi-Fi 아이콘을 클릭하면 보여요." },
    ],
    tables: [{
      title: "Wi-Fi 세대 비교",
      head: ["이름", "표준", "주파수", "최대 채널 폭", "이론 최대 속도", "핵심 기술"],
      rows: [
        ["-", "802.11b / a / g", "2.4 / 5 / 2.4GHz", "20MHz", "11 / 54 / 54Mbps", "초기 표준"],
        ["Wi-Fi 4", "802.11n", "2.4 + 5GHz", "40MHz", "600Mbps", "MIMO"],
        ["Wi-Fi 5", "802.11ac", "5GHz", "160MHz", "약 6.9Gbps", "MU-MIMO(하향)"],
        ["Wi-Fi 6 / 6E", "802.11ax", "2.4 + 5 (+6)GHz", "160MHz", "약 9.6Gbps", "OFDMA, TWT"],
        ["Wi-Fi 7", "802.11be", "2.4 + 5 + 6GHz", "320MHz", "약 46Gbps", "MLO, 4096-QAM"],
      ],
    }],
    terms: [
      ["MIMO", "여러 안테나로 여러 데이터 흐름을 동시에 주고받는 기술"],
      ["MU-MIMO", "AP가 여러 기기에 동시에 전송하는 기술"],
      ["OFDMA", "채널을 잘게 나눠 여러 기기에 동시에 할당하는 기술"],
      ["채널 폭", "한 번에 쓰는 주파수 범위. 넓을수록 빠르지만 채널 수가 줄어듦"],
      ["MLO", "Multi-Link Operation. 여러 대역을 동시에 쓰는 Wi-Fi 7 기술"],
    ],
  },

  /* ---------- 11-3 무선 보안 ---------- */
  {
    id: "wireless-security", file: "ch11/03-wireless-security.html",
    title: "무선 보안 (WEP · WPA · WPA2 · WPA3, 그리고 WPS)",
    summary: "전파는 벽 밖까지 퍼진다. 누구나 엿들을 수 있으니 '접속 인증'과 '무선 구간 암호화'가 필수",
    analogy: {
      icon: "📻", title: "확성기로 하는 비밀 이야기",
      text: [
        "무선 통신은 <b>확성기로 말하는 것</b>과 같아요. 건물 밖 주차장에서도 들려요. 그래서 우리끼리만 아는 <b>암호(암호화)</b>로 말하고, 들어오는 사람은 <b>출입 확인(인증)</b>을 해야 해요.",
        "<b>WPS</b>는 '버튼만 누르면 문이 열리는' 편의 기능인데, 숫자 8자리 PIN 방식은 사실상 <b>4자리+3자리 자물쇠 두 개</b>라서 금방 풀려요.",
      ],
    },
    scene: {
      nodes: [
        { id: "z", kind: "zone", label: "사무실", x: 15, y: 15, w: 500, h: 330, color: "green" },
        { id: "ap", icon: "📶", label: "AP", x: 260, y: 170, size: 56 },
        { id: "pc", icon: "💻", label: "직원 노트북", x: 90, y: 90, size: 48 },
        { id: "radius", icon: "🗄️", label: "RADIUS 서버", x: 260, y: 290, size: 46, hidden: true },
        { id: "atk", icon: "🦹", label: "주차장의 공격자", x: 690, y: 170, size: 50 },
        { id: "lv", kind: "box", label: "WEP ❌ → WPA ⚠️ → WPA2 ✅ → WPA3 ✅✅", x: 120, y: 22, w: 340, h: 34, color: "purple", hidden: true },
      ],
      links: [
        { id: "w", from: "pc", to: "ap", dashed: true },
        { id: "e", from: "ap", to: "atk", dashed: true, color: "red" },
        { id: "rr", from: "ap", to: "radius", hidden: true },
      ],
    },
    steps: [
      { title: "전파는 벽을 넘는다", text: "AP의 전파는 사무실 밖 주차장까지 닿아요. 암호화가 없으면(오픈 Wi-Fi) 공격자가 노트북 하나로 <b>모든 통신을 엿볼 수</b> 있어요.",
        do: [{ move: [{ path: "pc ap", label: "평문" }, { path: "ap atk", label: "👀 평문", color: "red", delay: 900 }] }] },
      { title: "보안 방식의 세대", text: "<b>WEP</b>는 몇 분 만에 깨져서 사용 금지, <b>WPA</b>(TKIP)도 취약해요. 현재 최소 기준은 <b>WPA2(AES-CCMP)</b>, 권장은 <b>WPA3</b>예요.",
        do: [{ show: "lv" }, { hl: "lv" }] },
      { title: "Personal: 공유 비밀번호 (PSK)", text: "가정·소규모에서는 모두가 <b>같은 비밀번호</b>를 써요. WPA2-Personal은 접속 과정(4-way handshake)을 녹화해 두면 <b>비밀번호를 오프라인으로 대입</b>해 볼 수 있어서 약한 비밀번호는 위험해요. <b>WPA3(SAE)</b>는 이 공격을 막아요.",
        do: [{ move: [{ path: "pc ap", label: "4-way handshake", color: "blue" }, { path: "ap atk", label: "녹화 → 대입 공격", color: "red", delay: 900 }] }] },
      { title: "Enterprise: 사람마다 계정 (802.1X)", text: "회사에서는 <b>WPA2/3-Enterprise</b>를 써요. AP가 <b>RADIUS 서버</b>에 물어 <b>개인 계정이나 인증서</b>로 인증하고, 사람마다 다른 암호화 키를 줘요. 퇴사자는 계정만 막으면 돼요.",
        do: [{ show: "radius rr" }, { hl: "radius" }, { move: [{ path: "pc ap radius", label: "kim@astaone", color: "green" }, { path: "radius ap pc", label: "인증 OK + 개인 키", color: "green", delay: 1500 }] }] },
      { title: "WPS는 끈다", text: "<b>WPS</b>는 버튼이나 8자리 PIN으로 쉽게 접속하는 기능이에요. 그런데 PIN을 앞 4자리와 뒤 3자리(마지막은 체크섬)로 나눠 확인하기 때문에 <b>최대 약 11,000번</b>이면 뚫려요. 비밀번호가 아무리 길어도 소용없으니 <b>꺼 두세요</b>.",
        do: [{ move: { path: "atk ap", label: "PIN 대입 1만 회", color: "red" } }, { note: { id: "n1", x: 600, y: 240, text: "WPS PIN = 10⁴ + 10³ 번이면 끝", color: "red" } }] },
    ],
    explain: [
      "무선 보안의 두 축은 <b>인증</b>(누가 접속하는가)과 <b>암호화</b>(무선 구간을 엿볼 수 없게)예요. 세대: <b>WEP</b>(RC4, 완전히 깨짐) → <b>WPA</b>(TKIP, 임시 대책) → <b>WPA2</b>(AES-CCMP, 2004~ 표준) → <b>WPA3</b>(2018~, SAE·192비트 모드·PMF 필수).",
      "모드: <b>Personal(PSK/SAE)</b>은 공유 비밀번호, <b>Enterprise(802.1X)</b>는 RADIUS 서버로 개인 계정·인증서(EAP-TLS, PEAP)를 인증해요. WPA3-Personal의 <b>SAE</b>는 비밀번호를 녹화해 오프라인으로 맞혀 보는 공격을 막고, 같은 비밀번호여도 기기마다 키가 달라요. 공용 장소용 <b>OWE(Enhanced Open)</b>는 비밀번호 없이도 암호화를 제공해요.",
      "<b>WPA vs WPS</b>: 이름이 비슷하지만 전혀 달라요. WPA는 <b>보안 프로토콜</b>, WPS(Wi-Fi Protected Setup)는 <b>접속 설정을 쉽게 해 주는 편의 기능</b>이에요. WPS PIN 방식은 무차별 대입에 취약해서 끄는 것이 기본이에요. 그 밖에 SSID 숨기기·MAC 필터링은 쉽게 우회되므로 보안 수단으로 기대하지 마세요.",
    ],
    points: [
      "WEP·WPA(TKIP) 금지, <b>최소 WPA2-AES, 권장 WPA3</b>",
      "회사는 <b>Enterprise(802.1X + RADIUS)</b>로 개인 인증",
      "<b>WPA</b>는 보안 프로토콜, <b>WPS</b>는 편의 기능 → WPS는 끈다",
      "SSID 숨김·MAC 필터는 보안이 아니다",
    ],
    practice: [
      { tag: "실무", text: "게스트 Wi-Fi는 반드시 별도 SSID + 별도 VLAN(챕터 6)으로 분리하고, 사내망 접근을 ACL로 막으세요. 비밀번호를 정기적으로 바꾸거나 WPA3를 쓰면 더 좋아요." },
      { tag: "개발", text: "공용 와이파이에서 OWE·WPA3를 써도 보호되는 건 '기기 ↔ AP' 구간뿐이에요. 그 뒤는 여전히 인터넷이라, 앱 통신은 반드시 HTTPS여야 해요." },
    ],
    tables: [{
      title: "무선 보안 방식 비교",
      head: ["방식", "암호화", "상태", "비고"],
      rows: [
        ["WEP", "RC4", "❌ 사용 금지", "몇 분 만에 해독"],
        ["WPA", "TKIP", "⚠️ 사용 비권장", "WEP 임시 대책"],
        ["WPA2", "AES-CCMP", "✅ 최소 기준", "Personal(PSK) / Enterprise(802.1X)"],
        ["WPA3", "AES-CCMP/GCMP", "✅ 권장", "SAE, PMF 필수, 오프라인 대입 방어"],
      ],
    }, {
      title: "WPA vs WPS",
      head: ["", "WPA (WPA2/WPA3)", "WPS"],
      rows: [
        ["정체", "무선 보안 프로토콜", "간편 접속 설정 기능"],
        ["목적", "인증 + 암호화", "비밀번호 입력 없이 접속"],
        ["방식", "PSK/SAE 또는 802.1X", "버튼(PBC) 또는 8자리 PIN"],
        ["보안", "현재 표준", "PIN 방식은 무차별 대입에 취약 → 끄기"],
      ],
    }],
    terms: [
      ["WPA2 / WPA3", "현재 쓰이는 Wi-Fi 보안 표준"],
      ["PSK", "Pre-Shared Key. 모두가 공유하는 비밀번호"],
      ["SAE", "WPA3-Personal의 안전한 비밀번호 인증 방식"],
      ["802.1X", "포트·무선 접속 시 사용자 인증을 하는 표준"],
      ["RADIUS", "인증·권한·기록(AAA)을 담당하는 서버 프로토콜"],
      ["WPS", "Wi-Fi Protected Setup. 버튼·PIN으로 쉽게 접속하는 기능"],
    ],
  },

  /* ---------- 11-4 채널 계획 ---------- */
  {
    id: "channel-planning", file: "ch11/04-channel-planning.html",
    title: "채널 계획",
    summary: "옆 AP와 같은 채널을 쓰면 서로 차례를 기다려야 한다. 겹치지 않는 채널을 이웃에 번갈아 배치하는 것",
    analogy: {
      icon: "📻", title: "라디오 방송국의 주파수 배정",
      text: [
        "옆 동네 방송국이 같은 주파수를 쓰면 두 방송이 섞여요. 그래서 <b>이웃 방송국끼리는 다른 주파수</b>를 쓰고, 멀리 떨어진 곳에서만 같은 주파수를 재사용해요.",
        "2.4GHz는 <b>겹치지 않는 주파수가 3개(1·6·11)뿐</b>인 작은 라디오 대역이고, 5GHz는 훨씬 넓은 대역이에요.",
      ],
    },
    scene: {
      nodes: [
        { id: "a1", icon: "📶", label: "AP-1", x: 130, y: 100, size: 50, sub: "ch 6" },
        { id: "a2", icon: "📶", label: "AP-2", x: 400, y: 100, size: 50, sub: "ch 6" },
        { id: "a3", icon: "📶", label: "AP-3", x: 670, y: 100, size: 50, sub: "ch 6" },
        { id: "a4", icon: "📶", label: "AP-4", x: 265, y: 260, size: 50, sub: "ch 6" },
        { id: "a5", icon: "📶", label: "AP-5", x: 535, y: 260, size: 50, sub: "ch 6" },
      ],
      links: [
        { id: "x1", from: "a1", to: "a2", dashed: true, color: "red", hidden: true }, { id: "x2", from: "a2", to: "a3", dashed: true, color: "red", hidden: true },
        { id: "x3", from: "a1", to: "a4", dashed: true, color: "red", hidden: true }, { id: "x4", from: "a4", to: "a2", dashed: true, color: "red", hidden: true },
        { id: "x5", from: "a2", to: "a5", dashed: true, color: "red", hidden: true }, { id: "x6", from: "a5", to: "a3", dashed: true, color: "red", hidden: true },
        { id: "x7", from: "a4", to: "a5", dashed: true, color: "red", hidden: true },
      ],
    },
    steps: [
      { title: "모든 AP가 같은 채널이라면", text: "AP 다섯 대가 모두 <b>채널 6</b>을 쓰고 있어요. 서로의 전파가 들리는 거리라면 한 AP가 말할 때 이웃 AP들은 <b>모두 기다려야</b> 해요(동일 채널 간섭, CCI).",
        do: [{ show: "x1 x2 x3 x4 x5 x6 x7" }, { color: { a1: "red", a2: "red", a3: "red", a4: "red", a5: "red" } }] },
      { title: "결과: 다섯 대가 한 대처럼", text: "AP를 늘렸는데도 같은 채널을 나눠 쓰니 <b>전체 처리량이 거의 늘지 않아요</b>. AP를 많이 둔다고 빨라지는 게 아니에요.",
        do: [{ note: { id: "n1", x: 400, y: 170, text: "AP 5대 = 사실상 공기 1개를 공유", color: "red" } }] },
      { title: "2.4GHz: 1 · 6 · 11만 쓴다", text: "2.4GHz는 채널이 5MHz 간격인데 한 채널 폭은 20MHz라 <b>옆 채널끼리 겹쳐요</b>. 서로 겹치지 않는 조합은 <b>1, 6, 11</b>뿐이라, 이 셋을 이웃끼리 다르게 번갈아 배치해요.",
        do: [{ clearNotes: true }, { hide: "x1 x2 x3 x4 x5 x6 x7" },
          { sub: { a1: "ch 1", a2: "ch 6", a3: "ch 11", a4: "ch 11", a5: "ch 1" } },
          { color: { a1: "blue", a2: "green", a3: "purple", a4: "purple", a5: "blue" } }] },
      { title: "5GHz: 채널이 훨씬 많다", text: "5GHz에는 20MHz 기준 채널이 20개가 넘어서 재사용 간격을 넓게 잡을 수 있어요. 단, 채널 폭을 80MHz로 넓히면 쓸 수 있는 채널 수가 크게 줄어요. 사무실은 <b>20~40MHz</b>가 무난해요.",
        do: [{ sub: { a1: "ch 36", a2: "ch 52", a3: "ch 100", a4: "ch 116", a5: "ch 149" } },
          { note: { id: "n2", x: 400, y: 165, text: "넓은 채널 폭 = 빠르지만 채널 수 감소", color: "orange" } }] },
      { title: "DFS 채널과 자동 조정", text: "5GHz 일부(52~144)는 기상 레이더와 겹치는 <b>DFS 채널</b>이라, 레이더가 감지되면 AP가 채널을 옮겨요(잠깐 끊김). 기업용 AP는 컨트롤러가 간섭을 보고 채널·출력을 <b>자동 조정(RRM)</b>해요.",
        do: [{ clearNotes: true }, { hl: "a2 a3 a4" }, { note: { id: "n3", x: 400, y: 165, text: "DFS = 레이더 감지 시 채널 이동", color: "purple" } }] },
    ],
    explain: [
      "<b>채널 계획(Channel Planning)</b>은 인접한 AP들이 서로 간섭하지 않도록 채널을 배정하는 작업이에요. 같은 채널끼리 생기는 <b>동일 채널 간섭(CCI)</b>은 서로 차례를 기다리게 만들고, 겹치는 옆 채널끼리 생기는 <b>인접 채널 간섭(ACI)</b>은 신호를 깨뜨려 더 나빠요.",
      "<b>2.4GHz</b>: 채널 1~13(국가별 상이), 간격 5MHz, 폭 20MHz → 겹치지 않는 채널은 <b>1·6·11</b>(일본·유럽은 1·5·9·13도 가능). 40MHz 폭은 쓰지 않는 게 원칙이에요. <b>5GHz</b>: UNII-1(36~48), UNII-2(52~64, DFS), UNII-2e(100~144, DFS), UNII-3(149~165). <b>6GHz</b>: 20MHz 기준 수십 개의 깨끗한 채널.",
      "채널 폭 선택이 트레이드오프예요: 넓을수록 한 기기가 빨라지지만 재사용 가능한 채널 수가 줄어 고밀도 환경에서는 오히려 손해예요. 송신 출력도 너무 높으면 셀이 커져 이웃과 겹치므로, <b>채널 + 출력 + 배치</b>를 함께 설계해요.",
    ],
    points: [
      "이웃 AP는 <b>다른 채널</b>로 (같은 채널 = 차례 기다림)",
      "2.4GHz 비중첩 채널은 <b>1 · 6 · 11</b>",
      "5GHz는 채널이 많지만 <b>채널 폭을 넓히면 줄어든다</b>",
      "<b>DFS</b> = 레이더 감지 시 채널 이동, 기업 AP는 <b>RRM</b>으로 자동 조정",
    ],
    practice: [
      { tag: "실무", text: "스마트폰 앱(WiFi Analyzer 등)이나 Mac의 '무선 진단 > 스캔'으로 주변 AP의 채널을 보면, 사무실 건물에서 2.4GHz가 얼마나 붐비는지 바로 보여요. 업무용은 5GHz SSID로 유도하는 게 기본이에요." },
    ],
    tables: [{
      title: "주파수 대역별 채널 비교",
      head: ["", "2.4GHz", "5GHz", "6GHz"],
      rows: [
        ["비중첩 20MHz 채널 수", "3개 (1·6·11)", "약 25개", "약 59개"],
        ["권장 채널 폭", "20MHz", "20~40MHz (사무실)", "80~160MHz도 가능"],
        ["도달 거리·벽 통과", "좋음", "보통", "짧음"],
        ["간섭원", "전자레인지, 블루투스, 이웃 AP", "레이더(DFS)", "적음"],
      ],
    }],
    terms: [
      ["채널", "무선 대역을 나눈 주파수 구간"],
      ["CCI", "동일 채널 간섭. 같은 채널 AP끼리 차례를 기다리는 현상"],
      ["ACI", "인접 채널 간섭. 겹치는 옆 채널이 신호를 깨뜨리는 현상"],
      ["DFS", "레이더를 감지하면 채널을 옮기는 5GHz 규칙"],
      ["RRM", "AP 채널·출력을 자동으로 조정하는 무선 자원 관리 기능"],
    ],
  },

  /* ---------- 11-5 AP 배치와 사이트 서베이 ---------- */
  {
    id: "ap-placement", file: "ch11/05-ap-placement.html",
    title: "AP 배치·커버리지와 사이트 서베이",
    summary: "AP는 '어디서나 신호가 잡히게'가 아니라 '필요한 곳에 필요한 용량이 나오게' 배치한다. 그걸 측정으로 확인하는 것이 서베이",
    analogy: {
      icon: "💡", title: "사무실 조명 설계",
      text: [
        "전구 하나를 아주 밝게 켜면 가까운 곳은 눈부시고 구석은 어두워요. <b>적당한 밝기의 조명을 고르게 여러 개</b> 다는 게 좋죠. 벽·책장은 빛을 막아요.",
        "그리고 다 달고 나서 <b>조도계로 직접 재 봐요</b>. 무선에서는 이 측정이 <b>사이트 서베이</b>예요.",
      ],
    },
    scene: {
      nodes: [
        { id: "z", kind: "zone", label: "사무실 평면도", x: 15, y: 15, w: 770, h: 330, color: "gray" },
        { id: "mr", kind: "box", label: "회의실", x: 560, y: 40, w: 210, h: 110, color: "orange" },
        { id: "big", icon: "📶", label: "AP 1대 (최대 출력)", x: 230, y: 180, size: 60 },
        { id: "a1", icon: "📶", label: "AP-1", x: 140, y: 110, size: 44, hidden: true },
        { id: "a2", icon: "📶", label: "AP-2", x: 400, y: 110, size: 44, hidden: true },
        { id: "a3", icon: "📶", label: "AP-3", x: 730, y: 88, size: 44, hidden: true },
        { id: "a4", icon: "📶", label: "AP-4", x: 270, y: 265, size: 44, hidden: true },
        { id: "a5", icon: "📶", label: "AP-5", x: 560, y: 265, size: 44, hidden: true },
        { id: "ph", icon: "📱", label: "구석 자리", x: 720, y: 290, size: 42 },
        { id: "sv", icon: "🚶", label: "서베이 엔지니어", x: 90, y: 270, size: 46, hidden: true },
      ],
      links: [{ id: "bl", from: "big", to: "ph", dashed: true, color: "red" }],
    },
    steps: [
      { title: "흔한 실수: 큰 AP 한 대", text: "가운데에 AP 한 대를 최대 출력으로 두면 가까운 곳은 강하고, <b>콘크리트 벽 뒤 회의실과 구석은 약해요</b>. 게다가 구석의 스마트폰은 출력이 약해서 AP까지 <b>응답이 닿지 않아요</b>(비대칭).",
        do: [{ move: [{ path: "big ph", label: "AP → 폰 OK" }, { path: "ph big", label: "폰 → AP ✕", color: "red", delay: 1200 }] }] },
      { title: "용량도 부족하다", text: "직원 60명이 한 AP에 붙으면 공기를 60명이 나눠 써요(11-1). 커버리지(신호가 닿는가)와 <b>용량(사람 수만큼 충분한가)</b>은 별개예요.",
        do: [{ note: { id: "n1", x: 230, y: 245, text: "커버리지 ≠ 용량", color: "red" } }] },
      { title: "출력을 낮추고 AP를 여러 대", text: "출력을 적당히 낮춘 AP를 <b>고르게 여러 대</b>, 사람이 많은 곳과 벽으로 막힌 회의실에는 따로 둬요. 천장에 설치하고, 셀은 로밍을 위해 <b>15~20% 정도 겹치게</b> 해요. 채널은 11-4처럼 번갈아 배정해요.",
        do: [{ clearNotes: true }, { hide: "big bl" }, { show: "a1 a2 a3 a4 a5" }, { hl: "a1 a2 a3 a4 a5" }] },
      { title: "사이트 서베이: 설치 전", text: "<b>예측 서베이</b>: 평면도에 벽 재질을 입력하고 소프트웨어(Ekahau 등)로 신호 지도를 시뮬레이션해요. 필요하면 실제 AP를 임시로 세워 측정하는 <b>AP-on-a-stick</b>도 해요.",
        do: [{ show: "sv" }, { note: { id: "n2", x: 400, y: 180, text: "예측 → 설치 → 검증", color: "blue" } }] },
      { title: "사이트 서베이: 설치 후", text: "<b>검증 서베이</b>: 엔지니어가 측정 장비를 들고 사무실을 걸으며 신호 세기(<b>RSSI</b>), 잡음 대비 신호(<b>SNR</b>), 채널 간섭, 실제 속도를 기록해 <b>히트맵</b>으로 만들어요.",
        do: [{ clearNotes: true }, { move: { path: "sv a4 a5 ph", label: "📏 측정 중", color: "green" } }, { note: { id: "n3", x: 400, y: 180, text: "목표: RSSI −67dBm 이상, SNR 25dB 이상", color: "green" } }] },
    ],
    explain: [
      "<b>AP 배치와 커버리지(AP Placement & Coverage)</b>: 무선 설계 목표는 '<b>필요한 곳에서, 필요한 수의 사용자에게, 필요한 품질</b>'이에요. 기준: ① 천장 등 높고 트인 곳에 설치 ② 셀끼리 약 15~20% 겹치게(로밍) ③ 출력은 클라이언트 수준에 맞춰 적당히(대칭) ④ 회의실·강당 같은 고밀도 공간은 별도 AP ⑤ 금속·콘크리트·엘리베이터·수조는 큰 감쇠 요소.",
      "<b>사이트 서베이(Wireless Site Survey)</b>는 무선 환경을 조사·측정하는 작업이에요. ① <b>예측(Predictive)</b>: 평면도와 벽 재질로 시뮬레이션 ② <b>수동(Passive)</b>: 걸어 다니며 주변 신호·간섭을 기록 ③ <b>능동(Active)</b>: 실제로 접속해 속도·지연·로밍 품질 측정 ④ <b>설치 후 검증</b>. 결과는 히트맵으로 정리해요.",
      "주요 지표: <b>RSSI</b>(받은 신호 세기, dBm. −30은 매우 강함, −67이 음성·영상 품질 기준, −80 이하는 불안정), <b>SNR</b>(신호와 잡음의 차이, 25dB 이상 권장). dBm은 로그 단위라 3dB 차이가 2배예요.",
    ],
    points: [
      "<b>커버리지(닿는가)</b>와 <b>용량(충분한가)</b>은 다르다",
      "큰 출력 1대보다 <b>적당한 출력 여러 대</b> + 셀 15~20% 겹침",
      "사이트 서베이 = <b>예측 → 설치 → 검증</b>, 결과는 히트맵",
      "기준 지표: <b>RSSI −67dBm 이상, SNR 25dB 이상</b>",
    ],
    practice: [
      { tag: "실무", text: "사무실 이전 PM을 맡는다면 일정에 '무선 사이트 서베이(설치 전·후)'와 '천장 AP 전원(PoE)·배선 공사'를 꼭 넣으세요. 책상 배치가 끝난 뒤 검증 서베이를 해야 실제 상태가 나와요." },
      { tag: "IT 지원", text: "\"자리에서만 와이파이가 끊긴다\"는 문의가 오면 그 자리에서 RSSI를 확인하세요. Windows의 netsh wlan show interfaces는 신호를 %로, Mac의 Wi-Fi 상세 정보는 RSSI(dBm)와 잡음을 보여 줘요." },
    ],
    tables: [{
      title: "RSSI(신호 세기) 기준",
      head: ["RSSI", "상태", "가능한 용도"],
      rows: [
        ["−30 ~ −50dBm", "매우 좋음", "모든 용도"],
        ["−50 ~ −67dBm", "좋음", "음성·영상 통화까지 안정"],
        ["−67 ~ −75dBm", "보통", "웹·메일 정도, 통화 끊길 수 있음"],
        ["−75 ~ −85dBm", "나쁨", "느리고 불안정"],
        ["−85dBm 이하", "사용 불가", "연결 끊김"],
      ],
    }, {
      title: "사이트 서베이 종류",
      head: ["종류", "방법", "시점"],
      rows: [
        ["예측 서베이", "평면도 + 벽 재질로 시뮬레이션", "설계 단계"],
        ["수동 서베이", "걸으며 신호·간섭 측정", "설치 전·후"],
        ["능동 서베이", "실제 접속해 속도·로밍 측정", "설치 후"],
        ["AP-on-a-stick", "임시 AP를 세워 실측", "설계 검증"],
      ],
    }],
    terms: [
      ["커버리지", "신호가 쓸 만한 세기로 닿는 범위"],
      ["사이트 서베이", "무선 환경을 조사·측정하는 작업"],
      ["RSSI", "수신 신호 세기 (단위 dBm, 0에 가까울수록 강함)"],
      ["SNR", "신호 대 잡음비. 신호가 잡음보다 얼마나 강한가"],
      ["히트맵", "공간별 신호 세기를 색으로 표시한 지도"],
      ["감쇠", "벽·물체를 지나며 신호가 약해지는 것"],
    ],
  },
];
