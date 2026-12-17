/* 챕터 2. 계층 모델 */
(function () {
  // OSI 7계층 박스 만들기 도우미
  const OSI = [
    [7, "응용", "purple"], [6, "표현", "purple"], [5, "세션", "purple"],
    [4, "전송", "green"], [3, "네트워크", "blue"], [2, "데이터링크", "orange"], [1, "물리", "gray"],
  ];
  const stack = (prefix, x, w, top, gap, h) =>
    OSI.map(([n, name, color], k) => ({ id: prefix + n, kind: "box", label: `${n}. ${name}`, x, y: top + k * gap, w, h, color }));

  window.BOOK.chapters.find((c) => c.id === "ch2").concepts = [
    /* ---------- 2-1 ---------- */
    {
      id: "why-layers", file: "ch2/01-why-layers.html",
      title: "계층(레이어)으로 나누는 이유",
      summary: "복잡한 통신을 여러 층으로 나눠, 각 층이 자기 일만 하게 만든 설계 방식",
      analogy: {
        icon: "📦", title: "택배 회사의 분업",
        text: [
          "택배 회사에는 <b>접수팀</b>(물건 받기), <b>포장·분류팀</b>(박스에 담고 주소 붙이기), <b>운송팀</b>(트럭으로 옮기기)이 따로 있어요. 운송팀은 박스 안에 뭐가 들었는지 몰라도 되고, 접수팀은 트럭이 어느 길로 가는지 몰라도 됩니다.",
          "어느 날 트럭을 비행기로 바꿔도 접수팀과 포장팀은 하던 일을 그대로 하면 돼요. 이렇게 <b>일을 층으로 나누고, 각 층이 자기 일만 하는 것</b>이 계층 모델의 핵심입니다.",
        ],
      },
      scene: {
        nodes: [
          { id: "a3", kind: "box", label: "✍️ 내용 만들기", x: 60, y: 50, w: 200, h: 50, color: "purple" },
          { id: "a2", kind: "box", label: "📦 포장·주소 쓰기", x: 60, y: 150, w: 200, h: 50, color: "green" },
          { id: "a1", kind: "box", label: "🚚 운송", x: 60, y: 250, w: 200, h: 50, color: "orange" },
          { id: "b3", kind: "box", label: "✍️ 내용 읽기", x: 540, y: 50, w: 200, h: 50, color: "purple" },
          { id: "b2", kind: "box", label: "📦 포장 풀기", x: 540, y: 150, w: 200, h: 50, color: "green" },
          { id: "b1", kind: "box", label: "🚚 운송", x: 540, y: 250, w: 200, h: 50, color: "orange" },
        ],
        links: [
          { from: "a1", to: "b1", label: "실제로 지나가는 길" },
          { from: "a3", to: "b3", dashed: true, color: "purple", hidden: true },
          { from: "a2", to: "b2", dashed: true, color: "green", hidden: true },
        ],
      },
      steps: [
        { title: "일을 층으로 나누기", text: "보내는 쪽과 받는 쪽 모두 일을 <b>3개의 층</b>으로 나눴어요. 각 층은 바로 위·아래 층하고만 물건을 주고받습니다.",
          do: [{ hl: "a3 a2 a1" }] },
        { title: "위에서 아래로, 아래에서 위로", text: "보낼 때는 위층에서 아래층으로 내려가며 처리하고, 받을 때는 아래층에서 위층으로 올라가며 처리해요. 실제 물건이 지나가는 길은 <b>맨 아래층뿐</b>이에요.",
          do: [{ move: { path: "a3 a2 a1 b1 b2 b3", label: "✉️" } }] },
        { title: "같은 층끼리의 약속", text: "포장팀끼리는 '주소는 오른쪽 위에'처럼 <b>같은 층끼리만 통하는 규칙</b>이 있어요. 이 층별 규칙이 바로 각 층의 <b>프로토콜</b>입니다.",
          do: [{ show: "a3-b3 a2-b2" }, { note: { id: "n1", x: 400, y: 112, text: "같은 층 = 같은 규칙(프로토콜)", color: "purple" } }] },
        { title: "한 층만 바꿔 끼우기", text: "운송 수단을 트럭에서 비행기로 바꿨어요. 위의 두 층은 <b>아무것도 바꾸지 않아도</b> 됩니다. 랜선이 와이파이로 바뀌어도 웹 브라우저를 다시 깔 필요가 없는 이유예요.",
          do: [{ clearNotes: true }, { text: { a1: "✈️ 항공 운송", b1: "✈️ 항공 운송" } }, { color: { a1: "blue", b1: "blue" } }, { hl: "a1 b1" },
            { move: { path: "a3 a2 a1 b1 b2 b3", label: "✉️" } }] },
        { title: "문제가 생기면 층별로 찾기", text: "택배가 엉뚱한 곳에 갔다면 '주소를 붙인 층'을 보면 되죠. 네트워크 장애도 <b>\"몇 층 문제인가?\"</b>로 범위를 좁혀서 찾습니다.",
          do: [{ color: { a2: "red" } }, { hl: "a2" }, { note: { id: "n2", x: 400, y: 312, text: "주소가 틀렸다? → 포장 층 문제!", color: "red" } }] },
      ],
      explain: [
        "네트워크 통신은 신호 보내기, 주소 찾기, 순서 맞추기, 암호화, 화면에 보여 주기까지 할 일이 아주 많아요. 이걸 프로그램 하나가 다 하면 너무 복잡해지기 때문에, <b>역할별로 층(Layer)을 나눠</b> 설계합니다.",
        "각 층은 <b>바로 아래 층의 기능을 가져다 쓰고</b>, <b>바로 위 층에 기능을 제공</b>해요. 아래층이 내부적으로 어떻게 일하는지는 몰라도 됩니다. 개발에서 말하는 '추상화'와 같은 생각이에요.",
        "이렇게 나누면 ① 한 층을 바꿔도 다른 층은 영향을 덜 받고, ② 층마다 표준을 정할 수 있어 회사가 달라도 장비가 서로 통하고, ③ 장애가 났을 때 원인을 층 단위로 찾을 수 있습니다.",
      ],
      points: [
        "통신의 일을 <b>층으로 나눠</b> 각 층이 자기 일만 한다",
        "각 층은 <b>바로 아래 층을 이용</b>하고 <b>바로 위 층에 서비스</b>한다",
        "한 층을 바꿔도 <b>다른 층은 그대로</b> (유선 → 무선)",
        "장애는 <b>\"몇 층 문제인가?\"</b>로 좁혀 찾는다",
      ],
      practice: [
        { tag: "Django", text: "Django도 계층 구조예요. URL → View → Model(ORM) → DB 드라이버. View를 짤 때 PostgreSQL이 디스크에 어떻게 쓰는지 몰라도 되는 것처럼, 네트워크도 위층은 아래층 사정을 몰라도 됩니다." },
        { tag: "장애 대응", text: "\"사이트가 안 열려요\"라는 문의가 오면 ping(3층까지 통하나?) → 포트 확인(4층) → HTTP 응답 확인(7층) 순서로 좁혀 가면 빨라요." },
      ],
      terms: [
        ["계층 (Layer)", "통신에 필요한 일을 역할별로 나눈 층"],
        ["추상화", "아래쪽의 복잡한 내용을 숨기고 쓰기 쉬운 기능만 보여 주는 것"],
        ["프로토콜 (층별)", "같은 층끼리 대화할 때 지키는 규칙"],
      ],
    },

    /* ---------- 2-2 ---------- */
    {
      id: "osi", file: "ch2/02-osi.html",
      title: "OSI 7계층 한눈에 보기",
      summary: "네트워크 통신을 7개 층으로 나눈 국제 표준 '설명용 지도'",
      analogy: {
        icon: "🏬", title: "7층짜리 백화점 배송센터",
        text: [
          "7층에서 손님이 주문서를 쓰고(응용), 6층에서 외국어로 번역·봉인하고(표현), 5층에서 대화 창구를 열고(세션), 4층에서 박스에 번호를 붙이고(전송), 3층에서 도시 주소를 쓰고(네트워크), 2층에서 동네 배달원을 정하고(데이터링크), 1층에서 실제로 길을 달립니다(물리).",
          "받는 쪽은 반대로 1층부터 올라가며 하나씩 풀어서, 7층에서 주문서를 읽어요.",
        ],
      },
      scene: {
        nodes: [...stack("s", 60, 200, 20, 46, 38), ...stack("r", 540, 200, 20, 46, 38)],
        links: [
          { from: "s1", to: "r1", label: "케이블·전파" },
          { from: "s7", to: "r7", dashed: true, color: "purple", hidden: true },
          { from: "s4", to: "r4", dashed: true, color: "green", hidden: true },
          { from: "s3", to: "r3", dashed: true, color: "blue", hidden: true },
        ],
      },
      steps: [
        { title: "7개의 층", text: "왼쪽이 보내는 쪽, 오른쪽이 받는 쪽이에요. 위에서부터 <b>응용·표현·세션·전송·네트워크·데이터링크·물리</b>. 외울 때는 아래부터 <b>\"물·데·네·전·세·표·응\"</b>.",
          do: [] },
        { title: "5~7층: 사람·프로그램 쪽", text: "<b>응용</b>(HTTP 같은 서비스), <b>표현</b>(인코딩·암호화), <b>세션</b>(연결 유지). 우리가 짜는 프로그램과 가장 가까운 층이에요.",
          do: [{ hl: "s7 s6 s5 r7 r6 r5" }] },
        { title: "4층: 전송", text: "<b>어느 프로그램(포트)에게</b> 줄지 정하고, TCP라면 빠진 조각 없이 순서대로 도착하게 책임져요.",
          do: [{ hl: "s4 r4" }] },
        { title: "3층: 네트워크", text: "<b>IP 주소</b>로 목적지 컴퓨터를 찾고, 라우터들을 거쳐 <b>먼 네트워크까지</b> 길을 찾아 줘요.",
          do: [{ hl: "s3 r3" }] },
        { title: "1~2층: 바로 옆까지 전달", text: "<b>데이터링크</b>는 MAC 주소로 같은 네트워크 안의 바로 옆 장비에게 전달하고, <b>물리</b>는 0과 1을 신호로 바꿔 선에 실어요.",
          do: [{ hl: "s2 s1 r2 r1" }] },
        { title: "데이터의 여행", text: "보낼 때는 7층에서 1층으로 <b>내려가고</b>, 선을 타고 건너가서, 받는 쪽에서 1층부터 7층으로 <b>올라갑니다</b>.",
          do: [{ move: { path: "s7 s6 s5 s4 s3 s2 s1 r1 r2 r3 r4 r5 r6 r7", label: "데이터" } }] },
        { title: "같은 층끼리 대화하는 것처럼", text: "실제로는 1층으로만 지나가지만, 각 층은 <b>상대편의 같은 층과 직접 대화하는 것처럼</b> 동작해요. 7층끼리는 HTTP로, 4층끼리는 TCP로, 3층끼리는 IP로요.",
          do: [{ show: "s7-r7 s4-r4 s3-r3" }, { note: { id: "n", x: 400, y: 150, text: "HTTP · TCP · IP\n같은 층끼리의 대화", color: "purple" } }] },
      ],
      explain: [
        "OSI(Open Systems Interconnection) 7계층은 국제표준화기구(ISO)가 만든 <b>네트워크 통신의 참고 모델</b>이에요. 실제 인터넷은 다음에 배울 TCP/IP 모델로 돌아가지만, 엔지니어들이 대화할 때는 OSI의 층 번호를 공통어처럼 씁니다.",
        "그래서 현장에서 \"L4 로드밸런서\", \"L7 방화벽\", \"L2 스위치\", \"L3 스위치\" 같은 말이 나와요. 숫자는 <b>그 장비가 몇 층의 정보까지 보고 판단하는지</b>를 뜻합니다.",
        "각 층의 자세한 내용은 다음 페이지들에서 1·2층 → 3층 → 4층 → 5~7층 순서로 하나씩 봐요.",
      ],
      points: [
        "아래부터 <b>물리 · 데이터링크 · 네트워크 · 전송 · 세션 · 표현 · 응용</b>",
        "외우기: <b>\"물·데·네·전·세·표·응\"</b>",
        "보낼 때 <b>7→1로 내려가고</b>, 받을 때 <b>1→7로 올라간다</b>",
        "\"L4\", \"L7\" 같은 말은 <b>몇 층 정보까지 보느냐</b>를 뜻한다",
      ],
      practice: [
        { tag: "AWS", text: "<b>ALB</b>(Application Load Balancer)는 <b>L7</b>이라 URL 경로(/api, /admin)를 보고 나눌 수 있고, <b>NLB</b>(Network Load Balancer)는 <b>L4</b>라 IP·포트만 보고 아주 빠르게 나눕니다." },
        { tag: "AWS", text: "<b>보안 그룹</b>은 IP(3층)와 포트(4층)만 보고 허용·차단해요. URL 경로로 막고 싶으면 7층을 보는 <b>WAF</b>가 필요합니다." },
      ],
      tables: [{
        title: "OSI 7계층 정리",
        head: ["층", "이름", "하는 일", "대표 예시", "데이터 단위"],
        rows: [
          ["7", "응용", "사용자·프로그램에 서비스 제공", "HTTP, DNS, SSH, SMTP", "데이터(메시지)"],
          ["6", "표현", "형식 변환·암호화·압축", "UTF-8, JPEG, TLS(일부)", "데이터"],
          ["5", "세션", "연결 시작·유지·종료", "세션 관리, RPC", "데이터"],
          ["4", "전송", "프로그램(포트) 간 전달, 신뢰성", "TCP, UDP", "세그먼트"],
          ["3", "네트워크", "IP 주소로 길 찾기", "IP, ICMP, 라우터", "패킷"],
          ["2", "데이터링크", "MAC 주소로 옆 장비에 전달", "이더넷, Wi-Fi, 스위치", "프레임"],
          ["1", "물리", "0/1을 신호로 바꿔 전송", "케이블, 허브, 전파", "비트"],
        ],
      }],
      terms: [
        ["OSI 모델", "ISO가 만든 7계층 참고 모델"],
        ["L2 / L3 / L4 / L7", "Layer 2·3·4·7의 줄임말. 그 층의 정보로 판단한다는 뜻"],
        ["ALB / NLB", "AWS의 L7 / L4 로드밸런서"],
        ["WAF", "Web Application Firewall. 7층(HTTP 내용)까지 보는 방화벽"],
      ],
    },

    /* ---------- 2-3 ---------- */
    {
      id: "l1-l2", file: "ch2/03-l1-l2.html",
      title: "1·2층: 물리 계층과 데이터링크 계층",
      summary: "신호를 선에 싣는 1층, MAC 주소로 같은 네트워크 안의 옆 장비에게 전달하는 2층",
      analogy: {
        icon: "🏫", title: "같은 반 안에서 이름표 보고 전달하기",
        text: [
          "<b>1층(물리)</b>은 쪽지를 손에서 손으로 넘기는 '팔의 움직임' 그 자체예요. 누가 받을지는 모르고 그냥 전달만 합니다.",
          "<b>2층(데이터링크)</b>은 쪽지 겉에 <b>\"민수에게\"처럼 같은 반 친구 이름표</b>를 붙이는 일이에요. 반장(스위치)은 이름표를 보고 민수에게만 건네 줍니다. 단, 이 이름표는 <b>우리 반 안에서만</b> 통해요.",
        ],
      },
      scene: {
        nodes: [
          { id: "lan", kind: "zone", label: "같은 LAN (스위치 하나에 연결)", x: 20, y: 15, w: 760, h: 330, color: "blue" },
          { id: "a", icon: "💻", label: "PC A", sub: "MAC AA:AA", x: 130, y: 110 },
          { id: "sw", icon: "🔀", label: "스위치", x: 400, y: 180 },
          { id: "b", icon: "💻", label: "PC B", sub: "MAC BB:BB", x: 670, y: 100 },
          { id: "c", icon: "💻", label: "PC C", sub: "MAC CC:CC", x: 670, y: 250 },
          { id: "tbl", kind: "box", label: "📋 MAC표: BB:BB → 2번 포트", x: 270, y: 270, w: 260, h: 40, color: "orange", hidden: true },
        ],
        links: [{ from: "a", to: "sw" }, { from: "sw", to: "b" }, { from: "sw", to: "c" }],
      },
      steps: [
        { title: "1층: 신호 보내기", text: "물리 계층은 0과 1을 <b>전기 신호</b>로 바꿔 랜선에 흘려보내요. 1층은 '이게 누구한테 가는 건지' 전혀 모릅니다. 그냥 신호를 보낼 뿐이에요.",
          do: [{ move: { path: "a sw", label: "0101 1100…", color: "gray" } }, { hl: "a-sw" }] },
        { title: "2층: MAC 주소 이름표", text: "데이터링크 계층은 데이터를 <b>프레임</b>으로 포장하고 <b>목적지 MAC 주소</b>(BB:BB)를 붙여요. MAC 주소는 랜카드마다 공장에서 붙여 나오는 고유 번호입니다.",
          do: [{ note: { id: "n1", x: 150, y: 190, text: "받는 MAC: BB:BB\n보낸 MAC: AA:AA", color: "orange" } }] },
        { title: "스위치가 이름표를 보고 전달", text: "스위치는 <b>MAC표</b>(어느 MAC이 몇 번 포트에 있는지)를 보고 프레임을 <b>PC B에게만</b> 보내요. 이게 2층 장비인 스위치의 일입니다.",
          do: [{ clearNotes: true }, { show: "tbl" }, { hl: "tbl" }, { move: { path: "a sw b", label: "프레임 → BB:BB", color: "orange" } }] },
        { title: "PC C는 조용히", text: "PC C에는 프레임이 가지 않아요. 옛날 장비인 <b>허브</b>(1층 장비)는 이름표를 못 읽어서 모든 PC에게 다 뿌렸지만, 스위치는 필요한 곳에만 보내서 효율적이고 안전합니다.",
          do: [{ hl: "c" }, { note: { id: "n2", x: 670, y: 178, text: "PC C에는 안 감 ✓" } }] },
        { title: "2층의 한계", text: "MAC 주소 이름표는 <b>같은 LAN 안에서만</b> 통해요. 다른 네트워크(인터넷 너머의 서버)로 가려면 '도시 주소'인 <b>IP 주소</b>와 3층이 필요합니다. → 다음 페이지",
          do: [{ clearNotes: true }, { hl: "lan" }, { note: { id: "n3", x: 400, y: 55, text: "이 울타리 밖으로는 못 감 → 3층(IP) 필요", color: "red" } }] },
      ],
      explain: [
        "<b>1층 물리 계층(Physical)</b>은 비트(0과 1)를 전기·빛·전파 신호로 바꿔 실제로 전송해요. 케이블, 커넥터, 신호 세기, 허브가 여기에 속합니다. 챕터 1의 '전송 매체'가 바로 1층 이야기예요.",
        "<b>2층 데이터링크 계층(Data Link)</b>은 같은 네트워크 안에서 <b>바로 옆 장비에게 정확히</b> 전달하는 역할이에요. 데이터를 <b>프레임</b>으로 묶고, 앞에는 MAC 주소를, 뒤에는 오류 검사값(FCS)을 붙여서 깨진 프레임을 걸러냅니다. 이더넷과 Wi-Fi가 대표 프로토콜이에요.",
        "<b>MAC 주소</b>는 <code>3C:22:FB:12:AB:9E</code>처럼 생긴 48비트 번호로, 네트워크 카드(NIC)마다 하나씩 붙어 있어요. 사람으로 치면 바뀌지 않는 주민번호, IP 주소는 바뀔 수 있는 집 주소라고 생각하면 됩니다.",
      ],
      points: [
        "1층 = <b>신호</b>를 보낸다 (누구에게 가는지 모름)",
        "2층 = <b>MAC 주소</b>로 같은 LAN 안의 옆 장비에게 정확히 전달",
        "2층의 데이터 단위는 <b>프레임</b>, 대표 장비는 <b>스위치</b>",
        "MAC은 <b>같은 LAN 안에서만</b> 의미가 있다 → 밖으로는 3층(IP)",
      ],
      practice: [
        { tag: "Windows", text: "명령 프롬프트에서 <code>ipconfig /all</code>을 치면 '물리적 주소'라고 나오는 값이 내 PC의 MAC 주소예요." },
        { tag: "Docker", text: "Docker 컨테이너도 각자 가상 랜카드와 MAC 주소를 받아요. <code>docker network inspect bridge</code>를 보면 컨테이너마다 MacAddress가 붙어 있고, docker0 브리지가 가상 스위치 역할을 합니다." },
      ],
      tables: [{
        title: "1층 vs 2층",
        head: ["비교", "1층 물리", "2층 데이터링크"],
        rows: [
          ["하는 일", "0/1을 신호로 바꿔 전송", "프레임으로 묶어 옆 장비에 정확히 전달"],
          ["주소", "없음", "MAC 주소"],
          ["데이터 단위", "비트", "프레임"],
          ["대표 장비", "케이블, 허브, 리피터", "스위치, 랜카드(NIC)"],
          ["범위", "선 하나", "같은 LAN 안"],
        ],
      }],
      terms: [
        ["MAC 주소", "랜카드마다 붙은 고유 하드웨어 주소 (48비트)"],
        ["NIC", "Network Interface Card. 랜카드"],
        ["스위치", "MAC 주소를 보고 필요한 포트로만 프레임을 보내는 2층 장비"],
        ["허브", "받은 신호를 모든 포트에 그대로 뿌리는 1층 장비 (요즘 거의 안 씀)"],
        ["FCS", "프레임 끝에 붙는 오류 검사값"],
      ],
    },

    /* ---------- 2-4 ---------- */
    {
      id: "l3", file: "ch2/04-l3.html",
      title: "3층: 네트워크 계층",
      summary: "IP 주소로 목적지 컴퓨터를 찾고, 라우터를 거쳐 다른 네트워크까지 길을 찾는 층",
      analogy: {
        icon: "🗺️", title: "도시 주소와 고속도로 톨게이트",
        text: [
          "같은 반 안에서는 이름표(MAC)로 충분했지만, <b>다른 학교 친구</b>에게 편지를 보내려면 '○○시 ○○동 ○○학교'처럼 <b>주소(IP)</b>가 필요해요.",
          "중간의 <b>톨게이트(라우터)</b>들은 주소를 보고 \"부산 방면은 이쪽\" 하고 방향만 알려 줍니다. 편지 봉투의 주소는 끝까지 그대로지만, 구간마다 태워 주는 차(프레임)는 바뀌어요.",
        ],
      },
      scene: {
        nodes: [
          { id: "lan1", kind: "zone", label: "LAN 1  ·  192.168.1.x", x: 20, y: 30, w: 290, h: 300, color: "blue" },
          { id: "lan2", kind: "zone", label: "LAN 2  ·  10.0.0.x", x: 490, y: 30, w: 290, h: 300, color: "green" },
          { id: "a", icon: "💻", label: "PC A", sub: "192.168.1.10", x: 130, y: 190 },
          { id: "rt", icon: "🔀", label: "라우터", sub: "두 LAN을 연결", x: 400, y: 190 },
          { id: "s", icon: "🖥️", label: "서버", sub: "10.0.0.20", x: 670, y: 190 },
        ],
        links: [{ from: "a", to: "rt" }, { from: "rt", to: "s" }],
      },
      steps: [
        { title: "서로 다른 네트워크", text: "PC A와 서버는 <b>다른 LAN</b>에 있어요. 2층(MAC)만으로는 울타리를 넘을 수 없습니다. 두 네트워크 사이에는 <b>라우터</b>가 서 있어요.",
          do: [{ hl: "lan1 lan2" }] },
        { title: "IP 주소를 붙인다", text: "3층은 데이터에 <b>보내는 IP</b>와 <b>받는 IP</b>를 붙여 <b>패킷</b>을 만들어요. 받는 IP는 서버의 10.0.0.20입니다.",
          do: [{ note: { id: "n1", x: 165, y: 70, text: "받는 IP: 10.0.0.20\n보낸 IP: 192.168.1.10", color: "blue" } }] },
        { title: "라우터가 길을 고른다", text: "PC A는 \"우리 동네(192.168.1.x)가 아니네\" 하고 패킷을 <b>라우터</b>에게 넘겨요. 라우터는 <b>라우팅 테이블</b>을 보고 \"10.0.0.x는 오른쪽!\" 하고 방향을 정합니다.",
          do: [{ clearNotes: true }, { move: { path: "a rt", label: "→ 10.0.0.20" } }, { hl: "rt" },
            { note: { id: "n2", x: 400, y: 270, text: "10.0.0.x → 오른쪽 포트", color: "blue" } }] },
        { title: "목적지 도착", text: "라우터를 지나 서버에 도착했어요. 인터넷에서는 이런 라우터를 수십 개 지나기도 합니다(챕터 1의 '홉').",
          do: [{ clearNotes: true }, { move: { path: "a rt s", label: "→ 10.0.0.20" } }, { hl: "s" }] },
        { title: "IP는 그대로, 프레임은 교체", text: "중요한 포인트! 구간마다 <b>2층 프레임(MAC 주소)은 새로 바뀌지만</b>, <b>3층 IP 주소는 출발부터 도착까지 그대로</b>예요.",
          do: [{ note: [
            { id: "n3", x: 210, y: 60, text: "프레임: A → 라우터", color: "orange" },
            { id: "n4", x: 590, y: 60, text: "프레임: 라우터 → 서버", color: "orange" },
            { id: "n5", x: 400, y: 285, text: "IP: 192.168.1.10 → 10.0.0.20 (끝까지 동일)", color: "blue" },
          ] }] },
      ],
      explain: [
        "<b>3층 네트워크 계층(Network)</b>은 <b>서로 다른 네트워크 사이</b>에서 목적지까지 길을 찾아 데이터를 보내요. 핵심은 두 가지, <b>IP 주소</b>(어디로?)와 <b>라우팅</b>(어느 길로?)입니다.",
        "3층의 데이터 단위는 <b>패킷</b>이고, 대표 장비는 <b>라우터</b>예요. 라우터는 '이 주소 범위는 저 포트로'라는 목록(라우팅 테이블)을 가지고 패킷마다 다음 길을 정해 줍니다.",
        "<b>ICMP</b>도 3층 프로토콜이에요. ping이 바로 ICMP로 \"너 살아 있니?\"를 묻는 거라서, ping이 된다면 <b>최소한 3층까지는 통한다</b>는 뜻이 됩니다.",
      ],
      points: [
        "3층 = <b>IP 주소</b>로 <b>다른 네트워크</b>까지 길 찾기",
        "데이터 단위는 <b>패킷</b>, 대표 장비는 <b>라우터</b>",
        "구간마다 <b>MAC(2층)은 바뀌고 IP(3층)는 그대로</b>",
        "ping이 된다 = <b>3층까지는 OK</b>",
      ],
      practice: [
        { tag: "AWS", text: "VPC의 <b>라우트 테이블</b>이 바로 이 라우팅 테이블이에요. <code>0.0.0.0/0 → igw-xxxx</code>는 '목적지가 우리 VPC가 아니면 전부 인터넷 게이트웨이로'라는 뜻입니다." },
        { tag: "Windows", text: "<code>route print</code>를 치면 내 PC의 라우팅 테이블을, <code>ipconfig</code>의 '기본 게이트웨이'에서 내 PC가 패킷을 넘기는 라우터(공유기) 주소를 볼 수 있어요." },
      ],
      tables: [{
        title: "2층 vs 3층",
        head: ["비교", "2층 데이터링크", "3층 네트워크"],
        rows: [
          ["주소", "MAC 주소 (하드웨어)", "IP 주소 (논리적)"],
          ["범위", "같은 LAN 안", "네트워크와 네트워크 사이"],
          ["데이터 단위", "프레임", "패킷"],
          ["대표 장비", "스위치", "라우터"],
          ["구간마다", "새로 만들어짐", "그대로 유지"],
          ["비유", "같은 반 이름표", "학교·도시 주소"],
        ],
      }],
      terms: [
        ["IP 주소", "네트워크에서 기기를 찾는 논리적 주소 (예: 192.168.1.10)"],
        ["라우팅", "목적지까지 어느 길로 보낼지 정하는 일"],
        ["라우팅 테이블", "'이 주소 범위는 이 방향으로'를 적어 둔 목록"],
        ["기본 게이트웨이", "내 네트워크 밖으로 나갈 때 패킷을 넘기는 라우터"],
        ["ICMP", "오류·상태를 알리는 3층 프로토콜. ping이 사용"],
      ],
    },

    /* ---------- 2-5 ---------- */
    {
      id: "l4", file: "ch2/05-l4.html",
      title: "4층: 전송 계층",
      summary: "포트 번호로 '어느 프로그램에게' 줄지 정하고, TCP·UDP로 전달 방식을 고르는 층",
      analogy: {
        icon: "📮", title: "등기우편 vs 전단지",
        text: [
          "3층(IP)이 건물(서버)까지 데려다 줬다면, 4층은 <b>몇 호(포트)</b>에게 줄지 정해요.",
          "그리고 보내는 방식을 고릅니다. <b>TCP</b>는 등기우편처럼 \"잘 받았어요\" 확인을 받고, 빠진 게 있으면 다시 보내요. <b>UDP</b>는 전단지처럼 확인 없이 빠르게 뿌립니다.",
        ],
      },
      scene: {
        nodes: [
          { id: "c", icon: "💻", label: "클라이언트", x: 100, y: 180 },
          { id: "lost", icon: "", label: "", x: 270, y: 120, hidden: true },
          { id: "srv", kind: "zone", label: "서버 한 대 (IP 하나)", x: 400, y: 20, w: 380, h: 320, color: "blue" },
          { id: "p443", kind: "box", label: "443 · 웹 서버 (TCP)", x: 440, y: 70, w: 220, h: 46, color: "gray" },
          { id: "p5432", kind: "box", label: "5432 · PostgreSQL (TCP)", x: 440, y: 160, w: 220, h: 46, color: "gray" },
          { id: "p53", kind: "box", label: "53 · DNS (UDP)", x: 440, y: 250, w: 220, h: 46, color: "gray" },
        ],
        links: [],
      },
      steps: [
        { title: "3층은 건물까지만", text: "IP 주소 덕분에 데이터는 <b>서버 컴퓨터</b>까지 왔어요. 그런데 서버 안에는 웹 서버, DB, DNS가 함께 살고 있죠. <b>누구에게 줘야 할까요?</b>",
          do: [{ hl: "srv" }, { note: { id: "n", x: 220, y: 290, text: "IP로 서버까지 OK… 그다음은?" } }] },
        { title: "포트 번호로 프로그램 찾기", text: "4층은 <b>포트 번호</b>를 붙여 \"443번 프로그램에게!\"라고 정해요. 이렇게 4층에서 만든 데이터 조각을 <b>세그먼트</b>라고 부릅니다.",
          do: [{ clearNotes: true }, { move: { path: "c p443", label: ":443" } }, { color: { p443: "green" } }, { hl: "p443" }] },
        { title: "TCP: 번호 붙여 보내기", text: "TCP는 조각마다 <b>순서 번호</b>를 붙여 보내요. 그런데 중간에 <b>2번 조각이 사라졌네요!</b>",
          do: [{ move: [
            { path: "c p443", label: "1", color: "green" },
            { path: "c lost", label: "2 ✖", color: "red", delay: 350, stay: false },
            { path: "c p443", label: "3", color: "green", delay: 700 },
          ] }] },
        { title: "TCP: 확인하고 다시 보내기", text: "받는 쪽은 \"2번이 안 왔어요\"라고 <b>확인 응답(ACK)</b>을 보내고, 보내는 쪽은 2번만 <b>재전송</b>해요. 그래서 TCP는 <b>빠짐없이, 순서대로</b> 도착하는 걸 보장합니다.",
          do: [{ move: [
            { path: "p443 c", label: "ACK: 2번 없음", color: "purple", stay: false },
            { path: "c p443", label: "2 재전송", color: "green", delay: 1500 },
          ] }] },
        { title: "UDP: 그냥 보내기", text: "UDP는 번호 매기기·확인·재전송을 <b>하지 않아요</b>. 대신 준비 과정이 없어 <b>빠릅니다</b>. 한두 조각 빠져도 괜찮은 DNS 조회, 화상통화, 게임에 써요.",
          do: [{ color: { p53: "blue" } }, { hl: "p53" }, { move: [
            { path: "c p53", label: "UDP", color: "blue" }, { path: "c p53", label: "UDP", color: "blue", delay: 300 },
          ] }] },
      ],
      explain: [
        "<b>4층 전송 계층(Transport)</b>은 컴퓨터 안의 <b>프로그램과 프로그램 사이</b>의 전달을 맡아요. 3층이 '컴퓨터 ↔ 컴퓨터'라면, 4층은 '프로그램(포트) ↔ 프로그램(포트)'입니다.",
        "대표 프로토콜은 둘이에요. <b>TCP</b>는 연결을 먼저 맺고(3-way handshake), 순서 번호·확인 응답·재전송으로 <b>신뢰성</b>을 보장해요. <b>UDP</b>는 연결 없이 바로 보내서 <b>빠르고 가볍지만</b> 도착을 보장하지 않습니다. 자세한 동작은 챕터 5에서 다뤄요.",
        "HTTP, SSH, PostgreSQL 접속처럼 데이터가 하나라도 빠지면 안 되는 통신은 TCP를, DNS·실시간 영상·음성처럼 속도가 중요한 통신은 UDP를 씁니다. 참고로 최신 HTTP/3는 UDP 위에서 신뢰성을 직접 구현한 QUIC을 써요.",
      ],
      points: [
        "4층 = <b>포트 번호</b>로 <b>프로그램</b>을 찾는다",
        "데이터 단위는 <b>세그먼트</b>",
        "<b>TCP</b> = 확인·재전송·순서 보장 (느리지만 정확)",
        "<b>UDP</b> = 그냥 보냄 (빠르지만 보장 없음)",
      ],
      practice: [
        { tag: "AWS", text: "보안 그룹 규칙을 만들 때 '프로토콜: TCP, 포트: 443'을 고르죠. 바로 4층 정보로 허용 여부를 정하는 거예요. DNS 서버를 직접 운영하면 UDP 53도 열어야 합니다." },
        { tag: "Docker", text: "<code>ports: \"5432:5432\"</code>는 기본이 TCP예요. UDP 포트를 열고 싶다면 <code>\"53:53/udp\"</code>처럼 따로 적어야 합니다." },
        { tag: "디버깅", text: "\"ping은 되는데 사이트가 안 열린다\" → 3층은 OK, 4층(포트가 닫혔거나 서버 프로그램이 안 떠 있음)을 의심하세요." },
      ],
      tables: [{
        title: "TCP vs UDP",
        head: ["비교", "TCP", "UDP"],
        rows: [
          ["연결", "먼저 연결을 맺음", "연결 없이 바로 보냄"],
          ["신뢰성", "순서 보장, 재전송", "보장 없음"],
          ["속도", "상대적으로 느림", "빠름"],
          ["비유", "등기우편", "전단지"],
          ["사용 예", "HTTP(1·2), SSH, DB 접속, 메일", "DNS, 영상통화, 게임, HTTP/3(QUIC)"],
        ],
      }],
      terms: [
        ["세그먼트", "4층(TCP)의 데이터 단위. UDP는 '데이터그램'이라고 부름"],
        ["ACK", "Acknowledgement. \"잘 받았다\"는 확인 응답"],
        ["재전송", "확인이 오지 않은 조각을 다시 보내는 것"],
        ["3-way handshake", "TCP가 통신 전에 연결을 맺는 3단계 인사 (챕터 5)"],
        ["QUIC", "UDP 위에서 동작하는 새 전송 방식. HTTP/3가 사용"],
      ],
    },

    /* ---------- 2-6 ---------- */
    {
      id: "l5-l7", file: "ch2/06-l5-l7.html",
      title: "5~7층: 세션·표현·응용 계층",
      summary: "연결을 관리하고(5), 데이터 모양을 바꾸고(6), 실제 서비스를 제공하는(7) 위쪽 세 층",
      analogy: {
        icon: "☎️", title: "국제 전화 회의",
        text: [
          "<b>세션(5층)</b>은 회의 통화를 연결하고, 잠깐 끊겨도 이어 주고, 끝나면 정리하는 일이에요. <b>표현(6층)</b>은 통역사처럼 서로 알아듣는 형식으로 바꾸고, 비밀 이야기는 암호로 바꿔 줍니다.",
          "<b>응용(7층)</b>은 실제 회의 내용 그 자체, \"이번 분기 매출 보고해 주세요\" 같은 요청과 대답이에요.",
        ],
      },
      scene: {
        nodes: [
          { id: "zone", kind: "zone", label: "TCP/IP에서는 이 셋을 '응용 계층' 하나로 봄", x: 30, y: 8, w: 740, h: 330, color: "purple", hidden: true },
          { id: "l7", kind: "box", label: "7. 응용", x: 60, y: 50, w: 200, h: 56, color: "purple" },
          { id: "l6", kind: "box", label: "6. 표현", x: 60, y: 155, w: 200, h: 56, color: "purple" },
          { id: "l5", kind: "box", label: "5. 세션", x: 60, y: 260, w: 200, h: 56, color: "purple" },
          { id: "d7", kind: "box", label: "GET /api/items  →  JSON 응답", x: 330, y: 50, w: 410, h: 56, color: "gray", hidden: true },
          { id: "d6", kind: "box", label: "UTF-8 인코딩 · gzip 압축 · 🔒 암호화", x: 330, y: 155, w: 410, h: 56, color: "gray", hidden: true },
          { id: "d5", kind: "box", label: "연결 시작 · 유지 · 재개 · 종료", x: 330, y: 260, w: 410, h: 56, color: "gray", hidden: true },
        ],
        links: [
          { from: "l7", to: "d7", hidden: true }, { from: "l6", to: "d6", hidden: true }, { from: "l5", to: "d5", hidden: true },
        ],
      },
      steps: [
        { title: "7층: 응용 계층", text: "우리가 만드는 서비스가 쓰는 층이에요. 브라우저가 <code>GET /api/items</code>를 보내고 서버가 JSON으로 답하는 <b>HTTP</b>가 대표적입니다. DNS, SSH, SMTP도 7층이에요.",
          do: [{ show: "d7 l7-d7" }, { hl: "l7 d7" }] },
        { title: "6층: 표현 계층", text: "데이터의 <b>모양</b>을 다뤄요. 문자를 UTF-8로 바꾸고, 크기를 줄이려 압축하고, 엿보지 못하게 <b>암호화</b>합니다. 받는 쪽은 반대로 풀어요.",
          do: [{ show: "d6 l6-d6" }, { hl: "l6 d6" }] },
        { title: "5층: 세션 계층", text: "통신하는 두 프로그램의 <b>대화(세션)를 열고, 유지하고, 끊긴 곳부터 이어 주고, 닫는</b> 일을 해요.",
          do: [{ show: "d5 l5-d5" }, { hl: "l5 d5" }] },
        { title: "현실에서는 하나로 합쳐 본다", text: "실제 인터넷(TCP/IP)에서는 이 세 층을 따로 나누지 않고 <b>'응용 계층' 하나</b>로 봐요. 암호화(TLS)나 세션 관리는 보통 애플리케이션이나 라이브러리가 함께 처리하기 때문이에요.",
          do: [{ show: "zone" }, { hl: "zone" }] },
      ],
      explain: [
        "<b>7층 응용(Application)</b>: 사용자가 쓰는 프로그램이 네트워크 기능을 이용하는 창구예요. HTTP, DNS, SSH, FTP, SMTP 등이 있어요. 주의할 점은 '크롬 브라우저' 자체가 7층이 아니라, 브라우저가 쓰는 <b>HTTP 프로토콜</b>이 7층이라는 거예요.",
        "<b>6층 표현(Presentation)</b>: 서로 다른 시스템이 데이터를 똑같이 해석할 수 있게 <b>형식을 맞춰요</b>. 문자 인코딩(UTF-8), 이미지 형식(JPEG), 압축, 암호화가 여기에 해당해요.",
        "<b>5층 세션(Session)</b>: 두 프로그램 사이의 <b>대화 단위</b>를 관리해요. 연결 수립·유지·동기화·종료를 맡습니다.",
        "OSI의 5·6·7층은 이론상 깔끔하게 나뉘지만, 실제 프로토콜은 여러 층에 걸쳐 동작해요. 그래서 시험에서는 OSI 구분을, 현장에서는 '4층 위쪽은 다 L7'이라고 묶어서 말하는 경우가 많습니다.",
      ],
      points: [
        "7층 응용 = <b>서비스 프로토콜</b> (HTTP, DNS, SSH)",
        "6층 표현 = <b>모양 바꾸기</b> (인코딩, 압축, 암호화)",
        "5층 세션 = <b>대화 관리</b> (연결 시작·유지·종료)",
        "현장에서는 셋을 묶어 <b>'L7 / 응용 계층'</b>이라고 부른다",
      ],
      practice: [
        { tag: "DRF", text: "DRF가 파이썬 dict를 JSON 문자열로 바꾸는 것(Renderer), 요청의 JSON을 dict로 바꾸는 것(Parser)은 <b>표현 계층</b>스러운 일이에요. 그 위의 API 로직은 응용 계층입니다." },
        { tag: "Nginx", text: "Nginx의 <code>gzip on;</code>(압축)과 <code>ssl_certificate</code>(HTTPS 암호화)가 표현 계층 역할이에요. 그래서 Django는 암호화를 신경 쓰지 않고 평문 HTTP로 Nginx와 대화할 수 있습니다." },
        { tag: "Django", text: "Django의 로그인 '세션'은 쿠키로 사용자를 기억하는 <b>애플리케이션 기능</b>이에요. OSI 5층 세션과 이름은 같지만 '대화 상태를 유지한다'는 생각만 비슷하고, 같은 것은 아닙니다." },
      ],
      tables: [{
        title: "위쪽 세 층 비교",
        head: ["층", "핵심 질문", "예시", "내 코드에서"],
        rows: [
          ["7 응용", "무엇을 요청·응답하나?", "HTTP, DNS, SSH, SMTP", "DRF View, fetch()"],
          ["6 표현", "어떤 모양으로 주고받나?", "UTF-8, JSON, gzip, TLS 암호화", "Renderer/Parser, Nginx gzip·SSL"],
          ["5 세션", "대화를 어떻게 유지하나?", "세션 수립·재개, RPC", "keep-alive, WebSocket 연결 유지"],
        ],
      }],
      terms: [
        ["응용 계층", "서비스 프로토콜이 동작하는 최상위 층"],
        ["인코딩", "문자·데이터를 정해진 규칙의 바이트로 바꾸는 것 (UTF-8 등)"],
        ["TLS", "통신을 암호화하는 프로토콜. HTTPS의 S (챕터 5)"],
        ["keep-alive", "HTTP 연결을 바로 끊지 않고 재사용하는 방식"],
      ],
    },

    /* ---------- 2-7 ---------- */
    {
      id: "tcpip", file: "ch2/07-tcpip.html",
      title: "TCP/IP 4계층 모델",
      summary: "실제 인터넷이 동작하는 방식에 맞춘 4계층 모델. OSI 7계층을 실무용으로 압축한 것",
      analogy: {
        icon: "📚", title: "교과서 목차 vs 실제 수업",
        text: [
          "OSI 7계층은 교과서 목차처럼 <b>아주 잘게</b> 나눠 놓은 이론 모델이에요. 그런데 실제 수업(인터넷)은 몇 단원을 묶어서 진행하죠.",
          "<b>TCP/IP 모델</b>은 실제 인터넷 프로토콜(TCP, IP)이 동작하는 모습 그대로 <b>4개 층</b>으로 묶은 모델이에요. 교과서(OSI)와 실제 수업(TCP/IP)이 어떻게 대응되는지 보면 둘 다 쉽게 잡힙니다.",
        ],
      },
      scene: {
        nodes: [
          ...stack("o", 40, 200, 25, 44, 36),
          { id: "tapp", kind: "box", label: "응용 계층", x: 520, y: 25, w: 240, h: 124, color: "purple", hidden: true },
          { id: "ttr", kind: "box", label: "전송 계층", x: 520, y: 157, w: 240, h: 36, color: "green", hidden: true },
          { id: "tin", kind: "box", label: "인터넷 계층", x: 520, y: 201, w: 240, h: 36, color: "blue", hidden: true },
          { id: "tna", kind: "box", label: "네트워크 접근 계층", x: 520, y: 245, w: 240, h: 80, color: "orange", hidden: true },
        ],
        links: [
          { from: "o7", to: "tapp", hidden: true }, { from: "o6", to: "tapp", hidden: true }, { from: "o5", to: "tapp", hidden: true },
          { from: "o4", to: "ttr", hidden: true }, { from: "o3", to: "tin", hidden: true },
          { from: "o2", to: "tna", hidden: true }, { from: "o1", to: "tna", hidden: true },
        ],
      },
      steps: [
        { title: "왼쪽: OSI 7계층 (이론)", text: "지금까지 본 OSI 7계층이에요. 이제 오른쪽에 <b>실제 인터넷의 4계층</b>을 하나씩 대응시켜 볼게요.",
          do: [] },
        { title: "5·6·7층 → 응용 계층", text: "OSI의 위쪽 세 층은 TCP/IP에서 <b>응용 계층 하나</b>로 합쳐져요. HTTP, DNS, SSH가 여기에 있습니다.",
          do: [{ show: "tapp o7-tapp o6-tapp o5-tapp" }, { hl: "tapp" }] },
        { title: "4층 → 전송 계층", text: "OSI 4층은 그대로 <b>전송 계층</b>이에요. TCP와 UDP가 삽니다.",
          do: [{ show: "ttr o4-ttr" }, { hl: "ttr" }] },
        { title: "3층 → 인터넷 계층", text: "OSI 3층(네트워크)은 TCP/IP에서 <b>인터넷 계층</b>이라고 불러요. IP와 ICMP가 여기 있어요. 이름만 다르고 하는 일은 같습니다.",
          do: [{ show: "tin o3-tin" }, { hl: "tin" }] },
        { title: "1·2층 → 네트워크 접근 계층", text: "OSI의 물리·데이터링크는 <b>네트워크 접근 계층</b>(링크 계층)으로 묶여요. 이더넷, Wi-Fi가 여기에 속합니다.",
          do: [{ show: "tna o2-tna o1-tna" }, { hl: "tna" }] },
        { title: "층마다 대표 프로토콜", text: "모델 이름이 'TCP/IP'인 이유가 보이죠? 전송 계층의 <b>TCP</b>와 인터넷 계층의 <b>IP</b>가 이 모델의 두 기둥이기 때문이에요.",
          do: [{ text: { tapp: "응용: HTTP · DNS · SSH", ttr: "전송: TCP · UDP", tin: "인터넷: IP · ICMP", tna: "링크: 이더넷 · Wi-Fi" } }, { hl: "ttr tin" }] },
      ],
      explain: [
        "<b>TCP/IP 모델</b>은 미국 국방부의 ARPANET에서 출발해 지금의 인터넷이 실제로 쓰는 프로토콜 묶음을 기준으로 만든 모델이에요. OSI보다 먼저 쓰이기 시작했고, <b>현실의 표준</b>이 되었습니다.",
        "층은 아래부터 <b>네트워크 접근(링크) → 인터넷 → 전송 → 응용</b>의 4개예요. 자료에 따라 네트워크 접근 계층을 물리·데이터링크로 다시 나눠 <b>5계층</b>으로 설명하기도 해요.",
        "정리하면, <b>OSI는 설명과 대화용 공통어</b>(\"L4 장비\", \"L7 방화벽\"), <b>TCP/IP는 실제 구현 구조</b>예요. 둘의 대응표만 머릿속에 있으면 어느 자료를 봐도 헷갈리지 않습니다.",
      ],
      points: [
        "TCP/IP = <b>응용 · 전송 · 인터넷 · 네트워크 접근</b> 4계층",
        "OSI 5~7층 → <b>응용</b>, 4층 → <b>전송</b>, 3층 → <b>인터넷</b>, 1~2층 → <b>네트워크 접근</b>",
        "이름의 유래: 두 기둥인 <b>TCP</b>(전송)와 <b>IP</b>(인터넷)",
        "OSI = 대화용 공통어, TCP/IP = 실제 인터넷 구조",
      ],
      practice: [
        { tag: "코드", text: "파이썬 <code>socket.socket(AF_INET, SOCK_STREAM)</code>에서 AF_INET은 인터넷 계층의 IPv4를, SOCK_STREAM은 전송 계층의 TCP를 고르는 거예요. 우리가 쓰는 requests, psycopg2도 결국 이 소켓 위에서 동작합니다." },
        { tag: "시험", text: "기본정보 같은 자격증 시험에서는 OSI 층 번호와 장비(리피터·스위치·라우터·게이트웨이)의 대응, TCP/IP와의 대응을 자주 물어봐요." },
      ],
      tables: [{
        title: "OSI ↔ TCP/IP 대응표",
        head: ["OSI 7계층", "TCP/IP 4계층", "대표 프로토콜", "대표 장비"],
        rows: [
          ["7 응용 / 6 표현 / 5 세션", "응용", "HTTP, HTTPS, DNS, SSH, SMTP", "L7 로드밸런서, WAF"],
          ["4 전송", "전송", "TCP, UDP", "L4 로드밸런서"],
          ["3 네트워크", "인터넷", "IP, ICMP, ARP*", "라우터, L3 스위치"],
          ["2 데이터링크 / 1 물리", "네트워크 접근", "이더넷, Wi-Fi", "스위치, 허브, 케이블"],
        ],
      }],
      terms: [
        ["TCP/IP 모델", "실제 인터넷 프로토콜 기준의 4계층 모델"],
        ["인터넷 계층", "TCP/IP에서 OSI 3층에 해당. IP가 동작"],
        ["네트워크 접근 계층", "TCP/IP에서 OSI 1·2층에 해당. 링크 계층이라고도 함"],
        ["ARP*", "IP 주소로 MAC 주소를 알아내는 프로토콜. 2층과 3층 사이에 걸쳐 있음 (챕터 4)"],
      ],
    },

    /* ---------- 2-8 ---------- */
    {
      id: "encapsulation", file: "ch2/08-encapsulation.html",
      title: "캡슐화와 역캡슐화",
      summary: "보낼 때는 층마다 헤더를 한 겹씩 씌우고, 받을 때는 한 겹씩 벗기는 과정",
      analogy: {
        icon: "🪆", title: "마트료시카 인형 / 봉투 속의 봉투",
        text: [
          "편지(데이터)를 작은 봉투에 넣고 '받는 사람: 홍길동'을 쓰고(4층), 그걸 더 큰 봉투에 넣어 '서울시 ○○구'를 쓰고(3층), 그걸 또 택배 상자에 넣어 '이번 구간 배달원'을 붙여요(2층).",
          "받는 쪽은 바깥 상자부터 하나씩 열어서 마지막에 편지를 꺼냅니다. 보낼 때 씌우는 걸 <b>캡슐화</b>, 받을 때 벗기는 걸 <b>역캡슐화</b>라고 해요.",
        ],
      },
      scene: {
        height: 370,
        nodes: [
          { id: "L7", kind: "box", label: "7 응용", x: 20, y: 30, w: 150, h: 40, color: "purple" },
          { id: "L4", kind: "box", label: "4 전송", x: 20, y: 100, w: 150, h: 40, color: "green" },
          { id: "L3", kind: "box", label: "3 네트워크", x: 20, y: 170, w: 150, h: 40, color: "blue" },
          { id: "L2", kind: "box", label: "2 데이터링크", x: 20, y: 240, w: 150, h: 40, color: "orange" },
          { id: "L1", kind: "box", label: "1 물리", x: 20, y: 310, w: 150, h: 40, color: "gray" },

          { id: "d7", kind: "box", label: "데이터 (HTTP)", x: 470, y: 30, w: 150, h: 40, color: "purple", hidden: true },

          { id: "t4", kind: "box", label: "TCP", x: 400, y: 100, w: 70, h: 40, color: "green", hidden: true },
          { id: "d4", kind: "box", label: "데이터", x: 470, y: 100, w: 150, h: 40, color: "purple", hidden: true },

          { id: "i3", kind: "box", label: "IP", x: 330, y: 170, w: 70, h: 40, color: "blue", hidden: true },
          { id: "t3", kind: "box", label: "TCP", x: 400, y: 170, w: 70, h: 40, color: "green", hidden: true },
          { id: "d3", kind: "box", label: "데이터", x: 470, y: 170, w: 150, h: 40, color: "purple", hidden: true },

          { id: "e2", kind: "box", label: "이더넷", x: 250, y: 240, w: 80, h: 40, color: "orange", hidden: true },
          { id: "i2", kind: "box", label: "IP", x: 330, y: 240, w: 70, h: 40, color: "blue", hidden: true },
          { id: "t2", kind: "box", label: "TCP", x: 400, y: 240, w: 70, h: 40, color: "green", hidden: true },
          { id: "d2", kind: "box", label: "데이터", x: 470, y: 240, w: 150, h: 40, color: "purple", hidden: true },
          { id: "f2", kind: "box", label: "FCS", x: 620, y: 240, w: 60, h: 40, color: "orange", hidden: true },

          { id: "b1", kind: "box", label: "0101 1011 0010 … (전기·빛·전파 신호)", x: 250, y: 310, w: 430, h: 40, color: "gray", hidden: true },
        ],
        links: [],
      },
      steps: [
        { title: "7층: 보낼 데이터", text: "Django가 만든 HTTP 응답이 출발점이에요. 이 원래 내용물을 <b>데이터(메시지)</b>라고 불러요.",
          do: [{ show: "d7" }, { hl: "d7" }, { note: { id: "u7", x: 740, y: 33, text: "메시지" } }] },
        { title: "4층: TCP 헤더 씌우기", text: "전송 계층이 앞에 <b>TCP 헤더</b>(출발·도착 포트, 순서 번호)를 붙여요. 이제 이름이 <b>세그먼트</b>가 됩니다.",
          do: [{ show: "t4 d4" }, { hl: "t4" }, { note: { id: "u4", x: 740, y: 103, text: "세그먼트" } }] },
        { title: "3층: IP 헤더 씌우기", text: "네트워크 계층이 그 앞에 <b>IP 헤더</b>(출발·도착 IP)를 붙여요. 이제 <b>패킷</b>입니다.",
          do: [{ show: "i3 t3 d3" }, { hl: "i3" }, { note: { id: "u3", x: 740, y: 173, text: "패킷" } }] },
        { title: "2층: 이더넷 헤더 + 꼬리", text: "데이터링크 계층이 앞에 <b>이더넷 헤더</b>(MAC 주소), 뒤에 <b>FCS</b>(오류 검사값)를 붙여요. 이제 <b>프레임</b>이에요.",
          do: [{ show: "e2 i2 t2 d2 f2" }, { hl: "e2 f2" }, { note: { id: "u2", x: 740, y: 243, text: "프레임" } }] },
        { title: "1층: 신호로 변환", text: "물리 계층은 프레임 전체를 <b>0과 1의 신호</b>로 바꿔 선에 내보내요. 여기서는 그냥 <b>비트</b>의 흐름입니다.",
          do: [{ show: "b1" }, { hl: "b1" }, { note: { id: "u1", x: 740, y: 313, text: "비트" } }] },
        { title: "받는 쪽: 한 겹씩 벗기기", text: "받는 쪽은 반대로 해요. 1층이 신호를 프레임으로 → 2층이 이더넷 헤더를 벗겨 패킷으로 → 3층이 IP 헤더를 벗겨 세그먼트로 → 4층이 TCP 헤더를 벗겨 데이터로. <b>각 층은 자기 층의 헤더만 읽고 벗깁니다.</b>",
          do: [{ clearNotes: true }, { hide: "b1 e2 f2 i2 t2 d2" }, { hl: "i3 t4" }, { note: [{ id: "u7", x: 740, y: 33, text: "메시지" }, { id: "u4", x: 740, y: 103, text: "세그먼트" }, { id: "u3", x: 740, y: 173, text: "패킷" }] }, { note: { id: "rev", x: 400, y: 312, text: "역캡슐화: 아래층부터 헤더를 하나씩 제거 ↑", color: "purple" } }] },
        { title: "도착: 데이터만 남는다", text: "결국 받는 쪽 프로그램(브라우저의 React 앱)에 도착하는 건 <b>처음의 데이터뿐</b>이에요. 프로그램은 중간의 헤더들을 전혀 몰라도 됩니다.",
          do: [{ clearNotes: true }, { hide: "i3 t3 d3 t4 d4" }, { hl: "d7" }, { note: { id: "u7", x: 740, y: 33, text: "메시지" } }, { color: { d7: "green" } }, { text: { d7: "데이터 도착 ✓" } }] },
      ],
      explain: [
        "<b>캡슐화(Encapsulation)</b>는 데이터가 위층에서 아래층으로 내려가면서 각 층의 <b>헤더(제어 정보)</b>가 앞에 덧붙는 과정이에요. 2층은 뒤에 <b>트레일러(FCS)</b>도 붙입니다.",
        "<b>역캡슐화(Decapsulation)</b>는 받는 쪽에서 아래층부터 올라가며 자기 층의 헤더를 읽고 떼어 내는 과정이에요. 각 층은 <b>자기 헤더만</b> 보고 나머지는 '내용물'로 취급해 위층에 넘깁니다.",
        "층마다 같은 데이터를 부르는 이름이 달라요. 이를 <b>PDU</b>(Protocol Data Unit)라고 하며, 4층 <b>세그먼트</b> → 3층 <b>패킷</b> → 2층 <b>프레임</b> → 1층 <b>비트</b> 순서예요. 챕터 1의 '패킷과 프레임'이 이 그림 안에서 정확히 어디에 있는지 보이죠?",
        "헤더가 붙는 만큼 실제 보낼 수 있는 데이터는 줄어요. 이더넷 프레임 한 개에 담을 수 있는 크기(MTU 1500바이트)에서 IP 헤더 20바이트, TCP 헤더 20바이트를 빼면 순수 데이터는 약 1460바이트입니다.",
      ],
      points: [
        "보낼 때 = <b>캡슐화</b>: 층마다 헤더를 <b>앞에</b> 덧붙임",
        "받을 때 = <b>역캡슐화</b>: 아래층부터 헤더를 <b>하나씩 벗김</b>",
        "PDU 이름: <b>데이터 → 세그먼트 → 패킷 → 프레임 → 비트</b>",
        "각 층은 <b>자기 층의 헤더만</b> 읽는다",
      ],
      practice: [
        { tag: "curl", text: "<code>curl -v https://example.com</code>을 해 보면 TCP 연결(4층) → TLS(암호화) → HTTP 요청·응답 헤더(7층)가 차례로 찍혀요. 캡슐화된 층들을 위에서부터 들여다보는 셈입니다." },
        { tag: "Wireshark", text: "Wireshark로 패킷 하나를 클릭하면 Ethernet II → Internet Protocol → TCP → HTTP 순서로 접힌 항목이 보여요. 이 페이지의 그림과 똑같은 구조예요. (챕터 6에서 실습)" },
        { tag: "Docker/VPN", text: "VPN이나 Docker overlay 네트워크는 패킷을 <b>한 번 더 캡슐화</b>해요. 헤더가 더 붙어서 MTU가 줄기 때문에, 큰 요청만 실패하는 문제가 여기서 생깁니다." },
      ],
      tables: [{
        title: "층별 PDU와 붙는 정보",
        head: ["층", "PDU 이름", "붙는 정보", "핵심 내용"],
        rows: [
          ["7 응용", "데이터(메시지)", "(원본)", "HTTP 요청·응답 본문"],
          ["4 전송", "세그먼트", "TCP 헤더", "출발·도착 포트, 순서 번호"],
          ["3 네트워크", "패킷", "IP 헤더", "출발·도착 IP 주소"],
          ["2 데이터링크", "프레임", "이더넷 헤더 + FCS", "출발·도착 MAC, 오류 검사값"],
          ["1 물리", "비트", "(신호로 변환)", "0과 1의 흐름"],
        ],
      }],
      terms: [
        ["캡슐화", "아래층으로 내려가며 헤더를 덧붙이는 것"],
        ["역캡슐화", "위층으로 올라가며 헤더를 떼어 내는 것"],
        ["PDU", "Protocol Data Unit. 각 층에서 부르는 데이터 단위의 이름"],
        ["트레일러", "데이터 뒤에 붙는 정보. 이더넷의 FCS"],
        ["MTU", "한 번에 보낼 수 있는 최대 크기 (이더넷 1500바이트)"],
      ],
    },
  ];
})();
