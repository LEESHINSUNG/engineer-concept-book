/* 챕터 4. 텍스트 처리 ① */
window.BOOK.chapters.find((c) => c.id === "ch4").concepts = [
  /* ---------- 4-1 텍스트 처리 개요 ---------- */
  {
    id: "text-processing", file: "ch4/01-text-processing.html",
    title: "리눅스 텍스트 처리",
    summary: "리눅스 설정·로그·명령 출력은 대부분 줄 단위 텍스트다. 한 가지 일만 잘하는 작은 도구들을 파이프로 이어 필터링·자르기·정렬·집계를 한다",
    analogy: {
      icon: "🏭", title: "공장 컨베이어 벨트",
      text: [
        "공장에서는 한 사람이 다 만들지 않고 <b>컨베이어 벨트</b> 위로 물건이 흘러가며 각 작업자가 <b>한 가지 공정</b>씩 처리해요.",
        "리눅스 텍스트 처리도 같아요. grep이 <b>고르고</b>, cut이 <b>자르고</b>, sort가 <b>정렬하고</b>, uniq -c가 <b>세요</b>. 벨트는 파이프(|)예요.",
      ],
    },
    scene: {
      nodes: [
        { id: "log", kind: "box", label: "access.log", x: 20, y: 140, w: 120, h: 50, color: "blue" },
        { id: "g", kind: "box", label: "grep ' 500 '", x: 170, y: 140, w: 120, h: 50, color: "red" },
        { id: "c", kind: "box", label: "cut -d' ' -f1", x: 320, y: 140, w: 130, h: 50, color: "orange" },
        { id: "s", kind: "box", label: "sort", x: 480, y: 140, w: 80, h: 50, color: "green" },
        { id: "u", kind: "box", label: "uniq -c", x: 590, y: 140, w: 80, h: 50, color: "purple" },
        { id: "h", kind: "box", label: "head", x: 700, y: 140, w: 80, h: 50, color: "blue" },
        { id: "res", kind: "box", label: "결과: IP별 500 오류 횟수", x: 470, y: 250, w: 310, h: 44, color: "green", hidden: true },
        { id: "phil", kind: "box", label: "유닉스 철학: 한 가지 일을 잘하는 도구 + 텍스트 스트림", x: 20, y: 40, w: 760, h: 44, color: "purple", hidden: true },
      ],
      links: [{ from: "log", to: "g" }, { from: "g", to: "c" }, { from: "c", to: "s" }, { from: "s", to: "u" }, { from: "u", to: "h" }],
    },
    steps: [
      { title: "모든 게 텍스트", text: "로그, 설정, /proc 정보, 명령 출력이 대부분 <b>줄 단위 텍스트</b>라서 같은 도구로 다룰 수 있어요.",
        do: [{ hl: "log" }] },
      { title: "유닉스 철학", text: "<b>한 가지 일을 잘하는 작은 도구</b>를 만들고, 텍스트 스트림으로 <b>조합</b>한다는 원칙이에요.",
        do: [{ show: "phil" }, { hl: "phil" }] },
      { title: "파이프라인", text: "앞 명령의 출력이 <b>파이프(|)</b>를 타고 다음 명령의 입력이 돼요.",
        do: [{ move: { path: "log g c s u h", label: "줄 흐름", color: "blue" } }] },
      { title: "단계별 역할", text: "<b>grep</b> 고르기 → <b>cut</b> 열 자르기 → <b>sort</b> 정렬 → <b>uniq -c</b> 세기 → <b>head</b> 상위만.",
        do: [{ hl: "g c s u h" }] },
      { title: "결과", text: "임시 파일도, 프로그램 작성도 없이 <b>한 줄로</b> 'IP별 500 오류 횟수'를 얻었어요.",
        do: [{ show: "res" }, { hl: "res" }] },
    ],
    explain: [
      "<b>왜 텍스트 처리인가</b>: 리눅스 시스템의 정보는 대부분 <b>사람이 읽을 수 있는 줄 단위 텍스트</b>예요 — /etc의 설정 파일, /var/log의 로그, /proc의 시스템 정보, ps·df·ss 같은 명령의 출력. 그래서 '텍스트를 고르고, 자르고, 바꾸고, 정렬하고, 세는' 능력만 있으면 서버의 거의 모든 정보를 원하는 형태로 뽑을 수 있어요. 로그에서 오류 찾기, 접속 IP 순위, 설정값 일괄 수정, CSV 집계 같은 일상 업무를 스크립트 언어 없이 한 줄로 해결해요.",
      "<b>유닉스 철학과 필터</b>: '한 가지 일을 잘하는 프로그램을 만들고, 함께 동작하게 하며, 텍스트 스트림을 보편적 인터페이스로 쓴다'는 유닉스 철학에 따라, 텍스트 도구 대부분은 <b>필터</b>로 동작해요 — 파일 인수가 있으면 파일을, 없으면 <b>표준 입력</b>을 읽고, 결과를 <b>표준 출력</b>으로 내보내요(4-2). 그래서 <b>파이프(|)</b>로 자유롭게 이어 붙일 수 있어요(4-3). 이 장의 도구: 보기 — cat, head, tail, less / 자르기·붙이기 — cut, paste / 정렬·중복 — sort, uniq / 저장 — tee. 다음 장: 검색 grep, 가공 awk, 문자 변환 tr, 세기 wc·nl, 탭 expand·unexpand, 결합·분할 join·split.",
      "<b>실전 요령</b>: (1) 파이프라인은 <b>한 단계씩 늘려 가며</b> 중간 결과를 확인(끝에 | head를 붙여 일부만 보기), (2) 큰 파일은 먼저 grep으로 줄을 줄인 뒤 무거운 처리를, (3) 정렬·비교 결과가 이상하면 <b>로캘</b>을 의심 — LC_ALL=C sort가 빠르고 예측 가능해요, (4) 구분자가 공백 여러 개인 출력은 cut보다 awk가 다루기 쉬워요(5장), (5) JSON은 jq, CSV의 따옴표·쉼표 처리는 전용 도구(csvkit, mlr)나 Python이 안전해요. 복잡해지면 미련 없이 스크립트 언어로 넘어가는 판단도 중요해요.",
    ],
    points: [
      "로그·설정·/proc·명령 출력 = <b>줄 단위 텍스트</b>",
      "<b>유닉스 철학</b>: 작은 도구 + 텍스트 스트림 조합",
      "도구는 <b>필터</b>: stdin → 처리 → stdout",
      "<b>grep → cut → sort → uniq -c → head</b> 같은 파이프라인",
      "한 단계씩 확인, <b>LC_ALL=C</b>, JSON은 <b>jq</b>",
    ],
    practice: [
      { tag: "Django", text: "gunicorn·nginx 로그에서 느린 URL을 찾을 때 Python 스크립트를 짜기 전에, grep과 awk·sort·uniq -c 파이프라인으로 먼저 대략적인 순위를 보세요. 대부분의 '어디가 문제지?'는 한 줄 명령으로 답이 나와요." },
      { tag: "AWS", text: "aws CLI의 출력은 --output text나 --query(JMESPath)로 줄 단위 텍스트로 만든 뒤 sort·uniq·wc로 집계하면 편해요. JSON 그대로 다룰 땐 jq를 쓰세요." },
    ],
    tables: [{
      title: "텍스트 도구 지도",
      head: ["하는 일", "도구", "챕터"],
      rows: [
        ["보기", "cat · less · head · tail", "4장"],
        ["자르기 · 붙이기", "cut · paste", "4장"],
        ["정렬 · 중복 · 저장", "sort · uniq · tee", "4장"],
        ["검색 · 가공", "grep · awk", "5장"],
        ["변환 · 세기 · 분할", "tr · wc · nl · split · join", "5장"],
      ],
    }],
    terms: [
      ["필터", "표준 입력을 읽어 가공한 결과를 표준 출력으로 내는 프로그램"],
      ["파이프라인", "파이프로 이어진 여러 명령의 연결"],
      ["유닉스 철학", "작은 도구를 텍스트 스트림으로 조합한다는 설계 원칙"],
      ["로캘", "정렬 순서·문자 인코딩 등을 정하는 언어 환경 설정"],
    ],
  },

  /* ---------- 4-2 표준 스트림 ---------- */
  {
    id: "streams", file: "ch4/02-streams.html",
    title: "stdin · stdout · stderr",
    summary: "모든 프로세스는 표준 입력(0)·표준 출력(1)·표준 오류(2) 세 스트림을 가진다. 결과는 stdout, 진단 메시지는 stderr로 나누어 파이프와 로그를 깔끔하게 유지한다",
    analogy: {
      icon: "🍽️", title: "주방의 세 창구",
      text: [
        "주방에는 <b>주문이 들어오는 창구(stdin)</b>, <b>완성된 요리가 나가는 창구(stdout)</b>, <b>문제를 알리는 벨(stderr)</b>이 따로 있어요.",
        "요리 창구에 '재료 부족!' 쪽지가 섞여 나가면 손님 접시가 엉망이 되죠. 그래서 문제는 <b>벨로 따로</b> 알려요.",
      ],
    },
    scene: {
      nodes: [
        { id: "kb", kind: "box", label: "키보드 · 파일 · 앞 명령", x: 20, y: 140, w: 200, h: 50, color: "blue" },
        { id: "p", kind: "box", label: "프로세스", x: 300, y: 130, w: 160, h: 70, color: "green" },
        { id: "o", kind: "box", label: "1 stdout: 결과 데이터", x: 540, y: 60, w: 230, h: 50, color: "orange" },
        { id: "e", kind: "box", label: "2 stderr: 오류·진단", x: 540, y: 200, w: 230, h: 50, color: "red" },
        { id: "pipe", kind: "box", label: "파이프는 stdout만 넘김", x: 540, y: 0, w: 230, h: 40, color: "purple", hidden: true },
        { id: "ex", kind: "box", label: "종료 코드 $? (0 성공)", x: 300, y: 270, w: 220, h: 44, color: "blue", hidden: true },
        { id: "fd", kind: "box", label: "/proc/PID/fd/0 1 2", x: 30, y: 270, w: 220, h: 44, color: "purple", hidden: true },
      ],
      links: [{ from: "kb", to: "p" }, { from: "p", to: "o" }, { from: "p", to: "e" }],
    },
    steps: [
      { title: "세 스트림", text: "프로세스는 시작할 때 <b>fd 0(stdin), 1(stdout), 2(stderr)</b>을 물려받아요. 터미널에서는 셋 다 화면·키보드예요.",
        do: [{ show: "fd" }, { hl: "kb o e" }] },
      { title: "stdin", text: "입력은 키보드, <b>< 파일</b>, 또는 <b>앞 명령의 출력</b>(파이프)에서 와요. 키보드 입력의 끝은 <b>Ctrl+D</b>예요.",
        do: [{ move: { path: "kb p", label: "입력", color: "blue" } }] },
      { title: "stdout과 stderr", text: "결과 데이터는 <b>stdout</b>, 오류·경고·진행 메시지는 <b>stderr</b>로 나가요. 둘 다 화면에 보이지만 <b>다른 통로</b>예요.",
        do: [{ move: [{ path: "p o", label: "데이터", color: "orange" }, { path: "p e", label: "오류", color: "red", delay: 300 }] }] },
      { title: "파이프와 stderr", text: "<b>|</b>는 stdout만 다음 명령에 넘겨요. 그래서 오류 메시지는 파이프를 타지 않고 화면에 그대로 보여요. 같이 넘기려면 <b>2>&1 |</b> 또는 <b>|&</b>.",
        do: [{ show: "pipe" }, { hl: "pipe e" }] },
      { title: "종료 코드", text: "스트림과 별개로 프로세스는 <b>종료 코드</b>를 남겨요. <b>echo $?</b>로 확인, 0이면 성공이에요.",
        do: [{ show: "ex" }, { hl: "ex" }] },
    ],
    explain: [
      "<b>표준 스트림</b>: 유닉스 프로세스는 생성될 때 부모(대개 쉘)로부터 세 개의 열린 파일 디스크립터를 물려받아요 — <b>0 = stdin</b>(표준 입력), <b>1 = stdout</b>(표준 출력), <b>2 = stderr</b>(표준 오류). 대화형 쉘에서는 셋 다 터미널 장치(/dev/pts/N)에 연결돼 있고, ls -l /proc/$$/fd로 직접 확인할 수 있어요. 프로그램은 '어디로 가는지' 신경 쓰지 않고 fd 1에 결과를, fd 2에 진단을 쓰기만 하면, 쉘이 리다이렉트(2장)와 파이프(4-3)로 연결을 바꿔 줘요. 이 단순한 약속 덕분에 서로 모르는 프로그램끼리 조합이 가능해요.",
      "<b>왜 stdout과 stderr를 나누나</b>: 결과 데이터와 오류 메시지가 같은 통로로 섞이면 다음 명령이 오류 문장까지 데이터로 처리해 버려요. 분리해 두면 <b>데이터는 파이프·파일로, 오류는 화면·로그로</b> 따로 보낼 수 있어요. 예: find / -name '*.conf' 2>/dev/null | grep nginx — 'Permission denied' 메시지는 버리고 결과만 넘김. 또 stdout은 터미널이 아닐 때 <b>버퍼링</b>되고(성능), stderr는 즉시 출력되는 경우가 많아서 둘을 같은 파일에 쓰면 순서가 뒤섞여 보일 수 있어요(python -u, stdbuf -oL로 조정). 직접 스크립트를 쓸 때도 오류는 echo '오류' >&2로 stderr에 쓰는 것이 관례예요.",
      "<b>종료 코드와 함께 보기</b>: 스트림이 '무엇을 출력했는가'라면 <b>종료 코드</b>는 '성공했는가'예요. 0은 성공, 1~255는 실패(의미는 프로그램마다 — grep은 1 = 못 찾음, 2 = 오류), 128+N은 시그널 N으로 종료(130 = Ctrl+C, 137 = SIGKILL, 7장). $?는 직전 명령의 코드이고, 파이프라인에서는 <b>마지막 명령의 코드</b>만 남기 때문에 중간 실패를 잡으려면 <b>set -o pipefail</b>을 써요(15장). 컨테이너와 systemd 환경에서는 앱이 <b>stdout·stderr로 로그를 쓰기만 하면</b> 런타임이 수집(docker logs, journalctl)하는 방식이 표준이에요.",
    ],
    points: [
      "<b>0 stdin · 1 stdout · 2 stderr</b>, 부모에게서 물려받음",
      "결과는 <b>stdout</b>, 오류·진단은 <b>stderr</b>",
      "<b>|</b>는 stdout만 전달, 같이 넘기려면 <b>2>&1 | · |&</b>",
      "직접 쓸 땐 <b>echo '오류' >&2</b>, 버퍼링 차이 주의",
      "<b>$?</b> 종료 코드, 파이프는 <b>pipefail</b>",
    ],
    practice: [
      { tag: "Django", text: "컨테이너나 systemd로 Django를 돌릴 땐 로그를 파일에 쓰지 말고 LOGGING 설정에서 StreamHandler로 stdout·stderr에 내보내세요. docker logs·journalctl·CloudWatch가 그대로 수집해요. Python 출력이 늦게 보이면 PYTHONUNBUFFERED=1을 설정하세요." },
      { tag: "실무", text: "cron 스크립트에서 오류만 메일로 받고 싶다면 정상 출력은 >/dev/null로 버리고 stderr는 그대로 두세요. cron은 출력이 있을 때만 메일을 보내므로 오류가 났을 때만 알림이 와요." },
    ],
    tables: [{
      title: "표준 스트림",
      head: ["fd", "이름", "기본 연결", "용도"],
      rows: [
        ["0", "stdin", "키보드", "입력 데이터"],
        ["1", "stdout", "화면", "결과 데이터 (파이프로 전달)"],
        ["2", "stderr", "화면", "오류 · 경고 · 진행 메시지"],
      ],
    }],
    terms: [
      ["stdin", "표준 입력, 파일 디스크립터 0"],
      ["stdout", "표준 출력, 파일 디스크립터 1"],
      ["stderr", "표준 오류, 파일 디스크립터 2"],
      ["버퍼링", "출력을 모아 두었다가 한꺼번에 내보내는 동작"],
      ["pipefail", "파이프라인 중간 명령의 실패도 반영하는 bash 옵션"],
    ],
  },

  /* ---------- 4-3 파이프와 tee ---------- */
  {
    id: "pipe-tee", file: "ch4/03-pipe-tee.html",
    title: "파이프와 tee",
    summary: "파이프(|)는 앞 명령의 stdout을 뒤 명령의 stdin으로 직접 연결한다. tee는 흐름을 그대로 넘기면서 파일에도 복사해 저장한다",
    analogy: {
      icon: "🚿", title: "수도관과 T자 분기관",
      text: [
        "<b>파이프</b>는 앞 기계의 배출구를 다음 기계의 투입구에 <b>직접 이은 관</b>이에요. 중간 물통(임시 파일)이 필요 없어요.",
        "<b>tee</b>는 관 중간의 <b>T자 분기관</b>이에요. 물은 계속 다음으로 흐르면서, 한쪽 갈래로 물통에도 받아 둬요.",
      ],
    },
    scene: {
      nodes: [
        { id: "a", kind: "box", label: "journalctl -u app", x: 20, y: 120, w: 190, h: 50, color: "blue" },
        { id: "b", kind: "box", label: "grep ERROR", x: 270, y: 120, w: 150, h: 50, color: "red" },
        { id: "t", kind: "box", label: "tee errors.txt", x: 480, y: 120, w: 150, h: 50, color: "purple", hidden: true },
        { id: "c", kind: "box", label: "wc -l", x: 680, y: 120, w: 100, h: 50, color: "green" },
        { id: "f", kind: "box", label: "errors.txt (사본 저장)", x: 450, y: 230, w: 210, h: 44, color: "orange", hidden: true },
        { id: "k", kind: "box", label: "커널 버퍼 · 동시 실행", x: 230, y: 30, w: 230, h: 44, color: "blue", hidden: true },
        { id: "su", kind: "box", label: "echo x | sudo tee -a /etc/f", x: 20, y: 230, w: 300, h: 44, color: "red", hidden: true },
      ],
      links: [{ from: "a", to: "b" }, { id: "bc", from: "b", to: "c" }, { id: "bt", from: "b", to: "t", hidden: true }, { id: "tc", from: "t", to: "c", hidden: true }, { id: "tf", from: "t", to: "f", hidden: true }],
    },
    steps: [
      { title: "파이프", text: "<b>A | B</b>는 A의 stdout을 B의 stdin에 연결해요. 임시 파일 없이 데이터가 바로 흘러가요.",
        do: [{ move: { path: "a b c", label: "줄들", color: "blue" } }] },
      { title: "동시 실행", text: "파이프의 명령들은 <b>동시에 실행</b>돼요. 커널의 작은 버퍼를 사이에 두고 앞이 쓰는 만큼 뒤가 읽어요.",
        do: [{ show: "k" }, { hl: "k" }] },
      { title: "tee", text: "<b>tee 파일</b>은 받은 입력을 <b>stdout으로 그대로 넘기면서</b> 파일에도 써요. 중간 결과를 남길 때 좋아요.",
        do: [{ hide: "bc" }, { show: "t bt tc tf f" }, { move: [{ path: "b t c", label: "계속", color: "purple" }, { path: "t f", label: "사본", color: "orange", delay: 300 }] }] },
      { title: "sudo와 tee", text: "<b>sudo echo > /etc/f</b>는 실패하지만 <b>echo | sudo tee /etc/f</b>는 돼요. 파일 쓰기를 sudo로 실행된 tee가 하니까요. 추가는 <b>tee -a</b>.",
        do: [{ show: "su" }, { hl: "su" }] },
      { title: "오류도 함께", text: "기본 파이프는 stdout만 흘러요. 빌드 로그 전체를 남기려면 <b>make 2>&1 | tee build.log</b>.",
        do: [{ hl: "a b" }] },
    ],
    explain: [
      "<b>파이프(|)</b>: A | B는 쉘이 <b>익명 파이프</b>(커널 안의 작은 버퍼, 보통 64KB)를 만들어 A의 stdout을 쓰기 쪽에, B의 stdin을 읽기 쪽에 연결하고 두 프로세스를 <b>동시에</b> 실행하는 거예요. 버퍼가 차면 A가 기다리고, 비면 B가 기다리는 방식으로 흐름이 조절돼서, 몇 GB짜리 로그도 메모리나 임시 파일 없이 처리돼요. 뒤 명령이 먼저 끝나면(head처럼) 앞 명령은 SIGPIPE로 조용히 종료돼요. 파이프는 <b>stdout만</b> 연결하므로 stderr까지 넘기려면 A 2>&1 | B(bash는 A |& B)예요. 파이프 안의 각 명령은 서브쉘에서 실행돼서, cmd | while read x; do 변수=...; done 안에서 바꾼 변수는 루프 밖에서 사라져요(15장).",
      "<b>tee</b>: 이름은 배관의 T자 이음에서 왔어요. stdin을 읽어 <b>stdout으로 그대로 내보내면서 동시에 지정한 파일(들)에도</b> 써요. 용도: (1) 파이프라인 중간 결과를 파일로 남기며 계속 처리 — grep ERROR app.log | tee errors.txt | wc -l, (2) 긴 작업의 출력을 화면으로 보면서 로그로도 저장 — ./deploy.sh 2>&1 | tee deploy.log, (3) <b>root 권한으로 파일 쓰기</b> — echo 'vm.swappiness=10' | sudo tee /etc/sysctl.d/99-swap.conf(덮어쓰기), sudo tee -a(추가). 화면 출력이 필요 없으면 뒤에 > /dev/null을 붙여요. 여러 파일에 동시에 쓰거나(tee a b), 프로세스 치환과 함께 tee >(gzip > a.gz) 같은 응용도 가능해요.",
      "<b>이름 있는 파이프와 응용</b>: | 는 같은 쉘 줄 안의 명령만 연결하지만, <b>mkfifo</b>로 만든 <b>이름 있는 파이프(FIFO)</b>는 파일 시스템에 이름이 있어 서로 관계없는 프로세스끼리 연결할 수 있어요(ls -l에 p로 표시). bash의 <b>프로세스 치환</b> <(명령)은 명령 출력을 파일처럼 넘겨요 — diff <(sort a) <(sort b). 파이프라인의 성공 여부는 마지막 명령만 반영되니 스크립트에서는 set -o pipefail을, 각 명령 코드는 ${PIPESTATUS[@]}로 봐요. 진행 상황이 궁금한 큰 데이터 흐름엔 pv(pipe viewer)를 끼우면 속도와 남은 시간이 보여요.",
    ],
    points: [
      "<b>A | B</b>: A의 stdout → B의 stdin, <b>동시 실행</b>, 임시 파일 불필요",
      "stdout만 전달, 오류까지는 <b>2>&1 | · |&</b>",
      "<b>tee 파일</b>: 흐름은 계속 + 파일에 사본, <b>-a</b> 추가",
      "root 파일 쓰기는 <b>| sudo tee</b>",
      "<b>mkfifo</b> 이름 있는 파이프, <b><(명령)</b> 프로세스 치환",
    ],
    practice: [
      { tag: "Django", text: "운영 서버에서 마이그레이션을 실행할 땐 python manage.py migrate 2>&1 | tee migrate-$(date +%F-%H%M).log로 화면을 보면서 기록도 남기세요. SSH가 끊기거나 나중에 원인을 찾을 때 로그가 큰 도움이 돼요(장시간 작업은 tmux 안에서)." },
      { tag: "실무", text: "두 서버의 설치 패키지 차이를 볼 때 diff <(ssh a 'dpkg -l | sort') <(ssh b 'dpkg -l | sort')처럼 프로세스 치환을 쓰면 임시 파일 없이 바로 비교돼요." },
    ],
    tables: [{
      title: "파이프 관련 문법",
      head: ["문법", "의미"],
      rows: [
        ["A | B", "A의 stdout → B의 stdin"],
        ["A 2>&1 | B · A |& B", "stdout + stderr → B"],
        ["A | tee f | B", "중간 결과를 f에도 저장"],
        ["A | sudo tee f", "root 권한으로 f에 쓰기"],
        ["diff <(A) <(B)", "명령 출력을 파일처럼 비교"],
      ],
    }],
    terms: [
      ["파이프", "앞 명령의 stdout을 뒤 명령의 stdin에 잇는 연결"],
      ["tee", "입력을 stdout과 파일에 동시에 쓰는 명령"],
      ["SIGPIPE", "읽는 쪽이 사라진 파이프에 쓸 때 받는 시그널"],
      ["FIFO", "mkfifo로 만드는 이름 있는 파이프"],
      ["프로세스 치환", "<(명령)으로 명령 출력을 파일처럼 넘기는 bash 기능"],
    ],
  },

  /* ---------- 4-4 head와 tail ---------- */
  {
    id: "head-tail", file: "ch4/04-head-tail.html",
    title: "head와 tail",
    summary: "head는 파일의 앞부분, tail은 뒷부분을 보여 준다. tail -f는 파일에 새로 추가되는 줄을 실시간으로 따라가며 보여 줘 로그 모니터링의 기본 도구다",
    analogy: {
      icon: "📜", title: "두루마리의 처음과 끝",
      text: [
        "긴 두루마리 전체를 펼치지 않고 <b>처음 몇 줄(head)</b>이나 <b>마지막 몇 줄(tail)</b>만 펼쳐 볼 수 있어요.",
        "<b>tail -f</b>는 누군가 계속 글을 덧붙이는 두루마리의 <b>끝을 지켜보는 것</b>이에요. 새 줄이 생기면 바로 보여요.",
      ],
    },
    scene: {
      nodes: [
        { id: "file", kind: "zone", label: "app.log (10만 줄)", x: 260, y: 20, w: 280, h: 300, color: "blue" },
        { id: "top", kind: "box", label: "1 ~ 10줄", x: 280, y: 60, w: 240, h: 44, color: "green" },
        { id: "mid", kind: "box", label: "… (중간) …", x: 280, y: 150, w: 240, h: 44, color: "blue" },
        { id: "bot", kind: "box", label: "마지막 10줄", x: 280, y: 240, w: 240, h: 44, color: "orange" },
        { id: "h", kind: "box", label: "head -n 10", x: 30, y: 60, w: 180, h: 44, color: "green" },
        { id: "t", kind: "box", label: "tail -n 10", x: 30, y: 240, w: 180, h: 44, color: "orange" },
        { id: "f", kind: "box", label: "tail -F: 새 줄 실시간", x: 590, y: 240, w: 190, h: 44, color: "red", hidden: true },
        { id: "new", kind: "box", label: "+ 새로 쓰인 줄", x: 590, y: 160, w: 190, h: 44, color: "red", hidden: true },
        { id: "range", kind: "box", label: "구간 보기: 101~120줄", x: 560, y: 40, w: 220, h: 70, color: "purple", hidden: true },
      ],
      links: [{ from: "h", to: "top" }, { from: "t", to: "bot" }, { id: "nf", from: "new", to: "f", hidden: true }],
    },
    steps: [
      { title: "head", text: "<b>head</b>는 앞 10줄(기본)을 보여 줘요. <b>-n 20</b>으로 줄 수를, <b>-c 100</b>으로 바이트 수를 정해요.",
        do: [{ move: { path: "h top", label: "head", color: "green" } }] },
      { title: "tail", text: "<b>tail</b>은 마지막 10줄이에요. 로그는 최신 내용이 끝에 있으니 tail을 훨씬 많이 써요.",
        do: [{ move: { path: "t bot", label: "tail", color: "orange" } }] },
      { title: "tail -f", text: "<b>tail -f</b>는 끝에 붙는 새 줄을 <b>계속 보여 줘요</b>. Ctrl+C로 멈춰요. 로그 회전에도 따라가려면 <b>-F</b>.",
        do: [{ show: "new f nf" }, { move: { path: "new f", label: "새 줄", color: "red" } }] },
      { title: "범위 보기", text: "<b>tail -n +101</b>은 101번째 줄부터 끝까지예요. head와 이으면 원하는 구간만 볼 수 있어요.",
        do: [{ show: "range" }, { hl: "range mid" }] },
      { title: "파이프에서", text: "<b>명령 | head</b>는 긴 출력의 앞부분만 확인할 때, <b>| tail -n 1</b>은 마지막 결과만 뽑을 때 써요.",
        do: [{ hl: "h t" }] },
    ],
    explain: [
      "<b>head</b>: 파일(또는 stdin)의 <b>앞부분</b>을 출력해요. 기본 10줄, <b>-n N</b>(N줄), <b>-n -N</b>(마지막 N줄을 뺀 나머지 전부), <b>-c N</b>(N바이트 — 바이너리 파일 앞부분 확인). 여러 파일을 주면 파일 이름 헤더와 함께 각각 보여 줘요(-q로 생략). 용도: CSV의 헤더와 샘플 확인(head -n 5 data.csv), 정렬 결과의 상위 N개(sort | uniq -c | sort -rn | head), 파이프라인을 만들 때 결과를 조금만 보기. head가 필요한 만큼 읽고 끝나면 앞 명령은 SIGPIPE로 멈추므로 큰 데이터에도 빨라요.",
      "<b>tail</b>: <b>끝부분</b>을 출력해요. 기본 10줄, -n N, <b>-n +N</b>(N번째 줄부터 끝까지 — 헤더 건너뛰기: tail -n +2 data.csv), -c N. 가장 중요한 기능은 <b>팔로우</b>: <b>tail -f 파일</b>은 끝까지 출력한 뒤 종료하지 않고 새로 추가되는 줄을 실시간으로 보여 줘요(Ctrl+C로 종료). <b>tail -F</b>(= --follow=name --retry)는 logrotate가 파일을 바꿔치기(이름 변경 후 새 파일 생성)해도 <b>새 파일을 다시 따라가요</b> — 운영 로그에는 -F를 권해요. 여러 파일을 동시에 따라갈 수도 있고(tail -F a.log b.log), --pid=PID로 특정 프로세스가 끝나면 멈출 수 있어요.",
      "<b>응용과 대안</b>: 특정 구간 — sed -n '101,120p' 파일 또는 tail -n +101 파일 | head -n 20. 실시간 필터 — tail -F access.log | grep --line-buffered ' 500 '(grep의 출력 버퍼링을 끄지 않으면 결과가 늦게 보임). systemd 서비스 로그는 파일 대신 <b>journalctl -u 서비스 -f</b>(9장), 컨테이너는 <b>docker logs -f</b>, 쿠버네티스는 kubectl logs -f로 같은 일을 해요. 긴 로그를 위아래로 탐색하려면 <b>less +F 파일</b>(팔로우 모드, Ctrl+C로 멈추고 탐색, F로 재개)이 tail -f보다 편할 때가 많아요.",
    ],
    points: [
      "<b>head</b> 앞 10줄, <b>tail</b> 뒤 10줄, <b>-n N · -c N</b>",
      "<b>tail -n +N</b>: N번째 줄부터 (헤더 건너뛰기)",
      "<b>tail -f</b> 실시간, 로그 회전엔 <b>tail -F</b>",
      "구간: <b>tail -n +101 | head -n 20</b> 또는 sed -n",
      "<b>journalctl -f · docker logs -f · less +F</b>",
    ],
    practice: [
      { tag: "Django", text: "배포 직후에는 터미널 하나에 tail -F /var/log/nginx/error.log, 다른 하나에 journalctl -u gunicorn -f를 띄워 두고 사이트를 눌러 보세요. 500 오류가 나면 트레이스백이 바로 보여요." },
      { tag: "실무", text: "tail -F access.log | grep ' 500 '로 실시간 필터를 걸었는데 아무것도 안 나온다면 grep의 버퍼링 때문일 수 있어요. grep --line-buffered를 쓰세요." },
    ],
    tables: [{
      title: "head · tail 옵션",
      head: ["명령", "결과"],
      rows: [
        ["head -n 5 f", "앞 5줄"],
        ["head -n -5 f", "마지막 5줄을 뺀 전부"],
        ["tail -n 5 f", "마지막 5줄"],
        ["tail -n +2 f", "2번째 줄부터 끝까지"],
        ["tail -F f", "새 줄 실시간 (회전에도 따라감)"],
      ],
    }],
    terms: [
      ["head", "파일의 앞부분을 출력하는 명령"],
      ["tail", "파일의 끝부분을 출력하는 명령"],
      ["tail -f", "파일에 추가되는 줄을 실시간으로 보여 주는 옵션"],
      ["tail -F", "파일이 교체돼도 이름으로 다시 따라가는 팔로우 옵션"],
      ["로그 회전", "로그 파일을 주기적으로 이름 바꿔 보관하고 새로 시작하는 것"],
    ],
  },

  /* ---------- 4-5 cut과 paste ---------- */
  {
    id: "cut-paste", file: "ch4/05-cut-paste.html",
    title: "cut과 paste",
    summary: "cut은 각 줄에서 구분자로 나눈 특정 열(-f)이나 글자 위치(-c)를 잘라 낸다. paste는 여러 파일의 줄을 옆으로 나란히 붙인다",
    analogy: {
      icon: "✂️", title: "표 자르기와 붙이기",
      text: [
        "<b>cut</b>은 인쇄된 표에서 <b>필요한 세로 줄만 가위로 오려 내는 것</b>이에요.",
        "<b>paste</b>는 따로 있는 세로 줄 종이들을 <b>옆으로 나란히 붙여</b> 표 하나로 만드는 거예요.",
      ],
    },
    scene: {
      nodes: [
        { id: "src", kind: "box", label: "ubuntu:x:1000:1000::/home/ubuntu:/bin/bash", x: 20, y: 40, w: 460, h: 46, color: "blue" },
        { id: "f1", kind: "box", label: "-f1 → ubuntu", x: 20, y: 120, w: 140, h: 44, color: "green" },
        { id: "f7", kind: "box", label: "-f7 → /bin/bash", x: 180, y: 120, w: 160, h: 44, color: "orange" },
        { id: "cmd", kind: "box", label: "cut -d: -f1,7 /etc/passwd", x: 520, y: 40, w: 250, h: 46, color: "purple" },
        { id: "c", kind: "box", label: "cut -c1-10 (글자 위치)", x: 360, y: 120, w: 200, h: 44, color: "red", hidden: true },
        { id: "a", kind: "box", label: "names.txt", x: 20, y: 220, w: 140, h: 44, color: "blue", hidden: true },
        { id: "b", kind: "box", label: "emails.txt", x: 20, y: 280, w: 140, h: 40, color: "blue", hidden: true },
        { id: "p", kind: "box", label: "paste -d, names emails → kim,kim@ex.com", x: 240, y: 240, w: 380, h: 50, color: "green", hidden: true },
        { id: "lim", kind: "box", label: "연속 공백 → awk", x: 590, y: 120, w: 180, h: 70, color: "red", hidden: true },
      ],
      links: [{ from: "src", to: "f1" }, { from: "src", to: "f7" }, { id: "la", from: "a", to: "p", hidden: true }, { id: "lb", from: "b", to: "p", hidden: true }],
    },
    steps: [
      { title: "구분자와 필드", text: "<b>cut -d 구분자 -f 번호</b>는 각 줄을 구분자로 나눠 지정한 <b>필드(열)</b>만 출력해요. 기본 구분자는 <b>탭</b>이에요.",
        do: [{ hl: "src cmd" }] },
      { title: "여러 필드", text: "<b>-f1,7</b>(1과 7), <b>-f2-4</b>(2~4), <b>-f3-</b>(3부터 끝)처럼 골라요.",
        do: [{ move: [{ path: "src f1", label: "-f1", color: "green" }, { path: "src f7", label: "-f7", color: "orange", delay: 300 }] }] },
      { title: "글자 위치", text: "<b>-c</b>는 구분자 대신 <b>글자 위치</b>로 잘라요. 고정 폭 형식에 써요. -b는 바이트 단위예요.",
        do: [{ show: "c" }, { hl: "c" }] },
      { title: "cut의 한계", text: "구분자는 <b>한 글자</b>이고, 연속된 공백을 하나로 보지 않아요. ps·df 같은 출력은 <b>awk</b>가 나아요.",
        do: [{ show: "lim" }, { hl: "lim" }] },
      { title: "paste", text: "<b>paste</b>는 파일들의 같은 번째 줄을 <b>옆으로 붙여요</b>(기본 탭). <b>-d,</b>로 구분자, <b>-s</b>로 한 파일을 한 줄로.",
        do: [{ show: "a b p la lb" }, { move: [{ path: "a p", label: "줄", color: "blue" }, { path: "b p", label: "줄", color: "blue", delay: 300 }] }] },
    ],
    explain: [
      "<b>cut</b>: 각 줄에서 일부분을 잘라 출력하는 필터예요. 세 가지 모드 — (1) <b>-f 필드</b> + <b>-d 구분자</b>: 구분자로 나눈 열 선택(기본 구분자는 탭). cut -d: -f1 /etc/passwd(사용자 이름), cut -d, -f2,5 data.csv. (2) <b>-c 범위</b>: 글자 위치(cut -c1-8). (3) -b: 바이트 위치. 범위 표기는 N, N-M, N-(끝까지), -M(처음부터), 쉼표로 여러 개. --complement는 선택의 반대(지정 열을 뺀 나머지), -s는 구분자가 없는 줄을 건너뛰고, --output-delimiter=' '로 출력 구분자를 바꿔요.",
      "<b>cut의 한계</b>: 구분자는 <b>한 글자</b>만 가능하고, 구분자가 연달아 있으면 그 사이를 <b>빈 필드</b>로 셉니다. 그래서 공백 여러 개로 정렬된 ps aux, df -h, ls -l 출력은 cut -d' '로 원하는 열을 얻기 어려워요 — 이런 경우 <b>awk '{print $2}'</b>(공백 여러 개를 하나로 취급, 5장)를 쓰거나 tr -s ' '로 공백을 압축한 뒤 cut해요. CSV에서 값 안에 쉼표가 따옴표로 들어 있으면(\"Seoul, KR\") cut이 잘못 나누므로 전용 도구(csvcut, mlr)나 Python csv 모듈이 안전해요. 열 순서를 바꾸는 것(3열을 1열 앞으로)도 cut은 못 하고 awk가 해요.",
      "<b>paste</b>: 여러 파일의 <b>같은 번째 줄을 옆으로 이어 붙여요</b>(기본 구분자 탭). paste names.txt emails.txt → '이름<탭>이메일'. <b>-d,</b>로 구분자 지정(-d', '처럼 여러 글자면 순환 사용), <b>-s</b>(serial)는 한 파일의 모든 줄을 한 줄로 합쳐요 — seq 5 | paste -sd+ | bc로 합계 계산, cat hosts.txt | paste -sd,로 쉼표 목록 만들기. -를 파일 이름으로 쓰면 stdin이라 ls | paste - - -로 3열 배치도 돼요. 줄 수가 다르면 짧은 쪽은 빈칸이 돼요. 키 값을 기준으로 두 파일을 합치는 건 paste가 아니라 <b>join</b>(5장)이에요.",
    ],
    points: [
      "<b>cut -d 구분자 -f 열</b> (기본 구분자 탭)",
      "<b>-f1,3 · -f2-4 · -f3-</b>, <b>-c</b> 글자 위치, <b>--complement</b>",
      "구분자는 <b>한 글자</b>, 연속 공백 약함 → <b>awk</b> 또는 tr -s",
      "<b>paste</b>: 줄을 옆으로 붙이기, <b>-d</b> 구분자",
      "<b>paste -s</b>: 여러 줄 → 한 줄 (paste -sd,)",
    ],
    practice: [
      { tag: "Django", text: "로그인 쉘이 있는 계정만 확인하려면 cut -d: -f1,7 /etc/passwd | grep -v nologin을 쓰세요. 앱 전용 계정(예: app, www-data)이 로그인 가능한 쉘을 갖고 있다면 보안상 /usr/sbin/nologin으로 바꾸는 게 좋아요." },
      { tag: "AWS", text: "aws ec2 describe-instances --query ... --output text로 인스턴스 ID 목록을 얻은 뒤 | paste -sd' '로 한 줄로 합치면 다른 명령의 인수로 바로 넘길 수 있어요." },
    ],
    tables: [{
      title: "cut · paste 예",
      head: ["명령", "결과"],
      rows: [
        ["cut -d: -f1 /etc/passwd", "사용자 이름 목록"],
        ["cut -d, -f2-3 a.csv", "CSV 2~3열"],
        ["cut -c1-10 f", "각 줄 앞 10글자"],
        ["paste a b", "a와 b를 탭으로 나란히"],
        ["paste -sd, f", "모든 줄을 쉼표로 이어 한 줄로"],
      ],
    }],
    terms: [
      ["필드", "구분자로 나눈 줄의 각 부분 (열)"],
      ["구분자", "필드를 나누는 문자 (탭 · 쉼표 · 콜론 등)"],
      ["cut", "각 줄에서 필드나 글자 위치를 잘라 내는 명령"],
      ["paste", "여러 파일의 줄을 옆으로 이어 붙이는 명령"],
    ],
  },

  /* ---------- 4-6 sort와 uniq ---------- */
  {
    id: "sort-uniq", file: "ch4/06-sort-uniq.html",
    title: "sort와 uniq",
    summary: "sort는 줄을 정렬하고(-n 숫자, -r 역순, -k 열, -h 사람 단위), uniq는 연속된 중복 줄을 합치거나 센다. sort | uniq -c | sort -rn은 빈도 순위의 정석이다",
    analogy: {
      icon: "🗳️", title: "개표",
      text: [
        "투표용지를 세려면 먼저 <b>후보별로 쌓아(sort)</b> 같은 이름이 붙어 있게 한 다음, <b>더미마다 장수를 세요(uniq -c)</b>.",
        "마지막으로 <b>많은 순으로 줄 세우면(sort -rn)</b> 득표 순위가 나와요. uniq는 <b>붙어 있는</b> 같은 것만 셀 수 있어서 정렬이 먼저예요.",
      ],
    },
    scene: {
      nodes: [
        { id: "raw", kind: "box", label: "b · a · c · a · b · a", x: 20, y: 140, w: 170, h: 56, color: "blue" },
        { id: "s", kind: "box", label: "sort → a a a b b c", x: 220, y: 140, w: 170, h: 56, color: "green" },
        { id: "u", kind: "box", label: "uniq -c → 3 a · 2 b · 1 c", x: 420, y: 140, w: 180, h: 56, color: "purple" },
        { id: "r", kind: "box", label: "sort -rn → 순위", x: 630, y: 140, w: 140, h: 56, color: "orange" },
        { id: "warn", kind: "box", label: "정렬 없이 uniq → 붙은 것만 합침", x: 220, y: 40, w: 380, h: 44, color: "red", hidden: true },
        { id: "opt", kind: "box", label: "-n 숫자 · -r 역순 · -k2 열 · -t, 구분자 · -h 1K 2M · -u 중복 제거", x: 20, y: 250, w: 750, h: 44, color: "blue", hidden: true },
      ],
      links: [{ from: "raw", to: "s" }, { from: "s", to: "u" }, { from: "u", to: "r" }],
    },
    steps: [
      { title: "sort", text: "<b>sort</b>는 줄을 사전 순으로 정렬해요. 그러면 <b>같은 줄이 서로 붙어요</b>.",
        do: [{ move: { path: "raw s", label: "sort", color: "green" } }] },
      { title: "uniq -c", text: "<b>uniq</b>는 <b>연속된</b> 같은 줄을 하나로 합치고, <b>-c</b>는 몇 번 나왔는지 앞에 붙여요.",
        do: [{ move: { path: "s u", label: "uniq -c", color: "purple" } }] },
      { title: "순위", text: "<b>sort -rn</b>(숫자 기준 역순)으로 많은 것부터 줄 세우고 head로 상위만 봐요.",
        do: [{ move: { path: "u r", label: "sort -rn", color: "orange" } }] },
      { title: "정렬이 먼저", text: "uniq는 <b>바로 옆 줄과만</b> 비교해요. 정렬하지 않으면 떨어져 있는 중복은 그대로 남아요.",
        do: [{ show: "warn" }, { hl: "warn" }] },
      { title: "sort 옵션", text: "<b>-n</b> 숫자, <b>-r</b> 역순, <b>-k2,2</b> 2열 기준, <b>-t,</b> 구분자, <b>-h</b> 1K·2M 단위, <b>-u</b> 중복 제거, <b>-V</b> 버전 순.",
        do: [{ show: "opt" }, { hl: "opt" }] },
    ],
    explain: [
      "<b>sort</b>: 줄을 정렬해 출력해요(원본 파일은 그대로, 저장은 -o 파일). 기본은 로캘에 따른 <b>문자열 순</b>이라 10이 9보다 앞에 와요 — 숫자는 <b>-n</b>, 'ls -lh·du -h'의 1K·2M·3G는 <b>-h</b>, 버전 번호(1.2.10 > 1.2.9)는 <b>-V</b>. <b>-r</b> 역순, <b>-u</b> 중복 제거(sort | uniq와 같음), <b>-f</b> 대소문자 무시, <b>-k</b> 정렬 키 — -k2,2(2열만), -k3,3n(3열을 숫자로), 여러 키는 -k1,1 -k2,2nr처럼 이어서, <b>-t</b> 구분자(기본은 공백 연속). -s는 안정 정렬, -R은 무작위 섞기. 큰 파일도 임시 파일을 써서 정렬하며, -S 메모리 크기·--parallel로 속도를 조절해요. LC_ALL=C sort는 바이트 순이라 빠르고 환경마다 결과가 같아요.",
      "<b>uniq</b>: <b>인접한</b> 중복 줄을 처리해요 — 기본은 연속된 같은 줄을 한 줄로, <b>-c</b> 각 줄 앞에 횟수, <b>-d</b> 중복된 줄만, <b>-u</b> 한 번만 나온 줄만, <b>-i</b> 대소문자 무시, -f N 앞 N개 필드 무시, -s N 앞 N글자 무시. 핵심은 '바로 앞 줄과만 비교'한다는 점이라 <b>전체 중복을 보려면 먼저 sort</b>해야 해요. 반대로 '연속으로 반복된 줄만 접기'(같은 오류가 백 번 연속 찍힌 로그)가 목적이면 정렬 없이 uniq -c가 딱 맞아요.",
      "<b>빈도 분석의 정석</b>: <b>... | sort | uniq -c | sort -rn | head</b>. 예: 접속 IP 상위 10개 — awk '{print $1}' access.log | sort | uniq -c | sort -rn | head; 가장 많이 요청된 URL; 로그인 실패가 많은 사용자 이름; 쉘 기록에서 많이 쓴 명령. 크기 순 디렉터리 — du -sh /var/* | sort -h. 두 목록 비교는 정렬된 파일에 <b>comm</b>(공통·한쪽에만 있는 줄)이나 sort a b | uniq -d(교집합), sort a b | uniq -u(대칭 차집합)로 해요. 정렬 결과가 기대와 다르면 숫자 옵션(-n·-h) 누락, 앞뒤 공백, 로캘 차이를 먼저 의심해요.",
    ],
    points: [
      "<b>sort</b>: 기본 문자열 순, <b>-n 숫자 · -h 1K 2M · -V 버전</b>",
      "<b>-r 역순 · -k 열 · -t 구분자 · -u 중복 제거 · -o 저장</b>",
      "<b>uniq</b>: <b>연속된</b> 중복만 → 먼저 sort",
      "<b>-c 횟수 · -d 중복만 · -u 한 번만</b>",
      "<b>sort | uniq -c | sort -rn | head</b> = 빈도 순위",
    ],
    practice: [
      { tag: "Django", text: "특정 시간대에 어떤 API가 많이 호출됐는지 보려면 awk '{print $7}' /var/log/nginx/access.log | sort | uniq -c | sort -rn | head -20을 쓰세요. 캐시나 인덱스를 먼저 손볼 엔드포인트가 바로 보여요." },
      { tag: "AWS", text: "EC2 디스크가 찰 때 sudo du -xh --max-depth=1 / 2>/dev/null | sort -h로 크기 순 정렬을 보면 범인이 맨 아래에 나와요. -h 없이 sort -n을 쓰면 1G보다 900M이 크게 정렬되니 주의하세요." },
    ],
    tables: [{
      title: "sort · uniq 자주 쓰는 조합",
      head: ["명령", "결과"],
      rows: [
        ["sort -n f", "숫자 오름차순"],
        ["sort -k3,3nr -t, f", "CSV 3열 숫자 내림차순"],
        ["du -sh * | sort -h", "크기 순"],
        ["sort f | uniq -c | sort -rn", "빈도 순위"],
        ["sort a b | uniq -d", "a와 b에 모두 있는 줄"],
      ],
    }],
    terms: [
      ["sort", "줄을 정렬하는 명령"],
      ["uniq", "연속된 중복 줄을 합치거나 세는 명령"],
      ["정렬 키(-k)", "정렬 기준으로 삼을 필드 범위"],
      ["안정 정렬", "같은 키의 원래 순서를 유지하는 정렬"],
      ["comm", "정렬된 두 파일의 공통·차이 줄을 보여 주는 명령"],
    ],
  },
];
