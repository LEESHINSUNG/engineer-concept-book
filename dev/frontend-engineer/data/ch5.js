/* 챕터 5. 패키지 매니저 */
window.BOOK.chapters.find((c) => c.id === "ch5").concepts = [
  /* ---------- 5-1 패키지 매니저란 ---------- */
  {
    id: "pm-intro", file: "ch5/01-pm-intro.html",
    title: "패키지 매니저란",
    summary: "남이 만든 코드(패키지)를 레지스트리에서 받아 설치하고, 버전과 의존성을 기록·관리하는 도구",
    analogy: {
      icon: "🛒", title: "장보기 목록과 마트",
      text: [
        "요리(앱)에 필요한 재료를 <b>장보기 목록</b>(package.json)에 적어 두면, 패키지 매니저가 <b>마트</b>(npm 레지스트리)에서 사 와서 <b>냉장고</b>(node_modules)에 넣어 줘요.",
        "재료 하나가 또 다른 재료를 필요로 하면(소스에 들어가는 향신료) 그것까지 알아서 사 와요. 이게 <b>의존성의 의존성</b>이에요.",
      ],
    },
    scene: {
      nodes: [
        { id: "pj", kind: "box", label: "package.json (필요한 패키지 목록)", x: 20, y: 40, w: 250, h: 60, color: "blue" },
        { id: "pm", icon: "📦", label: "패키지 매니저 (npm · pnpm · Yarn · Bun)", x: 400, y: 70, size: 50 },
        { id: "reg", icon: "🏬", label: "레지스트리 (npmjs.com)", x: 680, y: 70, size: 50 },
        { id: "nm", kind: "box", label: "node_modules (설치된 코드)", x: 20, y: 190, w: 250, h: 60, color: "green" },
        { id: "lock", kind: "box", label: "lock 파일 (정확한 버전 고정)", x: 300, y: 190, w: 220, h: 60, color: "purple" },
        { id: "tree", kind: "box", label: "react → scheduler …", x: 550, y: 190, w: 230, h: 60, color: "orange", hidden: true },
        { id: "scr", kind: "box", label: "scripts: dev · build · test · lint → npm run", x: 140, y: 290, w: 520, h: 44, color: "gray", hidden: true },
      ],
      links: [{ from: "pj", to: "pm" }, { from: "pm", to: "reg" }, { from: "pm", to: "nm", dashed: true }, { from: "pm", to: "lock", dashed: true }],
    },
    steps: [
      { title: "목록을 적는다", text: "<b>package.json</b>에 앱이 쓰는 패키지와 버전 범위를 적어요. dependencies(실행에 필요)와 devDependencies(개발·빌드에만 필요)로 나눠요.",
        do: [{ hl: "pj" }] },
      { title: "레지스트리에서 받는다", text: "install하면 패키지 매니저가 <b>npm 레지스트리</b>에서 패키지를 내려받아요. 회사 사설 레지스트리도 쓸 수 있어요.",
        do: [{ move: { path: "pj pm reg", label: "install", color: "blue" } }] },
      { title: "의존성 트리", text: "패키지가 다른 패키지를 쓰고, 그게 또 다른 걸 써요. 직접 넣은 건 10개여도 <b>실제 설치는 수백 개</b>가 되는 이유예요.",
        do: [{ show: "tree" }, { move: { path: "reg pm", label: "의존성까지", color: "orange" } }] },
      { title: "설치와 고정", text: "받은 코드는 <b>node_modules</b>에 놓이고, 실제로 설치된 정확한 버전은 <b>lock 파일</b>에 기록돼요. lock 파일 덕분에 누구나 같은 버전을 설치해요.",
        do: [{ hl: "nm lock" }] },
      { title: "스크립트 실행기", text: "package.json의 <b>scripts</b>에 dev·build·test 명령을 적고 npm run dev처럼 실행해요. 팀 모두 같은 명령어를 써요.",
        do: [{ show: "scr" }, { hl: "scr" }] },
    ],
    explain: [
      "<b>패키지 매니저</b>는 외부 라이브러리(패키지)의 설치·업데이트·삭제와 버전·의존성 관리를 자동화하는 도구예요. JavaScript 생태계의 중심은 <b>npm 레지스트리</b>(세계 최대 패키지 저장소)이고, 이를 쓰는 클라이언트로 <b>npm, pnpm, Yarn, Bun</b>이 있어요. Python의 pip·uv, Java의 Maven·Gradle과 같은 역할이에요.",
      "<b>package.json</b>의 주요 필드: name, version, private(실수로 배포 방지), <b>type</b>(\"module\"이면 ESM), <b>scripts</b>, <b>dependencies</b>, <b>devDependencies</b>, peerDependencies(라이브러리가 사용하는 쪽에 설치를 요구: React 플러그인이 react를 요구), optionalDependencies, engines(Node 버전), <b>packageManager</b>(사용할 패키지 매니저와 버전 지정), exports·main(라이브러리 진입점), workspaces(모노레포). npx·pnpm dlx·bunx로 설치 없이 실행도 해요.",
      "<b>패키지 관리 습관</b>: lock 파일은 커밋하고 한 프로젝트에선 <b>한 가지 패키지 매니저만</b> 쓰기(lock 파일 혼재 금지), CI에선 lock 파일 그대로 설치(npm ci 등), node_modules는 커밋 금지, 의존성 추가 전 유지보수 상태·주간 다운로드·크기(bundlephobia)·라이선스 확인, 정기 업데이트(Dependabot·Renovate)와 취약점 점검(npm audit). Node.js 버전은 .nvmrc·Volta·mise로 팀에서 맞춰요.",
    ],
    points: [
      "패키지 매니저 = <b>설치 + 버전·의존성 관리</b> + 스크립트 실행",
      "<b>package.json</b>: dependencies / devDependencies / scripts",
      "직접 의존성 몇 개 → 실제 <b>수백 개</b> (의존성 트리)",
      "<b>lock 파일 커밋</b>, 한 프로젝트엔 <b>한 매니저</b>",
      "도입 전 <b>유지보수·크기·라이선스</b> 확인",
    ],
    practice: [
      { tag: "React", text: "새 패키지를 넣기 전에 정말 필요한지 확인하세요. 날짜 포맷 하나 때문에 moment(크고 유지보수 모드)를 넣기보다 Intl이나 date-fns·dayjs의 필요한 함수만 쓰는 편이 번들이 훨씬 가벼워요. npm ls 패키지명으로 이미 다른 경로로 들어와 있는지도 볼 수 있어요." },
      { tag: "Django", text: "Django 프로젝트에 프론트엔드를 같이 둘 때 frontend/package.json과 requirements.txt(또는 pyproject.toml)가 각각 의존성을 관리해요. Dockerfile에서는 package.json과 lock 파일만 먼저 COPY하고 install한 뒤 소스를 복사하면 의존성 레이어가 캐시되어 빌드가 빨라져요." },
    ],
    tables: [{
      title: "의존성 종류",
      head: ["종류", "의미", "예"],
      rows: [
        ["dependencies", "실행 시 필요", "react, axios"],
        ["devDependencies", "개발·빌드·테스트에만 필요", "vite, typescript, eslint, vitest"],
        ["peerDependencies", "사용하는 쪽이 설치해야 함", "react 플러그인의 react"],
        ["optionalDependencies", "없어도 동작", "플랫폼별 네이티브 바이너리"],
      ],
    }],
    terms: [
      ["패키지", "재사용할 수 있게 묶어 배포한 코드"],
      ["레지스트리", "패키지를 저장·배포하는 서버 (npmjs.com)"],
      ["package.json", "프로젝트 정보·의존성·스크립트를 적는 파일"],
      ["node_modules", "설치된 패키지가 들어가는 폴더"],
      ["전이 의존성", "내가 쓴 패키지가 다시 의존하는 패키지"],
      ["npx", "패키지를 설치 없이 실행하는 도구"],
    ],
  },

  /* ---------- 5-2 시맨틱 버저닝과 lock 파일 ---------- */
  {
    id: "semver-lock", file: "ch5/02-semver-lock.html",
    title: "시맨틱 버저닝과 lock 파일",
    summary: "MAJOR.MINOR.PATCH 번호로 변경 성격을 알리고, ^·~ 범위로 허용 업데이트를 정하고, lock 파일로 정확히 고정한다",
    analogy: {
      icon: "📖", title: "교과서 판과 쇄",
      text: [
        "교과서 <b>개정판</b>(MAJOR)은 내용 구성이 바뀌어 페이지가 안 맞을 수 있어요. <b>증보</b>(MINOR)는 단원이 추가됐지만 기존 페이지는 그대로, <b>오탈자 수정</b>(PATCH)은 거의 똑같아요.",
        "lock 파일은 반 전체가 '<b>3판 2쇄</b>'로 정확히 같은 책을 사도록 정해 둔 구매 목록이에요.",
      ],
    },
    scene: {
      nodes: [
        { id: "ma", kind: "box", label: "MAJOR 19", x: 120, y: 30, w: 160, h: 60, color: "red" },
        { id: "mi", kind: "box", label: "MINOR 2", x: 320, y: 30, w: 160, h: 60, color: "orange" },
        { id: "pa", kind: "box", label: "PATCH 1", x: 520, y: 30, w: 160, h: 60, color: "green" },
        { id: "car", kind: "box", label: "^19.2.1 → 19.x.x 허용 (MAJOR 고정)", x: 40, y: 140, w: 350, h: 44, color: "blue", hidden: true },
        { id: "til", kind: "box", label: "~19.2.1 → 19.2.x 허용", x: 410, y: 140, w: 350, h: 44, color: "purple", hidden: true },
        { id: "lk", kind: "box", label: "lock 파일: react@19.2.1 (정확한 버전 + 무결성 해시)", x: 40, y: 230, w: 720, h: 44, color: "gray", hidden: true },
        { id: "ci", kind: "box", label: "npm ci · pnpm install --frozen-lockfile", x: 200, y: 300, w: 400, h: 40, color: "green", hidden: true },
      ],
      links: [],
    },
    steps: [
      { title: "MAJOR.MINOR.PATCH", text: "<b>MAJOR</b>: 호환이 깨지는 변경, <b>MINOR</b>: 호환되는 기능 추가, <b>PATCH</b>: 호환되는 버그 수정. 번호만 보고 업데이트 위험도를 짐작해요.",
        do: [{ hl: "ma mi pa" }] },
      { title: "^ 캐럿", text: "npm 기본값 <b>^19.2.1</b>은 MAJOR가 같은 최신(19.x.x)까지 허용해요. 0.x 버전에서는 MINOR도 호환이 깨질 수 있어 더 좁게 동작해요.",
        do: [{ show: "car" }, { hl: "car" }] },
      { title: "~ 틸드", text: "<b>~19.2.1</b>은 PATCH만(19.2.x) 허용해요. 범위를 쓰지 않고 19.2.1로 적으면 정확히 그 버전만.",
        do: [{ show: "til" }, { hl: "til" }] },
      { title: "lock 파일", text: "범위만으론 오늘 설치와 내일 설치가 다를 수 있어요. <b>lock 파일</b>이 실제 설치된 정확한 버전과 해시를 고정해서 '내 PC에선 되는데'를 막아요.",
        do: [{ show: "lk" }, { hl: "lk" }] },
      { title: "CI에서는 고정 설치", text: "CI·배포에선 lock 파일을 그대로 따르는 <b>npm ci</b>나 <b>--frozen-lockfile</b>을 써요. lock과 package.json이 어긋나면 실패해서 바로 알 수 있어요.",
        do: [{ show: "ci" }, { hl: "ci" }] },
    ],
    explain: [
      "<b>시맨틱 버저닝</b>(SemVer, semver.org)은 MAJOR.MINOR.PATCH 형식으로 변경의 성격을 표현하는 규칙이에요. 프리릴리스(1.0.0-beta.1), 빌드 메타데이터(+build.5)도 표기해요. 0.y.z는 초기 개발 단계로 언제든 깨질 수 있어요. 단, SemVer는 <b>약속</b>일 뿐이라 MINOR 업데이트로도 깨지는 사고가 있으니 테스트가 필요해요.",
      "<b>버전 범위</b>: 정확한 버전(1.2.3), ^1.2.3(&lt;2.0.0), ~1.2.3(&lt;1.3.0), &gt;=1.2.3, 1.x, *, latest 태그. npm은 기본으로 ^를 붙여 저장해요(save-exact 설정으로 정확한 버전 저장 가능). 같은 패키지의 여러 버전이 요구되면 트리에 여러 버전이 설치될 수 있고, overrides(npm)·resolutions(Yarn)·pnpm.overrides로 강제할 수 있어요(취약점 패치에 유용).",
      "<b>lock 파일</b>: package-lock.json(npm), pnpm-lock.yaml, yarn.lock, bun.lock. 전체 의존성 트리의 정확한 버전·다운로드 위치·<b>무결성 해시</b>(integrity)를 기록해 재현 가능한 설치와 변조 방지를 제공해요. 반드시 커밋하고, 충돌이 나면 손으로 고치지 말고 기준 브랜치 것을 받은 뒤 install로 다시 생성해요. CI에서는 npm ci(node_modules를 지우고 lock대로 설치), pnpm install --frozen-lockfile, yarn install --immutable, bun install --frozen-lockfile을 써요.",
    ],
    points: [
      "<b>MAJOR</b>(호환 깨짐) . <b>MINOR</b>(기능 추가) . <b>PATCH</b>(버그 수정)",
      "<b>^</b> = MAJOR 고정, <b>~</b> = MINOR까지 고정",
      "<b>lock 파일</b> = 정확한 버전 + 무결성 해시",
      "CI는 <b>npm ci · --frozen-lockfile</b>",
      "lock 충돌은 <b>손으로 고치지 말고 재생성</b>",
    ],
    practice: [
      { tag: "실무", text: "'로컬은 되는데 서버 빌드만 깨진다'면 lock 파일을 커밋하지 않았거나 CI가 npm install(범위 안에서 새 버전 설치 가능)을 쓰는 경우가 많아요. CI와 Dockerfile을 npm ci로 바꾸고, Node 버전도 engines·.nvmrc로 맞추세요." },
      { tag: "React", text: "React 18 → 19 같은 MAJOR 업그레이드는 공식 업그레이드 가이드와 codemod를 먼저 확인하고 별도 브랜치에서 진행해요. 반대로 PATCH·MINOR는 Renovate로 묶어서 주 1회 자동 PR을 받고 CI가 통과하면 병합하는 식으로 운영하면 업데이트가 밀리지 않아요." },
    ],
    tables: [{
      title: "버전 범위 표기",
      head: ["표기", "허용 범위 (1.2.3 기준)", "용도"],
      rows: [
        ["1.2.3", "정확히 1.2.3", "완전 고정"],
        ["~1.2.3", "1.2.3 ≤ v < 1.3.0", "버그 수정만"],
        ["^1.2.3", "1.2.3 ≤ v < 2.0.0", "npm 기본"],
        ["^0.2.3", "0.2.3 ≤ v < 0.3.0", "0.x는 더 좁게"],
        ["*", "모든 버전", "쓰지 않기"],
      ],
    }, {
      title: "lock 파일과 고정 설치 명령",
      head: ["매니저", "lock 파일", "CI 설치"],
      rows: [["npm", "package-lock.json", "npm ci"], ["pnpm", "pnpm-lock.yaml", "pnpm install --frozen-lockfile"], ["Yarn", "yarn.lock", "yarn install --immutable"], ["Bun", "bun.lock", "bun install --frozen-lockfile"]],
    }],
    terms: [
      ["SemVer", "MAJOR.MINOR.PATCH 버전 규칙"],
      ["캐럿 (^)", "MAJOR가 같은 최신 버전까지 허용하는 범위"],
      ["틸드 (~)", "PATCH 업데이트만 허용하는 범위"],
      ["lock 파일", "설치된 정확한 의존성 버전을 기록한 파일"],
      ["무결성 해시", "다운로드한 패키지 변조 여부를 검증하는 값"],
      ["overrides", "전이 의존성 버전을 강제로 지정하는 설정"],
    ],
  },

  /* ---------- 5-3 npm ---------- */
  {
    id: "npm", file: "ch5/03-npm.html",
    title: "npm",
    summary: "Node.js에 기본 포함된 패키지 매니저이자 레지스트리. 가장 널리 쓰이고 모든 도구의 기준이 된다",
    analogy: {
      icon: "🏪", title: "동네 기본 마트",
      text: [
        "npm은 <b>집 앞 기본 마트</b>예요. 따로 가입하지 않아도(Node.js 설치 시 포함) 바로 쓸 수 있고, 다른 마트(pnpm·Yarn)도 결국 같은 <b>도매 창고</b>(npm 레지스트리)에서 물건을 받아요.",
      ],
    },
    scene: {
      nodes: [
        { id: "init", kind: "box", label: "npm init -y", x: 20, y: 30, w: 230, h: 44, color: "gray" },
        { id: "ins", kind: "box", label: "npm install react / -D vite", x: 280, y: 30, w: 240, h: 44, color: "blue" },
        { id: "run", kind: "box", label: "npm run dev / npm test", x: 550, y: 30, w: 230, h: 44, color: "green" },
        { id: "flat", kind: "box", label: "node_modules (평평하게 끌어올림 = hoisting)", x: 20, y: 140, w: 500, h: 60, color: "orange" },
        { id: "ph", kind: "box", label: "⚠️ package.json에 없는 패키지도 import 됨 (유령 의존성)", x: 20, y: 230, w: 500, h: 44, color: "red", hidden: true },
        { id: "aud", kind: "box", label: "audit · outdated · ls", x: 550, y: 140, w: 230, h: 60, color: "purple" },
        { id: "pub", kind: "box", label: "npm publish (라이브러리 배포)", x: 550, y: 230, w: 230, h: 44, color: "gray", hidden: true },
      ],
      links: [{ from: "init", to: "ins" }, { from: "ins", to: "run" }, { from: "ins", to: "flat", dashed: true }],
    },
    steps: [
      { title: "기본 명령", text: "<b>npm init</b>으로 package.json을 만들고, <b>npm install 패키지</b>(-D는 devDependencies), <b>npm run 스크립트</b>로 실행해요. npm i, npm t 같은 줄임말도 있어요.",
        do: [{ hl: "init ins run" }] },
      { title: "평평한 node_modules", text: "npm은 중복을 줄이려고 의존성을 <b>최상위로 끌어올려(hoisting)</b> 평평하게 설치해요. 단순하지만 프로젝트마다 복사본이 생겨 디스크를 많이 써요.",
        do: [{ move: { path: "ins flat", label: "설치", color: "orange" } }, { hl: "flat" }] },
      { title: "유령 의존성", text: "평평한 구조라서 package.json에 없는 패키지도 우연히 import가 돼요. 그러다 그 패키지를 끌어온 다른 패키지가 바뀌면 <b>갑자기 깨져요</b>.",
        do: [{ show: "ph" }, { hl: "ph" }] },
      { title: "점검 도구", text: "<b>npm audit</b>(알려진 취약점), <b>npm outdated</b>(오래된 패키지), <b>npm ls</b>(의존성 트리), npm explain(왜 설치됐나).",
        do: [{ hl: "aud" }] },
      { title: "배포와 레지스트리", text: "라이브러리를 만들면 <b>npm publish</b>로 레지스트리에 올려요. 회사 전용 패키지는 스코프(@company/ui)와 사설 레지스트리(GitHub Packages 등)를 써요.",
        do: [{ show: "pub" }, { hl: "pub" }] },
    ],
    explain: [
      "<b>npm</b>(Node Package Manager)은 2010년 등장한 Node.js 기본 패키지 매니저로 CLI와 <b>npm 레지스트리</b>(현재 GitHub 소유)를 함께 가리켜요. Node.js를 설치하면 함께 설치되고, 모든 JS 도구의 문서가 npm 명령을 기준으로 설명해요. 주요 명령: init, install(i)·uninstall, ci, run, test, exec·npx, update, outdated, ls, explain, audit(fix), pack, publish, version, config, cache.",
      "<b>설치 구조</b>: npm v3부터 의존성을 node_modules 최상위로 <b>끌어올리는(hoisting) 평평한 구조</b>를 써요. 장점은 단순함과 호환성, 단점은 프로젝트마다 복사본(디스크 사용), <b>유령 의존성</b>(선언 안 한 패키지 접근), 설치 순서에 따른 구조 차이. package-lock.json(v3 형식)이 결정적 설치를 보장해요. <b>workspaces</b>로 모노레포도 지원해요.",
      "<b>설정과 보안</b>: .npmrc(레지스트리 주소, 인증 토큰, save-exact, engine-strict), 스코프 패키지(@scope/name)와 스코프별 레지스트리, 사설 레지스트리(GitHub Packages, GitLab Package Registry, Verdaccio, AWS CodeArtifact). 보안: npm audit, <b>설치 스크립트(postinstall) 위험</b> — 공급망 공격(유명 패키지 계정 탈취, 이름 비슷한 악성 패키지 typosquatting)이 실제로 반복되고 있어 --ignore-scripts, 2단계 인증, provenance(빌드 출처 증명), 신뢰할 수 있는 게시(Trusted Publishing) 같은 대책이 강화되고 있어요.",
    ],
    points: [
      "npm = <b>Node.js 기본 포함</b> CLI + <b>레지스트리</b>",
      "<b>install · ci · run · audit · outdated · ls</b>",
      "<b>평평한 node_modules</b>(hoisting) → <b>유령 의존성</b> 위험",
      "<b>.npmrc</b>·스코프·사설 레지스트리",
      "공급망 공격 주의: <b>postinstall</b>·2FA·provenance",
    ],
    practice: [
      { tag: "실무", text: "회사 공통 UI 컴포넌트를 @astaone/ui처럼 스코프 패키지로 만들어 GitHub Packages에 올리면, 각 프로젝트의 .npmrc에 @astaone:registry=https://npm.pkg.github.com 한 줄과 읽기 토큰만 두고 npm i @astaone/ui로 쓸 수 있어요. 토큰은 .npmrc에 직접 쓰지 말고 ${NPM_TOKEN} 환경 변수로 넘기세요." },
      { tag: "실무", text: "npm audit 결과가 수십 개라도 대부분은 개발 도구의 전이 의존성이에요. npm audit --omit=dev로 운영 번들에 들어가는 것만 먼저 보고, 직접 고칠 수 없는 전이 의존성은 overrides로 안전한 버전을 강제한 뒤 테스트하세요. npm audit fix --force는 MAJOR 업그레이드를 일으킬 수 있어 주의해요." },
    ],
    tables: [{
      title: "자주 쓰는 npm 명령",
      head: ["명령", "하는 일"],
      rows: [
        ["npm i 패키지 / -D", "의존성 / 개발 의존성 추가"],
        ["npm ci", "lock 파일대로 깨끗하게 설치 (CI용)"],
        ["npm run 이름", "scripts 실행"],
        ["npx 도구", "설치 없이 실행"],
        ["npm outdated", "업데이트 가능한 패키지 확인"],
        ["npm audit", "알려진 취약점 점검"],
        ["npm explain 패키지", "왜 설치됐는지 추적"],
      ],
    }],
    terms: [
      ["npm", "Node.js 기본 패키지 매니저와 레지스트리"],
      ["hoisting", "의존성을 node_modules 최상위로 끌어올려 설치하는 것"],
      ["유령 의존성", "package.json에 없는데 우연히 import되는 패키지"],
      ["스코프 패키지", "@조직/이름 형식의 패키지"],
      [".npmrc", "npm 설정 파일 (레지스트리·토큰)"],
      ["공급망 공격", "의존성 패키지를 통해 악성 코드를 퍼뜨리는 공격"],
    ],
  },

  /* ---------- 5-4 pnpm ---------- */
  {
    id: "pnpm", file: "ch5/04-pnpm.html",
    title: "pnpm",
    summary: "패키지를 컴퓨터에 한 번만 저장하고 프로젝트에는 링크로 연결한다. 빠르고, 디스크를 아끼고, 유령 의존성을 막는다",
    analogy: {
      icon: "📚", title: "도서관 대출",
      text: [
        "npm은 학생마다 <b>책을 새로 사서</b> 각자 책장에 꽂아요. 같은 책이 집집마다 있죠.",
        "pnpm은 <b>도서관</b>(전역 저장소)에 한 권만 두고 학생들에게 <b>대출 카드</b>(링크)를 줘요. 공간도 아끼고, 대출 목록에 없는 책은 꺼낼 수 없어요(엄격함).",
      ],
    },
    scene: {
      nodes: [
        { id: "store", kind: "box", label: "전역 저장소 (~/.pnpm-store) · react@19 한 벌", x: 240, y: 30, w: 320, h: 60, color: "purple" },
        { id: "p1", kind: "box", label: "프로젝트 A / node_modules", x: 20, y: 200, w: 220, h: 60, color: "blue" },
        { id: "p2", kind: "box", label: "프로젝트 B / node_modules", x: 290, y: 200, w: 220, h: 60, color: "blue" },
        { id: "p3", kind: "box", label: "프로젝트 C / node_modules", x: 560, y: 200, w: 220, h: 60, color: "blue" },
        { id: "strict", kind: "box", label: "선언한 패키지만 보임 → 유령 의존성 ✗", x: 160, y: 300, w: 480, h: 44, color: "green", hidden: true },
      ],
      links: [{ from: "store", to: "p1", dashed: true }, { from: "store", to: "p2", dashed: true }, { from: "store", to: "p3", dashed: true }],
    },
    steps: [
      { title: "한 번만 저장", text: "pnpm은 모든 패키지 파일을 컴퓨터의 <b>전역 콘텐츠 주소 저장소</b>에 한 번만 저장해요. 같은 버전은 다시 받지 않아요.",
        do: [{ hl: "store" }] },
      { title: "링크로 연결", text: "프로젝트의 node_modules에는 저장소 파일로 가는 <b>하드 링크</b>를 만들어요. 프로젝트가 10개여도 react는 한 벌이라 <b>디스크와 설치 시간</b>이 크게 줄어요.",
        do: [{ move: [{ path: "store p1", label: "링크", color: "purple" }, { path: "store p2", label: "링크", color: "purple", delay: 300 }, { path: "store p3", label: "링크", color: "purple", delay: 600 }] }] },
      { title: "엄격한 구조", text: "node_modules 최상위엔 <b>package.json에 적은 것만</b> 보이고, 나머지는 .pnpm 폴더 안에 심볼릭 링크로 숨어요. 그래서 유령 의존성이 바로 에러가 돼요.",
        do: [{ show: "strict" }, { hl: "strict" }] },
      { title: "워크스페이스", text: "<b>pnpm-workspace.yaml</b>로 모노레포를 쉽게 구성하고 workspace:* 로 내부 패키지를 연결해요. 모노레포에서 가장 많이 선택되는 매니저예요.",
        do: [{ hl: "p1 p2 p3" }, { note: { id: "n1", x: 400, y: 120, text: "pnpm-workspace.yaml", color: "blue" } }] },
      { title: "명령은 거의 같다", text: "<b>pnpm add · install · run · dlx</b>. npm과 비슷해서 전환 비용이 낮고, Corepack이나 packageManager 필드로 버전을 고정해요.",
        do: [{ clearNotes: true }, { note: { id: "n2", x: 400, y: 120, text: "pnpm add · pnpm dlx", color: "purple" } }] },
    ],
    explain: [
      "<b>pnpm</b>(performant npm)은 <b>콘텐츠 주소 저장소</b>(content-addressable store)와 링크를 사용하는 패키지 매니저예요. 모든 패키지 파일을 해시 기준으로 전역 저장소에 한 번만 저장하고, 프로젝트에는 하드 링크로 연결해요. 버전이 조금 다른 패키지도 바뀐 파일만 새로 저장해요. 결과: 빠른 설치(특히 캐시가 있을 때), 적은 디스크 사용.",
      "<b>엄격한 node_modules</b>: 최상위에는 직접 의존성만 심볼릭 링크로 두고, 실제 파일은 node_modules/.pnpm/패키지@버전/node_modules에 배치해요. 각 패키지는 자기가 선언한 의존성만 볼 수 있어 <b>유령 의존성을 차단</b>해요. 이 엄격함 때문에 잘못 작성된 오래된 패키지가 깨지면 .npmrc의 public-hoist-pattern이나 node-linker=hoisted로 완화할 수 있어요.",
      "<b>모노레포와 기능</b>: pnpm-workspace.yaml(packages: ['apps/*', 'packages/*']), workspace: 프로토콜, --filter로 특정 패키지만 실행(pnpm --filter web dev), -r 재귀 실행, catalog(여러 패키지의 버전을 한 곳에서 관리), overrides, patch(의존성 패치), 빌드 스크립트 승인 정책(신뢰한 패키지만 postinstall 실행 — 공급망 공격 대응), pnpm dlx. Vue·Vite·Next.js 등 많은 대형 오픈소스가 pnpm을 쓰고, Turborepo·Nx와 잘 어울려요.",
    ],
    points: [
      "<b>전역 저장소에 한 번만</b> 저장 + <b>하드 링크</b>",
      "<b>빠른 설치 · 디스크 절약</b>",
      "<b>엄격한 node_modules</b> → 유령 의존성 차단",
      "<b>pnpm-workspace.yaml</b>로 모노레포 · --filter",
      "명령은 npm과 거의 같음 (<b>add · dlx</b>)",
    ],
    practice: [
      { tag: "React", text: "기존 npm 프로젝트를 pnpm으로 옮길 땐 pnpm import로 package-lock.json에서 pnpm-lock.yaml을 만들고, package-lock.json은 지우세요. 전환 후 빌드가 'Cannot find module X'로 깨지면 그건 유령 의존성이었다는 뜻이니 pnpm add X로 명시적으로 추가하면 돼요." },
      { tag: "실무", text: "웹 앱(apps/web)과 관리자 화면(apps/admin)이 공통 컴포넌트(packages/ui)와 API 타입(packages/api-types)을 공유한다면 pnpm 워크스페이스 모노레포가 깔끔해요. apps/web의 package.json에 \"@app/ui\": \"workspace:*\"로 적으면 수정 즉시 반영돼요." },
    ],
    tables: [{
      title: "npm vs pnpm 설치 구조",
      head: ["", "npm", "pnpm"],
      rows: [
        ["저장 방식", "프로젝트마다 복사", "전역 저장소 + 하드 링크"],
        ["node_modules 최상위", "전이 의존성까지 평평하게", "직접 의존성만"],
        ["유령 의존성", "가능", "차단"],
        ["디스크 사용", "많음", "적음"],
        ["모노레포", "workspaces", "workspace + --filter + catalog"],
      ],
    }],
    terms: [
      ["pnpm", "전역 저장소와 링크를 쓰는 빠른 패키지 매니저"],
      ["콘텐츠 주소 저장소", "파일 내용의 해시로 저장 위치를 정하는 저장소"],
      ["하드 링크", "같은 파일 데이터를 가리키는 또 하나의 파일 이름"],
      ["심볼릭 링크", "다른 경로를 가리키는 바로가기 파일"],
      ["워크스페이스", "한 저장소 안의 여러 패키지를 함께 관리하는 기능"],
      ["--filter", "모노레포에서 특정 패키지만 대상으로 실행하는 옵션"],
    ],
  },

  /* ---------- 5-5 Yarn ---------- */
  {
    id: "yarn", file: "ch5/05-yarn.html",
    title: "Yarn",
    summary: "npm의 느림·비결정성을 해결하려 Facebook이 만든 매니저. Classic(v1)과 Plug'n'Play를 도입한 Berry(v2+)는 사실상 다른 도구다",
    analogy: {
      icon: "🧶", title: "새 마트 체인의 두 세대",
      text: [
        "npm 마트가 느리고 계산이 들쭉날쭉하던 시절, 새 체인(Yarn)이 <b>빠른 계산대와 정확한 영수증</b>(yarn.lock)을 들고 나왔어요. 이 아이디어를 npm도 따라 했죠.",
        "2세대 매장(Berry)은 아예 <b>창고 진열대(node_modules)를 없애고 위치표(PnP)</b>만 두는 실험적 방식을 택했어요.",
      ],
    },
    scene: {
      nodes: [
        { id: "v1", kind: "box", label: "Yarn Classic (v1) — 유지보수만", x: 20, y: 30, w: 360, h: 60, color: "gray" },
        { id: "v2", kind: "box", label: "Yarn Berry (v2+) — 현재 버전", x: 420, y: 30, w: 360, h: 60, color: "blue" },
        { id: "nm", kind: "box", label: "node_modules 방식", x: 20, y: 150, w: 360, h: 50, color: "orange" },
        { id: "pnp", kind: "box", label: "Plug'n'Play: .pnp.cjs 위치표 (node_modules 없음)", x: 420, y: 150, w: 360, h: 50, color: "purple" },
        { id: "zip", kind: "box", label: "zip 캐시 커밋 → Zero-Install (설치 없이 실행)", x: 420, y: 240, w: 360, h: 50, color: "green", hidden: true },
        { id: "link", kind: "box", label: "nodeLinker: node-modules 로 호환 모드", x: 20, y: 240, w: 360, h: 50, color: "gray", hidden: true },
      ],
      links: [{ from: "v1", to: "nm" }, { from: "v2", to: "pnp" }],
    },
    steps: [
      { title: "등장 배경", text: "2016년 npm이 느리고 설치 결과가 매번 달랐을 때 Facebook 등이 <b>Yarn</b>을 내놓았어요. <b>lock 파일·병렬 설치·오프라인 캐시</b>를 먼저 도입했어요.",
        do: [{ hl: "v1 nm" }] },
      { title: "Classic과 Berry", text: "<b>Yarn 1(Classic)</b>은 유지보수만 되고, <b>Yarn 2 이후(Berry)</b>는 새로 설계된 다른 도구예요. 'yarn을 쓴다'고 하면 몇 버전인지 꼭 확인해요.",
        do: [{ hl: "v2" }] },
      { title: "Plug'n'Play", text: "Berry의 기본 <b>PnP</b>는 node_modules를 만들지 않고 <b>.pnp.cjs</b>에 '이 패키지는 저 zip에 있다'는 위치표를 둬요. 설치가 빠르고 엄격해요.",
        do: [{ move: { path: "v2 pnp", label: "PnP", color: "purple" } }, { hl: "pnp" }] },
      { title: "Zero-Install", text: "캐시(zip)를 저장소에 커밋하면 clone 후 <b>install 없이</b> 바로 실행할 수 있어요. 대신 저장소가 커져요.",
        do: [{ show: "zip" }, { hl: "zip" }] },
      { title: "호환성", text: "PnP를 모르는 도구는 깨질 수 있어 <b>nodeLinker: node-modules</b> 설정으로 일반 방식으로 쓰는 팀도 많아요.",
        do: [{ show: "link" }, { hl: "link" }] },
    ],
    explain: [
      "<b>Yarn</b>은 2016년 Facebook(현 Meta)·Google 등이 npm의 성능·결정성 문제를 해결하려 만든 패키지 매니저예요. yarn.lock, 병렬 다운로드, 오프라인 캐시, workspaces를 일찍 도입했고 npm이 이를 받아들이며(package-lock, npm ci) 격차가 줄었어요. 지금은 커뮤니티가 유지하는 독립 프로젝트예요.",
      "<b>Yarn Classic(1.x)</b>: node_modules 기반, 기능 추가 없이 유지보수 모드. 오래된 프로젝트에 많이 남아 있어요. <b>Yarn Berry(2.x 이후, 현재 4.x)</b>: 플러그인 구조, <b>Plug'n'Play</b>(node_modules 대신 .pnp.cjs 해석 맵 + zip 아카이브 캐시), <b>Zero-Install</b>, 강력한 workspaces와 constraints(모노레포 규칙 검사), yarn dlx, yarn patch, 프로젝트별 버전 고정(.yarnrc.yml의 yarnPath 또는 packageManager 필드). nodeLinker 설정으로 pnp·pnpm·node-modules 방식 중 고를 수 있어요.",
      "<b>PnP의 장단점</b>: 장점 — 빠른 설치·시작, 엄격한 의존성(유령 의존성 차단), 설치 결과의 확실한 재현. 단점 — 일부 도구·에디터 호환성 문제(TypeScript 경로 해석을 위해 SDK 설정 필요), 학습 비용. 새 프로젝트에서는 pnpm이 비슷한 엄격함을 node_modules 호환으로 제공해 더 많이 선택되는 추세예요.",
    ],
    points: [
      "Yarn = npm 개선을 위해 등장 (<b>lock·병렬·캐시</b>)",
      "<b>Classic(v1)</b>과 <b>Berry(v2+)</b>는 다른 도구",
      "<b>Plug'n'Play</b>: node_modules 없이 위치표(.pnp.cjs)",
      "<b>Zero-Install</b>: 캐시 커밋으로 설치 생략",
      "호환 문제 시 <b>nodeLinker: node-modules</b>",
    ],
    practice: [
      { tag: "실무", text: "인수인계받은 프로젝트에 yarn.lock이 있다면 yarn --version과 package.json의 packageManager 필드, .yarnrc.yml 유무로 Classic인지 Berry인지 먼저 확인하세요. Berry 프로젝트에 전역 Yarn 1로 yarn install을 하면 lock 파일이 망가질 수 있어요. corepack enable을 하면 packageManager에 적힌 버전이 자동으로 쓰여요." },
      { tag: "React", text: "Yarn Berry PnP에서 VS Code가 TypeScript 모듈을 못 찾으면 yarn dlx @yarnpkg/sdks vscode로 SDK를 생성하고 VS Code에서 'Use Workspace Version'을 선택하세요. 그래도 도구 호환 문제가 계속되면 .yarnrc.yml에 nodeLinker: node-modules로 바꾸는 게 현실적이에요." },
    ],
    tables: [{
      title: "Yarn Classic vs Berry",
      head: ["", "Classic (1.x)", "Berry (2.x+)"],
      rows: [
        ["상태", "유지보수만", "활발히 개발"],
        ["설치 구조", "node_modules", "PnP (기본) · node-modules · pnpm"],
        ["설정 파일", ".yarnrc", ".yarnrc.yml"],
        ["Zero-Install", "✗", "○"],
        ["CI 고정 설치", "--frozen-lockfile", "--immutable"],
      ],
    }],
    terms: [
      ["Yarn", "Meta 등이 만든 JavaScript 패키지 매니저"],
      ["Yarn Berry", "Yarn 2 이후 새로 설계된 버전"],
      ["Plug'n'Play", "node_modules 없이 위치 맵으로 모듈을 찾는 방식"],
      ["Zero-Install", "캐시를 커밋해 설치 없이 실행하는 방식"],
      ["nodeLinker", "Yarn의 설치 구조를 고르는 설정"],
      ["Corepack", "packageManager 필드 버전을 자동으로 쓰게 하는 도구"],
    ],
  },

  /* ---------- 5-6 Bun ---------- */
  {
    id: "bun", file: "ch5/06-bun.html",
    title: "Bun",
    summary: "런타임·패키지 매니저·번들러·테스트 러너를 하나로 묶은 올인원 도구. 패키지 매니저로만 써도 매우 빠르다",
    analogy: {
      icon: "🔧", title: "멀티툴",
      text: [
        "가방에 칼·드라이버·가위·병따개를 따로 넣는 대신 <b>멀티툴 하나</b>를 챙기는 거예요.",
        "Bun은 실행기(Node.js), 장보기(npm), 포장(번들러), 검사(Jest)를 <b>한 도구</b>로 합쳤고, 각각이 아주 빨라요.",
      ],
    },
    scene: {
      nodes: [
        { id: "bun", icon: "🥟", label: "Bun", x: 400, y: 170, size: 60 },
        { id: "rt", kind: "box", label: "런타임: bun run index.ts (Node.js 호환)", x: 20, y: 30, w: 360, h: 50, color: "blue" },
        { id: "pm", kind: "box", label: "패키지 매니저: bun install · bun add", x: 420, y: 30, w: 360, h: 50, color: "green" },
        { id: "bd", kind: "box", label: "번들러: bun build", x: 20, y: 270, w: 360, h: 50, color: "orange" },
        { id: "ts", kind: "box", label: "테스트: bun test (Jest 호환)", x: 420, y: 270, w: 360, h: 50, color: "purple" },
      ],
      links: [{ from: "bun", to: "rt" }, { from: "bun", to: "pm" }, { from: "bun", to: "bd" }, { from: "bun", to: "ts" }],
    },
    steps: [
      { title: "올인원 툴킷", text: "<b>Bun</b>은 Zig로 작성되고 JavaScriptCore(사파리 엔진) 기반이에요. 런타임·패키지 매니저·번들러·테스트 러너를 <b>한 실행 파일</b>로 제공해요.",
        do: [{ hl: "rt pm bd ts" }] },
      { title: "빠른 패키지 매니저", text: "<b>bun install</b>은 npm 호환 package.json·레지스트리를 그대로 쓰면서 매우 빨라요. 런타임은 Node.js로 두고 <b>패키지 매니저로만</b> 쓸 수도 있어요.",
        do: [{ move: { path: "bun pm", label: "install", color: "green" } }, { hl: "pm" }] },
      { title: "TypeScript 바로 실행", text: "<b>bun run index.ts</b>처럼 TS·JSX를 별도 설정 없이 바로 실행해요. .env 자동 로드, 내장 SQLite·HTTP 서버도 있어요.",
        do: [{ move: { path: "bun rt", label: "run", color: "blue" } }, { hl: "rt" }] },
      { title: "번들러와 테스트", text: "<b>bun build</b>로 번들, <b>bun test</b>로 Jest 호환 테스트를 빠르게 돌려요.",
        do: [{ move: [{ path: "bun bd", label: "build", color: "orange" }, { path: "bun ts", label: "test", color: "purple", delay: 400 }] }] },
      { title: "도입 시 주의", text: "Node.js 호환성은 높지만 <b>100%는 아니에요</b>. 운영 서버 런타임으로 바꾸기 전에 쓰는 라이브러리를 검증하고, 처음엔 install·test부터 도입하는 게 안전해요.",
        do: [{ note: { id: "n1", x: 400, y: 100, text: "호환성 검증 후 도입", color: "red" } }] },
    ],
    explain: [
      "<b>Bun</b>은 Jarred Sumner가 만든 JavaScript 올인원 툴킷으로 2023년 1.0이 나왔어요(2025년 말 Anthropic이 인수). Zig 언어로 작성되고 WebKit의 <b>JavaScriptCore</b> 엔진을 쓰며(Node.js·Deno는 V8), 빠른 시작과 실행 속도를 강조해요. 구성: 런타임(bun run), 패키지 매니저(bun install·add·remove, bunx), 번들러(bun build), 테스트 러너(bun test), 그 밖에 내장 API(Bun.serve HTTP 서버, bun:sqlite, Bun.file, 셸 API $, S3·Redis 클라이언트).",
      "<b>패키지 매니저로서의 Bun</b>: npm 레지스트리와 package.json을 그대로 사용, 전역 캐시와 OS 최적화 시스템 호출로 매우 빠른 설치, 텍스트 형식 lock 파일 <b>bun.lock</b>(이전 버전의 바이너리 bun.lockb에서 변경), workspaces 지원, 기본적으로 신뢰한 패키지만 설치 스크립트(postinstall) 실행(trustedDependencies). 기존 Node.js 프로젝트에서 패키지 매니저만 Bun으로 바꾸는 사용법도 흔해요.",
      "<b>런타임 비교와 도입</b>: Node.js(가장 큰 생태계·안정성, 최근 TS 타입 지우기 실행·내장 테스트 러너 등 기능 흡수), <b>Deno</b>(Node 창시자 라이언 달, 보안 권한 모델·TS 기본·웹 표준 API, npm 호환), <b>Bun</b>(속도와 올인원). 운영 런타임 교체는 네이티브 모듈·node: API 호환성, 배포 환경(AWS Lambda 커스텀 런타임·컨테이너)을 확인한 뒤 결정해요. 프론트엔드 개발에선 Vite와 함께 install·test 도구로 쓰는 것부터 시작하는 경우가 많아요.",
    ],
    points: [
      "Bun = <b>런타임 + 패키지 매니저 + 번들러 + 테스트</b>",
      "<b>bun install</b>: npm 호환, 매우 빠름",
      "<b>TS·JSX 바로 실행</b>, .env 자동 로드",
      "엔진은 <b>JavaScriptCore</b> (Node·Deno는 V8)",
      "Node.js 호환 <b>100% 아님</b> → 검증 후 단계적 도입",
    ],
    practice: [
      { tag: "React", text: "Vite + React 프로젝트에서 런타임은 Node.js 그대로 두고 bun install만 써도 의존성 설치 시간이 크게 줄어요. 이때 package-lock.json은 지우고 bun.lock을 커밋하며, CI도 oven-sh/setup-bun 액션 + bun install --frozen-lockfile로 맞춰야 lock 파일이 둘로 갈라지지 않아요." },
      { tag: "실무", text: "사내 자동화 스크립트(CSV 정리, API 호출 배치)를 TypeScript로 짤 때 Bun은 tsconfig·빌드 없이 bun script.ts로 바로 실행되고 Bun.file·fetch·$ 셸 API가 내장이라 Python 대신 쓰기 편해요. 운영 서비스 전환은 별도로 호환성 검증을 거치세요." },
    ],
    tables: [{
      title: "JavaScript 런타임 비교",
      head: ["", "Node.js", "Deno", "Bun"],
      rows: [
        ["엔진", "V8", "V8", "JavaScriptCore"],
        ["작성 언어", "C++", "Rust", "Zig"],
        ["TypeScript", "타입 지우기 지원", "기본 지원", "기본 지원"],
        ["패키지 관리", "npm (별도)", "deno add · npm 호환", "bun install (내장)"],
        ["강점", "생태계·안정성", "보안 권한·웹 표준", "속도·올인원"],
      ],
    }, {
      title: "패키지 매니저 한눈에",
      head: ["", "npm", "pnpm", "Yarn Berry", "Bun"],
      rows: [["설치 구조", "평평한 node_modules", "저장소 + 링크", "PnP (기본)", "node_modules (빠른 캐시)"], ["유령 의존성", "가능", "차단", "차단", "가능 (isolated 옵션)"], ["lock 파일", "package-lock.json", "pnpm-lock.yaml", "yarn.lock", "bun.lock"], ["특징", "기본 포함·표준", "디스크 절약·모노레포", "Zero-Install", "올인원·속도"]],
    }],
    terms: [
      ["Bun", "런타임·패키지 매니저·번들러·테스트를 합친 JS 툴킷"],
      ["JavaScriptCore", "Safari(WebKit)의 JavaScript 엔진"],
      ["Deno", "보안 권한 모델을 갖춘 JS·TS 런타임"],
      ["bun.lock", "Bun의 텍스트 형식 lock 파일"],
      ["trustedDependencies", "설치 스크립트 실행을 허용할 패키지 목록"],
      ["bunx", "Bun으로 패키지를 설치 없이 실행하는 명령"],
    ],
  },
];
