/* 챕터 12. 리눅스 부팅 */
window.BOOK.chapters.find((c) => c.id === "ch12").concepts = [
  /* ---------- 12-1 부팅 과정 ---------- */
  {
    id: "booting", file: "ch12/01-booting.html",
    title: "리눅스 부팅 과정",
    summary: "전원을 켜면 펌웨어(UEFI/BIOS) → 부트 로더(GRUB) → 커널 + initramfs → systemd(PID 1) → target(multi-user) 순서로 시스템이 올라온다. 단계를 알면 어디서 멈췄는지 찾을 수 있다",
    analogy: {
      icon: "🚀", title: "로켓 발사 단계",
      text: [
        "로켓은 <b>1단 → 2단 → 3단</b>이 차례로 점화되며, 앞 단계가 다음 단계를 띄우고 떨어져요.",
        "부팅도 <b>펌웨어 → 부트 로더 → 커널 → systemd</b>가 차례로 다음 단계를 실행해요. 몇 단계에서 멈췄는지 알면 고칠 곳이 보여요.",
      ],
    },
    scene: {
      nodes: [
        { id: "fw", kind: "box", label: "① UEFI · BIOS (펌웨어)", x: 20, y: 30, w: 360, h: 44, color: "blue" },
        { id: "bl", kind: "box", label: "② GRUB (부트 로더)", x: 20, y: 85, w: 360, h: 44, color: "orange" },
        { id: "k", kind: "box", label: "③ 커널 + initramfs", x: 20, y: 140, w: 360, h: 44, color: "red" },
        { id: "sd", kind: "box", label: "④ systemd (PID 1)", x: 20, y: 195, w: 360, h: 44, color: "green" },
        { id: "t", kind: "box", label: "⑤ multi-user.target → 로그인", x: 20, y: 250, w: 360, h: 44, color: "purple" },
        { id: "d1", kind: "box", label: "하드웨어 점검 · EFI 파티션의 부트 로더 실행", x: 410, y: 30, w: 360, h: 44, color: "blue", hidden: true },
        { id: "d3", kind: "box", label: "드라이버 로드 · 루트 FS 찾아 마운트", x: 410, y: 140, w: 360, h: 44, color: "red", hidden: true },
        { id: "d4", kind: "box", label: "fstab 마운트 · 네트워크 · 서비스 병렬 시작", x: 410, y: 195, w: 360, h: 44, color: "green", hidden: true },
      ],
      links: [{ from: "fw", to: "bl" }, { from: "bl", to: "k" }, { from: "k", to: "sd" }, { from: "sd", to: "t" }],
    },
    steps: [
      { title: "펌웨어", text: "전원을 켜면 메인보드의 <b>UEFI(예전엔 BIOS)</b>가 하드웨어를 점검하고, 부팅 디스크의 <b>EFI 시스템 파티션</b>에서 부트 로더를 실행해요.",
        do: [{ show: "d1" }, { hl: "fw d1" }] },
      { title: "부트 로더", text: "<b>GRUB</b>이 메뉴(커널 선택)를 보여 주고, 선택된 <b>커널과 initramfs</b>를 메모리에 올린 뒤 커널 매개변수와 함께 실행해요.",
        do: [{ move: { path: "fw bl k", label: "로드", color: "orange" } }] },
      { title: "커널과 initramfs", text: "커널이 하드웨어를 초기화하고, <b>initramfs</b>(임시 루트)의 드라이버로 <b>진짜 루트 파일 시스템</b>을 찾아 마운트해요.",
        do: [{ show: "d3" }, { hl: "k d3" }] },
      { title: "systemd", text: "커널이 <b>/sbin/init = systemd</b>를 PID 1로 실행해요. fstab 마운트, 네트워크, 서비스를 의존성에 따라 <b>병렬로</b> 시작해요.",
        do: [{ show: "d4" }, { move: { path: "k sd", label: "PID 1", color: "green" } }] },
      { title: "target", text: "기본 목표 <b>multi-user.target</b>(서버) 또는 graphical.target(데스크톱)에 도달하면 로그인할 수 있어요.",
        do: [{ move: { path: "sd t", label: "완료", color: "purple" } }] },
    ],
    explain: [
      "<b>부팅 단계</b>: (1) <b>펌웨어</b> — 전원 인가 후 메인보드의 <b>UEFI</b>(현재 표준) 또는 레거시 <b>BIOS</b>가 POST(하드웨어 자가 진단)를 하고 부팅 순서에 따라 장치를 고른 뒤, UEFI는 디스크의 <b>EFI 시스템 파티션(ESP, vfat, /boot/efi)</b>에 있는 .efi 부트 로더를, BIOS는 디스크 첫 섹터(MBR)의 코드를 실행해요. Secure Boot가 켜져 있으면 서명된 부트 로더(shim)만 실행돼요. (2) <b>부트 로더</b> — GRUB 2가 설정을 읽어 메뉴를 보여 주고 선택된 <b>커널(vmlinuz)</b>과 <b>initramfs</b>를 메모리에 올린 뒤 <b>커널 명령 줄 매개변수</b>(root=UUID=…, ro, quiet 등)와 함께 커널에 제어를 넘겨요(12-2).",
      "<b>커널과 initramfs</b>: (3) <b>커널</b>이 압축을 풀고 CPU·메모리·장치를 초기화해요. 그런데 루트 파일 시스템을 읽으려면 디스크 컨트롤러·파일 시스템·LVM·RAID·암호화(LUKS) 드라이버가 필요하고, 그 드라이버는 루트 파일 시스템 안에 있는 '닭과 달걀' 문제가 생겨요. 그래서 <b>initramfs</b>(initial RAM filesystem — 필요한 드라이버와 스크립트를 담은 작은 압축 파일 시스템)를 메모리에 임시 루트로 풀어 쓰고, 그 안의 도구로 진짜 루트를 찾아 마운트한 뒤 전환(switch_root)해요. initramfs는 update-initramfs -u(Debian)·dracut -f(RHEL)로 다시 만들고, 커널 업데이트 시 자동 생성돼요. 커널 메시지는 dmesg·journalctl -k로 봐요.",
      "<b>systemd와 target</b>: (4) 커널은 루트 파일 시스템의 <b>/sbin/init</b>(현재는 systemd)을 <b>PID 1</b>로 실행해요. systemd는 기본 target(systemctl get-default — 서버는 <b>multi-user.target</b>, 데스크톱은 graphical.target)까지 필요한 유닛을 의존성 그래프에 따라 <b>병렬로</b> 시작해요 — /etc/fstab의 마운트(.mount), 스왑, udev 장치 인식, 네트워크, 로그(journald), sshd, 그리고 enable된 서비스들. 예전 SysV init의 런레벨(0 종료, 1 단일 사용자, 3 다중 사용자, 5 그래픽, 6 재부팅)은 target으로 대응돼요(rescue.target, multi-user.target, graphical.target, reboot.target). 분석: <b>systemd-analyze</b>(단계별 소요 시간 — firmware·loader·kernel·initrd·userspace), systemd-analyze blame, critical-chain. 종료도 systemd가 서비스를 역순으로 멈추고 파일 시스템을 해제한 뒤 진행해요(systemctl poweroff·reboot).",
    ],
    points: [
      "<b>UEFI/BIOS → GRUB → 커널 + initramfs → systemd → target</b>",
      "UEFI는 <b>EFI 시스템 파티션</b>(/boot/efi)의 부트 로더 실행, Secure Boot",
      "<b>initramfs</b>: 루트 FS를 마운트하기 위한 임시 루트(드라이버)",
      "systemd(<b>PID 1</b>)가 <b>multi-user.target</b>까지 병렬 시작",
      "런레벨 ↔ target, <b>systemd-analyze</b>로 단계별 시간",
    ],
    practice: [
      { tag: "AWS", text: "EC2가 부팅하지 않고 상태 검사(인스턴스 상태 확인)에 실패하면 콘솔의 '인스턴스 화면 캡처'와 'EC2 직렬 콘솔·시스템 로그 가져오기'로 어느 단계에서 멈췄는지 보세요. GRUB 메뉴에서 멈췄는지, 커널 패닉인지, fstab 오류로 응급 모드에 빠졌는지에 따라 대응이 달라요." },
      { tag: "실무", text: "systemd-analyze 결과에서 initrd·userspace 시간이 길다면 systemd-analyze critical-chain으로 병목 유닛을 찾으세요. 클라우드에서는 cloud-init, network-online.target 대기, 응답 없는 NFS 마운트가 흔한 원인이에요." },
    ],
    tables: [{
      title: "부팅 단계와 문제 증상",
      head: ["단계", "하는 일", "여기서 멈추면"],
      rows: [
        ["펌웨어", "하드웨어 점검 · 부트 로더 실행", "부팅 장치 없음 · Secure Boot 오류"],
        ["GRUB", "커널·initramfs 로드", "grub> · grub rescue> 프롬프트"],
        ["커널 + initramfs", "드라이버 · 루트 FS 마운트", "커널 패닉 · dracut/initramfs 쉘"],
        ["systemd", "마운트 · 서비스 시작", "응급 모드 (fstab 오류 등)"],
        ["target", "로그인 준비", "특정 서비스 실패"],
      ],
    }],
    terms: [
      ["UEFI", "BIOS를 대체한 현대 펌웨어 인터페이스"],
      ["EFI 시스템 파티션", "UEFI가 부트 로더를 찾는 vfat 파티션 (/boot/efi)"],
      ["initramfs", "부팅 초기 루트 FS를 마운트하기 위한 임시 메모리 파일 시스템"],
      ["커널 매개변수", "부트 로더가 커널에 넘기는 시작 옵션 (root=, ro 등)"],
      ["target", "systemd의 부팅 목표 상태 (multi-user 등)"],
    ],
  },

  /* ---------- 12-2 부트 로더 ---------- */
  {
    id: "boot-loaders", file: "ch12/02-boot-loaders.html",
    title: "부트 로더 (GRUB)",
    summary: "GRUB 2는 커널을 고르고 커널 매개변수를 넘겨 실행하는 부트 로더다. 설정은 /etc/default/grub를 고친 뒤 update-grub·grub2-mkconfig로 생성하고, 부팅 메뉴에서 이전 커널이나 복구 모드를 고를 수 있다",
    analogy: {
      icon: "🚉", title: "출발역 안내원",
      text: [
        "GRUB은 출발역의 <b>안내원</b>이에요. 어느 열차(커널 버전)를 탈지 고르게 해 주고, <b>승차권 메모(커널 매개변수)</b>를 붙여 출발시켜요.",
        "새 열차가 고장이면 <b>어제 타던 열차(이전 커널)</b>를 골라 일단 출발할 수 있어요.",
      ],
    },
    scene: {
      nodes: [
        { id: "def", kind: "box", label: "/etc/default/grub (사람이 편집)", x: 20, y: 30, w: 330, h: 46, color: "blue" },
        { id: "gen", kind: "box", label: "update-grub · grub2-mkconfig", x: 20, y: 110, w: 330, h: 46, color: "orange" },
        { id: "cfg", kind: "box", label: "grub.cfg (자동 생성, 직접 수정 금지)", x: 20, y: 190, w: 330, h: 46, color: "red" },
        { id: "menu", kind: "box", label: "부팅 메뉴: 최신 커널 · 이전 커널 · 복구", x: 400, y: 190, w: 370, h: 46, color: "green" },
        { id: "par", kind: "box", label: "커널 매개변수: root=UUID ro quiet …", x: 400, y: 30, w: 370, h: 46, color: "purple", hidden: true },
        { id: "e", kind: "box", label: "메뉴에서 e → 일회성 수정 (rescue.target)", x: 400, y: 110, w: 370, h: 46, color: "red", hidden: true },
        { id: "uefi", kind: "box", label: "UEFI: shim → grubx64.efi · efibootmgr", x: 20, y: 270, w: 750, h: 40, color: "blue", hidden: true },
      ],
      links: [{ from: "def", to: "gen" }, { from: "gen", to: "cfg" }, { from: "cfg", to: "menu" }],
    },
    steps: [
      { title: "GRUB 2", text: "대부분의 배포판은 <b>GRUB 2</b>를 써요. 부팅 메뉴로 커널을 고르고, 커널과 initramfs를 올려 실행해요.",
        do: [{ hl: "menu" }] },
      { title: "설정 흐름", text: "사람은 <b>/etc/default/grub</b>(그리고 /etc/grub.d/)를 고치고, <b>update-grub</b>(Debian)·<b>grub2-mkconfig -o …</b>(RHEL)로 grub.cfg를 <b>생성</b>해요.",
        do: [{ move: { path: "def gen cfg", label: "생성", color: "orange" } }] },
      { title: "커널 매개변수", text: "GRUB_CMDLINE_LINUX에 <b>커널 매개변수</b>를 넣어요. root=, ro, quiet, console=ttyS0(직렬 콘솔) 같은 것들이에요.",
        do: [{ show: "par" }, { hl: "par" }] },
      { title: "복구 부팅", text: "메뉴에서 <b>이전 커널</b>이나 <b>복구 모드</b>를 고르거나, <b>e</b>를 눌러 이번 한 번만 매개변수를 고쳐 부팅할 수 있어요.",
        do: [{ show: "e" }, { hl: "e" }] },
      { title: "UEFI 부팅", text: "UEFI에서는 <b>shim → grubx64.efi</b>가 ESP에서 실행돼요. 부팅 항목은 <b>efibootmgr</b>로 확인해요.",
        do: [{ show: "uefi" }, { hl: "uefi" }] },
    ],
    explain: [
      "<b>GRUB 2</b>(GRand Unified Bootloader)는 리눅스의 표준 부트 로더로, 여러 커널·운영체제 중 선택, 파일 시스템 읽기(ext4, xfs, LVM 등에서 직접 커널 로드), 커널 매개변수 전달, 대화형 편집·명령 쉘을 지원해요. UEFI 시스템에서는 ESP(/boot/efi/EFI/배포판/)의 <b>shim</b>(Secure Boot용 서명된 1차 로더) → <b>grubx64.efi</b> 순으로 실행되고, BIOS 시스템에서는 디스크 앞부분에 설치돼요(grub-install). 커널과 initramfs는 /boot에, 생성된 설정은 /boot/grub/grub.cfg(Debian) 또는 /boot/grub2/grub.cfg·/boot/efi/EFI/…(RHEL)에 있어요. 최근 Fedora·RHEL은 커널 항목을 BLS(Boot Loader Specification, /boot/loader/entries/*.conf)로 관리하고 grubby 명령으로 다뤄요. systemd-boot 같은 단순한 UEFI 부트 로더를 쓰는 배포판도 있어요.",
      "<b>설정 방법</b>: grub.cfg는 <b>자동 생성 파일이므로 직접 고치지 않아요</b>. 대신 <b>/etc/default/grub</b> — GRUB_DEFAULT(기본 항목, saved 가능), <b>GRUB_TIMEOUT</b>(메뉴 대기 초), <b>GRUB_CMDLINE_LINUX</b>(모든 커널에 붙는 매개변수), GRUB_CMDLINE_LINUX_DEFAULT(일반 부팅에만, quiet splash), GRUB_TERMINAL — 와 /etc/grub.d/의 스크립트를 고친 뒤 <b>sudo update-grub</b>(Debian·Ubuntu) 또는 <b>sudo grub2-mkconfig -o /boot/grub2/grub.cfg</b>(RHEL 계열; 커널 매개변수는 grubby --update-kernel=ALL --args='…'도 가능)로 다시 생성해요. 자주 쓰는 커널 매개변수: root=UUID=…(루트 FS), ro, quiet, <b>console=ttyS0,115200</b>(직렬 콘솔 출력 — 클라우드 문제 해결), net.ifnames=0, cgroup·보안 관련 옵션. 현재 부팅의 매개변수는 cat /proc/cmdline으로 확인해요.",
      "<b>복구와 문제 해결</b>: (1) <b>이전 커널로 부팅</b> — 새 커널 업데이트 후 부팅이 안 되면 GRUB 메뉴의 Advanced options에서 이전 커널을 고르고, 원인을 고친 뒤 문제 커널을 제거해요(배포판은 보통 이전 커널 몇 개를 남겨 둠). (2) <b>일회성 편집</b> — 메뉴에서 e를 눌러 linux 줄 끝에 systemd.unit=rescue.target(단일 사용자 복구), systemd.unit=emergency.target(최소 응급 쉘), rd.break(initramfs 단계에서 멈춤 — root 비밀번호 재설정 등)를 붙이고 Ctrl+X로 부팅. 저장되지 않아 다음 부팅엔 원래대로예요. (3) <b>grub rescue></b> 프롬프트 — GRUB이 자기 파일을 못 찾는 상태로, 복구 매체로 부팅해 chroot 후 grub-install·update-grub. (4) 클라우드 — GRUB 메뉴를 볼 수 없으므로 직렬 콘솔(EC2 Serial Console)을 미리 활성화하거나, 문제 볼륨을 다른 인스턴스에 붙여 고쳐요. 원격 서버에서는 GRUB 설정 변경을 매우 신중히 해요.",
    ],
    points: [
      "<b>GRUB 2</b>: 커널 선택 · initramfs 로드 · 매개변수 전달",
      "<b>/etc/default/grub</b> 편집 → <b>update-grub · grub2-mkconfig</b> (grub.cfg 직접 수정 금지)",
      "<b>GRUB_CMDLINE_LINUX</b>, 현재 값은 <b>/proc/cmdline</b>",
      "복구: <b>이전 커널 · e로 일회성 편집 · rescue/emergency.target</b>",
      "UEFI: <b>shim → grubx64.efi</b>, efibootmgr, 클라우드는 직렬 콘솔",
    ],
    practice: [
      { tag: "AWS", text: "EC2에서 부팅 문제를 대비하려면 GRUB_CMDLINE_LINUX에 console=ttyS0가 있는지 확인하고(대부분 AMI는 기본 포함), 계정 수준에서 EC2 Serial Console 접근을 켜 두세요. 네트워크가 죽어도 직렬 콘솔로 GRUB 메뉴와 응급 쉘에 들어갈 수 있어요." },
      { tag: "실무", text: "커널 업데이트 후 재부팅했더니 특정 드라이버 문제로 서비스가 이상하다면, GRUB의 Advanced options에서 이전 커널로 부팅해 서비스를 살리고, 그동안 원인을 찾아요. 이전 커널을 너무 빨리 autoremove하지 않는 것도 중요해요." },
    ],
    tables: [{
      title: "/etc/default/grub 주요 항목",
      head: ["항목", "의미"],
      rows: [
        ["GRUB_DEFAULT", "기본 부팅 항목 (0 · saved)"],
        ["GRUB_TIMEOUT", "메뉴 대기 시간(초)"],
        ["GRUB_CMDLINE_LINUX", "모든 커널에 붙는 매개변수"],
        ["GRUB_CMDLINE_LINUX_DEFAULT", "일반 부팅용 추가 매개변수 (quiet)"],
        ["GRUB_TERMINAL", "출력 장치 (console · serial)"],
      ],
    }],
    terms: [
      ["GRUB", "리눅스의 표준 부트 로더"],
      ["grub.cfg", "자동 생성되는 GRUB 메뉴 설정 파일"],
      ["update-grub", "Debian 계열에서 grub.cfg를 다시 만드는 명령"],
      ["rescue.target", "최소한의 서비스로 부팅하는 복구 모드"],
      ["shim", "UEFI Secure Boot용 서명된 1차 부트 로더"],
    ],
  },

  /* ---------- 12-3 시스템 로그 ---------- */
  {
    id: "logs", file: "ch12/03-logs.html",
    title: "시스템 로그",
    summary: "리눅스 로그는 journald(바이너리 journal)와 rsyslog(/var/log의 텍스트 파일)가 남긴다. 커널 메시지는 dmesg, 서비스·부팅 로그는 journalctl, 텍스트 로그는 /var/log에서 보고, logrotate가 회전·압축·삭제한다",
    analogy: {
      icon: "📚", title: "건물의 각종 일지",
      text: [
        "건물에는 <b>통합 관제 기록(journal)</b>도 있고, 경비실·기계실·주차장이 따로 쓰는 <b>종이 일지(/var/log)</b>도 있어요.",
        "일지가 끝없이 쌓이면 창고가 터지니까 <b>매주 묶어서 보관하고 오래된 건 폐기(logrotate)</b>해요.",
      ],
    },
    scene: {
      nodes: [
        { id: "src", kind: "box", label: "커널 · 서비스 · 앱", x: 20, y: 120, w: 180, h: 56, color: "blue" },
        { id: "jd", kind: "box", label: "journald (journal)", x: 260, y: 50, w: 220, h: 50, color: "green" },
        { id: "rs", kind: "box", label: "rsyslog → /var/log/*", x: 260, y: 190, w: 220, h: 50, color: "orange" },
        { id: "f", kind: "box", label: "/var/log 텍스트 파일", x: 530, y: 160, w: 240, h: 110, color: "purple", hidden: true },
        { id: "dm", kind: "box", label: "dmesg -T · journalctl -k", x: 530, y: 50, w: 240, h: 50, color: "red", hidden: true },
        { id: "lr", kind: "box", label: "logrotate: 회전 · 압축 · 보관 기간", x: 20, y: 290, w: 460, h: 36, color: "blue", hidden: true },
        { id: "cen", kind: "box", label: "중앙 수집 (CloudWatch · Loki)", x: 500, y: 290, w: 270, h: 36, color: "green", hidden: true },
      ],
      links: [{ from: "src", to: "jd" }, { from: "jd", to: "rs", dashed: true }, { id: "lf", from: "rs", to: "f", hidden: true }],
    },
    steps: [
      { title: "두 체계", text: "systemd의 <b>journald</b>가 모든 로그를 받아 journal에 저장하고, 많은 배포판에서는 <b>rsyslog</b>가 그걸 받아 <b>/var/log 텍스트 파일</b>로도 써요.",
        do: [{ move: { path: "src jd rs", label: "로그", color: "green" } }] },
      { title: "/var/log 파일", text: "<b>syslog·messages</b>(전반), <b>auth.log·secure</b>(인증), <b>kern.log</b>(커널), dpkg·dnf 로그, nginx 등 앱 디렉터리가 있어요. 배포판마다 이름이 달라요.",
        do: [{ show: "f lf" }, { hl: "f" }] },
      { title: "커널 메시지", text: "<b>dmesg -T</b>(사람이 읽는 시각)나 <b>journalctl -k</b>로 하드웨어·드라이버·OOM·디스크 오류 같은 커널 메시지를 봐요.",
        do: [{ show: "dm" }, { hl: "dm" }] },
      { title: "logrotate", text: "<b>logrotate</b>가 매일 로그를 <b>회전·압축</b>하고 오래된 것을 지워 디스크가 차지 않게 해요(/etc/logrotate.d/).",
        do: [{ show: "lr" }, { hl: "lr" }] },
      { title: "중앙 수집", text: "서버가 여러 대거나 사라질 수 있다면 로그를 <b>중앙 시스템</b>으로 보내요. 침해 후 로컬 로그가 지워질 수도 있으니까요.",
        do: [{ show: "cen" }, { hl: "cen" }] },
    ],
    explain: [
      "<b>로그 체계</b>: 현대 리눅스에는 두 계열이 공존해요. (1) <b>systemd-journald</b> — 커널(kmsg), 서비스의 stdout·stderr, syslog 메시지를 메타데이터와 함께 바이너리 journal(/run/log/journal 또는 /var/log/journal)에 저장, journalctl로 조회(9-4). (2) <b>syslog 데몬(rsyslog, syslog-ng)</b> — 전통적인 syslog 프로토콜로 메시지를 받아 <b>시설(facility: kern, auth, authpriv, daemon, mail, cron, local0~7)</b>과 <b>심각도(severity: emerg~debug)</b> 규칙에 따라 /var/log의 텍스트 파일로 기록하거나 원격 서버로 전송. Debian·Ubuntu·RHEL은 보통 journald → rsyslog로 넘겨 둘 다 남기고, 최소 설치·일부 배포판(Fedora, Amazon Linux 2023 기본)은 journal만 있어요. 앱이 직접 쓰는 로그(nginx의 /var/log/nginx/access.log, PostgreSQL)도 있어요.",
      "<b>주요 로그 파일</b>(배포판마다 이름 다름): <b>/var/log/syslog</b>(Debian 계열 — 전반적인 시스템 메시지) · <b>/var/log/messages</b>(RHEL 계열), <b>/var/log/auth.log</b>(Debian — 인증·sudo) · <b>/var/log/secure</b>(RHEL)(6-3), <b>/var/log/kern.log</b>(커널), /var/log/dpkg.log·apt/history.log·dnf.log(패키지), /var/log/cloud-init.log·cloud-init-output.log(클라우드 초기화 — 사용자 데이터 스크립트 결과), /var/log/boot.log, wtmp·btmp·lastlog(바이너리 — last 명령으로). <b>커널 메시지</b>: <b>dmesg -T</b>(커널 링 버퍼, -T 사람이 읽는 시각, -l err,warn 수준 필터, -w 실시간), journalctl -k(-b -1로 이전 부팅의 커널 메시지). 하드웨어 오류, 'Out of memory: Killed process', 디스크 I/O error, 'EXT4-fs error', 네트워크 링크 상태가 여기에 나와요. 로그를 볼 땐 시각(시간대!)을 기준으로 여러 로그를 맞춰 봐요.",
      "<b>회전·보관·수집</b>: <b>logrotate</b>(cron 또는 logrotate.timer로 매일 실행)가 /etc/logrotate.conf와 <b>/etc/logrotate.d/*</b> 규칙에 따라 로그를 회전해요 — daily·weekly, rotate 14(보관 개수), compress·delaycompress(gzip), missingok, notifempty, create 0640 www-data adm(새 파일 권한), <b>postrotate</b>(회전 후 서비스에 로그 파일을 다시 열게 하는 명령 — systemctl reload nginx 또는 kill -USR1), copytruncate(파일을 복사 후 비우기 — 다시 열기를 지원하지 않는 앱용, 그 사이 로그 유실 가능). 직접 만든 앱 로그 파일이 회전되지 않아 디스크를 채우는 사고가 흔하니 logrotate 설정을 함께 만들고 sudo logrotate -d(시험 실행)·-f(강제)로 확인해요. 운영에서는 <b>중앙 로그</b>(CloudWatch Logs 에이전트, Fluent Bit·Vector → Loki·Elasticsearch, rsyslog 원격 전송)로 보내 검색·경보·보관을 하고, 시간 동기화(chrony·timesyncd)로 서버 간 시각을 맞춰 둬야 여러 로그를 연결해 분석할 수 있어요.",
    ],
    points: [
      "<b>journald</b>(journal) + <b>rsyslog</b>(/var/log 텍스트)",
      "<b>syslog/messages · auth.log/secure · kern.log · cloud-init.log</b>",
      "커널: <b>dmesg -T · journalctl -k</b> (OOM · I/O error)",
      "<b>logrotate</b>: daily · rotate · compress · postrotate (/etc/logrotate.d)",
      "<b>중앙 로그 수집</b> + <b>시간 동기화</b>",
    ],
    practice: [
      { tag: "Django", text: "Django가 /var/log/app/django.log 파일에 직접 로그를 쓴다면 /etc/logrotate.d/app에 daily, rotate 14, compress, postrotate로 gunicorn에 USR1(로그 다시 열기)을 보내는 규칙을 만들어 두세요. 아니면 stdout으로 쓰고 journald·CloudWatch에 맡기는 게 더 간단해요." },
      { tag: "AWS", text: "EC2 사용자 데이터 스크립트가 제대로 실행됐는지는 /var/log/cloud-init-output.log에서 확인해요. 오토 스케일링으로 인스턴스가 자주 바뀐다면 CloudWatch 에이전트로 /var/log/messages·애플리케이션 로그를 로그 그룹에 보내 두어야 종료된 인스턴스의 로그도 볼 수 있어요." },
    ],
    tables: [{
      title: "주요 로그 위치",
      head: ["내용", "Debian · Ubuntu", "RHEL · Amazon Linux"],
      rows: [
        ["시스템 전반", "/var/log/syslog", "/var/log/messages"],
        ["인증 · sudo", "/var/log/auth.log", "/var/log/secure"],
        ["커널", "/var/log/kern.log · dmesg", "dmesg · journalctl -k"],
        ["패키지", "/var/log/apt/ · dpkg.log", "/var/log/dnf.log"],
        ["클라우드 초기화", "/var/log/cloud-init*.log", "/var/log/cloud-init*.log"],
      ],
    }],
    terms: [
      ["rsyslog", "syslog 메시지를 파일·원격 서버로 기록하는 데몬"],
      ["시설(facility)", "syslog 메시지의 출처 분류 (auth · kern · daemon 등)"],
      ["dmesg", "커널 링 버퍼 메시지를 보여 주는 명령"],
      ["logrotate", "로그 파일을 회전·압축·삭제하는 도구"],
      ["postrotate", "로그 회전 후 실행할 명령 (로그 파일 다시 열기 등)"],
    ],
  },
];
