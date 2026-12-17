/* 챕터 7. 인증 */
window.BOOK.chapters.find((c) => c.id === "ch7").concepts = [
  /* ---------- 7-1 인증 개요 ---------- */
  {
    id: "auth", file: "ch7/01-auth.html",
    title: "인증과 인가",
    summary: "너는 누구인가(인증)와 너는 이걸 해도 되는가(인가). 로그인 후에는 '증표'로 매 요청을 확인한다",
    analogy: {
      icon: "🏨", title: "호텔 체크인과 카드키",
      text: [
        "프런트에서 <b>여권을 보여 주고 본인 확인</b>을 받아요(인증). 그러면 <b>카드키</b>를 줘요. 이후엔 여권 없이 카드키만 대면 돼요.",
        "카드키로 <b>내 방과 헬스장은 열리지만 다른 방은 안 열려요</b>(인가). 체크아웃하면 카드키는 무효가 돼요(로그아웃·만료).",
      ],
    },
    scene: {
      nodes: [
        { id: "u", icon: "🧑", label: "사용자", x: 90, y: 175, size: 50 },
        { id: "login", kind: "box", label: "① 인증: ID + 비밀번호 (+ MFA)", x: 250, y: 30, w: 300, h: 40, color: "blue" },
        { id: "cred", kind: "box", label: "② 증표 발급: 세션 쿠키 / 토큰", x: 250, y: 100, w: 300, h: 40, color: "green", hidden: true },
        { id: "authz", kind: "box", label: "③ 인가: 이 자원에 권한이 있나?", x: 250, y: 230, w: 300, h: 40, color: "orange", hidden: true },
        { id: "srv", icon: "🐍", label: "서버", x: 700, y: 175, size: 52 },
      ],
      links: [{ from: "u", to: "srv", dashed: true }],
    },
    steps: [
      { title: "인증 (Authentication)", text: "<b>누구인지 확인</b>하는 과정이에요. 아는 것(비밀번호), 가진 것(휴대폰·보안 키), 나 자신(지문·얼굴) 중 하나 이상으로 증명해요. 두 가지 이상이면 <b>MFA</b>예요.",
        do: [{ hl: "login" }, { move: { path: "u srv", label: "ID + PW", color: "blue" } }] },
      { title: "증표를 발급", text: "HTTP는 무상태라 매 요청마다 비밀번호를 보낼 수 없어요. 로그인에 성공하면 서버가 <b>증표</b>(세션 쿠키나 토큰)를 주고, 이후 요청엔 이 증표만 붙여요.",
        do: [{ show: "cred" }, { move: { path: "srv u", label: "세션 / 토큰", color: "green" } }] },
      { title: "매 요청마다 확인", text: "서버는 요청마다 증표를 검증해 <b>요청한 사람이 누구인지</b> 알아내요. 증표가 없거나 만료되면 <b>401</b>이에요.",
        do: [{ move: { path: "u srv", label: "GET /orders + 증표", color: "green" } }] },
      { title: "인가 (Authorization)", text: "누군지 안 다음, <b>이 행동을 해도 되는지</b> 판단해요. 역할 기반(RBAC: 관리자·직원), 속성 기반(ABAC: 소유자·부서), 객체 단위 권한. 권한이 없으면 <b>403</b>이에요.",
        do: [{ show: "authz" }, { hl: "authz" }] },
      { title: "인증 방식 지도", text: "이 챕터에서 볼 방식: <b>Basic</b>(가장 단순), <b>세션 쿠키</b>(전통 웹), <b>토큰·JWT</b>(API·모바일), <b>OAuth</b>(권한 위임), <b>OpenID Connect</b>(소셜 로그인), <b>SAML</b>(기업 SSO).",
        do: [{ note: { id: "n1", x: 400, y: 300, text: "Basic · 쿠키 · 토큰 · JWT · OAuth · OIDC · SAML", color: "purple" } }] },
    ],
    explain: [
      "<b>인증(AuthN)</b>은 신원 확인, <b>인가(AuthZ)</b>는 접근 권한 결정이에요. 인증 요소: 지식(비밀번호, PIN), 소유(TOTP 앱, SMS, 보안 키), 생체(지문, 얼굴). <b>MFA</b>는 서로 다른 종류의 요소를 2개 이상 쓰는 것이고, 최근에는 피싱에 강한 <b>패스키</b>(WebAuthn/FIDO2, 기기의 공개 키 암호)가 비밀번호를 대체하는 추세예요.",
      "<b>비밀번호 저장</b>: 절대 평문·가역 암호화로 저장하지 않고, 느린 단방향 해시(<b>Argon2id</b>, bcrypt, scrypt, PBKDF2)에 사용자별 솔트를 더해 저장해요. 로그인 보호: 레이트 리밋·계정 잠금, 유출 비밀번호 차단, 오류 메시지 통일('ID 또는 비밀번호가 틀렸습니다'로 계정 존재 여부를 숨김), 로그인 후 세션 ID 재발급(세션 고정 공격 방지).",
      "<b>인가 모델</b>: RBAC(역할 → 권한), ABAC(속성·조건 기반 정책), ReBAC(관계 기반, Google Zanzibar·OpenFGA). OWASP API Top 10 1위가 <b>BOLA</b>(객체 수준 인가 누락: /orders/43을 남이 조회)일 정도로, 인증보다 인가 누락이 더 흔한 사고예요. '로그인했는가'와 '이 객체의 주인인가'를 따로 검사해야 해요.",
    ],
    points: [
      "<b>인증</b> = 누구인가 (401) / <b>인가</b> = 해도 되는가 (403)",
      "로그인 후 <b>증표</b>(세션·토큰)로 매 요청 확인",
      "비밀번호는 <b>Argon2id·bcrypt</b> 해시 + 솔트",
      "<b>MFA·패스키</b>로 피싱·유출 대비",
      "가장 흔한 사고 = <b>객체 단위 인가 누락 (BOLA)</b>",
    ],
    practice: [
      { tag: "Django", text: "Django는 기본으로 PBKDF2 해시를 쓰고, PASSWORD_HASHERS 맨 앞에 Argon2PasswordHasher를 두면(argon2-cffi 설치) 다음 로그인 때 자동으로 Argon2로 재해시돼요. 인가는 @permission_required나 DRF의 permission_classes(IsAuthenticated + 커스텀 IsOwner)로 처리해요." },
      { tag: "DRF", text: "BOLA 방지의 기본은 get_queryset()에서 return Order.objects.filter(owner=self.request.user)처럼 '내 것만' 조회하게 하는 거예요. 그러면 남의 ID를 넣어도 404가 나서 존재 여부도 숨겨져요. has_object_permission만 믿으면 목록 API에서 새는 경우가 있어요." },
    ],
    tables: [{
      title: "인증 vs 인가",
      head: ["", "인증 (AuthN)", "인가 (AuthZ)"],
      rows: [
        ["질문", "너는 누구인가?", "이걸 해도 되는가?"],
        ["시점", "먼저 (로그인·요청마다 증표 검증)", "인증 후"],
        ["실패 코드", "401 Unauthorized", "403 Forbidden (또는 404로 숨김)"],
        ["예", "비밀번호, MFA, 토큰 검증", "관리자만 삭제, 본인 주문만 조회"],
      ],
    }, {
      title: "인증 방식 한눈에",
      head: ["방식", "증표", "주 용도"],
      rows: [["Basic", "매 요청 ID:PW", "내부 도구, 간단한 API"], ["세션 쿠키", "세션 ID (서버 저장)", "전통적 웹앱"], ["토큰 / JWT", "Bearer 토큰", "API, SPA, 모바일"], ["OAuth 2.0", "액세스 토큰 (위임)", "다른 서비스 API 접근 허락"], ["OpenID Connect", "ID 토큰", "소셜 로그인, SSO"], ["SAML", "XML 어설션", "기업 SSO"]],
    }],
    terms: [
      ["인증 (AuthN)", "사용자가 누구인지 확인하는 것"],
      ["인가 (AuthZ)", "확인된 사용자에게 허용된 행동을 결정하는 것"],
      ["MFA", "서로 다른 인증 요소 2개 이상을 쓰는 다중 인증"],
      ["패스키", "공개 키 암호 기반의 비밀번호 없는 인증 (WebAuthn)"],
      ["RBAC", "역할 기반 접근 제어"],
      ["BOLA", "객체 수준 인가 누락 취약점"],
    ],
  },

  /* ---------- 7-2 Basic ---------- */
  {
    id: "basic-auth", file: "ch7/02-basic-auth.html",
    title: "Basic 인증",
    summary: "요청마다 ID:비밀번호를 Base64로 실어 보낸다. 가장 단순하지만 HTTPS 없이는 그대로 노출된다",
    analogy: {
      icon: "🚪", title: "문 앞에서 매번 암호 말하기",
      text: [
        "건물에 들어갈 때마다 경비원에게 <b>이름과 비밀번호를 소리 내어</b> 말해요. 카드키 같은 건 없어요.",
        "단순하지만, 누가 옆에서 듣고 있으면(<b>암호화 안 된 통신</b>) 그대로 알려져요. 그리고 '로그아웃'이라는 개념도 없어요.",
      ],
    },
    scene: {
      nodes: [
        { id: "c", icon: "💻", label: "클라이언트", x: 90, y: 175, size: 50 },
        { id: "srv", icon: "🐍", label: "서버", x: 700, y: 175, size: 52 },
        { id: "h", kind: "box", label: "Authorization: Basic aG9vZGllOnBhc3M=", x: 230, y: 30, w: 340, h: 40, color: "blue", hidden: true },
        { id: "dec", kind: "box", label: "Base64 디코딩 → hoodie:pass (암호화 아님!)", x: 230, y: 290, w: 340, h: 40, color: "red", hidden: true },
      ],
      links: [{ from: "c", to: "srv" }],
    },
    steps: [
      { title: "401 + 도전", text: "인증 없이 요청하면 서버가 <b>401</b>과 함께 <code>WWW-Authenticate: Basic realm=\"admin\"</code>을 돌려줘요. 브라우저는 이걸 보고 로그인 팝업을 띄워요.",
        do: [{ move: [{ path: "c srv", label: "GET /admin", color: "gray" }, { path: "srv c", label: "401 + WWW-Authenticate", color: "orange", delay: 900 }] }] },
      { title: "ID:PW를 Base64로", text: "클라이언트는 <code>아이디:비밀번호</code>를 <b>Base64</b>로 인코딩해 Authorization 헤더에 넣어요.",
        do: [{ show: "h" }, { hl: "h" }, { move: { path: "c srv", label: "Basic aG9v…", color: "blue" } }] },
      { title: "Base64는 암호화가 아니다", text: "Base64는 누구나 바로 되돌릴 수 있는 <b>인코딩</b>이에요. HTTP로 보내면 비밀번호가 사실상 평문으로 노출돼요. <b>HTTPS가 필수</b>예요.",
        do: [{ show: "dec" }, { hl: "dec" }] },
      { title: "매 요청마다 비밀번호", text: "세션이 없어서 <b>모든 요청</b>에 비밀번호가 실려요. 노출 기회가 많고, 서버는 매번 느린 해시 검증을 해야 해요. 표준 로그아웃도 없어요.",
        do: [{ move: [{ path: "c srv", label: "Basic …", color: "blue" }, { path: "c srv", label: "Basic …", color: "blue", delay: 400 }, { path: "c srv", label: "Basic …", color: "blue", delay: 800 }] }] },
      { title: "그래도 쓰이는 곳", text: "서버 간 내부 호출, 스테이징 서버 전체 잠금(Nginx auth_basic), 웹훅 수신 검증, 간단한 관리 도구처럼 <b>단순함이 더 중요한</b> 곳에서 HTTPS와 함께 써요.",
        do: [{ note: { id: "n1", x: 400, y: 120, text: "HTTPS + 내부·임시 용도로만", color: "orange" } }] },
    ],
    explain: [
      "<b>HTTP Basic 인증</b>(RFC 7617)은 HTTP 표준 인증 방식이에요. 흐름: 서버가 401 + WWW-Authenticate: Basic realm=\"…\" → 클라이언트가 Authorization: Basic base64(user:password) → 서버가 디코딩 후 검증. 브라우저는 자격 증명을 기억해 같은 realm에 자동으로 다시 보내요.",
      "약점: Base64는 인코딩일 뿐이라 <b>TLS 없이는 평문 전송</b>과 같고, 매 요청 비밀번호 전송, 서버 측 로그아웃·만료 불가, CSRF에 취약(브라우저가 자동 전송), 브라우저 팝업 UI를 꾸밀 수 없음, 레이트 리밋 없으면 무차별 대입에 노출. 비슷한 표준으로 Digest 인증이 있었지만 지금은 거의 쓰지 않아요.",
      "실무 용도: <b>스테이징·사내 도구 잠금</b>(Nginx auth_basic + htpasswd), 서버 간 API 호출(HTTPS + 전용 계정), CI에서 패키지 저장소 접근, 웹훅 송신 측 인증. 사람 사용자용 서비스 로그인에는 세션이나 토큰을 쓰고, API 키를 Basic 형식(키:빈칸)으로 받는 서비스도 있어요(예: Stripe는 API 키를 Basic 인증 사용자명으로도 받아요).",
    ],
    points: [
      "<b>Authorization: Basic base64(id:pw)</b>",
      "Base64 = <b>인코딩</b>, 암호화가 아니다 → <b>HTTPS 필수</b>",
      "매 요청 비밀번호 전송, <b>로그아웃·만료 없음</b>",
      "401 + <b>WWW-Authenticate</b>로 브라우저 팝업",
      "스테이징 잠금·내부 호출 같은 <b>단순 용도</b>에",
    ],
    practice: [
      { tag: "Nginx", text: "AWS에 띄운 스테이징 서버를 외부에서 못 보게 하려면 htpasswd -c /etc/nginx/.htpasswd hoodie로 계정을 만들고 location / { auth_basic \"Staging\"; auth_basic_user_file /etc/nginx/.htpasswd; }를 넣으면 돼요. 헬스 체크 경로(/health)는 auth_basic off;로 빼 두세요." },
      { tag: "DRF", text: "DRF의 BasicAuthentication은 개발·테스트용으로 편하지만, 운영에서는 DEFAULT_AUTHENTICATION_CLASSES에서 빼는 걸 권해요. 브라우저가 자격 증명을 캐시해 CSRF 위험이 생길 수 있어요." },
    ],
    tables: [{
      title: "인코딩 vs 암호화 vs 해시",
      head: ["", "인코딩 (Base64)", "암호화 (AES)", "해시 (Argon2)"],
      rows: [
        ["되돌리기", "누구나 가능", "키가 있으면 가능", "불가능"],
        ["목적", "형식 변환", "기밀성", "검증·비밀번호 저장"],
        ["예", "Basic 헤더, 이미지 data URL", "TLS, DB 암호화", "비밀번호 저장"],
      ],
    }],
    terms: [
      ["Basic 인증", "ID:비밀번호를 Base64로 매 요청에 보내는 HTTP 인증"],
      ["Base64", "바이너리를 텍스트로 바꾸는 인코딩 (암호화 아님)"],
      ["WWW-Authenticate", "서버가 필요한 인증 방식을 알리는 응답 헤더"],
      ["realm", "같은 자격 증명을 쓰는 보호 영역 이름"],
      ["htpasswd", "웹 서버용 사용자·해시 비밀번호 파일"],
    ],
  },

  /* ---------- 7-3 토큰 ---------- */
  {
    id: "token-auth", file: "ch7/03-token-auth.html",
    title: "토큰 인증",
    summary: "로그인하면 랜덤한 토큰을 받아 Authorization: Bearer로 보낸다. 서버는 토큰 저장소에서 주인을 찾는다",
    analogy: {
      icon: "🎟️", title: "놀이공원 손목 밴드",
      text: [
        "입구에서 표를 확인하면 <b>손목 밴드</b>를 채워 줘요. 이후 놀이기구마다 밴드만 보여 주면 돼요.",
        "밴드에는 정보가 없고 <b>번호</b>만 있어요. 직원은 장부에서 번호를 찾아 확인하고, 잃어버리면 <b>장부에서 그 번호를 지워</b> 무효로 만들어요.",
      ],
    },
    scene: {
      nodes: [
        { id: "c", icon: "📱", label: "앱", x: 90, y: 175, size: 50 },
        { id: "srv", icon: "🐍", label: "API 서버", x: 420, y: 175, size: 52 },
        { id: "st", icon: "🗄️", label: "토큰 저장소 (DB·Redis)", x: 690, y: 175, size: 48 },
        { id: "tk", kind: "box", label: "token = 9f8e…c41a (랜덤, 의미 없음)", x: 230, y: 30, w: 340, h: 40, color: "green", hidden: true },
        { id: "hd", kind: "box", label: "Authorization: Bearer 9f8e…c41a", x: 230, y: 290, w: 340, h: 40, color: "blue", hidden: true },
      ],
      links: [{ from: "c", to: "srv" }, { from: "srv", to: "st" }],
    },
    steps: [
      { title: "로그인 → 토큰 발급", text: "ID·비밀번호로 로그인하면 서버가 <b>추측 불가능한 랜덤 문자열</b>을 만들어 저장소에 '토큰 → 사용자'로 저장하고 돌려줘요.",
        do: [{ move: [{ path: "c srv", label: "POST /login", color: "gray" }, { path: "srv st", label: "저장", color: "green", delay: 700 }, { path: "srv c", label: "token", color: "green", delay: 1300 }] }, { show: "tk" }] },
      { title: "Bearer 헤더로 전송", text: "이후 요청에는 <code>Authorization: Bearer 토큰</code>을 붙여요. '이 토큰을 <b>가진 사람(bearer)</b>을 인정하라'는 뜻이에요.",
        do: [{ show: "hd" }, { hl: "hd" }, { move: { path: "c srv", label: "Bearer 9f8e…", color: "blue" } }] },
      { title: "서버는 저장소 조회", text: "서버는 저장소에서 토큰을 찾아 <b>누구의 토큰인지, 만료됐는지</b> 확인해요. 토큰 자체엔 정보가 없어서(불투명 토큰) 조회가 필요해요.",
        do: [{ move: [{ path: "srv st", label: "조회", color: "purple" }, { path: "st srv", label: "user=42", color: "purple", delay: 700 }] }] },
      { title: "즉시 폐기 가능", text: "로그아웃·비밀번호 변경·탈취 의심 시 <b>저장소에서 지우면 즉시 무효</b>예요. 이게 서버 저장형 토큰의 큰 장점이에요.",
        do: [{ color: { st: "red" } }, { note: { id: "n1", x: 560, y: 90, text: "삭제 → 즉시 무효", color: "red" } }] },
      { title: "주의: 가진 사람이 주인", text: "Bearer 토큰은 <b>훔친 사람도 쓸 수 있어요</b>. HTTPS 필수, 로그·URL에 남기지 않기, 만료 시간 설정, 저장소에는 토큰의 <b>해시</b>를 저장하는 것이 좋아요.",
        do: [{ clearNotes: true }, { note: { id: "n2", x: 400, y: 90, text: "HTTPS · 만료 · URL/로그 금지 · 해시 저장", color: "orange" } }] },
    ],
    explain: [
      "<b>토큰 인증</b>은 로그인 후 발급한 토큰을 요청마다 제시하는 방식이에요. <b>Bearer 토큰</b>(RFC 6750): Authorization: Bearer &lt;token&gt;. 토큰 종류: <b>불투명(opaque) 토큰</b> = 랜덤 문자열, 서버 저장소 조회 필요(이 페이지), <b>자기 포함(self-contained) 토큰</b> = 정보와 서명을 담아 조회 없이 검증(JWT, 다음 페이지).",
      "설계 포인트: 충분한 엔트로피(secrets.token_urlsafe(32)), 저장소에는 토큰 해시 저장(DB 유출 시 바로 못 씀), <b>만료</b>(짧은 액세스 토큰 + 갱신용 리프레시 토큰), 기기별 토큰(기기 목록·개별 로그아웃), 범위(scope) 제한, 쿼리 문자열 전송 금지(?token=… 은 서버 로그·Referer에 남음).",
      "<b>API 키</b>도 토큰의 일종이에요. 사용자가 아니라 <b>애플리케이션·서버</b>를 식별하고, 보통 오래 유효하며 X-API-Key 헤더나 Bearer로 보내요. 접두사(sk_live_…)를 붙이면 GitHub 시크릿 스캐닝 같은 도구가 유출을 탐지하기 쉬워요. 개인 액세스 토큰(PAT)도 같은 개념이에요.",
    ],
    points: [
      "<b>Authorization: Bearer 토큰</b>",
      "불투명 토큰 = 랜덤 문자열, <b>저장소 조회</b>로 검증",
      "저장소에서 지우면 <b>즉시 폐기</b> 가능",
      "<b>가진 사람이 주인</b> → HTTPS · 만료 · URL/로그 금지",
      "저장소엔 토큰 <b>해시</b>, API 키엔 <b>접두사</b>",
    ],
    practice: [
      { tag: "DRF", text: "DRF 기본 TokenAuthentication은 사용자당 토큰 1개, 만료 없음, 평문 저장이라 운영에는 부족해요. django-rest-knox는 기기별 다중 토큰, 만료, 해시 저장, 로그아웃(전체 기기 로그아웃 포함)을 지원해서 모바일 앱 API에 실용적이에요." },
      { tag: "React", text: "SPA에서 토큰을 localStorage에 두면 XSS 한 번에 탈취돼요. 같은 도메인의 SPA라면 다음 장의 HttpOnly 세션 쿠키가 더 안전한 경우가 많고, 토큰을 써야 한다면 메모리에 두고 리프레시는 HttpOnly 쿠키로 받는 방식을 고려하세요." },
    ],
    tables: [{
      title: "불투명 토큰 vs 자기 포함 토큰",
      head: ["", "불투명 토큰", "자기 포함 토큰 (JWT)"],
      rows: [
        ["내용", "의미 없는 랜덤 문자열", "사용자·만료 정보 + 서명"],
        ["검증", "저장소 조회 필요", "서명 검증만 (조회 불필요)"],
        ["폐기", "저장소 삭제로 즉시", "만료 전엔 어려움 (차단 목록 필요)"],
        ["크기", "짧음", "김"],
        ["적합", "일반 API, 즉시 폐기 중요", "여러 서비스가 독립 검증"],
      ],
    }],
    terms: [
      ["Bearer 토큰", "가진 사람에게 권한을 주는 토큰"],
      ["불투명 토큰", "정보가 없는 랜덤 토큰, 서버 조회로 검증"],
      ["API 키", "애플리케이션을 식별하는 장기 토큰"],
      ["엔트로피", "추측 불가능성의 정도 (무작위성)"],
      ["리프레시 토큰", "만료된 액세스 토큰을 새로 받기 위한 토큰"],
    ],
  },

  /* ---------- 7-4 쿠키 기반 ---------- */
  {
    id: "cookie-auth", file: "ch7/04-cookie-auth.html",
    title: "쿠키 기반 인증 (세션)",
    summary: "서버가 세션을 저장하고 세션 ID를 쿠키로 준다. 브라우저가 자동으로 보내므로 쿠키 속성과 CSRF가 핵심",
    analogy: {
      icon: "🧥", title: "물품 보관소 번호표",
      text: [
        "코트를 맡기면 <b>번호표</b>를 줘요. 코트(정보)는 <b>보관소(서버)</b>에 있고 손님은 번호표만 들고 다녀요.",
        "번호표는 <b>지갑(브라우저)</b>이 알아서 꺼내 줘요. 편하지만, 누가 손님 손을 빌려 몰래 번호표를 내밀게 하는 수법(CSRF)을 조심해야 해요.",
      ],
    },
    scene: {
      nodes: [
        { id: "b", icon: "🌐", label: "브라우저", x: 90, y: 175, size: 50 },
        { id: "srv", icon: "🐍", label: "Django", x: 420, y: 175, size: 52 },
        { id: "ss", icon: "🗄️", label: "세션 저장소", x: 690, y: 175, size: 48 },
        { id: "sc", kind: "box", label: "Set-Cookie: sessionid=abc; HttpOnly; Secure; SameSite=Lax", x: 120, y: 25, w: 560, h: 40, color: "green", hidden: true },
        { id: "evil", icon: "😈", label: "악성 사이트", x: 90, y: 310, size: 40, hidden: true },
      ],
      links: [{ from: "b", to: "srv" }, { from: "srv", to: "ss" }, { id: "le", from: "evil", to: "b", dashed: true, hidden: true }],
    },
    steps: [
      { title: "로그인 → 세션 생성", text: "로그인에 성공하면 서버가 <b>세션</b>(user_id 등)을 저장소에 만들고, 그 <b>세션 ID</b>를 Set-Cookie로 보내요.",
        do: [{ move: [{ path: "b srv", label: "POST /login", color: "gray" }, { path: "srv ss", label: "세션 저장", color: "green", delay: 700 }] }, { show: "sc" }] },
      { title: "브라우저가 자동 전송", text: "이후 같은 사이트 요청엔 브라우저가 <b>쿠키를 자동으로</b> 붙여요. 프론트 코드가 따로 할 일이 없어요.",
        do: [{ move: [{ path: "b srv", label: "Cookie: sessionid=abc", color: "blue" }, { path: "srv ss", label: "조회 → user=42", color: "purple", delay: 700 }] }] },
      { title: "쿠키 보안 속성", text: "<b>HttpOnly</b>: JS가 못 읽음(XSS 탈취 방지), <b>Secure</b>: HTTPS로만, <b>SameSite</b>: 다른 사이트 요청엔 안 보냄(Lax·Strict), <b>Max-Age</b>: 만료.",
        do: [{ hl: "sc" }] },
      { title: "CSRF 위험", text: "자동 전송의 부작용: 악성 사이트가 숨긴 폼으로 우리 사이트에 POST를 보내면 <b>브라우저가 쿠키를 붙여</b> 사용자 모르게 실행될 수 있어요(CSRF).",
        do: [{ show: "evil le" }, { move: { path: "evil b srv", label: "몰래 POST /transfer", color: "red" } }] },
      { title: "CSRF 방어", text: "<b>SameSite=Lax 이상</b> + <b>CSRF 토큰</b>(폼·헤더에 숨은 값을 넣어 서버가 대조) + Origin 확인. 상태를 바꾸는 요청은 GET으로 만들지 않아요.",
        do: [{ note: { id: "n1", x: 420, y: 280, text: "SameSite + CSRF 토큰 + Origin 확인", color: "green" } }] },
    ],
    explain: [
      "<b>쿠키 기반 세션 인증</b>: 서버가 세션 상태(사용자 ID, 장바구니 등)를 저장소(DB, Redis, 파일)에 두고, 클라이언트는 세션 ID만 쿠키로 갖고 있어요. 장점: 서버에서 즉시 폐기(로그아웃, 강제 로그아웃), 민감 정보가 클라이언트에 없음, 브라우저 자동 처리. 단점: 저장소 조회 비용(Redis로 완화), 서버를 늘리면 <b>공유 세션 저장소</b> 필요(또는 스티키 세션), 다른 도메인·모바일 앱에선 불편.",
      "<b>쿠키 속성</b>: HttpOnly(document.cookie 접근 불가), Secure(HTTPS 전용), SameSite(Strict: 같은 사이트 요청만, Lax: 최상위 GET 이동은 허용·기본값, None: 모두 허용하지만 Secure 필수), Domain·Path(범위), Max-Age·Expires(없으면 브라우저 종료 시 삭제되는 세션 쿠키), __Host- 접두사(Secure + Path=/ + Domain 없음 강제).",
      "<b>CSRF</b>(Cross-Site Request Forgery) 방어: SameSite 쿠키(현대 브라우저 기본 Lax로 많이 완화됨), 동기화 토큰 패턴(서버가 발급한 토큰을 폼·X-CSRFToken 헤더로 제출), Origin/Referer 검증, 안전한 메서드 준수(GET은 상태 변경 금지). <b>세션 고정</b> 공격 방지를 위해 로그인 시 세션 ID를 새로 발급해요. 같은 도메인의 SPA(React)라면 세션 쿠키 + CSRF 토큰이 토큰을 localStorage에 두는 것보다 안전한 경우가 많아요.",
    ],
    points: [
      "세션은 <b>서버</b>에, 클라이언트는 <b>세션 ID 쿠키</b>만",
      "브라우저가 <b>자동 전송</b> → 편리 + CSRF 위험",
      "<b>HttpOnly · Secure · SameSite</b> 필수",
      "CSRF 방어 = SameSite + <b>CSRF 토큰</b> + Origin 확인",
      "로그인 시 <b>세션 ID 재발급</b>, 서버 확장 시 <b>공유 저장소</b>",
    ],
    practice: [
      { tag: "Django", text: "운영 설정 기본값: SESSION_COOKIE_SECURE=True, CSRF_COOKIE_SECURE=True, SESSION_COOKIE_HTTPONLY=True(기본), SESSION_COOKIE_SAMESITE='Lax'(기본). 여러 컨테이너(ECS)로 확장한다면 SESSION_ENGINE을 DB나 cache(Redis)로 둬서 어느 컨테이너든 세션을 읽게 해요. login()은 자동으로 세션 키를 재발급(cycle_key)해요." },
      { tag: "React", text: "React SPA가 같은 도메인에서 Django API를 부를 때: fetch(url, { credentials: 'include' })로 쿠키를 보내고, csrftoken 쿠키 값을 X-CSRFToken 헤더에 넣으면 돼요. 프론트·API 도메인이 다르면 CORS_ALLOW_CREDENTIALS와 CSRF_TRUSTED_ORIGINS 설정이 필요해요." },
    ],
    tables: [{
      title: "쿠키 보안 속성",
      head: ["속성", "효과", "막는 공격"],
      rows: [
        ["HttpOnly", "JavaScript에서 읽기 불가", "XSS로 세션 탈취"],
        ["Secure", "HTTPS에서만 전송", "평문 도청"],
        ["SameSite=Lax/Strict", "다른 사이트 요청에 미전송", "CSRF"],
        ["Max-Age", "만료 시간 지정", "오래된 세션 악용"],
        ["__Host- 접두사", "Secure·Path=/·Domain 없음 강제", "서브도메인 쿠키 덮어쓰기"],
      ],
    }, {
      title: "세션 쿠키 vs Bearer 토큰",
      head: ["", "세션 쿠키", "Bearer 토큰"],
      rows: [["전송", "브라우저 자동", "코드에서 헤더 추가"], ["주 위협", "CSRF", "XSS로 토큰 탈취 (저장 위치에 따라)"], ["적합", "같은 도메인 웹앱", "모바일·서드파티·서버 간"]],
    }],
    terms: [
      ["세션", "서버에 저장된 로그인 상태 정보"],
      ["세션 ID", "세션을 가리키는 랜덤 식별자 (쿠키로 전달)"],
      ["HttpOnly", "JS 접근을 막는 쿠키 속성"],
      ["SameSite", "다른 사이트 요청 시 쿠키 전송 여부를 정하는 속성"],
      ["CSRF", "사용자 브라우저를 이용해 원치 않는 요청을 보내는 공격"],
      ["세션 고정", "공격자가 정한 세션 ID로 로그인하게 만드는 공격"],
    ],
  },

  /* ---------- 7-5 JWT ---------- */
  {
    id: "jwt", file: "ch7/05-jwt.html",
    title: "JWT",
    summary: "정보와 서명을 담은 자기 포함 토큰. 저장소 조회 없이 검증하지만, 만료 전 폐기가 어렵다",
    analogy: {
      icon: "🎫", title: "위조 방지 홀로그램 입장권",
      text: [
        "콘서트 입장권에 <b>이름·좌석·유효 시간</b>이 인쇄돼 있고 <b>홀로그램 도장</b>이 찍혀 있어요. 직원은 본부에 전화하지 않고 <b>도장만 보고</b> 진짜인지 판단해요.",
        "빠르지만, 표를 도둑맞아도 <b>유효 시간이 끝날 때까지</b>는 막기 어려워요. 그래서 유효 시간을 짧게 해요.",
      ],
    },
    scene: {
      nodes: [
        { id: "hd", kind: "box", label: "Header {alg: RS256}", x: 30, y: 25, w: 220, h: 40, color: "red" },
        { id: "pl", kind: "box", label: "Payload {sub: 42, exp, role}", x: 270, y: 25, w: 260, h: 40, color: "purple" },
        { id: "sg", kind: "box", label: "Signature", x: 550, y: 25, w: 220, h: 40, color: "blue" },
        { id: "auth", icon: "🔐", label: "인증 서버 (개인 키)", x: 130, y: 210, size: 50 },
        { id: "api1", icon: "🐍", label: "API A (공개 키)", x: 520, y: 150, size: 46 },
        { id: "api2", icon: "🐹", label: "API B (공개 키)", x: 520, y: 290, size: 46 },
        { id: "rf", kind: "box", label: "액세스 15분 + 리프레시 (회전)", x: 600, y: 210, w: 190, h: 40, color: "orange", hidden: true },
      ],
      links: [{ from: "auth", to: "api1", dashed: true }, { from: "auth", to: "api2", dashed: true }],
    },
    steps: [
      { title: "세 부분: 헤더.페이로드.서명", text: "JWT는 <code>xxxxx.yyyyy.zzzzz</code> 모양이에요. <b>헤더</b>(알고리즘), <b>페이로드</b>(클레임: sub, exp, role…), <b>서명</b>을 각각 Base64URL로 인코딩해 점으로 이어요.",
        do: [{ hl: "hd pl sg" }] },
      { title: "페이로드는 누구나 읽는다", text: "Base64URL이라 <b>누구나 디코딩해 읽을 수 있어요</b>(jwt.io). 서명은 <b>위조 방지</b>일 뿐 암호화가 아니에요. 비밀번호·개인 정보를 넣으면 안 돼요.",
        do: [{ hl: "pl" }, { note: { id: "n1", x: 400, y: 80, text: "서명 = 위조 방지 ≠ 암호화", color: "orange" } }] },
      { title: "조회 없이 검증", text: "인증 서버가 <b>개인 키로 서명</b>하면, 각 API는 <b>공개 키로 서명과 exp만 확인</b>하고 DB 조회 없이 사용자를 알아요. 여러 서비스가 독립적으로 검증할 수 있어요.",
        do: [{ clearNotes: true }, { move: [{ path: "auth api1", label: "JWT", color: "purple" }, { path: "auth api2", label: "JWT", color: "purple", delay: 400 }] }] },
      { title: "약점: 폐기가 어렵다", text: "저장소가 없으니 로그아웃해도 토큰은 <b>exp까지 유효</b>해요. 그래서 액세스 토큰은 <b>짧게</b>(5~15분), 긴 수명은 <b>리프레시 토큰</b>(서버 저장, 사용 시 교체)으로 관리해요.",
        do: [{ show: "rf" }, { hl: "rf" }] },
      { title: "검증 함정", text: "<b>alg 고정</b>(헤더의 alg를 믿지 말 것, alg=none 거부), exp·iss·aud 검증, 강한 키, 짧은 수명. 세션으로 충분한 단일 웹앱에 JWT를 쓰면 복잡도만 늘 수 있어요.",
        do: [{ hl: "hd" }, { note: { id: "n2", x: 260, y: 300, text: "alg 고정 · exp/iss/aud 검증", color: "red" } }] },
    ],
    explain: [
      "<b>JWT</b>(JSON Web Token, RFC 7519)은 클레임을 JSON으로 담고 서명(JWS)하거나 암호화(JWE)한 토큰이에요. 보통 말하는 JWT는 서명된 JWS예요. 등록 클레임: <b>iss</b>(발급자), <b>sub</b>(주체, 사용자 ID), <b>aud</b>(대상), <b>exp</b>(만료), nbf, <b>iat</b>(발급 시각), <b>jti</b>(고유 ID). 알고리즘: <b>HS256</b>(대칭 비밀 키, 발급·검증이 같은 키), <b>RS256·ES256</b>(비대칭, 개인 키로 서명·공개 키로 검증, 공개 키는 JWKS 엔드포인트로 배포).",
      "장점: 무상태 검증(DB 조회 없음), 마이크로서비스 간 신원 전달, 표준·라이브러리 풍부, OIDC ID 토큰의 형식. 단점: 즉시 폐기 불가(차단 목록·짧은 수명으로 보완), 토큰이 큼(매 요청 헤더), 권한 변경이 토큰 만료 전까지 반영 안 됨, 구현 실수 위험.",
      "보안 체크리스트(RFC 8725 BCP): 허용 알고리즘을 서버에서 고정, alg=none 거부, HS256 비밀 키는 충분히 길게, exp·iss·aud 반드시 검증, 민감 정보 미포함, 리프레시 토큰은 <b>회전</b>(사용할 때마다 새로 발급하고 재사용 감지 시 전체 폐기), 브라우저 저장 위치(XSS 대비 메모리 + HttpOnly 쿠키 리프레시). '세션 대신 무조건 JWT'가 아니라, 여러 서비스·도메인 간 검증이 필요할 때 강점이 있어요.",
    ],
    points: [
      "<b>헤더.페이로드.서명</b>, Base64URL",
      "페이로드는 <b>누구나 읽는다</b> → 민감 정보 금지",
      "<b>서명 검증만</b>으로 사용자 확인 (조회 없음)",
      "폐기 어려움 → <b>짧은 액세스 + 회전하는 리프레시</b>",
      "<b>alg 고정</b>, exp · iss · aud 검증",
    ],
    practice: [
      { tag: "DRF", text: "djangorestframework-simplejwt로 /api/token/(발급)과 /api/token/refresh/를 만들고, ROTATE_REFRESH_TOKENS=True, BLACKLIST_AFTER_ROTATION=True(token_blacklist 앱 추가)로 리프레시 회전과 로그아웃 처리를 해요. ACCESS_TOKEN_LIFETIME은 5~15분이 일반적이에요." },
      { tag: "AWS", text: "Amazon Cognito나 Auth0 같은 IdP는 RS256으로 서명한 JWT를 발급하고 JWKS URL로 공개 키를 제공해요. API Gateway의 JWT authorizer나 ALB의 OIDC 인증을 쓰면 백엔드 코드에 닿기 전에 토큰을 검증할 수 있어요." },
    ],
    tables: [{
      title: "JWT 주요 클레임",
      head: ["클레임", "의미", "검증 포인트"],
      rows: [
        ["iss", "발급자", "신뢰하는 발급자인가"],
        ["sub", "주체 (사용자 ID)", "—"],
        ["aud", "대상 (이 API용인가)", "내 서비스 ID와 일치하는가"],
        ["exp", "만료 시각", "현재 시각보다 뒤인가"],
        ["iat / nbf", "발급 시각 / 유효 시작", "시계 오차 허용 범위"],
        ["jti", "토큰 고유 ID", "차단 목록·재사용 탐지"],
      ],
    }, {
      title: "HS256 vs RS256",
      head: ["", "HS256", "RS256 / ES256"],
      rows: [["키", "대칭 비밀 키 하나", "개인 키(서명) + 공개 키(검증)"], ["검증자", "비밀 키를 알아야 함 → 위조도 가능", "공개 키만 → 위조 불가"], ["적합", "단일 서비스", "여러 서비스·외부 IdP"]],
    }],
    terms: [
      ["JWT", "서명된 JSON 클레임 토큰"],
      ["클레임", "토큰에 담긴 정보 항목 (sub, exp 등)"],
      ["JWS / JWE", "서명된 JWT / 암호화된 JWT"],
      ["JWKS", "공개 키 목록을 제공하는 JSON 형식·엔드포인트"],
      ["리프레시 토큰 회전", "리프레시할 때마다 새 토큰을 발급하고 옛 것을 폐기"],
      ["Base64URL", "URL에 안전한 Base64 변형"],
    ],
  },

  /* ---------- 7-6 OAuth ---------- */
  {
    id: "oauth", file: "ch7/06-oauth.html",
    title: "OAuth 2.0",
    summary: "비밀번호를 넘기지 않고 '이 앱이 내 데이터 일부에 접근해도 된다'고 허락하는 권한 위임 프로토콜",
    analogy: {
      icon: "🚗", title: "발레 파킹 키",
      text: [
        "호텔 발레 직원에게 <b>마스터 키</b>(비밀번호)를 주면 트렁크·글러브박스까지 다 열 수 있어요.",
        "그래서 <b>운전만 되고 트렁크는 안 열리는 발레 키</b>(액세스 토큰, 제한된 scope)를 줘요. 언제든 그 키만 무효로 할 수 있어요.",
      ],
    },
    scene: {
      nodes: [
        { id: "u", icon: "🧑", label: "사용자 (리소스 소유자)", x: 90, y: 60, size: 46 },
        { id: "app", icon: "📒", label: "가계부 앱 (클라이언트)", x: 90, y: 270, size: 48 },
        { id: "as", icon: "🔐", label: "인가 서버 (Google)", x: 450, y: 60, size: 48 },
        { id: "rs", icon: "📁", label: "리소스 서버 (Drive API)", x: 690, y: 270, size: 48 },
        { id: "consent", kind: "box", label: "가계부 앱이 Drive 읽기를 요청합니다 [허용]", x: 470, y: 120, w: 320, h: 40, color: "orange", hidden: true },
      ],
      links: [{ from: "u", to: "as", dashed: true }, { from: "app", to: "as", dashed: true }, { from: "app", to: "rs" }, { from: "u", to: "app", dashed: true }],
    },
    steps: [
      { title: "네 역할", text: "<b>리소스 소유자</b>(나), <b>클라이언트</b>(가계부 앱), <b>인가 서버</b>(Google 로그인), <b>리소스 서버</b>(Drive API). 앱은 내 Google 비밀번호를 <b>절대 보지 않아요</b>.",
        do: [{ hl: "u app as rs" }] },
      { title: "인가 요청으로 리다이렉트", text: "앱이 나를 인가 서버로 보내요: client_id, redirect_uri, <b>scope</b>(drive.readonly), state, <b>PKCE code_challenge</b>.",
        do: [{ move: { path: "app u as", label: "/authorize?scope=…", color: "blue" } }] },
      { title: "로그인과 동의", text: "인가 서버에서 <b>직접 로그인</b>하고 '이 앱에 Drive 읽기 권한을 줄까요?' <b>동의 화면</b>에서 허용해요.",
        do: [{ show: "consent" }, { hl: "consent" }] },
      { title: "코드 → 토큰 교환", text: "인가 서버가 redirect_uri로 일회용 <b>인가 코드</b>를 보내고, 앱은 백채널에서 코드 + <b>code_verifier</b>(PKCE)로 <b>액세스 토큰</b>(+ 리프레시 토큰)을 받아요.",
        do: [{ move: [{ path: "as u app", label: "?code=…&state=…", color: "green" }, { path: "app as", label: "code + verifier", color: "purple", delay: 1200 }, { path: "as app", label: "access_token", color: "purple", delay: 2000 }] }] },
      { title: "토큰으로 API 호출", text: "앱은 액세스 토큰으로 <b>허락받은 범위(scope)만</b> 호출해요. 나는 언제든 Google 설정에서 이 앱의 권한을 <b>철회</b>할 수 있어요.",
        do: [{ move: { path: "app rs", label: "Bearer (drive.readonly)", color: "orange" } }] },
    ],
    explain: [
      "<b>OAuth 2.0</b>(RFC 6749)은 <b>인가(권한 위임)</b> 프레임워크예요. 사용자가 비밀번호를 공유하지 않고 서드파티 앱에 제한된 권한(scope)을 주게 해요. 역할: Resource Owner, Client, Authorization Server, Resource Server. 주의: OAuth 자체는 '<b>누구인지</b>'를 알려 주는 인증 프로토콜이 아니에요 → 인증은 그 위의 OpenID Connect(다음 페이지).",
      "<b>그랜트 타입</b>(흐름): <b>Authorization Code + PKCE</b>(웹·SPA·모바일 모두의 표준 권장), <b>Client Credentials</b>(사용자 없는 서버 간 호출), <b>Device Code</b>(TV·CLI처럼 입력이 어려운 기기), Refresh Token. 폐기·비권장: <b>Implicit</b>(토큰이 URL로 노출), <b>Resource Owner Password</b>(앱이 비밀번호를 받음). OAuth 2.1 초안이 이 권장 사항들(PKCE 필수, Implicit·Password 제거, 정확한 redirect_uri 일치)을 정리하고 있어요.",
      "보안 포인트: <b>state</b>(CSRF 방지, 요청·응답 대조), <b>PKCE</b>(code_verifier의 해시를 미리 보내 코드 가로채기 방지), redirect_uri 정확히 일치 등록, 최소 scope, client_secret은 서버에만(SPA·모바일은 공개 클라이언트라 비밀을 못 지킴 → PKCE), 토큰 저장 보호, 액세스 토큰 짧게. 토큰 검증 방식: JWT 자체 검증 또는 <b>토큰 인트로스펙션</b> 엔드포인트(RFC 7662) 조회.",
    ],
    points: [
      "OAuth = <b>권한 위임 (인가)</b>, 비밀번호 공유 없음",
      "네 역할: 소유자 · 클라이언트 · <b>인가 서버</b> · 리소스 서버",
      "표준 흐름 = <b>Authorization Code + PKCE</b>",
      "서버 간 = <b>Client Credentials</b>, Implicit·Password는 비권장",
      "<b>scope 최소화</b>, state·redirect_uri 정확히",
    ],
    practice: [
      { tag: "Django", text: "우리 서비스에서 Google·GitHub 계정 연동을 받으려면 django-allauth가 표준이에요. 반대로 우리 API를 다른 앱에 OAuth로 열어 주려면(우리가 인가 서버) django-oauth-toolkit을 써요. 둘의 역할을 헷갈리지 않는 게 중요해요." },
      { tag: "AWS", text: "서버 간 호출(예: 배치 서버 → 사내 API)은 Cognito의 Client Credentials 흐름으로 머신용 액세스 토큰을 받아 쓰면, 사람 계정의 비밀번호나 장기 API 키를 코드에 넣지 않아도 돼요." },
    ],
    tables: [{
      title: "OAuth 2.0 흐름 선택",
      head: ["흐름", "언제", "권장"],
      rows: [
        ["Authorization Code + PKCE", "사용자가 있는 웹·SPA·모바일", "✅ 표준"],
        ["Client Credentials", "사용자 없는 서버 간 호출", "✅"],
        ["Device Code", "TV·CLI 등 입력 제한 기기", "✅"],
        ["Implicit", "(옛 SPA)", "❌ 폐기"],
        ["Resource Owner Password", "(앱이 비밀번호 직접 받음)", "❌ 폐기"],
      ],
    }],
    terms: [
      ["OAuth 2.0", "제한된 권한을 위임하는 인가 프레임워크"],
      ["scope", "토큰이 허락받은 권한 범위"],
      ["인가 코드", "토큰과 교환하는 일회용 코드"],
      ["PKCE", "인가 코드 가로채기를 막는 확장 (code_verifier·challenge)"],
      ["state", "인가 요청·응답을 대조해 CSRF를 막는 값"],
      ["Client Credentials", "앱 자신의 자격으로 토큰을 받는 서버 간 흐름"],
    ],
  },

  /* ---------- 7-7 OpenID Connect ---------- */
  {
    id: "openid", file: "ch7/07-openid.html",
    title: "OpenID Connect",
    summary: "OAuth 2.0 위에 '누구인지'를 얹은 인증 계층. ID 토큰으로 'Google로 로그인'과 SSO를 만든다",
    analogy: {
      icon: "🪪", title: "신분증을 보여 주는 대리인",
      text: [
        "OAuth의 발레 키는 '<b>운전해도 된다</b>'는 허락일 뿐, 키를 든 사람이 <b>누구인지</b>는 알려 주지 않아요.",
        "OpenID Connect는 거기에 <b>본인 확인서(ID 토큰)</b>를 함께 줘요: '이 사람은 Google이 확인한 hoodie@gmail.com입니다'.",
      ],
    },
    scene: {
      nodes: [
        { id: "u", icon: "🧑", label: "사용자", x: 90, y: 175, size: 48 },
        { id: "rp", icon: "🐍", label: "우리 서비스 (RP)", x: 380, y: 175, size: 52 },
        { id: "op", icon: "🔐", label: "Google (OP / IdP)", x: 690, y: 175, size: 52 },
        { id: "idt", kind: "box", label: "ID 토큰 (JWT): iss · sub · aud · email · nonce", x: 210, y: 30, w: 380, h: 40, color: "purple", hidden: true },
        { id: "disc", kind: "box", label: "/.well-known/openid-configuration · JWKS", x: 450, y: 290, w: 340, h: 40, color: "gray", hidden: true },
      ],
      links: [{ from: "u", to: "rp" }, { from: "rp", to: "op" }],
    },
    steps: [
      { title: "scope=openid", text: "OAuth 인가 요청에 <b>scope=openid</b>(+ profile, email)를 넣으면 OIDC 로그인이 돼요. 흐름은 Authorization Code + PKCE 그대로예요.",
        do: [{ move: { path: "u rp op", label: "scope=openid email", color: "blue" } }] },
      { title: "ID 토큰을 함께 받음", text: "토큰 교환 시 액세스 토큰과 함께 <b>ID 토큰</b>(JWT)이 와요. '누가, 언제, 어떤 서비스(aud)를 위해 로그인했는지'가 서명돼 있어요.",
        do: [{ show: "idt" }, { move: { path: "op rp", label: "id_token + access_token", color: "purple" } }] },
      { title: "ID 토큰 검증", text: "우리 서비스는 서명(JWKS 공개 키), <b>iss</b>(Google인가), <b>aud</b>(내 client_id인가), <b>exp</b>, <b>nonce</b>(재사용 방지)를 확인하고, <b>sub</b>로 사용자를 식별해요.",
        do: [{ hl: "idt" }, { note: { id: "n1", x: 380, y: 260, text: "sub로 식별 (email은 바뀔 수 있음)", color: "orange" } }] },
      { title: "자동 설정 (Discovery)", text: "<b>/.well-known/openid-configuration</b>에 인가·토큰·UserInfo 엔드포인트와 JWKS 주소가 다 있어서, 라이브러리가 발급자 URL 하나로 자동 설정돼요.",
        do: [{ clearNotes: true }, { show: "disc" }, { hl: "disc" }] },
      { title: "SSO", text: "한 번 IdP에 로그인하면 같은 IdP를 쓰는 다른 서비스에도 비밀번호 없이 들어가요(<b>SSO</b>). Google·Microsoft Entra ID·Cognito·Okta·Keycloak이 대표 IdP예요.",
        do: [{ hl: "op" }, { move: { path: "rp op", label: "이미 로그인됨 → 바로 발급", color: "green" } }] },
    ],
    explain: [
      "<b>OpenID Connect(OIDC)</b>는 OAuth 2.0 위의 <b>인증 계층</b>이에요(OpenID Foundation, 2014). 용어: OP(OpenID Provider = IdP), RP(Relying Party = 우리 서비스). OAuth에 추가된 것: scope <b>openid</b>, <b>ID 토큰</b>(항상 JWT), <b>UserInfo 엔드포인트</b>(프로필 조회), 표준 클레임(sub, name, email, email_verified, picture), <b>Discovery</b>, 동적 클라이언트 등록, 세션 관리·로그아웃 규격.",
      "<b>ID 토큰 vs 액세스 토큰</b>: ID 토큰은 <b>우리 서비스(RP)가 사용자 신원을 확인</b>하는 용도(aud = 우리 client_id)이고, API 호출에 쓰면 안 돼요. 액세스 토큰은 <b>리소스 서버(API)에 제시</b>하는 용도예요. 사용자 식별은 바뀔 수 있는 email이 아니라 <b>iss + sub</b> 조합으로 해요. email로 기존 계정과 자동 연결할 땐 email_verified를 반드시 확인해요(계정 탈취 방지).",
      "(옛 OpenID 2.0은 OIDC와 다른, 지금은 폐기된 규격이에요.) 실무: 'Google·Apple·LINE으로 로그인', 사내 Microsoft Entra ID SSO, Cognito·Auth0 같은 관리형 IdP에 인증을 맡기기. 인증을 IdP에 위임하면 비밀번호 저장, MFA, 계정 잠금 같은 어려운 일을 직접 만들지 않아도 돼요.",
    ],
    points: [
      "OIDC = <b>OAuth 2.0 + 인증 계층</b>",
      "<b>scope=openid</b> → <b>ID 토큰(JWT)</b> 발급",
      "ID 토큰은 <b>RP가 신원 확인용</b>, 액세스 토큰은 <b>API 호출용</b>",
      "검증: 서명 · iss · <b>aud</b> · exp · nonce, 식별은 <b>iss + sub</b>",
      "<b>Discovery</b>로 자동 설정, IdP로 <b>SSO</b>",
    ],
    practice: [
      { tag: "Django", text: "django-allauth의 소셜 계정(google, microsoft, apple, line)이나 mozilla-django-oidc로 OIDC 로그인을 붙일 수 있어요. 계정 연결 시 SOCIALACCOUNT_EMAIL_AUTHENTICATION 같은 자동 연결 옵션은 email_verified가 보장되는 IdP에서만 켜세요." },
      { tag: "AWS", text: "ALB 리스너 규칙에 'authenticate-oidc' 액션을 넣으면 Entra ID·Cognito로 로그인한 사용자만 사내 관리 화면에 도달하게 할 수 있어요. ALB가 x-amzn-oidc-data 헤더(서명된 JWT)로 사용자 정보를 전달하니 백엔드는 이 서명을 검증해서 쓰면 돼요." },
    ],
    tables: [{
      title: "OAuth 2.0 vs OpenID Connect",
      head: ["", "OAuth 2.0", "OpenID Connect"],
      rows: [
        ["목적", "인가 (권한 위임)", "인증 (신원 확인)"],
        ["핵심 결과물", "액세스 토큰", "ID 토큰 (+ 액세스 토큰)"],
        ["토큰 형식", "정해지지 않음", "ID 토큰은 항상 JWT"],
        ["질문", "이 앱이 무엇을 해도 되나?", "이 사용자는 누구인가?"],
        ["예", "가계부 앱이 Drive 읽기", "Google로 로그인"],
      ],
    }, {
      title: "ID 토큰 vs 액세스 토큰",
      head: ["", "ID 토큰", "액세스 토큰"],
      rows: [["대상 (aud)", "우리 서비스 (RP)", "리소스 서버 (API)"], ["용도", "로그인한 사람 확인", "API 호출"], ["API에 보내기", "❌", "✅"]],
    }],
    terms: [
      ["OIDC", "OAuth 2.0 기반 인증 프로토콜"],
      ["IdP / OP", "신원을 확인해 주는 제공자 (Google 등)"],
      ["RP", "IdP에 인증을 맡기는 서비스 (우리 앱)"],
      ["ID 토큰", "로그인한 사용자 정보를 담은 서명된 JWT"],
      ["nonce", "ID 토큰 재사용(리플레이)을 막는 일회용 값"],
      ["SSO", "한 번 로그인으로 여러 서비스 이용"],
    ],
  },

  /* ---------- 7-8 SAML ---------- */
  {
    id: "saml", file: "ch7/08-saml.html",
    title: "SAML",
    summary: "기업 SSO의 오래된 표준. IdP가 서명한 XML 어설션을 브라우저를 거쳐 서비스에 전달한다",
    analogy: {
      icon: "🏢", title: "본사 인사부가 발급한 출입 확인서",
      text: [
        "협력사 건물에 가면 <b>본사 인사부(IdP)</b>에서 '이 사람은 우리 직원이고 영업부입니다'라는 <b>직인 찍힌 확인서</b>를 받아 와서 제출해요.",
        "협력사(SP)는 직원 명부 없이 <b>직인만 확인</b>하고 들여보내요. 퇴사하면 인사부가 확인서를 안 써 줘서 모든 건물 출입이 한 번에 막혀요.",
      ],
    },
    scene: {
      nodes: [
        { id: "u", icon: "🧑‍💼", label: "직원 브라우저", x: 400, y: 280, size: 50 },
        { id: "sp", icon: "☁️", label: "SaaS (SP)", x: 120, y: 90, size: 52 },
        { id: "idp", icon: "🏢", label: "회사 IdP (Entra ID)", x: 680, y: 90, size: 52 },
        { id: "as", kind: "box", label: "<saml:Assertion> 서명 · NameID · 속성(부서)", x: 230, y: 20, w: 340, h: 40, color: "purple", hidden: true },
        { id: "md", kind: "box", label: "메타데이터 교환 (인증서 · ACS URL)", x: 260, y: 150, w: 280, h: 36, color: "gray", hidden: true },
      ],
      links: [{ from: "u", to: "sp" }, { from: "u", to: "idp" }, { id: "t", from: "sp", to: "idp", dashed: true }],
    },
    steps: [
      { title: "SP와 IdP", text: "<b>SP</b>(Service Provider: Slack·Salesforce·AWS 콘솔)와 <b>IdP</b>(회사 계정 관리: Entra ID·Okta)가 미리 <b>메타데이터</b>(인증서, 주소)를 교환해 신뢰 관계를 맺어요.",
        do: [{ show: "md" }, { hl: "sp idp" }] },
      { title: "SP → IdP로 리다이렉트", text: "직원이 SaaS에 접속하면 SP가 <b>AuthnRequest</b>를 만들어 브라우저를 IdP로 보내요(SP-initiated).",
        do: [{ move: { path: "sp u idp", label: "AuthnRequest", color: "blue" } }] },
      { title: "IdP에서 로그인", text: "IdP에서 회사 계정으로 로그인(이미 로그인돼 있으면 생략)하고 MFA를 거쳐요. 사내 정책(기기·위치)도 여기서 적용돼요.",
        do: [{ hl: "idp" }] },
      { title: "서명된 어설션 전달", text: "IdP가 <b>XML 어설션</b>(누구인지, 속성, 유효 시간)에 서명해 <b>브라우저 POST</b>로 SP의 ACS URL에 전달해요.",
        do: [{ show: "as" }, { move: { path: "idp u sp", label: "SAMLResponse (POST)", color: "purple" } }] },
      { title: "SP가 검증 후 로그인", text: "SP는 IdP 인증서로 <b>서명</b>, 대상(Audience), 유효 시간, 재사용 여부를 확인하고 세션을 만들어요. 퇴사 처리하면 IdP에서 막혀 <b>모든 SaaS 접근이 한 번에</b> 끊겨요.",
        do: [{ hl: "as" }, { note: { id: "n1", x: 400, y: 200, text: "IdP 계정 정지 → 전 SaaS 차단", color: "green" } }] },
    ],
    explain: [
      "<b>SAML 2.0</b>(Security Assertion Markup Language, OASIS 2005)은 XML 기반 인증·인가 정보 교환 표준으로, 기업 웹 <b>SSO</b>의 사실상 표준이에요. 구성: IdP, SP, <b>어설션</b>(Authentication·Attribute·Authorization Decision statement), 바인딩(HTTP-Redirect, <b>HTTP-POST</b>, Artifact), <b>메타데이터</b>(entityID, 인증서, SSO URL, ACS URL).",
      "흐름: <b>SP-initiated</b>(SP 접속 → AuthnRequest → IdP 로그인 → SAMLResponse를 ACS로 POST)와 <b>IdP-initiated</b>(IdP 포털의 앱 타일 클릭 → 바로 어설션 전달, CSRF성 위험이 있어 주의). 검증: XML 서명(어설션 단위), Issuer, Audience, NotBefore·NotOnOrAfter, InResponseTo, 어설션 ID 재사용 방지. XML 서명 래핑(XSW) 같은 공격이 있어 <b>검증된 라이브러리</b>를 써야 해요.",
      "OIDC와 비교: SAML은 XML·브라우저 중심이라 모바일·SPA·API에는 불편하고, OIDC는 JSON·JWT로 가볍고 현대적이에요. 신규 개발은 OIDC를 선호하지만, 기업 고객 대상 B2B SaaS는 '<b>SAML SSO 지원</b>'이 계약 조건인 경우가 많아요. 사용자 계정 자동 생성·삭제는 SSO와 별개로 <b>SCIM</b> 프로토콜로 처리해요.",
    ],
    points: [
      "SAML = <b>XML 어설션</b> 기반 기업 SSO 표준",
      "<b>IdP</b>(회사 계정) ↔ <b>SP</b>(SaaS), 메타데이터로 신뢰",
      "AuthnRequest → IdP 로그인 → <b>서명된 어설션을 브라우저 POST</b>",
      "서명·Audience·유효 시간·재사용 검증, <b>검증된 라이브러리</b>",
      "신규는 OIDC, <b>B2B SaaS는 SAML 요구</b>가 많음, 계정 동기화는 SCIM",
    ],
    practice: [
      { tag: "AWS", text: "회사 Entra ID를 AWS IAM Identity Center(구 AWS SSO)의 IdP로 SAML 연결하고 SCIM으로 사용자·그룹을 동기화하면, AWS 계정마다 IAM 사용자를 만들지 않고 그룹별 권한 세트로 관리할 수 있어요. 퇴사자는 Entra ID에서만 비활성화하면 AWS 접근도 끊겨요." },
      { tag: "Django", text: "Django 서비스를 기업 고객의 SAML IdP에 붙여야 하면 python3-saml(OneLogin) 기반의 django-saml2-auth나 djangosaml2(pysaml2)를 써요. 직접 XML 서명을 검증하는 코드는 절대 쓰지 마세요." },
    ],
    tables: [{
      title: "SAML vs OpenID Connect",
      head: ["", "SAML 2.0", "OpenID Connect"],
      rows: [
        ["형식", "XML 어설션", "JSON / JWT"],
        ["기반", "독자 표준 (OASIS)", "OAuth 2.0"],
        ["전달", "브라우저 POST·리다이렉트", "리다이렉트 + 백채널 토큰 교환"],
        ["모바일·API", "불편", "적합"],
        ["주 사용처", "기업 SSO, B2B SaaS", "소셜 로그인, 현대 앱, 기업 SSO"],
      ],
    }],
    terms: [
      ["SAML", "XML 기반 인증 정보 교환 표준"],
      ["IdP / SP", "신원 제공자 / 서비스 제공자"],
      ["어설션", "IdP가 서명해 발행한 사용자 인증·속성 정보"],
      ["ACS URL", "SP가 SAML 응답을 받는 주소"],
      ["메타데이터", "entityID·인증서·주소 등 신뢰 설정 정보"],
      ["SCIM", "사용자·그룹 계정 자동 프로비저닝 표준"],
    ],
  },
];
