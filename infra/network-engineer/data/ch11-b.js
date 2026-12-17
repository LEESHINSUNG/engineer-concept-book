/* 챕터 11. 무선 네트워크 (2) */
window.BOOK.chapters.find((c) => c.id === "ch11").concepts.push(
  /* ---------- 11-6 로밍 & 밴드 스티어링 ---------- */
  {
    id: "roaming", file: "ch11/06-roaming.html",
    title: "로밍과 밴드 스티어링",
    summary: "걸어 다니며 AP를 옮겨 타는 로밍, 그리고 기기를 붐비지 않는 5GHz로 유도하는 밴드 스티어링",
    analogy: {
      icon: "🏃", title: "릴레이 바통 넘기기",
      text: [
        "<b>로밍</b>은 릴레이 경주예요. 다음 주자(AP)에게 <b>멈추지 않고 바통을 넘겨야</b> 해요. 바통을 떨어뜨리면(재인증이 길면) 통화가 끊겨요. 문제는 바통을 넘길 시점을 <b>달리는 사람(기기)</b>이 정한다는 거예요.",
        "<b>밴드 스티어링</b>은 고속도로 진입로의 안내원이에요. \"이 차는 넓은 새 도로(5GHz)로 가세요\" 하고 유도해요.",
      ],
    },
    scene: {
      nodes: [
        { id: "a1", icon: "📶", label: "AP-1", x: 140, y: 90, size: 50, sub: "ch 36" },
        { id: "a2", icon: "📶", label: "AP-2", x: 420, y: 90, size: 50, sub: "ch 52" },
        { id: "a3", icon: "📶", label: "AP-3", x: 690, y: 90, size: 50, sub: "ch 149" },
        { id: "ph", icon: "📱", label: "통화 중인 폰", x: 140, y: 270, size: 46, sub: "RSSI −55" },
        { id: "wlc", kind: "box", label: "컨트롤러: 키 캐싱 · 802.11k/v/r", x: 270, y: 300, w: 270, h: 36, color: "purple", hidden: true },
      ],
      links: [
        { id: "c1", from: "ph", to: "a1", dashed: true, color: "green" },
        { id: "c2", from: "ph", to: "a2", dashed: true, color: "green", hidden: true },
        { id: "c3", from: "ph", to: "a3", dashed: true, color: "green", hidden: true },
      ],
    },
    steps: [
      { title: "AP-1에 연결되어 통화 중", text: "같은 SSID를 여러 AP가 내보내고 있어요(ESS). 폰은 지금 가까운 <b>AP-1</b>에 연결되어 있어요.",
        do: [{ move: { path: "ph a1", label: "음성", color: "green" } }] },
      { title: "걸어가면 신호가 약해진다", text: "폰이 AP-2 쪽으로 이동하며 AP-1의 신호가 −75dBm까지 약해졌어요. <b>언제 갈아탈지는 AP가 아니라 기기가 결정</b>해요. 기기가 미련하게 AP-1에 붙어 있으면(<b>스티키 클라이언트</b>) 품질이 떨어져요.",
        do: [{ text: { ph: "이동 중인 폰" } }, { sub: { ph: "AP-1 RSSI −75" } }, { note: { id: "n1", x: 280, y: 180, text: "스티키 클라이언트: 약한 AP에 계속 붙음", color: "orange" } }] },
      { title: "로밍: AP-2로 갈아탄다", text: "기기가 주변을 스캔해 더 강한 AP-2로 재연결해요. 이때 <b>WPA2-Enterprise 인증을 처음부터 다시 하면 수백 ms</b>가 걸려 통화가 끊겨요.",
        do: [{ clearNotes: true }, { hide: "c1" }, { show: "c2" }, { sub: { ph: "AP-2 RSSI −58" } }, { move: { path: "ph a2", label: "재연결", color: "blue" } }] },
      { title: "빠른 로밍 기술", text: "<b>802.11k</b>(이웃 AP 목록 제공), <b>802.11v</b>(AP가 \"저쪽으로 가세요\" 권고), <b>802.11r</b>(키를 미리 나눠 둬서 재인증을 50ms 이하로)로 로밍을 빠르게 해요. 같은 서브넷이면 IP도 그대로 유지돼요.",
        do: [{ show: "wlc" }, { hl: "wlc" }, { hide: "c2" }, { show: "c3" }, { sub: { ph: "AP-3 (빠른 로밍)" } }, { move: { path: "ph a3", label: "50ms 이내", color: "green" } }] },
      { title: "밴드 스티어링", text: "듀얼 밴드 기기가 붐비는 2.4GHz에 붙으려 하면, AP가 2.4GHz 응답을 잠깐 늦추거나 거절해서 <b>5GHz로 유도</b>해요. 비슷하게 AP끼리 사용자 수를 나누는 것을 <b>로드 밸런싱</b>이라고 해요.",
        do: [{ note: { id: "n2", x: 560, y: 180, text: "2.4GHz ✕ → 5GHz로 오세요", color: "blue" } }] },
    ],
    explain: [
      "<b>로밍(Roaming)</b>은 같은 무선망(같은 SSID의 여러 AP, ESS) 안에서 기기가 연결된 AP를 바꾸는 것이에요. 핵심은 <b>로밍 시점을 기기가 정한다</b>는 점이에요. 기기마다 로밍 기준 RSSI가 달라서, 신호가 약해져도 갈아타지 않는 <b>스티키 클라이언트</b> 문제가 생겨요.",
      "빠른 로밍 표준: <b>802.11k</b>(이웃 AP 보고서로 스캔 시간 단축), <b>802.11v</b>(BSS 전환 관리, AP가 이동 권고), <b>802.11r(FT, Fast BSS Transition)</b>(인증 키를 미리 배포해 재인증 생략). 음성·영상 통화에는 로밍 시간 <b>150ms 이하</b>가 필요해요. 서브넷이 다른 AP로 넘어가면 IP가 바뀌므로, 보통 무선 사용자 VLAN은 컨트롤러에서 하나로 묶어요.",
      "<b>밴드 스티어링(Band Steering)</b>은 2.4/5GHz를 모두 지원하는 기기를 덜 붐비고 빠른 <b>5GHz(또는 6GHz)로 유도</b>하는 AP 기능이에요. 비슷한 기능으로 AP 간 사용자 분산(로드 밸런싱), 약한 신호의 기기 접속 거부(최소 RSSI) 등이 있어요. 너무 공격적으로 설정하면 오히려 접속 실패가 늘어요.",
    ],
    points: [
      "로밍 시점은 <b>기기가 결정</b> → 스티키 클라이언트 문제",
      "빠른 로밍 = <b>802.11k(이웃 목록) · v(이동 권고) · r(빠른 재인증)</b>",
      "같은 서브넷이면 로밍해도 <b>IP 유지</b>",
      "<b>밴드 스티어링</b> = 듀얼 밴드 기기를 5GHz로 유도",
    ],
    practice: [
      { tag: "실무", text: "\"사무실을 걸으며 Teams 통화하면 끊긴다\"는 전형적인 로밍 문제예요. AP 간 셀 겹침(15~20%), 802.11r 설정, 그리고 AP가 다른 서브넷으로 쪼개져 있지 않은지 확인하세요." },
      { tag: "개발", text: "모바일 앱은 로밍·와이파이↔LTE 전환 중에 연결이 끊기는 걸 전제로 만들어야 해요. 요청 재시도(멱등성 키), WebSocket 자동 재연결, 오프라인 큐가 그 대비책이에요." },
    ],
    tables: [{
      title: "빠른 로밍 표준",
      head: ["표준", "이름", "하는 일"],
      rows: [
        ["802.11k", "Radio Resource Measurement", "이웃 AP 목록을 알려 줘 스캔 시간 단축"],
        ["802.11v", "BSS Transition Management", "AP가 '다른 AP로 옮기세요'라고 권고"],
        ["802.11r", "Fast BSS Transition (FT)", "키를 미리 배포해 재인증 시간 단축"],
      ],
    }],
    terms: [
      ["로밍", "같은 무선망 안에서 연결된 AP를 바꾸는 것"],
      ["ESS", "같은 SSID를 쓰는 여러 AP로 이루어진 무선망"],
      ["스티키 클라이언트", "신호가 약해져도 AP를 바꾸지 않는 기기"],
      ["밴드 스티어링", "듀얼 밴드 기기를 5GHz 등으로 유도하는 기능"],
    ],
  },

  /* ---------- 11-7 블루투스·NFC·Zigbee/Z-Wave ---------- */
  {
    id: "short-range", file: "ch11/07-short-range.html",
    title: "근거리 무선: 블루투스 · NFC · Zigbee · Z-Wave",
    summary: "몇 cm에서 수십 m까지, 배터리를 아끼며 기기끼리 직접 잇는 무선 기술들",
    analogy: {
      icon: "🗣️", title: "대화 거리에 따른 말하기 방식",
      text: [
        "<b>NFC</b>는 귓속말이에요(몇 cm). 바짝 붙어야 하니 엿듣기도 어려워 결제에 써요. <b>블루투스</b>는 같은 테이블의 대화(약 10m)예요.",
        "<b>Zigbee·Z-Wave</b>는 집 안의 <b>전달 게임</b>이에요. 한 사람이 멀리 못 외쳐도 옆 사람이 받아서 넘겨 주면(<b>메시</b>) 집 끝까지 닿아요.",
      ],
    },
    scene: {
      nodes: [
        { id: "ph", icon: "📱", label: "스마트폰", x: 140, y: 170, size: 56 },
        { id: "nfc", icon: "💳", label: "결제 단말", x: 140, y: 300, size: 44, sub: "NFC ~4cm" },
        { id: "bt", icon: "🎧", label: "이어폰", x: 140, y: 45, size: 44, sub: "BLE ~10m" },
        { id: "hub", icon: "🏠", label: "스마트홈 허브", x: 400, y: 170, size: 54, hidden: true },
        { id: "m1", icon: "💡", label: "전구", x: 560, y: 60, size: 42, hidden: true },
        { id: "m2", icon: "🔌", label: "스마트 플러그", x: 560, y: 280, size: 42, hidden: true },
        { id: "m3", icon: "🌡️", label: "온도 센서", x: 720, y: 60, size: 42, hidden: true },
        { id: "m4", icon: "🚪", label: "문 센서", x: 720, y: 280, size: 42, hidden: true },
      ],
      links: [
        { id: "lb", from: "ph", to: "bt", dashed: true, color: "blue" },
        { id: "ln", from: "ph", to: "nfc", dashed: true, color: "green", hidden: true },
        { id: "lh", from: "ph", to: "hub", dashed: true, hidden: true },
        { id: "h1", from: "hub", to: "m1", hidden: true }, { id: "h2", from: "hub", to: "m2", hidden: true },
        { id: "k1", from: "m1", to: "m3", hidden: true }, { id: "k2", from: "m2", to: "m4", hidden: true }, { id: "k3", from: "m1", to: "m2", hidden: true },
      ],
    },
    steps: [
      { title: "블루투스: 내 몸 주변의 무선", text: "<b>블루투스</b>는 2.4GHz로 약 10m 안의 기기를 직접 이어요(<b>PAN</b>). 처음 연결할 때 <b>페어링</b>으로 서로를 등록해요. 이어폰처럼 연속 전송은 <b>Classic</b>, 센서·웨어러블처럼 가끔 조금 보내는 건 <b>BLE(저전력)</b>를 써요.",
        do: [{ hl: "bt" }, { move: { path: "ph bt", label: "오디오", color: "blue" } }] },
      { title: "NFC: 갖다 대기", text: "<b>NFC</b>는 13.56MHz로 <b>약 4cm 이내</b>에서만 통신해요. 아주 가까워야 해서 교통카드·모바일 결제·사원증에 써요. 카드 쪽은 배터리 없이 단말기의 전자기장으로 동작하기도 해요.",
        do: [{ show: "ln" }, { hl: "nfc" }, { move: { path: "ph nfc", label: "결제", color: "green" } }] },
      { title: "Zigbee·Z-Wave: 스마트홈 메시", text: "전구·센서처럼 <b>배터리로 몇 년</b> 가야 하는 기기용 저전력 프로토콜이에요. 기기들이 서로 신호를 <b>중계(메시)</b>해서 멀리 있는 센서도 허브까지 닿아요.",
        do: [{ show: "hub lh m1 m2 m3 m4 h1 h2 k1 k2 k3" }, { move: { path: "m3 m1 hub", label: "23.5°C", color: "purple" } }] },
      { title: "Zigbee vs Z-Wave", text: "<b>Zigbee</b>는 2.4GHz 개방 표준(와이파이와 간섭 가능), <b>Z-Wave</b>는 900MHz대(일본 920MHz 등) 인증 기반이라 간섭이 적어요. 요즘은 둘을 아우르려는 <b>Matter</b>(Thread·Wi-Fi 기반) 표준이 확산 중이에요.",
        do: [{ note: { id: "n1", x: 560, y: 0, text: "Zigbee 2.4GHz / Z-Wave 900MHz대", color: "purple" } }] },
    ],
    explain: [
      "<b>블루투스(Bluetooth Basics)</b>: 2.4GHz ISM 대역, 주파수 호핑으로 간섭을 피해요. <b>Classic(BR/EDR)</b>은 오디오처럼 연속 스트림용, <b>BLE(Bluetooth Low Energy)</b>는 짧은 데이터를 가끔 보내는 저전력용이에요(비컨, 웨어러블, 도어락). 연결 전에 <b>페어링</b>으로 키를 교환하며, 'Just Works' 방식은 MITM에 약해서 PIN·숫자 비교 방식이 더 안전해요.",
      "<b>NFC(Near Field Communication)</b>: 13.56MHz, 약 4cm 이내. 모드는 ① 카드 에뮬레이션(폰이 교통카드·결제카드 역할) ② 리더/라이터(태그 읽기) ③ P2P. 거리가 짧은 것 자체가 보안 요소이고, 결제는 토큰화로 실제 카드번호를 노출하지 않아요.",
      "<b>Zigbee & Z-Wave</b>: 스마트홈·빌딩 자동화용 저전력 <b>메시 네트워크</b>예요. Zigbee(IEEE 802.15.4, 2.4GHz 주로, 개방형, 많은 노드), Z-Wave(Sub-GHz, Silicon Labs 인증, 간섭 적음). 둘 다 별도 <b>허브(게이트웨이)</b>가 IP 네트워크와 연결해 줘요. 신규 제품은 <b>Matter</b> 호환 여부를 많이 봐요.",
    ],
    points: [
      "<b>블루투스</b> = ~10m PAN, Classic(오디오) / <b>BLE(저전력 센서)</b>",
      "<b>NFC</b> = ~4cm, 결제·교통카드·사원증",
      "<b>Zigbee·Z-Wave</b> = 저전력 <b>메시</b>, 허브가 IP망과 연결",
      "Zigbee 2.4GHz 개방형 / Z-Wave Sub-GHz 인증형",
    ],
    practice: [
      { tag: "React", text: "웹에서도 Web Bluetooth API(Chrome)로 BLE 기기에 접속할 수 있어요. navigator.bluetooth.requestDevice()는 반드시 사용자 클릭 이벤트 안에서, HTTPS에서만 동작해요." },
      { tag: "실무", text: "사무실 와이파이 2.4GHz가 유독 나쁘다면 블루투스 기기·Zigbee 허브·전자레인지 간섭도 원인 후보예요. 업무용 와이파이는 5GHz로 옮기는 게 근본 대책이에요." },
    ],
    tables: [{
      title: "근거리 무선 기술 비교",
      head: ["", "블루투스 (BLE)", "NFC", "Zigbee", "Z-Wave"],
      rows: [
        ["주파수", "2.4GHz", "13.56MHz", "2.4GHz (주로)", "Sub-GHz (868/908/920MHz 등)"],
        ["거리", "~10m (최대 수십 m)", "~4cm", "10~100m (메시)", "30~100m (메시)"],
        ["토폴로지", "점대점 / 브로드캐스트", "점대점", "메시", "메시"],
        ["전력", "낮음", "매우 낮음 (수동 태그 가능)", "매우 낮음", "매우 낮음"],
        ["용도", "이어폰, 웨어러블, 비컨", "결제, 교통카드, 출입", "스마트홈, 조명", "스마트홈, 보안 센서"],
      ],
    }],
    terms: [
      ["PAN", "Personal Area Network. 개인 주변의 근거리 네트워크"],
      ["페어링", "블루투스 기기끼리 서로를 등록하고 키를 교환하는 과정"],
      ["BLE", "Bluetooth Low Energy. 저전력 블루투스"],
      ["메시 네트워크", "기기들이 서로 신호를 중계하는 그물형 네트워크"],
      ["Matter", "스마트홈 기기 호환을 위한 통합 표준"],
    ],
  },

  /* ---------- 11-8 LoRaWAN ---------- */
  {
    id: "lorawan", file: "ch11/08-lorawan.html",
    title: "LoRaWAN (저전력 장거리 IoT)",
    summary: "조금씩, 가끔, 아주 멀리. 배터리 하나로 수년 동안 수 km 밖의 센서 데이터를 모으는 LPWAN 기술",
    analogy: {
      icon: "📯", title: "산 너머로 보내는 짧은 봉화 신호",
      text: [
        "와이파이가 <b>고속 택배 트럭</b>이라면 LoRaWAN은 <b>산꼭대기의 봉화</b>예요. 많은 내용은 못 보내지만(\"물 수위 30cm\" 정도), <b>아주 멀리</b> 보이고 연료(배터리)도 거의 안 들어요.",
        "봉화를 본 <b>여러 망루(게이트웨이)</b>가 그 내용을 본부(서버)로 전달해요.",
      ],
    },
    scene: {
      nodes: [
        { id: "s1", icon: "🌡️", label: "토양 센서", x: 80, y: 60, size: 44 },
        { id: "s2", icon: "💧", label: "수위 센서", x: 80, y: 170, size: 44 },
        { id: "s3", icon: "🚗", label: "주차 센서", x: 80, y: 285, size: 44 },
        { id: "g1", icon: "🗼", label: "게이트웨이 1", x: 330, y: 95, size: 50 },
        { id: "g2", icon: "🗼", label: "게이트웨이 2", x: 330, y: 255, size: 50 },
        { id: "ns", icon: "🗄️", label: "네트워크 서버", x: 540, y: 175, size: 52 },
        { id: "app", icon: "📊", label: "앱 서버", x: 720, y: 175, size: 50 },
        { id: "km", kind: "box", label: "도심 2~5km / 교외 10km 이상", x: 150, y: 330, w: 240, h: 26, color: "green", hidden: true },
      ],
      links: [
        { id: "r1", from: "s1", to: "g1", dashed: true }, { id: "r2", from: "s2", to: "g1", dashed: true }, { id: "r3", from: "s2", to: "g2", dashed: true }, { id: "r4", from: "s3", to: "g2", dashed: true },
        { from: "g1", to: "ns", label: "IP" }, { from: "g2", to: "ns" }, { from: "ns", to: "app" },
      ],
    },
    steps: [
      { title: "센서는 가끔, 조금만 보낸다", text: "농장·하천·주차장의 센서가 <b>10분에 한 번, 수십 바이트</b>만 보내요. 대부분의 시간은 잠들어 있어서 <b>건전지 하나로 수년</b>을 버텨요.",
        do: [{ move: { path: "s1 g1", label: "12B", color: "green" } }] },
      { title: "아주 멀리 간다", text: "<b>LoRa</b> 변조(Chirp 확산 스펙트럼)와 Sub-GHz(일본 920MHz, 유럽 868MHz) 대역 덕분에 <b>도심 수 km, 교외 10km 이상</b> 닿아요. 대신 속도는 수 kbps 이하예요.",
        do: [{ show: "km" }, { hl: "km" }] },
      { title: "여러 게이트웨이가 함께 받는다", text: "센서는 특정 게이트웨이에 '연결'하지 않고 그냥 <b>방송</b>해요. 들은 게이트웨이들이 모두 IP망으로 네트워크 서버에 전달하고, 네트워크 서버가 <b>중복을 제거</b>해요(스타 오브 스타즈 구조).",
        do: [{ move: [{ path: "s2 g1 ns", label: "수위 30cm", color: "blue" }, { path: "s2 g2 ns", label: "수위 30cm", color: "blue" }] }, { note: { id: "n1", x: 540, y: 255, text: "중복 제거", color: "blue" } }] },
      { title: "앱 서버로 전달", text: "네트워크 서버가 인증·복호화(AES-128, 두 단계 키)를 마치고 데이터를 <b>앱 서버</b>로 넘겨요. 우리가 만드는 Django 대시보드가 여기에 해당해요.",
        do: [{ clearNotes: true }, { move: { path: "ns app", label: "JSON", color: "purple" } }] },
      { title: "기기 클래스 A·B·C", text: "<b>Class A</b>: 보낸 직후에만 잠깐 수신(가장 절전, 기본). <b>Class B</b>: 정해진 시간에도 수신. <b>Class C</b>: 항상 수신(전원 연결 기기). 서버에서 센서로 보내는 명령은 다음 송신 때까지 기다리는 게 보통이에요.",
        do: [{ note: { id: "n2", x: 560, y: 302, text: "A: 절전 / B: 예약 수신 / C: 상시 수신", color: "purple" } }] },
    ],
    explain: [
      "<b>LoRaWAN</b>은 <b>LPWAN(Low Power Wide Area Network)</b>의 대표 기술로, 물리 계층인 <b>LoRa</b>(Semtech의 Chirp 확산 스펙트럼 변조) 위에 LoRa Alliance가 정의한 MAC·네트워크 프로토콜이에요. 비면허 Sub-GHz 대역(일본 AS923·920MHz, 유럽 868MHz, 미국 915MHz)을 써요.",
      "구조: <b>엔드 디바이스 → 게이트웨이(여러 대) → 네트워크 서버 → 앱 서버</b>. 게이트웨이는 단순 중계기라 기기와 '연결'이 없고, 네트워크 서버가 중복 제거·적응형 속도(ADR)·인증을 맡아요. 보안은 네트워크 세션 키와 앱 세션 키(AES-128) 두 단계로 나뉘어서, 네트워크 운영자도 앱 데이터를 볼 수 없어요.",
      "적합한 곳: 스마트 농업, 수위·가스 검침, 주차·쓰레기통 감지, 물류 추적. 부적합한 곳: 영상·음성, 실시간 제어. 비슷한 LPWAN으로는 통신사 셀룰러망을 쓰는 <b>LTE-M·NB-IoT</b>, Sigfox 등이 있어요.",
    ],
    points: [
      "LoRaWAN = <b>저전력 + 장거리 + 저속</b> (LPWAN)",
      "도심 수 km·교외 10km+, 배터리 <b>수년</b>",
      "구조: 기기 → <b>여러 게이트웨이</b> → 네트워크 서버(중복 제거) → 앱 서버",
      "Class A(가장 절전) · B · C(상시 수신)",
    ],
    practice: [
      { tag: "Django", text: "TTN(The Things Network)이나 AWS IoT Core for LoRaWAN을 쓰면 네트워크 서버가 받은 센서 데이터를 웹훅·MQTT로 보내 줘요. Django에서는 웹훅 엔드포인트로 받아 시계열 테이블에 저장하고 대시보드로 보여 주면 돼요." },
    ],
    tables: [{
      title: "IoT 무선 기술 선택",
      head: ["", "Wi-Fi", "BLE", "Zigbee", "LoRaWAN", "NB-IoT / LTE-M"],
      rows: [
        ["거리", "~50m", "~10m", "~100m(메시)", "2~15km", "통신사 커버리지"],
        ["속도", "매우 빠름", "~2Mbps", "250kbps", "0.3~50kbps", "수십 kbps~1Mbps"],
        ["전력", "높음", "낮음", "매우 낮음", "매우 낮음", "낮음"],
        ["비용", "인프라 있음", "낮음", "허브 필요", "게이트웨이 구축", "회선 요금"],
      ],
    }],
    terms: [
      ["LPWAN", "저전력 광역 네트워크. 적은 데이터를 멀리 보내는 IoT용 무선망"],
      ["LoRa", "장거리 저전력 무선 변조 기술 (물리 계층)"],
      ["게이트웨이", "LoRa 신호를 받아 IP망으로 넘기는 중계 장비"],
      ["네트워크 서버", "중복 제거·인증·속도 조정을 맡는 LoRaWAN 서버"],
      ["ADR", "Adaptive Data Rate. 신호 상태에 맞춰 전송 속도를 조정"],
    ],
  },

  /* ---------- 11-9 모바일 네트워크 & 테더링 ---------- */
  {
    id: "mobile", file: "ch11/09-mobile.html",
    title: "모바일 네트워크(4G·5G)와 핫스팟·테더링",
    summary: "기지국과 통신사 코어망을 거쳐 인터넷으로. 그리고 내 폰을 작은 공유기로 만드는 테더링",
    analogy: {
      icon: "🏙️", title: "도시 곳곳의 우체국 지점",
      text: [
        "도시에 <b>우체국 지점(기지국)</b>이 촘촘히 있고, 어디로 이동하든 가장 가까운 지점이 내 편지를 받아 <b>중앙 우체국(코어망)</b>으로 보내요. 이동 중에 지점이 바뀌어도 편지는 끊기지 않아요(<b>핸드오버</b>).",
        "<b>테더링</b>은 내가 받은 우편을 <b>옆 친구들에게 나눠 주는 것</b>이에요. 내 폰이 작은 우체국이 돼요.",
      ],
    },
    scene: {
      nodes: [
        { id: "ph", icon: "📱", label: "스마트폰", x: 110, y: 170, size: 52, sub: "SIM: 가입자 인증" },
        { id: "t1", icon: "🗼", label: "기지국 A", x: 290, y: 90, size: 48 },
        { id: "t2", icon: "🗼", label: "기지국 B", x: 290, y: 255, size: 48, hidden: true },
        { id: "core", icon: "🏢", label: "통신사 코어망", x: 500, y: 170, size: 56, sub: "인증·IP 할당·과금" },
        { id: "net", icon: "🌐", label: "인터넷", x: 710, y: 170, size: 52 },
        { id: "lap", icon: "💻", label: "노트북", x: 110, y: 320, size: 40, hidden: true },
      ],
      links: [
        { id: "r1", from: "ph", to: "t1", dashed: true }, { id: "r2", from: "ph", to: "t2", dashed: true, hidden: true },
        { from: "t1", to: "core" }, { id: "b2", from: "t2", to: "core", hidden: true }, { from: "core", to: "net" },
        { id: "th", from: "lap", to: "ph", dashed: true, color: "orange", hidden: true },
      ],
    },
    steps: [
      { title: "기지국 → 코어망 → 인터넷", text: "폰은 가까운 <b>기지국</b>과 무선으로 통신하고, 기지국은 광케이블로 통신사 <b>코어망</b>에 연결돼요. 코어망이 <b>SIM으로 가입자를 인증</b>하고 IP를 주고, 인터넷으로 내보내요.",
        do: [{ move: { path: "ph t1 core net", label: "요청" } }] },
      { title: "핸드오버: 이동해도 끊기지 않게", text: "이동하면서 기지국 A의 신호가 약해지면 네트워크가 <b>기지국 B로 넘겨줘요</b>. 와이파이 로밍과 달리 <b>네트워크가 주도</b>하고, IP 주소도 유지돼요.",
        do: [{ show: "t2 b2 r2" }, { hide: "r1" }, { move: { path: "ph t2 core net", label: "계속 통신", color: "green" } }] },
      { title: "4G LTE에서 5G로", text: "<b>5G</b>는 세 가지 목표가 있어요: <b>eMBB</b>(초고속), <b>URLLC</b>(초저지연, 자율주행·원격 제어), <b>mMTC</b>(대량 IoT). <b>Sub-6GHz</b>는 넓게, <b>밀리미터파</b>는 아주 빠르지만 짧게 닿아요.",
        do: [{ note: { id: "n1", x: 500, y: 255, text: "5G = 초고속 · 초저지연 · 대량 연결", color: "purple" } }] },
      { title: "CGNAT: 폰에는 공인 IP가 없다", text: "IPv4가 부족해서 통신사는 수많은 가입자를 몇 개의 공인 IP 뒤에 숨기는 <b>CGNAT</b>을 써요. 그래서 폰은 서버 역할(외부에서 먼저 접속받기)이 어려워요. IPv6는 폰마다 공인 주소를 줄 수 있어요.",
        do: [{ clearNotes: true }, { hl: "core" }, { note: { id: "n2", x: 500, y: 255, text: "100.64.x.x → 공인 IP 공유", color: "orange" } }] },
      { title: "핫스팟·테더링", text: "폰이 <b>와이파이 AP + NAT 공유기</b> 역할을 해서 노트북을 인터넷에 연결해요. USB·블루투스로도 가능해요. 노트북 입장에서는 <b>폰이 기본 게이트웨이</b>예요(보통 192.168.x.1 또는 172.20.10.1).",
        do: [{ clearNotes: true }, { show: "lap th" }, { move: { path: "lap ph t2 core net", label: "테더링", color: "orange" } }] },
    ],
    explain: [
      "<b>모바일 네트워크(Mobile Networks)</b>는 셀(기지국 커버리지)을 촘촘히 배치한 셀룰러망이에요. 구성: 단말(UE) + SIM → <b>무선 접속망(RAN, 기지국: 4G eNB, 5G gNB)</b> → <b>코어망</b>(4G EPC, 5G 5GC: 가입자 인증, 이동성 관리, IP 할당, 과금) → 인터넷. 이동 중 기지국 전환(<b>핸드오버</b>)은 네트워크가 제어해요.",
      "세대: 3G(데이터 시작) → <b>4G LTE</b>(전부 IP 기반, 음성도 VoLTE) → <b>5G</b>(eMBB·URLLC·mMTC, 네트워크 슬라이싱, Sub-6GHz와 mmWave). 기업용으로는 공장·캠퍼스 전용 <b>프라이빗 5G(일본 로컬 5G)</b>도 있어요. IoT용 <b>LTE-M·NB-IoT</b>도 같은 셀룰러망을 써요.",
      "<b>핫스팟·테더링(Hotspot and Tethering)</b>: 폰의 모바일 데이터를 다른 기기와 공유하는 것으로, 폰이 와이파이 AP·DHCP 서버·NAT 라우터를 겸해요. 연결 방식은 Wi-Fi(가장 흔함), USB(빠르고 충전도 됨), 블루투스(느리지만 절전). 통신사 요금제에 따라 테더링 용량이 제한되기도 해요. 참고로 '핫스팟'은 카페·공항의 공용 Wi-Fi 지점을 뜻하기도 해요.",
    ],
    points: [
      "구성: 단말·SIM → <b>기지국(RAN)</b> → <b>코어망</b> → 인터넷",
      "<b>핸드오버</b>는 네트워크 주도, IP 유지",
      "5G = <b>초고속(eMBB) · 초저지연(URLLC) · 대량 IoT(mMTC)</b>",
      "폰은 보통 <b>CGNAT</b> 뒤 → 외부에서 직접 접속 불가",
      "<b>테더링</b> = 폰이 AP + DHCP + NAT 라우터",
    ],
    practice: [
      { tag: "개발", text: "개발 중인 Django 서버(PC)를 폰에서 테스트하려면 같은 와이파이에서 runserver 0.0.0.0:8000 + ALLOWED_HOSTS에 PC의 사설 IP를 넣어야 해요. 폰이 LTE면 CGNAT 때문에 PC로 못 들어오니 ngrok·Cloudflare Tunnel 같은 터널을 써요." },
      { tag: "실무", text: "출장 중 테더링으로 회사 VPN이 안 붙는다면 테더링 망의 주소 대역(172.20.10.0/28 등)이 회사 대역과 겹치거나, 통신사가 IPSec(UDP 500/4500)을 제한하는 경우예요. SSL VPN(443)이 대안이에요." },
    ],
    tables: [{
      title: "모바일 세대 비교",
      head: ["세대", "대표 속도(이론)", "지연", "특징"],
      rows: [
        ["3G", "수 Mbps", "100ms 이상", "모바일 데이터 시작"],
        ["4G LTE", "수백 Mbps~1Gbps", "30~50ms", "전부 IP 기반, VoLTE"],
        ["5G", "수 Gbps~20Gbps", "1~10ms (목표)", "eMBB·URLLC·mMTC, 슬라이싱"],
      ],
    }, {
      title: "Wi-Fi 로밍 vs 모바일 핸드오버",
      head: ["", "Wi-Fi 로밍", "모바일 핸드오버"],
      rows: [["결정 주체", "기기", "네트워크"], ["IP 유지", "같은 서브넷일 때만", "유지"], ["관리 범위", "건물·캠퍼스", "전국"]],
    }],
    terms: [
      ["기지국 (eNB / gNB)", "4G / 5G 무선 접속 장비"],
      ["코어망", "가입자 인증·이동성·IP 할당·과금을 맡는 통신사 중심망"],
      ["핸드오버", "이동 중 기지국을 전환하는 것"],
      ["CGNAT", "통신사 규모의 NAT. 여러 가입자가 공인 IP를 공유"],
      ["테더링", "폰의 모바일 데이터를 다른 기기와 공유하는 것"],
    ],
  },

  /* ---------- 11-10 위성 ---------- */
  {
    id: "satellite", file: "ch11/10-satellite.html",
    title: "위성 인터넷 (GEO · LEO)",
    summary: "케이블도 기지국도 없는 곳까지. 높이 떠 있을수록 넓게 덮지만 느리게 돌아온다",
    analogy: {
      icon: "🪞", title: "높은 곳에 매단 거울로 신호 보내기",
      text: [
        "아주 높은 산꼭대기의 거울(<b>정지궤도 위성</b>)은 나라 전체에서 보여요. 하지만 너무 멀어서 신호가 갔다 오는 데 <b>시간이 오래</b> 걸려요.",
        "낮게 나는 드론의 거울(<b>저궤도 위성</b>)은 가까워서 빠르지만 금방 지나가 버려요. 그래서 <b>수천 대</b>를 띄워 계속 이어 받아요.",
      ],
    },
    scene: {
      nodes: [
        { id: "geo", icon: "🛰️", label: "정지궤도(GEO) 35,786km", x: 230, y: 40, size: 50 },
        { id: "l1", icon: "🛰️", label: "LEO", x: 500, y: 120, size: 40, hidden: true },
        { id: "l2", icon: "🛰️", label: "LEO", x: 620, y: 120, size: 40, hidden: true },
        { id: "l3", icon: "🛰️", label: "LEO ~550km", x: 740, y: 120, size: 40, hidden: true },
        { id: "dish", icon: "📡", label: "산간 사무소 안테나", x: 110, y: 285, size: 50 },
        { id: "gw", icon: "🏢", label: "지상국 → 인터넷", x: 380, y: 285, size: 50 },
        { id: "ship", icon: "🚢", label: "선박", x: 560, y: 285, size: 46, hidden: true },
        { id: "gw2", icon: "🏢", label: "지상국", x: 720, y: 285, size: 46, hidden: true },
      ],
      links: [
        { id: "u1", from: "dish", to: "geo", dashed: true }, { id: "u2", from: "geo", to: "gw", dashed: true },
        { id: "v1", from: "ship", to: "l1", dashed: true, hidden: true }, { id: "isl", from: "l1", to: "l3", color: "purple", hidden: true },
        { id: "v2", from: "l3", to: "gw2", dashed: true, hidden: true },
      ],
    },
    steps: [
      { title: "선이 닿지 않는 곳", text: "산간·섬·바다·재난 현장처럼 광케이블이나 기지국이 없는 곳에서는 <b>하늘</b>을 통해 인터넷에 연결해요. 안테나 → 위성 → 지상국 → 인터넷 순서예요.",
        do: [{ move: { path: "dish geo gw", label: "요청" } }] },
      { title: "정지궤도(GEO): 넓지만 느리다", text: "적도 위 <b>약 36,000km</b>에서 지구와 같은 속도로 돌아 하늘에 멈춰 있어요. 3대로 지구 대부분을 덮지만, 왕복 거리가 길어서 <b>RTT가 600ms 안팎</b>이에요. 화상 회의·게임에 불리해요.",
        do: [{ hl: "geo" }, { note: { id: "n1", x: 500, y: 20, text: "RTT ≈ 600ms (빛의 속도로도 멀다)", color: "orange" } }] },
      { title: "저궤도(LEO): 가깝고 빠르다", text: "<b>약 500~1,200km</b> 높이라 지연이 <b>20~50ms</b> 수준이에요. 위성이 빠르게 지나가므로 <b>수천 대의 군집</b>(Starlink, OneWeb 등)으로 계속 이어 받아요.",
        do: [{ clearNotes: true }, { show: "l1 l2 l3 ship gw2 v1 v2" }, { move: { path: "ship l1 l3 gw2", label: "~30ms", color: "green" } }] },
      { title: "위성 간 레이저 링크", text: "최신 LEO 위성은 <b>위성끼리 레이저로</b> 데이터를 넘겨서, 근처에 지상국이 없는 바다 한가운데서도 통신할 수 있어요.",
        do: [{ show: "isl" }, { hl: "isl" }] },
      { title: "주의할 점", text: "비·눈(강우 감쇠), 하늘을 가리는 장애물, 위성 전환 순간의 짧은 끊김이 있고, 대부분 <b>CGNAT</b>이라 외부에서 직접 접속하기 어려워요. 기업에서는 <b>백업 회선</b>이나 재해 대비용으로 많이 써요.",
        do: [{ note: { id: "n2", x: 400, y: 200, text: "날씨 · 시야 · CGNAT → 백업 회선으로 유용", color: "blue" } }] },
    ],
    explain: [
      "<b>위성 인터넷(Satellite)</b>은 지상 안테나 ↔ 위성 ↔ 지상국(게이트웨이)을 거쳐 인터넷에 연결해요. 궤도에 따라 성격이 크게 달라요: <b>GEO</b>(정지궤도 약 35,786km, 넓은 커버리지, RTT 약 600ms), <b>MEO</b>(중궤도 약 8,000~20,000km, O3b 등), <b>LEO</b>(저궤도 약 500~1,200km, RTT 20~50ms, 군집 위성).",
      "GEO는 지연이 커서 TCP 성능이 떨어지기 때문에 위성 사업자가 <b>TCP 가속(PEP)</b>을 쓰기도 해요. LEO는 지연이 짧아 화상 회의도 가능하지만, 위성이 계속 움직여 전환이 잦고 단말이 하늘을 넓게 볼 수 있어야 해요. 위성 간 레이저 링크(ISL)로 지상국 의존을 줄이는 추세예요.",
      "용도: 지상 회선이 없는 지역, 선박·항공기, 재난 현장, 기업의 <b>WAN 백업 회선</b>(SD-WAN과 조합, 챕터 7). 최근에는 스마트폰이 위성과 직접 통신하는 <b>Direct-to-Cell</b>(긴급 메시지 등)도 확산 중이에요.",
    ],
    points: [
      "<b>GEO</b> = 36,000km, 넓게 덮지만 <b>RTT ~600ms</b>",
      "<b>LEO</b> = 500~1,200km, <b>RTT 20~50ms</b>, 수천 대 군집",
      "위성 간 <b>레이저 링크</b>로 바다 위도 연결",
      "날씨·시야·CGNAT 제약 → <b>백업 회선</b>으로 유용",
    ],
    practice: [
      { tag: "실무", text: "공장·현장 사무소의 BCP(업무 연속성) 계획에서 주 회선(광) + 백업(LTE/5G) + 2차 백업(LEO 위성)처럼 경로가 서로 다른 회선을 SD-WAN으로 묶는 구성이 늘고 있어요." },
      { tag: "개발", text: "지연이 600ms인 환경을 Chrome DevTools나 Linux tc netem(tc qdisc add dev eth0 root netem delay 300ms)으로 재현해 보면, API 호출을 순차로 여러 번 하는 화면이 얼마나 느려지는지 체감할 수 있어요. 요청을 묶거나 병렬화하세요." },
    ],
    tables: [{
      title: "위성 궤도 비교",
      head: ["", "GEO (정지궤도)", "MEO (중궤도)", "LEO (저궤도)"],
      rows: [
        ["고도", "약 35,786km", "약 8,000~20,000km", "약 500~1,200km"],
        ["RTT", "약 600ms", "약 120~150ms", "약 20~50ms"],
        ["필요 위성 수", "3대로 대부분 커버", "수십 대", "수백~수천 대"],
        ["예시", "기존 위성 방송·통신", "O3b mPOWER", "Starlink, OneWeb, Kuiper"],
      ],
    }],
    terms: [
      ["GEO", "정지궤도. 지구 자전과 같이 돌아 하늘에 멈춘 듯 보이는 궤도"],
      ["LEO", "저궤도. 지연이 짧지만 많은 위성이 필요"],
      ["지상국 (Gateway)", "위성 신호를 받아 지상 인터넷과 연결하는 시설"],
      ["ISL", "Inter-Satellite Link. 위성끼리 데이터를 주고받는 링크"],
      ["PEP", "높은 지연 환경에서 TCP 성능을 높이는 가속 기술"],
    ],
  },
);
