/* 챕터 7. Route 53 */
window.BOOK.chapters.find((c) => c.id === "ch7").concepts = [
  /* ---------- 7-1 Route 53 ---------- */
  {
    id: "route53", file: "ch7/01-route53.html",
    title: "Amazon Route 53",
    summary: "Route 53은 AWS의 관리형 DNS 서비스다. 도메인 등록, 이름 → 주소 변환, 상태 확인 기반 트래픽 라우팅을 제공한다",
    analogy: {
      icon: "📒", title: "전화번호 안내 + 교환원",
      text: [
        "'○○ 회사'라고 말하면 <b>전화번호(IP)</b>를 알려 주는 안내 서비스가 DNS예요.",
        "Route 53은 거기에 <b>교환원</b> 역할까지 해요. 어느 지점이 통화 중(장애)이면 다른 지점 번호를, 가까운 지점 번호를 골라 알려 줘요.",
      ],
    },
    scene: {
      nodes: [
        { id: "user", kind: "device", icon: "🧑", label: "브라우저", x: 60, y: 160, size: 52 },
        { id: "res", kind: "box", label: "리졸버 (ISP · 8.8.8.8)", x: 140, y: 135, w: 200, h: 50, color: "blue" },
        { id: "r53", kind: "box", label: "Route 53 (권한 있는 DNS)", x: 390, y: 135, w: 200, h: 50, color: "purple" },
        { id: "rec", kind: "box", label: "app.example.com → ALB (별칭)", x: 390, y: 40, w: 380, h: 44, color: "green", hidden: true },
        { id: "alb", kind: "box", label: "ALB·CloudFront", x: 615, y: 135, w: 160, h: 50, color: "orange", hidden: true },
        { id: "reg", kind: "box", label: "도메인 등록 · 상태 확인 · 라우팅 정책", x: 140, y: 260, w: 450, h: 46, color: "blue", hidden: true },
      ],
      links: [{ from: "user", to: "res" }, { from: "res", to: "r53" }, { id: "la", from: "r53", to: "alb", hidden: true }],
    },
    steps: [
      { title: "DNS 질의", text: "브라우저가 app.example.com의 주소를 묻으면 <b>리졸버</b>가 대신 찾아다녀요.",
        do: [{ move: { path: "user res", label: "주소?", color: "blue" } }] },
      { title: "권한 있는 응답", text: "결국 그 도메인을 맡은 <b>Route 53 네임 서버</b>에 물어 정답을 받아요.",
        do: [{ move: { path: "res r53", label: "질의", color: "purple" } }] },
      { title: "레코드", text: "Route 53에 저장된 <b>레코드</b>(A·AAAA·CNAME·MX·TXT…)가 답이 돼요. AWS 자원에는 <b>별칭(Alias) 레코드</b>를 써요.",
        do: [{ show: "rec" }, { hl: "rec" }] },
      { title: "연결", text: "브라우저는 받은 주소로 <b>ALB·CloudFront</b>에 접속해요. 리졸버는 TTL 동안 답을 캐시해요.",
        do: [{ show: "alb la" }, { move: { path: "r53 alb", label: "IP", color: "green" } }] },
      { title: "더 할 수 있는 것", text: "<b>도메인 등록</b>, <b>상태 확인</b>, 가중치·지연·장애 조치 같은 <b>라우팅 정책</b>까지 한 서비스에서 해요.",
        do: [{ show: "reg" }, { hl: "reg" }] },
    ],
    explain: [
      "<b>Amazon Route 53</b>은 가용성과 확장성이 높은 관리형 DNS 웹 서비스예요(이름은 DNS 포트 53에서 왔어요). 세 가지 기능을 해요: (1) <b>도메인 등록</b> — .com·.jp 등 도메인을 사서 관리, (2) <b>DNS 라우팅</b> — 도메인 이름을 IP 주소나 AWS 자원으로 변환하는 권한 있는(authoritative) 네임 서버 역할, (3) <b>상태 확인</b> — 엔드포인트 상태를 감시해 장애 시 트래픽을 다른 곳으로. 글로벌 서비스이고 전 세계 엣지 로케이션의 애니캐스트 네트워크로 응답해요.",
      "<b>DNS 기본</b>: 브라우저 → OS → <b>재귀 리졸버</b>(ISP, 8.8.8.8, VPC의 Route 53 Resolver)가 루트 → TLD(.com) → 도메인의 <b>권한 있는 네임 서버</b> 순으로 물어 답을 얻고, 답은 <b>TTL</b>(초) 동안 캐시돼요. 주요 레코드: <b>A</b>(IPv4), <b>AAAA</b>(IPv6), <b>CNAME</b>(다른 이름으로 별칭 — 도메인 최상위(apex)에는 쓸 수 없음), <b>MX</b>(메일 서버), <b>TXT</b>(SPF·도메인 소유 확인), <b>NS</b>(네임 서버), <b>SOA</b>(영역 정보), CAA(인증서 발급 허용 기관).",
      "<b>별칭(Alias) 레코드</b>는 Route 53 고유 기능으로, A·AAAA 레코드가 ALB, CloudFront, S3 정적 웹사이트, API Gateway, 다른 Route 53 레코드 같은 AWS 자원을 직접 가리키게 해요. CNAME과 달리 <b>example.com 같은 최상위 도메인(zone apex)</b>에도 쓸 수 있고, 대상의 IP가 바뀌어도 자동 반영되며, AWS 자원을 가리키는 별칭 질의는 요금이 없어요. 그래서 AWS 자원을 가리킬 땐 CNAME보다 별칭 레코드를 우선해요. 요금은 호스팅 영역 수, 질의 수, 상태 확인 수에 따라 부과돼요.",
    ],
    points: [
      "Route 53 = <b>도메인 등록 · DNS · 상태 확인</b>",
      "리졸버 → <b>권한 있는 네임 서버</b>, 답은 <b>TTL</b> 동안 캐시",
      "레코드: <b>A · AAAA · CNAME · MX · TXT · NS · SOA</b>",
      "<b>별칭 레코드</b>: AWS 자원 직접, <b>apex 가능</b>, 질의 무료",
      "CNAME은 <b>apex 불가</b>",
    ],
    practice: [
      { tag: "Django", text: "example.com과 www.example.com을 모두 ALB로 보내려면 두 이름 모두 ALB를 가리키는 별칭 A 레코드를 만들고, Django의 ALLOWED_HOSTS에 두 도메인을 넣으세요. apex에 CNAME을 만들려다 막히는 경우가 흔해요." },
      { tag: "실무", text: "DNS를 바꾸기 전날 해당 레코드의 TTL을 60초 정도로 미리 낮춰 두세요. 전환 후 문제가 생겨도 빠르게 되돌릴 수 있고, 안정되면 다시 TTL을 늘려요." },
    ],
    tables: [{
      title: "주요 DNS 레코드",
      head: ["레코드", "의미", "예"],
      rows: [
        ["A / AAAA", "IPv4 / IPv6 주소", "203.0.113.10"],
        ["CNAME", "다른 이름의 별칭 (apex 불가)", "www → app.example.com"],
        ["별칭 (Alias)", "AWS 자원 직접 (apex 가능)", "example.com → ALB"],
        ["MX", "메일 서버", "10 inbound-smtp…"],
        ["TXT", "SPF · 소유 확인", "v=spf1 include:amazonses.com"],
        ["NS / SOA", "네임 서버 / 영역 정보", "ns-123.awsdns-…"],
      ],
    }],
    terms: [
      ["DNS", "도메인 이름을 IP 주소로 바꾸는 시스템"],
      ["권한 있는 네임 서버", "도메인의 공식 레코드를 가진 DNS 서버"],
      ["TTL", "DNS 응답을 캐시할 수 있는 시간(초)"],
      ["별칭 레코드", "AWS 자원을 직접 가리키는 Route 53 확장 레코드"],
      ["zone apex", "example.com처럼 하위 이름이 없는 최상위 도메인"],
    ],
  },

  /* ---------- 7-2 호스팅 영역 ---------- */
  {
    id: "hosted-zones", file: "ch7/02-hosted-zones.html",
    title: "호스팅 영역",
    summary: "호스팅 영역은 한 도메인의 DNS 레코드 묶음이다. 인터넷용 퍼블릭 영역과 VPC 안에서만 쓰는 프라이빗 영역이 있다",
    analogy: {
      icon: "🗂️", title: "회사 대표 전화번호부와 내선 번호부",
      text: [
        "<b>대표 번호부(퍼블릭 영역)</b>는 누구나 볼 수 있어요. <b>내선 번호부(프라이빗 영역)</b>는 사내에서만 통해요.",
        "같은 '총무팀'이라도 외부에서는 대표 번호, 내부에서는 내선 번호가 나오게 할 수 있어요.",
      ],
    },
    scene: {
      nodes: [
        { id: "reg", kind: "box", label: "도메인 등록 기관", x: 30, y: 40, w: 200, h: 46, color: "orange" },
        { id: "pub", kind: "zone", label: "퍼블릭 호스팅 영역 example.com", x: 280, y: 20, w: 490, h: 150, color: "green" },
        { id: "ns", kind: "box", label: "NS: ns-1.awsdns … (4개) · SOA", x: 300, y: 60, w: 450, h: 40, color: "green" },
        { id: "rec", kind: "box", label: "A app → ALB · MX · TXT", x: 300, y: 115, w: 450, h: 40, color: "green" },
        { id: "pri", kind: "zone", label: "프라이빗 호스팅 영역 internal.example.com", x: 280, y: 195, w: 490, h: 140, color: "purple" },
        { id: "prec", kind: "box", label: "db → RDS 엔드포인트 · api → 내부 ALB", x: 300, y: 235, w: 450, h: 40, color: "purple" },
        { id: "vpc", kind: "box", label: "연결된 VPC에서만 조회", x: 300, y: 285, w: 450, h: 38, color: "blue", hidden: true },
        { id: "sub", kind: "box", label: "서브도메인 위임: NS 레코드", x: 30, y: 150, w: 200, h: 60, color: "blue", hidden: true },
      ],
      links: [{ from: "reg", to: "ns" }],
    },
    steps: [
      { title: "호스팅 영역", text: "도메인 하나(예: example.com)의 <b>레코드를 담는 그릇</b>이에요. 만들면 <b>NS·SOA 레코드</b>가 자동으로 생겨요.",
        do: [{ hl: "pub ns" }] },
      { title: "위임", text: "도메인 등록 기관의 네임 서버 설정을 <b>호스팅 영역의 NS 4개</b>로 바꿔야 Route 53이 실제로 응답해요.",
        do: [{ move: { path: "reg ns", label: "NS 위임", color: "orange" } }] },
      { title: "퍼블릭 영역", text: "<b>인터넷 누구나</b> 조회하는 레코드예요. 웹·메일·인증서 확인용 레코드를 둬요.",
        do: [{ hl: "rec" }] },
      { title: "프라이빗 영역", text: "<b>연결한 VPC 안에서만</b> 조회돼요. DB·내부 API에 사람이 읽기 쉬운 내부 이름을 붙여요.",
        do: [{ show: "vpc" }, { hl: "pri prec vpc" }] },
      { title: "서브도메인 위임", text: "dev.example.com을 다른 계정의 영역에 맡기려면 부모 영역에 <b>NS 레코드</b>로 위임해요. 같은 이름을 퍼블릭·프라이빗에 두면 내부·외부 응답을 다르게 할 수도 있어요.",
        do: [{ show: "sub" }, { hl: "sub" }] },
    ],
    explain: [
      "<b>호스팅 영역(Hosted Zone)</b>은 특정 도메인과 그 하위 도메인의 DNS 레코드를 담는 컨테이너예요. 만들면 Route 53이 <b>네 개의 네임 서버</b>를 배정하고 NS 레코드와 SOA 레코드를 자동으로 만들어요. 도메인을 Route 53에서 등록하면 자동으로 연결되지만, 다른 등록 기관(お名前.com 등)에서 산 도메인이라면 그 등록 기관의 네임 서버 설정을 <b>호스팅 영역의 NS 네 개로 변경(위임)</b>해야 Route 53이 실제로 응답해요. 호스팅 영역마다 월 요금이 있어요.",
      "<b>퍼블릭 vs 프라이빗</b>: (1) <b>퍼블릭 호스팅 영역</b> — 인터넷에서 이 도메인 질의에 응답. 웹사이트, API, 메일(MX), SPF·DKIM(TXT·CNAME), 인증서 검증 레코드를 둬요. (2) <b>프라이빗 호스팅 영역</b> — 하나 이상의 <b>VPC와 연결</b>되고 그 VPC 안의 질의에만 응답(VPC의 enableDnsHostnames·enableDnsSupport 필요). db.internal.example.com → RDS 엔드포인트처럼 내부 자원에 의미 있는 이름을 붙이고, 다른 계정의 VPC와도 연결할 수 있어요. 같은 도메인을 퍼블릭과 프라이빗에 모두 두면 VPC 안에서는 프라이빗 응답이 우선하는 <b>split-horizon DNS</b>가 돼요.",
      "<b>운영 포인트</b>: (1) 서브도메인을 다른 팀·계정에 맡기려면 그 서브도메인용 호스팅 영역을 만들고 부모 영역에 NS 레코드로 위임, (2) 레코드는 Terraform·CloudFormation으로 코드 관리, (3) 호스팅 영역을 지우고 다시 만들면 NS가 바뀌므로 등록 기관 설정도 다시 해야 해요, (4) 도메인 하이재킹을 막기 위해 등록 잠금(transfer lock)과 DNSSEC 서명을 검토, (5) 사내망 DNS와 VPC DNS를 연결할 땐 Route 53 Resolver의 인바운드·아웃바운드 엔드포인트를 써요.",
    ],
    points: [
      "호스팅 영역 = 도메인의 <b>레코드 그릇</b>, NS 4개 + SOA 자동",
      "외부 등록 기관 도메인은 <b>NS 위임</b> 필요",
      "<b>퍼블릭</b>: 인터넷 응답 / <b>프라이빗</b>: 연결 VPC만",
      "<b>split-horizon</b>: 내부·외부 다른 응답",
      "서브도메인은 <b>NS 레코드로 위임</b>",
    ],
    practice: [
      { tag: "Django", text: "Django의 DB HOST에 RDS의 긴 엔드포인트 대신 프라이빗 호스팅 영역의 db.internal.example.com(CNAME → RDS 엔드포인트)을 쓰면, DB를 교체·복원할 때 레코드만 바꾸면 돼요. 앱 설정과 재배포가 필요 없어요." },
      { tag: "실무", text: "다른 등록 기관에서 산 도메인을 Route 53으로 옮길 때는 ① 호스팅 영역 생성 ② 기존 DNS의 레코드를 모두 복사 ③ TTL 확인 ④ 등록 기관의 NS 변경 순서로 하세요. 레코드 복사 전에 NS를 바꾸면 메일·사이트가 한동안 끊겨요." },
    ],
    tables: [{
      title: "퍼블릭 vs 프라이빗 호스팅 영역",
      head: ["", "퍼블릭", "프라이빗"],
      rows: [
        ["응답 대상", "인터넷 전체", "연결된 VPC 안"],
        ["필요 설정", "등록 기관 NS 위임", "VPC 연결 · DNS 속성 활성화"],
        ["용도", "웹 · API · 메일 · 인증서 검증", "DB · 내부 API · 서비스 이름"],
        ["다른 계정", "-", "VPC 연결 승인으로 공유"],
      ],
    }],
    terms: [
      ["호스팅 영역", "한 도메인의 DNS 레코드를 담는 컨테이너"],
      ["NS 위임", "도메인 응답을 특정 네임 서버에 맡기는 설정"],
      ["프라이빗 호스팅 영역", "연결된 VPC에서만 조회되는 DNS 영역"],
      ["split-horizon DNS", "내부와 외부에 다른 응답을 주는 구성"],
      ["Route 53 Resolver", "VPC의 DNS 리졸버와 사내 DNS 연동 기능"],
    ],
  },

  /* ---------- 7-3 상태 확인 ---------- */
  {
    id: "health-checks", file: "ch7/03-health-checks.html",
    title: "상태 확인 (Health Checks)",
    summary: "Route 53 상태 확인은 전 세계 여러 지점에서 엔드포인트를 주기적으로 점검하고, 결과를 장애 조치 라우팅·경보에 쓴다",
    analogy: {
      icon: "🩺", title: "여러 지역의 순찰대",
      text: [
        "가게가 열려 있는지 <b>여러 동네의 순찰대</b>가 수시로 확인해요. 한 동네 길이 막혀서 못 간 걸 '가게가 닫았다'로 착각하지 않게, <b>여러 곳의 보고를 종합</b>해요.",
        "닫혔다고 판단되면 안내소(DNS)는 <b>다른 지점</b>을 알려 줘요.",
      ],
    },
    scene: {
      nodes: [
        { id: "c1", kind: "box", label: "점검기: 미국", x: 30, y: 40, w: 160, h: 42, color: "blue" },
        { id: "c2", kind: "box", label: "점검기: 유럽", x: 30, y: 110, w: 160, h: 42, color: "blue" },
        { id: "c3", kind: "box", label: "점검기: 아시아", x: 30, y: 180, w: 160, h: 42, color: "blue" },
        { id: "ep", kind: "box", label: "엔드포인트 GET /health → 200", x: 260, y: 105, w: 260, h: 52, color: "green" },
        { id: "judge", kind: "box", label: "18% 넘게 정상 보고 → 정상", x: 570, y: 60, w: 200, h: 52, color: "purple", hidden: true },
        { id: "use1", kind: "box", label: "장애 조치 라우팅", x: 570, y: 150, w: 200, h: 44, color: "orange", hidden: true },
        { id: "use2", kind: "box", label: "CloudWatch 경보 → 알림", x: 570, y: 210, w: 200, h: 44, color: "red", hidden: true },
        { id: "kinds", kind: "box", label: "종류: 엔드포인트 · 계산된 · CloudWatch 경보 기반", x: 30, y: 280, w: 740, h: 44, color: "purple", hidden: true },
      ],
      links: [{ from: "c1", to: "ep" }, { from: "c2", to: "ep" }, { from: "c3", to: "ep" }],
    },
    steps: [
      { title: "엔드포인트 점검", text: "IP·도메인의 <b>HTTP·HTTPS·TCP</b> 응답을 <b>30초(또는 10초)</b>마다 확인해요. HTTP는 2xx·3xx면 성공, 응답 본문 문자열 검사도 가능해요.",
        do: [{ move: [{ path: "c1 ep", label: "GET", color: "blue" }, { path: "c3 ep", label: "GET", color: "blue", delay: 300 }] }] },
      { title: "여러 지점에서", text: "<b>여러 리전의 점검기</b>가 동시에 확인해요. 연속 실패 횟수(기본 3회)를 넘으면 실패로 봐요.",
        do: [{ hl: "c1 c2 c3" }] },
      { title: "종합 판정", text: "점검기의 <b>18% 넘게</b> 정상이라고 보고하면 정상으로 판정해요. 일부 경로 문제로 오판하지 않기 위해서예요.",
        do: [{ show: "judge" }, { hl: "judge" }] },
      { title: "활용", text: "판정 결과로 <b>장애 조치 라우팅</b>(7-4)을 하거나, CloudWatch 지표로 <b>경보·알림</b>을 보내요.",
        do: [{ show: "use1 use2" }, { hl: "use1 use2" }] },
      { title: "다른 종류", text: "여러 상태 확인을 AND·OR로 묶는 <b>계산된 상태 확인</b>, 프라이빗 자원용 <b>CloudWatch 경보 기반</b> 상태 확인도 있어요.",
        do: [{ show: "kinds" }, { hl: "kinds" }] },
    ],
    explain: [
      "<b>Route 53 상태 확인(Health Check)</b>은 자원의 상태를 독립적으로 감시하는 기능이에요. 세 종류가 있어요: (1) <b>엔드포인트 모니터링</b> — IP 주소나 도메인 이름의 HTTP·HTTPS·TCP 응답 확인. 요청 간격 30초(표준) 또는 10초(빠른, 추가 요금), 실패 임계값(연속 실패 횟수, 기본 3), HTTP(S)는 2xx·3xx 응답 시 성공이고 응답 본문 앞부분에서 특정 문자열을 찾는 <b>문자열 일치</b> 옵션도 있어요. (2) <b>계산된(calculated) 상태 확인</b> — 다른 상태 확인 여러 개의 결과를 'N개 이상 정상' 조건으로 묶음. (3) <b>CloudWatch 경보 기반</b> — 경보 상태를 그대로 상태로 사용.",
      "<b>판정 방식</b>: 엔드포인트 점검은 전 세계 여러 리전에 있는 점검기들이 각자 수행하고, <b>점검기의 18%를 넘는 수가 정상으로 보고하면 정상</b>으로 판정해요(특정 지역 네트워크 문제로 인한 오판 방지). 점검할 리전을 고를 수도 있어요. 대상의 보안 그룹·방화벽에서 <b>Route 53 점검기 IP 대역</b>을 허용해야 해요. 상태 확인 결과는 CloudWatch 지표(HealthCheckStatus)로 나와서 경보·SNS 알림을 걸 수 있어요.",
      "<b>프라이빗 자원 점검</b>: Route 53 점검기는 인터넷에서 접근하므로 VPC 안의 프라이빗 자원은 직접 점검할 수 없어요. 이럴 땐 CloudWatch 지표(예: 내부 ALB의 HealthyHostCount, 사용자 지정 지표)에 경보를 만들고 그 <b>경보 기반 상태 확인</b>을 써요. 상태 확인을 레코드에 연결하면 Route 53이 비정상 레코드를 응답에서 빼서 <b>장애 조치·다중 값·가중치</b> 라우팅이 작동해요. 별칭 레코드는 '대상 상태 평가(Evaluate Target Health)'로 ALB 자체의 상태를 따를 수도 있어요.",
    ],
    points: [
      "종류: <b>엔드포인트 · 계산된 · CloudWatch 경보 기반</b>",
      "HTTP·HTTPS·TCP, <b>30초/10초</b> 간격, 문자열 일치",
      "여러 리전 점검기 중 <b>18% 초과 정상 → 정상</b>",
      "대상 방화벽에 <b>점검기 IP 허용</b>",
      "결과 → <b>장애 조치 라우팅 · 경보</b>",
    ],
    practice: [
      { tag: "Django", text: "Route 53 상태 확인용 경로는 '/health'처럼 인증·리디렉션 없이 200을 주는 뷰로 만드세요. HTTPS 리디렉션(301)이나 로그인 페이지(302)도 성공으로 간주되므로, 문자열 일치로 'ok' 같은 본문을 확인하면 더 정확해요." },
      { tag: "AWS", text: "외부 모니터링 서비스를 따로 쓰지 않는 작은 서비스라면, 메인 도메인에 Route 53 상태 확인을 걸고 CloudWatch 경보 → SNS 메일만 연결해도 '전 세계에서 사이트가 안 열린다'는 상황을 바로 알 수 있어요." },
    ],
    tables: [{
      title: "상태 확인 종류",
      head: ["종류", "판정 근거", "적합한 대상"],
      rows: [
        ["엔드포인트", "HTTP·HTTPS·TCP 응답", "인터넷에 공개된 엔드포인트"],
        ["계산된", "다른 상태 확인 N개 이상 정상", "여러 구성 요소 종합"],
        ["CloudWatch 경보 기반", "경보 상태", "VPC 안 프라이빗 자원"],
      ],
    }],
    terms: [
      ["상태 확인", "엔드포인트 상태를 주기적으로 점검하는 Route 53 기능"],
      ["실패 임계값", "실패로 판정하기 위한 연속 실패 횟수"],
      ["문자열 일치", "응답 본문에 특정 문자열이 있는지 확인하는 옵션"],
      ["계산된 상태 확인", "여러 상태 확인 결과를 묶은 상태 확인"],
      ["Evaluate Target Health", "별칭 대상의 상태를 따르는 옵션"],
    ],
  },

  /* ---------- 7-4 라우팅 정책 ---------- */
  {
    id: "routing-policies", file: "ch7/04-routing-policies.html",
    title: "라우팅 정책",
    summary: "같은 이름에 대해 어떤 답을 줄지 정하는 규칙. 단순·가중치·지연 시간·장애 조치·지리적 위치·지리 근접·다중 값·IP 기반이 있다",
    analogy: {
      icon: "🧭", title: "콜센터 연결 규칙",
      text: [
        "대표 번호로 걸면 '<b>가까운 지역 센터</b>로', '<b>본사가 바쁘면 백업 센터</b>로', '<b>새 센터는 10%만</b>' 같은 규칙으로 연결해요.",
        "Route 53 라우팅 정책도 같은 이름(app.example.com)에 대해 <b>규칙에 따라 다른 주소</b>를 알려 줘요.",
      ],
    },
    scene: {
      nodes: [
        { id: "q", kind: "box", label: "app.example.com ?", x: 30, y: 150, w: 180, h: 50, color: "blue" },
        { id: "w", kind: "box", label: "가중치: v1 90% · v2 10%", x: 270, y: 20, w: 240, h: 42, color: "green" },
        { id: "lat", kind: "box", label: "지연 시간: 가장 빠른 리전", x: 270, y: 75, w: 240, h: 42, color: "orange" },
        { id: "fo", kind: "box", label: "장애 조치: 기본 ✖ → 보조", x: 270, y: 130, w: 240, h: 42, color: "red" },
        { id: "geo", kind: "box", label: "지리적 위치: 일본 → 도쿄", x: 270, y: 185, w: 240, h: 42, color: "purple" },
        { id: "mv", kind: "box", label: "다중 값: 정상 IP 최대 8개", x: 270, y: 240, w: 240, h: 42, color: "blue" },
        { id: "tok", kind: "box", label: "도쿄 ALB", x: 580, y: 60, w: 190, h: 46, color: "orange" },
        { id: "osa", kind: "box", label: "오사카 ALB (보조)", x: 580, y: 150, w: 190, h: 46, color: "orange" },
        { id: "oth", kind: "box", label: "단순 · 지리 근접 · IP 기반", x: 270, y: 295, w: 240, h: 40, color: "blue", hidden: true },
      ],
      links: [{ from: "q", to: "fo" }, { from: "fo", to: "tok" }, { from: "fo", to: "osa", dashed: true }],
    },
    steps: [
      { title: "가중치", text: "레코드마다 <b>가중치</b>를 줘서 비율대로 응답해요. 새 버전에 10%만 보내는 <b>카나리·블루그린</b> 전환에 써요.",
        do: [{ hl: "w" }] },
      { title: "지연 시간", text: "사용자에게서 <b>지연이 가장 낮은 AWS 리전</b>의 레코드를 응답해요. 다중 리전 서비스에 써요.",
        do: [{ hl: "lat" }] },
      { title: "장애 조치", text: "<b>기본</b> 레코드가 상태 확인에서 비정상이면 <b>보조</b> 레코드를 응답해요(액티브-패시브).",
        do: [{ hl: "fo" }, { move: { path: "q fo osa", label: "기본 장애 → 보조", color: "red" } }] },
      { title: "지리적 위치·다중 값", text: "<b>사용자 위치</b>(국가·대륙)로 응답을 고르거나(현지화·규제), 정상 IP 여러 개를 함께 주는 <b>다중 값</b> 응답을 써요.",
        do: [{ hl: "geo mv" }] },
      { title: "그 밖의 정책", text: "<b>단순</b>(기본, 상태 확인 없음), <b>지리 근접</b>(위치+편향값), <b>IP 기반</b>(사용자 IP 대역별)도 있어요.",
        do: [{ show: "oth" }, { hl: "oth" }] },
    ],
    explain: [
      "<b>라우팅 정책</b>은 Route 53이 질의에 어떤 레코드로 응답할지 정해요. (1) <b>단순(Simple)</b> — 레코드 하나(값 여러 개면 무작위 순서로 모두 반환), 상태 확인 연결 불가. (2) <b>가중치(Weighted)</b> — 같은 이름의 여러 레코드에 0~255 가중치를 주고 비율대로 응답. 새 버전 점진 배포, A/B 테스트, 리전 간 트래픽 분배에 써요. (3) <b>지연 시간(Latency)</b> — 사용자 네트워크에서 지연이 가장 낮은 AWS 리전의 레코드로 응답. (4) <b>장애 조치(Failover)</b> — 기본(Primary)과 보조(Secondary) 레코드, 기본이 상태 확인 실패면 보조로. 재해 복구의 기본 구성이에요.",
      "(5) <b>지리적 위치(Geolocation)</b> — 사용자의 위치(대륙·국가·미국 주)에 따라 응답. 현지어 콘텐츠, 라이선스·규제상 지역 제한에 써요. 일치하는 위치가 없을 때를 위한 <b>기본(Default)</b> 레코드를 꼭 둬요. (6) <b>지리 근접(Geoproximity)</b> — 자원 위치와 사용자 거리 기준, 편향(bias) 값으로 영역을 넓히거나 좁힘. (7) <b>다중 값 응답(Multivalue Answer)</b> — 상태 확인을 통과한 레코드 값을 최대 8개까지 응답(클라이언트 측 간이 분산, 로드 밸런서 대체는 아님). (8) <b>IP 기반</b> — 사용자 IP의 CIDR 대역별로 응답(ISP·사내망별 최적화).",
      "<b>설계 팁</b>: (1) 정책 대부분은 같은 이름의 여러 레코드에 <b>Set Identifier</b>로 구분해 만들어요, (2) 장애 조치·가중치·지연 시간 정책은 <b>상태 확인</b>과 함께 써야 의미가 있어요(별칭이면 Evaluate Target Health), (3) DNS 기반 전환은 리졸버·클라이언트 <b>캐시(TTL)</b> 때문에 즉시 반영되지 않으니 TTL을 짧게, (4) 정책을 중첩하려면 별칭 레코드로 다른 정책 레코드를 가리키거나 Traffic Flow(시각적 정책 편집기)를 써요. 예: 지연 시간 정책으로 리전을 고르고, 각 리전 안에서 장애 조치 정책을 적용.",
    ],
    points: [
      "<b>단순 · 가중치 · 지연 시간 · 장애 조치</b>",
      "<b>지리적 위치 · 지리 근접 · 다중 값 · IP 기반</b>",
      "가중치 = <b>카나리 배포</b>, 장애 조치 = <b>DR</b>",
      "지리적 위치는 <b>기본 레코드</b> 필수",
      "<b>상태 확인 + 짧은 TTL</b>과 함께",
    ],
    practice: [
      { tag: "Django", text: "새 버전 환경(블루그린)을 만들었다면 Route 53 가중치 레코드로 기존 ALB 95, 새 ALB 5에서 시작해 오류율을 보며 50 → 100으로 올리세요. 문제가 생기면 가중치를 0으로 돌리기만 하면 롤백돼요." },
      { tag: "AWS", text: "도쿄 리전을 기본, 오사카 리전의 정적 점검 페이지(S3+CloudFront)를 보조로 둔 장애 조치 레코드를 만들어 두면, 리전 장애 때 최소한 '점검 중' 안내를 자동으로 보여 줄 수 있어요." },
    ],
    tables: [{
      title: "라우팅 정책 비교",
      head: ["정책", "기준", "대표 용도"],
      rows: [
        ["단순", "레코드 하나", "기본 구성"],
        ["가중치", "비율", "카나리 · 블루그린"],
        ["지연 시간", "가장 낮은 지연 리전", "다중 리전 성능"],
        ["장애 조치", "상태 확인", "액티브-패시브 DR"],
        ["지리적 위치", "사용자 국가·대륙", "현지화 · 지역 제한"],
        ["지리 근접", "거리 + 편향", "지역 비중 조정"],
        ["다중 값", "정상 값 최대 8개", "간이 분산"],
        ["IP 기반", "사용자 IP 대역", "ISP·사내망별 최적화"],
      ],
    }],
    terms: [
      ["라우팅 정책", "Route 53이 응답할 레코드를 고르는 규칙"],
      ["가중치 라우팅", "비율에 따라 응답을 나누는 정책"],
      ["장애 조치 라우팅", "기본 장애 시 보조로 응답하는 정책"],
      ["Set Identifier", "같은 이름의 정책 레코드를 구분하는 식별자"],
      ["Traffic Flow", "라우팅 정책을 시각적으로 조합하는 기능"],
    ],
  },
];
