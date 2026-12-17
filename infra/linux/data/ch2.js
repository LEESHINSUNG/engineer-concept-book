/* 챕터 2. 쉘 기초 */
window.BOOK.chapters.find((c) => c.id === "ch2").concepts = [
  /* ---------- 2-1 쉘 ---------- */
  {
    id: "shell", file: "ch2/01-shell.html",
    title: "쉘(Shell)이란",
    summary: "쉘은 사용자가 입력한 명령 줄을 해석해 프로그램을 실행시키는 프로그램이다. bash·zsh 같은 쉘이 확장(변수·와일드카드)을 처리한 뒤 커널에 실행을 요청한다",
    analogy: {
      icon: "🧑‍💼", title: "통역사 겸 비서",
      text: [
        "커널(운영체제의 핵심)은 사람 말을 못 알아들어요. <b>쉘</b>은 우리가 친 문장을 해석해서 커널에게 '이 프로그램을 이 인수로 실행해 줘'라고 전하는 <b>통역사 겸 비서</b>예요.",
        "비서는 일을 넘기기 전에 '*.log'를 실제 파일 목록으로, '$HOME'을 실제 경로로 <b>바꿔 적어</b> 줘요. 이게 쉘의 <b>확장</b>이에요.",
      ],
    },
    scene: {
      nodes: [
        { id: "user", kind: "device", icon: "⌨️", label: "사용자 입력", x: 70, y: 150, size: 52 },
        { id: "term", kind: "box", label: "터미널 (화면·키보드)", x: 150, y: 40, w: 200, h: 44, color: "blue" },
        { id: "sh", kind: "box", label: "쉘 (bash · zsh)", x: 190, y: 130, w: 180, h: 60, color: "green" },
        { id: "exp", kind: "box", label: "확장: $VAR · * · ~ · $(cmd)", x: 410, y: 40, w: 360, h: 44, color: "orange", hidden: true },
        { id: "prog", kind: "box", label: "프로그램 실행 (ls · python)", x: 410, y: 130, w: 220, h: 60, color: "purple" },
        { id: "kern", kind: "box", label: "커널", x: 670, y: 130, w: 100, h: 60, color: "red" },
        { id: "rc", kind: "box", label: "~/.bashrc · ~/.profile 시작 설정", x: 150, y: 250, w: 320, h: 44, color: "blue", hidden: true },
        { id: "kind", kind: "box", label: "로그인·대화형·비대화형(스크립트)", x: 500, y: 250, w: 270, h: 44, color: "purple", hidden: true },
      ],
      links: [{ from: "user", to: "sh" }, { from: "term", to: "sh", dashed: true }, { from: "sh", to: "prog" }, { from: "prog", to: "kern" }],
    },
    steps: [
      { title: "터미널과 쉘", text: "<b>터미널</b>은 글자를 입출력하는 창이고, 그 안에서 돌아가는 <b>쉘</b>이 명령을 해석해요. 둘은 다른 프로그램이에요.",
        do: [{ hl: "term sh" }] },
      { title: "해석", text: "쉘은 한 줄을 <b>단어로 나누고</b>, 따옴표·변수·와일드카드를 처리해 명령 이름과 인수를 정해요.",
        do: [{ move: { path: "user sh", label: "ls *.log", color: "blue" } }] },
      { title: "확장", text: "<b>$HOME</b>은 경로로, <b>*.log</b>는 실제 파일 이름들로, <b>$(date)</b>는 명령 결과로 <b>먼저 바뀐 뒤</b> 실행돼요.",
        do: [{ show: "exp" }, { hl: "exp" }] },
      { title: "실행", text: "쉘이 <b>자식 프로세스</b>를 만들어 프로그램을 실행하고(fork·exec), 끝날 때까지 기다린 뒤 다음 프롬프트를 보여 줘요.",
        do: [{ move: { path: "sh prog kern", label: "실행 요청", color: "purple" } }] },
      { title: "시작 설정", text: "쉘은 시작할 때 <b>~/.bashrc, ~/.profile</b> 등을 읽어 별칭·PATH·프롬프트를 설정해요. 로그인 쉘인지에 따라 읽는 파일이 달라요.",
        do: [{ show: "rc kind" }, { hl: "rc kind" }] },
    ],
    explain: [
      "<b>쉘</b>은 사용자와 커널 사이의 명령 해석기예요. 사용자가 입력한 줄을 읽어 해석하고, 필요한 프로그램을 <b>자식 프로세스</b>로 실행(fork 후 exec, 7장)한 뒤 결과를 기다려요. 리눅스의 대표 쉘은 <b>bash</b>(대부분 배포판 기본), <b>zsh</b>(macOS 기본, oh-my-zsh), <b>sh/dash</b>(POSIX 최소 쉘, Debian·Ubuntu의 /bin/sh), <b>fish</b> 등이에요. echo $SHELL로 로그인 쉘을, /etc/shells로 사용 가능한 쉘을 확인하고 chsh -s로 바꿔요. <b>터미널</b>(GNOME Terminal, Windows Terminal, iTerm2, SSH 클라이언트)은 화면과 키보드를 담당하는 별개의 프로그램이에요.",
      "<b>해석 순서(확장)</b>: 쉘은 명령을 실행하기 전에 줄을 가공해요 — (1) 단어 분리, (2) <b>중괄호 확장</b> {a,b}·{1..5}, (3) <b>틸드 확장</b> ~ → 홈, (4) <b>변수 확장</b> $VAR·${VAR}, (5) <b>명령 치환</b> $(명령) → 출력 결과, (6) 산술 확장 $((1+2)), (7) <b>경로 이름 확장(글로빙)</b> *·?·[abc] → 실제 파일 이름. <b>따옴표</b>가 이것을 제어해요: <b>작은따옴표 '...'</b>는 모든 확장을 막고 글자 그대로, <b>큰따옴표 \"...\"</b>는 변수·명령 치환은 하되 단어 분리·글로빙은 막아요. 공백이 든 파일 이름이나 변수는 \"$VAR\"처럼 큰따옴표로 감싸는 게 안전해요. \\는 한 글자 이스케이프예요.",
      "<b>명령의 종류와 시작 파일</b>: 쉘이 실행하는 것은 (1) <b>별칭(alias)</b> — alias ll='ls -lah', (2) <b>함수</b>, (3) <b>내장 명령</b> — cd, export, source처럼 쉘 자신이 처리(쉘 상태를 바꿔야 하므로), (4) <b>외부 프로그램</b> — PATH에서 찾은 실행 파일(2-2). 시작 파일: <b>로그인 쉘</b>(SSH 접속 등)은 /etc/profile → ~/.bash_profile 또는 ~/.profile을, <b>대화형 비로그인 쉘</b>(터미널 새 탭)은 ~/.bashrc를 읽어요(보통 ~/.profile이 ~/.bashrc를 불러옴). <b>비대화형 쉘</b>(스크립트, cron)은 이것들을 거의 읽지 않아서 '터미널에선 되는데 cron에선 안 된다'는 문제가 생겨요. 설정을 바꾼 뒤에는 <b>source ~/.bashrc</b>로 현재 쉘에 반영해요.",
    ],
    points: [
      "쉘 = 명령 줄을 <b>해석해 프로그램을 실행</b>하는 프로그램 (bash · zsh · sh)",
      "실행 전 <b>확장</b>: ~ · $VAR · $(cmd) · {a,b} · *",
      "<b>'작은따옴표'</b> 확장 없음, <b>\"큰따옴표\"</b> 변수만 확장",
      "별칭 · 함수 · <b>내장 명령</b> · 외부 프로그램",
      "<b>~/.bashrc · ~/.profile</b>, 비대화형(cron)은 거의 안 읽음",
    ],
    practice: [
      { tag: "Django", text: "터미널에서는 잘 되던 python manage.py 명령이 cron에서 실패한다면 대개 ~/.bashrc에서 켜던 가상 환경이나 환경 변수가 cron에선 없기 때문이에요. cron에는 /srv/app/venv/bin/python처럼 절대 경로와 필요한 변수를 직접 적으세요." },
      { tag: "실무", text: "자주 치는 긴 명령은 ~/.bashrc에 alias dc='docker compose', alias k='kubectl'처럼 별칭으로 두면 편해요. 단, 공유 스크립트 안에는 별칭을 쓰지 말고 원래 명령을 쓰세요(비대화형 쉘은 별칭을 읽지 않아요)." },
    ],
    tables: [{
      title: "따옴표에 따른 확장",
      head: ["입력", "결과 (HOME=/home/ubuntu)"],
      rows: [
        ["echo $HOME", "/home/ubuntu"],
        ["echo \"$HOME\"", "/home/ubuntu"],
        ["echo '$HOME'", "$HOME (글자 그대로)"],
        ["echo $(date +%F)", "2026-11-12 (명령 결과)"],
        ["echo file{1..3}", "file1 file2 file3"],
      ],
    }],
    terms: [
      ["쉘", "명령을 해석해 프로그램을 실행하는 명령 해석기"],
      ["bash", "대부분의 리눅스 배포판의 기본 쉘"],
      ["확장", "쉘이 실행 전에 변수·와일드카드 등을 실제 값으로 바꾸는 과정"],
      ["명령 치환", "$(명령)을 그 명령의 출력으로 바꾸는 확장"],
      ["source", "스크립트를 현재 쉘에서 실행해 설정을 반영하는 내장 명령"],
    ],
  },

  /* ---------- 2-2 명령어 경로 ---------- */
  {
    id: "command-path", file: "ch2/02-command-path.html",
    title: "명령어 경로 (PATH)",
    summary: "슬래시 없이 명령 이름만 치면 쉘은 PATH 환경 변수에 적힌 디렉터리를 앞에서부터 차례로 뒤져 처음 찾은 실행 파일을 실행한다",
    analogy: {
      icon: "📇", title: "전화번호부 찾기 순서",
      text: [
        "'김철수에게 전화해'라고 하면 비서는 <b>정해진 순서의 전화번호부</b>(회사 → 거래처 → 개인)를 차례로 넘겨 <b>처음 나온 김철수</b>에게 걸어요.",
        "PATH가 그 전화번호부 순서예요. 같은 이름이 여러 곳에 있으면 <b>앞에 있는 것</b>이 이겨요.",
      ],
    },
    scene: {
      nodes: [
        { id: "cmd", kind: "box", label: "$ python3", x: 30, y: 140, w: 140, h: 50, color: "blue" },
        { id: "d1", kind: "box", label: "~/.local/bin", x: 230, y: 30, w: 220, h: 44, color: "green" },
        { id: "d2", kind: "box", label: "/usr/local/bin", x: 230, y: 100, w: 220, h: 44, color: "green" },
        { id: "d3", kind: "box", label: "/usr/bin  ← python3 발견", x: 230, y: 170, w: 220, h: 44, color: "orange" },
        { id: "d4", kind: "box", label: "/bin · /usr/sbin …", x: 230, y: 240, w: 220, h: 44, color: "purple" },
        { id: "p", kind: "box", label: "PATH = 디렉터리:디렉터리:…", x: 490, y: 30, w: 280, h: 60, color: "blue", hidden: true },
        { id: "hash", kind: "box", label: "hash로 위치 기억 · hash -r", x: 490, y: 130, w: 280, h: 44, color: "red", hidden: true },
        { id: "dot", kind: "box", label: "현재 폴더는 ./script.sh", x: 490, y: 220, w: 280, h: 44, color: "orange", hidden: true },
      ],
      links: [{ from: "cmd", to: "d1" }, { from: "d1", to: "d2" }, { from: "d2", to: "d3" }, { from: "d3", to: "d4", dashed: true }],
    },
    steps: [
      { title: "PATH", text: "<b>PATH</b>는 콜론(:)으로 구분된 디렉터리 목록이에요. <b>echo $PATH</b>로 확인해요.",
        do: [{ show: "p" }, { hl: "p" }] },
      { title: "앞에서부터 검색", text: "명령 이름에 /가 없으면 PATH의 <b>첫 디렉터리부터 차례로</b> 같은 이름의 실행 파일을 찾아요.",
        do: [{ move: { path: "cmd d1 d2 d3", label: "검색", color: "blue" } }] },
      { title: "처음 찾은 것", text: "<b>처음 발견한 것</b>을 실행하고 멈춰요. 그래서 /usr/local/bin의 같은 이름이 /usr/bin보다 우선해요. <b>which -a</b>로 모든 후보를 봐요.",
        do: [{ hl: "d3" }] },
      { title: "캐시", text: "bash는 찾은 위치를 <b>hash</b>로 기억해요. 프로그램을 새로 설치·이동했는데 옛 경로가 실행되면 <b>hash -r</b>로 초기화해요.",
        do: [{ show: "hash" }, { hl: "hash" }] },
      { title: "현재 디렉터리", text: "보안상 현재 디렉터리(.)는 PATH에 없어요. 지금 폴더의 스크립트는 <b>./script.sh</b>처럼 경로를 붙여 실행해요.",
        do: [{ show: "dot" }, { hl: "dot" }] },
    ],
    explain: [
      "<b>PATH 검색</b>: 명령을 칠 때 이름에 <b>/가 들어 있으면</b>(/usr/bin/python3, ./run.sh) 그 경로를 그대로 실행하고, <b>없으면</b> 쉘은 별칭·함수·내장 명령을 먼저 확인한 뒤 <b>PATH 환경 변수</b>의 디렉터리를 왼쪽부터 차례로 뒤져 같은 이름의 <b>실행 권한이 있는 파일</b>을 찾아요. 처음 찾은 것을 실행하고, 끝까지 없으면 'command not found'예요. 일반적인 PATH는 /usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin이고, 사용자 도구를 위해 ~/.local/bin(pip --user, pipx), ~/bin, 언어 버전 관리자(pyenv, nvm)의 shims 디렉터리가 앞에 붙기도 해요.",
      "<b>PATH 바꾸기</b>: 현재 쉘에서만 — <b>export PATH=\"$HOME/.local/bin:$PATH\"</b>(앞에 추가 = 우선순위 높음, 뒤에 추가 = 낮음). 영구적으로 — ~/.bashrc 또는 ~/.profile에 같은 줄을 넣고 source. 시스템 전체 — /etc/environment나 /etc/profile.d/*.sh. 주의: <b>PATH=새경로</b>처럼 기존 값을 빼먹으면 ls조차 안 되는 쉘이 돼요(그때는 /usr/bin/ls처럼 전체 경로로 복구). 확인 도구: <b>which 명령</b>(PATH에서 찾은 경로), <b>which -a</b>·<b>type -a</b>(모든 후보), <b>command -v</b>(스크립트용, POSIX). bash는 찾은 경로를 <b>해시 테이블</b>에 캐시하므로, 프로그램 위치가 바뀌면 <b>hash -r</b>로 비워요.",
      "<b>보안과 환경 차이</b>: 현재 디렉터리(.)를 PATH에 넣으면 누군가 /tmp에 'ls'라는 악성 스크립트를 두었을 때 실행될 수 있어 넣지 않아요 — 그래서 <b>./script.sh</b>로 실행해요. <b>sudo</b>는 보안을 위해 자기만의 <b>secure_path</b>(/etc/sudoers)를 써서, 내 PATH에 있는 명령이 sudo로는 'not found'가 될 수 있어요(sudo $(which 명령) 또는 절대 경로). <b>cron과 systemd</b>도 최소한의 PATH(/usr/bin:/bin 정도)로 실행되므로, 스크립트 안에서는 <b>절대 경로</b>를 쓰거나 맨 위에서 PATH를 명시해요. 같은 python3가 여러 개인 환경(시스템, pyenv, venv, conda)에서 문제가 생기면 첫 단계는 언제나 which -a python3예요.",
    ],
    points: [
      "/ 없는 명령은 <b>PATH를 왼쪽부터</b> 검색, <b>처음 찾은 것</b> 실행",
      "<b>export PATH=\"새경로:$PATH\"</b> (기존 값 유지!)",
      "<b>which -a · type -a · command -v</b>로 확인, <b>hash -r</b>",
      "현재 폴더는 PATH에 없음 → <b>./script.sh</b>",
      "<b>sudo · cron · systemd</b>는 PATH가 다름 → 절대 경로",
    ],
    practice: [
      { tag: "Django", text: "venv를 활성화(source venv/bin/activate)하면 실제로는 PATH 맨 앞에 venv/bin을 붙이는 거예요. 그래서 python, pip, gunicorn이 venv 것으로 바뀌어요. systemd 서비스에는 활성화 대신 ExecStart=/srv/app/venv/bin/gunicorn처럼 venv 안의 경로를 직접 쓰면 돼요." },
      { tag: "React", text: "npm으로 설치한 도구는 node_modules/.bin에 들어가요. npx나 package.json의 scripts가 이 경로를 PATH에 붙여 실행해 주기 때문에, 전역 설치 없이 npx vite처럼 쓸 수 있어요." },
    ],
    tables: [{
      title: "경로 확인 명령",
      head: ["명령", "보여 주는 것"],
      rows: [
        ["echo $PATH", "검색 디렉터리 목록"],
        ["which 명령", "PATH에서 처음 찾은 실행 파일"],
        ["which -a 명령", "PATH의 모든 후보"],
        ["type -a 명령", "별칭·함수·내장·파일 모두"],
        ["command -v 명령", "스크립트에서 존재 여부 확인 (POSIX)"],
      ],
    }],
    terms: [
      ["PATH", "명령을 찾을 디렉터리 목록을 담은 환경 변수"],
      ["which", "PATH에서 명령의 실행 파일 경로를 찾는 명령"],
      ["hash", "bash가 찾은 명령 경로를 기억하는 캐시"],
      ["secure_path", "sudo가 사용하는 고정 PATH 설정"],
      ["command not found", "PATH 어디에도 실행 파일이 없을 때의 오류"],
    ],
  },

  /* ---------- 2-3 환경 변수 ---------- */
  {
    id: "env-vars", file: "ch2/03-env-vars.html",
    title: "환경 변수",
    summary: "환경 변수는 프로세스에 딸린 이름=값 설정으로, export한 변수만 자식 프로세스에 복사된다. PATH·HOME·LANG처럼 시스템이 쓰는 것과 앱 설정용 변수가 있다",
    analogy: {
      icon: "🎒", title: "출장 가방",
      text: [
        "부모(쉘)가 자식(프로그램)을 출장 보낼 때 <b>가방(환경)</b>에 메모를 넣어 줘요. <b>export</b>한 메모만 가방에 들어가요.",
        "자식이 가방 속 메모를 고쳐도 <b>부모의 원본은 그대로</b>예요. 가방은 복사본이니까요.",
      ],
    },
    scene: {
      nodes: [
        { id: "sh", kind: "box", label: "쉘", x: 40, y: 120, w: 170, h: 90, color: "green" },
        { id: "loc", kind: "box", label: "쉘 변수 NAME=hi", x: 40, y: 30, w: 170, h: 44, color: "blue" },
        { id: "env", kind: "box", label: "export DB_HOST=db", x: 40, y: 250, w: 170, h: 44, color: "orange" },
        { id: "child", kind: "box", label: "자식 프로세스 (python app)", x: 340, y: 120, w: 230, h: 90, color: "purple" },
        { id: "copy", kind: "box", label: "환경 복사본: DB_HOST=db", x: 340, y: 250, w: 230, h: 44, color: "orange", hidden: true },
        { id: "no", kind: "box", label: "NAME은 전달 안 됨", x: 340, y: 30, w: 230, h: 44, color: "red", hidden: true },
        { id: "sys", kind: "box", label: "HOME · PATH · LANG", x: 600, y: 120, w: 170, h: 90, color: "blue", hidden: true },
      ],
      links: [{ from: "sh", to: "child" }, { from: "loc", to: "sh", dashed: true }, { from: "env", to: "sh", dashed: true }],
    },
    steps: [
      { title: "쉘 변수", text: "<b>NAME=hi</b>(= 양옆에 공백 없음)는 현재 쉘에만 있는 <b>쉘 변수</b>예요. echo $NAME으로 읽어요.",
        do: [{ hl: "loc" }] },
      { title: "export", text: "<b>export</b>하면 <b>환경 변수</b>가 되어, 이 쉘이 실행하는 모든 자식 프로세스에 <b>복사</b>돼요.",
        do: [{ show: "copy" }, { move: { path: "env sh child", label: "복사", color: "orange" } }] },
      { title: "전달 범위", text: "export하지 않은 변수는 자식에게 <b>보이지 않아요</b>. 자식이 바꾼 값도 부모에게 돌아오지 않아요.",
        do: [{ show: "no" }, { hl: "no" }] },
      { title: "시스템 변수", text: "<b>HOME, USER, PATH, SHELL, LANG, TZ, EDITOR</b> 등은 시스템과 프로그램이 함께 쓰는 표준 환경 변수예요.",
        do: [{ show: "sys" }, { hl: "sys" }] },
      { title: "한 번만 지정", text: "<b>DEBUG=1 python app.py</b>처럼 명령 앞에 쓰면 <b>그 명령에만</b> 변수를 줘요. env·printenv로 전체를 봐요.",
        do: [{ move: { path: "sh child", label: "DEBUG=1 cmd", color: "purple" } }] },
    ],
    explain: [
      "<b>환경 변수</b>: 모든 프로세스는 <b>이름=값</b> 문자열 목록인 <b>환경(environment)</b>을 가지고 있고, 새 프로세스를 만들면 부모의 환경이 <b>복사</b>돼요. 쉘에는 두 종류의 변수가 있어요 — <b>쉘 변수</b>(VAR=값, 현재 쉘 안에서만)와 <b>환경 변수</b>(export VAR=값 또는 기존 변수에 export VAR, 자식에게 전달). 복사본이라 자식이 바꾼 값은 부모에게 반영되지 않아요(그래서 스크립트 안의 export나 cd는 끝나면 사라지고, 현재 쉘에 반영하려면 <b>source</b>로 실행해요). 문법 주의: = 양옆에 <b>공백 금지</b>(VAR = 값은 VAR라는 명령 실행으로 해석), 값에 공백이 있으면 따옴표.",
      "<b>확인과 사용</b>: <b>env</b>·<b>printenv</b>는 환경 변수 전체, printenv HOME은 하나, <b>set</b>은 쉘 변수까지 모두, <b>echo \"$VAR\"</b>로 값 확인. <b>unset VAR</b>로 삭제. 명령 앞에 <b>VAR=값 명령</b>을 쓰면 그 명령의 환경에만 추가돼요(env -i 명령은 빈 환경으로 실행). 기본값 문법: ${VAR:-기본값}(비었으면 기본값 사용), ${VAR:?메시지}(비었으면 오류). 표준 변수: HOME(홈), USER·LOGNAME(사용자), PATH(2-2), SHELL, PWD·OLDPWD, <b>LANG·LC_*</b>(언어·문자 인코딩 — 한글이 깨지면 LANG=ko_KR.UTF-8 또는 C.UTF-8 확인), <b>TZ</b>(시간대 — TZ=Asia/Tokyo date), EDITOR, TERM, PS1(프롬프트 모양).",
      "<b>영구 설정과 앱 설정</b>: 사용자별 — ~/.bashrc·~/.profile에 export 줄 추가, 시스템 전체 — <b>/etc/environment</b>(KEY=값 형식, 쉘 문법 아님)나 /etc/profile.d/*.sh. 서비스(systemd)는 로그인 쉘을 거치지 않으므로 유닛 파일의 <b>Environment=</b>·<b>EnvironmentFile=</b>로 넘겨요(9장). 애플리케이션 설정을 환경 변수로 주입하는 것은 <b>Twelve-Factor App</b>의 원칙으로, 같은 코드를 환경마다 다른 설정으로 실행할 수 있게 해요. 단, 비밀번호·API 키를 환경 변수에 둘 때는 /proc/PID/environ, ps e, 오류 페이지·로그로 노출될 수 있으니 권한 관리와 비밀 관리 서비스(AWS Secrets Manager 등)를 함께 고려해요. .env 파일은 git에 올리지 않아요.",
    ],
    points: [
      "환경 = 프로세스의 <b>이름=값</b> 목록, 자식에게 <b>복사</b>",
      "<b>VAR=값</b>은 쉘 변수, <b>export</b>해야 환경 변수",
      "<b>env · printenv · unset</b>, <b>VAR=값 명령</b>은 일회성",
      "표준: <b>HOME · USER · PATH · LANG · TZ · EDITOR</b>",
      "영구: <b>~/.bashrc · /etc/environment</b>, 서비스는 <b>Environment=</b>",
    ],
    practice: [
      { tag: "Django", text: "SECRET_KEY, DATABASE_URL, DEBUG는 settings.py에 하드코딩하지 말고 os.environ으로 읽으세요(django-environ도 좋아요). 개발은 .env 파일, 운영은 systemd의 EnvironmentFile=/etc/app/env(권한 600)나 Secrets Manager로 주입하면 같은 코드로 환경만 바꿔 배포할 수 있어요." },
      { tag: "React", text: "Vite에서는 VITE_로 시작하는 변수만 브라우저 번들에 들어가요. 번들에 들어간 값은 누구나 볼 수 있으므로 API 비밀 키는 절대 VITE_ 변수에 넣지 말고 백엔드에서만 쓰세요." },
    ],
    tables: [{
      title: "환경 변수 다루기",
      head: ["명령", "의미"],
      rows: [
        ["VAR=값", "쉘 변수 (자식에 전달 안 됨)"],
        ["export VAR=값", "환경 변수 (자식에 전달)"],
        ["VAR=값 명령", "그 명령에만 전달"],
        ["printenv · env", "환경 변수 목록"],
        ["unset VAR", "삭제"],
        ["${VAR:-기본}", "비었으면 기본값"],
      ],
    }],
    terms: [
      ["환경 변수", "프로세스에 딸려 자식에게 복사되는 이름=값 설정"],
      ["export", "쉘 변수를 환경 변수로 만들어 자식에 전달하는 명령"],
      ["LANG", "언어·문자 인코딩(로캘)을 정하는 환경 변수"],
      ["/etc/environment", "시스템 전체 환경 변수를 정하는 파일"],
      ["Twelve-Factor App", "설정을 환경 변수로 분리하는 등의 앱 설계 원칙"],
    ],
  },

  /* ---------- 2-4 리다이렉트 ---------- */
  {
    id: "redirects", file: "ch2/04-redirects.html",
    title: "리다이렉트",
    summary: "리다이렉트는 명령의 입력과 출력을 화면 대신 파일로 돌리는 것이다. > 덮어쓰기, >> 추가, < 입력, 2> 오류 출력, 2>&1 합치기, /dev/null 버리기를 쓴다",
    analogy: {
      icon: "🚰", title: "수도관 방향 바꾸기",
      text: [
        "명령의 출력은 원래 <b>세면대(화면)</b>로 흘러나와요. 리다이렉트는 관을 돌려서 <b>물통(파일)</b>에 받는 거예요.",
        "<b>></b>는 물통을 비우고 새로 받기, <b>>></b>는 기존 물 위에 더 받기예요. <b>/dev/null</b>은 하수구예요.",
      ],
    },
    scene: {
      nodes: [
        { id: "in", kind: "box", label: "0 stdin  ← 키보드 · < 파일", x: 20, y: 140, w: 220, h: 50, color: "blue" },
        { id: "cmd", kind: "box", label: "명령", x: 300, y: 130, w: 140, h: 70, color: "green" },
        { id: "out", kind: "box", label: "1 stdout → > out.txt", x: 520, y: 40, w: 250, h: 50, color: "orange" },
        { id: "err", kind: "box", label: "2 stderr → 2> err.txt", x: 520, y: 140, w: 250, h: 50, color: "red" },
        { id: "both", kind: "box", label: "> all.log 2>&1 (둘 다)", x: 520, y: 240, w: 250, h: 50, color: "purple", hidden: true },
        { id: "null", kind: "box", label: "/dev/null (버리기)", x: 260, y: 260, w: 220, h: 44, color: "blue", hidden: true },
      ],
      links: [{ from: "in", to: "cmd" }, { from: "cmd", to: "out" }, { from: "cmd", to: "err" }],
    },
    steps: [
      { title: "세 개의 스트림", text: "모든 프로세스는 <b>0 stdin</b>(입력), <b>1 stdout</b>(정상 출력), <b>2 stderr</b>(오류 출력)를 가지고, 기본은 모두 터미널이에요.",
        do: [{ hl: "in out err" }] },
      { title: "> 와 >>", text: "<b>명령 > 파일</b>은 stdout을 파일로(<b>기존 내용 덮어씀</b>), <b>>></b>는 파일 끝에 <b>추가</b>해요.",
        do: [{ move: { path: "cmd out", label: "> out.txt", color: "orange" } }] },
      { title: "2>", text: "오류는 stdout이 아니라 <b>stderr</b>로 나와서 >로 안 잡혀요. <b>2> err.txt</b>로 따로 받아요.",
        do: [{ move: { path: "cmd err", label: "2> err.txt", color: "red" } }] },
      { title: "합치기", text: "<b>> all.log 2>&1</b>은 '2번을 1번이 가는 곳으로'라는 뜻이에요. bash에서는 <b>&> all.log</b>로 줄일 수 있어요. 순서가 중요해요.",
        do: [{ show: "both" }, { hl: "both" }] },
      { title: "입력과 버리기", text: "<b>< 파일</b>은 파일을 stdin으로, <b>/dev/null</b>은 출력을 버리는 곳이에요. 예: 명령 > /dev/null 2>&1",
        do: [{ show: "null" }, { move: { path: "in cmd", label: "< input.txt", color: "blue" } }] },
    ],
    explain: [
      "<b>파일 디스크립터</b>: 리눅스 프로세스는 열린 파일을 번호(파일 디스크립터, fd)로 다루고, 시작할 때 기본으로 <b>0 = 표준 입력(stdin)</b>, <b>1 = 표준 출력(stdout)</b>, <b>2 = 표준 오류(stderr)</b> 세 개가 열려 있어요(4장에서 자세히). 터미널에서 실행하면 셋 다 터미널에 연결돼 있어서 출력과 오류가 섞여 화면에 보여요. <b>리다이렉트</b>는 쉘이 명령을 실행하기 전에 이 연결을 파일로 바꿔 끼우는 기능이에요. 명령 자신은 출력이 파일로 가는지 모른 채 평소처럼 stdout에 쓰면 돼요.",
      "<b>출력 리다이렉트</b>: <b>명령 > 파일</b> — stdout을 파일로, 파일이 있으면 <b>먼저 비우고</b> 씀(set -o noclobber로 덮어쓰기 방지 가능). <b>명령 >> 파일</b> — 끝에 추가(로그에 적합). <b>명령 2> 파일</b> — stderr만. <b>명령 > 파일 2>&1</b> — stderr를 stdout이 가는 곳으로 복제해 둘 다 파일로. <b>순서가 중요</b>: 명령 2>&1 > 파일은 stderr가 이미 화면으로 정해진 뒤 stdout만 파일로 가요(쉘은 왼쪽부터 처리). bash 단축형 <b>&> 파일</b>, <b>&>> 파일</b>. <b>/dev/null</b>은 쓰면 사라지는 특수 파일이라 출력을 버릴 때 써요(cron 작업의 메일 방지 등). 주의: <b>sort 파일 > 파일</b>처럼 같은 파일을 읽고 쓰면 실행 전에 파일이 비워져 데이터가 날아가요.",
      "<b>입력 리다이렉트와 응용</b>: <b>명령 < 파일</b> — 파일 내용을 stdin으로(mysql db < dump.sql). <b>here document</b> — 명령 <<EOF ... EOF로 여러 줄을 stdin으로(EOF를 'EOF'로 감싸면 변수 확장 안 함). <b>here string</b> — 명령 <<< \"문자열\". 권한 문제: <b>sudo echo 'x' > /etc/파일</b>은 실패해요. 리다이렉트는 sudo가 아니라 내 쉘이 처리하기 때문이에요. 대신 <b>echo 'x' | sudo tee /etc/파일</b>(추가는 tee -a)을 써요(4장). 파이프(|)는 파일 대신 <b>다른 명령의 stdin</b>으로 출력을 연결하는 것으로, 리다이렉트와 함께 리눅스 텍스트 처리의 핵심이에요(4장).",
    ],
    points: [
      "<b>0 stdin · 1 stdout · 2 stderr</b>",
      "<b>></b> 덮어쓰기 · <b>>></b> 추가 · <b><</b> 입력",
      "<b>2></b> 오류만, <b>> f 2>&1</b> 또는 <b>&> f</b> 둘 다 (순서 주의)",
      "<b>/dev/null</b>로 버리기, <b><<EOF</b> here document",
      "sudo에는 <b>| sudo tee</b>, 같은 파일 읽고 쓰기 금지",
    ],
    practice: [
      { tag: "Django", text: "cron에서 python manage.py clearsessions >> /var/log/app/cron.log 2>&1처럼 stdout과 stderr를 모두 로그 파일에 추가하세요. 2>&1을 빠뜨리면 정작 중요한 오류(트레이스백)가 로그에 남지 않아요." },
      { tag: "실무", text: "PostgreSQL 덤프를 복원할 때 psql mydb < dump.sql > restore.log 2>&1로 실행해 두면 화면이 끊겨도 나중에 restore.log에서 오류 줄을 grep ERROR로 찾을 수 있어요." },
    ],
    tables: [{
      title: "리다이렉트 정리",
      head: ["문법", "의미"],
      rows: [
        ["cmd > f", "stdout → f (덮어쓰기)"],
        ["cmd >> f", "stdout → f (추가)"],
        ["cmd 2> f", "stderr → f"],
        ["cmd > f 2>&1 · cmd &> f", "stdout + stderr → f"],
        ["cmd < f", "f → stdin"],
        ["cmd > /dev/null 2>&1", "모든 출력 버리기"],
      ],
    }],
    terms: [
      ["리다이렉트", "명령의 입출력을 파일 등으로 바꾸는 쉘 기능"],
      ["파일 디스크립터", "프로세스가 열린 파일을 가리키는 번호 (0·1·2)"],
      ["stderr", "오류 메시지용 표준 오류 출력 (fd 2)"],
      ["/dev/null", "쓰면 사라지는 특수 장치 파일"],
      ["here document", "<<EOF ... EOF로 여러 줄을 입력으로 주는 문법"],
    ],
  },

  /* ---------- 2-5 슈퍼유저 ---------- */
  {
    id: "super-user", file: "ch2/05-super-user.html",
    title: "슈퍼유저 (root와 sudo)",
    summary: "root(UID 0)는 모든 권한을 가진 관리자다. 평소에는 일반 사용자로 일하고, 필요한 명령만 sudo로 root 권한을 빌려 실행하며 그 기록을 남긴다",
    analogy: {
      icon: "🗝️", title: "마스터키 대여",
      text: [
        "건물 <b>마스터키(root)</b>를 늘 들고 다니면 실수 한 번에 모든 문이 열려요. 그래서 평소엔 <b>내 방 열쇠</b>만 들고 다녀요.",
        "필요할 때만 관리실에 <b>신분 확인</b>을 하고 마스터키를 잠깐 빌려요(<b>sudo</b>). 누가 언제 빌렸는지 <b>장부</b>에 남아요.",
      ],
    },
    scene: {
      nodes: [
        { id: "u", kind: "box", label: "일반 사용자 ubuntu ($)", x: 30, y: 140, w: 220, h: 56, color: "blue" },
        { id: "sudo", kind: "box", label: "sudo 명령", x: 300, y: 140, w: 150, h: 56, color: "orange" },
        { id: "rules", kind: "box", label: "/etc/sudoers · sudo 그룹 확인", x: 300, y: 40, w: 250, h: 44, color: "purple" },
        { id: "root", kind: "box", label: "root (UID 0, #)", x: 560, y: 140, w: 210, h: 56, color: "red" },
        { id: "log", kind: "box", label: "기록: auth.log · journal", x: 300, y: 250, w: 250, h: 44, color: "green", hidden: true },
        { id: "su", kind: "box", label: "sudo -i · su - (root 쉘)", x: 580, y: 40, w: 190, h: 44, color: "red", hidden: true },
      ],
      links: [{ from: "u", to: "sudo" }, { from: "sudo", to: "root" }, { from: "rules", to: "sudo", dashed: true }],
    },
    steps: [
      { title: "root", text: "<b>root</b>(UID 0)는 권한 검사를 거의 받지 않는 관리자예요. 프롬프트가 <b>#</b>이면 root, <b>$</b>면 일반 사용자예요.",
        do: [{ hl: "root u" }] },
      { title: "sudo", text: "<b>sudo 명령</b>은 그 명령 하나만 root 권한으로 실행해요. <b>내 비밀번호</b>로 확인하고, 잠시 동안 기억해요.",
        do: [{ move: { path: "u sudo root", label: "sudo apt update", color: "orange" } }] },
      { title: "허가 규칙", text: "누가 무엇을 sudo할 수 있는지는 <b>/etc/sudoers</b>(visudo로 편집)와 <b>sudo·wheel 그룹</b>으로 정해요.",
        do: [{ hl: "rules" }] },
      { title: "기록", text: "sudo 실행은 <b>/var/log/auth.log</b>(또는 secure)와 journal에 기록돼요. 누가 무엇을 했는지 추적할 수 있어요.",
        do: [{ show: "log" }, { hl: "log" }] },
      { title: "root 쉘", text: "<b>sudo -i</b>나 <b>su -</b>로 root 쉘에 들어갈 수 있지만, 실수 위험이 크니 꼭 필요할 때만 짧게 쓰고 exit해요.",
        do: [{ show: "su" }, { hl: "su" }] },
    ],
    explain: [
      "<b>root</b>: 리눅스의 슈퍼유저는 <b>UID 0</b>인 사용자(이름은 보통 root)로, 파일 권한 검사를 건너뛰고 시스템의 모든 것을 바꿀 수 있어요 — 다른 사용자 파일 읽기·수정, 패키지 설치, 1024 미만 포트 바인딩, 커널 설정 변경 등. 그만큼 <b>rm -rf 한 줄이 시스템 전체를 지울 수 있어</b>, 평소에는 일반 사용자로 일하고 필요한 순간만 권한을 올리는 <b>최소 권한 원칙</b>을 따라요. 프롬프트 끝의 <b>#</b>(root)과 <b>$</b>(일반), <b>id</b>·<b>whoami</b>로 현재 사용자를 확인해요. Ubuntu와 클라우드 이미지는 root 비밀번호 로그인을 잠가 두고 sudo만 쓰게 설정돼 있어요.",
      "<b>sudo</b>: sudo 명령은 /etc/sudoers 규칙에 따라 <b>그 명령 하나만</b> 다른 사용자(기본 root) 권한으로 실행해요. 인증은 <b>root가 아니라 내 비밀번호</b>로 하고, 기본 약 15분간 기억해요(sudo -k로 즉시 만료). 허가는 보통 <b>그룹</b>으로 줘요 — Ubuntu는 <b>sudo</b> 그룹, RHEL 계열은 <b>wheel</b> 그룹(usermod -aG sudo 사용자, 8장). 세부 규칙은 <b>visudo</b>로 /etc/sudoers 또는 /etc/sudoers.d/ 파일에 작성 — 예: deploy ALL=(root) NOPASSWD: /usr/bin/systemctl restart app(특정 명령만 비밀번호 없이). sudo -l로 내가 허가받은 것을 확인해요. 모든 실행은 <b>auth.log/secure·journal</b>에 기록돼 감사(audit)가 가능해요.",
      "<b>root 쉘과 주의점</b>: <b>sudo -i</b>(root 로그인 쉘), <b>sudo -s</b>(현재 환경의 root 쉘), <b>su -</b>(root 비밀번호로 전환, sudo 없는 환경), <b>sudo -u 사용자 명령</b>(다른 일반 사용자로 실행 — sudo -u postgres psql). 주의할 점: (1) <b>sudo cd</b>는 의미 없음(cd는 쉘 내장), (2) <b>sudo echo > 파일</b>은 리다이렉트가 내 권한이라 실패 → | sudo tee, (3) sudo의 PATH(secure_path)와 환경 변수는 정리된 값이라 내 쉘과 다를 수 있음(sudo -E는 신중히), (4) <b>sudo pip install</b>처럼 시스템 디렉터리를 오염시키는 습관은 피하고 venv를 쓸 것, (5) root로 만든 파일은 root 소유가 되어 나중에 일반 사용자 앱이 못 쓰는 문제가 생김(chown으로 정리).",
    ],
    points: [
      "<b>root = UID 0</b>, 권한 검사 없음, 프롬프트 <b>#</b>",
      "<b>sudo</b> = 명령 하나만 root로, <b>내 비밀번호</b>로 인증",
      "허가: <b>sudo·wheel 그룹</b>, <b>visudo</b>로 sudoers 편집",
      "실행 기록은 <b>auth.log · journal</b>, <b>sudo -l</b>로 권한 확인",
      "<b>sudo -i · su -</b>는 짧게, <b>sudo -u</b>로 다른 사용자",
    ],
    practice: [
      { tag: "Django", text: "배포용 사용자에게 sudo 전체 권한을 주지 말고, /etc/sudoers.d/deploy에 deploy ALL=(root) NOPASSWD: /usr/bin/systemctl restart gunicorn처럼 필요한 명령만 허가하세요. CI가 이 사용자로 접속해도 할 수 있는 일이 재시작뿐이에요." },
      { tag: "AWS", text: "EC2 Ubuntu 이미지의 ubuntu 사용자(Amazon Linux는 ec2-user)는 비밀번호 없이 sudo가 되는 설정이에요. 키가 유출되면 곧 root 권한 유출이니, 팀원별 사용자와 SSM Session Manager로 접속을 관리하고 기본 사용자 키는 엄격히 보관하세요." },
    ],
    tables: [{
      title: "권한 올리는 방법",
      head: ["명령", "동작", "인증"],
      rows: [
        ["sudo 명령", "명령 하나를 root로", "내 비밀번호"],
        ["sudo -u 사용자 명령", "다른 사용자로 실행", "내 비밀번호"],
        ["sudo -i", "root 로그인 쉘", "내 비밀번호"],
        ["su -", "root로 전환", "root 비밀번호"],
        ["sudo -l", "내 sudo 권한 보기", "-"],
      ],
    }],
    terms: [
      ["root", "UID 0인 리눅스 슈퍼유저"],
      ["sudo", "허가된 명령을 다른 사용자(기본 root) 권한으로 실행하는 도구"],
      ["sudoers", "sudo 허가 규칙을 담은 파일 (/etc/sudoers)"],
      ["wheel 그룹", "RHEL 계열에서 sudo가 허가된 관리자 그룹"],
      ["최소 권한 원칙", "필요한 만큼의 권한만, 필요한 동안만 주는 원칙"],
    ],
  },
];
