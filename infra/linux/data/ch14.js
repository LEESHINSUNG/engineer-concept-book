/* 챕터 14. SSH·방화벽·파일 전송 */
window.BOOK.chapters.find((c) => c.id === "ch14").concepts = [
  /* ---------- 14-1 Netfilter ---------- */
  {
    id: "netfilter", file: "ch14/01-netfilter.html",
    title: "Netfilter와 방화벽",
    summary: "Netfilter는 커널 안의 패킷 처리 장치로, iptables·nftables가 규칙을 넣는다. 들어오는(INPUT)·나가는(OUTPUT)·지나가는(FORWARD) 패킷을 규칙 순서대로 검사해 허용·차단하고, NAT로 주소를 바꾼다. ufw·firewalld는 이를 쉽게 다루는 도구다",
    analogy: {
      icon: "🚧", title: "건물 출입 검문소",
      text: [
        "건물에는 <b>들어오는 문(INPUT)</b>, <b>나가는 문(OUTPUT)</b>, <b>통과하는 복도(FORWARD)</b>에 검문소가 있어요. 경비원은 <b>규칙표를 위에서부터</b> 읽어 처음 맞는 규칙대로 처리해요.",
        "규칙표 맨 아래에는 '<b>나머지는 모두 거부</b>' 같은 <b>기본 정책</b>이 있어요.",
      ],
    },
    scene: {
      nodes: [
        { id: "in", kind: "box", label: "들어오는 패킷", x: 20, y: 130, w: 150, h: 50, color: "blue" },
        { id: "pre", kind: "box", label: "PREROUTING (DNAT)", x: 200, y: 130, w: 170, h: 50, color: "purple" },
        { id: "input", kind: "box", label: "INPUT → 로컬 프로세스", x: 410, y: 40, w: 220, h: 50, color: "green" },
        { id: "fwd", kind: "box", label: "FORWARD (라우터)", x: 410, y: 130, w: 220, h: 50, color: "orange" },
        { id: "post", kind: "box", label: "POSTROUTING (SNAT · MASQ)", x: 410, y: 220, w: 220, h: 50, color: "purple" },
        { id: "out", kind: "box", label: "OUTPUT", x: 660, y: 40, w: 110, h: 50, color: "green" },
        { id: "rule", kind: "box", label: "규칙: 22 허용 · ESTABLISHED 허용 · 나머지 DROP", x: 20, y: 290, w: 750, h: 36, color: "red", hidden: true },
      ],
      links: [{ from: "in", to: "pre" }, { from: "pre", to: "input" }, { from: "pre", to: "fwd" }, { from: "fwd", to: "post" }, { from: "input", to: "out", dashed: true }],
    },
    steps: [
      { title: "Netfilter", text: "커널 네트워크 스택 곳곳에 <b>훅(hook)</b>이 있어 패킷이 지나갈 때 규칙을 적용해요. 이 장치가 <b>Netfilter</b>이고, 규칙은 iptables·nftables로 넣어요.",
        do: [{ hl: "pre input fwd post" }] },
      { title: "INPUT", text: "<b>이 서버로 오는</b> 패킷은 INPUT 체인을 거쳐요. 서버 방화벽 규칙은 대부분 여기에 둬요.",
        do: [{ move: { path: "in pre input", label: "내게 오는 것", color: "green" } }] },
      { title: "FORWARD와 NAT", text: "<b>다른 곳으로 지나가는</b> 패킷은 FORWARD(라우터·도커). 주소 바꾸기는 PREROUTING(DNAT·포트 포워딩)과 POSTROUTING(SNAT·MASQUERADE).",
        do: [{ move: { path: "in pre fwd post", label: "통과", color: "orange" } }] },
      { title: "규칙과 순서", text: "규칙은 <b>위에서부터</b> 검사해 처음 맞는 것의 동작(<b>ACCEPT·DROP·REJECT</b>)을 따르고, 끝까지 없으면 <b>기본 정책</b>을 따라요.",
        do: [{ show: "rule" }, { hl: "rule" }] },
      { title: "상태 추적", text: "<b>conntrack</b>이 연결 상태를 기억해서 'ESTABLISHED·RELATED 허용' 한 줄로 응답 패킷을 통과시켜요. 그래서 규칙이 단순해져요.",
        do: [{ hl: "input rule" }] },
    ],
    explain: [
      "<b>Netfilter 구조</b>: Netfilter는 리눅스 커널의 패킷 필터링·NAT·패킷 변경 프레임워크로, 네트워크 스택의 정해진 지점(<b>훅</b>)에서 패킷을 가로채 규칙을 적용해요. 훅(=기본 체인): <b>PREROUTING</b>(들어온 직후, 라우팅 결정 전 — 목적지 NAT·포트 포워딩), <b>INPUT</b>(이 호스트의 프로세스로 가는 패킷 — 서버 방화벽의 핵심), <b>FORWARD</b>(다른 곳으로 지나가는 패킷 — 라우터·NAT 게이트웨이·도커 컨테이너 트래픽), <b>OUTPUT</b>(이 호스트가 보내는 패킷), <b>POSTROUTING</b>(나가기 직전 — 출발지 NAT·MASQUERADE). 규칙은 용도별 <b>테이블</b>(filter — 허용·차단, nat — 주소 변환, mangle — 패킷 표시, raw)에 나뉘어 있어요. <b>conntrack</b>(연결 추적)은 각 연결의 상태(NEW, ESTABLISHED, RELATED, INVALID)를 기억해, '이미 허용된 연결의 응답은 통과'처럼 상태 기반(stateful) 방화벽을 가능하게 해요.",
      "<b>iptables와 nftables</b>: <b>iptables</b>는 오래 쓰인 사용자 도구 — sudo iptables -L -n -v --line-numbers(규칙 보기), iptables -A INPUT -p tcp --dport 22 -s 203.0.113.0/24 -j ACCEPT(추가), -I(맨 앞 삽입), -D(삭제), -P INPUT DROP(기본 정책), -m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT, NAT 예: iptables -t nat -A POSTROUTING -o ens5 -j MASQUERADE. 동작: <b>ACCEPT</b>(허용), <b>DROP</b>(조용히 버림 — 상대는 타임아웃), <b>REJECT</b>(거부 응답 — 상대는 즉시 refused), LOG. <b>nftables</b>(nft)는 후속 프레임워크로 IPv4·IPv6를 한 규칙 세트로, 집합(set)·맵으로 효율적으로 표현해요(nft list ruleset). 최신 배포판의 iptables 명령은 대개 iptables-nft로 내부적으로 nftables를 써요. 규칙은 메모리에 있어 재부팅하면 사라지므로 iptables-save/restore(iptables-persistent), /etc/nftables.conf, 또는 아래 관리 도구로 영구화해요.",
      "<b>관리 도구와 실무</b>: 직접 규칙을 다루는 대신 <b>ufw</b>(Ubuntu — sudo ufw allow 22/tcp, ufw allow from 10.0.0.0/16 to any port 5432, ufw enable, ufw status numbered)나 <b>firewalld</b>(RHEL — 영역(zone) 개념, firewall-cmd --permanent --add-service=https, --add-port=8000/tcp, --reload)를 많이 써요. 원칙: (1) <b>기본 거부, 필요한 것만 허용</b>, (2) 원격 서버에서 방화벽을 켜기 전 <b>SSH 허용 규칙부터</b> 넣기 — 순서를 틀리면 즉시 접속이 끊겨요(콘솔 접근 수단 확보), (3) DB·Redis 같은 내부 서비스는 출발지 대역으로 제한, (4) <b>도커</b>는 자체 iptables 규칙(DOCKER 체인)을 추가해 -p로 공개한 포트가 ufw 규칙을 우회할 수 있어요 — 127.0.0.1:5432:5432처럼 바인딩 주소를 지정하거나 DOCKER-USER 체인을 써요. 클라우드에서는 <b>보안 그룹·NACL</b>이 인스턴스 밖의 방화벽 역할을 하므로, 호스트 방화벽은 다층 방어로 함께 쓰거나 보안 그룹에 일원화하는 정책을 팀에서 정해요.",
    ],
    points: [
      "<b>Netfilter</b> = 커널 패킷 처리, <b>iptables · nftables</b>로 규칙",
      "체인: <b>PREROUTING · INPUT · FORWARD · OUTPUT · POSTROUTING</b>",
      "위에서부터 첫 일치 → <b>ACCEPT · DROP · REJECT</b>, 기본 정책",
      "<b>conntrack</b>: ESTABLISHED,RELATED 허용으로 상태 기반",
      "<b>ufw · firewalld</b>, SSH 허용 먼저, 도커 우회 주의, 보안 그룹과 다층",
    ],
    practice: [
      { tag: "Django", text: "Docker Compose로 PostgreSQL을 ports: '5432:5432'로 띄우면 ufw로 막아 둬도 도커 규칙 때문에 외부에서 접근 가능해질 수 있어요. 앱과 같은 Compose 네트워크 안에서만 쓰면 ports를 아예 빼고, 꼭 필요하면 '127.0.0.1:5432:5432'로 바인딩하세요." },
      { tag: "AWS", text: "EC2는 보안 그룹이 1차 방화벽이에요. 호스트 방화벽(ufw·firewalld)까지 켤 때는 22번 허용을 먼저 넣고, 혹시 잠기면 EC2 Serial Console이나 SSM으로 들어갈 수 있게 준비하세요. 보안 그룹은 상태 기반이라 응답 트래픽 규칙이 따로 필요 없어요." },
    ],
    tables: [{
      title: "방화벽 도구 비교",
      head: ["도구", "주 사용", "예"],
      rows: [
        ["iptables", "전통적 규칙 직접 작성", "iptables -A INPUT -p tcp --dport 22 -j ACCEPT"],
        ["nftables (nft)", "현대 프레임워크", "nft list ruleset"],
        ["ufw", "Ubuntu 간편 도구", "ufw allow 443/tcp"],
        ["firewalld", "RHEL 영역 기반 도구", "firewall-cmd --add-service=https --permanent"],
        ["보안 그룹", "클라우드 인스턴스 밖", "인바운드 규칙"],
      ],
    }],
    terms: [
      ["Netfilter", "리눅스 커널의 패킷 필터링·NAT 프레임워크"],
      ["체인", "패킷이 지나가는 지점별 규칙 목록 (INPUT 등)"],
      ["conntrack", "연결 상태를 추적하는 Netfilter 기능"],
      ["DROP vs REJECT", "조용히 버림(타임아웃) vs 거부 응답(즉시 실패)"],
      ["MASQUERADE", "나가는 패킷의 출발지를 인터페이스 주소로 바꾸는 NAT"],
    ],
  },

  /* ---------- 14-2 SSH ---------- */
  {
    id: "ssh", file: "ch14/02-ssh.html",
    title: "SSH",
    summary: "SSH는 암호화된 원격 접속 프로토콜이다. 공개 키 인증(ssh-keygen → authorized_keys), ~/.ssh/config, 에이전트, 포트 포워딩·점프 호스트를 쓰고, 서버는 sshd_config로 비밀번호·root 로그인을 막아 강화한다",
    analogy: {
      icon: "🔑", title: "자물쇠와 열쇠",
      text: [
        "나는 <b>열쇠(개인 키)</b>를 품에 두고, 서버 문에는 그 열쇠에 맞는 <b>자물쇠(공개 키)</b>를 달아 둬요. 자물쇠는 누가 봐도 괜찮지만 열쇠는 절대 넘기면 안 돼요.",
        "비밀번호처럼 외워서 말할 필요가 없으니 엿들어도 소용없고, 무차별 대입도 통하지 않아요.",
      ],
    },
    scene: {
      nodes: [
        { id: "me", kind: "device", icon: "💻", label: "내 PC (개인 키)", x: 90, y: 110, size: 52 },
        { id: "srv", kind: "box", label: "서버 sshd (22)", x: 560, y: 80, w: 210, h: 56, color: "green" },
        { id: "ak", kind: "box", label: "~/.ssh/authorized_keys (공개 키)", x: 520, y: 170, w: 250, h: 44, color: "orange" },
        { id: "gen", kind: "box", label: "ssh-keygen -t ed25519 · ssh-copy-id", x: 20, y: 210, w: 360, h: 44, color: "blue", hidden: true },
        { id: "cfg", kind: "box", label: "~/.ssh/config: Host · User · IdentityFile · ProxyJump", x: 20, y: 270, w: 480, h: 44, color: "purple", hidden: true },
        { id: "hard", kind: "box", label: "비밀번호·root 로그인 금지", x: 520, y: 240, w: 250, h: 74, color: "red", hidden: true },
        { id: "tun", kind: "box", label: "ssh -L 5432:db:5432 (터널)", x: 260, y: 20, w: 280, h: 40, color: "orange", hidden: true },
      ],
      links: [{ from: "me", to: "srv" }, { from: "srv", to: "ak", dashed: true }],
    },
    steps: [
      { title: "암호화된 접속", text: "SSH는 <b>암호화된 채널</b>로 원격 쉘·명령 실행·파일 전송을 해요. 처음 접속 때 <b>서버의 호스트 키</b>를 확인해 known_hosts에 저장해요.",
        do: [{ move: { path: "me srv", label: "ssh user@host", color: "green" } }] },
      { title: "키 만들기", text: "<b>ssh-keygen -t ed25519</b>로 개인 키·공개 키 쌍을 만들고, <b>ssh-copy-id</b>로 공개 키를 서버의 authorized_keys에 넣어요. 개인 키는 암호(passphrase)로 보호해요.",
        do: [{ show: "gen" }, { hl: "gen ak" }] },
      { title: "설정 파일", text: "<b>~/.ssh/config</b>에 Host 별명, User, IdentityFile, Port, <b>ProxyJump</b>(배스천 경유)를 적으면 ssh prod 한 단어로 접속해요.",
        do: [{ show: "cfg" }, { hl: "cfg" }] },
      { title: "포트 포워딩", text: "<b>ssh -L 로컬포트:대상:포트</b>로 서버를 거쳐 내부 DB 등에 안전하게 접속하는 <b>터널</b>을 만들어요.",
        do: [{ show: "tun" }, { hl: "tun" }] },
      { title: "서버 강화", text: "<b>sshd_config</b>에서 비밀번호 로그인·root 로그인을 끄고(<b>sshd -t</b>로 검사 후 reload), fail2ban·접속 IP 제한을 함께 써요.",
        do: [{ show: "hard" }, { hl: "hard" }] },
    ],
    explain: [
      "<b>SSH의 동작</b>: SSH(Secure Shell, 기본 TCP 22)는 클라이언트와 서버 사이에 <b>암호화된 채널</b>을 만들어 원격 쉘, 명령 실행(ssh host 'df -h'), 파일 전송(scp·sftp·rsync, 14-3), 포트 포워딩을 제공해요. 연결 시 (1) 키 교환으로 세션 암호 키를 만들고, (2) 클라이언트가 <b>서버의 호스트 키</b>를 ~/.ssh/known_hosts와 비교해 서버가 진짜인지 확인해요 — 처음 접속 때 지문(fingerprint)을 묻는 이유이고, 나중에 'REMOTE HOST IDENTIFICATION HAS CHANGED' 경고가 나면 서버 재설치 또는 중간자 공격이니 확인 후 ssh-keygen -R host로 지워요, (3) 사용자를 인증해요(공개 키, 비밀번호 등). 서버 쪽은 <b>sshd</b>(서비스 이름 ssh 또는 sshd), 설정은 /etc/ssh/sshd_config와 /etc/ssh/sshd_config.d/*.conf예요.",
      "<b>공개 키 인증과 클라이언트 설정</b>: <b>ssh-keygen -t ed25519 -C '설명'</b>으로 키 쌍 생성(~/.ssh/id_ed25519 개인 키 — <b>절대 공유 금지, 600 권한, passphrase 권장</b> / id_ed25519.pub 공개 키). 공개 키를 서버 사용자의 <b>~/.ssh/authorized_keys</b>(디렉터리 700, 파일 600)에 한 줄로 추가 — ssh-copy-id user@host가 대신해 줘요. 서버는 클라이언트가 개인 키를 가지고 있음을 서명으로 확인할 뿐 키 자체를 받지 않아요. <b>ssh-agent</b>(ssh-add)로 passphrase를 한 번만 입력하고, 에이전트 전달(-A)은 중간 서버가 해킹되면 악용될 수 있어 대신 <b>ProxyJump</b>(-J)를 써요. <b>~/.ssh/config</b> 예: Host prod / HostName 203.0.113.10 / User ubuntu / IdentityFile ~/.ssh/prod_ed25519 / ProxyJump bastion — 그러면 ssh prod, scp file prod:/tmp/가 돼요. ServerAliveInterval 60은 유휴 연결 끊김을 막아요.",
      "<b>포트 포워딩과 서버 강화</b>: <b>로컬 포워딩</b> ssh -L 15432:db.internal:5432 bastion → 내 PC의 localhost:15432가 bastion을 거쳐 내부 DB로 연결(DB를 인터넷에 열지 않고 접속), <b>원격 포워딩</b> ssh -R(서버 쪽 포트를 내 PC로 — 보안상 주의), <b>동적 포워딩</b> ssh -D 1080(SOCKS 프록시). -N(명령 없이 터널만), -f(백그라운드). <b>sshd 강화</b>: PasswordAuthentication no(키만), <b>PermitRootLogin no</b>(또는 prohibit-password), AllowUsers·AllowGroups로 접속 가능 사용자 제한, MaxAuthTries 3, 필요 없으면 X11Forwarding·AllowTcpForwarding no, 최신 OpenSSH의 안전한 기본 알고리즘 유지. 변경 후 <b>sudo sshd -t</b>(문법 검사) → reload, 그리고 <b>기존 세션을 유지한 채</b> 새 터미널로 접속 시험(1-5). 추가로 fail2ban, 접속 IP 제한(보안 그룹), 포트 변경(소음 감소일 뿐 보안 대책은 아님), 2단계 인증·SSH 인증서(CA 서명), 그리고 클라우드에서는 SSH 포트를 아예 닫고 SSM Session Manager·EC2 Instance Connect를 쓰는 방식이 늘고 있어요.",
    ],
    points: [
      "SSH = <b>암호화 원격 접속</b>(22), 호스트 키는 <b>known_hosts</b>",
      "<b>ssh-keygen -t ed25519 → ssh-copy-id → authorized_keys</b>(700/600)",
      "<b>~/.ssh/config</b>(Host · User · IdentityFile · <b>ProxyJump</b>), ssh-agent",
      "터널: <b>ssh -L 로컬:대상:포트</b> · -D · -N",
      "강화: <b>PasswordAuthentication no · PermitRootLogin no · sshd -t</b>, SSM",
    ],
    practice: [
      { tag: "Django", text: "운영 PostgreSQL이 프라이빗 서브넷에 있다면 ssh -N -L 15432:db.internal:5432 bastion으로 터널을 열고, 로컬 DBeaver나 psql로 localhost:15432에 접속하세요. DB를 인터넷에 열 필요가 없어요." },
      { tag: "AWS", text: "팀원이 늘면 개인 키 배포·회수가 부담이에요. SSM Session Manager를 쓰면 SSH 포트를 닫은 채 IAM 권한으로 접속하고 세션 기록까지 남길 수 있어요. SSM도 aws ssm start-session으로 포트 포워딩을 지원해요." },
    ],
    tables: [{
      title: "SSH 자주 쓰는 명령",
      head: ["명령", "용도"],
      rows: [
        ["ssh-keygen -t ed25519", "키 쌍 생성"],
        ["ssh-copy-id user@host", "공개 키 등록"],
        ["ssh -J bastion user@private", "점프 호스트 경유"],
        ["ssh -N -L 15432:db:5432 host", "로컬 포트 포워딩 (터널)"],
        ["ssh-keygen -R host", "known_hosts에서 옛 키 삭제"],
        ["sudo sshd -t", "sshd 설정 문법 검사"],
      ],
    }],
    terms: [
      ["SSH", "암호화된 원격 접속·명령 실행 프로토콜"],
      ["공개 키 인증", "개인 키 서명을 공개 키로 검증하는 로그인 방식"],
      ["authorized_keys", "로그인을 허용할 공개 키 목록 파일"],
      ["ProxyJump", "배스천 같은 중간 호스트를 거쳐 접속하는 SSH 옵션"],
      ["포트 포워딩", "SSH 연결을 통해 다른 포트로 트래픽을 전달하는 터널"],
    ],
  },

  /* ---------- 14-3 파일 전송 ---------- */
  {
    id: "file-transfer", file: "ch14/03-file-transfer.html",
    title: "파일 전송 (scp · sftp · rsync)",
    summary: "서버 간 파일 전송은 SSH 위에서 한다. scp는 간단 복사, sftp는 대화형, rsync는 차이만 보내고 이어 하기·삭제 동기화가 되는 표준 도구다. HTTP 다운로드는 curl·wget, 클라우드 저장소는 aws s3를 쓴다",
    analogy: {
      icon: "🚚", title: "택배 vs 이사 업체",
      text: [
        "<b>scp</b>는 상자 몇 개를 보내는 <b>택배</b>예요. 간단하지만 매번 전부 보내요.",
        "<b>rsync</b>는 <b>이사 업체</b>예요. 새 집에 이미 있는 짐은 건너뛰고 <b>바뀐 것만</b> 옮기고, 중간에 멈춰도 이어서 해요.",
      ],
    },
    scene: {
      nodes: [
        { id: "src", kind: "box", label: "로컬 /srv/app/", x: 20, y: 120, w: 180, h: 56, color: "blue" },
        { id: "ssh", kind: "box", label: "SSH 암호화 채널", x: 300, y: 120, w: 180, h: 56, color: "purple" },
        { id: "dst", kind: "box", label: "원격 server:/srv/app/", x: 580, y: 120, w: 190, h: 56, color: "green" },
        { id: "scp", kind: "box", label: "scp -r a server:/b (단순 복사)", x: 20, y: 20, w: 360, h: 40, color: "orange", hidden: true },
        { id: "rs", kind: "box", label: "rsync -avz --delete src/ server:/dst/ (차이만)", x: 400, y: 20, w: 370, h: 40, color: "green", hidden: true },
        { id: "sftp", kind: "box", label: "sftp: 대화형 (get · put)", x: 20, y: 230, w: 360, h: 40, color: "purple", hidden: true },
        { id: "http", kind: "box", label: "curl -fLO · wget · aws s3 cp/sync", x: 400, y: 230, w: 370, h: 40, color: "blue", hidden: true },
        { id: "slash", kind: "box", label: "끝 슬래시: src/ = 내용물, src = 디렉터리째", x: 20, y: 285, w: 750, h: 36, color: "red", hidden: true },
      ],
      links: [{ from: "src", to: "ssh" }, { from: "ssh", to: "dst" }],
    },
    steps: [
      { title: "SSH 위의 전송", text: "scp·sftp·rsync는 모두 <b>SSH 채널</b>을 써서 전송이 암호화되고, SSH 키·config(ProxyJump)를 그대로 써요.",
        do: [{ move: { path: "src ssh dst", label: "암호화", color: "purple" } }] },
      { title: "scp", text: "<b>scp 파일 user@host:경로</b>, 디렉터리는 <b>-r</b>. 간단하지만 매번 전체를 보내고 중단되면 처음부터예요.",
        do: [{ show: "scp" }, { hl: "scp" }] },
      { title: "rsync", text: "<b>rsync -avz</b>는 <b>바뀐 파일·부분만</b> 보내고 권한·시각을 유지해요. <b>--delete</b>로 원본에 없는 파일도 지워 똑같이 맞춰요. <b>-n</b>(dry-run)으로 먼저 확인!",
        do: [{ show: "rs" }, { hl: "rs" }] },
      { title: "끝 슬래시", text: "rsync에서 <b>src/</b>는 '내용물'을, <b>src</b>는 '디렉터리째'를 뜻해요. --delete와 함께 틀리면 큰일 나요.",
        do: [{ show: "slash" }, { hl: "slash" }] },
      { title: "그 밖의 방법", text: "<b>sftp</b>(대화형), HTTP 다운로드는 <b>curl -fLO · wget</b>, S3는 <b>aws s3 cp/sync</b>를 써요.",
        do: [{ show: "sftp http" }, { hl: "sftp http" }] },
    ],
    explain: [
      "<b>scp와 sftp</b>: <b>scp</b>(secure copy) — scp 파일 user@host:/경로(올리기), scp user@host:/경로 .(내려받기), -r(디렉터리), -P 포트(대문자), -i 키, -J 점프 호스트, ~/.ssh/config의 별명도 사용 가능(scp app.tar.gz prod:/tmp/). 간단하지만 매번 전체를 보내고, 중단되면 처음부터예요. 최신 OpenSSH의 scp는 내부적으로 SFTP 프로토콜을 써요. <b>sftp</b> — 대화형 세션(sftp prod → ls, cd, get, put, mget, lcd), 배치(-b 파일). 업체와 파일을 주고받을 때 SFTP 전용 계정(ChrootDirectory로 디렉터리 가두기, ForceCommand internal-sftp)을 만들어 쉘 접근 없이 파일만 교환하게 하는 경우가 많아요. 예전 FTP는 암호화되지 않으니 쓰지 않아요(필요하면 FTPS).",
      "<b>rsync</b>: 원본과 대상을 비교해 <b>달라진 파일, 그것도 달라진 부분만</b> 전송하는 동기화 도구예요(로컬끼리도, SSH 원격으로도). 핵심 옵션: <b>-a</b>(아카이브 = 재귀 + 권한·소유자·시각·링크 유지), <b>-v</b>(자세히), <b>-z</b>(압축 전송), <b>--progress</b>·-P(진행률 + 부분 전송 유지 → <b>이어 하기</b>), <b>--delete</b>(원본에 없는 파일을 대상에서 삭제 — 미러링), <b>-n / --dry-run</b>(실제로 하지 않고 무엇이 바뀔지만 출력 — --delete 전에 필수), --exclude='*.pyc' --exclude=node_modules, -e 'ssh -p 2222', -H·-A·-X(하드 링크·ACL·확장 속성), --bwlimit(대역폭 제한), --checksum(시각·크기 대신 해시로 비교). <b>끝 슬래시 규칙</b>: rsync -a src/ dst/는 src의 '내용물'을 dst에, rsync -a src dst/는 dst/src를 만들어요. --delete와 잘못된 경로가 만나면 대상 전체가 지워질 수 있어 항상 dry-run부터 해요.",
      "<b>기타 전송 수단과 판단</b>: HTTP(S) 다운로드 — <b>curl -fLO URL</b>(-f 실패 시 오류 코드, -L 리다이렉트 따라가기, -O 원래 이름으로 저장, -C - 이어 받기), <b>wget URL</b>(-c 이어 받기). 받은 파일은 공급자가 제공한 <b>체크섬</b>(sha256sum -c)이나 서명으로 검증해요. 대용량·다수 파일 — tar로 묶어 파이프: tar czf - dir | ssh host 'tar xzf - -C /dst'. 클라우드 — <b>aws s3 cp/sync</b>(멀티파트·병렬 자동), 서버 간 대용량은 S3를 중간 저장소로 쓰는 게 흔하고, AWS DataSync·Transfer Family(관리형 SFTP)도 있어요. 배포 관점에서는 '서버에 scp로 코드를 올리는' 방식보다 Git·CI/CD·컨테이너 이미지·아티팩트 저장소를 쓰는 것이 재현성과 추적성이 좋아요. 정기 백업 동기화는 rsync를 systemd 타이머로 돌리거나 restic·borg 같은 백업 도구(중복 제거·암호화·스냅숏)를 써요.",
    ],
    points: [
      "<b>scp · sftp · rsync</b>는 모두 <b>SSH 위</b>(키 · config 그대로)",
      "<b>scp -r</b>: 간단, 매번 전체 · <b>sftp</b>: 대화형 · 업체 교환용 chroot",
      "<b>rsync -avz -P</b>: 차이만 · 이어 하기, <b>--delete</b> 미러링",
      "<b>-n(dry-run) 먼저</b>, <b>끝 슬래시</b>(src/ = 내용물)",
      "<b>curl -fLO · wget -c</b> + 체크섬, <b>aws s3 cp/sync</b>",
    ],
    practice: [
      { tag: "Django", text: "운영 서버의 media 디렉터리를 새 서버로 옮길 땐 rsync -avzP --dry-run /var/lib/app/media/ new:/var/lib/app/media/로 먼저 확인한 뒤 --dry-run을 빼고 실행하세요. 전환 직전에 한 번 더 rsync하면 그사이 바뀐 파일만 빠르게 맞춰져요." },
      { tag: "AWS", text: "여러 EC2가 같은 정적 파일·백업을 공유해야 한다면 서버끼리 scp로 주고받기보다 aws s3 sync로 S3에 올리고 내려받는 구조가 단순하고 내구성도 높아요. IAM 역할을 인스턴스에 붙이면 키 파일 없이 쓸 수 있어요." },
    ],
    tables: [{
      title: "전송 도구 비교",
      head: ["도구", "특징", "적합한 경우"],
      rows: [
        ["scp", "단순 복사, 매번 전체", "파일 몇 개 일회성"],
        ["sftp", "대화형 · 배치", "업체와 파일 교환"],
        ["rsync", "차이만 · 이어 하기 · --delete", "디렉터리 동기화 · 이전 · 백업"],
        ["curl · wget", "HTTP(S) 다운로드", "패키지·릴리스 내려받기"],
        ["aws s3 cp/sync", "S3 업·다운로드, 병렬", "클라우드 저장·공유"],
      ],
    }],
    terms: [
      ["scp", "SSH로 파일을 복사하는 명령"],
      ["sftp", "SSH 기반 대화형 파일 전송 프로토콜·명령"],
      ["rsync", "변경분만 전송하는 파일 동기화 도구"],
      ["dry-run", "실제로 실행하지 않고 결과만 미리 보여 주는 모드"],
      ["체크섬", "파일이 손상·변조되지 않았는지 확인하는 해시 값"],
    ],
  },
];
