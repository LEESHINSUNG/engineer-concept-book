/* 챕터 7. 라우팅 */
window.BOOK.chapters.find((c) => c.id === "ch7").concepts = [
  /* ---------- 7-1 ---------- */
  {
    id: "routing", file: "ch7/01-routing.html",
    title: "라우팅의 원리 (가장 긴 일치)",
    summary: "라우터가 라우팅 테이블에서 목적지와 가장 구체적으로 맞는 경로를 골라 패킷을 보내는 과정",
    analogy: {
      icon: "🧭", title: "가장 자세한 표지판 따르기",
      text: [
        "\"서울 방면\", \"서울 강남구 방면\", \"서울 강남구 역삼동 방면\" 표지판이 동시에 보이면, 역삼동에 가는 사람은 <b>가장 자세한 표지판</b>을 따르죠. 아무 표지판도 안 맞으면 \"기타 지역\" 방향으로 가고요.",
        "라우터도 똑같이 <b>가장 길게(구체적으로) 일치하는 경로</b>를 고르고, 없으면 <b>기본 경로</b>로 보냅니다.",
      ],
    },
    scene: {
      nodes: [
        { id: "pc", icon: "📦", label: "패킷", sub: "목적지 10.1.2.5", x: 80, y: 120 },
        { id: "rt", icon: "🔀", label: "라우터", x: 300, y: 120, size: 66 },
        { id: "a", kind: "box", label: "A: 10.0.0.0/8", x: 560, y: 20, w: 220, h: 44, color: "gray" },
        { id: "b", kind: "box", label: "B: 10.1.0.0/16", x: 560, y: 95, w: 220, h: 44, color: "gray" },
        { id: "c", kind: "box", label: "C: 10.1.2.0/24", x: 560, y: 170, w: 220, h: 44, color: "gray" },
        { id: "d", kind: "box", label: "D: 0.0.0.0/0 (기본)", x: 560, y: 245, w: 220, h: 44, color: "gray" },
      ],
      links: [{ from: "pc", to: "rt" }, { from: "rt", to: "a" }, { from: "rt", to: "b" }, { from: "rt", to: "c" }, { from: "rt", to: "d" }],
    },
    steps: [
      { title: "패킷 도착", text: "목적지 <b>10.1.2.5</b>인 패킷이 라우터에 도착했어요. 라우터는 오른쪽 4개의 경로가 적힌 <b>라우팅 테이블</b>을 가지고 있어요.",
        do: [{ move: { path: "pc rt", label: "→10.1.2.5" } }, { hl: "rt" }] },
      { title: "맞는 경로가 여러 개", text: "10.1.2.5는 <b>A(/8), B(/16), C(/24), D(/0)</b>에 모두 포함돼요. 넓은 범위일수록 많은 주소를 품으니까요.",
        do: [{ color: { a: "orange", b: "orange", c: "orange", d: "orange" } }, { hl: "a b c d" }] },
      { title: "가장 긴 일치 (Longest Prefix Match)", text: "라우터는 <b>프리픽스가 가장 긴(가장 구체적인)</b> 경로를 골라요. /24인 <b>C</b>가 승리!",
        do: [{ color: { a: "gray", b: "gray", d: "gray", c: "green" } }, { move: { path: "pc rt c", label: "→10.1.2.5", color: "green" } }, { hl: "c" }] },
      { title: "아무 것도 안 맞으면 기본 경로", text: "목적지 <b>8.8.8.8</b>은 A·B·C 어디에도 속하지 않아요. 모든 주소를 품는 <b>0.0.0.0/0(기본 경로)</b>만 맞으므로 D로 보냅니다. 기본 경로도 없으면 패킷은 버려져요.",
        do: [{ color: { c: "gray", d: "green" } }, { move: { path: "pc rt d", label: "→8.8.8.8", color: "purple" } }, { hl: "d" }] },
      { title: "프리픽스가 같다면?", text: "같은 목적지로 가는 경로를 여러 출처(정적 설정, OSPF, BGP…)에서 배웠다면 <b>신뢰도(관리 거리, AD)</b>가 높은 쪽을, 같은 출처끼리는 <b>메트릭(비용)</b>이 낮은 쪽을 골라요.",
        do: [{ note: { id: "n", x: 280, y: 280, text: "① 가장 긴 프리픽스 → ② AD 낮은 것 → ③ 메트릭 낮은 것", color: "blue" } }] },
    ],
    explain: [
      "<b>라우팅(Routing)</b>은 패킷을 목적지 네트워크로 보내기 위해 <b>다음 홉</b>을 고르는 과정이에요. 라우터는 패킷마다 목적지 IP를 라우팅 테이블과 비교하고, <b>가장 긴 프리픽스 일치(Longest Prefix Match)</b> 규칙으로 경로를 선택합니다.",
      "라우팅 테이블은 ① 라우터에 <b>직접 연결된 네트워크</b> ② 관리자가 넣은 <b>정적 경로</b> ③ 라우팅 프로토콜로 배운 <b>동적 경로</b>로 채워져요. 출처마다 신뢰도인 <b>관리 거리(AD)</b>가 있고(직접 0, 정적 1, OSPF 110, RIP 120…), 프로토콜 안에서는 <b>메트릭</b>으로 비교해요.",
      "라우팅 프로토콜은 크게 조직 <b>내부</b>에서 쓰는 <b>IGP</b>(RIP, OSPF, EIGRP)와 조직 <b>사이</b>(인터넷)에서 쓰는 <b>EGP</b>(BGP)로 나뉩니다. 이 챕터에서 하나씩 봐요.",
    ],
    points: [
      "선택 규칙 ① <b>가장 긴 프리픽스</b>",
      "② 같으면 <b>관리 거리(AD)</b>가 낮은 출처",
      "③ 같은 프로토콜이면 <b>메트릭</b>이 낮은 것",
      "아무것도 안 맞으면 <b>기본 경로(0.0.0.0/0)</b>, 없으면 버림",
    ],
    practice: [
      { tag: "AWS", text: "VPC 라우트 테이블에 <code>10.0.0.0/16 → local</code>, <code>10.20.0.0/16 → pcx-(피어링)</code>, <code>0.0.0.0/0 → igw</code>가 같이 있어도, AWS도 가장 긴 일치로 고르므로 VPC 내부는 local, 피어링 대역은 피어링, 나머지는 인터넷으로 갑니다." },
      { tag: "Linux", text: "<code>ip route get 10.1.2.5</code>를 치면 리눅스가 실제로 어떤 경로를 고르는지 바로 알려 줘요. VPN 연결 후 특정 대역만 VPN으로 가는지 확인할 때 유용합니다." },
    ],
    tables: [{
      title: "관리 거리(AD) 기본값 (Cisco)",
      head: ["경로 출처", "AD", "의미"],
      rows: [
        ["직접 연결", "0", "가장 신뢰"],
        ["정적 경로", "1", "관리자가 직접 지정"],
        ["eBGP", "20", "다른 AS에서 배운 경로"],
        ["EIGRP (내부)", "90", ""],
        ["OSPF", "110", ""],
        ["RIP", "120", ""],
        ["iBGP", "200", "같은 AS 안에서 배운 경로"],
      ],
    }],
    terms: [
      ["Longest Prefix Match", "가장 구체적으로 일치하는 경로를 고르는 규칙"],
      ["다음 홉 (Next Hop)", "패킷을 넘길 바로 다음 라우터"],
      ["관리 거리 (AD)", "경로 출처의 신뢰도. 낮을수록 우선"],
      ["메트릭", "같은 프로토콜 안에서 경로의 비용"],
      ["IGP / EGP", "조직 내부용 / 조직 간 라우팅 프로토콜"],
    ],
  },

  /* ---------- 7-2 ---------- */
  {
    id: "static-dynamic", file: "ch7/02-static-dynamic.html",
    title: "정적 라우팅 vs 동적 라우팅",
    summary: "사람이 경로를 직접 적어 두는 정적 라우팅, 라우터끼리 정보를 주고받아 자동으로 경로를 찾는 동적 라우팅",
    analogy: {
      icon: "🗺️", title: "종이 지도 vs 내비게이션",
      text: [
        "<b>정적 라우팅</b>은 종이 지도에 길을 미리 그려 두는 거예요. 간단하고 확실하지만, 공사로 길이 막혀도 지도는 그대로라 막힌 길로 갑니다.",
        "<b>동적 라우팅</b>은 내비게이션이에요. 다른 차들(라우터들)과 교통 정보를 주고받아, 길이 막히면 <b>자동으로 다른 길</b>을 찾아 줍니다.",
      ],
    },
    scene: {
      nodes: [
        { id: "r1", icon: "🔀", label: "R1", sub: "본사", x: 130, y: 180 },
        { id: "r2", icon: "🔀", label: "R2", x: 400, y: 60 },
        { id: "r3", icon: "🔀", label: "R3", sub: "지사", x: 670, y: 180 },
        { id: "r4", icon: "🔀", label: "R4", x: 400, y: 300 },
      ],
      links: [{ id: "l12", from: "r1", to: "r2" }, { id: "l23", from: "r2", to: "r3" }, { id: "l14", from: "r1", to: "r4" }, { id: "l43", from: "r4", to: "r3" },
        { id: "x12", from: "r1", to: "r2", dashed: true, color: "red", label: "✖ 장애", hidden: true }],
    },
    steps: [
      { title: "정적: 사람이 직접 입력", text: "관리자가 R1에 <b>\"지사 대역은 R2로\"</b>라고 직접 적었어요. 설정이 단순하고 라우터 부담도 없어요.",
        do: [{ note: { id: "n1", x: 210, y: 70, text: "ip route 10.3.0.0/16 → R2", color: "blue" } }, { move: { path: "r1 r2 r3", label: "→ 지사" } }] },
      { title: "정적의 약점: 장애에 무력", text: "R1-R2 선이 끊겼어요. 그런데 정적 경로는 <b>여전히 R2를 가리켜서</b> 패킷이 버려져요. 사람이 고칠 때까지 장애가 계속됩니다.",
        do: [{ hide: "l12" }, { show: "x12" }, { move: { path: "r1 r2", label: "→ 지사 ✖", color: "red", stay: false } }] },
      { title: "동적: 라우터끼리 정보 교환", text: "동적 라우팅(OSPF 등)을 켜면 라우터들이 <b>\"나는 이 네트워크로 갈 수 있어\"</b>라는 정보를 주기적으로 주고받아 테이블을 <b>스스로</b> 채워요.",
        do: [{ clearNotes: true }, { hide: "x12" }, { show: "l12" }, { move: [{ path: "r3 r2", label: "정보", color: "purple" }, { path: "r3 r4", label: "정보", color: "purple" }, { path: "r2 r1", label: "정보", color: "purple", delay: 900 }, { path: "r4 r1", label: "정보", color: "purple", delay: 900 }] }] },
      { title: "장애가 나면 자동 우회", text: "R1-R2 선이 끊기면 그 소식이 퍼지고, R1은 몇 초 만에 <b>R4를 거치는 경로로 자동 전환</b>해요.",
        do: [{ hide: "l12" }, { show: "x12" }, { move: { path: "r1 r4 r3", label: "→ 지사 (우회)", color: "green" } }, { hl: "r4" }] },
      { title: "실무는 섞어서", text: "작은 지점이나 인터넷 출구는 <b>정적 기본 경로</b> 한 줄로, 경로가 많고 이중화된 본사·데이터센터는 <b>동적 라우팅</b>으로. 둘을 함께 쓰는 게 일반적이에요.",
        do: [{ note: { id: "n2", x: 400, y: 175, text: "작은 곳 = 정적 / 크고 복잡한 곳 = 동적", color: "purple" } }] },
    ],
    explain: [
      "<b>정적 라우팅(Static Routing)</b>은 관리자가 경로를 직접 설정하는 방식이에요. 설정이 단순하고 예측 가능하며 라우터 자원과 대역폭을 쓰지 않지만, 네트워크가 바뀌거나 장애가 나도 <b>자동으로 바뀌지 않아요</b>. 경로가 하나뿐인 작은 지점이나 기본 경로에 적합해요.",
      "<b>동적 라우팅(Dynamic Routing)</b>은 라우팅 프로토콜로 라우터끼리 정보를 교환해 경로를 자동 계산해요. 규모가 커져도 관리가 쉽고 <b>장애 시 자동 우회</b>하지만, 설정이 복잡하고 CPU·메모리·대역폭을 조금 씁니다.",
      "동적 프로토콜은 동작 방식에 따라 <b>거리 벡터</b>(이웃에게 들은 거리를 믿음: RIP), <b>링크 상태</b>(전체 지도를 그려 직접 계산: OSPF), <b>경로 벡터</b>(거쳐 온 AS 목록으로 판단: BGP)로 나뉘어요.",
    ],
    points: [
      "정적 = <b>사람이 입력</b>, 단순·예측 가능, 장애 시 수동 대응",
      "동적 = <b>프로토콜이 자동 계산</b>, 장애 시 자동 우회",
      "작은 곳·기본 경로는 정적, 크고 이중화된 곳은 동적",
      "동적의 종류: <b>거리 벡터 / 링크 상태 / 경로 벡터</b>",
    ],
    practice: [
      { tag: "AWS", text: "VPC 라우트 테이블은 기본이 정적이에요. 반면 Transit Gateway나 Direct Connect, Site-to-Site VPN에서는 <b>BGP로 동적 경로 전파</b>를 켤 수 있어, 온프레미스 대역이 바뀌면 자동으로 반영됩니다." },
      { tag: "Linux", text: "<code>ip route add 10.3.0.0/16 via 10.0.0.2</code>가 정적 경로 추가예요. 재부팅하면 사라지므로 netplan·NetworkManager 설정에 넣어야 유지됩니다." },
    ],
    tables: [{
      title: "정적 vs 동적",
      head: ["비교", "정적 라우팅", "동적 라우팅"],
      rows: [
        ["설정", "관리자가 직접", "프로토콜이 자동"],
        ["장애 대응", "수동", "자동 우회"],
        ["자원 사용", "거의 없음", "CPU·메모리·대역폭 일부"],
        ["보안·예측성", "높음", "프로토콜 인증 설정 필요"],
        ["적합한 곳", "소규모, 단일 경로, 기본 경로", "대규모, 이중화된 망"],
      ],
    }],
    terms: [
      ["정적 경로", "관리자가 직접 입력한 경로"],
      ["라우팅 프로토콜", "라우터끼리 경로 정보를 교환하는 규칙"],
      ["수렴 (Convergence)", "변화 후 모든 라우터의 테이블이 다시 일치하는 것"],
      ["플로팅 정적 경로", "AD를 높게 줘서 평소엔 쓰지 않는 백업용 정적 경로"],
    ],
  },

  /* ---------- 7-3 RIP ---------- */
  {
    id: "rip", file: "ch7/03-rip.html",
    title: "RIP",
    summary: "이웃에게 들은 '홉 수'만으로 경로를 고르는 가장 단순한 거리 벡터 라우팅 프로토콜",
    analogy: {
      icon: "🗣️", title: "소문으로 길 찾기",
      text: [
        "마을 사람들이 30초마다 옆집에 \"우리 집에서 시장까지 2정거장이야\"라고 말해 줘요. 옆집은 \"그럼 나는 3정거장\"이라고 다음 집에 전하죠.",
        "RIP는 이렇게 <b>이웃의 말만 믿고</b> '몇 번 거치는지(홉 수)'로 길을 골라요. 단순하지만, 도로 상태(속도)는 모르고 소문이 퍼지는 데 시간이 걸려요.",
      ],
    },
    scene: {
      nodes: [
        { id: "r1", icon: "🔀", label: "R1", x: 100, y: 160 },
        { id: "r2", icon: "🔀", label: "R2", x: 300, y: 160 },
        { id: "r3", icon: "🔀", label: "R3", x: 500, y: 160 },
        { id: "r4", icon: "🔀", label: "R4", sub: "10.4.0.0/16 연결", x: 700, y: 160 },
        { id: "fast", kind: "box", label: "R1 → R4 고속 직통 회선? (홉 1이지만 저속이면?)", x: 120, y: 280, w: 560, h: 44, color: "gray", hidden: true },
      ],
      links: [{ from: "r1", to: "r2" }, { from: "r2", to: "r3" }, { from: "r3", to: "r4" }],
    },
    steps: [
      { title: "처음엔 이웃만 안다", text: "각 라우터는 자기에게 <b>직접 연결된 네트워크</b>만 알아요. R4만 10.4.0.0을 압니다.",
        do: [{ hl: "r4" }] },
      { title: "30초마다 테이블 통째로 전달", text: "RIP 라우터는 <b>30초마다</b> 자기 라우팅 테이블 전체를 이웃에게 보내요. R4 → R3: \"10.4는 나한테서 1홉\" → R3 → R2: \"2홉\" → R2 → R1: \"3홉\".",
        do: [{ move: [{ path: "r4 r3", label: "10.4: 1홉", color: "purple" }, { path: "r3 r2", label: "10.4: 2홉", color: "purple", delay: 1000 }, { path: "r2 r1", label: "10.4: 3홉", color: "purple", delay: 2000 }] }] },
      { title: "메트릭 = 홉 수", text: "RIP는 <b>거쳐 가는 라우터 수(홉)</b>만 봐요. 홉이 적은 길이 무조건 좋은 길이에요. 회선 속도는 고려하지 않아서, 느린 1홉이 빠른 2홉보다 선택되는 문제가 있어요.",
        do: [{ show: "fast" }, { hl: "fast" }] },
      { title: "15홉 제한", text: "<b>16홉 = 도달 불가(무한대)</b>로 정의돼 있어요. 그래서 최대 15홉까지의 작은 네트워크에서만 쓸 수 있어요.",
        do: [{ hide: "fast" }, { note: { id: "n1", x: 400, y: 280, text: "최대 15홉 · 16 = ∞ (도달 불가)", color: "red" } }] },
      { title: "느린 수렴", text: "장애 소식도 30초마다 한 칸씩 퍼져서 <b>수렴이 느려요</b>. 잘못된 소문이 돌며 홉 수가 1씩 커지는 'count to infinity' 문제도 있어서, 여러 방지 기법(Split Horizon 등)이 들어가 있어요.",
        do: [{ clearNotes: true }, { move: { path: "r4 r3 r2 r1", label: "장애 소식 (느림)", color: "red", dur: 4000 } }] },
    ],
    explain: [
      "<b>RIP(Routing Information Protocol)</b>는 가장 오래되고 단순한 <b>거리 벡터</b> 라우팅 프로토콜이에요. 메트릭은 <b>홉 수</b>이고 최대 15홉, 30초마다 전체 테이블을 이웃에게 보냅니다(UDP 520).",
      "<b>RIPv1</b>은 서브넷 마스크를 보내지 않아(클래스풀) VLSM을 쓸 수 없고 브로드캐스트로 전송해요. <b>RIPv2</b>는 마스크 전송(CIDR·VLSM 지원), 멀티캐스트(224.0.0.9), 인증을 추가했고, IPv6용은 <b>RIPng</b>예요.",
      "설정이 매우 쉽지만 느린 수렴, 15홉 제한, 속도 무시 때문에 지금은 실무에서 거의 쓰지 않아요. 다만 라우팅 프로토콜의 기본 개념(거리 벡터, 수렴, 루프 방지)을 배우기에 좋은 교재입니다.",
    ],
    points: [
      "RIP = <b>거리 벡터</b>, 메트릭은 <b>홉 수</b>",
      "<b>30초</b>마다 전체 테이블 전송, 최대 <b>15홉</b>",
      "회선 속도를 고려하지 않고 <b>수렴이 느림</b>",
      "v2 = CIDR·멀티캐스트·인증 지원 / 실무에선 거의 안 씀",
    ],
    practice: [
      { tag: "학습", text: "Cisco Packet Tracer에서 라우터 3대를 잇고 <code>router rip</code> → <code>version 2</code> → <code>network …</code> 세 줄이면 동적 라우팅이 동작해요. 동적 라우팅을 처음 체험하기 가장 좋은 프로토콜입니다(챕터 15)." },
      { tag: "시험", text: "자격증 시험에서는 'RIP의 최대 홉 수(15)', '메트릭(홉 수)', '거리 벡터 vs 링크 상태'를 자주 물어요." },
    ],
    tables: [{
      title: "RIPv1 vs RIPv2",
      head: ["비교", "RIPv1", "RIPv2"],
      rows: [
        ["주소 방식", "클래스풀 (마스크 없음)", "클래스리스 (마스크 포함, VLSM)"],
        ["전송", "브로드캐스트", "멀티캐스트 224.0.0.9"],
        ["인증", "없음", "있음"],
        ["메트릭·제한", "홉 수, 15홉", "홉 수, 15홉"],
      ],
    }],
    terms: [
      ["거리 벡터", "이웃에게 들은 '거리와 방향'으로 경로를 정하는 방식"],
      ["홉 수", "목적지까지 거치는 라우터 수"],
      ["Count to Infinity", "잘못된 경로 정보로 메트릭이 계속 커지는 문제"],
      ["Split Horizon", "경로를 배운 방향으로는 다시 알리지 않는 루프 방지 규칙"],
    ],
  },

  /* ---------- 7-4 OSPF ---------- */
  {
    id: "ospf", file: "ch7/04-ospf.html",
    title: "OSPF",
    summary: "모든 라우터가 같은 '네트워크 지도'를 공유하고, 각자 최단 경로를 계산하는 링크 상태 라우팅 프로토콜",
    analogy: {
      icon: "🗺️", title: "모두가 같은 지하철 노선도를 보고 최단 경로 계산",
      text: [
        "RIP가 소문으로 길을 찾았다면, OSPF는 모든 역이 <b>똑같은 전체 노선도</b>를 들고 있어요. 각자 그 지도로 <b>소요 시간이 가장 짧은 길</b>을 직접 계산하죠.",
        "어느 구간이 공사로 막히면 그 소식만 모두에게 빠르게 퍼지고, 다들 지도를 고쳐 다시 계산합니다.",
      ],
    },
    scene: {
      nodes: [
        { id: "A", icon: "🔀", label: "A", x: 90, y: 175 },
        { id: "B", icon: "🔀", label: "B", x: 300, y: 65 },
        { id: "C", icon: "🔀", label: "C", x: 300, y: 285 },
        { id: "D", icon: "🔀", label: "D", x: 510, y: 65 },
        { id: "E", icon: "🔀", label: "E", x: 510, y: 285 },
        { id: "F", icon: "🔀", label: "F", sub: "목적지 네트워크", x: 710, y: 175 },
      ],
      links: [
        { id: "ab", from: "A", to: "B", label: "비용 10" }, { id: "ac", from: "A", to: "C", label: "비용 1" },
        { id: "bd", from: "B", to: "D", label: "10" }, { id: "ce", from: "C", to: "E", label: "1" },
        { id: "df", from: "D", to: "F", label: "1" }, { id: "ef", from: "E", to: "F", label: "1" },
        { id: "cex", from: "C", to: "E", dashed: true, color: "red", label: "✖ 장애", hidden: true },
      ],
    },
    steps: [
      { title: "이웃 맺기 (Hello)", text: "OSPF 라우터는 <b>Hello 패킷</b>을 주기적으로 보내 옆 라우터와 이웃 관계를 맺어요(기본 10초).",
        do: [{ move: [{ path: "A B", label: "Hello", color: "purple" }, { path: "A C", label: "Hello", color: "purple" }, { path: "D F", label: "Hello", color: "purple" }, { path: "E F", label: "Hello", color: "purple" }] }] },
      { title: "지도 조각 공유 (LSA)", text: "각 라우터는 \"내 링크와 비용은 이래\"라는 <b>LSA</b>를 영역 전체에 퍼뜨려요. 결국 <b>모든 라우터가 똑같은 지도(LSDB)</b>를 갖게 됩니다.",
        do: [{ move: [{ path: "F D B A", label: "LSA", color: "orange" }, { path: "F E C A", label: "LSA", color: "orange", delay: 300 }] }, { note: { id: "n1", x: 400, y: 175, text: "모두 같은 지도(LSDB) 🗺️", color: "blue" } }] },
      { title: "최단 경로 계산 (SPF)", text: "각 라우터가 <b>다익스트라(SPF) 알고리즘</b>으로 비용 합이 가장 작은 경로를 계산해요. A→F: 위쪽 길은 10+10+1 = <b>21</b>, 아래쪽 길은 1+1+1 = <b>3</b>. 아래쪽 승리! 비용은 보통 <b>회선 속도</b>로 정해져요.",
        do: [{ clearNotes: true }, { move: { path: "A C E F", label: "비용 3 ✓", color: "green" } }, { hl: "ac ce ef" }] },
      { title: "장애 → 빠른 재계산", text: "C-E 링크가 끊기면 그 변화만 담은 LSA가 즉시 퍼지고, 모두 지도를 고쳐 다시 계산해요. A는 위쪽 경로(21)로 <b>몇 초 안에</b> 전환합니다.",
        do: [{ hide: "ce" }, { show: "cex" }, { move: [{ path: "C A", label: "LSA: C-E 끊김", color: "red" }, { path: "A B D F", label: "비용 21로 우회", color: "green", delay: 1100 }] }] },
      { title: "영역(Area)으로 나누기", text: "라우터가 수백 대가 되면 지도가 너무 커져요. 그래서 <b>영역(Area)</b>으로 나누고, 모든 영역은 <b>백본 영역(Area 0)</b>에 연결해요. 영역 경계에서는 요약된 정보만 오가서 계산이 가벼워집니다.",
        do: [{ note: { id: "n2", x: 400, y: 175, text: "Area 0(백본) ← Area 1, Area 2 …", color: "purple" } }] },
    ],
    explain: [
      "<b>OSPF(Open Shortest Path First)</b>는 가장 널리 쓰이는 <b>링크 상태</b> IGP예요. 표준 프로토콜이라 제조사가 달라도 함께 동작하고, IP 프로토콜 번호 89를 써요(TCP·UDP가 아님).",
      "동작은 ① Hello로 <b>이웃 관계</b> ② <b>LSA</b>를 교환해 모두가 같은 <b>LSDB</b>(링크 상태 데이터베이스) 보유 ③ 각자 <b>SPF(다익스트라)</b>로 최단 경로 트리 계산 ④ 결과를 라우팅 테이블에 등록. 메트릭은 <b>비용(cost)</b> = 기준 대역폭 / 인터페이스 대역폭이에요.",
      "변화가 있을 때만 갱신을 보내서 효율적이고 <b>수렴이 빨라요</b>. 큰 망은 <b>Area</b>로 나눠 계층화하며, Area 0이 반드시 중심에 있어야 해요. 같은 비용 경로 여러 개는 동시에 쓰는 <b>ECMP</b>도 지원합니다.",
    ],
    points: [
      "OSPF = <b>링크 상태</b>, 표준 IGP",
      "Hello → <b>LSA 교환</b> → 같은 <b>LSDB</b> → <b>SPF</b> 계산",
      "메트릭 = <b>비용</b> (회선 속도 기반)",
      "빠른 수렴, <b>Area 0</b> 중심의 계층 구조",
    ],
    practice: [
      { tag: "사내망", text: "본사·지사가 여러 회선으로 연결된 기업망의 IGP는 대부분 OSPF예요. 네트워크 구성도에서 'Area 0' 표시를 보면 어느 라우터들이 핵심 구간인지 알 수 있어요." },
      { tag: "Linux", text: "리눅스에서도 <b>FRRouting</b>을 설치하면 OSPF·BGP를 돌릴 수 있어요. 쿠버네티스 네트워크(Calico 등)나 데이터센터 서버에서 실제로 씁니다." },
    ],
    tables: [{
      title: "거리 벡터 vs 링크 상태",
      head: ["비교", "거리 벡터 (RIP)", "링크 상태 (OSPF)"],
      rows: [
        ["아는 정보", "이웃이 알려 준 거리·방향", "전체 네트워크 지도"],
        ["계산", "이웃 값 + 1", "각자 SPF(다익스트라)"],
        ["갱신", "주기적으로 전체 테이블", "변화가 있을 때 변경분"],
        ["수렴 속도", "느림", "빠름"],
        ["자원 사용", "적음", "메모리·CPU 더 사용"],
        ["규모", "소규모", "중·대규모 (Area로 확장)"],
      ],
    }],
    terms: [
      ["링크 상태", "각 라우터가 전체 지도를 가지고 직접 계산하는 방식"],
      ["LSA", "Link State Advertisement. 링크 정보 광고"],
      ["LSDB", "LSA를 모은 지도 데이터베이스"],
      ["SPF / 다익스트라", "최단 경로 계산 알고리즘"],
      ["Area 0", "OSPF의 백본 영역"],
    ],
  },

  /* ---------- 7-5 EIGRP ---------- */
  {
    id: "eigrp", file: "ch7/05-eigrp.html",
    title: "EIGRP",
    summary: "대역폭과 지연으로 경로를 계산하고, 미리 백업 경로를 준비해 두는 고급 거리 벡터 프로토콜 (Cisco)",
    analogy: {
      icon: "🚑", title: "구급차의 1순위·2순위 경로",
      text: [
        "구급차는 병원까지 가장 빠른 길(1순위)과, 막혔을 때 바로 쓸 <b>검증된 우회로(2순위)</b>를 미리 정해 둬요. 사고가 나면 고민하지 않고 즉시 우회로로 갑니다.",
        "EIGRP는 이렇게 <b>최선 경로(Successor)</b>와 <b>예비 경로(Feasible Successor)</b>를 미리 테이블에 넣어 둬서, 장애 시 거의 즉시 전환해요.",
      ],
    },
    scene: {
      nodes: [
        { id: "A", icon: "🔀", label: "A", x: 110, y: 175 },
        { id: "B", icon: "🔀", label: "B", sub: "1Gbps 경로", x: 400, y: 65 },
        { id: "C", icon: "🔀", label: "C", sub: "100Mbps 경로", x: 400, y: 285 },
        { id: "D", icon: "🔀", label: "D", sub: "목적지", x: 690, y: 175 },
      ],
      links: [{ id: "ab", from: "A", to: "B" }, { id: "bd", from: "B", to: "D" }, { id: "ac", from: "A", to: "C" }, { id: "cd", from: "C", to: "D" },
        { id: "abx", from: "A", to: "B", dashed: true, color: "red", label: "✖", hidden: true }],
    },
    steps: [
      { title: "메트릭: 대역폭 + 지연", text: "EIGRP는 홉 수가 아니라 경로의 <b>가장 느린 구간의 대역폭</b>과 <b>지연 합</b>으로 메트릭을 계산해요. 빠른 B 경로가 더 좋은 값을 받아요.",
        do: [{ note: { id: "n1", x: 400, y: 175, text: "메트릭 = f(최소 대역폭, 지연 합)", color: "blue" } }] },
      { title: "Successor: 최선 경로", text: "가장 좋은 경로(B 경유)가 <b>Successor</b>로 라우팅 테이블에 올라가요.",
        do: [{ clearNotes: true }, { move: { path: "A B D", label: "Successor", color: "green" } }, { hl: "ab bd" }] },
      { title: "Feasible Successor: 검증된 예비", text: "C 경로는 조금 느리지만, <b>루프가 없다는 조건</b>(C가 말하는 거리 < 현재 최선 거리)을 만족해서 <b>예비 경로</b>로 미리 저장돼요.",
        do: [{ move: { path: "A C D", label: "Feasible Successor", color: "purple" } }, { hl: "ac cd" }] },
      { title: "장애 → 즉시 전환 (DUAL)", text: "A-B가 끊기면, 이웃에게 다시 묻거나 재계산할 필요 없이 <b>예비 경로로 바로 전환</b>해요. 이 알고리즘이 <b>DUAL</b>이에요. 예비가 없을 때만 이웃에게 질의합니다.",
        do: [{ hide: "ab" }, { show: "abx" }, { move: { path: "A C D", label: "즉시 전환 ⚡", color: "green" } }] },
      { title: "속도가 다른 경로도 함께", text: "EIGRP는 비용이 <b>다른</b> 경로 여러 개에 비율대로 나눠 보내는 <b>비균등 부하 분산</b>도 할 수 있어요(OSPF는 같은 비용끼리만).",
        do: [{ hide: "abx" }, { show: "ab" }, { move: [{ path: "A B D", label: "70%" }, { path: "A C D", label: "30%", color: "purple", delay: 200 }] }] },
    ],
    explain: [
      "<b>EIGRP(Enhanced Interior Gateway Routing Protocol)</b>는 Cisco가 만든 IGP로, 거리 벡터에 링크 상태의 장점을 섞은 <b>고급 거리 벡터</b>(하이브리드)라고 불러요. 2013년에 일부 사양이 공개됐지만 사실상 Cisco 장비 환경에서 써요.",
      "메트릭은 기본적으로 <b>대역폭(경로의 최솟값)과 지연(합)</b>을 조합해요. <b>DUAL 알고리즘</b>으로 루프 없는 최선 경로(Successor)와 예비 경로(Feasible Successor)를 미리 계산해 두기 때문에 장애 시 수렴이 매우 빠릅니다.",
      "변화가 있을 때만 부분 갱신을 보내 효율적이고, 설정이 OSPF보다 단순한 편이에요. 다만 멀티 벤더 환경이면 표준인 OSPF를 고르는 게 일반적이에요.",
    ],
    points: [
      "EIGRP = Cisco의 <b>고급 거리 벡터</b> IGP",
      "메트릭 = <b>대역폭 + 지연</b>",
      "<b>Successor</b>(최선) + <b>Feasible Successor</b>(예비) 미리 준비",
      "<b>DUAL</b>로 즉시 전환, 비균등 부하 분산 가능",
    ],
    practice: [
      { tag: "현장", text: "Cisco 장비 중심의 오래된 기업망에서 EIGRP를 자주 만나요. 장비를 다른 제조사로 바꾸는 프로젝트에서는 EIGRP → OSPF 이행 계획이 함께 나옵니다." },
      { tag: "시험", text: "CCNA·CCNP에서 OSPF와 EIGRP의 비교(표준 여부, 메트릭, AD 90 vs 110)는 단골 문제예요." },
    ],
    tables: [{
      title: "IGP 3종 비교",
      head: ["비교", "RIP", "OSPF", "EIGRP"],
      rows: [
        ["방식", "거리 벡터", "링크 상태", "고급 거리 벡터"],
        ["메트릭", "홉 수", "비용(대역폭)", "대역폭 + 지연"],
        ["수렴", "느림", "빠름", "매우 빠름"],
        ["표준", "표준", "표준", "Cisco 중심"],
        ["AD", "120", "110", "90"],
      ],
    }],
    terms: [
      ["Successor", "EIGRP의 최선 경로"],
      ["Feasible Successor", "루프 없음이 보장된 예비 경로"],
      ["DUAL", "Diffusing Update Algorithm. EIGRP의 경로 계산 알고리즘"],
      ["비균등 부하 분산", "비용이 다른 경로에 비율대로 나눠 보내기"],
    ],
  },

  /* ---------- 7-6 BGP ---------- */
  {
    id: "bgp", file: "ch7/06-bgp.html",
    title: "BGP",
    summary: "인터넷을 이루는 수만 개의 네트워크(AS)가 서로 '나에게 이 주소로 오는 길이 있다'고 알려 주는 인터넷의 라우팅 프로토콜",
    analogy: {
      icon: "🌐", title: "나라와 나라 사이의 항공 노선 안내",
      text: [
        "각 나라(AS)는 \"우리나라를 거쳐 서울에 갈 수 있어요\"라고 이웃 나라에 알려요. 그 말을 전해 들은 나라는 <b>거쳐 온 나라 목록</b>에 자기 이름을 붙여 다시 전합니다.",
        "출발지는 여러 경로 중 <b>계약·비용·정책</b>을 고려해 어느 나라를 거칠지 정해요. 가장 짧은 게 아니라 <b>원하는</b> 길을 고를 수 있는 게 BGP의 특징이에요.",
      ],
    },
    scene: {
      nodes: [
        { id: "z1", kind: "zone", label: "AS 64500 · 우리 회사", x: 10, y: 100, w: 175, h: 160, color: "blue" },
        { id: "z2", kind: "zone", label: "AS 2516 · ISP 1", x: 270, y: 10, w: 260, h: 140, color: "orange" },
        { id: "z3", kind: "zone", label: "AS 4713 · ISP 2", x: 270, y: 210, w: 260, h: 140, color: "purple" },
        { id: "z4", kind: "zone", label: "AS 15169 · Google", x: 615, y: 100, w: 175, h: 160, color: "green" },
        { id: "r1", icon: "🔀", label: "우리 경계 라우터", x: 97, y: 190, size: 54 },
        { id: "r2", icon: "🔀", label: "ISP 1", x: 400, y: 90, size: 54 },
        { id: "r3", icon: "🔀", label: "ISP 2", x: 400, y: 290, size: 54 },
        { id: "r4", icon: "🔀", label: "Google", sub: "8.8.8.0/24", x: 702, y: 190, size: 54 },
      ],
      links: [{ from: "r1", to: "r2" }, { from: "r1", to: "r3" }, { from: "r2", to: "r4" }, { from: "r3", to: "r4" }, { from: "r2", to: "r3", dashed: true }],
    },
    steps: [
      { title: "인터넷 = AS들의 연결", text: "인터넷은 통신사·클라우드·대기업 같은 <b>자율 시스템(AS)</b> 7만여 개가 연결된 것이에요. 각 AS는 고유한 AS 번호를 가지고, AS 사이의 경로는 <b>BGP</b>로 주고받아요.",
        do: [{ hl: "z1 z2 z3 z4" }] },
      { title: "경로 광고", text: "Google이 이웃 ISP들에게 \"<b>8.8.8.0/24</b>는 나(AS 15169)에게 오면 돼\"라고 알려요(광고).",
        do: [{ move: [{ path: "r4 r2", label: "8.8.8.0/24 [15169]", color: "green" }, { path: "r4 r3", label: "8.8.8.0/24 [15169]", color: "green" }] }] },
      { title: "AS 경로를 붙여 전달", text: "ISP들은 자기 AS 번호를 앞에 붙여 다시 전해요. 우리 라우터는 두 개의 경로를 받아요: <b>[2516 15169]</b>와 <b>[4713 15169]</b>. 목록에 자기 AS가 있으면 버려서 <b>루프를 막아요</b>.",
        do: [{ move: [{ path: "r2 r1", label: "[2516 15169]", color: "orange" }, { path: "r3 r1", label: "[4713 15169]", color: "purple" }] }] },
      { title: "정책으로 선택", text: "BGP는 속도가 아니라 <b>정책</b>으로 고르는 게 핵심이에요. 예: 'ISP 1은 계약상 저렴하니 우선(Local Preference)'. 정책이 같으면 AS 경로가 짧은 쪽 등 여러 속성을 순서대로 비교합니다.",
        do: [{ move: { path: "r1 r2 r4", label: "→ 8.8.8.8 (ISP 1 우선)", color: "blue" } }, { hl: "r2" }] },
      { title: "BGP 사고는 인터넷 장애", text: "누군가 남의 주소를 잘못(또는 악의로) 광고하면 트래픽이 엉뚱한 곳으로 가요(<b>경로 하이재킹·유출</b>). 실제로 대형 서비스 장애의 원인이 되기도 해서, RPKI 같은 검증 기술이 도입되고 있어요.",
        do: [{ note: { id: "n", x: 400, y: 163, text: "⚠️ 잘못된 광고 = 전 세계 장애", color: "red" } }] },
    ],
    explain: [
      "<b>BGP(Border Gateway Protocol)</b>는 AS 사이의 라우팅을 담당하는 <b>경로 벡터</b> 프로토콜이자 사실상 <b>인터넷의 유일한 EGP</b>예요. TCP 179번으로 이웃(피어)과 세션을 맺고, 변화가 있을 때만 갱신을 보내요.",
      "BGP 경로에는 <b>AS_PATH</b>(거쳐 온 AS 목록), NEXT_HOP, LOCAL_PREF, MED 같은 <b>속성</b>이 붙고, 라우터는 정해진 순서로 속성을 비교해 최선 경로를 골라요. 덕분에 '어느 ISP로 나갈지, 어느 쪽으로 들어오게 할지'를 <b>정책</b>으로 조절할 수 있어요.",
      "서로 다른 AS 사이는 <b>eBGP</b>, 같은 AS 안의 BGP 라우터끼리는 <b>iBGP</b>라고 불러요. 인터넷 전체 경로(IPv4만 약 100만 개)를 다루므로 대형 라우터가 필요하고, 실수 한 번이 큰 장애로 이어질 수 있어 신중한 운영이 중요해요.",
    ],
    points: [
      "BGP = <b>AS 사이</b>의 라우팅, <b>인터넷의 라우팅 프로토콜</b>",
      "<b>경로 벡터</b>: AS_PATH로 경로·루프 판단",
      "선택 기준은 속도보다 <b>정책</b>(Local Pref, AS 경로 길이 등)",
      "TCP 179, <b>eBGP</b>(AS 간) / <b>iBGP</b>(AS 내부)",
    ],
    practice: [
      { tag: "AWS", text: "Site-to-Site VPN, Direct Connect, Transit Gateway Connect는 BGP로 온프레미스와 경로를 주고받아요. 설정 화면의 'BGP ASN'(예: 64512 이상의 사설 ASN)이 바로 AS 번호입니다." },
      { tag: "확인", text: "bgp.he.net이나 RIPEstat에서 회사·통신사의 AS 번호와 광고 중인 IP 대역을 직접 찾아볼 수 있어요. '내 공인 IP는 어느 AS 소속인가?'를 알아보는 데 좋아요." },
      { tag: "Kubernetes", text: "MetalLB나 Calico는 BGP로 서비스 IP를 네트워크 장비에 광고해서, 온프레미스 쿠버네티스에서도 로드밸런서 IP를 쓸 수 있게 해 줍니다." },
    ],
    tables: [{
      title: "BGP 경로 선택 순서 (요약)",
      head: ["순서", "속성", "높은/낮은 것 우선", "쓰임"],
      rows: [
        ["1", "Weight (Cisco)", "높은 것", "라우터 로컬 설정"],
        ["2", "LOCAL_PREF", "높은 것", "AS 안에서 '나갈 출구' 정책"],
        ["3", "AS_PATH 길이", "짧은 것", "거치는 AS 수"],
        ["4", "Origin", "IGP > EGP > ?", "경로의 출처"],
        ["5", "MED", "낮은 것", "이웃 AS에게 '들어올 입구' 힌트"],
        ["6", "eBGP > iBGP", "-", "외부에서 배운 경로 우선"],
      ],
    }],
    terms: [
      ["AS", "Autonomous System. 하나의 정책으로 운영되는 네트워크 묶음"],
      ["ASN", "AS 번호 (64512~65534는 사설용)"],
      ["경로 벡터", "경로가 거쳐 온 AS 목록으로 판단하는 방식"],
      ["eBGP / iBGP", "AS 간 / AS 내부 BGP 세션"],
      ["RPKI", "BGP 경로 광고의 정당성을 검증하는 인증 체계"],
    ],
  },

  /* ---------- 7-7 MPLS ---------- */
  {
    id: "mpls", file: "ch7/07-mpls.html",
    title: "MPLS",
    summary: "패킷에 짧은 '라벨'을 붙여, 중간 라우터가 IP를 보지 않고 라벨만 보고 빠르게 전달하는 통신사 망 기술",
    analogy: {
      icon: "🏷️", title: "물류센터의 바코드 분류",
      text: [
        "택배 주소를 매번 읽고 해석하는 대신, 첫 물류센터에서 <b>\"경로 7번\" 바코드</b>를 붙여요. 중간 센터들은 주소를 읽지 않고 바코드만 찍어서 컨베이어를 정하고, 다음 구간용 바코드로 갈아 붙여요.",
        "마지막 센터에서 바코드를 떼고 주소대로 배달하죠. MPLS의 <b>라벨 부착 → 교체 → 제거</b>가 이 과정이에요.",
      ],
    },
    scene: {
      nodes: [
        { id: "zone", kind: "zone", label: "통신사 MPLS 망", x: 150, y: 15, w: 500, h: 330, color: "purple" },
        { id: "ca", icon: "🏢", label: "고객 본사", x: 70, y: 180, size: 56 },
        { id: "pe1", icon: "🔀", label: "PE1 (입구)", x: 230, y: 180, size: 56 },
        { id: "p1", icon: "🔀", label: "P1", x: 400, y: 85, size: 52 },
        { id: "p2", icon: "🔀", label: "P2", x: 400, y: 275, size: 52 },
        { id: "pe2", icon: "🔀", label: "PE2 (출구)", x: 570, y: 180, size: 56 },
        { id: "cb", icon: "🏢", label: "고객 지사", x: 730, y: 180, size: 56 },
      ],
      links: [{ from: "ca", to: "pe1" }, { from: "pe1", to: "p1" }, { from: "pe1", to: "p2" }, { from: "p1", to: "pe2" }, { from: "p2", to: "pe2" }, { from: "pe2", to: "cb" }],
    },
    steps: [
      { title: "일반 IP 라우팅이라면", text: "라우터마다 목적지 IP로 라우팅 테이블을 뒤져 '가장 긴 일치'를 찾아요. 그리고 경로는 라우팅 프로토콜이 정한 최단 경로뿐이라 <b>원하는 길로 보내기 어려워요</b>.",
        do: [{ move: { path: "ca pe1 p1 pe2 cb", label: "IP 조회 반복" } }] },
      { title: "입구: 라벨 붙이기 (Push)", text: "망 입구의 <b>PE1</b>이 패킷을 분류해서 IP 헤더 앞에 짧은 <b>라벨(예: 100)</b>을 붙여요. 이 라벨이 망 안에서의 경로(LSP)를 정해요.",
        do: [{ move: { path: "ca pe1", label: "IP 패킷" } }, { move: { path: "pe1 p2", label: "[100] IP", color: "purple", delay: 1000 } }, { hl: "pe1" }] },
      { title: "중간: 라벨만 보고 교체 (Swap)", text: "중간의 <b>P 라우터</b>는 IP를 보지 않고 라벨 표만 봐요. \"100으로 오면 200으로 바꿔 PE2로\". 단순 조회라 빠르고, 경로를 미리 설계할 수 있어요.",
        do: [{ move: { path: "p2 pe2", label: "[200] IP", color: "purple" } }, { hl: "p2" }, { note: { id: "n", x: 400, y: 168, text: "라벨 표: 100 → 200, PE2로", color: "purple" } }] },
      { title: "출구: 라벨 떼기 (Pop)", text: "망 출구의 <b>PE2</b>가 라벨을 떼고, 원래 IP 패킷을 고객 지사로 보내요. 고객은 MPLS가 있는 줄도 몰라요.",
        do: [{ clearNotes: true }, { move: { path: "pe2 cb", label: "IP 패킷", color: "green" } }, { hl: "pe2" }] },
      { title: "MPLS의 쓰임", text: "① <b>트래픽 엔지니어링</b>: 최단 경로가 아닌 '덜 붐비는 길'로 일부러 보내기 ② <b>VPN</b>: 고객별로 망을 분리(다음 페이지) ③ <b>QoS</b>: 음성 같은 중요 트래픽 우선 처리.",
        do: [{ move: [{ path: "ca pe1 p1 pe2 cb", label: "업무 데이터" }, { path: "ca pe1 p2 pe2 cb", label: "음성 (우선)", color: "green", delay: 300 }] }] },
    ],
    explain: [
      "<b>MPLS(Multi-Protocol Label Switching)</b>는 패킷 앞에 <b>4바이트 라벨</b>을 붙여 라벨 기준으로 전달하는 기술이에요. 2층과 3층 사이에서 동작해서 '2.5층'이라고도 부르고, 주로 <b>통신사 백본</b>과 기업용 전용 WAN 서비스에 쓰여요.",
      "망 가장자리의 <b>PE(Provider Edge)</b> 라우터가 라벨을 붙이고(Push) 떼며(Pop), 안쪽의 <b>P(Provider)</b> 라우터는 라벨만 교체(Swap)해요. 라벨이 정한 경로를 <b>LSP(Label Switched Path)</b>라고 하고, 라벨 정보는 LDP나 RSVP-TE로 나눠 줘요.",
      "지금은 라우터 성능이 좋아져서 '속도'보다 <b>트래픽 엔지니어링·VPN·QoS</b>를 위한 기술로 쓰여요. 최근에는 비싼 MPLS 전용선을 인터넷 회선 + SD-WAN으로 대체하는 흐름도 있어요(이 챕터 마지막).",
    ],
    points: [
      "MPLS = <b>라벨</b>로 전달하는 통신사 망 기술 (2.5층)",
      "PE: <b>Push / Pop</b>, P: <b>Swap</b>",
      "라벨 경로 = <b>LSP</b>",
      "목적: <b>트래픽 엔지니어링 · VPN · QoS</b>",
    ],
    practice: [
      { tag: "기업망", text: "일본 기업에서 '閉域網(폐역망)', 'IP-VPN'이라고 부르는 통신사 서비스가 대부분 MPLS 기반이에요. 본사·지사·데이터센터를 인터넷을 거치지 않고 잇습니다." },
      { tag: "AWS", text: "Direct Connect를 통신사 폐역망과 연결해 온프레미스 지사들이 AWS로 바로 들어오게 구성하는 경우가 많아요. 고객 입장에서는 'CE ↔ 통신사 PE'만 설정합니다." },
    ],
    tables: [{
      title: "MPLS 라우터 역할",
      head: ["역할", "위치", "하는 일"],
      rows: [
        ["CE (Customer Edge)", "고객 쪽", "일반 IP 라우터. MPLS를 모름"],
        ["PE (Provider Edge)", "통신사 망 가장자리", "라벨 Push/Pop, 고객별 경로 관리"],
        ["P (Provider)", "통신사 망 내부", "라벨 Swap만 수행"],
      ],
    }],
    terms: [
      ["라벨", "MPLS가 패킷에 붙이는 짧은 식별 번호"],
      ["LSP", "Label Switched Path. 라벨로 정해진 경로"],
      ["Push / Swap / Pop", "라벨 붙이기 / 바꾸기 / 떼기"],
      ["트래픽 엔지니어링", "트래픽을 원하는 경로로 분산·조정하는 것"],
    ],
  },

  /* ---------- 7-8 MPLS VPN ---------- */
  {
    id: "mpls-vpn", file: "ch7/08-mpls-vpn.html",
    title: "MPLS VPN",
    summary: "하나의 통신사 MPLS 망을 여러 고객이 함께 쓰면서도, 고객마다 완전히 분리된 사설망처럼 쓰게 해 주는 서비스",
    analogy: {
      icon: "🚇", title: "같은 철도, 다른 전용 칸",
      text: [
        "같은 철도 노선을 여러 회사가 함께 쓰지만, 회사마다 <b>잠긴 전용 칸</b>을 배정받아요. 다른 회사 칸으로는 넘어갈 수 없고, 칸 번호가 같아도(같은 사설 IP를 써도) 전혀 문제가 없죠.",
        "MPLS VPN은 통신사 망 하나 위에 고객별 <b>가상 전용망</b>을 만들어 줍니다.",
      ],
    },
    scene: {
      nodes: [
        { id: "zone", kind: "zone", label: "통신사 MPLS 망 (공유)", x: 200, y: 60, w: 400, h: 240, color: "purple" },
        { id: "a1", icon: "🏢", label: "고객 A 본사", sub: "10.1.0.0/16", x: 85, y: 75, size: 52 },
        { id: "b1", icon: "🏬", label: "고객 B 본사", sub: "10.1.0.0/16", x: 85, y: 285, size: 52 },
        { id: "pe1", icon: "🔀", label: "PE1", sub: "VRF-A · VRF-B", x: 270, y: 180, size: 56 },
        { id: "core", icon: "🔀", label: "P", x: 400, y: 180, size: 50 },
        { id: "pe2", icon: "🔀", label: "PE2", sub: "VRF-A · VRF-B", x: 530, y: 180, size: 56 },
        { id: "a2", icon: "🏢", label: "고객 A 지사", sub: "10.2.0.0/16", x: 715, y: 75, size: 52 },
        { id: "b2", icon: "🏬", label: "고객 B 지사", sub: "10.2.0.0/16", x: 715, y: 285, size: 52 },
      ],
      links: [{ from: "a1", to: "pe1", color: "blue" }, { from: "b1", to: "pe1", color: "green" }, { from: "pe1", to: "core" }, { from: "core", to: "pe2" },
        { from: "pe2", to: "a2", color: "blue" }, { from: "pe2", to: "b2", color: "green" }],
    },
    steps: [
      { title: "같은 사설 주소를 쓰는 두 고객", text: "고객 A와 B가 <b>똑같이 10.1.0.0, 10.2.0.0</b>을 써요. 하나의 라우팅 테이블에 넣으면 충돌하죠.",
        do: [{ hl: "a1 b1" }] },
      { title: "PE마다 고객별 VRF", text: "PE 라우터 안에 고객별로 <b>분리된 라우팅 테이블(VRF)</b>을 둬요. A의 경로는 VRF-A에만, B의 경로는 VRF-B에만 들어가요(다음 페이지).",
        do: [{ hl: "pe1 pe2" }, { note: { id: "n1", x: 400, y: 25, text: "PE 안: [VRF-A 테이블] [VRF-B 테이블]", color: "purple" } }] },
      { title: "MP-BGP로 고객 경로 교환", text: "PE끼리는 <b>MP-BGP</b>로 고객 경로를 주고받아요. 같은 10.2.0.0이라도 <b>RD</b>(경로 구분자)를 앞에 붙여 'A의 10.2', 'B의 10.2'로 구분하고, <b>RT</b>(경로 타깃)로 어느 VRF에 넣을지 정해요.",
        do: [{ move: [{ path: "pe2 core pe1", label: "RD A:10.2.0.0", color: "blue" }, { path: "pe2 core pe1", label: "RD B:10.2.0.0", color: "green", delay: 700 }] }] },
      { title: "고객 A의 트래픽", text: "A 본사 → A 지사 패킷에는 라벨이 <b>두 개</b> 붙어요. 바깥 라벨은 PE2까지 가는 길, 안쪽 라벨은 'VRF-A로'. PE2는 안쪽 라벨을 보고 <b>A 지사로만</b> 보냅니다.",
        do: [{ clearNotes: true }, { move: { path: "a1 pe1 core pe2 a2", label: "[전송|VPN-A] IP", color: "blue" } }] },
      { title: "고객 B는 완전히 분리", text: "B의 트래픽은 같은 망을 지나도 VRF-B에서만 처리돼서 A와 절대 섞이지 않아요. 고객 입장에서는 <b>전용선처럼</b> 쓰면서 비용은 공유망 수준이에요.",
        do: [{ move: { path: "b1 pe1 core pe2 b2", label: "[전송|VPN-B] IP", color: "green" } }] },
    ],
    explain: [
      "<b>MPLS VPN</b>(정확히는 MPLS L3VPN, BGP/MPLS IP VPN)은 통신사가 하나의 MPLS 백본으로 <b>여러 고객의 사설망</b>을 서로 격리해 제공하는 서비스예요. 고객은 CE 라우터에서 평소처럼 라우팅만 하면 되고, 지사 간 연결은 통신사가 책임집니다.",
      "핵심 구성 요소는 ① PE의 <b>VRF</b>(고객별 라우팅 테이블) ② <b>RD</b>(겹치는 고객 주소를 망 안에서 유일하게 만드는 접두사) ③ <b>RT</b>(어느 VRF로 가져올지 정하는 태그) ④ PE 간 <b>MP-BGP</b> ⑤ 두 겹의 <b>MPLS 라벨</b>(전송 라벨 + VPN 라벨)이에요.",
      "2층을 그대로 늘려 주는 <b>L2VPN</b>(VPLS, EVPN)도 있어요. 장점은 품질 보장(SLA)과 폐쇄성, 단점은 비용과 개통 기간이라 최근엔 SD-WAN과 함께 쓰거나 대체되기도 해요.",
    ],
    points: [
      "MPLS VPN = 공유 망 위의 <b>고객별 사설망</b>",
      "PE의 <b>VRF</b>로 고객별 테이블 분리",
      "<b>RD</b>로 겹치는 주소 구분, <b>RT</b>로 VRF 지정",
      "라벨 두 겹: <b>전송 라벨 + VPN 라벨</b>",
    ],
    practice: [
      { tag: "일본 현장", text: "'閉域網 / IP-VPN / 広域イーサネット' 서비스 견적에서 보는 개념이에요. IP-VPN은 L3VPN, 広域イーサネット는 L2VPN에 해당합니다." },
      { tag: "AWS", text: "AWS에서 여러 계정·VPC를 Transit Gateway의 <b>라우트 테이블을 분리</b>해 격리하는 설계가 MPLS VPN의 VRF 사고방식과 같아요." },
    ],
    tables: [{
      title: "L3VPN vs L2VPN",
      head: ["비교", "L3VPN (IP-VPN)", "L2VPN (VPLS·EVPN)"],
      rows: [
        ["통신사가 보는 것", "고객의 IP 경로", "고객의 이더넷 프레임"],
        ["고객 쪽 장비", "라우터 (CE)", "스위치 또는 라우터"],
        ["거점 간", "라우팅", "같은 LAN처럼 연결"],
        ["일본 서비스명 예", "IP-VPN", "広域イーサネット"],
      ],
    }],
    terms: [
      ["L3VPN", "IP 라우팅 수준의 MPLS VPN"],
      ["RD", "Route Distinguisher. 고객 경로를 유일하게 만드는 값"],
      ["RT", "Route Target. 경로를 어느 VRF에 넣을지 정하는 태그"],
      ["MP-BGP", "여러 주소 체계(VPN 경로 등)를 실어 나르는 확장 BGP"],
      ["CE / PE", "고객 장비 / 통신사 경계 라우터"],
    ],
  },

  /* ---------- 7-9 VRF ---------- */
  {
    id: "vrf", file: "ch7/09-vrf.html",
    title: "VRF",
    summary: "라우터 한 대 안에 서로 독립된 라우팅 테이블 여러 개를 만들어, 여러 개의 가상 라우터처럼 쓰는 기술",
    analogy: {
      icon: "🏢", title: "공유 오피스의 칸막이 사무실",
      text: [
        "공유 오피스 건물 하나에 여러 회사가 입주해 있어요. 각 회사는 <b>자기 사무실·자기 비품 목록</b>을 따로 쓰고, 다른 회사 사무실로는 못 들어가요. 방 번호가 같은 '101호'도 층이 다르면 문제없죠.",
        "VRF는 라우터 한 대를 이렇게 나눠, 회사(용도)마다 <b>별도의 라우팅 테이블</b>을 쓰게 해요.",
      ],
    },
    scene: {
      nodes: [
        { id: "rt", icon: "🔀", label: "라우터 1대", x: 400, y: 180, size: 70 },
        { id: "va", kind: "box", label: "VRF-A 테이블", x: 300, y: 25, w: 200, h: 44, color: "blue", hidden: true },
        { id: "vb", kind: "box", label: "VRF-B 테이블", x: 300, y: 300, w: 200, h: 44, color: "green", hidden: true },
        { id: "ca", icon: "💻", label: "고객 A", sub: "10.0.0.5", x: 110, y: 90 },
        { id: "cb", icon: "💻", label: "고객 B", sub: "10.0.0.5", x: 110, y: 270 },
        { id: "da", icon: "🖥️", label: "A의 서버", sub: "10.9.0.1", x: 690, y: 90 },
        { id: "db", icon: "🖥️", label: "B의 서버", sub: "10.9.0.1", x: 690, y: 270 },
      ],
      links: [{ from: "ca", to: "rt", color: "blue" }, { from: "cb", to: "rt", color: "green" }, { from: "rt", to: "da", color: "blue" }, { from: "rt", to: "db", color: "green" },
        { from: "va", to: "rt", dashed: true, hidden: true }, { from: "vb", to: "rt", dashed: true, hidden: true }],
    },
    steps: [
      { title: "테이블이 하나라면 충돌", text: "고객 A와 B가 <b>같은 주소(10.0.0.5 → 10.9.0.1)</b>를 써요. 라우팅 테이블이 하나면 10.9.0.1이 A의 서버인지 B의 서버인지 구분할 수 없어요.",
        do: [{ note: { id: "n1", x: 400, y: 60, text: "10.9.0.1 → ??? (A? B?)", color: "red" } }] },
      { title: "VRF로 테이블 나누기", text: "라우터 안에 <b>VRF-A</b>와 <b>VRF-B</b>를 만들고, 인터페이스(포트)를 각각에 소속시켜요. 두 테이블은 서로 완전히 독립이에요.",
        do: [{ clearNotes: true }, { show: "va vb va-rt vb-rt" }, { hl: "va vb" }] },
      { title: "A의 패킷은 VRF-A로만", text: "고객 A 포트로 들어온 패킷은 <b>VRF-A 테이블만</b> 보고 A의 서버로 가요.",
        do: [{ move: { path: "ca rt da", label: "→10.9.0.1 (A)", color: "blue" } }, { hl: "va" }] },
      { title: "B의 패킷은 VRF-B로만", text: "같은 목적지 주소지만 B 포트로 들어왔으니 <b>VRF-B</b>를 보고 B의 서버로 가요. 두 고객은 서로의 존재조차 몰라요.",
        do: [{ move: { path: "cb rt db", label: "→10.9.0.1 (B)", color: "green" } }, { hl: "vb" }] },
      { title: "실무에서의 쓰임", text: "① 통신사 PE의 고객 분리(MPLS VPN) ② 장비 <b>관리용 VRF</b>(관리 트래픽을 업무망과 분리) ③ 게스트·업무·IoT 망을 한 장비에서 격리 ④ 멀티테넌트 데이터센터.",
        do: [{ note: { id: "n2", x: 400, y: 120, text: "VRF = 3층 버전의 VLAN 같은 분리", color: "purple" } }] },
    ],
    explain: [
      "<b>VRF(Virtual Routing and Forwarding)</b>는 하나의 라우터(또는 L3 스위치)에서 <b>여러 개의 독립된 라우팅 테이블</b>을 운영하는 기술이에요. 인터페이스마다 소속 VRF를 정하고, 패킷은 들어온 인터페이스의 VRF 테이블로만 처리됩니다.",
      "VLAN이 <b>2층</b>을 나눈다면 VRF는 <b>3층 라우팅</b>을 나눠요. 그래서 주소가 겹쳐도 되고, VRF 사이는 기본적으로 통신이 막혀 있어요(필요하면 'route leaking'으로 일부만 허용).",
      "MPLS 없이 장비 한 대에서만 쓰는 간단한 형태를 <b>VRF-Lite</b>라고 해요. 리눅스에도 VRF 기능이 있어서 관리 인터페이스를 분리하는 데 쓰입니다.",
    ],
    points: [
      "VRF = 라우터 안의 <b>독립된 라우팅 테이블 여러 개</b>",
      "인터페이스별로 VRF 소속, <b>주소가 겹쳐도 OK</b>",
      "VLAN은 2층 분리, VRF는 <b>3층 분리</b>",
      "쓰임: <b>MPLS VPN, 관리망 분리, 멀티테넌트</b>",
    ],
    practice: [
      { tag: "AWS", text: "VPC마다 자기 라우트 테이블을 갖고 CIDR이 겹쳐도 되는 구조는 VRF와 같은 발상이에요. Transit Gateway에서 라우트 테이블을 여러 개 만들어 'Dev VPC와 Prod VPC는 서로 못 가게' 하는 것도 VRF식 분리입니다." },
      { tag: "장비", text: "Cisco에서 관리 포트가 기본으로 'Mgmt-vrf'에 들어 있어서, ping할 때 <code>ping vrf Mgmt-vrf 10.0.100.1</code>처럼 VRF를 지정해야 하는 경우가 있어요. 처음 보면 헷갈리는 포인트예요." },
    ],
    tables: [{
      title: "VLAN vs VRF",
      head: ["비교", "VLAN", "VRF"],
      rows: [
        ["분리하는 층", "2층 (브로드캐스트 도메인)", "3층 (라우팅 테이블)"],
        ["장비", "스위치", "라우터·L3 스위치"],
        ["주소 중복", "-", "VRF끼리 가능"],
        ["함께 쓰기", "VLAN 10 → VRF-A, VLAN 20 → VRF-B 처럼 연결", ""],
      ],
    }],
    terms: [
      ["VRF", "Virtual Routing and Forwarding. 가상 라우팅 테이블"],
      ["VRF-Lite", "MPLS 없이 장비 한 대에서 쓰는 VRF"],
      ["Route Leaking", "VRF 간에 일부 경로만 공유하는 설정"],
      ["멀티테넌트", "여러 고객이 같은 인프라를 격리된 채 공유하는 구조"],
    ],
  },

  /* ---------- 7-10 GRE / IPSec ---------- */
  {
    id: "gre-ipsec", file: "ch7/10-gre-ipsec.html",
    title: "GRE / IPSec 터널",
    summary: "인터넷 위에 거점 간 가상 통로를 만드는 GRE(포장)와 IPSec(암호화), 그리고 둘의 조합",
    analogy: {
      icon: "🚇", title: "공공도로 아래의 지하 통로",
      text: [
        "본사와 지사를 잇는 전용 도로를 새로 깔긴 비싸요. 그래서 공공도로(인터넷)를 쓰되, <b>우리만 쓰는 지하 통로</b>를 만들어요.",
        "<b>GRE</b>는 짐을 다른 상자에 한 번 더 넣어 통로로 보내는 '포장' 기술이고, <b>IPSec</b>은 그 상자를 <b>잠그고 봉인</b>하는 '보안' 기술이에요.",
      ],
    },
    scene: {
      nodes: [
        { id: "za", kind: "zone", label: "본사 10.1.0.0/16", x: 10, y: 90, w: 190, h: 180, color: "blue" },
        { id: "zb", kind: "zone", label: "지사 10.2.0.0/16", x: 600, y: 90, w: 190, h: 180, color: "green" },
        { id: "a", icon: "🔀", label: "본사 라우터", sub: "공인 203.0.113.1", x: 105, y: 190, size: 56 },
        { id: "net", icon: "☁️", label: "인터넷", x: 400, y: 190, size: 62 },
        { id: "b", icon: "🔀", label: "지사 라우터", sub: "공인 198.51.100.2", x: 695, y: 190, size: 56 },
        { id: "bad", icon: "😈", label: "도청자", x: 400, y: 320, size: 46, hidden: true },
      ],
      links: [{ from: "a", to: "net" }, { from: "net", to: "b" }, { from: "bad", to: "net", dashed: true, color: "red", hidden: true }],
    },
    steps: [
      { title: "사설 주소는 인터넷을 못 건넌다", text: "본사(10.1.x)에서 지사(10.2.x)로 보내고 싶지만, 사설 IP 패킷은 인터넷에서 전달되지 않아요.",
        do: [{ move: { path: "a net", label: "→10.2.0.5 ✖", color: "red", stay: false } }] },
      { title: "GRE: 한 번 더 포장", text: "<b>GRE</b>는 원래 패킷을 통째로 <b>새 IP 헤더(공인 주소: 본사 → 지사)</b>로 감싸요. 인터넷은 바깥 헤더만 보고 전달하고, 지사 라우터가 포장을 풀면 원래 패킷이 나와요.",
        do: [{ move: { path: "a net b", label: "[공인 헤더|GRE|10.1→10.2]", color: "purple" } }, { note: { id: "n1", x: 400, y: 40, text: "터널 = 가상의 직통 링크", color: "purple" } }] },
      { title: "GRE의 약점: 암호화 없음", text: "GRE는 포장만 할 뿐 <b>잠그지 않아요</b>. 중간에서 상자를 열면 안의 내용이 다 보여요.",
        do: [{ clearNotes: true }, { show: "bad bad-net" }, { move: { path: "a net b", label: "[GRE] 평문 데이터", color: "red" } }, { note: { id: "n2", x: 560, y: 320, text: "👀 내용 다 보임", color: "red" } }] },
      { title: "IPSec: 잠그고 봉인", text: "<b>IPSec</b>은 먼저 <b>IKE</b>로 양쪽이 서로를 인증하고 키를 나눈 뒤, <b>ESP</b>로 패킷을 <b>암호화 + 변조 검증</b>해요. 도청자는 의미 없는 암호문만 봅니다.",
        do: [{ clearNotes: true }, { move: [{ path: "a net b", label: "IKE 협상", color: "orange" }, { path: "a net b", label: "🔒 ESP 암호문", color: "green", delay: 1300 }] }, { note: { id: "n3", x: 560, y: 320, text: "🔒 해독 불가", color: "green" } }] },
      { title: "GRE over IPSec", text: "IPSec만으로는 OSPF 같은 <b>멀티캐스트 라우팅 정보</b>를 싣기 어려워요. 그래서 <b>GRE로 포장(라우팅 프로토콜 OK) → IPSec으로 암호화</b>하는 조합을 많이 써요.",
        do: [{ clearNotes: true }, { move: { path: "a net b", label: "🔒[IPSec[GRE[OSPF·데이터]]]", color: "purple" } }] },
    ],
    explain: [
      "<b>터널링</b>은 한 프로토콜의 패킷을 다른 패킷 안에 넣어(캡슐화) 보내는 기술이에요. <b>GRE(Generic Routing Encapsulation)</b>는 거의 모든 패킷(IPv6, 멀티캐스트, 라우팅 프로토콜 포함)을 IP로 감싸는 단순한 터널로, IP 프로토콜 번호 47을 써요. <b>암호화 기능은 없습니다</b>.",
      "<b>IPSec</b>은 IP 수준의 보안 프로토콜 묶음이에요. <b>IKE</b>(UDP 500/4500)로 인증·키 교환을 하고, <b>ESP</b>로 암호화·무결성을 제공해요(AH는 무결성만). 거점 간 VPN(Site-to-Site)의 표준 기술이에요.",
      "실무에서는 IPSec 단독, <b>GRE over IPSec</b>, 또는 라우터에 가상 터널 인터페이스를 만드는 <b>VTI</b> 방식을 써요. 터널은 헤더가 추가되므로 <b>MTU가 줄어든다</b>는 점을 꼭 고려해야 해요(챕터 2 캡슐화).",
    ],
    points: [
      "<b>GRE</b> = 포장(캡슐화)만, 암호화 없음, 멀티캐스트·라우팅 OK",
      "<b>IPSec</b> = IKE로 인증·키 교환 + ESP로 <b>암호화·무결성</b>",
      "<b>GRE over IPSec</b> = 라우팅 프로토콜 + 보안",
      "터널 헤더만큼 <b>MTU 감소</b> 주의",
    ],
    practice: [
      { tag: "AWS", text: "AWS <b>Site-to-Site VPN</b>은 IPSec 터널 2개(이중화)를 만들어 줘요. 설정 파일을 받아 회사 라우터(Yamaha RTX, Cisco 등)에 넣고, BGP 또는 정적 경로를 설정합니다." },
      { tag: "장애", text: "VPN을 통해 작은 요청은 되는데 큰 파일 업로드만 멈춘다면 MTU 문제일 확률이 높아요. 터널 인터페이스의 MTU나 TCP MSS를 낮춰(예: 1360) 해결합니다." },
    ],
    tables: [{
      title: "GRE vs IPSec",
      head: ["비교", "GRE", "IPSec"],
      rows: [
        ["목적", "캡슐화 (터널)", "보안 (암호화·인증·무결성)"],
        ["암호화", "없음", "있음 (ESP)"],
        ["멀티캐스트·라우팅 프로토콜", "가능", "기본 방식으로는 어려움"],
        ["프로토콜", "IP 47", "ESP(IP 50), IKE(UDP 500/4500)"],
        ["조합", "GRE over IPSec으로 장점 결합", ""],
      ],
    }],
    terms: [
      ["터널링", "패킷을 다른 패킷에 담아 보내는 것"],
      ["GRE", "범용 캡슐화 터널 프로토콜"],
      ["IKE", "IPSec의 인증·키 교환 프로토콜"],
      ["ESP", "IPSec의 암호화·무결성 프로토콜"],
      ["VTI", "Virtual Tunnel Interface. IPSec 터널을 인터페이스처럼 쓰는 방식"],
    ],
  },

  /* ---------- 7-11 VXLAN ---------- */
  {
    id: "vxlan", file: "ch7/11-vxlan.html",
    title: "VXLAN",
    summary: "2층 이더넷 프레임을 UDP로 감싸 3층 네트워크 너머로 보내, 멀리 떨어진 서버들을 같은 LAN처럼 묶는 기술",
    analogy: {
      icon: "📦", title: "다른 건물에 있는 같은 반",
      text: [
        "같은 반(같은 LAN) 학생들이 학교 증축 때문에 서로 다른 건물로 흩어졌어요. 그래도 반 쪽지는 '같은 반 안에서' 돌아야 하죠.",
        "VXLAN은 반 쪽지를 <b>건물 간 택배 상자(UDP)</b>에 넣어 보내요. 받는 건물에서 상자를 열면 쪽지가 그대로 나와서, 학생들은 <b>같은 교실에 있는 것처럼</b> 느낍니다. 상자에는 반 번호(<b>VNI</b>)가 적혀 있어요.",
      ],
    },
    scene: {
      nodes: [
        { id: "vm1", icon: "🖥️", label: "VM-1", sub: "세그먼트 5000", x: 80, y: 80, size: 50 },
        { id: "vm3", icon: "🖥️", label: "VM-3", sub: "세그먼트 6000", x: 80, y: 285, size: 50 },
        { id: "t1", icon: "📦", label: "VTEP 1", sub: "서버 A", x: 240, y: 180, size: 58 },
        { id: "l3", icon: "🌐", label: "데이터센터 L3 망", x: 400, y: 180, size: 60 },
        { id: "t2", icon: "📦", label: "VTEP 2", sub: "서버 B (다른 랙)", x: 560, y: 180, size: 58 },
        { id: "vm2", icon: "🖥️", label: "VM-2", sub: "세그먼트 5000", x: 720, y: 80, size: 50 },
        { id: "vm4", icon: "🖥️", label: "VM-4", sub: "세그먼트 6000", x: 720, y: 285, size: 50 },
      ],
      links: [{ from: "vm1", to: "t1", color: "blue" }, { from: "vm3", to: "t1", color: "green" }, { from: "t1", to: "l3" }, { from: "l3", to: "t2" },
        { from: "t2", to: "vm2", color: "blue" }, { from: "t2", to: "vm4", color: "green" }],
    },
    steps: [
      { title: "VLAN의 한계", text: "VM-1과 VM-2는 같은 LAN(같은 서브넷)에 있어야 하는데, 서로 다른 랙에 있고 사이가 <b>3층(라우터)</b> 망이에요. 또 VLAN 번호는 <b>4094개</b>뿐이라 고객이 수천 명인 클라우드엔 부족해요.",
        do: [{ hl: "l3" }, { note: { id: "n1", x: 400, y: 50, text: "L2가 L3를 못 넘음 + VLAN 4094개 한계", color: "red" } }] },
      { title: "VTEP이 프레임을 감싼다", text: "VM-1의 이더넷 프레임을 서버 A의 <b>VTEP</b>이 받아, <b>VXLAN 헤더(VNI 5000) + UDP(4789) + IP(VTEP1 → VTEP2)</b>로 감싸요.",
        do: [{ clearNotes: true }, { move: { path: "vm1 t1", label: "L2 프레임", color: "blue" } }, { hl: "t1" }] },
      { title: "L3 망을 그냥 건너간다", text: "데이터센터 망은 이걸 <b>평범한 UDP 패킷</b>으로 보고 라우팅해요. 그래서 랙·건물을 넘어 어디로든 갈 수 있어요.",
        do: [{ move: { path: "t1 l3 t2", label: "[IP|UDP|VNI 5000|프레임]", color: "purple" } }] },
      { title: "풀어서 전달", text: "VTEP 2가 포장을 풀고 VNI 5000에 속한 <b>VM-2</b>에게 원래 프레임을 줘요. VM들은 <b>같은 스위치에 꽂힌 것처럼</b> 통신합니다.",
        do: [{ move: { path: "t2 vm2", label: "L2 프레임", color: "blue" } }, { hl: "vm2" }] },
      { title: "1,600만 개의 세그먼트", text: "VNI는 <b>24비트</b>라 약 <b>1,600만 개</b>의 세그먼트를 만들 수 있어요. 세그먼트 6000(VM-3, VM-4)은 5000과 완전히 분리돼요. 클라우드·쿠버네티스의 오버레이 네트워크가 이 방식이에요.",
        do: [{ move: { path: "vm3 t1 l3 t2 vm4", label: "VNI 6000", color: "green" } }] },
    ],
    explain: [
      "<b>VXLAN(Virtual eXtensible LAN)</b>은 2층 이더넷 프레임을 <b>UDP(4789)로 캡슐화</b>해 3층 IP 네트워크 위에 가상의 2층 네트워크(<b>오버레이</b>)를 만드는 기술이에요. 아래의 실제 IP 망을 <b>언더레이</b>라고 불러요.",
      "프레임을 감싸고 푸는 지점을 <b>VTEP</b>(VXLAN Tunnel End Point)이라 하고, 하이퍼바이저나 스위치가 그 역할을 해요. 세그먼트는 <b>VNI</b>(24비트, 약 1,600만 개)로 구분해서 VLAN의 4094개 한계를 넘습니다.",
      "어느 MAC이 어느 VTEP 뒤에 있는지 알려 주는 방법으로 예전엔 멀티캐스트 학습을, 요즘엔 <b>BGP EVPN</b>을 주로 써요. 데이터센터의 Spine-Leaf 구조(챕터 9)와 함께 현대 데이터센터 네트워크의 표준 조합이에요.",
    ],
    points: [
      "VXLAN = <b>L2 프레임을 UDP로 감싸</b> L3 망 위에 L2 오버레이",
      "감싸고 푸는 곳 = <b>VTEP</b>, UDP <b>4789</b>",
      "세그먼트 ID = <b>VNI(24비트, 약 1,600만)</b>",
      "제어 평면은 요즘 <b>BGP EVPN</b>",
    ],
    practice: [
      { tag: "Kubernetes", text: "Flannel·Calico의 VXLAN 모드, Docker Swarm의 overlay 네트워크는 노드(서버) 사이에 VXLAN 터널을 만들어 서로 다른 서버의 컨테이너가 같은 네트워크에 있는 것처럼 통신하게 해요." },
      { tag: "MTU", text: "VXLAN은 헤더가 약 50바이트 추가돼요. 그래서 오버레이 안쪽 MTU는 보통 1450으로 줄어들고, 이걸 맞추지 않으면 큰 패킷만 실패하는 문제가 생깁니다." },
    ],
    tables: [{
      title: "VLAN vs VXLAN",
      head: ["비교", "VLAN", "VXLAN"],
      rows: [
        ["식별자", "VLAN ID 12비트 (4,094개)", "VNI 24비트 (약 1,600만 개)"],
        ["동작 범위", "같은 L2 망 안", "L3 망 너머 어디든"],
        ["방식", "프레임에 태그", "프레임을 UDP로 캡슐화"],
        ["주 사용처", "사무실·일반 LAN", "데이터센터, 클라우드, 쿠버네티스"],
      ],
    }],
    terms: [
      ["오버레이 / 언더레이", "그 위에 만든 가상 망 / 실제 물리 IP 망"],
      ["VTEP", "VXLAN 캡슐화·해제 지점"],
      ["VNI", "VXLAN Network Identifier. 세그먼트 번호"],
      ["EVPN", "BGP로 MAC·IP 정보를 광고하는 VXLAN 제어 방식"],
    ],
  },

  /* ---------- 7-12 SD-WAN ---------- */
  {
    id: "sd-wan", file: "ch7/12-sd-wan.html",
    title: "SD-WAN",
    summary: "여러 종류의 회선을 묶어, 중앙에서 소프트웨어로 앱별 최적 경로를 자동으로 고르는 WAN",
    analogy: {
      icon: "🚕", title: "실시간 내비가 달린 배달 회사",
      text: [
        "예전엔 모든 배달을 비싼 <b>전용 도로(MPLS)</b>로만 했어요. SD-WAN은 전용 도로, 일반 도로(인터넷), 오토바이 길(LTE)을 모두 쓰면서, <b>본사 관제실</b>이 실시간 교통 상황을 보고 물건마다 가장 좋은 길을 정해 줘요.",
        "급한 물건(화상회의)은 막히지 않는 길로, 큰 짐(파일 다운로드)은 싼 길로 보냅니다.",
      ],
    },
    scene: {
      nodes: [
        { id: "ctl", icon: "🎛️", label: "중앙 컨트롤러", x: 400, y: 40, size: 52 },
        { id: "br", icon: "🏪", label: "지점 SD-WAN 장비", x: 100, y: 200, size: 60 },
        { id: "mpls", icon: "🛤️", label: "MPLS 전용선", x: 400, y: 160, size: 52 },
        { id: "inet", icon: "🌐", label: "인터넷 회선", x: 400, y: 265, size: 52 },
        { id: "hq", icon: "🏢", label: "본사 / 데이터센터", x: 700, y: 160, size: 58 },
        { id: "cloud", icon: "☁️", label: "Microsoft 365 · SaaS", x: 700, y: 295, size: 54 },
      ],
      links: [{ from: "br", to: "mpls" }, { from: "br", to: "inet" }, { from: "mpls", to: "hq" }, { from: "inet", to: "hq" }, { from: "inet", to: "cloud" },
        { from: "ctl", to: "br", dashed: true, color: "purple" }],
    },
    steps: [
      { title: "예전 방식: 전부 MPLS로", text: "지점의 모든 트래픽(클라우드 서비스 포함)이 비싼 <b>MPLS 전용선</b>으로 본사를 거쳐 나갔어요. 비싸고, 클라우드 앱은 오히려 느려졌죠.",
        do: [{ move: { path: "br mpls hq", label: "모든 트래픽" } }, { hl: "mpls" }] },
      { title: "중앙에서 정책 배포", text: "SD-WAN에서는 <b>중앙 컨트롤러</b>가 '어떤 앱을 어느 회선으로'라는 정책을 모든 지점에 한 번에 배포해요. 지점마다 사람이 가서 설정할 필요가 없어요(제로 터치).",
        do: [{ move: { path: "ctl br", label: "정책", color: "purple" } }, { hl: "ctl" }] },
      { title: "앱별로 길을 고른다", text: "장비가 트래픽이 <b>어떤 앱인지 식별</b>해서, 사내 업무 시스템은 MPLS로, <b>Microsoft 365·Zoom 같은 클라우드 앱은 인터넷으로 바로</b>(로컬 브레이크아웃) 보내요.",
        do: [{ move: [{ path: "br mpls hq", label: "업무 시스템" }, { path: "br inet cloud", label: "Teams / M365", color: "green", delay: 300 }] }] },
      { title: "회선 품질을 계속 측정", text: "각 회선의 <b>지연·손실·지터</b>를 계속 재요. MPLS에 장애가 나거나 품질이 떨어지면, 업무 트래픽도 <b>암호화된 인터넷 터널</b>로 몇 초 안에 자동 전환합니다.",
        do: [{ color: { mpls: "red" } }, { sub: { mpls: "손실 5% ⚠️" } }, { move: { path: "br inet hq", label: "🔒 자동 전환", color: "green" } }] },
      { title: "비용 절감 + 보안 결합", text: "비싼 전용선을 줄이고 저렴한 인터넷 회선을 적극 활용해요. 최근엔 클라우드 보안(방화벽·프록시)까지 합친 <b>SASE</b>로 발전하고 있어요.",
        do: [{ note: { id: "n", x: 400, y: 315, text: "SD-WAN + 클라우드 보안 = SASE", color: "purple" } }] },
    ],
    explain: [
      "<b>SD-WAN(Software-Defined WAN)</b>은 MPLS·인터넷·LTE/5G 같은 <b>여러 회선을 하나의 논리 WAN</b>으로 묶고, <b>중앙 컨트롤러</b>의 정책에 따라 애플리케이션별로 경로를 자동 선택하는 기술이에요.",
      "핵심 기능은 ① <b>중앙 관리</b>(정책 일괄 배포, 제로 터치 개통) ② <b>애플리케이션 인식 라우팅</b> ③ 회선 <b>품질 실시간 측정과 자동 전환</b> ④ 인터넷 구간의 <b>IPSec 암호화 터널</b> ⑤ 클라우드로 바로 나가는 <b>로컬 브레이크아웃</b>이에요.",
      "'SD(Software-Defined)'는 네트워크의 <b>제어(어디로 보낼지 결정)</b>를 장비마다 하지 않고 중앙 소프트웨어에서 하는 설계 방식을 말해요. 데이터센터의 SDN과 같은 발상이고, 네트워크 자동화(챕터 13)와도 이어집니다.",
    ],
    points: [
      "SD-WAN = <b>여러 회선 + 중앙 정책 + 앱별 경로</b>",
      "회선 품질(지연·손실·지터) <b>실시간 측정 → 자동 전환</b>",
      "클라우드 앱은 <b>로컬 브레이크아웃</b>으로 바로",
      "비용 절감, 다음 단계는 <b>SASE</b>",
    ],
    practice: [
      { tag: "PM·컨설팅", text: "'Microsoft 365 도입 후 지점 인터넷이 느려졌다'는 상담은 아주 흔해요. 모든 트래픽이 본사를 거쳐 나가는 구조가 원인이라, SD-WAN이나 로컬 브레이크아웃이 대표 해결책으로 제안됩니다." },
      { tag: "AWS", text: "AWS Cloud WAN, Transit Gateway Connect는 SD-WAN 장비와 BGP·GRE로 연동돼서, 지점에서 AWS VPC까지를 하나의 정책으로 묶을 수 있어요." },
    ],
    tables: [{
      title: "전통적 WAN vs SD-WAN",
      head: ["비교", "전통적 WAN (MPLS 중심)", "SD-WAN"],
      rows: [
        ["회선", "MPLS 전용선 위주", "MPLS + 인터넷 + LTE/5G 혼합"],
        ["설정", "거점마다 장비 개별 설정", "중앙 컨트롤러에서 일괄"],
        ["경로 선택", "라우팅 프로토콜 (목적지 기준)", "앱·회선 품질 기준"],
        ["클라우드 접속", "본사 경유 (느림)", "지점에서 바로 (로컬 브레이크아웃)"],
        ["비용", "높음", "낮음"],
      ],
    }],
    terms: [
      ["SD-WAN", "Software-Defined WAN"],
      ["로컬 브레이크아웃", "지점에서 클라우드·인터넷으로 바로 나가는 것"],
      ["지터 (Jitter)", "지연 시간의 흔들림. 음성·영상 품질에 영향"],
      ["제로 터치 프로비저닝", "장비를 꽂기만 하면 중앙에서 설정이 내려오는 것"],
      ["SASE", "SD-WAN과 클라우드 보안 서비스를 합친 구조"],
    ],
  },
];
