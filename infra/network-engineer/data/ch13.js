/* 챕터 13. 네트워크 자동화 */
window.BOOK.chapters.find((c) => c.id === "ch13").concepts = [
  /* ---------- 13-1 네트워크 자동화 ---------- */
  {
    id: "automation", file: "ch13/01-automation.html",
    title: "네트워크 자동화란",
    summary: "장비 100대에 SSH로 하나씩 접속해 타이핑하던 일을, 코드로 정의하고 검증해 한 번에 배포한다",
    analogy: {
      icon: "🍳", title: "손으로 만드는 요리 vs 레시피와 주방 기계",
      text: [
        "요리사가 매번 감으로 요리하면 맛이 조금씩 달라지고, 손님 100명이면 지쳐서 실수해요.",
        "<b>레시피(코드)</b>를 정해 두고 <b>주방 기계(자동화 도구)</b>가 똑같이 만들게 하면, 100인분도 같은 맛이에요. 레시피를 바꿀 땐 <b>먼저 시식(테스트)</b>하고 기록(Git)을 남겨요.",
      ],
    },
    scene: {
      nodes: [
        { id: "eng", icon: "👨‍💻", label: "엔지니어", x: 90, y: 175, size: 54 },
        { id: "s1", icon: "🔌", label: "SW-01", x: 640, y: 40, size: 40 },
        { id: "s2", icon: "🔌", label: "SW-02", x: 640, y: 120, size: 40 },
        { id: "s3", icon: "🔌", label: "SW-03", x: 640, y: 200, size: 40 },
        { id: "s4", icon: "🔌", label: "… SW-100", x: 640, y: 290, size: 40 },
        { id: "git", icon: "📚", label: "Git (설정 정의)", x: 260, y: 60, size: 46, hidden: true },
        { id: "ci", icon: "🧪", label: "CI 검증", x: 260, y: 290, size: 46, hidden: true },
        { id: "tool", icon: "🤖", label: "자동화 도구", x: 430, y: 175, size: 56, hidden: true },
      ],
      links: [
        { id: "m1", from: "eng", to: "s1", dashed: true }, { id: "m2", from: "eng", to: "s2", dashed: true },
        { id: "m3", from: "eng", to: "s3", dashed: true }, { id: "m4", from: "eng", to: "s4", dashed: true },
        { id: "g1", from: "eng", to: "git", hidden: true }, { id: "g2", from: "git", to: "tool", hidden: true }, { id: "g3", from: "ci", to: "tool", hidden: true },
        { id: "t1", from: "tool", to: "s1", hidden: true }, { id: "t2", from: "tool", to: "s2", hidden: true },
        { id: "t3", from: "tool", to: "s3", hidden: true }, { id: "t4", from: "tool", to: "s4", hidden: true },
      ],
    },
    steps: [
      { title: "수작업: 한 대씩 SSH로", text: "VLAN 하나 추가하려고 스위치 100대에 <b>하나씩 접속해서 같은 명령을 타이핑</b>해요. 몇 시간이 걸리고, 피곤해지면 오타가 나요.",
        do: [{ move: [{ path: "eng s1", label: "ssh", color: "gray" }, { path: "eng s2", label: "ssh", color: "gray", delay: 700 }, { path: "eng s3", label: "ssh", color: "gray", delay: 1400 }] }] },
      { title: "문제: 실수와 설정 불일치", text: "한 대에서 오타가 나면 장애로 이어지고, 시간이 지나면 장비마다 설정이 조금씩 달라져요(<b>설정 드리프트</b>). 누가 언제 무엇을 바꿨는지도 남지 않아요.",
        do: [{ move: { path: "eng s4", label: "vlan 1O0 ⚠️ 오타", color: "red" } }, { note: { id: "n1", x: 400, y: 20, text: "오타 · 드리프트 · 기록 없음", color: "red" } }] },
      { title: "설정을 코드로 정의", text: "\"어떤 장비에 어떤 VLAN이 있어야 한다\"를 <b>파일(YAML·템플릿)로 정의</b>하고 Git에 올려요. 변경은 Pull Request로 리뷰받아요. 이게 <b>소스 오브 트루스(Source of Truth)</b>예요.",
        do: [{ clearNotes: true }, { hide: "m1 m2 m3 m4" }, { show: "git g1" }, { move: { path: "eng git", label: "PR: vlan 100 추가", color: "purple" } }] },
      { title: "검증 후 한 번에 배포", text: "CI가 문법·정책을 <b>먼저 검증</b>하고, 자동화 도구(Ansible·Python 등)가 100대에 <b>동시에 같은 설정</b>을 넣어요. 결과도 자동으로 확인해요.",
        do: [{ show: "ci tool g2 g3 t1 t2 t3 t4" }, { hl: "tool" },
          { move: [{ path: "tool s1", label: "✓", color: "green" }, { path: "tool s2", label: "✓", color: "green" }, { path: "tool s3", label: "✓", color: "green" }, { path: "tool s4", label: "✓", color: "green" }] }] },
      { title: "자동화의 단계", text: "① 정보 수집(백업·인벤토리) → ② 반복 작업 스크립트 → ③ 템플릿·구성 관리 → ④ CI/CD 파이프라인 → ⑤ 의도 기반(원하는 상태만 선언). <b>읽기 전용 작업(백업·조회)부터</b> 시작하는 게 안전해요.",
        do: [{ note: { id: "n2", x: 400, y: 2, text: "조회·백업 → 스크립트 → 템플릿 → CI/CD", color: "blue" } }] },
    ],
    explain: [
      "<b>네트워크 자동화(Network Automation)</b>는 장비 설정·검증·운영을 사람이 CLI로 하나씩 하는 대신 <b>코드와 도구로 반복 가능하게</b> 만드는 것이에요. 목표는 ① 속도 ② 일관성(설정 드리프트 방지) ③ 실수 감소 ④ 변경 이력·감사 ⑤ 사람은 설계·판단에 집중.",
      "흐름은 개발의 DevOps와 같아서 <b>NetDevOps</b>라고도 불러요: 설정을 Git에 저장 → Pull Request 리뷰 → CI에서 문법·정책 검증(Batfish 등) → 스테이징 적용 → 운영 배포 → 자동 확인·롤백. 원하는 상태를 한곳(NetBox 같은 인벤토리·IPAM)에 정의하는 <b>Source of Truth</b>가 핵심이에요.",
      "도구 지도: 기초 체력(<b>Linux·셸·Python</b>) → 장비 접속 라이브러리(<b>Netmiko·NAPALM·Scrapli</b>) → 구성 관리(<b>Ansible</b>) → 인프라 프로비저닝(<b>Terraform</b>) → 모델 기반 인터페이스(<b>REST API·NETCONF·RESTCONF·YANG·gNMI</b>). 이 챕터에서 차례로 다뤄요.",
    ],
    points: [
      "자동화 = <b>속도 · 일관성 · 실수 감소 · 이력</b>",
      "설정을 <b>Git에 코드로</b>, 변경은 <b>PR 리뷰 + CI 검증</b> (NetDevOps)",
      "<b>Source of Truth</b>(NetBox 등)에 원하는 상태를 정의",
      "<b>읽기 작업(백업·조회)</b>부터 시작",
    ],
    practice: [
      { tag: "개발자 강점", text: "Git·PR·CI·테스트 문화는 이미 익숙하시죠. 네트워크 자동화는 그걸 네트워크 장비에 적용하는 것이라, 풀스택 개발자가 가장 빨리 성과를 낼 수 있는 분야예요. NetBox 자체도 Django로 만든 앱이에요." },
      { tag: "PM", text: "자동화 도입 제안서에는 '작업 시간 절감(시간 × 횟수 × 인건비)'과 '변경으로 인한 장애 감소'를 숫자로 넣으세요. 처음 대상은 매일 하는 반복 작업(설정 백업, 포트 상태 수집)이 설득하기 쉬워요." },
    ],
    tables: [{
      title: "수작업 vs 자동화",
      head: ["", "수작업 (CLI)", "자동화"],
      rows: [
        ["속도", "장비 수에 비례해 느려짐", "장비 수와 거의 무관"],
        ["일관성", "드리프트 발생", "같은 정의 → 같은 결과"],
        ["검증", "작업자 눈으로", "CI에서 사전 검증"],
        ["이력", "메모·기억", "Git 커밋·PR"],
        ["롤백", "기억에 의존", "이전 커밋으로 재배포"],
      ],
    }],
    terms: [
      ["NetDevOps", "DevOps 방식(코드·리뷰·CI/CD)을 네트워크 운영에 적용"],
      ["설정 드리프트", "장비 설정이 의도한 상태에서 조금씩 어긋나는 현상"],
      ["Source of Truth", "네트워크의 '원하는 상태'를 정의한 단일 기준 데이터"],
      ["NetBox", "Django 기반 오픈소스 IPAM·인벤토리 도구"],
    ],
  },

  /* ---------- 13-2 리눅스 & 셸 ---------- */
  {
    id: "linux-shell", file: "ch13/02-linux-shell.html",
    title: "네트워킹을 위한 리눅스와 셸 스크립트",
    summary: "자동화 서버도, 많은 네트워크 장비의 OS도 리눅스 기반이다. ip·ss·dig·curl과 반복을 줄이는 셸 스크립트",
    analogy: {
      icon: "🧰", title: "정비사의 공구함",
      text: [
        "자동차 정비사에게 공구함이 있듯, 네트워크 엔지니어에게는 <b>리눅스 명령어</b>가 공구예요. ip는 스패너, ss는 청진기, tcpdump는 내시경이에요.",
        "<b>셸 스크립트</b>는 자주 쓰는 공구 사용 순서를 적어 둔 <b>정비 매뉴얼</b>이에요. 매뉴얼대로 기계가 대신 돌려 줘요.",
      ],
    },
    scene: {
      nodes: [
        { id: "term", kind: "box", label: "$ ./check.sh hosts.txt", x: 40, y: 30, w: 250, h: 40, color: "gray" },
        { id: "lx", icon: "🐧", label: "자동화 서버 (Linux)", x: 165, y: 190, size: 58 },
        { id: "h1", icon: "🖥️", label: "web-01", x: 560, y: 60, size: 42 },
        { id: "h2", icon: "🖥️", label: "web-02", x: 560, y: 175, size: 42 },
        { id: "h3", icon: "🗄️", label: "db-01", x: 560, y: 290, size: 42 },
        { id: "out", kind: "box", label: "web-01 OK · web-02 OK · db-01 NG", x: 250, y: 320, w: 280, h: 34, color: "orange", hidden: true },
      ],
      links: [{ from: "lx", to: "h1", dashed: true }, { from: "lx", to: "h2", dashed: true }, { from: "lx", to: "h3", dashed: true }],
    },
    steps: [
      { title: "ip: 인터페이스와 라우팅", text: "<code>ip a</code>로 IP 주소, <code>ip r</code>로 라우팅 테이블, <code>ip neigh</code>로 ARP 테이블을 봐요. 예전 ifconfig·route·arp를 대체한 명령이에요.",
        do: [{ hl: "lx" }] },
      { title: "ss: 누가 어떤 포트를 쓰나", text: "<code>ss -tlnp</code>로 대기 중인 TCP 포트와 프로세스를 봐요. \"Gunicorn이 8000번을 정말 열었나?\", \"127.0.0.1에만 열렸나?\"를 바로 확인해요(netstat 대체).",
        do: [{ note: { id: "n1", x: 165, y: 105, text: "LISTEN 0.0.0.0:8000 gunicorn", color: "blue" } }] },
      { title: "dig·curl·tcpdump: 층별 확인", text: "DNS는 <code>dig</code>, HTTP는 <code>curl -v</code>, 패킷은 <code>tcpdump</code>로 봐요. 층별로 하나씩 확인하는 트러블슈팅 순서는 챕터 14에서 자세히 다뤄요.",
        do: [{ clearNotes: true }, { move: { path: "lx h2", label: "curl -v :443", color: "blue" } }] },
      { title: "셸 스크립트로 반복 제거", text: "서버 목록 파일을 읽어 <code>for</code> 문으로 하나씩 ping·포트 확인을 하고, 결과를 모아 출력해요. 한 번 만들면 매일 같은 점검을 몇 초에 끝내요.",
        do: [{ hl: "term" }, { move: [{ path: "lx h1", label: "ping", color: "green" }, { path: "lx h2", label: "ping", color: "green", delay: 300 }, { path: "lx h3", label: "ping ✕", color: "red", delay: 600 }] }] },
      { title: "결과를 모아 보고", text: "실패한 장비만 골라 Slack·메일로 알리거나 cron으로 매일 돌려요. 셸은 짧은 작업에, 로직이 복잡해지면 Python으로 옮기는 게 좋아요.",
        do: [{ show: "out" }, { hl: "out" }] },
    ],
    explain: [
      "<b>네트워킹을 위한 리눅스(Linux for Networking)</b>: 자동화 서버·컨테이너 호스트는 물론, Cisco NX-OS·Arista EOS·Cumulus·SONiC 같은 네트워크 OS도 리눅스 기반이에요. 핵심 명령: <code>ip addr/route/link/neigh</code>, <code>ss</code>, <code>ping</code>, <code>traceroute/mtr</code>, <code>dig</code>, <code>curl</code>, <code>tcpdump</code>, <code>nc</code>(포트 확인), <code>iptables/nftables</code>(방화벽), <code>/etc/resolv.conf</code>·<code>/etc/hosts</code>(이름 해석). 네트워크 네임스페이스(<code>ip netns</code>)는 Docker 네트워크의 기반이에요.",
      "<b>셸과 스크립트(Shell & Scripting)</b>: Bash로 명령을 묶어 자동화해요. 필수 요소: 변수·<code>for</code>/<code>while</code> 반복·<code>if</code> 조건·종료 코드(<code>$?</code>, 0이면 성공)·파이프(<code>|</code>)와 <code>grep</code>/<code>awk</code>/<code>sed</code>·<code>cron</code> 예약 실행. 안전한 스크립트의 첫 줄은 <code>set -euo pipefail</code>(에러 시 중단)예요.",
      "언제 무엇을 쓸까: 명령 몇 개를 순서대로 → 셸 / 데이터 구조·에러 처리·장비 API·병렬 처리 → Python / 여러 장비의 설정 상태 관리 → Ansible. 셸 스크립트도 Git으로 관리하고 ShellCheck로 검사하세요.",
    ],
    points: [
      "<b>ip</b>(주소·경로·ARP), <b>ss</b>(포트), <b>dig</b>(DNS), <b>curl</b>(HTTP), <b>tcpdump</b>(패킷)",
      "네트워크 OS와 Docker 네트워크도 <b>리눅스 기반</b>",
      "셸 = 반복 제거, 첫 줄은 <b>set -euo pipefail</b>",
      "복잡해지면 <b>Python</b>, 상태 관리는 <b>Ansible</b>로",
    ],
    practice: [
      { tag: "셸 예시", text: "<code>while read h; do nc -z -w2 \"$h\" 443 && echo \"$h OK\" || echo \"$h NG\"; done &lt; hosts.txt</code> 한 줄이면 서버 목록의 443 포트를 한꺼번에 점검할 수 있어요." },
      { tag: "Docker", text: "컨테이너 안에서 네트워크가 이상하면 <code>docker run --rm -it --network container:대상 nicolaka/netshoot</code>로 같은 네트워크 네임스페이스에 들어가 ip·ss·dig·tcpdump를 그대로 쓸 수 있어요." },
    ],
    tables: [{
      title: "예전 명령 vs 현재 명령",
      head: ["확인할 것", "예전 (net-tools)", "현재 (iproute2 등)"],
      rows: [
        ["IP 주소", "ifconfig", "ip addr (ip a)"],
        ["라우팅", "route -n", "ip route (ip r)"],
        ["ARP 테이블", "arp -n", "ip neigh"],
        ["포트·연결", "netstat -tlnp", "ss -tlnp"],
        ["DNS 조회", "nslookup", "dig (+short)"],
      ],
    }],
    terms: [
      ["iproute2", "ip·ss 등을 포함한 현대 리눅스 네트워크 도구 모음"],
      ["종료 코드", "명령의 성공(0)·실패(0 이외)를 나타내는 값"],
      ["cron", "정해진 시간에 명령을 자동 실행하는 리눅스 스케줄러"],
      ["네트워크 네임스페이스", "네트워크 스택을 격리하는 리눅스 기능 (컨테이너의 기반)"],
    ],
  },

  /* ---------- 13-3 Python · Netmiko · NAPALM ---------- */
  {
    id: "python-net", file: "ch13/03-python-net.html",
    title: "Python 네트워크 자동화 (Netmiko · NAPALM)",
    summary: "Netmiko는 'SSH로 대신 타이핑해 주는 로봇', NAPALM은 '제조사가 달라도 같은 함수로 묻고 바꾸는 통역사'",
    analogy: {
      icon: "🗣️", title: "대신 말해 주는 비서와 통역사",
      text: [
        "<b>Netmiko</b>는 <b>비서</b>예요. 내가 적어 준 명령을 장비에 그대로 입력하고, 화면에 나온 글자를 받아 와요. 장비 말(제조사 CLI)은 내가 알아야 해요.",
        "<b>NAPALM</b>은 <b>통역사</b>예요. \"인터페이스 목록 알려 줘\"라고 한국어로 물으면 Cisco든 Juniper든 알아서 물어보고, <b>같은 형식(딕셔너리)</b>으로 정리해 줘요.",
      ],
    },
    scene: {
      nodes: [
        { id: "py", icon: "🐍", label: "Python 스크립트", x: 100, y: 175, size: 58 },
        { id: "nm", kind: "box", label: "Netmiko: send_command(\"show ip int brief\")", x: 210, y: 25, w: 360, h: 36, color: "blue" },
        { id: "na", kind: "box", label: "NAPALM: get_interfaces() → dict", x: 230, y: 300, w: 300, h: 36, color: "green", hidden: true },
        { id: "cs", icon: "🔀", label: "Cisco IOS", x: 660, y: 70, size: 46 },
        { id: "jn", icon: "🔀", label: "Juniper Junos", x: 660, y: 175, size: 46 },
        { id: "ar", icon: "🔀", label: "Arista EOS", x: 660, y: 280, size: 46 },
      ],
      links: [{ id: "l1", from: "py", to: "cs" }, { id: "l2", from: "py", to: "jn" }, { id: "l3", from: "py", to: "ar" }],
    },
    steps: [
      { title: "Netmiko: SSH 접속을 대신", text: "Netmiko는 SSH 라이브러리(Paramiko) 위에서 <b>로그인·enable·페이징 끄기·프롬프트 대기</b> 같은 귀찮은 일을 처리해 줘요. 우리는 명령만 보내면 돼요.",
        do: [{ hl: "nm" }, { move: { path: "py cs", label: "show ip int brief", color: "blue" } }] },
      { title: "결과는 '텍스트'", text: "돌아오는 건 사람이 읽는 <b>화면 텍스트</b>예요. 데이터로 쓰려면 정규식이나 <b>TextFSM·TTP</b> 템플릿으로 파싱해야 하고(<code>use_textfsm=True</code>), 제조사마다 명령·출력이 달라요.",
        do: [{ move: { path: "cs py", label: "텍스트 표", color: "gray" } }, { note: { id: "n1", x: 380, y: 120, text: "Gi0/1  10.0.0.1  up  up …", color: "gray" } }] },
      { title: "설정 변경도 가능", text: "<code>send_config_set([\"vlan 100\", \"name WEB\"])</code>로 설정 모드 명령을 넣고 <code>save_config()</code>로 저장해요. 여러 장비는 ThreadPool로 병렬 처리해요.",
        do: [{ clearNotes: true }, { move: [{ path: "py cs", label: "vlan 100", color: "blue" }, { path: "py jn", label: "set vlans …", color: "blue" }, { path: "py ar", label: "vlan 100", color: "blue" }] }] },
      { title: "NAPALM: 제조사 공통 함수", text: "NAPALM은 <code>get_facts()</code>, <code>get_interfaces()</code>, <code>get_bgp_neighbors()</code> 같은 <b>공통 함수</b>를 제공하고, 제조사가 달라도 <b>같은 구조의 딕셔너리</b>로 돌려줘요.",
        do: [{ hide: "nm" }, { show: "na" }, { hl: "na" }, { move: [{ path: "cs py", label: "dict", color: "green" }, { path: "jn py", label: "dict", color: "green" }, { path: "ar py", label: "dict", color: "green" }] }] },
      { title: "NAPALM의 안전한 변경", text: "<code>load_merge_candidate()</code>로 후보 설정을 올리고 → <code>compare_config()</code>로 <b>차이(diff)를 먼저 확인</b> → <code>commit_config()</code> 또는 <code>discard_config()</code>. 문제가 있으면 <code>rollback()</code>. Git의 diff·commit과 같은 흐름이에요.",
        do: [{ note: { id: "n2", x: 360, y: 240, text: "load → compare(diff) → commit / rollback", color: "green" } }] },
    ],
    explain: [
      "<b>Python for Networking</b>: 네트워크 자동화의 표준 언어예요. 꼭 알아 둘 것: 리스트·딕셔너리, 예외 처리, 파일·YAML·JSON 다루기, <b>Jinja2 템플릿</b>(설정 생성), <b>requests</b>(REST API), <b>ipaddress</b> 모듈(서브넷 계산), 병렬 처리(concurrent.futures·asyncio), 가상환경. 장비 접속은 Netmiko·NAPALM·Scrapli, 여러 장비 오케스트레이션은 <b>Nornir</b>를 많이 써요.",
      "<b>Netmiko</b>: Paramiko 기반의 멀티벤더 SSH 라이브러리(Kirk Byers 개발). <code>ConnectHandler(device_type=\"cisco_ios\", host=…, username=…, password=…)</code>로 접속하고 <code>send_command()</code>(조회)·<code>send_config_set()</code>(설정)을 써요. 화면 기반이라 거의 모든 장비에서 동작하지만, 결과가 텍스트라서 파싱이 필요해요(TextFSM·ntc-templates).",
      "<b>NAPALM</b>(Network Automation and Programmability Abstraction Layer with Multivendor support): 제조사별 드라이버(ios, iosxr, nxos, eos, junos …)로 <b>공통 getter</b>와 <b>설정 교체·병합·비교·커밋·롤백</b>을 제공해요. 내부적으로는 SSH·NETCONF·eAPI 등 장비에 맞는 방법을 써요. Ansible·Nornir·SaltStack에서도 NAPALM을 플러그인으로 불러 써요.",
    ],
    points: [
      "<b>Netmiko</b> = SSH 접속·명령 입력 자동화, 결과는 <b>텍스트</b>",
      "텍스트 파싱은 <b>TextFSM / ntc-templates</b>",
      "<b>NAPALM</b> = 멀티벤더 <b>공통 함수</b>, 결과는 <b>딕셔너리</b>",
      "NAPALM 변경: <b>load → compare → commit / rollback</b>",
    ],
    practice: [
      { tag: "Python", text: "<code>from netmiko import ConnectHandler</code> → <code>with ConnectHandler(**dev) as c: out = c.send_command(\"show version\", use_textfsm=True)</code>. 비밀번호는 코드에 쓰지 말고 환경 변수나 Vault에서 읽으세요(Django의 SECRET_KEY 관리와 같은 원칙)." },
      { tag: "Django", text: "NAPALM으로 수집한 get_facts()·get_interfaces() 결과를 Django 모델에 저장하고 Celery로 주기 실행하면, 간단한 사내 네트워크 인벤토리·모니터링 대시보드를 만들 수 있어요." },
    ],
    tables: [{
      title: "Netmiko vs NAPALM",
      head: ["", "Netmiko", "NAPALM"],
      rows: [
        ["추상화 수준", "낮음 (CLI 그대로)", "높음 (공통 함수)"],
        ["결과 형식", "텍스트 (파싱 필요)", "구조화된 딕셔너리"],
        ["지원 범위", "매우 많은 장비 (SSH만 되면)", "주요 벤더 드라이버"],
        ["설정 변경", "명령 나열 입력", "후보 설정 → diff → 커밋·롤백"],
        ["적합한 용도", "임의 명령, 구형·특수 장비", "멀티벤더 조회, 안전한 변경"],
      ],
    }],
    terms: [
      ["Netmiko", "네트워크 장비용 SSH 자동화 Python 라이브러리"],
      ["NAPALM", "멀티벤더 공통 API를 제공하는 Python 라이브러리"],
      ["TextFSM", "CLI 텍스트 출력을 표 형태 데이터로 파싱하는 템플릿 엔진"],
      ["Jinja2", "변수로 설정 파일을 생성하는 템플릿 엔진 (Django 템플릿과 비슷)"],
      ["Nornir", "여러 장비에 병렬로 작업을 실행하는 Python 자동화 프레임워크"],
    ],
  },

  /* ---------- 13-4 Ansible ---------- */
  {
    id: "ansible", file: "ch13/04-ansible.html",
    title: "Ansible",
    summary: "에이전트 없이 SSH로, YAML 플레이북에 '원하는 상태'를 적으면 여러 장비에 같은 결과를 만든다",
    analogy: {
      icon: "📋", title: "체크리스트를 든 현장 감독",
      text: [
        "감독(Ansible)이 <b>체크리스트(플레이북)</b>를 들고 공사 현장(장비)을 돌아요. \"VLAN 100이 있는가? 없으면 만든다. 있으면 넘어간다.\"",
        "같은 체크리스트로 몇 번을 돌아도 결과가 같아요(<b>멱등성</b>). 현장에 상주 직원(에이전트)을 둘 필요도 없어요.",
      ],
    },
    scene: {
      nodes: [
        { id: "inv", kind: "box", label: "인벤토리: [access] sw01 sw02 sw03", x: 30, y: 25, w: 290, h: 36, color: "gray" },
        { id: "pb", kind: "box", label: "플레이북: vlan 100 present", x: 30, y: 300, w: 240, h: 36, color: "purple" },
        { id: "an", icon: "🅰️", label: "Ansible 컨트롤 노드", x: 175, y: 170, size: 58 },
        { id: "s1", icon: "🔌", label: "sw01", x: 620, y: 60, size: 44, sub: "VLAN 100 없음" },
        { id: "s2", icon: "🔌", label: "sw02", x: 620, y: 175, size: 44, sub: "VLAN 100 있음" },
        { id: "s3", icon: "🔌", label: "sw03", x: 620, y: 290, size: 44, sub: "VLAN 100 없음" },
      ],
      links: [{ from: "an", to: "s1", dashed: true }, { from: "an", to: "s2", dashed: true }, { from: "an", to: "s3", dashed: true }],
    },
    steps: [
      { title: "인벤토리: 대상 목록", text: "어떤 장비에 작업할지 <b>인벤토리</b> 파일에 그룹으로 적어요(access, core …). 그룹별 변수(group_vars)도 둘 수 있어요.",
        do: [{ hl: "inv" }] },
      { title: "플레이북: 원하는 상태", text: "<b>플레이북</b>(YAML)에 '무엇을 할지'가 아니라 <b>'어떤 상태여야 하는지'</b>를 적어요. 예: <code>cisco.ios.ios_vlans</code> 모듈로 VLAN 100이 present(존재)해야 한다.",
        do: [{ hl: "pb" }] },
      { title: "에이전트 없이 SSH로 실행", text: "<code>ansible-playbook vlan.yml</code>을 실행하면 컨트롤 노드가 <b>SSH(또는 API)</b>로 각 장비에 접속해요. 장비에 따로 설치할 프로그램(에이전트)이 없어요.",
        do: [{ move: [{ path: "an s1", label: "SSH", color: "purple" }, { path: "an s2", label: "SSH", color: "purple" }, { path: "an s3", label: "SSH", color: "purple" }] }] },
      { title: "멱등성: 필요한 곳만 바꾼다", text: "sw01·sw03은 VLAN이 없으니 <b>changed</b>, sw02는 이미 있으니 <b>ok</b>(아무것도 안 함). 플레이북을 다시 돌려도 이제 모두 ok예요.",
        do: [{ sub: { s1: "changed ✏️", s2: "ok ✓", s3: "changed ✏️" } }, { note: { id: "n1", x: 330, y: 228, text: "PLAY RECAP: ok=3 changed=2", color: "green" } }] },
      { title: "--check와 --diff", text: "운영에 넣기 전에 <code>--check --diff</code>로 <b>무엇이 바뀔지 미리 확인</b>(드라이런)해요. 설정 템플릿은 <b>Jinja2</b>로 만들고, 비밀번호는 <b>Ansible Vault</b>로 암호화해요.",
        do: [{ clearNotes: true }, { note: { id: "n2", x: 330, y: 228, text: "--check --diff = 드라이런", color: "blue" } }] },
    ],
    explain: [
      "<b>Ansible</b>은 Red Hat이 관리하는 오픈소스 구성 관리·자동화 도구예요. 특징: ① <b>에이전트리스</b>(SSH·WinRM·API로 접속, 대상에 설치 불필요) ② <b>YAML 플레이북</b>(읽기 쉬움) ③ <b>멱등성</b>(원하는 상태와 다를 때만 변경) ④ 방대한 <b>모듈·컬렉션</b>(cisco.ios, arista.eos, junipernetworks.junos, amazon.aws …).",
      "구성 요소: <b>인벤토리</b>(대상 호스트·그룹·변수), <b>플레이북</b>(play = 대상 + task 목록), <b>모듈</b>(실제 작업 단위), <b>롤</b>(재사용 묶음), <b>변수·Jinja2 템플릿</b>, <b>핸들러</b>(변경 시에만 실행), <b>Vault</b>(비밀 암호화). 네트워크 장비는 Python을 실행할 수 없으니 <code>ansible_connection: network_cli</code>(SSH CLI)·<code>netconf</code>·<code>httpapi</code>로 컨트롤 노드에서 모듈이 실행돼요.",
      "네트워크 모듈은 <code>*_command</code>(임의 명령), <code>*_config</code>(설정 줄 단위), 그리고 <b>리소스 모듈</b>(<code>ios_vlans</code>, <code>ios_interfaces</code>, <code>ios_bgp_global</code> …, state: merged/replaced/overridden/deleted/gathered)이 있어요. 리소스 모듈이 멱등성과 구조화 데이터 면에서 가장 좋아요. 대규모 운영은 웹 UI·권한·스케줄을 주는 <b>AWX / Ansible Automation Platform</b>을 써요.",
    ],
    points: [
      "Ansible = <b>에이전트리스 + YAML + 멱등성</b>",
      "<b>인벤토리</b>(대상) + <b>플레이북</b>(원하는 상태) + <b>모듈</b>(작업)",
      "결과: <b>ok</b>(이미 같음) / <b>changed</b>(변경함)",
      "<b>--check --diff</b>로 드라이런, 비밀은 <b>Vault</b>",
    ],
    practice: [
      { tag: "Django 배포", text: "Ansible은 네트워크 장비뿐 아니라 서버 설정에도 많이 써요. EC2에 Nginx·Gunicorn·systemd 설정을 깔고 Django를 배포하는 플레이북을 만들어 두면, 새 서버를 몇 분 만에 같은 상태로 만들 수 있어요." },
      { tag: "YAML 예시", text: "<code>- hosts: access</code> / <code>  gather_facts: false</code> / <code>  tasks:</code> / <code>    - cisco.ios.ios_vlans: { config: [{ vlan_id: 100, name: WEB }], state: merged }</code>" },
    ],
    tables: [{
      title: "Ansible 주요 용어",
      head: ["용어", "의미", "개발 비유"],
      rows: [
        ["인벤토리", "작업 대상 장비 목록·그룹", "배포 대상 서버 목록"],
        ["플레이북", "대상 + 작업 목록(YAML)", "배포 스크립트"],
        ["모듈", "실제 작업 단위", "함수"],
        ["롤", "재사용 가능한 작업 묶음", "라이브러리·패키지"],
        ["핸들러", "변경됐을 때만 실행", "이벤트 리스너"],
        ["Vault", "비밀 값 암호화", "Secrets Manager"],
      ],
    }],
    terms: [
      ["에이전트리스", "대상에 별도 프로그램을 설치하지 않는 방식"],
      ["멱등성", "몇 번 실행해도 결과가 같은 성질"],
      ["플레이북", "Ansible 작업을 정의한 YAML 파일"],
      ["리소스 모듈", "장비 기능 단위로 상태를 선언하는 네트워크 모듈"],
      ["AWX", "Ansible의 웹 UI·API·권한 관리 플랫폼 (오픈소스)"],
    ],
  },

  /* ---------- 13-5 IaC & Terraform ---------- */
  {
    id: "terraform", file: "ch13/05-terraform.html",
    title: "Infrastructure as Code와 Terraform",
    summary: "인프라를 코드로 선언하고 버전 관리한다. Terraform은 '현재 상태'와 '원하는 상태'를 비교해 차이만 만든다",
    analogy: {
      icon: "🏛️", title: "건축 설계도",
      text: [
        "건물을 말로 설명하며 짓지 않아요. <b>설계도(코드)</b>를 그리고, 그 설계도로 몇 번이고 <b>같은 건물</b>을 지어요. 설계도를 고치면 바뀐 부분만 공사해요.",
        "Terraform은 설계도와 실제 건물을 비교해서 \"<b>창문 2개 추가, 문 1개 제거</b>\"라는 <b>공사 계획서(plan)</b>를 먼저 보여 줘요.",
      ],
    },
    scene: {
      nodes: [
        { id: "code", kind: "box", label: "main.tf: VPC + 서브넷 3개 + SG", x: 30, y: 30, w: 260, h: 38, color: "purple" },
        { id: "tf", icon: "🟪", label: "terraform", x: 160, y: 185, size: 58 },
        { id: "state", kind: "box", label: "상태 파일 (tfstate, S3)", x: 40, y: 295, w: 230, h: 36, color: "gray" },
        { id: "plan", kind: "box", label: "plan: + 1 추가, ~ 1 변경, - 0 삭제", x: 330, y: 160, w: 270, h: 40, color: "orange", hidden: true },
        { id: "aws", icon: "☁️", label: "AWS (실제 인프라)", x: 690, y: 185, size: 58 },
      ],
      links: [{ from: "code", to: "tf" }, { from: "state", to: "tf" }, { id: "ap", from: "tf", to: "aws" }],
    },
    steps: [
      { title: "선언형 코드 작성", text: "HCL로 <b>원하는 최종 상태</b>를 적어요. \"VPC를 만들어라\"가 아니라 \"<b>이런 VPC가 있어야 한다</b>\"예요. 순서·의존 관계는 Terraform이 알아서 계산해요.",
        do: [{ hl: "code" }] },
      { title: "terraform plan: 차이 계산", text: "코드(원하는 상태)와 <b>상태 파일</b>(Terraform이 기억하는 현재 상태)·실제 클라우드를 비교해 <b>무엇을 추가·변경·삭제할지</b> 보여 줘요. 실제 변경은 아직 없어요.",
        do: [{ show: "plan" }, { hl: "plan state" }, { move: { path: "tf aws", label: "현재 상태 조회", color: "gray" } }] },
      { title: "terraform apply: 차이만 반영", text: "plan을 리뷰하고 <b>apply</b>하면 클라우드 API를 호출해 <b>차이만</b> 반영하고, 상태 파일을 갱신해요. 같은 코드로 다시 apply하면 'No changes'예요.",
        do: [{ move: { path: "tf aws", label: "API 호출", color: "purple" } }] },
      { title: "상태 파일은 공유·잠금", text: "팀에서 쓸 땐 상태 파일을 <b>원격 백엔드</b>(S3 + 잠금)에 두어 두 사람이 동시에 apply하지 못하게 해요. 상태 파일에는 비밀 값이 들어갈 수 있어 암호화가 필수예요.",
        do: [{ hl: "state" }] },
      { title: "드리프트 감지", text: "누군가 콘솔에서 보안 그룹을 손으로 바꾸면, 다음 plan에서 <b>코드와 다르다(드리프트)</b>고 알려 줘요. 원칙은 '<b>콘솔에서 고치지 말고 코드로</b>'예요.",
        do: [{ note: { id: "n1", x: 465, y: 240, text: "콘솔 수동 변경 → plan에서 드리프트 표시", color: "red" } }] },
    ],
    explain: [
      "<b>IaC(Infrastructure as Code)</b>는 서버·네트워크·클라우드 리소스를 <b>코드 파일로 정의하고 버전 관리</b>하는 방식이에요. 장점: 재현성(같은 환경을 몇 번이고), 리뷰·이력(Git), 자동화(CI/CD), 문서화(코드가 곧 문서). 방식은 <b>선언형</b>(원하는 상태를 적음: Terraform, CloudFormation)과 <b>명령형</b>(순서대로 할 일을 적음: 셸 스크립트)으로 나뉘어요.",
      "<b>Terraform</b>(HashiCorp, 오픈소스 포크는 OpenTofu)은 가장 널리 쓰이는 선언형 IaC 도구예요. <b>프로바이더</b>(aws, azurerm, google, 그리고 Cisco ACI·Palo Alto·Fortinet·NetBox 같은 네트워크 프로바이더)로 여러 플랫폼을 같은 문법으로 다뤄요. 흐름: <code>init</code> → <code>plan</code> → <code>apply</code> (→ <code>destroy</code>). <b>모듈</b>로 재사용하고, <b>tfstate</b>로 현재 상태를 추적해요.",
      "<b>Ansible과의 차이</b>: Terraform은 리소스를 <b>만들고 지우는 프로비저닝</b>(VPC, 서브넷, 로드밸런서)에 강하고, Ansible은 만들어진 장비·서버 <b>안의 설정 관리</b>(VLAN, 패키지, 설정 파일)에 강해요. 실무에서는 'Terraform으로 인프라 생성 → Ansible로 설정'처럼 함께 써요.",
    ],
    points: [
      "IaC = 인프라를 <b>코드로 정의 + Git 관리</b>",
      "Terraform = <b>선언형</b>, <b>plan(차이 확인) → apply(차이만 반영)</b>",
      "<b>tfstate</b>는 원격 백엔드 + 잠금 + 암호화",
      "Terraform = <b>프로비저닝</b>, Ansible = <b>구성 관리</b>",
    ],
    practice: [
      { tag: "AWS", text: "AMSWeT 인프라를 Terraform으로 옮긴다면: VPC 모듈 → 보안 그룹 → RDS → ECS/ALB 순서로 작게 시작하고, 기존 리소스는 <code>terraform import</code>(또는 import 블록)로 코드에 편입하세요. 처음부터 전부 다시 만들 필요는 없어요." },
      { tag: "CI/CD", text: "GitHub Actions에서 PR마다 terraform plan 결과를 코멘트로 달고, main 머지 시 apply하는 파이프라인이 표준이에요. AWS 자격 증명은 장기 키 대신 OIDC 역할 연동으로 받으세요." },
    ],
    tables: [{
      title: "Terraform vs Ansible",
      head: ["", "Terraform", "Ansible"],
      rows: [
        ["주 용도", "인프라 생성·삭제 (프로비저닝)", "설정 관리·배포"],
        ["방식", "선언형", "절차형 + 선언형 모듈"],
        ["상태 관리", "tfstate 파일로 추적", "상태 파일 없음 (매번 확인)"],
        ["언어", "HCL", "YAML"],
        ["예시", "VPC·서브넷·LB·DNS 레코드", "VLAN·ACL·패키지·설정 파일"],
      ],
    }, {
      title: "IaC 도구 비교",
      head: ["도구", "범위", "특징"],
      rows: [
        ["Terraform / OpenTofu", "멀티 클라우드·네트워크", "프로바이더 생태계, tfstate"],
        ["CloudFormation", "AWS 전용", "AWS 관리형, 상태 관리 불필요"],
        ["AWS CDK / Pulumi", "클라우드", "Python·TypeScript로 작성"],
        ["Bicep", "Azure 전용", "ARM 템플릿의 간결한 문법"],
      ],
    }],
    terms: [
      ["IaC", "Infrastructure as Code. 인프라를 코드로 정의·관리"],
      ["선언형", "최종 상태를 적으면 도구가 방법을 결정하는 방식"],
      ["프로바이더", "Terraform이 특정 플랫폼 API를 다루는 플러그인"],
      ["tfstate", "Terraform이 관리하는 리소스의 현재 상태 파일"],
      ["드리프트", "코드와 실제 인프라가 달라진 상태"],
    ],
  },

  /* ---------- 13-6 네트워크 API ---------- */
  {
    id: "apis", file: "ch13/06-apis.html",
    title: "네트워크 API (화면 긁기에서 API로)",
    summary: "사람용 CLI 화면을 파싱하던 시대에서, 기계용 API로 구조화된 데이터를 주고받는 시대로",
    analogy: {
      icon: "🧾", title: "영수증 사진 vs 회계 시스템 연동",
      text: [
        "CLI 자동화는 <b>영수증 사진을 찍어 글자를 읽어 내는 것</b>과 같아요. 가게마다 영수증 모양이 달라 읽는 규칙을 매번 새로 짜야 하고, 모양이 바뀌면 깨져요.",
        "API는 가게 POS와 <b>회계 시스템을 직접 연동</b>하는 거예요. 날짜·금액·품목이 정해진 칸에 담겨 그대로 들어와요.",
      ],
    },
    scene: {
      nodes: [
        { id: "py", icon: "🐍", label: "자동화 코드", x: 100, y: 175, size: 56 },
        { id: "cli", kind: "box", label: "CLI(SSH): 화면 텍스트 → 파싱", x: 230, y: 40, w: 260, h: 36, color: "gray" },
        { id: "api", kind: "box", label: "API(HTTPS): JSON 그대로", x: 230, y: 285, w: 240, h: 36, color: "green", hidden: true },
        { id: "dev", icon: "🔀", label: "네트워크 장비", x: 640, y: 100, size: 50 },
        { id: "ctl", icon: "🎛️", label: "컨트롤러 (Meraki·DNA Center)", x: 640, y: 260, size: 50, hidden: true },
      ],
      links: [{ id: "a", from: "py", to: "dev" }, { id: "b", from: "py", to: "ctl", hidden: true }, { id: "c", from: "ctl", to: "dev", dashed: true, hidden: true }],
    },
    steps: [
      { title: "CLI 화면 긁기 (Screen Scraping)", text: "SSH로 명령을 보내고 돌아온 <b>사람용 텍스트</b>를 정규식으로 파싱해요. 장비 OS 버전이 바뀌어 칸 하나만 달라져도 스크립트가 깨져요.",
        do: [{ hl: "cli" }, { move: [{ path: "py dev", label: "show interfaces", color: "gray" }, { path: "dev py", label: "텍스트 300줄", color: "gray", delay: 1200 }] }] },
      { title: "장비 API: 구조화된 데이터", text: "요즘 장비는 <b>REST API</b>(Arista eAPI, Cisco NX-API, Junos REST 등)를 제공해요. HTTPS로 요청하면 <b>JSON</b>으로 답해 파싱이 필요 없어요.",
        do: [{ show: "api" }, { hl: "api" }, { move: [{ path: "py dev", label: "GET /interfaces", color: "green" }, { path: "dev py", label: "{ JSON }", color: "green", delay: 1200 }] }] },
      { title: "컨트롤러 API: 장비 대신 한 곳에", text: "Cisco Meraki·Catalyst Center(DNA Center)·SD-WAN 컨트롤러처럼 <b>중앙 컨트롤러</b>가 있는 환경에서는, 장비 하나하나가 아니라 <b>컨트롤러의 API</b>를 호출해 전체에 적용해요(노스바운드 API).",
        do: [{ show: "ctl b c" }, { move: { path: "py ctl dev", label: "POST /networks/…/vlans", color: "blue" } }] },
      { title: "웹 개발자에게 익숙한 것들", text: "인증(API 키·토큰·OAuth), HTTP 메서드(GET 조회·POST 생성·PUT/PATCH 수정·DELETE 삭제), 상태 코드, 페이지네이션, <b>레이트 리밋(429)</b>까지 웹 API와 똑같아요.",
        do: [{ note: { id: "n1", x: 420, y: 165, text: "GET · POST · PATCH · DELETE / 401 · 429", color: "blue" } }] },
      { title: "모델 기반 API로", text: "제조사마다 API 구조가 다르면 여전히 불편해요. 그래서 데이터 구조를 <b>YANG 모델</b>로 표준화하고 <b>NETCONF·RESTCONF·gNMI</b>로 주고받는 방식이 나왔어요(다음 페이지).",
        do: [{ clearNotes: true }, { note: { id: "n2", x: 420, y: 165, text: "다음: YANG → NETCONF / RESTCONF", color: "purple" } }] },
    ],
    explain: [
      "<b>APIs</b>: 네트워크 자동화의 접근 방식은 ① <b>CLI over SSH</b>(화면 긁기, 가장 보편적이지만 취약) ② <b>장비 REST/JSON-RPC API</b>(Arista eAPI, Cisco NX-API, Junos REST, FortiOS REST, PAN-OS XML API) ③ <b>모델 기반 API</b>(NETCONF·RESTCONF·gNMI + YANG) ④ <b>컨트롤러·클라우드 API</b>(Meraki Dashboard, Catalyst Center, Aruba Central, AWS EC2 API)로 발전해 왔어요.",
      "방향에 따라 <b>노스바운드 API</b>(앱·자동화 → 컨트롤러, 보통 REST)와 <b>사우스바운드 API</b>(컨트롤러 → 장비, NETCONF·OpenFlow·gNMI 등)로 나눠요. 또 하나의 축은 '<b>폴링</b>(주기적으로 물어봄, SNMP·REST)'과 '<b>스트리밍 텔레메트리</b>(장비가 계속 밀어줌, gNMI)'예요.",
      "API를 쓸 때 주의할 점: 토큰·키는 Secrets Manager·Vault에 보관, HTTPS 인증서 검증 끄지 않기(verify=False 금지), 레이트 리밋과 재시도(지수 백오프), 페이지네이션, 변경 API는 <b>멱등하게</b> 설계(있으면 건너뛰기), 그리고 API 버전 변경에 대비한 테스트예요.",
    ],
    points: [
      "CLI 화면 긁기 → <b>API + JSON</b>으로 (파싱 불필요, 덜 깨짐)",
      "<b>장비 API</b>(eAPI·NX-API) / <b>컨트롤러 API</b>(Meraki·Catalyst Center)",
      "<b>노스바운드</b> = 앱→컨트롤러 / <b>사우스바운드</b> = 컨트롤러→장비",
      "웹 API 지식(인증·메서드·429·페이지네이션)이 그대로 쓰인다",
    ],
    practice: [
      { tag: "Python", text: "<code>requests.get(f\"{base}/organizations/{org}/networks\", headers={\"Authorization\": f\"Bearer {key}\"})</code>처럼 Meraki API는 일반 REST API와 똑같아요. 공식 SDK(meraki 패키지)는 레이트 리밋 재시도까지 처리해 줘요." },
      { tag: "Django", text: "DRF로 사내 API를 만들어 본 경험이 그대로 강점이에요. 반대로, 네트워크 장비 API를 감싸는 사내용 Django API(예: '포트 VLAN 변경 요청' 셀프서비스)를 만들어 승인 흐름과 감사 로그를 붙이는 것도 실무에서 흔한 자동화 형태예요." },
    ],
    tables: [{
      title: "네트워크 자동화 인터페이스 비교",
      head: ["방식", "전송", "데이터 형식", "장점", "단점"],
      rows: [
        ["CLI (SSH)", "SSH", "텍스트", "거의 모든 장비 지원", "파싱 필요, 쉽게 깨짐"],
        ["장비 REST API", "HTTPS", "JSON·XML", "구조화 데이터, 익숙함", "벤더마다 구조 다름"],
        ["NETCONF", "SSH", "XML (YANG)", "트랜잭션·검증·롤백", "XML이 장황함"],
        ["RESTCONF", "HTTPS", "JSON·XML (YANG)", "REST 방식 + 표준 모델", "트랜잭션 기능 제한"],
        ["gNMI", "gRPC (HTTP/2)", "Protobuf (YANG)", "스트리밍 텔레메트리, 고성능", "도구·학습 곡선"],
      ],
    }],
    terms: [
      ["Screen Scraping", "사람용 화면 출력을 파싱해 데이터를 얻는 방식"],
      ["노스바운드 API", "앱·자동화가 컨트롤러를 제어하는 상위 방향 API"],
      ["사우스바운드 API", "컨트롤러가 장비를 제어하는 하위 방향 API"],
      ["스트리밍 텔레메트리", "장비가 상태 데이터를 계속 밀어 보내는 방식"],
      ["eAPI / NX-API", "Arista / Cisco Nexus의 장비 API"],
    ],
  },

  /* ---------- 13-7 YANG ---------- */
  {
    id: "yang", file: "ch13/07-yang.html",
    title: "YANG 데이터 모델",
    summary: "네트워크 설정·상태의 '스키마'. 어떤 항목이 있고, 타입이 뭐고, 무엇이 필수인지 정한 설계도",
    analogy: {
      icon: "📝", title: "주문서 양식",
      text: [
        "가게마다 제멋대로 메모로 주문받으면 해석이 제각각이에요. <b>정해진 주문서 양식</b>(이름은 글자, 수량은 숫자 1~99, 주소는 필수)이 있으면 누구든 같은 방식으로 쓰고 읽어요.",
        "YANG은 네트워크 설정의 <b>주문서 양식</b>이에요. Django 개발자라면 <b>models.py</b>나 <b>DRF Serializer</b>를 떠올리면 딱 맞아요.",
      ],
    },
    scene: {
      nodes: [
        { id: "y", kind: "box", label: "YANG 모델 (스키마)", x: 290, y: 20, w: 220, h: 40, color: "purple" },
        { id: "c1", kind: "box", label: "container interfaces", x: 300, y: 90, w: 200, h: 34, color: "blue", hidden: true },
        { id: "c2", kind: "box", label: "list interface  key = name", x: 300, y: 140, w: 200, h: 34, color: "blue", hidden: true },
        { id: "c3", kind: "box", label: "leaf name: string", x: 220, y: 195, w: 170, h: 32, color: "green", hidden: true },
        { id: "c4", kind: "box", label: "leaf mtu: uint16 (68..9216)", x: 410, y: 195, w: 200, h: 32, color: "green", hidden: true },
        { id: "x", kind: "box", label: "XML (NETCONF)", x: 120, y: 290, w: 170, h: 40, color: "orange", hidden: true },
        { id: "j", kind: "box", label: "JSON (RESTCONF)", x: 315, y: 290, w: 170, h: 40, color: "orange", hidden: true },
        { id: "p", kind: "box", label: "Protobuf (gNMI)", x: 510, y: 290, w: 170, h: 40, color: "orange", hidden: true },
      ],
      links: [
        { id: "k1", from: "y", to: "c1", hidden: true }, { id: "k2", from: "c1", to: "c2", hidden: true },
        { id: "k3", from: "c2", to: "c3", hidden: true }, { id: "k4", from: "c2", to: "c4", hidden: true },
        { id: "e1", from: "y", to: "x", dashed: true, hidden: true }, { id: "e2", from: "y", to: "j", dashed: true, hidden: true }, { id: "e3", from: "y", to: "p", dashed: true, hidden: true },
      ],
    },
    steps: [
      { title: "YANG = 데이터 구조의 설계도", text: "YANG은 데이터 자체가 아니라 <b>데이터가 어떤 모양이어야 하는지</b>를 정의하는 언어예요. 인터페이스, VLAN, BGP 같은 설정·상태의 구조를 트리로 표현해요.",
        do: [{ hl: "y" }] },
      { title: "container와 list", text: "<b>container</b>는 항목을 묶는 상자(폴더), <b>list</b>는 같은 모양이 여러 개 반복되는 것(인터페이스 목록)이에요. list에는 Django 모델의 기본 키처럼 <b>key</b>(name)가 있어요.",
        do: [{ show: "c1 c2 k1 k2" }, { hl: "c1 c2" }] },
      { title: "leaf: 값 하나, 타입과 제약", text: "<b>leaf</b>는 실제 값 하나예요. 타입(string, uint16, boolean, IP 주소…)과 범위(MTU 68~9216), 필수 여부, 기본값을 정해요. 범위를 벗어난 값은 장비가 <b>적용 전에 거부</b>해요.",
        do: [{ show: "c3 c4 k3 k4" }, { hl: "c3 c4" }] },
      { title: "같은 모델, 여러 인코딩", text: "모델은 하나, 실제 데이터는 <b>XML</b>(NETCONF), <b>JSON</b>(RESTCONF), <b>Protobuf</b>(gNMI)로 주고받아요. 인코딩이 달라도 구조는 YANG이 정한 대로예요.",
        do: [{ show: "x j p e1 e2 e3" }] },
      { title: "표준 모델 vs 벤더 모델", text: "<b>IETF·OpenConfig</b> 같은 <b>표준 모델</b>은 제조사가 달라도 같은 구조로 다룰 수 있게 해 줘요. 다만 모든 기능을 담지 못해서 <b>벤더 고유 모델</b>(Cisco native 등)도 함께 써요.",
        do: [{ note: { id: "n1", x: 400, y: 240, text: "표준: IETF · OpenConfig / 벤더: native", color: "purple" } }] },
    ],
    explain: [
      "<b>YANG</b>(Yet Another Next Generation, RFC 7950)은 네트워크 설정·운영 상태·RPC·알림의 <b>데이터 모델링 언어</b>예요. NETCONF·RESTCONF·gNMI가 주고받는 데이터의 '스키마' 역할을 해요. 모델 파일은 <b>module</b> 단위이고, 다른 모델을 import·augment(확장)할 수 있어요.",
      "주요 구성 요소: <b>container</b>(묶음), <b>list</b>(key가 있는 반복 항목), <b>leaf</b>(단일 값), <b>leaf-list</b>(값 목록), <b>typedef</b>(사용자 정의 타입), <b>grouping/uses</b>(재사용), <b>config true/false</b>(설정 데이터 vs 읽기 전용 상태 데이터), <b>must/when</b>(조건 제약), <b>rpc</b>(동작), <b>notification</b>(이벤트).",
      "모델 출처: <b>IETF</b>(ietf-interfaces, ietf-ip 등 표준), <b>OpenConfig</b>(Google 등 운영자 주도, 멀티벤더 실무 지향), <b>벤더 native</b>(Cisco-IOS-XE-native 등 장비 전체 기능). 도구 <b>pyang</b>(<code>pyang -f tree 모델.yang</code>로 트리 보기)과 <b>YANG Suite</b>, Python 바인딩 생성기 <b>pyangbind</b>가 자주 쓰여요.",
    ],
    points: [
      "YANG = 네트워크 데이터의 <b>스키마</b> (데이터 자체가 아님)",
      "<b>container</b>(묶음) · <b>list</b>(key 반복) · <b>leaf</b>(값 + 타입·제약)",
      "같은 모델을 <b>XML · JSON · Protobuf</b>로 주고받음",
      "<b>IETF·OpenConfig</b>(표준) + <b>벤더 native</b>",
    ],
    practice: [
      { tag: "Django 비유", text: "YANG list interface {key name; leaf mtu {type uint16 {range 68..9216;}}} 는 Django의 class Interface(models.Model): name = CharField(primary_key=True); mtu = PositiveSmallIntegerField(validators=[MinValueValidator(68), MaxValueValidator(9216)]) 과 거의 같은 생각이에요." },
      { tag: "도구", text: "pip install pyang 후 pyang -f tree ietf-interfaces.yang 을 실행하면 모델 구조가 트리로 보여요. 처음 YANG을 볼 땐 원문보다 트리 출력이 훨씬 읽기 쉬워요." },
    ],
    tables: [{
      title: "YANG 구성 요소와 Django 비유",
      head: ["YANG", "의미", "Django 비유"],
      rows: [
        ["module", "모델 파일 단위", "앱 (models.py)"],
        ["container", "항목 묶음", "중첩 Serializer / 그룹"],
        ["list + key", "키로 구분되는 반복 항목", "모델 테이블 + primary key"],
        ["leaf + type", "단일 값과 타입", "모델 필드"],
        ["range / pattern / must", "값 제약", "validators"],
        ["config false", "읽기 전용 상태 데이터", "read_only 필드"],
      ],
    }],
    terms: [
      ["YANG", "네트워크 설정·상태의 데이터 모델링 언어"],
      ["container", "관련 항목을 묶는 노드"],
      ["list / key", "키로 구분되는 반복 항목"],
      ["leaf", "단일 값을 가지는 노드"],
      ["OpenConfig", "운영자 주도의 멀티벤더 표준 YANG 모델"],
      ["pyang", "YANG 모델 검증·변환 도구"],
    ],
  },

  /* ---------- 13-8 NETCONF & RESTCONF ---------- */
  {
    id: "netconf", file: "ch13/08-netconf.html",
    title: "NETCONF와 RESTCONF",
    summary: "YANG 모델로 설정을 주고받는 표준 프로토콜. NETCONF는 SSH 위의 트랜잭션, RESTCONF는 HTTP 위의 REST",
    analogy: {
      icon: "🏦", title: "은행 창구 거래 vs 인터넷 뱅킹",
      text: [
        "<b>NETCONF</b>는 은행 창구 거래예요. 여러 건을 <b>한 묶음(트랜잭션)</b>으로 처리하고, 하나라도 문제면 <b>전부 취소</b>해요. 먼저 '<b>가계약서(candidate)</b>'에 적어 보고 확정해요.",
        "<b>RESTCONF</b>는 인터넷 뱅킹이에요. 익숙한 웹 방식(HTTP)으로 <b>조회·수정을 간단히</b> 해요. 대신 복잡한 묶음 거래 기능은 적어요.",
      ],
    },
    scene: {
      nodes: [
        { id: "cl", icon: "🐍", label: "클라이언트 (ncclient)", x: 100, y: 120, size: 54 },
        { id: "rc", icon: "🌐", label: "클라이언트 (requests)", x: 100, y: 285, size: 48, hidden: true },
        { id: "run", kind: "box", label: "running (현재 설정)", x: 560, y: 40, w: 210, h: 38, color: "green" },
        { id: "cand", kind: "box", label: "candidate (후보 설정)", x: 560, y: 110, w: 210, h: 38, color: "orange" },
        { id: "start", kind: "box", label: "startup (부팅 설정)", x: 560, y: 180, w: 210, h: 38, color: "gray" },
        { id: "dev", icon: "🔀", label: "장비 (NETCONF :830)", x: 380, y: 120, size: 54 },
      ],
      links: [
        { id: "ss", from: "cl", to: "dev", label: "SSH :830" },
        { id: "rr", from: "rc", to: "dev", label: "HTTPS :443", hidden: true },
      ],
    },
    steps: [
      { title: "세션 시작: hello와 capabilities", text: "클라이언트가 <b>SSH 830번</b>으로 접속하면 서로 <b>hello</b>를 주고받으며 지원 기능(capabilities)과 YANG 모델 목록을 알려 줘요. 이후 모든 메시지는 <b>XML RPC</b>예요.",
        do: [{ move: [{ path: "cl dev", label: "<hello>", color: "purple" }, { path: "dev cl", label: "<hello> + 모델 목록", color: "purple", delay: 1200 }] }] },
      { title: "데이터스토어", text: "장비에는 설정 저장소(<b>데이터스토어</b>)가 있어요: <b>running</b>(지금 동작 중), <b>candidate</b>(적용 전 후보), <b>startup</b>(재부팅 시 로드). candidate 지원 여부는 장비마다 달라요.",
        do: [{ hl: "run cand start" }] },
      { title: "후보에 편집 → 검증 → 커밋", text: "<b>lock</b> → <code>edit-config</code>로 <b>candidate</b>에 변경 → <code>validate</code> → <code>commit</code>으로 running에 반영 → <b>unlock</b>. 여러 장비에 같은 트랜잭션을 걸면 <b>모두 성공 아니면 모두 취소</b>도 가능해요.",
        do: [{ hl: "cand" }, { move: [{ path: "cl dev", label: "edit-config (candidate)", color: "orange" }, { path: "cl dev", label: "commit", color: "green", delay: 1300 }] }] },
      { title: "확인 커밋으로 안전하게", text: "<b>confirmed-commit</b>: \"10분 안에 확인 안 하면 자동 롤백\". 설정을 잘못 넣어 장비에 접속이 끊겨도 저절로 원래대로 돌아와요. 원격 작업의 생명줄이에요.",
        do: [{ hl: "run" }, { note: { id: "n1", x: 380, y: 230, text: "confirmed-commit: 확인 없으면 자동 롤백", color: "green" } }] },
      { title: "RESTCONF: 같은 모델을 HTTP로", text: "<b>RESTCONF</b>는 YANG 모델의 경로를 <b>URL</b>로 표현하고(<code>/restconf/data/ietf-interfaces:interfaces</code>), <b>GET·POST·PUT·PATCH·DELETE</b>와 <b>JSON</b>으로 다뤄요. 웹 개발자에게 가장 쉬운 입구예요.",
        do: [{ clearNotes: true }, { show: "rc rr" }, { move: [{ path: "rc dev", label: "GET …/interfaces", color: "blue" }, { path: "dev rc", label: "{ JSON }", color: "blue", delay: 1200 }] }] },
    ],
    explain: [
      "<b>NETCONF</b>(RFC 6241)는 YANG 모델 기반 설정 관리 프로토콜이에요. 계층: <b>전송</b>(SSH 830, TLS) → <b>메시지</b>(XML RPC) → <b>오퍼레이션</b>(<code>get</code>, <code>get-config</code>, <code>edit-config</code>, <code>copy-config</code>, <code>delete-config</code>, <code>lock/unlock</code>, <code>commit</code>, <code>validate</code>, <code>discard-changes</code>) → <b>콘텐츠</b>(YANG 모델 데이터). <code>get-config</code>는 설정만, <code>get</code>은 설정 + 운영 상태를 가져와요. Python에서는 <b>ncclient</b>를 써요.",
      "NETCONF의 강점은 <b>트랜잭션</b>(전부 적용 또는 전부 취소), <b>설정과 상태의 분리</b>, <b>candidate·validate·confirmed-commit</b>, <b>장비 측 검증</b>이에요. 화면 텍스트를 보내는 CLI보다 훨씬 안전한 대량 변경이 가능해요.",
      "<b>RESTCONF</b>(RFC 8040)는 NETCONF 데이터스토어 개념을 <b>HTTP REST</b>로 노출해요. URL = YANG 경로, 메서드 = 오퍼레이션(GET 조회, POST 생성, PUT 교체, PATCH 병합, DELETE 삭제), 인코딩 = JSON 또는 XML(<code>Accept: application/yang-data+json</code>). 간단한 조회·단일 변경에 편하지만, 다중 장비 트랜잭션이나 candidate 같은 기능은 NETCONF가 더 강해요. 대규모 상태 수집은 <b>gNMI</b>(gRPC 스트리밍)가 많이 쓰여요.",
    ],
    points: [
      "<b>NETCONF</b> = SSH 830 + XML RPC + YANG, <b>트랜잭션</b>",
      "데이터스토어: <b>running · candidate · startup</b>",
      "<b>lock → edit-config → validate → commit</b>, confirmed-commit으로 자동 롤백",
      "<b>RESTCONF</b> = HTTPS + REST 메서드 + JSON, 웹 개발자 친화적",
    ],
    practice: [
      { tag: "Python", text: "RESTCONF 조회: <code>requests.get(\"https://sw1/restconf/data/ietf-interfaces:interfaces\", auth=(u, p), headers={\"Accept\": \"application/yang-data+json\"})</code>. NETCONF는 <code>from ncclient import manager</code> → <code>with manager.connect(host=…, port=830, …) as m: m.get_config(\"running\")</code>." },
      { tag: "실습", text: "Cisco DevNet Sandbox의 'IOS XE on Cat8kv Always-On'은 NETCONF·RESTCONF가 켜진 실습 장비를 무료로 제공해요. 로컬에 장비가 없어도 바로 API 호출을 연습할 수 있어요(챕터 15)." },
    ],
    tables: [{
      title: "NETCONF vs RESTCONF",
      head: ["", "NETCONF", "RESTCONF"],
      rows: [
        ["전송", "SSH (830), TLS", "HTTPS"],
        ["인코딩", "XML", "JSON 또는 XML"],
        ["오퍼레이션", "get, get-config, edit-config, commit …", "GET, POST, PUT, PATCH, DELETE"],
        ["트랜잭션", "강함 (candidate, validate, confirmed-commit)", "단일 요청 단위"],
        ["Python 라이브러리", "ncclient", "requests"],
        ["적합한 용도", "대규모·다중 장비 안전한 변경", "간단한 조회·변경, 웹 앱 연동"],
      ],
    }, {
      title: "NETCONF 오퍼레이션 ↔ RESTCONF 메서드",
      head: ["NETCONF", "RESTCONF"],
      rows: [["get / get-config", "GET"], ["edit-config (create)", "POST"], ["edit-config (replace)", "PUT"], ["edit-config (merge)", "PATCH"], ["edit-config (delete)", "DELETE"]],
    }],
    terms: [
      ["NETCONF", "YANG 기반 설정 관리 프로토콜 (SSH + XML)"],
      ["RESTCONF", "YANG 데이터를 HTTP REST로 다루는 프로토콜"],
      ["데이터스토어", "running·candidate·startup 같은 설정 저장소"],
      ["confirmed-commit", "확인이 없으면 자동 롤백되는 커밋"],
      ["ncclient", "Python NETCONF 클라이언트 라이브러리"],
      ["gNMI", "gRPC 기반 설정·스트리밍 텔레메트리 프로토콜"],
    ],
  },
];
