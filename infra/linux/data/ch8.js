/* 챕터 8. 사용자와 권한 */
window.BOOK.chapters.find((c) => c.id === "ch8").concepts = [
  /* ---------- 8-1 사용자 관리 개요 ---------- */
  {
    id: "user-mgmt", file: "ch8/01-user-mgmt.html",
    title: "리눅스 사용자 관리",
    summary: "리눅스 사용자는 UID로 구분되며 /etc/passwd(계정)·/etc/shadow(비밀번호 해시)·/etc/group(그룹)에 정의된다. 사람 계정과 서비스(시스템) 계정을 나누고 최소 권한으로 운영한다",
    analogy: {
      icon: "🪪", title: "회사 사원증 시스템",
      text: [
        "회사의 모든 사람과 무인 설비에는 <b>사원 번호(UID)</b>가 있어요. 출입 권한은 이름이 아니라 <b>번호와 소속 부서(그룹)</b>로 판단해요.",
        "사람용 사원증과 <b>기계 전용 출입증(서비스 계정)</b>을 따로 두어, 기계가 해킹돼도 사람 방에는 못 들어가게 해요.",
      ],
    },
    scene: {
      nodes: [
        { id: "pw", kind: "box", label: "/etc/passwd: 이름:x:UID:GID:설명:홈:쉘", x: 20, y: 30, w: 420, h: 46, color: "blue" },
        { id: "sh", kind: "box", label: "/etc/shadow: 비밀번호 해시 (root만)", x: 20, y: 95, w: 420, h: 46, color: "red" },
        { id: "gr", kind: "box", label: "/etc/group: 그룹:x:GID:구성원", x: 20, y: 160, w: 420, h: 46, color: "green" },
        { id: "root", kind: "box", label: "UID 0: root", x: 490, y: 30, w: 280, h: 44, color: "red", hidden: true },
        { id: "sys", kind: "box", label: "UID 1~999: 서비스 계정", x: 490, y: 95, w: 280, h: 46, color: "orange", hidden: true },
        { id: "hum", kind: "box", label: "UID 1000~: 사람 계정", x: 490, y: 160, w: 280, h: 46, color: "green", hidden: true },
        { id: "id", kind: "box", label: "id · whoami · getent passwd 이름", x: 20, y: 250, w: 420, h: 44, color: "purple", hidden: true },
        { id: "pol", kind: "box", label: "사람마다 개인 계정 · 공유 계정 금지", x: 490, y: 250, w: 280, h: 44, color: "blue", hidden: true },
      ],
      links: [{ from: "pw", to: "sh", dashed: true }, { from: "pw", to: "gr", dashed: true }],
    },
    steps: [
      { title: "계정 정보", text: "<b>/etc/passwd</b>는 한 줄에 한 계정: 이름, UID, 기본 GID, 설명, <b>홈 디렉터리</b>, <b>로그인 쉘</b>. 누구나 읽을 수 있어요.",
        do: [{ hl: "pw" }] },
      { title: "비밀번호", text: "비밀번호 해시는 <b>/etc/shadow</b>에 따로, <b>root만</b> 읽을 수 있게 있어요. 만료일·잠금 정보도 여기 있어요.",
        do: [{ hl: "sh" }] },
      { title: "UID 범위", text: "<b>0 = root</b>, <b>1~999 = 시스템·서비스 계정</b>(배포판마다 범위 다름), <b>1000~ = 사람 계정</b>이에요.",
        do: [{ show: "root sys hum" }, { hl: "root sys hum" }] },
      { title: "확인 명령", text: "<b>id</b>(내 UID·그룹), <b>whoami</b>, <b>getent passwd 이름</b>(LDAP 등 포함해 조회)으로 확인해요.",
        do: [{ show: "id" }, { hl: "id" }] },
      { title: "운영 원칙", text: "사람마다 <b>개인 계정</b>, 공유 계정 금지, 서비스는 <b>전용 계정</b>으로 최소 권한, 퇴사자 계정은 즉시 잠금.",
        do: [{ show: "pol" }, { hl: "pol" }] },
    ],
    explain: [
      "<b>사용자와 UID</b>: 리눅스는 사용자를 이름이 아니라 숫자 <b>UID</b>로 구분해요. 파일 소유자, 프로세스 실행 사용자, 권한 검사 모두 UID 기준이고, 이름은 사람을 위한 표시예요(ls -n으로 숫자 확인). 계정 정보 파일 — <b>/etc/passwd</b>: 이름:x:UID:GID:GECOS(설명):홈 디렉터리:로그인 쉘 (예: ubuntu:x:1000:1000:Ubuntu:/home/ubuntu:/bin/bash), 모두가 읽을 수 있음. <b>/etc/shadow</b>: 이름:비밀번호 해시:마지막 변경일:최소·최대 사용일:경고:비활성:만료 — root만 읽기 가능, 해시 앞에 ! 또는 *가 있으면 비밀번호 로그인 잠김. <b>/etc/group</b>: 그룹:x:GID:보조 구성원 목록. <b>/etc/gshadow</b>: 그룹 비밀번호. 이 파일들은 직접 편집하기보다 useradd·usermod 같은 명령(8-2)이나 vipw·vigr로 다뤄요.",
      "<b>계정의 종류</b>: (1) <b>root(UID 0)</b> — 슈퍼유저(2-5), (2) <b>시스템·서비스 계정</b>(대개 UID 1~999, 배포판마다 /etc/login.defs의 SYS_UID_MIN/MAX로 다름) — www-data, nginx, postgres, systemd-network처럼 데몬을 실행하기 위한 계정으로, 홈이 없거나 /var/lib 아래에 있고 로그인 쉘이 <b>/usr/sbin/nologin</b>이나 /bin/false라 사람이 로그인할 수 없어요, (3) <b>일반 사용자</b>(UID 1000~). 서비스마다 전용 계정으로 실행하면 그 서비스가 해킹돼도 피해가 그 계정 권한에 갇혀요. systemd의 DynamicUser=로 실행 시에만 임시 계정을 쓰는 방법도 있어요. 회사·대규모 환경에서는 LDAP, FreeIPA, Active Directory(SSSD)로 계정을 중앙 관리하고, <b>getent passwd</b>가 로컬 파일과 이런 디렉터리를 함께 조회해요(NSS, /etc/nsswitch.conf).",
      "<b>확인과 운영 원칙</b>: <b>id [사용자]</b>(UID, 기본 그룹, 보조 그룹), whoami, groups, getent passwd 사용자, getent group 그룹, who·w·last(6-3). 운영 원칙 — (1) <b>한 사람 한 계정</b>: 공유 계정('admin'을 다 같이 씀)은 누가 무엇을 했는지 추적이 안 돼요, (2) 관리 권한은 root 로그인이 아닌 sudo로(감사 기록), (3) 서비스는 전용 계정 + nologin 쉘, (4) <b>퇴사·역할 변경 시 즉시 잠금·제거</b>와 SSH 키 정리, (5) 비밀번호 대신 SSH 키, (6) 정기적으로 UID 0인 계정이 root 하나뿐인지(awk -F: '$3==0' /etc/passwd), 비밀번호 없는 계정이 없는지 점검해요. 클라우드에서는 사람의 서버 계정 자체를 줄이고 SSM Session Manager나 IAM 기반 접속(EC2 Instance Connect)을 쓰는 추세예요.",
    ],
    points: [
      "사용자는 <b>UID</b>로 구분, 이름은 표시용",
      "<b>/etc/passwd</b>(계정) · <b>/etc/shadow</b>(해시, root만) · <b>/etc/group</b>",
      "<b>UID 0</b> root · <b>1~999</b> 서비스(nologin) · <b>1000~</b> 사람",
      "<b>id · whoami · getent passwd</b>, LDAP·AD는 SSSD",
      "<b>한 사람 한 계정</b>, 서비스 전용 계정, 퇴사 시 즉시 잠금",
    ],
    practice: [
      { tag: "Django", text: "Django 앱을 root나 개인 계정이 아닌 전용 계정(예: app, 쉘은 /usr/sbin/nologin)으로 실행하세요. 코드 업로드 취약점이 생겨도 공격자는 app 계정이 쓸 수 있는 파일만 건드릴 수 있어요." },
      { tag: "AWS", text: "여러 명이 EC2의 ubuntu·ec2-user 계정 하나와 같은 키를 공유하고 있다면 누가 무엇을 했는지 알 수 없어요. 사람별 계정을 만들거나, 더 나아가 SSM Session Manager로 IAM 사용자 단위 접속·기록을 하는 방식으로 바꾸세요." },
    ],
    tables: [{
      title: "계정 파일",
      head: ["파일", "내용", "권한"],
      rows: [
        ["/etc/passwd", "이름 · UID · GID · 홈 · 쉘", "모두 읽기"],
        ["/etc/shadow", "비밀번호 해시 · 만료 정보", "root만"],
        ["/etc/group", "그룹 · GID · 구성원", "모두 읽기"],
        ["/etc/login.defs", "UID 범위 · 비밀번호 정책 기본값", "모두 읽기"],
      ],
    }],
    terms: [
      ["UID", "사용자를 구분하는 숫자 ID"],
      ["/etc/passwd", "사용자 계정 정보 파일"],
      ["/etc/shadow", "비밀번호 해시와 만료 정보를 담은 파일"],
      ["시스템 계정", "데몬 실행용으로 로그인할 수 없는 계정"],
      ["nologin", "로그인을 거부하는 쉘 (/usr/sbin/nologin)"],
    ],
  },

  /* ---------- 8-2 사용자 생성·수정·삭제 ---------- */
  {
    id: "user-crud", file: "ch8/02-user-crud.html",
    title: "사용자 생성·수정·삭제",
    summary: "useradd(또는 Debian의 adduser)로 만들고, passwd로 비밀번호를, usermod로 그룹·쉘·잠금을 바꾸고, userdel -r로 삭제한다. 그룹 추가는 반드시 usermod -aG로 한다",
    analogy: {
      icon: "🗂️", title: "입사·인사이동·퇴사 처리",
      text: [
        "<b>입사</b>(useradd): 사원증 발급, 책상(홈 디렉터리), 사물함 열쇠(SSH 키)를 준비해요.",
        "<b>인사이동</b>(usermod)은 부서를 <b>추가</b>하는 것인지 <b>바꾸는</b> 것인지 정확히 해야 해요. <b>퇴사</b>(userdel)는 먼저 출입증을 잠그고 짐을 정리한 뒤 해요.",
      ],
    },
    scene: {
      nodes: [
        { id: "c", kind: "box", label: "useradd -m -s /bin/bash kim", x: 20, y: 30, w: 360, h: 46, color: "green" },
        { id: "pw", kind: "box", label: "passwd kim · SSH 키 등록", x: 410, y: 30, w: 360, h: 46, color: "blue" },
        { id: "u", kind: "box", label: "usermod -aG sudo,docker kim", x: 20, y: 110, w: 360, h: 46, color: "orange" },
        { id: "warn", kind: "box", label: "-a 없이 -G → 기존 보조 그룹 사라짐!", x: 410, y: 110, w: 360, h: 46, color: "red", hidden: true },
        { id: "lock", kind: "box", label: "usermod -L · chage -E 0 · nologin", x: 20, y: 190, w: 360, h: 46, color: "purple", hidden: true },
        { id: "d", kind: "box", label: "userdel -r kim (홈·메일 삭제)", x: 410, y: 190, w: 360, h: 46, color: "red", hidden: true },
        { id: "sys", kind: "box", label: "서비스 계정: useradd -r -s /usr/sbin/nologin app", x: 20, y: 270, w: 750, h: 44, color: "blue", hidden: true },
      ],
      links: [{ from: "c", to: "pw" }, { from: "c", to: "u" }],
    },
    steps: [
      { title: "만들기", text: "<b>useradd -m -s /bin/bash 이름</b>(-m 홈 생성, -s 쉘). Debian·Ubuntu의 <b>adduser</b>는 대화형으로 홈·비밀번호까지 처리해요.",
        do: [{ hl: "c" }] },
      { title: "인증 설정", text: "<b>passwd 이름</b>으로 비밀번호를 정하거나, <b>~/.ssh/authorized_keys</b>(700/600 권한)에 공개 키를 넣어요.",
        do: [{ move: { path: "c pw", label: "다음", color: "blue" } }] },
      { title: "그룹 추가", text: "<b>usermod -aG 그룹 이름</b>으로 보조 그룹을 <b>추가</b>해요. 적용은 <b>다시 로그인</b>해야 돼요.",
        do: [{ move: { path: "c u", label: "-aG", color: "orange" } }] },
      { title: "-a를 빼먹으면", text: "<b>usermod -G docker kim</b>은 보조 그룹을 docker <b>하나로 교체</b>해 sudo 그룹이 사라져요. 관리자가 자기 sudo 권한을 날리는 단골 사고예요.",
        do: [{ show: "warn" }, { hl: "warn" }] },
      { title: "잠금과 삭제", text: "퇴사 시 먼저 <b>잠금</b>(usermod -L, chage -E 0, 키 제거), 데이터 확인 후 <b>userdel -r</b>. 서비스 계정은 <b>useradd -r -s nologin</b>.",
        do: [{ show: "lock d sys" }, { hl: "lock d" }] },
    ],
    explain: [
      "<b>만들기</b>: <b>useradd</b>는 모든 배포판의 저수준 명령이에요 — useradd -m(홈 생성, /etc/skel의 기본 파일 복사) -s /bin/bash(로그인 쉘) -c '설명' -G 보조그룹 -u UID 이름. 옵션 없이 쓰면 배포판에 따라 홈이 안 만들어지고 쉘이 /bin/sh가 되는 등 불완전할 수 있어요. Debian·Ubuntu의 <b>adduser</b>는 대화형 고수준 도구로 홈·쉘·비밀번호·설명을 한 번에 처리해요(RHEL의 adduser는 useradd의 링크). 기본값은 /etc/default/useradd와 /etc/login.defs에 있어요. <b>서비스 계정</b>은 useradd --system(-r)으로 시스템 UID 범위에, 홈 없이(-M 또는 -d /var/lib/app) 로그인 쉘은 -s /usr/sbin/nologin. 만든 뒤 <b>passwd 이름</b>으로 비밀번호를 설정하거나(chpasswd로 일괄), SSH 키 로그인이라면 /home/이름/.ssh/authorized_keys에 공개 키를 넣고 소유자·권한(700, 600)을 맞춰요.",
      "<b>수정</b>: <b>usermod</b> — <b>-aG 그룹1,그룹2</b>(보조 그룹 추가, -a 필수!), -g 그룹(기본 그룹 변경), -s 쉘, -d 새홈 -m(홈 이동), -l 새이름(이름 변경), -c 설명, -e 2026-12-31(계정 만료일), <b>-L / -U</b>(비밀번호 잠금·해제 — 해시 앞에 ! 추가. SSH 키 로그인은 막지 못할 수 있으니 주의). <b>passwd</b> — -l·-u(잠금·해제), -e(다음 로그인 시 변경 강제), -S(상태). <b>chage</b> — 비밀번호 수명 정책: -l(조회), -M 90(최대 사용일), -E 날짜(계정 만료, -E 0은 즉시 만료로 모든 로그인 차단). 그룹 변경은 이미 로그인한 세션에는 반영되지 않으므로 <b>다시 로그인</b>하거나 newgrp 그룹으로 새 쉘을 열어요. gpasswd -a 사용자 그룹 / -d로 그룹 구성원을 추가·제거할 수도 있어요.",
      "<b>삭제와 퇴사 절차</b>: <b>userdel 이름</b>은 계정만, <b>userdel -r 이름</b>은 홈 디렉터리와 메일 스풀까지 삭제해요. 실행 중인 프로세스가 있으면 실패하므로 먼저 pkill -u 이름(또는 loginctl terminate-user). 권장 순서: (1) 즉시 <b>잠금</b> — usermod -L, chage -E 0, usermod -s /usr/sbin/nologin, <b>authorized_keys 제거</b>, sudoers.d 항목 제거, (2) 세션·프로세스 종료, crontab -l -u 이름으로 예약 작업 확인, (3) 홈의 필요한 데이터 백업·이관, (4) 그 사용자 소유의 다른 파일 찾기 — find / -xdev -user 이름(삭제 후엔 -nouser로 주인 없는 파일), (5) userdel -r. 삭제된 UID를 새 사용자가 재사용하면 옛 파일의 주인이 되어 버리므로, 남은 파일을 정리하거나 UID 재사용을 피해요. 여러 서버라면 Ansible 같은 구성 관리 도구나 중앙 디렉터리(LDAP·AD)로 관리해야 누락이 없어요.",
    ],
    points: [
      "<b>useradd -m -s /bin/bash</b> · Debian은 <b>adduser</b>",
      "<b>passwd</b> 또는 <b>authorized_keys</b>(700·600)",
      "그룹 추가는 <b>usermod -aG</b>, 반영은 <b>재로그인</b>",
      "<b>-a 없는 -G</b>는 보조 그룹 교체 → sudo 상실 사고",
      "퇴사: <b>잠금(-L · chage -E 0 · 키 제거) → 정리 → userdel -r</b>",
    ],
    practice: [
      { tag: "Django", text: "배포 사용자(deploy)를 만들 땐 useradd -m -s /bin/bash deploy, 앱 실행 사용자(app)는 useradd -r -s /usr/sbin/nologin -d /srv/app app처럼 둘을 분리하세요. deploy는 코드 업로드와 서비스 재시작만, app은 실행만 하게 하면 권한이 깔끔해져요." },
      { tag: "AWS", text: "docker 명령을 sudo 없이 쓰려고 usermod -aG docker ubuntu를 하면 다시 접속해야 적용돼요. 그리고 docker 그룹은 사실상 root와 같은 권한(컨테이너로 호스트 마운트 가능)이라는 점을 기억하세요." },
    ],
    tables: [{
      title: "사용자 관리 명령",
      head: ["명령", "용도"],
      rows: [
        ["useradd -m -s /bin/bash 이름", "사람 계정 생성"],
        ["useradd -r -s /usr/sbin/nologin 이름", "서비스 계정 생성"],
        ["usermod -aG 그룹 이름", "보조 그룹 추가"],
        ["usermod -L · chage -E 0", "잠금 · 즉시 만료"],
        ["passwd -e 이름", "다음 로그인 시 비밀번호 변경 강제"],
        ["userdel -r 이름", "계정과 홈 삭제"],
      ],
    }],
    terms: [
      ["useradd", "사용자 계정을 만드는 명령"],
      ["usermod", "사용자 계정 속성을 바꾸는 명령"],
      ["userdel", "사용자 계정을 삭제하는 명령"],
      ["chage", "비밀번호·계정 만료 정책을 다루는 명령"],
      ["/etc/skel", "새 홈 디렉터리에 복사되는 기본 파일 모음"],
    ],
  },

  /* ---------- 8-3 사용자와 그룹 ---------- */
  {
    id: "users-groups", file: "ch8/03-users-groups.html",
    title: "사용자와 그룹",
    summary: "그룹은 여러 사용자에게 같은 권한을 주는 단위다. 사용자는 기본 그룹 하나와 여러 보조 그룹에 속하며, 파일 권한의 g 부분과 sudo·docker 같은 기능 권한이 그룹으로 주어진다",
    analogy: {
      icon: "👥", title: "부서와 프로젝트 팀",
      text: [
        "직원은 <b>소속 부서(기본 그룹)</b> 하나와 여러 <b>프로젝트 팀(보조 그룹)</b>에 속할 수 있어요.",
        "공유 폴더 권한을 사람마다 주지 않고 '<b>개발팀은 읽기·쓰기</b>'처럼 팀에 주면, 사람이 들어오고 나갈 때 팀 명단만 고치면 돼요.",
      ],
    },
    scene: {
      nodes: [
        { id: "kim", kind: "box", label: "kim", x: 20, y: 60, w: 120, h: 46, color: "blue" },
        { id: "lee", kind: "box", label: "lee", x: 20, y: 160, w: 120, h: 46, color: "blue" },
        { id: "pg", kind: "box", label: "기본 그룹 kim (UPG)", x: 220, y: 20, w: 230, h: 44, color: "green" },
        { id: "dev", kind: "box", label: "보조 그룹 dev", x: 220, y: 110, w: 230, h: 44, color: "orange" },
        { id: "sudo", kind: "box", label: "보조 그룹 sudo", x: 220, y: 200, w: 230, h: 44, color: "red" },
        { id: "dir", kind: "box", label: "/srv/shared  root:dev  2775", x: 520, y: 110, w: 250, h: 44, color: "purple", hidden: true },
        { id: "new", kind: "box", label: "새 파일은 만든 사람의 기본 그룹", x: 520, y: 20, w: 250, h: 44, color: "green", hidden: true },
        { id: "fx", kind: "box", label: "sudo · docker = 기능 권한", x: 520, y: 200, w: 250, h: 70, color: "red", hidden: true },
      ],
      links: [{ from: "kim", to: "pg" }, { from: "kim", to: "dev" }, { from: "kim", to: "sudo" }, { from: "lee", to: "dev" }, { id: "ld", from: "dev", to: "dir", hidden: true }],
    },
    steps: [
      { title: "기본 그룹", text: "사용자는 <b>기본(primary) 그룹</b> 하나를 가져요(passwd의 GID). 대부분 배포판은 사용자와 같은 이름의 개인 그룹을 만들어요(UPG).",
        do: [{ move: { path: "kim pg", label: "기본", color: "green" } }] },
      { title: "보조 그룹", text: "그 외에 <b>보조(supplementary) 그룹</b>에 여러 개 속할 수 있어요. <b>id</b>나 <b>groups</b>로 확인해요.",
        do: [{ hl: "dev sudo" }] },
      { title: "새 파일의 그룹", text: "새로 만든 파일은 기본적으로 <b>만든 사람의 기본 그룹</b> 소유가 돼요. 그래서 팀 공유 폴더에선 그룹이 제각각이 되기 쉬워요.",
        do: [{ show: "new" }, { hl: "new" }] },
      { title: "공유 디렉터리", text: "<b>chgrp dev</b> + <b>chmod 2775</b>(setgid)를 걸면 그 안의 새 파일이 <b>dev 그룹을 상속</b>해 팀원 모두 쓸 수 있어요.",
        do: [{ show: "dir ld" }, { move: [{ path: "kim dev dir", label: "rw", color: "orange" }, { path: "lee dev dir", label: "rw", color: "orange", delay: 300 }] }] },
      { title: "기능 권한 그룹", text: "<b>sudo·wheel</b>(관리자), <b>docker</b>(도커 소켓), <b>adm</b>(로그 읽기), systemd-journal처럼 그룹 멤버십이 곧 기능 권한이에요.",
        do: [{ show: "fx" }, { hl: "fx sudo" }] },
    ],
    explain: [
      "<b>그룹의 역할</b>: 그룹은 <b>여러 사용자에게 같은 권한을 한 번에 주는 단위</b>예요. 각 사용자는 <b>기본 그룹</b>(primary — /etc/passwd의 GID 필드, 새 파일의 그룹 소유자가 됨) 하나와 <b>보조 그룹</b>(supplementary — /etc/group의 구성원 목록) 여러 개에 속해요. 대부분의 배포판은 <b>UPG(User Private Group)</b> 방식으로 사용자마다 같은 이름의 개인 그룹을 기본 그룹으로 만들어, 기본 umask 002와 함께 써도 다른 사람이 내 파일에 쓰지 못하게 해요. 확인: <b>id 사용자</b>(uid, gid, groups), groups, getent group dev(구성원). 그룹 관리: groupadd dev, groupdel, groupmod -n 새이름, gpasswd -a·-d 사용자 그룹(구성원 추가·제거), usermod -aG(8-2).",
      "<b>팀 공유 디렉터리 패턴</b>: 팀원 여러 명이 같은 디렉터리에서 일하면 각자 만든 파일이 각자의 개인 그룹 소유가 되어 서로 수정을 못 하는 문제가 생겨요. 해결 패턴: (1) groupadd dev, 팀원을 usermod -aG dev로 추가, (2) chgrp -R dev /srv/shared, (3) <b>chmod 2775 /srv/shared</b> — 앞의 2가 <b>setgid 비트</b>로, 이 디렉터리 안에 새로 만들어지는 파일·디렉터리가 만든 사람의 기본 그룹이 아니라 <b>디렉터리의 그룹(dev)을 상속</b>해요, (4) 팀원 umask를 002로 해서 새 파일이 그룹 쓰기 권한을 갖게 하거나, 기본 ACL(setfacl -d -m g:dev:rwX, 8-4)로 권한을 강제해요. 웹 서버가 읽어야 하는 앱 디렉터리도 같은 방식으로 deploy와 www-data를 같은 그룹에 넣어 관리해요.",
      "<b>기능 권한으로서의 그룹</b>: 많은 시스템 권한이 그룹 멤버십으로 주어져요 — <b>sudo</b>(Ubuntu)·<b>wheel</b>(RHEL): sudo 사용, <b>docker</b>: /var/run/docker.sock 접근 = 사실상 root(호스트 / 를 마운트한 컨테이너 실행 가능), <b>adm</b>: /var/log의 많은 로그 읽기, <b>systemd-journal</b>: 전체 journal 읽기, lxd, libvirt, dialout(시리얼 포트), www-data(웹 파일). 그래서 '그룹에 넣어 준다'는 것은 권한을 주는 일이며, 특히 docker·sudo·lxd 그룹은 root와 동급으로 다뤄야 해요. 정기적으로 getent group sudo docker wheel로 구성원을 점검하고, 역할이 바뀐 사람은 빼요. 그룹 변경은 재로그인해야 반영되고, 이미 실행 중인 서비스도 재시작해야 새 그룹이 적용돼요.",
    ],
    points: [
      "<b>기본 그룹</b> 1개(새 파일 소유) + <b>보조 그룹</b> 여러 개",
      "<b>UPG</b>: 사용자마다 개인 그룹, <b>id · groups · getent group</b>",
      "공유 폴더: <b>chgrp 팀 + chmod 2775(setgid)</b> + umask 002",
      "<b>groupadd · gpasswd -a/-d · usermod -aG</b>",
      "<b>sudo · wheel · docker</b> = root급 권한, 정기 점검",
    ],
    practice: [
      { tag: "Django", text: "deploy 사용자가 코드를 올리고 app 사용자가 실행하는 구조라면 groupadd appgrp 후 둘 다 넣고, /srv/app을 deploy:appgrp + 2750으로 두세요. app은 그룹 권한으로 읽기만, deploy만 쓰기가 가능해요. media처럼 app이 써야 하는 곳만 따로 2770으로 열어요." },
      { tag: "실무", text: "분기마다 getent group sudo docker adm로 구성원을 뽑아 현재 팀원 명단과 대조하세요. '예전에 잠깐 도와주던 사람'이 docker 그룹에 남아 있으면 root 권한이 남아 있는 것과 같아요." },
    ],
    tables: [{
      title: "권한과 관련된 주요 그룹",
      head: ["그룹", "주는 권한"],
      rows: [
        ["sudo · wheel", "sudo로 root 권한 사용"],
        ["docker", "도커 소켓 접근 (root급)"],
        ["adm", "/var/log 로그 읽기"],
        ["systemd-journal", "전체 journal 읽기"],
        ["www-data · nginx", "웹 서버 파일 접근"],
      ],
    }],
    terms: [
      ["기본 그룹", "사용자가 만든 새 파일의 그룹이 되는 그룹"],
      ["보조 그룹", "기본 그룹 외에 추가로 속한 그룹들"],
      ["UPG", "사용자마다 같은 이름의 개인 그룹을 두는 방식"],
      ["setgid 디렉터리", "안의 새 파일이 디렉터리 그룹을 상속하는 디렉터리"],
      ["gpasswd", "그룹 구성원 추가·제거 등을 하는 명령"],
    ],
  },

  /* ---------- 8-4 권한 관리 ---------- */
  {
    id: "manage-perms", file: "ch8/04-manage-perms.html",
    title: "권한 관리 (ACL·sudo·최소 권한)",
    summary: "기본 권한(u·g·o)으로 부족하면 ACL로 사용자·그룹별 권한을 추가하고, 관리 작업은 sudoers로 명령 단위로 허가한다. 원칙은 최소 권한과 주기적 점검이다",
    analogy: {
      icon: "🎫", title: "기본 출입증과 추가 출입 승인",
      text: [
        "기본 출입증(u·g·o)은 '주인·부서·외부인' 세 구분뿐이에요. 다른 부서의 <b>박 대리 한 명만</b> 들여보내려면 <b>추가 출입 승인서(ACL)</b>를 붙여요.",
        "금고실 열쇠(root)는 통째로 주지 않고 '<b>3번 서랍만 열 수 있는 승인(sudoers)</b>'처럼 일 단위로 줘요.",
      ],
    },
    scene: {
      nodes: [
        { id: "base", kind: "box", label: "기본: rw-r----- app:app config.ini", x: 20, y: 30, w: 400, h: 46, color: "blue" },
        { id: "acl", kind: "box", label: "setfacl -m u:monitor:r config.ini", x: 20, y: 100, w: 400, h: 46, color: "green", hidden: true },
        { id: "get", kind: "box", label: "getfacl → user:monitor:r-- · mask", x: 450, y: 100, w: 320, h: 46, color: "green", hidden: true },
        { id: "def", kind: "box", label: "setfacl -d -m g:dev:rwX dir (기본 ACL)", x: 20, y: 170, w: 400, h: 46, color: "orange", hidden: true },
        { id: "sudo", kind: "box", label: "sudoers.d: deploy ALL=(root) NOPASSWD: /usr/bin/systemctl restart app", x: 20, y: 240, w: 750, h: 44, color: "red", hidden: true },
        { id: "pr", kind: "box", label: "최소 권한 · 정기 점검 · 777 금지", x: 450, y: 30, w: 320, h: 46, color: "purple", hidden: true },
      ],
      links: [{ id: "la", from: "acl", to: "get", hidden: true }],
    },
    steps: [
      { title: "기본 권한의 한계", text: "u·g·o 세 칸으로는 '<b>소유자 외에 특정 사용자 한 명</b>에게만 읽기'를 표현하기 어려워요. 그래서 그룹을 늘리거나 777을 쓰는 실수가 생겨요.",
        do: [{ hl: "base" }] },
      { title: "ACL", text: "<b>setfacl -m u:사용자:r 파일</b>로 특정 사용자·그룹 권한을 <b>추가</b>해요. ls -l에 <b>+</b>가 붙고, <b>getfacl</b>로 확인해요.",
        do: [{ show: "acl get la" }, { move: { path: "acl get", label: "확인", color: "green" } }] },
      { title: "기본 ACL", text: "디렉터리에 <b>-d</b>(default) ACL을 걸면 그 안에 <b>새로 생기는 파일</b>이 자동으로 같은 권한을 받아요.",
        do: [{ show: "def" }, { hl: "def" }] },
      { title: "명령 단위 sudo", text: "관리 권한은 <b>sudoers.d</b>에 필요한 명령만 허가해요. 그룹 전체 sudo보다 범위가 작아요(visudo로 편집).",
        do: [{ show: "sudo" }, { hl: "sudo" }] },
      { title: "원칙", text: "<b>필요한 사람에게, 필요한 만큼, 필요한 동안만</b>. 777·과도한 sudo를 피하고 setuid 파일·sudoers·그룹을 정기 점검해요.",
        do: [{ show: "pr" }, { hl: "pr" }] },
    ],
    explain: [
      "<b>권한 설계의 기본</b>: 3-2에서 본 소유자·그룹·기타(u·g·o) × rwx가 기본 도구예요. 실무 설계 순서 — (1) 파일·디렉터리마다 <b>소유자</b>(누가 만들고 관리하나 — 배포 사용자, 서비스 계정)와 <b>그룹</b>(누가 함께 접근하나)을 정하고, (2) 필요한 최소 권한(설정 640, 비밀 600, 공개 정적 파일 644, 실행 파일 755)을 주고, (3) 공유 디렉터리는 setgid(8-3), (4) 기본 권한으로 표현이 안 되는 예외만 ACL로. '안 되니까 chmod 777'은 문제를 숨기는 것일 뿐 — 누구나 수정 가능해져 웹 셸 업로드 같은 공격 통로가 돼요. 권한 오류가 나면 namei -l 경로로 경로 전체의 권한을 보고, 어떤 사용자로 실행되는지(ps -o user)를 확인해 정확히 필요한 권한만 더해요.",
      "<b>ACL(접근 제어 목록)</b>: ext4·xfs 등 대부분의 리눅스 파일 시스템은 POSIX ACL을 지원해 u·g·o 외에 <b>특정 사용자·그룹별 권한</b>을 추가할 수 있어요. <b>setfacl -m u:monitor:r app.log</b>(사용자 monitor에 읽기), setfacl -m g:dev:rw file, -x u:monitor(항목 제거), -b(ACL 모두 제거), -R(재귀). <b>기본 ACL</b> — setfacl -d -m g:dev:rwX /srv/shared를 디렉터리에 걸면 이후 새로 만들어지는 파일·하위 디렉터리가 그 권한을 상속해요(대문자 X는 디렉터리와 이미 실행 가능한 파일에만 x). 확인은 <b>getfacl 파일</b>, ls -l에서 권한 끝의 <b>+</b>가 ACL 존재 표시예요. ACL의 <b>mask</b>는 그룹·추가 항목이 가질 수 있는 최대 권한으로, chmod로 그룹 권한을 바꾸면 mask가 바뀌어 ACL이 무력해 보일 수 있으니 주의해요. cp·tar는 옵션(-a, --acls)이 있어야 ACL을 보존해요.",
      "<b>관리 권한과 점검</b>: 시스템 관리 작업은 <b>sudo</b>(2-5)로 주되, 그룹 전체 권한 대신 /etc/sudoers.d/ 파일에 <b>명령 단위</b>로 — %deploy ALL=(root) NOPASSWD: /usr/bin/systemctl restart app, /usr/bin/systemctl reload nginx. 와일드카드나 vim·less·find처럼 쉘을 띄울 수 있는 명령을 허가하면 root 쉘을 얻을 수 있으니 피하고, 편집은 반드시 visudo -f로 해요. 파일 단위 특수 권한도 점검 대상 — <b>setuid·setgid 실행 파일</b>(find / -xdev -perm -4000 -type f), 누구나 쓸 수 있는 파일(find / -xdev -perm -0002 -type f ! -path '/proc/*'), 주인 없는 파일(-nouser). 더 강한 강제 접근 통제로 <b>SELinux</b>(RHEL 계열)·<b>AppArmor</b>(Ubuntu)가 있어 root라도 정책 밖의 접근을 막아요 — 권한이 맞는데 거부되면 ausearch·journalctl로 이 정책의 차단 기록을 확인해요. 그리고 일정 주기로 sudoers·그룹·SSH 키·특수 권한 파일을 점검하는 것이 최소 권한을 '유지'하는 방법이에요.",
    ],
    points: [
      "<b>소유자 · 그룹 · 최소 권한</b> 설계, <b>777 금지</b>, namei -l",
      "<b>setfacl -m u:이름:r</b> · <b>getfacl</b> · ls의 <b>+</b>",
      "<b>기본 ACL(-d)</b>로 새 파일에 권한 상속, mask 주의",
      "sudo는 <b>sudoers.d에 명령 단위</b>, 쉘 탈출 가능한 명령 금지",
      "<b>setuid · 누구나 쓰기 · nouser</b> 파일 점검, SELinux·AppArmor",
    ],
    practice: [
      { tag: "Django", text: "모니터링 에이전트(예: CloudWatch 에이전트, 별도 계정)가 Django 로그만 읽어야 한다면 로그 디렉터리를 o+r로 열지 말고 setfacl -m u:cwagent:rx /var/log/app, setfacl -d -m u:cwagent:r /var/log/app으로 그 계정에만 읽기를 주세요. 새로 회전되는 로그 파일에도 자동 적용돼요." },
      { tag: "AWS", text: "RHEL·Amazon Linux에서 nginx가 /srv/app/static을 읽지 못해 403이 나는데 권한이 모두 맞다면 SELinux 컨텍스트 문제일 수 있어요. ls -Z로 확인하고 chcon이나 semanage fcontext로 httpd_sys_content_t를 지정하세요. SELinux를 끄는 것은 마지막 수단이에요." },
    ],
    tables: [{
      title: "권한 도구 정리",
      head: ["도구", "용도", "예"],
      rows: [
        ["chmod · chown", "기본 권한 · 소유", "chmod 640 · chown app:app"],
        ["setfacl · getfacl", "사용자·그룹별 추가 권한", "setfacl -m u:mon:r f"],
        ["setfacl -d", "새 파일에 상속되는 기본 ACL", "setfacl -d -m g:dev:rwX d"],
        ["sudoers.d (visudo)", "명령 단위 관리 권한", "NOPASSWD: /usr/bin/systemctl restart app"],
        ["SELinux · AppArmor", "강제 접근 통제", "ls -Z · aa-status"],
      ],
    }],
    terms: [
      ["ACL", "u·g·o 외에 사용자·그룹별 권한을 추가하는 접근 제어 목록"],
      ["기본 ACL", "디렉터리 안 새 파일에 상속되는 ACL"],
      ["ACL mask", "ACL 항목과 그룹이 가질 수 있는 최대 권한"],
      ["최소 권한 원칙", "필요한 만큼의 권한만 필요한 동안 주는 원칙"],
      ["SELinux", "정책으로 root까지 접근을 제한하는 강제 접근 통제 시스템"],
    ],
  },
];
