/* 챕터 10. 패키지 관리 */
window.BOOK.chapters.find((c) => c.id === "ch10").concepts = [
  /* ---------- 10-1 패키지 관리 ---------- */
  {
    id: "pkg-mgmt", file: "ch10/01-pkg-mgmt.html",
    title: "패키지 관리란",
    summary: "패키지는 프로그램·설정·메타데이터(버전·의존성)를 묶은 파일이다. 패키지 관리자는 저장소에서 내려받아 의존성을 풀고 설치·업그레이드·삭제를 기록한다. Debian 계열은 apt/dpkg, RHEL 계열은 dnf/rpm이다",
    analogy: {
      icon: "🛒", title: "공식 앱 스토어",
      text: [
        "스마트폰에 앱을 깔 때 아무 사이트에서 파일을 받지 않고 <b>앱 스토어</b>를 써요. 검증된 앱을, 필요한 부품까지 알아서, 업데이트도 한 번에 해 주니까요.",
        "리눅스의 앱 스토어가 <b>패키지 관리자</b>예요. 다만 상점(저장소)이 배포판마다 달라요.",
      ],
    },
    scene: {
      nodes: [
        { id: "repo", kind: "box", label: "저장소 (서명된 패키지 + 목록)", x: 20, y: 40, w: 250, h: 60, color: "blue" },
        { id: "pm", kind: "box", label: "패키지 관리자 apt · dnf", x: 330, y: 40, w: 220, h: 60, color: "green" },
        { id: "sys", kind: "box", label: "시스템 (/usr · /etc)", x: 610, y: 40, w: 160, h: 60, color: "orange" },
        { id: "dep", kind: "box", label: "의존성 자동 해결: nginx → libssl · libpcre …", x: 20, y: 140, w: 750, h: 44, color: "purple", hidden: true },
        { id: "db", kind: "box", label: "설치 기록 DB: 어떤 파일이 어느 패키지 것인지", x: 20, y: 200, w: 750, h: 44, color: "orange", hidden: true },
        { id: "deb", kind: "box", label: "Debian·Ubuntu: .deb · dpkg · apt", x: 20, y: 265, w: 370, h: 44, color: "red", hidden: true },
        { id: "rpm", kind: "box", label: "RHEL·Amazon Linux: .rpm · rpm · dnf", x: 400, y: 265, w: 370, h: 44, color: "red", hidden: true },
      ],
      links: [{ from: "repo", to: "pm" }, { from: "pm", to: "sys" }],
    },
    steps: [
      { title: "패키지", text: "패키지는 <b>실행 파일·라이브러리·설정·문서</b>와 <b>메타데이터(이름·버전·의존성·설치 스크립트)</b>를 묶은 파일이에요.",
        do: [{ hl: "repo" }] },
      { title: "설치 흐름", text: "패키지 관리자가 <b>저장소</b>에서 내려받고 서명을 검증한 뒤 시스템에 풀어 놓아요.",
        do: [{ move: { path: "repo pm sys", label: "설치", color: "green" } }] },
      { title: "의존성", text: "nginx를 깔면 필요한 라이브러리도 <b>자동으로 함께</b> 설치돼요. 직접 하면 '의존성 지옥'이 돼요.",
        do: [{ show: "dep" }, { hl: "dep" }] },
      { title: "기록", text: "어떤 파일이 어느 패키지 소속인지 <b>DB에 기록</b>해서 깨끗한 삭제와 업그레이드, 변조 검사가 가능해요.",
        do: [{ show: "db" }, { hl: "db" }] },
      { title: "두 계열", text: "<b>Debian·Ubuntu</b>는 .deb(dpkg·apt), <b>RHEL·Fedora·Amazon Linux</b>는 .rpm(rpm·dnf/yum). 그 밖에 Alpine apk, Arch pacman이 있어요.",
        do: [{ show: "deb rpm" }, { hl: "deb rpm" }] },
    ],
    explain: [
      "<b>패키지와 패키지 관리자</b>: 리눅스 소프트웨어는 보통 <b>패키지</b> 형태로 배포돼요. 패키지 안에는 설치될 파일(실행 파일, 라이브러리, 기본 설정, man 페이지)과 <b>메타데이터</b> — 이름, 버전, 아키텍처, <b>의존성</b>(필요한 다른 패키지와 버전 범위), 충돌·대체 관계, 설치·삭제 전후 스크립트(서비스 등록, 사용자 생성) — 가 들어 있어요. <b>패키지 관리자</b>는 (1) 저장소에서 목록과 패키지를 받아 (2) <b>GPG 서명으로 진위를 검증</b>하고 (3) 의존성을 계산해 필요한 패키지를 함께 설치하고 (4) 설치된 파일을 DB에 기록해 업그레이드·삭제·검증을 가능하게 해요. 소스에서 직접 make install하면 이런 추적이 없어 나중에 제거·업데이트가 어려워요.",
      "<b>계층 구조</b>: 각 계열은 '저수준 + 고수준' 도구로 나뉘어요. <b>Debian·Ubuntu</b>: 저수준 <b>dpkg</b>(.deb 파일 하나를 설치·조회, 의존성 해결 없음) + 고수준 <b>apt</b>(저장소·의존성 처리; apt-get·apt-cache는 스크립트용 예전 인터페이스, apt는 사람용). <b>RHEL·CentOS Stream·Rocky·Alma·Fedora·Amazon Linux 2023</b>: 저수준 <b>rpm</b> + 고수준 <b>dnf</b>(예전 yum; Amazon Linux 2는 yum). 그 밖에 SUSE zypper, Alpine <b>apk</b>(도커 이미지에 자주 등장), Arch pacman. 같은 소프트웨어라도 <b>패키지 이름이 다를 수 있어요</b> — apache2 vs httpd, python3-venv(Debian) 등. 배포판 독립 형식으로 Snap·Flatpak·AppImage(10-6)가 있고, 언어별 패키지 관리자(pip, npm, gem, cargo)는 별개의 세계예요.",
      "<b>운영 관점</b>: (1) <b>배포판 저장소 우선</b> — 보안 업데이트를 배포판이 책임지고 제공(Ubuntu LTS, RHEL은 수년간), (2) 최신 버전이 필요하면 공식 서드파티 저장소(nginx.org, PostgreSQL PGDG, Docker, NodeSource)를 신중히 추가(10-2), (3) <b>시스템 파이썬에 sudo pip install 금지</b> — 패키지 관리자와 충돌하므로 venv·pipx 사용(최신 Debian·Ubuntu는 'externally-managed-environment' 오류로 막아요), (4) 서버 구성은 Ansible·Dockerfile·cloud-init에 패키지 목록을 코드로 남겨 재현 가능하게, (5) 패키지 관리자는 root 권한이 필요하고 동시에 하나만 실행돼요(잠금 파일 — 'Could not get lock /var/lib/dpkg/lock'은 다른 apt, 주로 자동 업데이트가 도는 중).",
    ],
    points: [
      "패키지 = <b>파일 + 메타데이터</b>(버전 · 의존성 · 스크립트)",
      "관리자: <b>서명 검증 · 의존성 해결 · 설치 기록</b>",
      "Debian 계열 <b>dpkg + apt</b> · RHEL 계열 <b>rpm + dnf</b> · Alpine <b>apk</b>",
      "배포판마다 <b>패키지 이름 다름</b>, 언어 패키지(pip·npm)는 별개",
      "배포판 저장소 우선, <b>sudo pip 금지</b>, 패키지 목록은 코드로",
    ],
    practice: [
      { tag: "Django", text: "서버에 Python 패키지를 sudo pip install로 깔지 말고 python3 -m venv /srv/app/venv 후 venv의 pip로 requirements.txt를 설치하세요. 시스템 패키지는 apt로(python3-venv, libpq-dev, build-essential), 앱 의존성은 venv로 나누는 게 원칙이에요." },
      { tag: "AWS", text: "Amazon Linux 2023은 dnf, Amazon Linux 2는 yum, Ubuntu AMI는 apt를 써요. 사용자 데이터 스크립트나 Ansible 역할을 만들 때 대상 AMI의 계열을 먼저 확인하고 패키지 이름 차이(httpd/apache2 등)를 변수로 처리하세요." },
    ],
    tables: [{
      title: "배포판별 패키지 도구",
      head: ["계열", "패키지", "저수준", "고수준"],
      rows: [
        ["Debian · Ubuntu", ".deb", "dpkg", "apt"],
        ["RHEL · Fedora · Amazon Linux 2023", ".rpm", "rpm", "dnf"],
        ["Amazon Linux 2 · CentOS 7", ".rpm", "rpm", "yum"],
        ["Alpine", ".apk", "-", "apk"],
        ["Arch", ".pkg.tar.zst", "-", "pacman"],
      ],
    }],
    terms: [
      ["패키지", "소프트웨어 파일과 메타데이터를 묶은 배포 단위"],
      ["의존성", "패키지가 동작하는 데 필요한 다른 패키지"],
      ["dpkg", "Debian 계열의 저수준 .deb 패키지 도구"],
      ["dnf", "RHEL 계열의 고수준 패키지 관리자 (yum 후속)"],
      ["GPG 서명", "패키지가 공식 출처에서 변조 없이 왔음을 검증하는 서명"],
    ],
  },

  /* ---------- 10-2 저장소 ---------- */
  {
    id: "repos", file: "ch10/02-repos.html",
    title: "패키지 저장소",
    summary: "저장소는 패키지와 목록(메타데이터)을 제공하는 서버다. apt는 /etc/apt/sources.list(.d), dnf는 /etc/yum.repos.d에 정의하고, 서명 키로 신뢰를 확인한다. 서드파티 저장소는 신뢰와 호환성을 따져 추가한다",
    analogy: {
      icon: "🏪", title: "단골 도매상 목록",
      text: [
        "가게 주인은 <b>믿을 수 있는 도매상 목록</b>을 두고 거기서만 물건을 받아요. 납품서의 <b>도장(서명)</b>도 확인해요.",
        "새 도매상을 추가할 땐 <b>믿을 만한 곳인지</b>, 기존 물건과 <b>규격이 맞는지</b> 따져 봐요.",
      ],
    },
    scene: {
      nodes: [
        { id: "off", kind: "box", label: "배포판 공식: main · universe · security", x: 20, y: 30, w: 360, h: 46, color: "blue" },
        { id: "third", kind: "box", label: "서드파티: nginx.org · PGDG · Docker", x: 20, y: 100, w: 360, h: 46, color: "orange" },
        { id: "mirror", kind: "box", label: "미러 · 사내 프록시 (Nexus · Artifactory)", x: 20, y: 170, w: 360, h: 46, color: "purple", hidden: true },
        { id: "cfg", kind: "box", label: "sources.list.d · yum.repos.d", x: 420, y: 30, w: 350, h: 70, color: "green" },
        { id: "key", kind: "box", label: "서명 키 (signed-by · gpgkey)", x: 420, y: 120, w: 350, h: 46, color: "red", hidden: true },
        { id: "upd", kind: "box", label: "apt update · dnf makecache = 목록 갱신", x: 420, y: 190, w: 350, h: 46, color: "blue", hidden: true },
      ],
      links: [{ from: "off", to: "cfg" }, { from: "third", to: "cfg" }],
    },
    steps: [
      { title: "공식 저장소", text: "배포판은 <b>공식 저장소</b>를 제공해요. Ubuntu는 main·universe·restricted·multiverse와 <b>-security·-updates</b>, RHEL은 BaseOS·AppStream.",
        do: [{ hl: "off" }] },
      { title: "설정 파일", text: "apt는 <b>/etc/apt/sources.list(.d)</b>, dnf는 <b>/etc/yum.repos.d/*.repo</b>에 저장소 주소와 옵션을 적어요.",
        do: [{ move: { path: "off cfg", label: "정의", color: "blue" } }] },
      { title: "서명 키", text: "저장소마다 <b>GPG 키</b>로 목록·패키지 서명을 검증해요. 키는 그 저장소에만 쓰이게 <b>signed-by</b>로 묶어요.",
        do: [{ show: "key" }, { hl: "key" }] },
      { title: "목록 갱신", text: "<b>apt update</b>는 패키지를 설치하지 않고 <b>목록(메타데이터)만</b> 새로 받아요. 설치 전에 먼저 해요.",
        do: [{ show: "upd" }, { hl: "upd" }] },
      { title: "서드파티와 미러", text: "최신 버전이 필요하면 <b>공식 업체 저장소</b>를 추가해요. 사내에서는 <b>미러·프록시</b>로 속도와 통제를 얻어요.",
        do: [{ show: "mirror" }, { move: { path: "third cfg", label: "추가", color: "orange" } }] },
    ],
    explain: [
      "<b>저장소의 구조</b>: 저장소는 패키지 파일과 <b>메타데이터</b>(패키지 목록, 버전, 의존성, 체크섬)를 HTTP(S)로 제공하는 서버예요. 메타데이터에는 <b>GPG 서명</b>이 붙어 있어 패키지 관리자가 공개 키로 검증하고, 각 패키지의 체크섬으로 변조 여부를 확인해요. <b>Ubuntu</b>: 배포판 코드명(noble, jammy)별로 <b>main</b>(Canonical 지원), restricted(독점 드라이버), <b>universe</b>(커뮤니티 유지), multiverse(라이선스 제한) 컴포넌트와 <b>-security</b>(보안 패치), -updates(일반 수정), -backports. <b>RHEL 계열</b>: BaseOS(핵심), AppStream(애플리케이션·모듈), 추가로 EPEL(Extra Packages for Enterprise Linux, Fedora 커뮤니티)이 사실상 표준 확장 저장소예요.",
      "<b>설정 방법</b>: <b>apt</b> — /etc/apt/sources.list와 /etc/apt/sources.list.d/*.list(한 줄 형식: deb [signed-by=/usr/share/keyrings/x.gpg] URL 코드명 컴포넌트) 또는 최신 deb822 형식 *.sources(Types·URIs·Suites·Components·Signed-By 필드). 서명 키는 /etc/apt/keyrings/ 등에 두고 <b>signed-by</b>로 해당 저장소에만 연결해요(예전 apt-key add는 모든 저장소에 키를 신뢰시키는 방식이라 폐기됨). Ubuntu의 PPA는 add-apt-repository ppa:이름. <b>dnf</b> — /etc/yum.repos.d/이름.repo([id], name, baseurl 또는 metalink, enabled=1, gpgcheck=1, gpgkey=URL), dnf config-manager --add-repo URL, dnf repolist(목록), --enablerepo로 일시 활성화. 저장소를 바꾼 뒤에는 <b>apt update</b> / dnf makecache로 메타데이터를 갱신해요.",
      "<b>서드파티 저장소와 운영</b>: 배포판 저장소의 버전이 오래됐거나 없는 소프트웨어는 <b>공식 업체 저장소</b>(Docker CE, nginx.org mainline, PostgreSQL PGDG, NodeSource, HashiCorp, Microsoft)를 추가하는 것이 소스 빌드보다 나아요 — 업데이트를 계속 받을 수 있으니까요. 주의: (1) 출처 신뢰 — 키를 HTTPS 공식 문서에서 받기, curl | sudo bash 설치 스크립트는 내용을 확인 후 실행, (2) 배포판 패키지와 같은 이름이면 어느 쪽 버전이 설치될지 우선순위(apt pinning, dnf priority) 확인, (3) 배포판 메이저 업그레이드 시 서드파티 저장소가 먼저 깨지는 경우가 많음. 사내·폐쇄망에서는 apt-cacher-ng, Nexus·Artifactory, Pulp, 클라우드 리전 미러(EC2는 리전 내 Ubuntu·Amazon Linux 미러를 기본 사용)로 속도·대역폭·외부 접근 통제를 얻어요. 특정 버전을 고정·재현하려면 스냅숏 저장소를 쓰기도 해요.",
    ],
    points: [
      "저장소 = 패키지 + <b>서명된 메타데이터</b>",
      "Ubuntu <b>main · universe · -security</b> · RHEL <b>BaseOS · AppStream · EPEL</b>",
      "<b>/etc/apt/sources.list.d · /etc/yum.repos.d</b>, 키는 <b>signed-by</b>",
      "<b>apt update</b> = 목록 갱신(설치 아님)",
      "서드파티는 <b>공식 업체 저장소</b>, 우선순위·업그레이드 호환 주의, 미러·프록시",
    ],
    practice: [
      { tag: "Django", text: "운영 DB를 배포판 기본보다 새로운 PostgreSQL로 쓰려면 PGDG 공식 저장소를 추가해 postgresql-16 같은 버전 지정 패키지를 설치하세요. 메이저 버전이 패키지 이름에 들어 있어 apt upgrade로 갑자기 메이저 업그레이드되지 않아요." },
      { tag: "AWS", text: "프라이빗 서브넷의 EC2가 apt update에서 멈춘다면 저장소로 나가는 경로(NAT 게이트웨이 또는 S3 게이트웨이 엔드포인트 — Amazon Linux 저장소는 S3 기반)를 확인하세요. 인터넷이 없는 환경이라면 사내 미러나 프록시 저장소를 두어야 해요." },
    ],
    tables: [{
      title: "저장소 설정 비교",
      head: ["", "apt (Debian · Ubuntu)", "dnf (RHEL 계열)"],
      rows: [
        ["설정 위치", "/etc/apt/sources.list.d/", "/etc/yum.repos.d/"],
        ["서명 키", "signed-by=키 파일", "gpgcheck=1 · gpgkey="],
        ["목록 갱신", "apt update", "dnf makecache (자동)"],
        ["저장소 목록", "apt-cache policy", "dnf repolist"],
        ["확장 저장소", "PPA", "EPEL"],
      ],
    }],
    terms: [
      ["저장소", "패키지와 메타데이터를 제공하는 서버"],
      ["apt update", "저장소의 패키지 목록을 새로 받는 명령"],
      ["signed-by", "저장소별로 신뢰할 서명 키를 지정하는 apt 옵션"],
      ["EPEL", "RHEL 계열용 추가 패키지 저장소"],
      ["미러", "저장소 내용을 복제해 제공하는 서버"],
    ],
  },

  /* ---------- 10-3 찾기와 설치 ---------- */
  {
    id: "find-install", file: "ch10/03-find-install.html",
    title: "패키지 찾기와 설치",
    summary: "apt search·dnf search로 이름·설명을, apt show·dnf info로 상세를, dnf provides·apt-file로 '이 파일을 주는 패키지'를 찾는다. 설치는 apt install·dnf install, 내려받은 파일은 apt install ./파일.deb로 한다",
    analogy: {
      icon: "🔎", title: "부품 카탈로그 검색",
      text: [
        "'<b>나사 지름 5mm짜리 어디 있지?</b>'처럼, 필요한 <b>기능이나 파일 이름</b>으로 카탈로그를 뒤져 어떤 부품(패키지)인지 찾아요.",
        "주문(install)하면 그 부품에 필요한 <b>볼트·너트(의존성)</b>까지 함께 배송돼요.",
      ],
    },
    scene: {
      nodes: [
        { id: "q", kind: "box", label: "'pg_config가 없대요'", x: 20, y: 130, w: 200, h: 56, color: "red" },
        { id: "s", kind: "box", label: "apt search postgres · dnf search", x: 280, y: 30, w: 300, h: 44, color: "blue" },
        { id: "p", kind: "box", label: "dnf provides */pg_config · apt-file search", x: 280, y: 100, w: 300, h: 44, color: "purple" },
        { id: "sh", kind: "box", label: "apt show · dnf info (버전·의존성)", x: 280, y: 170, w: 300, h: 44, color: "orange", hidden: true },
        { id: "in", kind: "box", label: "apt install libpq-dev", x: 620, y: 100, w: 150, h: 60, color: "green", hidden: true },
        { id: "local", kind: "box", label: "apt install ./x.deb · dnf install ./x.rpm", x: 280, y: 250, w: 490, h: 44, color: "blue", hidden: true },
      ],
      links: [{ from: "q", to: "s" }, { from: "q", to: "p" }, { id: "li", from: "p", to: "in", hidden: true }],
    },
    steps: [
      { title: "이름·설명 검색", text: "<b>apt search 키워드</b>, <b>dnf search 키워드</b>로 패키지 이름과 설명에서 찾아요.",
        do: [{ move: { path: "q s", label: "search", color: "blue" } }] },
      { title: "파일로 찾기", text: "'<b>이 명령·파일은 어느 패키지에?</b>'는 <b>dnf provides</b>, Debian은 <b>apt-file search</b>(설치 필요)로 찾아요.",
        do: [{ move: { path: "q p", label: "provides", color: "purple" } }] },
      { title: "상세 확인", text: "<b>apt show · dnf info</b>로 버전, 크기, 의존성, 설명, 출처 저장소를 확인해요.",
        do: [{ show: "sh" }, { hl: "sh" }] },
      { title: "설치", text: "<b>sudo apt install 패키지</b>(먼저 apt update), <b>sudo dnf install 패키지</b>. 의존성이 함께 설치되고, -y는 확인 생략.",
        do: [{ show: "in li" }, { move: { path: "p in", label: "install", color: "green" } }] },
      { title: "로컬 파일", text: "내려받은 .deb·.rpm은 <b>apt install ./파일.deb</b>, <b>dnf install ./파일.rpm</b>으로 설치하면 의존성도 저장소에서 해결해요.",
        do: [{ show: "local" }, { hl: "local" }] },
    ],
    explain: [
      "<b>찾기</b>: (1) 이름·설명 검색 — <b>apt search 키워드</b>(apt-cache search), <b>dnf search 키워드</b>. 결과가 많으면 apt search --names-only '^python3-psycopg'처럼 좁혀요. (2) 상세 — <b>apt show 패키지</b>(버전, 의존성, 설명, 설치 크기), <b>apt-cache policy 패키지</b>(설치·후보 버전과 저장소 우선순위 — 어느 저장소 버전이 설치될지), apt list -a 패키지(가능한 모든 버전); <b>dnf info 패키지</b>, dnf list --showduplicates 패키지(모든 버전), dnf repoquery --requires 패키지(의존성). (3) <b>파일·명령으로 찾기</b> — 'pg_config: command not found'나 '헤더 파일이 없다'는 빌드 오류 때: <b>dnf provides '*/pg_config'</b>, Debian은 <b>apt-file search bin/pg_config</b>(apt install apt-file && apt-file update), 이미 설치된 파일의 소속은 dpkg -S /경로 / rpm -qf /경로. Ubuntu는 없는 명령을 치면 'command-not-found'가 설치할 패키지를 제안해 주기도 해요.",
      "<b>설치</b>: <b>sudo apt update && sudo apt install -y nginx</b>(update로 목록을 갱신한 뒤 설치), 특정 버전 — apt install nginx=1.24.0-2ubuntu1, 추천 패키지 제외 — --no-install-recommends(컨테이너 이미지 크기 절약). <b>sudo dnf install -y nginx</b>, 버전 — dnf install nginx-1.24.0, 그룹 — dnf group install 'Development Tools'(Debian은 build-essential 패키지). 설치 시 패키지의 설치 후 스크립트가 서비스 사용자 생성, systemd 유닛 등록, 기본 설정 배치를 하고, Debian 계열은 서비스를 바로 시작·enable하는 경우가 많아요(RHEL은 직접 enable --now). 설치 내역은 /var/log/apt/history.log, dnf history로 남아요.",
      "<b>로컬 파일과 주의</b>: 업체가 .deb·.rpm 파일을 직접 배포하면 <b>sudo apt install ./파일.deb</b>(./를 붙여야 경로로 인식, 의존성을 저장소에서 해결) 또는 dpkg -i 파일.deb(의존성 해결 안 함 → 실패 시 apt -f install), <b>sudo dnf install ./파일.rpm</b>(rpm -i보다 권장). 주의할 점: (1) 출처를 신뢰할 수 있는 파일만 — 패키지 설치 스크립트는 root로 실행돼요, (2) 이렇게 설치한 패키지는 저장소가 없으면 apt upgrade로 업데이트되지 않아요(업체 저장소 추가가 더 나음), (3) 컨테이너 이미지에서는 apt-get update && apt-get install -y --no-install-recommends … && rm -rf /var/lib/apt/lists/*를 <b>한 RUN</b>에 써서 캐시 문제와 이미지 크기를 줄여요, (4) 대화형 질문을 피하려면 DEBIAN_FRONTEND=noninteractive. 개발용 헤더·빌드 도구(libpq-dev, python3-dev, gcc)는 운영 이미지에 남기지 않도록 멀티 스테이지 빌드로 분리해요.",
    ],
    points: [
      "<b>apt search · dnf search</b>, 상세는 <b>apt show · dnf info</b>",
      "파일로 찾기: <b>dnf provides · apt-file search</b>, 설치된 파일은 <b>dpkg -S · rpm -qf</b>",
      "<b>apt update && apt install -y</b> · <b>dnf install -y</b>, 버전 지정 가능",
      "로컬 파일: <b>apt install ./x.deb · dnf install ./x.rpm</b>",
      "컨테이너: <b>--no-install-recommends</b> · 캐시 삭제 · noninteractive",
    ],
    practice: [
      { tag: "Django", text: "pip install psycopg2가 'pg_config executable not found'로 실패하면 Debian은 apt install libpq-dev python3-dev build-essential, RHEL은 dnf install libpq-devel python3-devel gcc가 필요해요. 빌드가 귀찮다면 psycopg[binary]나 psycopg2-binary(개발용)를 쓰는 방법도 있어요." },
      { tag: "실무", text: "Dockerfile에서 RUN apt-get update와 RUN apt-get install을 따로 쓰면 update 레이어가 캐시돼 오래된 목록으로 설치가 실패할 수 있어요. RUN apt-get update && apt-get install -y --no-install-recommends … && rm -rf /var/lib/apt/lists/*처럼 한 줄로 묶으세요." },
    ],
    tables: [{
      title: "찾기·설치 명령",
      head: ["하는 일", "apt", "dnf"],
      rows: [
        ["검색", "apt search kw", "dnf search kw"],
        ["상세", "apt show pkg", "dnf info pkg"],
        ["파일 제공 패키지", "apt-file search 경로", "dnf provides 경로"],
        ["설치", "apt install pkg", "dnf install pkg"],
        ["로컬 파일", "apt install ./x.deb", "dnf install ./x.rpm"],
        ["가능한 버전", "apt list -a pkg", "dnf list --showduplicates pkg"],
      ],
    }],
    terms: [
      ["apt install", "패키지와 의존성을 저장소에서 설치하는 명령"],
      ["dnf provides", "특정 파일을 제공하는 패키지를 찾는 명령"],
      ["apt-file", "아직 설치하지 않은 패키지의 파일 목록을 검색하는 도구"],
      ["-dev · -devel 패키지", "빌드에 필요한 헤더·라이브러리를 담은 개발용 패키지"],
      ["--no-install-recommends", "추천 패키지를 설치하지 않는 apt 옵션"],
    ],
  },

  /* ---------- 10-4 설치 목록 ---------- */
  {
    id: "list-installed", file: "ch10/04-list-installed.html",
    title: "설치된 패키지 확인",
    summary: "apt list --installed·dpkg -l, dnf list installed·rpm -qa로 설치 목록을, dpkg -L·rpm -ql로 패키지의 파일을, dpkg -S·rpm -qf로 파일의 소속을, 업그레이드 가능 목록과 이력으로 변경을 확인한다",
    analogy: {
      icon: "📦", title: "창고 재고 장부",
      text: [
        "창고 관리자는 <b>무엇이 몇 개, 언제 들어왔는지</b> 장부로 알고, 선반의 물건을 보고 <b>어느 납품 건인지</b>도 추적해요.",
        "패키지 DB가 서버의 재고 장부예요. '<b>이 파일 누구 거야?</b>', '<b>이 패키지는 어디에 뭘 깔았어?</b>'에 답해 줘요.",
      ],
    },
    scene: {
      nodes: [
        { id: "db", kind: "box", label: "패키지 DB", x: 300, y: 130, w: 180, h: 60, color: "green" },
        { id: "list", kind: "box", label: "apt list --installed · rpm -qa", x: 20, y: 30, w: 260, h: 44, color: "blue" },
        { id: "files", kind: "box", label: "dpkg -L nginx · rpm -ql nginx", x: 510, y: 30, w: 260, h: 44, color: "orange" },
        { id: "own", kind: "box", label: "dpkg -S /usr/sbin/nginx · rpm -qf", x: 510, y: 130, w: 260, h: 60, color: "purple", hidden: true },
        { id: "upg", kind: "box", label: "업데이트 가능 목록", x: 20, y: 130, w: 260, h: 60, color: "red", hidden: true },
        { id: "hist", kind: "box", label: "이력: /var/log/apt/history.log · dnf history", x: 20, y: 240, w: 400, h: 44, color: "blue", hidden: true },
        { id: "ver", kind: "box", label: "검증: debsums · rpm -V", x: 450, y: 240, w: 320, h: 44, color: "orange", hidden: true },
      ],
      links: [{ from: "list", to: "db" }, { from: "files", to: "db" }],
    },
    steps: [
      { title: "설치 목록", text: "<b>apt list --installed</b>, dpkg -l(상태 ii = 설치됨), <b>dnf list installed</b>, rpm -qa로 설치된 패키지와 버전을 봐요.",
        do: [{ move: { path: "list db", label: "목록", color: "blue" } }] },
      { title: "패키지의 파일", text: "<b>dpkg -L 패키지</b>, <b>rpm -ql 패키지</b>로 그 패키지가 설치한 파일 목록을 봐요. 설정·로그 위치를 찾을 때 유용해요.",
        do: [{ move: { path: "files db", label: "파일", color: "orange" } }] },
      { title: "파일의 소속", text: "반대로 <b>dpkg -S 경로</b>, <b>rpm -qf 경로</b>는 '이 파일은 어느 패키지 것?'에 답해요.",
        do: [{ show: "own" }, { hl: "own" }] },
      { title: "업데이트 대상", text: "<b>apt list --upgradable</b>(apt update 후), <b>dnf check-update</b>로 업데이트 가능한 패키지를 봐요.",
        do: [{ show: "upg" }, { hl: "upg" }] },
      { title: "이력과 검증", text: "언제 무엇이 설치·업그레이드됐는지 <b>history.log · dnf history</b>, 파일 변조는 <b>debsums · rpm -V</b>로 확인해요.",
        do: [{ show: "hist ver" }, { hl: "hist ver" }] },
    ],
    explain: [
      "<b>설치 목록</b>: Debian 계열 — <b>apt list --installed</b>(이름/저장소, 버전, 아키텍처, [installed,automatic] 표시 — automatic은 의존성으로 딸려 온 것), <b>dpkg -l</b>(첫 열 상태: <b>ii</b> 정상 설치, rc 삭제됐지만 설정 남음, iU 미완료), dpkg -l | grep nginx, dpkg-query -W -f='${Package} ${Version}\\n'(원하는 형식), apt-mark showmanual(직접 설치한 것만). RHEL 계열 — <b>dnf list installed</b>, <b>rpm -qa</b>(이름-버전-릴리스.아키텍처), rpm -qa --last(설치 시각순), rpm -q nginx(특정 패키지 버전), dnf repoquery --userinstalled. 버전만 빠르게: nginx -v처럼 프로그램 자체 옵션도 있지만 패키지 기준 버전이 보안 패치 판단에 정확해요(배포판은 버전 번호를 유지한 채 패치를 백포트하므로 릴리스 번호까지 봐야 해요).",
      "<b>파일과 패키지의 관계</b>: <b>dpkg -L 패키지</b> / <b>rpm -ql 패키지</b> — 그 패키지가 설치한 모든 파일(설정 파일만: rpm -qc, 문서: rpm -qd; Debian은 /var/lib/dpkg/info/패키지.conffiles). '설정 파일이 어디 있지?', 'systemd 유닛 이름이 뭐지?'를 찾을 때 유용해요. 반대로 <b>dpkg -S /usr/bin/convert</b> / <b>rpm -qf /usr/bin/convert</b> — 이 파일을 설치한 패키지. 어떤 패키지에도 속하지 않는 파일(직접 설치·빌드한 것)은 'no path found'·'not owned by any package'로 나와요 — /usr/local, /opt 아래에 있어야 할 것들이죠. 의존 관계: apt-cache depends·rdepends(누가 이걸 필요로 하나), dnf repoquery --whatrequires. 아직 설치 안 된 패키지의 파일은 10-3의 apt-file·dnf provides.",
      "<b>변경 추적과 점검</b>: 업데이트 대상 — <b>apt list --upgradable</b>(apt update 후), <b>dnf check-update</b>(종료 코드 100이면 업데이트 있음 — 스크립트용), dnf updateinfo list security(보안 업데이트만), Ubuntu는 로그인 메시지와 /var/lib/update-notifier. 이력 — /var/log/apt/history.log(명령·시각·대상)와 term.log, /var/log/dpkg.log, <b>dnf history</b>(번호별 트랜잭션, dnf history info N, dnf history undo N으로 되돌리기 가능). 무결성 — <b>rpm -V 패키지</b>(크기·권한·해시 변경 표시, rpm -Va 전체), Debian은 debsums -c 또는 dpkg --verify. 침해 조사나 '누가 시스템 파일을 고쳤나'를 볼 때 쓰고, 정기 점검에는 AIDE 같은 파일 무결성 도구가 더 적합해요. 여러 서버의 패키지 버전 비교는 목록을 뽑아 diff하거나, AWS Systems Manager 인벤토리 같은 도구로 수집해요.",
    ],
    points: [
      "목록: <b>apt list --installed · dpkg -l(ii)</b> · <b>dnf list installed · rpm -qa</b>",
      "패키지 → 파일: <b>dpkg -L · rpm -ql</b>",
      "파일 → 패키지: <b>dpkg -S · rpm -qf</b>",
      "업데이트 대상: <b>apt list --upgradable · dnf check-update</b>",
      "이력: <b>history.log · dnf history</b>, 검증: <b>rpm -V · debsums</b>",
    ],
    practice: [
      { tag: "Django", text: "보안 공지에서 'libxml2 특정 버전 이하가 취약'이라고 하면 dpkg -l libxml2* 또는 rpm -q libxml2로 정확한 패키지 버전·릴리스를 확인하세요. 배포판은 버전 번호는 그대로 두고 패치를 백포트하므로 배포판 보안 공지(USN, RHSA)와 대조해야 정확해요." },
      { tag: "AWS", text: "AWS Systems Manager 인벤토리를 켜면 EC2들의 설치 패키지 목록을 한곳에서 조회할 수 있어요. 수십 대 서버에서 특정 패키지 버전을 찾을 때 SSH로 하나씩 rpm -qa를 돌릴 필요가 없어요." },
    ],
    tables: [{
      title: "조회 명령 비교",
      head: ["질문", "Debian 계열", "RHEL 계열"],
      rows: [
        ["설치된 전체 목록", "apt list --installed · dpkg -l", "dnf list installed · rpm -qa"],
        ["패키지가 깐 파일", "dpkg -L pkg", "rpm -ql pkg"],
        ["이 파일의 패키지", "dpkg -S /path", "rpm -qf /path"],
        ["업데이트 가능", "apt list --upgradable", "dnf check-update"],
        ["설치 이력", "/var/log/apt/history.log", "dnf history"],
      ],
    }],
    terms: [
      ["dpkg -l", "Debian 계열의 설치 패키지 목록과 상태 조회"],
      ["rpm -qa", "RHEL 계열의 설치 패키지 전체 조회"],
      ["rpm -qf", "파일을 설치한 패키지를 찾는 명령"],
      ["백포트", "버전을 올리지 않고 새 버전의 수정 사항을 옛 버전에 적용하는 것"],
      ["dnf history", "패키지 트랜잭션 이력을 보고 되돌리는 명령"],
    ],
  },

  /* ---------- 10-5 업그레이드와 삭제 ---------- */
  {
    id: "upgrade-remove", file: "ch10/05-upgrade-remove.html",
    title: "업그레이드와 삭제",
    summary: "apt upgrade·dnf upgrade로 보안 패치를 적용하고, 필요하면 재시작한다. remove는 프로그램만, purge는 설정까지 지우고, autoremove로 남은 의존성을 정리한다. 중요한 패키지는 hold로 고정한다",
    analogy: {
      icon: "🔧", title: "자동차 정기 점검",
      text: [
        "차는 <b>정기 점검(업그레이드)</b>으로 부품을 갈아야 안전해요. 다만 경주 중에는 바꾸지 않고, 바꾼 뒤엔 <b>시운전(재시작·확인)</b>을 해요.",
        "폐차(삭제)할 땐 <b>차만</b> 넘길지(remove), <b>서류까지</b> 다 정리할지(purge) 정해요.",
      ],
    },
    scene: {
      nodes: [
        { id: "up", kind: "box", label: "apt update && apt upgrade · dnf upgrade", x: 20, y: 30, w: 400, h: 46, color: "green" },
        { id: "sec", kind: "box", label: "보안만: unattended-upgrades · dnf upgrade --security", x: 20, y: 95, w: 400, h: 46, color: "blue", hidden: true },
        { id: "rb", kind: "box", label: "재시작 필요? needrestart · needs-restarting -r", x: 20, y: 160, w: 400, h: 46, color: "orange", hidden: true },
        { id: "rm", kind: "box", label: "remove (설정 유지) · purge (설정까지)", x: 450, y: 30, w: 320, h: 46, color: "red" },
        { id: "ar", kind: "box", label: "autoremove (안 쓰는 의존성)", x: 450, y: 95, w: 320, h: 46, color: "orange", hidden: true },
        { id: "hold", kind: "box", label: "apt-mark hold · dnf versionlock", x: 450, y: 160, w: 320, h: 46, color: "purple", hidden: true },
        { id: "full", kind: "box", label: "메이저 버전 업그레이드: do-release-upgrade · 새 서버로 이전 권장", x: 20, y: 240, w: 750, h: 44, color: "blue", hidden: true },
      ],
      links: [],
    },
    steps: [
      { title: "업그레이드", text: "<b>apt update && apt upgrade</b>(설치된 패키지를 새 버전으로), <b>dnf upgrade</b>. 보안 패치를 위해 정기적으로 해요.",
        do: [{ hl: "up" }] },
      { title: "보안 자동 업데이트", text: "Ubuntu <b>unattended-upgrades</b>, RHEL <b>dnf-automatic</b>으로 보안 업데이트를 자동 적용할 수 있어요. dnf upgrade --security로 보안만.",
        do: [{ show: "sec" }, { hl: "sec" }] },
      { title: "재시작", text: "라이브러리가 바뀌면 그걸 쓰는 <b>서비스 재시작</b>, 커널·glibc가 바뀌면 <b>재부팅</b>이 필요해요. needrestart가 알려 줘요.",
        do: [{ show: "rb" }, { hl: "rb" }] },
      { title: "삭제", text: "<b>remove</b>는 프로그램만(설정 유지), <b>purge</b>는 설정까지 삭제. <b>autoremove</b>로 더 이상 필요 없는 의존성을 정리해요.",
        do: [{ show: "ar" }, { hl: "rm ar" }] },
      { title: "고정과 메이저 업그레이드", text: "자동 업그레이드되면 안 되는 패키지는 <b>hold·versionlock</b>. 배포판 메이저 업그레이드는 계획된 작업으로, 가능하면 새 서버로 이전해요.",
        do: [{ show: "hold full" }, { hl: "hold full" }] },
    ],
    explain: [
      "<b>업그레이드</b>: Debian 계열 — <b>apt update</b>(목록 갱신) → <b>apt upgrade</b>(설치된 패키지를 새 버전으로, 새 패키지 설치·기존 제거가 필요한 업그레이드는 보류) → <b>apt full-upgrade</b>(dist-upgrade — 의존성 변화로 필요하면 설치·제거도 함, 커널 메타 패키지 등). 특정 패키지만: apt install --only-upgrade nginx. RHEL 계열 — <b>dnf upgrade</b>(dnf update와 같음), dnf upgrade nginx, <b>dnf upgrade --security</b>, dnf check-update. 같은 배포판 버전 안의 업그레이드는 보안·버그 수정 위주라 비교적 안전하지만, 운영 서버는 (1) 스테이징에서 먼저, (2) 변경 내용(apt changelog, dnf updateinfo info) 확인, (3) 트래픽이 적은 시간, (4) 롤백 수단(스냅숏·AMI·이전 버전 설치) 준비 후 진행해요.",
      "<b>자동 보안 업데이트와 재시작</b>: Ubuntu·Debian은 <b>unattended-upgrades</b>(기본 설치·보안 저장소만 자동 적용, /etc/apt/apt.conf.d/50unattended-upgrades에서 자동 재부팅 시각 등 설정), RHEL은 <b>dnf-automatic</b>(dnf-automatic.timer, upgrade_type = security). 업그레이드 후 중요한 것은 <b>반영</b>이에요 — 이미 실행 중인 프로세스는 메모리에 옛 라이브러리를 그대로 들고 있어서, OpenSSL을 패치해도 nginx를 재시작하기 전까지는 취약한 상태예요. <b>needrestart</b>(Debian·Ubuntu, 재시작할 서비스 안내), <b>needs-restarting -r</b>(RHEL, 재부팅 필요 여부), /var/run/reboot-required(Ubuntu) 파일로 확인하고, 커널은 재부팅해야 새 버전이 적용돼요(라이브 패치 서비스 — Canonical Livepatch, kpatch로 일부 보완). 이런 이유로 오래 재부팅하지 않은 서버는 패치가 실제로 적용되지 않은 경우가 많아요.",
      "<b>삭제·고정·메이저 업그레이드</b>: 삭제 — <b>apt remove 패키지</b>(파일 제거, /etc의 설정은 남김 — dpkg -l의 rc 상태), <b>apt purge 패키지</b>(설정까지), <b>apt autoremove</b>(의존성으로 설치됐는데 이제 아무도 필요로 하지 않는 패키지 — 옛 커널 포함), apt clean·autoclean(내려받은 .deb 캐시 정리); dnf remove 패키지(dnf는 기본으로 안 쓰는 의존성도 함께 제거 — clean_requirements_on_remove), dnf autoremove. 삭제 전 '무엇이 같이 지워지는지' 목록을 꼭 읽어요. 고정 — <b>apt-mark hold 패키지</b>(unhold로 해제, apt-mark showhold), apt pinning(/etc/apt/preferences.d); <b>dnf versionlock add 패키지</b>(플러그인), exclude= 설정 — DB·쿠버네티스 구성 요소처럼 의도치 않은 업그레이드가 위험한 것에 써요. <b>배포판 메이저 업그레이드</b>(Ubuntu 22.04 → 24.04: do-release-upgrade, RHEL 8 → 9: Leapp)는 서드파티 저장소·설정 충돌 위험이 커서, 클라우드에서는 새 버전 OS로 새 서버를 만들어 이전하는 방식이 더 안전하고 일반적이에요. EOL(지원 종료)된 배포판은 보안 패치가 끊기므로 일정을 미리 확인해요.",
    ],
    points: [
      "<b>apt update → upgrade (→ full-upgrade)</b> · <b>dnf upgrade (--security)</b>",
      "자동 보안 패치: <b>unattended-upgrades · dnf-automatic</b>",
      "패치 후 <b>서비스 재시작·재부팅</b>해야 반영 (needrestart · needs-restarting)",
      "<b>remove</b>(설정 유지) · <b>purge</b>(설정까지) · <b>autoremove</b>",
      "<b>apt-mark hold · dnf versionlock</b>, 메이저 업그레이드는 새 서버로 이전 권장",
    ],
    practice: [
      { tag: "Django", text: "보안 업데이트로 openssl이나 libpq가 바뀌었다면 gunicorn·celery·nginx를 재시작해야 실제로 반영돼요. 배포 체크리스트에 'needrestart -r l로 재시작 필요 서비스 확인'을 넣어 두면 놓치지 않아요." },
      { tag: "AWS", text: "운영 EC2의 OS 패치는 AWS Systems Manager Patch Manager로 패치 기준선과 유지 관리 기간을 정해 일괄 적용·보고할 수 있어요. 오토 스케일링 그룹이라면 패치된 새 AMI로 시작 템플릿을 바꿔 인스턴스를 교체하는 방식이 더 깔끔해요." },
    ],
    tables: [{
      title: "업그레이드·삭제 명령",
      head: ["하는 일", "apt", "dnf"],
      rows: [
        ["모두 업그레이드", "apt upgrade · full-upgrade", "dnf upgrade"],
        ["보안만", "unattended-upgrades", "dnf upgrade --security"],
        ["삭제 (설정 유지)", "apt remove pkg", "dnf remove pkg"],
        ["설정까지 삭제", "apt purge pkg", "(rpmsave 파일 확인)"],
        ["남은 의존성 정리", "apt autoremove", "dnf autoremove"],
        ["버전 고정", "apt-mark hold pkg", "dnf versionlock add pkg"],
      ],
    }],
    terms: [
      ["apt upgrade", "설치된 패키지를 새 버전으로 올리는 명령"],
      ["purge", "패키지와 설정 파일까지 삭제하는 apt 동작"],
      ["autoremove", "더 이상 필요 없는 의존성 패키지를 제거하는 명령"],
      ["hold", "패키지를 현재 버전에 고정해 업그레이드를 막는 것"],
      ["unattended-upgrades", "보안 업데이트를 자동 적용하는 Debian·Ubuntu 도구"],
    ],
  },

  /* ---------- 10-6 Snap ---------- */
  {
    id: "snap", file: "ch10/06-snap.html",
    title: "Snap (범용 패키지)",
    summary: "Snap은 의존성을 함께 묶어 배포판과 무관하게 설치되는 Canonical의 패키지 형식이다. snapd가 자동 업데이트·샌드박스(confinement)·채널을 관리한다. Flatpak·AppImage와 비교하고 서버에서는 장단점을 따진다",
    analogy: {
      icon: "🍱", title: "도시락 vs 식당 재료",
      text: [
        "보통 패키지는 식당 주방의 <b>공용 재료(공유 라이브러리)</b>로 요리해요. 재료를 같이 써서 효율적이지만 재료 버전이 맞아야 해요.",
        "Snap은 <b>필요한 재료를 다 담은 도시락</b>이에요. 어느 식당(배포판)에서나 먹을 수 있지만 크고, 데우는 데(시작) 시간이 조금 더 걸려요.",
      ],
    },
    scene: {
      nodes: [
        { id: "sn", kind: "box", label: "snap (앱 + 의존성, squashfs)", x: 20, y: 40, w: 300, h: 50, color: "orange" },
        { id: "sd", kind: "box", label: "snapd", x: 380, y: 40, w: 160, h: 50, color: "green" },
        { id: "store", kind: "box", label: "Snap Store", x: 600, y: 40, w: 170, h: 50, color: "blue" },
        { id: "ch", kind: "box", label: "채널: stable · candidate · beta · edge", x: 20, y: 130, w: 370, h: 44, color: "purple", hidden: true },
        { id: "conf", kind: "box", label: "confinement: strict · classic", x: 410, y: 130, w: 360, h: 44, color: "red", hidden: true },
        { id: "auto", kind: "box", label: "자동 업데이트 · refresh.hold · revert", x: 20, y: 200, w: 370, h: 44, color: "green", hidden: true },
        { id: "alt", kind: "box", label: "대안: Flatpak · AppImage", x: 410, y: 200, w: 360, h: 44, color: "blue", hidden: true },
      ],
      links: [{ from: "store", to: "sd" }, { from: "sd", to: "sn" }],
    },
    steps: [
      { title: "번들 패키지", text: "snap은 앱과 <b>필요한 라이브러리를 함께 묶은</b> 압축 이미지(squashfs)예요. 배포판 라이브러리 버전과 무관하게 동작해요.",
        do: [{ hl: "sn" }] },
      { title: "snapd와 Store", text: "<b>snapd</b> 데몬이 <b>Snap Store</b>에서 받아 마운트해요. <b>snap install · list · remove · info</b>로 써요.",
        do: [{ move: { path: "store sd sn", label: "snap install", color: "green" } }] },
      { title: "채널", text: "같은 앱의 <b>stable·candidate·beta·edge</b> 채널과 버전 트랙(예: 1.30/stable)을 골라 설치해요.",
        do: [{ show: "ch" }, { hl: "ch" }] },
      { title: "샌드박스", text: "<b>strict</b>는 샌드박스로 시스템 접근을 제한하고(인터페이스로 허용), <b>classic</b>은 일반 프로그램처럼 전체 접근해요(--classic).",
        do: [{ show: "conf" }, { hl: "conf" }] },
      { title: "자동 업데이트와 대안", text: "snapd가 <b>하루 몇 번 자동 업데이트</b>하고, 문제가 생기면 <b>snap revert</b>로 이전 버전으로 돌려요. 대안으로 Flatpak·AppImage가 있어요.",
        do: [{ show: "auto alt" }, { hl: "auto alt" }] },
    ],
    explain: [
      "<b>Snap이란</b>: Canonical이 만든 <b>배포판 독립형 패키지</b> 형식이에요. 앱과 그 의존성(라이브러리, 런타임)을 하나의 읽기 전용 <b>squashfs 이미지</b>로 묶어 /snap/이름/리비전에 마운트하고, <b>snapd</b> 데몬이 설치·업데이트·샌드박스를 관리해요. 장점: (1) 배포판 라이브러리 버전과 충돌하지 않고, 업체가 최신 버전을 직접 배포, (2) 여러 리비전을 보관해 <b>원자적 업데이트와 롤백</b>(snap revert), (3) 샌드박스로 격리. 단점: 이미지가 크고, 첫 실행이 느릴 수 있으며, 업데이트 시점 통제가 약하고, Store가 Canonical 중앙 관리, 루프 장치 마운트가 df·lsblk 출력을 어지럽혀요. Ubuntu에서는 일부 패키지(예: 브라우저, LXD, 쿠버네티스 microk8s)가 apt 대신 snap으로 제공돼요.",
      "<b>사용법</b>: <b>snap find 키워드</b>, <b>snap info 이름</b>(채널·버전·설명), <b>sudo snap install 이름</b>(기본 stable), --channel=1.30/stable·--edge, <b>--classic</b>(classic confinement가 필요한 개발 도구 — code, kubectl, certbot 등), <b>snap list</b>(설치 목록·리비전·채널), sudo snap refresh(즉시 업데이트), snap refresh --hold=24h 또는 sudo snap set system refresh.timer=fri,03:00(업데이트 시간 조정), <b>sudo snap revert 이름</b>(이전 리비전으로), sudo snap remove 이름(--purge로 스냅숏 없이), snap changes(작업 이력), snap services(snap이 제공하는 서비스), snap connections 이름(허용된 인터페이스). confinement — <b>strict</b>(AppArmor·seccomp 샌드박스, 홈·네트워크 등 필요한 '인터페이스'만 연결), <b>classic</b>(제한 없음, 일반 패키지처럼), devmode(개발용).",
      "<b>서버에서의 판단과 대안</b>: 서버 운영에서는 '언제, 무엇이 바뀌었는지' 통제가 중요하므로, 자동 업데이트가 기본인 snap은 장애 시점을 예측하기 어렵게 만들 수 있어요 — 운영 핵심 구성 요소(웹 서버, DB, 런타임)는 apt 저장소·컨테이너 이미지로 관리하고, snap을 쓴다면 업데이트 시간 창(refresh.timer)과 hold를 설정해요. certbot처럼 snap이 공식 권장 설치 방법인 도구도 있어요. 다른 범용 형식: <b>Flatpak</b>(Flathub, 주로 데스크톱 GUI 앱, 런타임 공유), <b>AppImage</b>(설치 없는 단일 실행 파일), 그리고 서버 애플리케이션 배포의 사실상 표준이 된 <b>컨테이너 이미지</b>(Docker·OCI, 17장)가 같은 문제(의존성 충돌 없이 어디서나 실행)를 다른 방식으로 풀어요. Ubuntu에서 apt install firefox가 snap을 설치하는 것처럼 apt와 snap이 섞여 있으니 snap list로 함께 확인해요.",
    ],
    points: [
      "Snap = <b>앱 + 의존성 번들</b>(squashfs), 배포판 독립",
      "<b>snapd · Snap Store</b>, snap find · install · list · remove",
      "<b>채널</b>(stable · edge · 트랙), confinement <b>strict · classic</b>",
      "<b>자동 업데이트 · revert</b>, 서버는 refresh.timer · hold로 통제",
      "대안: <b>Flatpak · AppImage</b>, 서버 앱 배포는 <b>컨테이너</b>",
    ],
    practice: [
      { tag: "Django", text: "Let's Encrypt 인증서 발급 도구 certbot은 공식 문서가 snap 설치(sudo snap install --classic certbot)를 권장해요. 갱신은 snap이 제공하는 타이머가 자동으로 하니, systemctl list-timers와 sudo certbot renew --dry-run으로 갱신이 잘 되는지 확인하세요." },
      { tag: "AWS", text: "Ubuntu AMI의 amazon-ssm-agent는 snap으로 설치돼 있어요. systemctl status snap.amazon-ssm-agent.amazon-ssm-agent처럼 서비스 이름이 snap.으로 시작하니, 에이전트 문제를 볼 땐 snap list와 이 서비스 이름을 기억하세요." },
    ],
    tables: [{
      title: "범용 패키지 형식 비교",
      head: ["형식", "배포", "특징", "주 용도"],
      rows: [
        ["Snap", "Snap Store (snapd)", "자동 업데이트 · 샌드박스 · 롤백", "Ubuntu 앱 · 도구"],
        ["Flatpak", "Flathub 등", "런타임 공유 · 샌드박스", "데스크톱 GUI 앱"],
        ["AppImage", "파일 직접 배포", "설치 없는 단일 파일", "휴대용 앱"],
        ["컨테이너 이미지", "레지스트리", "프로세스 격리 · 불변 배포", "서버 애플리케이션"],
      ],
    }],
    terms: [
      ["Snap", "의존성을 묶어 배포판과 무관하게 설치되는 패키지 형식"],
      ["snapd", "snap 설치·업데이트·샌드박스를 관리하는 데몬"],
      ["채널", "같은 snap의 안정성 단계별 배포 경로 (stable · edge 등)"],
      ["confinement", "snap의 샌드박스 수준 (strict · classic)"],
      ["Flatpak", "주로 데스크톱 앱용 배포판 독립 패키지 형식"],
    ],
  },
];
