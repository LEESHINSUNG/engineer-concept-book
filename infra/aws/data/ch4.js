/* 챕터 4. IAM */
window.BOOK.chapters.find((c) => c.id === "ch4").concepts = [
  /* ---------- 4-1 IAM ---------- */
  {
    id: "iam", file: "ch4/01-iam.html",
    title: "IAM: 누가 무엇을 할 수 있나",
    summary: "IAM은 AWS의 인증(누구인가)과 인가(무엇을 해도 되나)를 관리한다. 모든 API 호출은 IAM 정책 평가를 거친다",
    analogy: {
      icon: "🪪", title: "회사 출입증 시스템",
      text: [
        "회사 출입증은 <b>누구인지(인증)</b> 확인하고, 그 사람이 <b>어느 층·어느 방에 들어갈 수 있는지(인가)</b> 정해요.",
        "IAM도 똑같아요. 사람·프로그램이 AWS API를 부를 때마다 '<b>누구인가 → 이 작업이 허용됐나</b>'를 검사해요.",
      ],
    },
    scene: {
      nodes: [
        { id: "who", kind: "box", label: "주체: 사용자 · 역할 · 서비스", x: 30, y: 60, w: 230, h: 50, color: "blue" },
        { id: "req", kind: "box", label: "요청: s3:GetObject on 버킷/파일", x: 30, y: 160, w: 230, h: 50, color: "purple" },
        { id: "authn", kind: "box", label: "① 인증: 서명·자격 증명 확인", x: 310, y: 60, w: 230, h: 50, color: "orange" },
        { id: "authz", kind: "box", label: "② 인가: 정책 평가", x: 310, y: 160, w: 230, h: 50, color: "green" },
        { id: "ok", kind: "box", label: "허용 → 실행", x: 600, y: 120, w: 170, h: 44, color: "green", hidden: true },
        { id: "ng", kind: "box", label: "거부 → AccessDenied", x: 600, y: 200, w: 170, h: 44, color: "red", hidden: true },
        { id: "best", kind: "box", label: "루트 잠그기 · MFA · 최소 권한 · 임시 자격 증명", x: 30, y: 280, w: 740, h: 46, color: "blue", hidden: true },
      ],
      links: [{ from: "who", to: "authn" }, { from: "req", to: "authz" }, { from: "authn", to: "authz" }, { id: "lo", from: "authz", to: "ok", hidden: true }, { id: "ln", from: "authz", to: "ng", hidden: true }],
    },
    steps: [
      { title: "IAM", text: "Identity and Access Management는 AWS 계정 안의 <b>신원과 권한</b>을 관리하는 <b>글로벌·무료</b> 서비스예요.",
        do: [{ hl: "who" }] },
      { title: "인증", text: "콘솔 로그인(비밀번호+MFA)이나 API 호출 서명(액세스 키·임시 자격 증명)으로 <b>누구인지</b> 확인해요.",
        do: [{ move: { path: "who authn", label: "자격 증명", color: "orange" } }] },
      { title: "인가", text: "요청한 <b>작업(Action)·자원(Resource)·조건</b>에 대해 붙어 있는 정책을 평가해 허용 여부를 정해요.",
        do: [{ move: { path: "req authz", label: "요청", color: "purple" } }] },
      { title: "기본은 거부", text: "명시적으로 허용되지 않은 건 <b>모두 거부</b>예요. 그리고 <b>명시적 거부</b>는 어떤 허용보다 우선해요.",
        do: [{ show: "ok ng lo ln" }, { hl: "ng" }] },
      { title: "기본 원칙", text: "루트 사용자는 잠가 두고, <b>MFA</b>, <b>최소 권한</b>, 장기 키 대신 <b>임시 자격 증명(역할)</b>을 써요.",
        do: [{ show: "best" }, { hl: "best" }] },
    ],
    explain: [
      "<b>AWS IAM(Identity and Access Management)</b>은 AWS 자원에 대한 접근을 안전하게 제어하는 서비스예요. <b>글로벌 서비스</b>(리전 구분 없음)이고 추가 요금이 없어요. 핵심 개념은 (1) <b>주체(Principal)</b> — 요청하는 사람·프로그램(루트 사용자, IAM 사용자, 역할을 맡은 세션, AWS 서비스, 페더레이션 사용자), (2) <b>인증(Authentication)</b> — 누구인지 확인, (3) <b>인가(Authorization)</b> — 정책으로 허용 여부 결정, (4) <b>작업(Action)</b>과 <b>자원(Resource, ARN으로 식별)</b>이에요.",
      "<b>요청 평가 흐름</b>: 모든 AWS API 요청은 서명된 자격 증명으로 인증된 뒤, 관련된 모든 정책(자격 증명 기반, 리소스 기반, 권한 경계, 조직 SCP, 세션 정책)을 모아 평가해요. 규칙은 단순해요: (1) 기본은 <b>암묵적 거부</b>, (2) 어떤 정책에 <b>명시적 허용</b>이 있으면 허용 후보, (3) 어디든 <b>명시적 거부</b>가 있으면 무조건 거부. 콘솔에서 버튼을 누르는 것도 내부적으로는 API 호출이라 같은 평가를 거쳐요.",
      "<b>보안 모범 사례</b>: (1) <b>루트 사용자</b>는 계정 생성·결제 같은 특수 작업에만 쓰고 강력한 비밀번호와 MFA를 설정, 루트 액세스 키는 만들지 않음, (2) 사람은 가능하면 <b>IAM Identity Center</b>(SSO)로 임시 자격 증명을 받아 로그인, (3) 워크로드(EC2·Lambda·ECS)는 <b>역할</b>로 임시 자격 증명 사용, (4) <b>최소 권한</b> — 필요한 작업·자원만 허용하고 IAM Access Analyzer로 미사용 권한 정리, (5) 모든 사용자에 MFA, (6) CloudTrail로 API 호출 기록. 여러 계정을 쓰는 조직은 AWS Organizations와 SCP로 상한선을 둬요.",
    ],
    points: [
      "IAM = AWS의 <b>인증 + 인가</b> (글로벌·무료)",
      "모든 API 요청은 <b>정책 평가</b>를 거친다",
      "<b>기본 거부</b> · <b>명시적 거부 > 허용</b>",
      "루트 잠그기 · <b>MFA</b> · <b>최소 권한</b>",
      "장기 키 대신 <b>역할(임시 자격 증명)</b>",
    ],
    practice: [
      { tag: "AWS", text: "새 계정을 받으면 ① 루트 MFA 설정 ② 루트 액세스 키가 있다면 삭제 ③ 관리자용 Identity Center 사용자(또는 IAM 사용자) 생성 ④ CloudTrail 활성화 순서로 시작하세요. 이후 모든 작업은 루트가 아닌 계정으로 해요." },
      { tag: "실무", text: "'AccessDenied' 오류 메시지에는 어떤 주체가 어떤 Action을 어떤 Resource에 하려다 막혔는지, 그리고 원인 정책 종류(SCP·명시적 거부 등)가 나오는 경우가 많아요. 권한을 넓게 주기 전에 메시지를 끝까지 읽고 필요한 Action 하나만 추가하세요." },
    ],
    tables: [{
      title: "IAM 주체 종류",
      head: ["주체", "자격 증명", "주 용도"],
      rows: [
        ["루트 사용자", "이메일·비밀번호", "계정 수준 특수 작업만"],
        ["IAM 사용자", "비밀번호 · 액세스 키 (장기)", "예외적 사람·외부 시스템"],
        ["역할 세션", "임시 자격 증명", "서비스·교차 계정·SSO"],
        ["Identity Center 사용자", "SSO → 임시 자격 증명", "사람의 일상 로그인"],
      ],
    }],
    terms: [
      ["IAM", "AWS의 신원·접근 관리 서비스"],
      ["주체(Principal)", "AWS에 요청을 보내는 사람·프로그램"],
      ["ARN", "AWS 자원을 고유하게 식별하는 이름"],
      ["최소 권한", "필요한 권한만 주는 원칙"],
      ["CloudTrail", "AWS API 호출을 기록하는 서비스"],
    ],
  },

  /* ---------- 4-2 사용자와 그룹 ---------- */
  {
    id: "users-groups", file: "ch4/02-users-groups.html",
    title: "사용자와 사용자 그룹",
    summary: "IAM 사용자는 장기 자격 증명을 가진 개별 신원, 그룹은 사용자들에게 권한을 한꺼번에 주기 위한 묶음이다",
    analogy: {
      icon: "👥", title: "직원과 부서",
      text: [
        "직원마다 출입 권한을 따로 주면 관리가 힘들어요. 그래서 '<b>개발팀은 3층, 경리팀은 금고실</b>'처럼 <b>부서(그룹)</b>에 권한을 줘요.",
        "직원이 부서를 옮기면 <b>소속만 바꾸면</b> 권한이 따라 바뀌어요.",
      ],
    },
    scene: {
      nodes: [
        { id: "gd", kind: "box", label: "그룹 Developers ← 정책: 개발 권한", x: 30, y: 40, w: 340, h: 50, color: "blue" },
        { id: "go", kind: "box", label: "그룹 ReadOnly ← 정책: 읽기 전용", x: 430, y: 40, w: 340, h: 50, color: "green" },
        { id: "u1", kind: "box", label: "사용자 kim", x: 30, y: 160, w: 160, h: 46, color: "purple" },
        { id: "u2", kind: "box", label: "사용자 lee", x: 230, y: 160, w: 160, h: 46, color: "purple" },
        { id: "u3", kind: "box", label: "사용자 park", x: 430, y: 160, w: 160, h: 46, color: "purple" },
        { id: "cred", kind: "box", label: "장기 자격 증명: 비밀번호 · 액세스 키", x: 30, y: 250, w: 360, h: 46, color: "red", hidden: true },
        { id: "sso", kind: "box", label: "권장: Identity Center (SSO)", x: 430, y: 250, w: 340, h: 46, color: "green", hidden: true },
      ],
      links: [{ from: "gd", to: "u1" }, { from: "gd", to: "u2" }, { from: "go", to: "u2" }, { from: "go", to: "u3" }],
    },
    steps: [
      { title: "IAM 사용자", text: "사람이나 프로그램 하나를 나타내는 <b>신원</b>이에요. 콘솔 <b>비밀번호</b>와 API용 <b>액세스 키</b>를 가질 수 있어요.",
        do: [{ hl: "u1 u2 u3" }] },
      { title: "그룹", text: "<b>사용자 그룹</b>에 정책을 붙이면 소속 사용자 모두가 그 권한을 받아요. 개인에게 직접 붙이는 것보다 관리가 쉬워요.",
        do: [{ hl: "gd go" }, { move: [{ path: "gd u1", label: "권한", color: "blue" }, { path: "go u3", label: "권한", color: "green", delay: 300 }] }] },
      { title: "여러 그룹", text: "한 사용자는 <b>여러 그룹</b>에 속할 수 있고 권한이 합쳐져요. 단 그룹 안에 그룹은 넣을 수 없어요.",
        do: [{ hl: "u2" }] },
      { title: "장기 자격 증명의 위험", text: "액세스 키는 <b>만료되지 않아서</b> 유출되면 위험해요. 정기 교체, 미사용 키 삭제, MFA가 필수예요.",
        do: [{ show: "cred" }, { hl: "cred" }] },
      { title: "사람은 SSO로", text: "요즘은 사람의 로그인은 <b>IAM Identity Center</b>로 하고, IAM 사용자는 꼭 필요한 예외에만 써요.",
        do: [{ show: "sso" }, { hl: "sso" }] },
    ],
    explain: [
      "<b>IAM 사용자(User)</b>는 AWS 계정 안에 만드는 개별 신원으로, <b>장기 자격 증명</b>을 가져요: (1) 콘솔 로그인용 <b>비밀번호</b>, (2) CLI·SDK용 <b>액세스 키</b>(액세스 키 ID + 비밀 액세스 키, 사용자당 최대 2개 — 교체용). 사용자에게는 정책을 직접 붙이거나 그룹을 통해 권한을 줘요. 생성 직후에는 아무 권한이 없어요.",
      "<b>사용자 그룹(User Group)</b>은 사용자들의 모음으로, 그룹에 붙인 정책이 소속 사용자 전원에게 적용돼요. 특징: (1) 한 사용자는 여러 그룹에 속할 수 있음(권한 합산), (2) 그룹 안에 그룹을 넣을(중첩) 수 없음, (3) 그룹은 <b>주체가 아니라서</b> 리소스 정책의 Principal로 지정할 수 없음, (4) 기본 그룹은 없음. Admins, Developers, ReadOnly, Billing처럼 <b>직무 단위</b>로 만들고, 사용자에게 정책을 직접 붙이지 않는 게 관리 원칙이에요.",
      "<b>현재 권장 방식</b>: 장기 자격 증명은 유출 위험(코드 저장소 커밋, PC 분실)이 크기 때문에, 사람의 접근은 <b>IAM Identity Center</b>(사내 IdP와 연동한 SSO, 계정별 권한 세트, 임시 자격 증명)로, 워크로드는 <b>역할</b>로 하는 것이 권장돼요. IAM 사용자는 Identity Center를 쓸 수 없는 경우나 외부 시스템 연동처럼 예외에만 쓰고, 그때는 MFA 강제, 액세스 키 정기 교체, 마지막 사용일 확인으로 미사용 키·사용자 정리를 해요. 자격 증명 보고서(credential report)로 계정 전체 상태를 점검할 수 있어요.",
    ],
    points: [
      "<b>IAM 사용자</b>: 비밀번호 · 액세스 키 (<b>장기</b>)",
      "<b>그룹</b>에 정책 → 소속 사용자 전원에 적용",
      "여러 그룹 소속 OK, <b>그룹 중첩 불가</b>, 그룹은 주체 아님",
      "액세스 키: <b>교체 · 미사용 삭제 · MFA</b>",
      "사람은 <b>Identity Center(SSO)</b>, 사용자는 예외로",
    ],
    practice: [
      { tag: "AWS", text: "IAM 콘솔의 자격 증명 보고서를 내려받아 '액세스 키 마지막 사용일'이 90일 넘은 키와 MFA 미설정 사용자를 정기적으로 확인하세요. 퇴사자나 인수인계 후 남은 계정을 찾는 가장 빠른 방법이에요." },
      { tag: "Django", text: "로컬 개발 PC에서 boto3를 쓸 때 settings.py나 .env에 액세스 키를 직접 쓰지 말고, 'aws configure sso'로 프로필을 만들어 AWS_PROFILE 환경 변수로 지정하세요. 키가 실수로 저장소에 커밋될 일이 없어져요." },
    ],
    tables: [{
      title: "사용자 vs 그룹",
      head: ["", "IAM 사용자", "사용자 그룹"],
      rows: [
        ["자격 증명", "비밀번호 · 액세스 키", "없음"],
        ["정책 연결", "가능 (비권장)", "가능 (권장)"],
        ["리소스 정책의 Principal", "가능", "불가"],
        ["중첩", "-", "불가"],
      ],
    }],
    terms: [
      ["IAM 사용자", "장기 자격 증명을 가진 계정 내 개별 신원"],
      ["액세스 키", "API 호출 서명에 쓰는 키 ID와 비밀 키"],
      ["사용자 그룹", "사용자에게 권한을 일괄 부여하기 위한 묶음"],
      ["IAM Identity Center", "여러 계정에 SSO와 임시 자격 증명을 제공하는 서비스"],
      ["자격 증명 보고서", "모든 사용자의 자격 증명 상태를 담은 보고서"],
    ],
  },

  /* ---------- 4-3 정책 ---------- */
  {
    id: "policies", file: "ch4/03-policies.html",
    title: "IAM 정책",
    summary: "정책은 '누가/무엇을/어디에/어떤 조건에서'를 JSON으로 적은 권한 문서다. Effect·Action·Resource·Condition으로 구성된다",
    analogy: {
      icon: "📜", title: "출입 허가서",
      text: [
        "허가서에는 '<b>허용</b>: 3층 회의실(<b>자원</b>)에 들어가기·예약하기(<b>작업</b>), 단 <b>평일 9~18시에만</b>(조건)'처럼 적혀 있어요.",
        "IAM 정책도 같은 구조의 <b>JSON 문서</b>예요. 여러 장의 허가서 중 하나라도 '<b>금지</b>'가 있으면 금지가 이겨요.",
      ],
    },
    scene: {
      nodes: [
        { id: "doc", kind: "zone", label: "정책 JSON (Version 2012-10-17)", x: 30, y: 20, w: 420, h: 320, color: "blue" },
        { id: "e", kind: "box", label: "Effect: Allow | Deny", x: 50, y: 60, w: 380, h: 42, color: "green" },
        { id: "a", kind: "box", label: "Action: s3:GetObject, s3:PutObject", x: 50, y: 120, w: 380, h: 42, color: "orange" },
        { id: "r", kind: "box", label: "Resource: arn:aws:s3:::my-bucket/*", x: 50, y: 180, w: 380, h: 42, color: "purple" },
        { id: "c", kind: "box", label: "Condition: aws:SourceIp · MFA · 태그", x: 50, y: 240, w: 380, h: 42, color: "red" },
        { id: "eval", kind: "box", label: "평가: 명시적 거부 > 허용 > 기본 거부", x: 490, y: 60, w: 280, h: 60, color: "red", hidden: true },
        { id: "kind", kind: "box", label: "AWS 관리형 · 고객 관리형 · 인라인", x: 490, y: 160, w: 280, h: 50, color: "blue", hidden: true },
        { id: "types", kind: "box", label: "자격 증명 기반 · 리소스 기반 · 경계 · SCP", x: 490, y: 250, w: 280, h: 50, color: "purple", hidden: true },
      ],
      links: [],
    },
    steps: [
      { title: "Effect", text: "이 문장(Statement)이 <b>허용(Allow)</b>인지 <b>거부(Deny)</b>인지예요.",
        do: [{ hl: "e" }] },
      { title: "Action과 Resource", text: "<b>Action</b>은 '서비스:작업'(s3:GetObject), <b>Resource</b>는 대상 자원의 <b>ARN</b>이에요. 와일드카드(*)를 쓸 수 있지만 최소한으로요.",
        do: [{ hl: "a r" }] },
      { title: "Condition", text: "<b>조건</b>을 걸어 '특정 IP에서만', 'MFA 로그인한 경우만', '태그가 일치할 때만'처럼 세밀하게 제한해요.",
        do: [{ hl: "c" }] },
      { title: "평가 규칙", text: "기본은 거부, 허용이 있으면 허용, 하지만 어디든 <b>명시적 Deny가 있으면 무조건 거부</b>예요.",
        do: [{ show: "eval" }, { hl: "eval" }] },
      { title: "정책 종류", text: "AWS가 만든 <b>관리형</b>, 직접 만든 <b>고객 관리형</b>, 한 주체에 박아 넣는 <b>인라인</b>이 있고, 붙는 위치에 따라 자격 증명 기반·리소스 기반 등으로 나뉘어요.",
        do: [{ show: "kind types" }, { hl: "kind types" }] },
    ],
    explain: [
      "<b>IAM 정책</b>은 권한을 정의하는 JSON 문서예요. 최상위에 \"Version\": \"2012-10-17\"(정책 언어 버전)과 하나 이상의 \"Statement\"가 있고, 각 Statement는 (1) <b>Effect</b> — Allow 또는 Deny, (2) <b>Action</b> — 서비스:작업 이름(예: s3:GetObject, ec2:StartInstances; NotAction도 있음), (3) <b>Resource</b> — 대상 자원의 ARN(예: arn:aws:s3:::my-bucket/*), (4) <b>Condition</b>(선택) — aws:SourceIp, aws:MultiFactorAuthPresent, aws:PrincipalTag/…, s3:prefix 같은 조건 키와 연산자, (5) <b>Principal</b> — 리소스 기반 정책에서만, 누구에게 적용할지, (6) Sid(선택) — 문장 식별자로 구성돼요.",
      "<b>평가 로직</b>: (1) 모든 요청은 <b>기본 거부(implicit deny)</b>로 시작, (2) 적용되는 정책들에 일치하는 Allow가 있으면 허용 후보, (3) 일치하는 <b>명시적 Deny</b>가 하나라도 있으면 최종 거부(Allow보다 항상 우선), (4) 권한 경계·SCP·세션 정책이 있으면 그 범위 안에서만 허용(교집합). 그래서 '허용했는데 안 된다'면 다른 곳의 Deny나 상한선(SCP·경계)을 의심해요. IAM 정책 시뮬레이터로 결과를 미리 확인할 수 있어요.",
      "<b>관리 방식</b>: (1) <b>AWS 관리형 정책</b> — AWS가 만들고 갱신(ReadOnlyAccess, AmazonS3ReadOnlyAccess 등), 시작하기 편하지만 넓은 경우가 많음, (2) <b>고객 관리형 정책</b> — 직접 작성, 여러 주체에 재사용, 버전 관리 가능 — 운영 환경의 기본, (3) <b>인라인 정책</b> — 특정 사용자·그룹·역할에 직접 포함, 그 주체와 1:1로 묶일 때만. 붙는 위치에 따라 <b>자격 증명 기반</b>·<b>리소스 기반</b>(4-4), 최대 권한을 제한하는 <b>권한 경계(permissions boundary)</b>, 조직 단위 상한인 <b>SCP</b>, AssumeRole 시 거는 <b>세션 정책</b>으로도 나뉘어요. 작성할 때는 Action·Resource를 구체적으로, IAM Access Analyzer의 정책 검증과 '활동 기반 정책 생성'을 활용해요.",
    ],
    points: [
      "정책 = <b>JSON 권한 문서</b>",
      "<b>Effect · Action · Resource · Condition</b> (+ Principal)",
      "<b>기본 거부 → Allow → 명시적 Deny 우선</b>",
      "<b>AWS 관리형 · 고객 관리형 · 인라인</b>",
      "경계 · SCP는 <b>상한선</b> (교집합)",
    ],
    practice: [
      { tag: "Django", text: "django-storages가 업로드할 S3 권한은 AmazonS3FullAccess 대신 고객 관리형 정책으로 's3:GetObject·PutObject·DeleteObject'를 'arn:aws:s3:::my-app-media/*'에, 's3:ListBucket'을 'arn:aws:s3:::my-app-media'에만 허용하세요. 버킷 수준과 객체 수준 ARN이 다르다는 점이 흔한 실수 포인트예요." },
      { tag: "AWS", text: "운영 계정의 위험한 작업(예: CloudTrail 중지, 특정 리전 사용)을 막고 싶다면, 개별 정책을 고치기보다 Organizations의 SCP에 Deny 문장을 두세요. 그 계정의 관리자도 넘을 수 없는 상한선이 돼요." },
    ],
    tables: [{
      title: "정책 요소",
      head: ["요소", "의미", "예"],
      rows: [
        ["Effect", "허용·거부", "Allow"],
        ["Action", "서비스:작업", "s3:GetObject"],
        ["Resource", "대상 ARN", "arn:aws:s3:::bucket/*"],
        ["Condition", "추가 조건", "aws:SourceIp, MFA"],
        ["Principal", "대상 주체 (리소스 정책)", "arn:aws:iam::123…:role/x"],
      ],
    }],
    terms: [
      ["IAM 정책", "권한을 정의하는 JSON 문서"],
      ["명시적 거부", "Deny 문장으로 거부하는 것, 항상 우선"],
      ["고객 관리형 정책", "직접 작성해 여러 주체에 붙이는 정책"],
      ["권한 경계", "주체가 가질 수 있는 최대 권한을 제한하는 정책"],
      ["SCP", "AWS Organizations의 계정 단위 권한 상한 정책"],
    ],
  },

  /* ---------- 4-4 자격 증명 기반 vs 리소스 기반 ---------- */
  {
    id: "identity-resource", file: "ch4/04-identity-resource.html",
    title: "자격 증명 기반 정책 vs 리소스 기반 정책",
    summary: "자격 증명 기반 정책은 주체에 붙어 '내가 할 수 있는 것'을, 리소스 기반 정책은 자원에 붙어 '누가 나를 쓸 수 있는지'를 정한다",
    analogy: {
      icon: "🗝️", title: "개인 출입증 vs 방문 앞 명단",
      text: [
        "<b>개인 출입증</b>에는 '이 사람은 3층·5층 출입 가능'이 적혀 있어요(자격 증명 기반).",
        "<b>방문 앞 명단</b>에는 '이 방은 김 대리와 협력사 A의 박 과장이 들어올 수 있음'이 적혀 있어요(리소스 기반). 다른 회사 사람을 들일 때 특히 써요.",
      ],
    },
    scene: {
      nodes: [
        { id: "role", kind: "box", label: "역할 app-role", x: 30, y: 60, w: 200, h: 50, color: "blue" },
        { id: "ip", kind: "box", label: "자격 증명 기반: s3:GetObject 허용", x: 30, y: 140, w: 260, h: 50, color: "blue", hidden: true },
        { id: "bkt", kind: "box", label: "S3 버킷 reports", x: 560, y: 60, w: 210, h: 50, color: "green" },
        { id: "rp", kind: "box", label: "버킷 정책: Principal = 계정 B 역할", x: 500, y: 140, w: 270, h: 50, color: "green", hidden: true },
        { id: "ext", kind: "box", label: "계정 B의 역할", x: 30, y: 250, w: 200, h: 50, color: "purple", hidden: true },
        { id: "both", kind: "box", label: "교차 계정 = 양쪽 모두 허용 필요", x: 280, y: 250, w: 290, h: 50, color: "red", hidden: true },
      ],
      links: [{ from: "role", to: "bkt" }, { id: "le", from: "ext", to: "bkt", dashed: true, hidden: true }],
    },
    steps: [
      { title: "자격 증명 기반", text: "사용자·그룹·<b>역할에 붙는</b> 정책이에요. '이 주체는 무엇을 할 수 있다'를 적어요. Principal 요소가 없어요.",
        do: [{ show: "ip" }, { hl: "role ip" }] },
      { title: "리소스 기반", text: "S3 버킷·SQS 큐·KMS 키·Lambda 함수 등 <b>자원에 붙는</b> 정책이에요. '<b>누가(Principal)</b> 나에게 무엇을 할 수 있다'를 적어요.",
        do: [{ show: "rp" }, { hl: "bkt rp" }] },
      { title: "같은 계정", text: "같은 계정 안에서는 보통 <b>둘 중 한쪽만 허용</b>해도 접근돼요(명시적 거부가 없다면).",
        do: [{ move: { path: "role bkt", label: "GetObject", color: "blue" } }] },
      { title: "교차 계정", text: "다른 계정의 주체가 접근하려면 <b>자원 쪽 리소스 정책</b>과 <b>주체 쪽 자격 증명 정책</b>이 <b>모두</b> 허용해야 해요.",
        do: [{ show: "ext le both" }, { move: { path: "ext bkt", label: "교차 계정", color: "purple" } }] },
      { title: "신뢰 정책도 리소스 정책", text: "역할의 <b>신뢰 정책</b>(누가 이 역할을 맡을 수 있나)도 역할이라는 자원에 붙은 리소스 기반 정책이에요(4-7).",
        do: [{ hl: "role" }] },
    ],
    explain: [
      "<b>자격 증명 기반 정책(Identity-based policy)</b>은 IAM 사용자·그룹·역할에 연결되는 정책으로, 그 주체가 <b>어떤 자원에 어떤 작업을 할 수 있는지</b>를 정해요. Principal 요소가 없어요(붙은 대상이 곧 주체). 관리형(AWS·고객)과 인라인 형태가 있어요. 대부분의 권한은 이 방식으로 부여해요.",
      "<b>리소스 기반 정책(Resource-based policy)</b>은 자원 자체에 연결되는 인라인 정책으로, <b>어떤 주체(Principal)가 이 자원에 어떤 작업을 할 수 있는지</b>를 정해요. 지원 서비스 예: S3 버킷 정책, SQS 큐 정책, SNS 토픽 정책, KMS 키 정책(키 접근의 기본 통제 수단), Lambda 함수 리소스 정책(다른 서비스·계정의 호출 허용), Secrets Manager, ECR 저장소 정책, 그리고 IAM <b>역할의 신뢰 정책</b>. Principal에는 계정, 사용자, 역할, AWS 서비스(예: s3.amazonaws.com), 페더레이션 주체를 지정할 수 있어요(그룹은 불가).",
      "<b>평가 차이</b>: 같은 계정에서는 자격 증명 기반 정책 또는 리소스 기반 정책 중 한쪽의 허용으로 접근이 가능한 경우가 일반적이에요(KMS 키 정책처럼 리소스 정책이 반드시 허용해야 하는 예외가 있음). <b>교차 계정</b> 접근에서는 자원 소유 계정의 리소스 정책이 상대 주체를 허용하고, 동시에 상대 계정의 자격 증명 정책도 그 작업을 허용해야 해요(양쪽 신뢰). 리소스 정책을 쓰면 역할을 맡지 않고 바로 다른 계정 자원에 접근할 수 있어 편하지만, 실수로 Principal을 \"*\"로 열면 공개가 되므로 IAM Access Analyzer로 외부에 공유된 자원을 점검해요.",
    ],
    points: [
      "<b>자격 증명 기반</b>: 주체에 붙음, '내가 할 수 있는 것'",
      "<b>리소스 기반</b>: 자원에 붙음, <b>Principal</b>로 '누가'",
      "예: <b>S3 버킷 정책 · KMS 키 정책 · Lambda · 신뢰 정책</b>",
      "같은 계정: 보통 <b>한쪽 허용</b>으로 충분",
      "교차 계정: <b>양쪽 모두 허용</b> 필요",
    ],
    practice: [
      { tag: "AWS", text: "다른 회사(계정)가 우리 S3 버킷의 리포트를 읽어 가야 한다면, 버킷 정책의 Principal에 상대 계정의 특정 역할 ARN을 지정하고 Action은 s3:GetObject, Resource는 해당 접두사로 좁히세요. 상대 측에도 그 역할에 같은 권한이 있어야 해요." },
      { tag: "실무", text: "IAM Access Analyzer의 '외부 액세스' 결과를 정기적으로 확인하세요. 버킷 정책·KMS 키·역할 신뢰 정책 등이 계정 밖이나 공개로 열려 있는 자원을 자동으로 찾아 줘요." },
    ],
    tables: [{
      title: "두 정책 유형 비교",
      head: ["", "자격 증명 기반", "리소스 기반"],
      rows: [
        ["붙는 곳", "사용자 · 그룹 · 역할", "S3 · SQS · KMS · Lambda · 역할(신뢰)"],
        ["Principal 요소", "없음", "필수"],
        ["형태", "관리형 · 인라인", "인라인 (자원에 포함)"],
        ["교차 계정", "상대 리소스 정책도 필요", "주체 측 정책도 필요"],
      ],
    }],
    terms: [
      ["자격 증명 기반 정책", "사용자·그룹·역할에 붙는 권한 정책"],
      ["리소스 기반 정책", "자원에 붙어 접근 가능한 주체를 정하는 정책"],
      ["버킷 정책", "S3 버킷에 붙는 리소스 기반 정책"],
      ["교차 계정 접근", "다른 AWS 계정의 자원에 접근하는 것"],
      ["IAM Access Analyzer", "외부 공유·미사용 권한을 분석하는 기능"],
    ],
  },

  /* ---------- 4-5 역할 ---------- */
  {
    id: "roles", file: "ch4/05-roles.html",
    title: "IAM 역할",
    summary: "역할은 장기 자격 증명이 없는 '맡을 수 있는 권한 묶음'이다. 서비스·다른 계정·SSO 사용자가 맡으면 임시 자격 증명을 받는다",
    analogy: {
      icon: "🎭", title: "당번 완장",
      text: [
        "'<b>오늘의 당직자</b>' 완장을 차면 그 시간 동안 당직실 열쇠를 쓸 수 있어요. 완장은 사람에게 붙어 있지 않고, <b>정해진 사람이 잠깐 빌려 차요</b>.",
        "IAM 역할도 <b>누가 찰 수 있는지(신뢰 정책)</b>와 <b>차면 무엇을 할 수 있는지(권한 정책)</b>가 정해진 완장이에요. 시간이 지나면 자동으로 효력이 끝나요.",
      ],
    },
    scene: {
      nodes: [
        { id: "role", kind: "zone", label: "역할 app-role", x: 250, y: 30, w: 300, h: 220, color: "blue" },
        { id: "trust", kind: "box", label: "신뢰 정책: 누가 맡을 수 있나", x: 270, y: 75, w: 260, h: 50, color: "orange" },
        { id: "perm", kind: "box", label: "권한 정책: 맡으면 무엇을", x: 270, y: 150, w: 260, h: 50, color: "green" },
        { id: "svc", kind: "box", label: "AWS 서비스 (EC2 등)", x: 30, y: 40, w: 180, h: 44, color: "purple" },
        { id: "acct", kind: "box", label: "다른 계정", x: 30, y: 110, w: 180, h: 44, color: "purple" },
        { id: "sso", kind: "box", label: "SSO · 외부 IdP", x: 30, y: 180, w: 180, h: 44, color: "purple" },
        { id: "tmp", kind: "box", label: "임시 자격 증명 (만료됨)", x: 590, y: 115, w: 180, h: 60, color: "green", hidden: true },
        { id: "no", kind: "box", label: "장기 비밀번호·액세스 키 없음", x: 250, y: 280, w: 300, h: 44, color: "red", hidden: true },
      ],
      links: [{ from: "svc", to: "trust" }, { from: "acct", to: "trust" }, { from: "sso", to: "trust" }, { id: "lt", from: "perm", to: "tmp", hidden: true }],
    },
    steps: [
      { title: "역할", text: "특정 사람에게 묶이지 않은 <b>권한 묶음</b>이에요. 허락된 주체가 <b>맡아서(assume)</b> 쓰고, 맡는 동안만 그 권한을 가져요.",
        do: [{ hl: "role" }] },
      { title: "신뢰 정책", text: "<b>누가 이 역할을 맡을 수 있는지</b> 정해요(예: ec2.amazonaws.com, 다른 계정, SAML·OIDC 공급자).",
        do: [{ hl: "trust" }, { move: { path: "svc trust", label: "맡기", color: "purple" } }] },
      { title: "권한 정책", text: "역할을 맡은 세션이 <b>무엇을 할 수 있는지</b> 정해요. 일반 자격 증명 기반 정책이에요.",
        do: [{ hl: "perm" }] },
      { title: "임시 자격 증명", text: "역할을 맡으면 STS가 <b>만료되는 임시 자격 증명</b>을 줘요. 유출돼도 피해 시간이 짧고 교체가 자동이에요.",
        do: [{ show: "tmp lt no" }, { move: { path: "perm tmp", label: "STS 발급", color: "green" } }] },
      { title: "언제 쓰나", text: "<b>AWS 서비스에 권한 주기</b>(EC2·Lambda·ECS), <b>교차 계정 접근</b>, <b>SSO·페더레이션</b>, CI/CD(OIDC) — 장기 키를 대신하는 기본 수단이에요.",
        do: [{ hl: "svc acct sso" }] },
    ],
    explain: [
      "<b>IAM 역할(Role)</b>은 권한 정책을 가진 IAM 신원이지만, 사용자와 달리 <b>특정인과 연결되지 않고 장기 자격 증명(비밀번호·액세스 키)이 없어요</b>. 허락된 주체가 역할을 <b>맡으면(assume)</b> AWS STS(Security Token Service)가 <b>임시 보안 자격 증명</b>(액세스 키 ID, 비밀 키, 세션 토큰, 만료 시각)을 발급하고, 그 세션은 역할의 권한으로 동작해요. 만료되면 자동으로 무효가 되니 유출 위험이 작아요.",
      "<b>두 개의 정책</b>: (1) <b>신뢰 정책(trust policy)</b> — 역할에 붙은 리소스 기반 정책으로, 누가 sts:AssumeRole(또는 AssumeRoleWithWebIdentity·WithSAML)을 할 수 있는지 Principal로 지정해요. 예: Service: ec2.amazonaws.com, AWS: arn:aws:iam::111122223333:root, Federated: OIDC 공급자. (2) <b>권한 정책(permissions policy)</b> — 역할 세션이 할 수 있는 작업을 정하는 자격 증명 기반 정책. 필요하면 권한 경계로 최대 권한을 제한해요.",
      "<b>대표 사용처</b>: (1) <b>서비스 역할</b> — EC2(인스턴스 프로파일, 4-6), Lambda 실행 역할, ECS 작업 역할처럼 AWS 서비스가 사용자를 대신해 다른 AWS API를 호출, (2) <b>서비스 연결 역할</b> — AWS 서비스가 미리 정의해 자동 생성하는 역할, (3) <b>교차 계정 접근</b> — 다른 계정의 주체가 이 계정 자원을 쓰도록 허용, (4) <b>페더레이션</b> — IAM Identity Center·SAML·OIDC로 로그인한 사람에게 권한 부여, (5) <b>CI/CD</b> — GitHub Actions 등이 OIDC로 역할을 맡아 키 없이 배포. 원칙은 '<b>장기 키가 필요해 보이는 곳은 대부분 역할로 바꿀 수 있다</b>'예요.",
    ],
    points: [
      "역할 = <b>장기 자격 증명 없는</b> 맡을 수 있는 권한 묶음",
      "<b>신뢰 정책</b>(누가) + <b>권한 정책</b>(무엇을)",
      "맡으면 STS가 <b>임시 자격 증명</b> 발급",
      "서비스 역할 · 교차 계정 · SSO · <b>OIDC(CI/CD)</b>",
      "장기 키 대신 <b>역할</b>이 기본",
    ],
    practice: [
      { tag: "Django", text: "GitHub Actions에서 Django 앱을 배포할 때 액세스 키를 Secrets에 넣는 대신, AWS에 GitHub OIDC 공급자를 등록하고 신뢰 정책에서 특정 저장소·브랜치만 역할을 맡게 하세요. 키 교체나 유출 걱정이 사라져요." },
      { tag: "AWS", text: "Lambda 함수마다 실행 역할을 따로 만들고, 그 함수가 쓰는 테이블·버킷만 허용하세요. 하나의 넓은 역할을 여러 함수가 공유하면 한 함수의 취약점이 전체 데이터로 번질 수 있어요." },
    ],
    tables: [{
      title: "IAM 사용자 vs 역할",
      head: ["", "IAM 사용자", "IAM 역할"],
      rows: [
        ["자격 증명", "장기 (비밀번호 · 액세스 키)", "임시 (STS)"],
        ["연결", "특정 사람·시스템", "맡는 주체 누구나 (신뢰 정책 범위)"],
        ["정책", "권한 정책", "신뢰 정책 + 권한 정책"],
        ["주 용도", "예외적 사용", "서비스 · 교차 계정 · SSO · CI/CD"],
      ],
    }],
    terms: [
      ["IAM 역할", "임시로 맡아 쓰는 권한 신원"],
      ["신뢰 정책", "역할을 맡을 수 있는 주체를 정하는 정책"],
      ["STS", "임시 보안 자격 증명을 발급하는 AWS 서비스"],
      ["서비스 연결 역할", "AWS 서비스가 미리 정의해 사용하는 역할"],
      ["OIDC 페더레이션", "외부 ID 토큰으로 역할을 맡는 방식"],
    ],
  },

  /* ---------- 4-6 인스턴스 프로파일 ---------- */
  {
    id: "instance-profiles", file: "ch4/06-instance-profiles.html",
    title: "인스턴스 프로파일",
    summary: "인스턴스 프로파일은 EC2에 IAM 역할을 전달하는 컨테이너다. 인스턴스 안의 앱은 메타데이터 서비스로 자동 교체되는 임시 자격 증명을 받는다",
    analogy: {
      icon: "🪪", title: "차량에 꽂는 하이패스 카드",
      text: [
        "운전자가 매번 요금을 내지 않도록 <b>차에 하이패스 카드</b>를 꽂아 두면, 톨게이트에서 자동으로 처리돼요.",
        "인스턴스 프로파일은 <b>EC2에 꽂아 두는 역할 카드</b>예요. 앱은 키를 몰라도 AWS를 호출할 수 있고, 카드 정보(자격 증명)는 알아서 갱신돼요.",
      ],
    },
    scene: {
      nodes: [
        { id: "role", kind: "box", label: "역할 web-role (S3 읽기)", x: 30, y: 40, w: 230, h: 50, color: "blue" },
        { id: "prof", kind: "box", label: "인스턴스 프로파일 web-role", x: 30, y: 140, w: 230, h: 50, color: "orange" },
        { id: "ec2", kind: "zone", label: "EC2 인스턴스", x: 320, y: 30, w: 300, h: 260, color: "orange" },
        { id: "imds", kind: "box", label: "메타데이터 서비스 (IMDSv2)", x: 340, y: 80, w: 260, h: 46, color: "purple" },
        { id: "app", kind: "box", label: "앱 · boto3 · AWS CLI", x: 340, y: 190, w: 260, h: 46, color: "green" },
        { id: "s3", kind: "box", label: "S3", x: 670, y: 190, w: 100, h: 46, color: "green" },
        { id: "rot", kind: "box", label: "만료 전 자동 갱신", x: 640, y: 80, w: 130, h: 46, color: "blue", hidden: true },
        { id: "pass", kind: "box", label: "연결하려면 iam:PassRole 권한 필요", x: 30, y: 300, w: 590, h: 40, color: "red", hidden: true },
      ],
      links: [{ from: "role", to: "prof" }, { from: "prof", to: "imds" }, { from: "imds", to: "app" }, { from: "app", to: "s3" }],
    },
    steps: [
      { title: "컨테이너", text: "EC2는 역할을 직접 받지 않고 <b>인스턴스 프로파일</b>이라는 그릇을 통해 받아요. 프로파일 하나에 <b>역할 하나</b>가 들어가요.",
        do: [{ hl: "role prof" }, { move: { path: "role prof", label: "담기", color: "blue" } }] },
      { title: "콘솔은 자동 생성", text: "콘솔에서 EC2용 역할을 만들면 <b>같은 이름의 인스턴스 프로파일</b>이 자동으로 생겨요. CLI·IaC에서는 따로 만들어 연결해요.",
        do: [{ hl: "prof" }] },
      { title: "자격 증명 전달", text: "인스턴스에 연결하면 <b>메타데이터 서비스</b>가 역할의 임시 자격 증명을 제공해요.",
        do: [{ move: { path: "prof imds", label: "역할 연결", color: "orange" } }] },
      { title: "앱은 키 없이", text: "boto3·CLI는 자격 증명 체인에서 <b>메타데이터를 자동으로</b> 찾아요. 코드에 키가 없고, 만료 전에 자동 갱신돼요.",
        do: [{ show: "rot" }, { move: { path: "imds app s3", label: "임시 자격 증명", color: "green" } }] },
      { title: "PassRole", text: "인스턴스에 역할을 붙이는 사람에게는 <b>iam:PassRole</b> 권한이 필요해요. 아무 역할이나 붙여 권한을 키우는 것을 막는 장치예요.",
        do: [{ show: "pass" }, { hl: "pass" }] },
    ],
    explain: [
      "<b>인스턴스 프로파일(Instance Profile)</b>은 EC2 인스턴스에 IAM 역할 정보를 전달하기 위한 <b>컨테이너</b>예요. 하나의 인스턴스 프로파일에는 <b>하나의 역할</b>만 담을 수 있고, 인스턴스에는 하나의 인스턴스 프로파일을 연결해요. 콘솔에서 EC2 사용 사례로 역할을 만들면 같은 이름의 인스턴스 프로파일이 자동 생성되지만, CLI·CloudFormation·Terraform에서는 aws_iam_instance_profile처럼 따로 만들어 역할을 넣어야 해요. 실행 중인 인스턴스에도 프로파일을 연결·교체할 수 있어요.",
      "<b>동작 방식</b>: 역할의 신뢰 정책에는 Principal로 ec2.amazonaws.com이 있어야 해요. 인스턴스가 시작되면 EC2가 역할을 맡아 임시 자격 증명을 받고, 인스턴스 안에서는 <b>인스턴스 메타데이터 서비스</b>(http://169.254.169.254/latest/meta-data/iam/security-credentials/역할명)로 그 자격 증명을 조회할 수 있어요. AWS SDK와 CLI는 기본 자격 증명 체인에서 환경 변수·설정 파일이 없으면 메타데이터를 자동으로 사용하고, 자격 증명이 <b>만료되기 전에 자동 갱신</b>돼요. 그래서 코드·설정 파일에 액세스 키가 전혀 필요 없어요.",
      "<b>보안 포인트</b>: (1) 인스턴스에 역할을 연결하려면 그 작업을 하는 사람(또는 오토 스케일링·IaC의 실행 역할)에게 해당 역할에 대한 <b>iam:PassRole</b> 권한이 필요해요 — 낮은 권한 사용자가 관리자 역할을 인스턴스에 붙여 권한 상승하는 것을 막아요. (2) 인스턴스 안의 모든 프로세스가 같은 자격 증명을 얻을 수 있으니 역할 권한은 최소로. (3) SSRF 취약점으로 메타데이터 자격 증명을 탈취당하는 사례가 있어 <b>IMDSv2를 강제</b>하고 홉 제한을 설정해요. 컨테이너(ECS)에서는 인스턴스 역할 대신 <b>작업 역할</b>을, EKS에서는 파드 단위 역할(IRSA·Pod Identity)을 써서 더 세밀하게 나눠요.",
    ],
    points: [
      "인스턴스 프로파일 = EC2에 역할을 전달하는 <b>컨테이너</b>",
      "프로파일당 <b>역할 1개</b>, 콘솔은 <b>자동 생성</b>",
      "자격 증명은 <b>메타데이터 서비스</b>로 제공·<b>자동 갱신</b>",
      "연결하려면 <b>iam:PassRole</b>",
      "<b>IMDSv2</b> 강제, 컨테이너는 <b>작업 역할</b>",
    ],
    practice: [
      { tag: "Django", text: "EC2의 Django가 S3·SES·Parameter Store를 쓴다면, 그 세 서비스의 필요한 작업만 허용한 역할을 인스턴스 프로파일로 붙이세요. settings.py에서 AWS_ACCESS_KEY_ID 설정을 지우면 boto3가 자동으로 메타데이터 자격 증명을 써요." },
      { tag: "AWS", text: "Terraform으로 EC2를 만들 때 'InvalidParameterValue: Value (xxx) for parameter iamInstanceProfile.name is invalid' 오류가 나면, 역할 이름을 넣었는지 확인하세요. 필요한 건 aws_iam_instance_profile 리소스의 이름이에요." },
    ],
    tables: [{
      title: "워크로드별 역할 전달 방식",
      head: ["실행 환경", "전달 방식"],
      rows: [
        ["EC2", "인스턴스 프로파일"],
        ["Lambda", "실행 역할"],
        ["ECS 작업", "작업 역할 (+ 작업 실행 역할)"],
        ["EKS 파드", "IRSA · EKS Pod Identity"],
        ["GitHub Actions", "OIDC로 AssumeRoleWithWebIdentity"],
      ],
    }],
    terms: [
      ["인스턴스 프로파일", "EC2에 IAM 역할을 전달하는 컨테이너"],
      ["iam:PassRole", "서비스에 역할을 넘겨줄 수 있게 하는 권한"],
      ["자격 증명 체인", "SDK가 자격 증명을 찾는 우선순위 순서"],
      ["작업 역할", "ECS 작업 컨테이너가 쓰는 IAM 역할"],
    ],
  },

  /* ---------- 4-7 역할 맡기 ---------- */
  {
    id: "assume-role", file: "ch4/07-assume-role.html",
    title: "역할 맡기 (AssumeRole)",
    summary: "STS AssumeRole을 호출하면 신뢰 정책을 확인한 뒤 역할의 임시 자격 증명을 준다. 교차 계정·권한 전환·외부 연동의 기본 메커니즘이다",
    analogy: {
      icon: "🔄", title: "방문증 교환",
      text: [
        "협력사 직원이 우리 회사에 오면 <b>자기 사원증을 보여 주고(인증)</b>, 명단에 있으면 <b>몇 시간짜리 방문증</b>을 받아요.",
        "AssumeRole도 '내 신원 증명 → <b>신뢰 정책 명단 확인</b> → 시간제한 있는 <b>임시 자격 증명</b>' 순서예요. 방문증을 차는 동안은 원래 사원증 권한이 아니라 <b>방문증 권한</b>으로만 움직여요.",
      ],
    },
    scene: {
      nodes: [
        { id: "a", kind: "zone", label: "계정 A (개발)", x: 20, y: 20, w: 230, h: 300, color: "blue" },
        { id: "user", kind: "box", label: "사용자·역할 dev", x: 40, y: 70, w: 190, h: 46, color: "blue" },
        { id: "sts", kind: "box", label: "AWS STS: AssumeRole", x: 290, y: 70, w: 210, h: 46, color: "purple" },
        { id: "b", kind: "zone", label: "계정 B (운영)", x: 540, y: 20, w: 240, h: 300, color: "green" },
        { id: "role", kind: "box", label: "역할 deploy-role", x: 560, y: 70, w: 200, h: 46, color: "green" },
        { id: "trust", kind: "box", label: "신뢰: 계정 A의 dev 허용", x: 560, y: 140, w: 200, h: 46, color: "orange" },
        { id: "cred", kind: "box", label: "키 ID · 비밀 키 · 세션 토큰 · 만료", x: 270, y: 200, w: 250, h: 50, color: "purple", hidden: true },
        { id: "res", kind: "box", label: "계정 B 자원", x: 560, y: 250, w: 200, h: 46, color: "green", hidden: true },
      ],
      links: [{ from: "user", to: "sts" }, { from: "sts", to: "role" }, { from: "role", to: "trust", dashed: true }],
    },
    steps: [
      { title: "요청", text: "계정 A의 dev가 <b>sts:AssumeRole</b>로 계정 B의 deploy-role ARN을 지정해 요청해요. dev에게도 이 호출 권한이 있어야 해요.",
        do: [{ move: { path: "user sts", label: "AssumeRole", color: "blue" } }] },
      { title: "신뢰 정책 확인", text: "STS는 deploy-role의 <b>신뢰 정책</b>이 계정 A의 dev를 허용하는지 확인해요. 조건(MFA·ExternalId)도 검사해요.",
        do: [{ hl: "trust" }, { move: { path: "sts role", label: "확인", color: "orange" } }] },
      { title: "임시 자격 증명", text: "통과하면 <b>액세스 키 ID·비밀 키·세션 토큰</b>과 만료 시각을 돌려줘요. 기본 1시간, 역할 설정에 따라 최대 12시간이에요.",
        do: [{ show: "cred" }, { move: { path: "sts cred", label: "발급", color: "purple" } }] },
      { title: "역할 권한으로 작업", text: "그 자격 증명으로 호출하면 <b>원래 권한이 아니라 역할의 권한</b>으로 계정 B 자원을 다뤄요. CloudTrail에 세션 이름이 남아요.",
        do: [{ show: "res" }, { move: { path: "cred res", label: "역할 권한", color: "green" } }] },
      { title: "변형들", text: "콘솔 <b>역할 전환</b>, CLI 프로필의 role_arn, OIDC 토큰으로 맡는 <b>AssumeRoleWithWebIdentity</b>, SAML용 AssumeRoleWithSAML이 같은 원리예요.",
        do: [{ hl: "sts" }] },
    ],
    explain: [
      "<b>역할 맡기(Assuming a role)</b>는 AWS STS API로 역할의 임시 자격 증명을 얻는 과정이에요. API는 (1) <b>AssumeRole</b> — 이미 AWS 자격 증명을 가진 주체(사용자·다른 역할 세션)가 호출, 교차 계정 접근과 권한 전환에 사용, (2) <b>AssumeRoleWithWebIdentity</b> — OIDC 토큰(GitHub Actions, EKS 서비스 계정, Cognito 등)으로 맡기, (3) <b>AssumeRoleWithSAML</b> — 사내 IdP의 SAML 어설션으로 맡기예요. 결과로 AccessKeyId, SecretAccessKey, <b>SessionToken</b>, Expiration이 반환되고, 이후 요청에 세 값을 모두 써야 해요.",
      "<b>허용 조건</b>: (1) 대상 역할의 <b>신뢰 정책</b>이 호출 주체를 Principal로 허용해야 하고, (2) 교차 계정이라면 호출 주체 쪽 자격 증명 정책도 해당 역할 ARN에 대한 sts:AssumeRole을 허용해야 해요(양쪽 신뢰). 신뢰 정책 조건으로 aws:MultiFactorAuthPresent(MFA 필수), <b>sts:ExternalId</b>(외부 SaaS가 우리 계정 역할을 맡을 때 '혼동된 대리인' 문제 방지), 소스 IP 등을 걸 수 있어요. 세션 기간은 기본 1시간이고 역할의 최대 세션 기간(최대 12시간) 안에서 지정해요. 역할 세션이 다시 다른 역할을 맡는 <b>역할 체이닝</b>은 세션이 최대 1시간으로 제한돼요.",
      "<b>실무 활용</b>: (1) 여러 계정 운영 — 사용자는 한 곳(또는 Identity Center)에서 로그인하고 각 계정의 역할로 전환, (2) CLI — ~/.aws/config에 role_arn과 source_profile을 적은 프로필로 자동 AssumeRole, (3) 콘솔 '역할 전환', (4) 평소엔 읽기 권한, 위험한 작업 때만 관리자 역할을 맡는 <b>권한 분리</b>, (5) CI/CD는 OIDC로 키 없이 배포. 세션 이름(RoleSessionName)을 사람·작업을 알 수 있게 정하면 CloudTrail에서 누가 무엇을 했는지 추적하기 쉬워요.",
    ],
    points: [
      "<b>sts:AssumeRole</b> → 역할의 <b>임시 자격 증명</b>",
      "결과: <b>키 ID · 비밀 키 · 세션 토큰 · 만료</b>",
      "<b>신뢰 정책</b> 허용 + (교차 계정) 호출자 쪽 허용",
      "조건: <b>MFA · ExternalId</b>, 기본 1시간·최대 12시간",
      "변형: <b>WithWebIdentity(OIDC) · WithSAML · 역할 전환</b>",
    ],
    practice: [
      { tag: "AWS", text: "~/.aws/config에 '[profile prod] role_arn = arn:aws:iam::<운영계정>:role/ops, source_profile = default, mfa_serial = …'처럼 설정하면 'aws s3 ls --profile prod'만으로 MFA 확인 후 자동으로 역할을 맡아요. 운영 계정에 장기 키를 둘 필요가 없어요." },
      { tag: "실무", text: "외부 모니터링·비용 분석 SaaS가 '우리 계정 역할을 만들어 달라'고 하면, 신뢰 정책에 그 회사 계정과 함께 그쪽이 발급한 ExternalId 조건을 반드시 넣으세요. 다른 고객이 우리 역할 ARN을 알아도 맡을 수 없게 돼요." },
    ],
    tables: [{
      title: "STS AssumeRole 계열 API",
      head: ["API", "입력 신원", "대표 사용처"],
      rows: [
        ["AssumeRole", "AWS 자격 증명", "교차 계정 · 권한 전환 · CLI 프로필"],
        ["AssumeRoleWithWebIdentity", "OIDC 토큰", "GitHub Actions · EKS · Cognito"],
        ["AssumeRoleWithSAML", "SAML 어설션", "사내 IdP 페더레이션"],
        ["GetSessionToken", "IAM 사용자 + MFA", "MFA 세션 (역할 아님)"],
      ],
    }],
    terms: [
      ["AssumeRole", "역할의 임시 자격 증명을 받는 STS API"],
      ["세션 토큰", "임시 자격 증명에 함께 쓰는 토큰"],
      ["ExternalId", "제3자의 역할 오용을 막는 신뢰 정책 조건 값"],
      ["역할 체이닝", "역할 세션으로 다른 역할을 다시 맡는 것"],
      ["RoleSessionName", "CloudTrail에 남는 역할 세션 식별 이름"],
    ],
  },
];
