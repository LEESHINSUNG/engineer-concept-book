/* 챕터 10. 인증과 권한 */
window.BOOK.chapters.find((c) => c.id === "ch10").concepts = [
  /* ---------- 10-1 인증 ---------- */
  {
    id: "authentication", file: "ch10/01-authentication.html",
    title: "인증 (로그인 · 세션)",
    summary: "인증은 '요청한 사람이 누구인가'를 확인하는 과정이다. django.contrib.auth의 authenticate()가 인증 백엔드로 자격 증명을 검사하고, login()이 세션에 사용자 ID를 저장하면 AuthenticationMiddleware가 매 요청 request.user를 채운다. LoginView·LogoutView·비밀번호 변경·재설정 뷰를 제공하고, 비밀번호는 해시로 저장한다",
    analogy: {
      icon: "🪪", title: "놀이공원 입장 팔찌",
      text: [
        "입구에서 <b>신분증을 한 번 확인</b>(authenticate)하고 <b>팔찌를 채워 주면</b>(login → 세션 쿠키) 그다음부터는 팔찌만 보여 주면 돼요.",
        "직원은 팔찌 번호로 장부를 찾아 <b>'이 손님은 누구'</b>인지 알아요(request.user).",
      ],
    },
    scene: {
      nodes: [
        { id: "form", kind: "box", label: "로그인 폼: username · password", x: 20, y: 25, w: 280, h: 44, color: "blue" },
        { id: "auth", kind: "box", label: "authenticate() → 백엔드", x: 330, y: 25, w: 220, h: 44, color: "purple" },
        { id: "hash", kind: "box", label: "비밀번호 해시 비교", x: 580, y: 25, w: 190, h: 44, color: "orange" },
        { id: "login", kind: "box", label: "login() → 세션에 user_id 저장", x: 330, y: 100, w: 440, h: 44, color: "green", hidden: true },
        { id: "cookie", kind: "box", label: "sessionid 쿠키", x: 20, y: 100, w: 280, h: 44, color: "green", hidden: true },
        { id: "mw", kind: "box", label: "AuthenticationMiddleware → request.user (또는 AnonymousUser)", x: 20, y: 175, w: 750, h: 44, color: "purple", hidden: true },
        { id: "views", kind: "box", label: "LoginView · LogoutView(POST) · PasswordChange · PasswordReset", x: 20, y: 245, w: 750, h: 40, color: "blue", hidden: true },
      ],
      links: [{ from: "form", to: "auth" }, { from: "auth", to: "hash" }, { id: "l1", from: "login", to: "cookie", hidden: true }],
    },
    steps: [
      { title: "자격 증명 확인", text: "<b>authenticate()</b>가 설정된 인증 백엔드로 아이디·비밀번호를 검사해요. 실패하면 None.",
        do: [{ move: { path: "form auth", label: "검사", color: "purple" } }] },
      { title: "해시 비교", text: "비밀번호는 <b>해시</b>로 저장돼 있어서, 입력값을 같은 방식으로 해시해 비교해요.",
        do: [{ move: { path: "auth hash", label: "", color: "orange" } }, { hl: "hash" }] },
      { title: "로그인", text: "<b>login()</b>이 세션에 사용자 ID를 저장하고 <b>세션 ID를 새로 발급</b>해 쿠키로 보내요.",
        do: [{ show: "login cookie l1" }, { move: { path: "login cookie", label: "Set-Cookie", color: "green" } }] },
      { title: "request.user", text: "이후 요청마다 <b>AuthenticationMiddleware</b>가 세션을 보고 <b>request.user</b>를 채워요.",
        do: [{ show: "mw" }, { hl: "mw" }] },
      { title: "내장 뷰", text: "<b>LoginView·LogoutView</b>·비밀번호 변경·재설정 뷰를 그대로 쓰고 템플릿만 만들면 돼요.",
        do: [{ show: "views" }, { hl: "views" }] },
    ],
    explain: [
      "<b>인증과 인가</b>: <b>인증(Authentication)</b>은 '<b>너는 누구냐</b>'(로그인), <b>인가(Authorization)</b>는 '<b>너는 이걸 해도 되냐</b>'(권한, 10-2)예요. Django는 django.contrib.auth(사용자·그룹·권한·비밀번호 해싱·인증 뷰)와 sessions(세션 저장)로 둘 다 기본 제공해요. 흐름: (1) 로그인 폼 제출 → (2) <b>authenticate(request, username=…, password=…)</b> — AUTHENTICATION_BACKENDS에 등록된 백엔드를 차례로 시도(기본 ModelBackend: DB의 User 조회 + 비밀번호 해시 비교 + is_active 확인), 성공하면 User, 실패하면 None → (3) <b>login(request, user)</b> — 세션에 사용자 ID·백엔드·비밀번호 해시 일부를 저장하고 <b>세션 키를 새로 발급</b>(세션 고정 공격 방지) → (4) 이후 요청에서 <b>AuthenticationMiddleware</b>가 세션을 읽어 <b>request.user</b>를 채워요(로그인 안 했으면 AnonymousUser — is_authenticated False). (5) <b>logout(request)</b> — 세션 데이터를 비워요.",
      "<b>비밀번호 저장</b>: 비밀번호는 절대 평문으로 저장하지 않아요. Django는 <b>user.set_password(raw)</b>로 '알고리즘$반복 횟수$솔트$해시' 형태로 저장하고, check_password로 비교해요. 기본 해셔는 <b>PBKDF2</b>(SHA256, 반복 수십만 회 — 버전마다 증가), 더 강한 <b>Argon2</b>(argon2-cffi 설치 후 PASSWORD_HASHERS 첫 줄에)·scrypt를 쓸 수 있고, 로그인할 때 옛 알고리즘 해시는 자동으로 새 알고리즘으로 갱신돼요. 그래서 user.password = '1234'처럼 직접 대입하면 안 되고 create_user()·set_password()를 써요. <b>AUTH_PASSWORD_VALIDATORS</b>로 비밀번호 규칙(최소 길이, 흔한 비밀번호 금지, 사용자 정보와 유사 금지, 숫자만 금지)을 검사해요. 비밀번호 변경 시 update_session_auth_hash(request, user)로 현재 세션을 유지하고, 다른 기기 세션은 자동으로 무효화돼요.",
      "<b>내장 뷰와 세션 보안</b>: urlpatterns에 path('accounts/', include('django.contrib.auth.urls'))만 추가하면 login/, logout/, password_change/, <b>password_reset/</b>(이메일로 토큰 링크 발송 — 만료 시간 PASSWORD_RESET_TIMEOUT) 등이 생기고, registration/login.html 같은 템플릿만 만들면 돼요. LoginView는 ?next= 파라미터로 원래 페이지로 돌아가며 안전한 URL인지 검사(오픈 리다이렉트 방지)하고, <b>LogoutView는 Django 5.0부터 POST만</b> 받아요(로그아웃 링크는 폼 + csrf_token, 5-4). 설정: LOGIN_URL, LOGIN_REDIRECT_URL, LOGOUT_REDIRECT_URL. 세션 보안: SESSION_COOKIE_SECURE·HTTPONLY·SAMESITE, SESSION_COOKIE_AGE(만료), SESSION_EXPIRE_AT_BROWSER_CLOSE, 세션 저장소(DB 기본, 캐시·Redis). 로그인 시도 제한(django-axes), 2단계 인증, 소셜 로그인은 10-6. API(React·모바일)는 세션 대신 토큰·JWT를 쓰기도 해요(15장).",
    ],
    points: [
      "<b>인증</b> = 누구인가, <b>인가</b> = 해도 되는가",
      "<b>authenticate()</b>(백엔드 · 해시 비교 · is_active) → <b>login()</b>(세션 · 세션 키 재발급)",
      "<b>AuthenticationMiddleware → request.user</b>, 비로그인은 AnonymousUser",
      "비밀번호는 <b>해시</b>(PBKDF2 · Argon2), <b>set_password</b> · AUTH_PASSWORD_VALIDATORS",
      "<b>auth.urls</b> 내장 뷰, <b>LogoutView는 POST</b>(5.0+), 세션 쿠키 Secure · HttpOnly · SameSite",
    ],
    practice: [
      { tag: "Django", text: "관리 명령으로 사용자를 만들 때 User(username='a', password='pass')로 저장하면 평문이 들어가 로그인이 되지 않아요. User.objects.create_user('a', email, 'pass')나 user.set_password('pass'); user.save()를 쓰세요." },
      { tag: "React", text: "같은 도메인에서 Django 세션 + React를 쓴다면 로그인 API에서 login(request, user)를 호출하고 fetch에 credentials: 'include', X-CSRFToken 헤더를 넣으면 돼요(5-4). 토큰을 localStorage에 저장하는 방식보다 XSS로 토큰이 탈취될 위험이 적어요." },
    ],
    tables: [{
      title: "인증 관련 함수",
      head: ["함수", "역할"],
      rows: [
        ["authenticate()", "자격 증명 검사 → User 또는 None"],
        ["login()", "세션에 로그인 상태 저장"],
        ["logout()", "세션 비우기"],
        ["set_password()", "비밀번호 해시 저장"],
        ["update_session_auth_hash()", "비밀번호 변경 후 현재 세션 유지"],
      ],
    }],
    terms: [
      ["인증", "요청한 사용자가 누구인지 확인하는 과정"],
      ["인증 백엔드", "자격 증명을 검사하는 클래스 (ModelBackend 등)"],
      ["세션", "서버에 저장되는 사용자별 상태, 쿠키의 키로 식별"],
      ["AnonymousUser", "로그인하지 않은 요청의 request.user"],
      ["비밀번호 해시", "원문을 복원할 수 없게 변환해 저장한 값"],
    ],
  },

  /* ---------- 10-2 인가 ---------- */
  {
    id: "authorization", file: "ch10/02-authorization.html",
    title: "인가 (권한 검사)",
    summary: "인가는 인증된 사용자가 특정 작업을 할 수 있는지 판단한다. login_required·LoginRequiredMixin으로 로그인을, permission_required·PermissionRequiredMixin·user.has_perm으로 모델 권한을 검사하고, '자기 데이터만' 같은 객체 수준 규칙은 쿼리셋 필터나 객체 권한으로 구현한다. 템플릿에서 버튼을 숨기는 것만으로는 인가가 아니다",
    analogy: {
      icon: "🚪", title: "사원증과 출입 권한",
      text: [
        "사원증으로 <b>건물에 들어온 것</b>(인증)과 <b>서버실 문을 열 수 있는 것</b>(인가)은 별개예요.",
        "게다가 '<b>내 책상 서랍만</b> 열 수 있음'처럼 <b>물건 단위 규칙</b>(객체 권한)도 있어요.",
      ],
    },
    scene: {
      nodes: [
        { id: "req", kind: "box", label: "요청 + request.user", x: 20, y: 30, w: 200, h: 44, color: "blue" },
        { id: "c1", kind: "box", label: "① 로그인했나?", x: 260, y: 30, w: 160, h: 44, color: "purple" },
        { id: "c2", kind: "box", label: "② 권한 있나?", x: 440, y: 30, w: 160, h: 44, color: "purple", hidden: true },
        { id: "c3", kind: "box", label: "③ 이 객체에?", x: 620, y: 30, w: 150, h: 44, color: "purple", hidden: true },
        { id: "r1", kind: "box", label: "login_required → 로그인 페이지", x: 20, y: 110, w: 370, h: 40, color: "red", hidden: true },
        { id: "r2", kind: "box", label: "permission_required · has_perm → 403", x: 410, y: 110, w: 360, h: 40, color: "red", hidden: true },
        { id: "r3", kind: "box", label: "Order.objects.filter(user=request.user) → 남의 것은 404", x: 20, y: 170, w: 750, h: 40, color: "green", hidden: true },
        { id: "ui", kind: "box", label: "템플릿 {% if perms… %}는 표시용 — 검사는 항상 뷰 · API에서", x: 20, y: 240, w: 750, h: 40, color: "orange", hidden: true },
      ],
      links: [{ from: "req", to: "c1" }, { id: "l1", from: "c1", to: "c2", hidden: true }, { id: "l2", from: "c2", to: "c3", hidden: true }],
    },
    steps: [
      { title: "로그인 여부", text: "<b>@login_required·LoginRequiredMixin</b>은 비로그인 사용자를 로그인 페이지로 보내요.",
        do: [{ show: "r1" }, { move: { path: "req c1", label: "", color: "purple" } }, { hl: "r1" }] },
      { title: "모델 권한", text: "<b>@permission_required('orders.change_order')</b>·<b>user.has_perm()</b>으로 권한이 없으면 403.",
        do: [{ show: "c2 l1 r2" }, { move: { path: "c1 c2", label: "", color: "purple" } }, { hl: "r2" }] },
      { title: "객체 수준", text: "'자기 주문만'은 <b>쿼리셋을 사용자로 필터</b>해 남의 객체는 아예 찾지 못하게(404) 해요.",
        do: [{ show: "c3 l2 r3" }, { move: { path: "c2 c3", label: "", color: "green" } }, { hl: "r3" }] },
      { title: "표시와 검사", text: "템플릿의 <b>{% if perms %}</b>로 버튼을 숨기는 건 UI일 뿐, <b>검사는 항상 서버</b>에서 해요.",
        do: [{ show: "ui" }, { hl: "ui" }] },
      { title: "정리", text: "인가는 <b>로그인 → 역할·권한 → 객체</b> 3단계로 생각하면 빠뜨리지 않아요.",
        do: [{ hl: "c1 c2 c3" }] },
    ],
    explain: [
      "<b>로그인 요구</b>: FBV는 <b>@login_required</b>(비로그인이면 LOGIN_URL?next=현재경로로 리다이렉트), CBV는 <b>LoginRequiredMixin</b>(믹스인은 가장 왼쪽에 — class OrderListView(LoginRequiredMixin, ListView)). Django 5.1+는 <b>LoginRequiredMiddleware</b>로 '기본은 모두 로그인 필요, 예외만 @login_not_required'를 설정할 수 있어 빠뜨림을 막기 좋아요. 그 밖에 @user_passes_test(lambda u: u.is_staff), UserPassesTestMixin(test_func 구현). 로그인했지만 권한이 없을 때 로그인 페이지로 다시 보내면 무한 루프처럼 보이니 raise_exception=True로 403을 반환하는 게 좋아요. API(DRF)는 permission_classes = [IsAuthenticated]로 같은 일을 해요(15장).",
      "<b>모델 권한</b>: migrate 시 모델마다 add·change·delete·view 권한이 생기고(9-1), 사용자에게 직접 또는 <b>그룹</b>을 통해 부여해요(10-5). 검사: user.<b>has_perm('orders.change_order')</b>('앱라벨.코드명' 형식), has_perms([…]), FBV <b>@permission_required('orders.change_order', raise_exception=True)</b>, CBV <b>PermissionRequiredMixin</b>(permission_required = 'orders.change_order'). 슈퍼유저는 항상 True, is_active=False는 항상 False예요. 템플릿에선 {{ perms.orders.change_order }}·{% if perms.orders %}로 버튼·메뉴를 보이거나 숨겨요. 업무용 권한은 Meta.permissions = [('approve_order', '주문 승인')]처럼 커스텀으로 만들어요. 권한 조회 결과는 사용자 객체에 캐시돼, 같은 요청 안에서 권한을 바꾸면 사용자를 다시 조회해야 반영돼요.",
      "<b>객체 수준 인가</b>: 모델 권한은 '<b>주문을 수정할 수 있다</b>'까지만 말해요. 실무의 대부분은 '<b>내 주문만</b>', '<b>우리 회사 데이터만</b>', '<b>작성자나 관리자만</b>' 같은 <b>객체 수준</b> 규칙이에요. 가장 안전한 기본 패턴은 <b>쿼리셋을 사용자 기준으로 필터</b>하는 것: get_object_or_404(Order, pk=pk, <b>user=request.user</b>), CBV get_queryset()에서 return Order.objects.filter(user=self.request.user) — 남의 객체는 404가 되어 존재 여부도 숨겨요. 이걸 빠뜨려 URL의 ID만 바꾸면 남의 데이터가 보이는 취약점을 <b>IDOR</b>(Insecure Direct Object Reference) — OWASP의 '접근 제어 실패'예요. 규칙이 복잡하면 모델 메서드(order.can_edit(user)), 인증 백엔드의 has_perm(user, perm, obj) 확장, django-guardian(객체별 권한 테이블), django-rules(규칙 함수) 등을 써요. 멀티테넌트(회사별 데이터 분리)는 모든 쿼리에 테넌트 필터가 들어가도록 매니저·미들웨어 수준에서 강제하는 게 안전해요. 그리고 <b>템플릿에서 버튼을 숨기는 것은 인가가 아니에요</b> — 요청은 직접 보낼 수 있으니 뷰·API가 항상 검사해요.",
    ],
    points: [
      "로그인: <b>login_required · LoginRequiredMixin</b> · LoginRequiredMiddleware(5.1+), 권한 없음은 <b>403</b>",
      "모델 권한: <b>has_perm('앱.코드명')</b> · permission_required · PermissionRequiredMixin",
      "커스텀 권한 <b>Meta.permissions</b>, 템플릿 <b>perms</b>는 표시용",
      "객체 수준: <b>쿼리셋을 user로 필터</b> → 남의 것은 404 (<b>IDOR</b> 방지)",
      "복잡한 규칙: 모델 메서드 · django-guardian · django-rules, 멀티테넌트는 매니저에서 강제",
    ],
    practice: [
      { tag: "Django", text: "OrderDetailView에 LoginRequiredMixin만 붙이고 get_queryset을 그대로 두면 로그인한 누구나 /orders/123/의 숫자만 바꿔 남의 주문을 볼 수 있어요(IDOR). def get_queryset(self): return Order.objects.filter(user=self.request.user)를 반드시 추가하세요." },
      { tag: "React", text: "React에서 관리자가 아니면 '삭제' 버튼을 숨기더라도, DELETE API는 누구나 호출할 수 있어요. DRF 뷰에 permission_classes와 get_queryset 필터를 두고, 프런트의 권한 표시는 API가 내려주는 can_delete 같은 값으로만 정하세요." },
    ],
    tables: [{
      title: "인가 도구 정리",
      head: ["검사", "FBV", "CBV"],
      rows: [
        ["로그인", "@login_required", "LoginRequiredMixin"],
        ["모델 권한", "@permission_required", "PermissionRequiredMixin"],
        ["임의 조건", "@user_passes_test", "UserPassesTestMixin"],
        ["객체 소유", "get_object_or_404(…, user=)", "get_queryset() 필터"],
      ],
    }],
    terms: [
      ["인가", "사용자가 특정 작업을 할 수 있는지 판단하는 과정"],
      ["has_perm", "사용자의 권한 보유 여부를 확인하는 메서드"],
      ["객체 수준 권한", "개별 객체 단위로 접근을 제어하는 규칙"],
      ["IDOR", "ID만 바꿔 남의 객체에 접근하는 취약점"],
      ["403 Forbidden", "인증됐지만 권한이 없음을 뜻하는 HTTP 상태"],
    ],
  },

  /* ---------- 10-3 기본 User 모델 ---------- */
  {
    id: "user-model", file: "ch10/03-user-model.html",
    title: "기본 User 모델",
    summary: "django.contrib.auth.models.User는 username·password·email·first_name·last_name·is_active·is_staff·is_superuser·last_login·date_joined 필드와 groups·user_permissions 관계를 가진다. create_user·create_superuser로 생성하고, 코드에서는 get_user_model()과 settings.AUTH_USER_MODEL로 참조한다. 추가 정보는 프로필 모델(1:1)로 붙일 수 있다",
    analogy: {
      icon: "📇", title: "기본 회원 카드",
      text: [
        "Django가 처음부터 주는 <b>기본 회원 카드</b>예요. 이름·비밀번호·이메일·<b>활성 여부·직원 여부·관리자 여부</b> 칸이 이미 있어요.",
        "다른 서류에서 이 카드를 가리킬 땐 '<b>회원 카드 양식</b>'이라는 <b>이름표</b>(AUTH_USER_MODEL)로 불러요. 양식이 바뀌어도 서류를 고칠 필요가 없게요.",
      ],
    },
    scene: {
      nodes: [
        { id: "u", kind: "box", label: "auth.User", x: 20, y: 30, w: 200, h: 44, color: "purple" },
        { id: "f", kind: "box", label: "username · password(해시) · email · first/last_name", x: 250, y: 30, w: 520, h: 44, color: "blue" },
        { id: "flags", kind: "box", label: "is_active · is_staff · is_superuser · last_login · date_joined", x: 250, y: 90, w: 520, h: 40, color: "blue", hidden: true },
        { id: "rel", kind: "box", label: "groups · user_permissions (M:N)", x: 250, y: 145, w: 520, h: 40, color: "green", hidden: true },
        { id: "mk", kind: "box", label: "create_user() · create_superuser()", x: 20, y: 210, w: 370, h: 44, color: "orange", hidden: true },
        { id: "ref", kind: "box", label: "get_user_model() · settings.AUTH_USER_MODEL", x: 410, y: 210, w: 360, h: 44, color: "orange", hidden: true },
        { id: "prof", kind: "box", label: "Profile(user = OneToOneField) — 추가 정보", x: 20, y: 275, w: 750, h: 36, color: "red", hidden: true },
      ],
      links: [{ from: "u", to: "f" }],
    },
    steps: [
      { title: "기본 필드", text: "<b>username·password·email·이름</b> 필드가 있어요. password는 해시 문자열이에요.",
        do: [{ hl: "u f" }] },
      { title: "상태 플래그", text: "<b>is_active</b>(계정 사용 가능), <b>is_staff</b>(Admin 로그인), <b>is_superuser</b>(모든 권한).",
        do: [{ show: "flags" }, { hl: "flags" }] },
      { title: "권한 관계", text: "<b>groups·user_permissions</b> 다대다 관계로 권한을 받아요(10-5).",
        do: [{ show: "rel" }, { hl: "rel" }] },
      { title: "생성 · 참조", text: "<b>create_user()</b>로 만들고, 코드에선 <b>get_user_model()·AUTH_USER_MODEL</b>로 참조해요.",
        do: [{ show: "mk ref" }, { hl: "mk ref" }] },
      { title: "확장", text: "추가 정보는 <b>프로필 모델(1:1)</b>로 붙이거나, 새 프로젝트라면 <b>커스텀 User</b>(10-4)로 시작해요.",
        do: [{ show: "prof" }, { hl: "prof" }] },
    ],
    explain: [
      "<b>필드와 플래그</b>: 기본 User(django.contrib.auth.models.User, AbstractUser 상속)의 필드 — <b>username</b>(필수·유니크, 150자, 로그인 ID), <b>password</b>(해시 문자열 — 10-1), email(선택·유니크 아님!), first_name, last_name, <b>is_active</b>(False면 로그인 불가 — 사용자 삭제 대신 비활성화 권장, FK로 연결된 주문·이력을 보존), <b>is_staff</b>(Admin 로그인 가능), <b>is_superuser</b>(모든 권한 검사 통과), last_login, date_joined. 관계 — <b>groups</b>(Group M:N), <b>user_permissions</b>(Permission M:N). 메서드 — get_full_name(), check_password(), set_password(), has_perm(), email_user(). 속성 — is_authenticated(로그인 사용자는 항상 True — 템플릿·뷰에서 로그인 여부 확인), is_anonymous. 기본 User의 한계: 이메일로 로그인하려면 username과 email을 맞추는 우회가 필요하고, 이름 필드가 서양식(first/last)이며, 필드를 추가할 수 없어요.",
      "<b>생성과 참조</b>: 생성 — User.objects.<b>create_user</b>(username, email=None, password=None, **extra)(비밀번호 해시·정규화 포함), <b>create_superuser</b>(…)(is_staff·is_superuser True), 명령 python manage.py createsuperuser(--noinput과 환경 변수로 자동화 가능). 관리 화면 — Admin의 UserAdmin이 비밀번호 변경 폼까지 제공. <b>참조 원칙</b>: 다른 코드에서 User를 직접 import하지 않아요 — 모델 FK에는 <b>settings.AUTH_USER_MODEL</b>(문자열 'auth.User' 또는 'accounts.User')을, 그 밖의 코드(뷰·폼·테스트)에는 <b>get_user_model()</b>을 써요. 이렇게 하면 나중에 커스텀 User로 바꾸거나 재사용 가능한 앱을 만들 때 코드가 깨지지 않아요. 예: owner = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.PROTECT, related_name='orders').",
      "<b>확장 방법</b>: 기본 User에 정보를 더하는 방법 — (1) <b>프로필 모델</b>: class Profile(models.Model): user = models.OneToOneField(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='profile'); phone, birth_date, avatar… — 기존 프로젝트에서 User를 바꾸지 않고 확장할 때 유용. 단점 — 접근할 때마다 JOIN·추가 쿼리(select_related('profile')), 사용자 생성 시 프로필도 함께 만들어야 함(가입 뷰에서 생성하거나 post_save 시그널 — 11장). (2) <b>프록시 모델</b>(6-7) — 필드 없이 메서드·매니저만 추가. (3) <b>커스텀 User 모델</b>(10-4) — 새 프로젝트의 공식 권장. 개인정보 관점: 사용자 테이블에는 꼭 필요한 정보만 두고, 민감 정보(주민번호 등)는 저장하지 않거나 별도 보호하며, 탈퇴 시 익명화 정책을 정해 둬요.",
    ],
    points: [
      "필드: <b>username · password(해시) · email</b> · 이름 · last_login · date_joined",
      "플래그: <b>is_active</b>(삭제 대신 비활성화) · <b>is_staff</b>(Admin) · <b>is_superuser</b>(모든 권한)",
      "<b>groups · user_permissions</b>, is_authenticated · check_password · has_perm",
      "생성은 <b>create_user · create_superuser</b>, 참조는 <b>AUTH_USER_MODEL · get_user_model()</b>",
      "확장: <b>프로필 1:1</b>(select_related) · 프록시 · <b>새 프로젝트는 커스텀 User</b>",
    ],
    practice: [
      { tag: "Django", text: "퇴사자 계정을 user.delete()로 지우면 그 사용자가 만든 주문·이력이 CASCADE로 사라지거나 PROTECT로 삭제가 막혀요. is_active=False로 비활성화하면 로그인만 막히고 기록은 보존돼요." },
      { tag: "실무", text: "재사용 앱이나 공통 모듈에서 from django.contrib.auth.models import User를 쓰면, 커스텀 User를 쓰는 프로젝트에서 엉뚱한 테이블을 참조해 오류가 나요. FK엔 settings.AUTH_USER_MODEL, 코드에선 get_user_model()을 습관화하세요." },
    ],
    tables: [{
      title: "사용자 상태 플래그",
      head: ["플래그", "의미"],
      rows: [
        ["is_active", "False면 로그인 불가 (비활성화)"],
        ["is_staff", "Admin 로그인 가능"],
        ["is_superuser", "모든 권한 검사 통과"],
        ["is_authenticated", "로그인 사용자면 항상 True (속성)"],
      ],
    }],
    terms: [
      ["User 모델", "Django 기본 사용자 모델 (auth.User)"],
      ["AUTH_USER_MODEL", "프로젝트가 쓰는 사용자 모델을 지정하는 설정"],
      ["get_user_model", "현재 사용자 모델 클래스를 반환하는 함수"],
      ["create_user", "비밀번호를 해시해 사용자를 만드는 매니저 메서드"],
      ["프로필 모델", "User와 1:1로 연결해 추가 정보를 담는 모델"],
    ],
  },

  /* ---------- 10-4 커스텀 User 모델 ---------- */
  {
    id: "custom-user", file: "ch10/04-custom-user.html",
    title: "커스텀 User 모델",
    summary: "새 프로젝트는 첫 migrate 전에 AbstractUser를 상속한 커스텀 User를 만들고 AUTH_USER_MODEL로 지정하는 것이 공식 권장이다. 이메일 로그인처럼 구조를 크게 바꾸려면 AbstractBaseUser + PermissionsMixin과 커스텀 매니저(create_user)를 구현한다. 프로젝트 중간에 바꾸기는 매우 어려우므로 처음에 결정한다",
    analogy: {
      icon: "🏗️", title: "기초 공사 때 정하는 설계",
      text: [
        "회원 카드 양식은 <b>건물 기초</b>와 같아요. 다 지은 뒤에 기초를 바꾸면 <b>건물 전체를 다시 뜯어야</b> 해요.",
        "그래서 지금 당장 바꿀 게 없어도 <b>'우리 회사 회원 카드' 양식을 처음부터</b> 만들어 두면, 나중에 칸을 추가하기 쉬워요.",
      ],
    },
    scene: {
      nodes: [
        { id: "a", kind: "box", label: "class User(AbstractUser): pass", x: 20, y: 30, w: 370, h: 44, color: "green" },
        { id: "set", kind: "box", label: "AUTH_USER_MODEL = \"accounts.User\"", x: 410, y: 30, w: 360, h: 44, color: "purple" },
        { id: "first", kind: "box", label: "첫 migrate 전에!", x: 410, y: 90, w: 360, h: 40, color: "red", hidden: true },
        { id: "b", kind: "box", label: "AbstractBaseUser + PermissionsMixin", x: 20, y: 160, w: 370, h: 44, color: "blue", hidden: true },
        { id: "mgr", kind: "box", label: "USERNAME_FIELD=\"email\" · UserManager", x: 410, y: 160, w: 360, h: 44, color: "blue", hidden: true },
        { id: "adm", kind: "box", label: "UserAdmin · UserCreationForm 맞춤 · get_user_model()", x: 20, y: 230, w: 750, h: 40, color: "orange", hidden: true },
      ],
      links: [{ from: "a", to: "set" }],
    },
    steps: [
      { title: "최소 커스텀", text: "<b>AbstractUser</b>를 상속한 User를 만들고 <b>AUTH_USER_MODEL</b>로 지정해요. 필드는 나중에 추가해도 돼요.",
        do: [{ move: { path: "a set", label: "지정", color: "purple" } }] },
      { title: "타이밍", text: "반드시 <b>첫 migrate 전에</b> 해요. 이후에 바꾸면 FK·마이그레이션·데이터를 모두 옮겨야 해요.",
        do: [{ show: "first" }, { hl: "first" }] },
      { title: "구조 변경", text: "username을 없애고 <b>이메일 로그인</b>으로 하려면 <b>AbstractBaseUser + PermissionsMixin</b>으로 직접 정의해요.",
        do: [{ show: "b" }, { hl: "b" }] },
      { title: "매니저", text: "<b>USERNAME_FIELD</b>·REQUIRED_FIELDS를 정하고, <b>create_user·create_superuser</b>를 가진 매니저를 구현해요.",
        do: [{ show: "mgr" }, { hl: "mgr" }] },
      { title: "주변 정리", text: "<b>UserAdmin</b>·생성·변경 폼을 새 모델에 맞추고, 코드는 get_user_model()로 참조해요.",
        do: [{ show: "adm" }, { hl: "adm" }] },
    ],
    explain: [
      "<b>왜 처음에 만드나</b>: Django 공식 문서는 '<b>새 프로젝트를 시작할 때는 기본 User로 충분해 보여도 커스텀 User 모델을 설정하라</b>'고 강하게 권해요. 이유: AUTH_USER_MODEL은 모든 FK·권한·Admin·세션·서드파티 앱이 참조하는 기초라서, 프로젝트 중간에 바꾸면 테이블 이름 변경, 모든 FK 재지정, 마이그레이션 이력 재구성, 기존 데이터 이전이 필요해 사실상 큰 수술이에요(공식 문서도 '수동 작업이 많고 자동 지원이 없다'고 경고). 반면 처음부터 accounts/models.py에 <b>class User(AbstractUser): pass</b>를 두고 settings.py에 <b>AUTH_USER_MODEL = 'accounts.User'</b>를 설정해 두면, 나중에 phone·nickname·company 같은 필드를 추가하는 건 일반 마이그레이션이에요. 이 설정은 반드시 <b>첫 migrate 전에</b>(auth 테이블이 만들어지기 전에) 해야 해요.",
      "<b>두 가지 방식</b>: (1) <b>AbstractUser 상속</b> — 기본 User의 모든 필드·동작을 유지하고 필드만 추가: class User(AbstractUser): phone = models.CharField(max_length=20, blank=True); company = models.ForeignKey('companies.Company', null=True, on_delete=models.SET_NULL). 대부분의 프로젝트는 이걸로 충분해요. 이메일 유니크·필수만 바꾸려면 email = models.EmailField(unique=True)로 재정의. (2) <b>AbstractBaseUser + PermissionsMixin</b> — username 없이 <b>이메일로 로그인</b>하거나 필드 구성을 완전히 바꿀 때: class User(AbstractBaseUser, PermissionsMixin): email = models.EmailField(unique=True); name = models.CharField(max_length=50); is_active = …; is_staff = …; date_joined = …; <b>USERNAME_FIELD = 'email'</b>; <b>REQUIRED_FIELDS = ['name']</b>(createsuperuser가 물어볼 추가 필드); objects = <b>UserManager()</b>. 매니저는 BaseUserManager를 상속해 create_user(email, password, **extra)(normalize_email, set_password, save)와 create_superuser(is_staff·is_superuser True)를 구현해요. PermissionsMixin이 is_superuser·groups·user_permissions·has_perm을 제공해요.",
      "<b>주변 작업과 주의점</b>: (1) <b>Admin</b> — admin.site.register(User, UserAdmin)(AbstractUser 상속이면 기본 UserAdmin 사용 가능, 필드 추가 시 fieldsets에 추가), AbstractBaseUser 방식이면 ordering·list_display·fieldsets·add_fieldsets를 새 필드에 맞게 재정의. (2) <b>폼</b> — UserCreationForm·UserChangeForm은 Meta.model을 새 User로 지정한 서브클래스를 만들어 써요. (3) <b>참조</b> — 모든 FK는 settings.AUTH_USER_MODEL, 코드는 get_user_model()(10-3). (4) 이메일 로그인이면 대소문자 정규화(User@x.com vs user@x.com)를 위해 create_user에서 lower(), 유니크 제약을 Lower('email') 표현식으로(7-3) 걸어요. (5) 이미 운영 중인 프로젝트에서 바꿔야 한다면 — 기존 auth_user 테이블을 그대로 쓰는 커스텀 모델(db_table='auth_user')로 전환하는 방법 등이 있지만 반드시 백업·스테이징 검증 후 진행하고, 가능하면 프로필 모델(10-3)로 우회하는 게 현실적이에요. (6) django-allauth(10-6) 같은 서드파티도 AUTH_USER_MODEL과 USERNAME_FIELD 설정을 따르니 함께 맞춰요.",
    ],
    points: [
      "새 프로젝트는 <b>커스텀 User</b>가 공식 권장 — <b>첫 migrate 전에</b> 설정",
      "최소형: <b>class User(AbstractUser): pass</b> + <b>AUTH_USER_MODEL</b>",
      "필드 추가는 AbstractUser 상속으로 충분, email unique 재정의",
      "이메일 로그인 · 구조 변경: <b>AbstractBaseUser + PermissionsMixin</b> · <b>USERNAME_FIELD</b> · REQUIRED_FIELDS · 매니저",
      "<b>UserAdmin · 생성 폼</b> 맞춤, 중간 변경은 대수술 → 프로필 모델로 우회",
    ],
    practice: [
      { tag: "Django", text: "startproject 직후 accounts 앱을 만들고 class User(AbstractUser): pass와 AUTH_USER_MODEL = 'accounts.User'를 설정한 뒤에 첫 migrate를 실행하세요. 이 5분이 나중에 '전화번호 필드 추가해 주세요' 요청이 왔을 때 몇 주짜리 작업을 일반 마이그레이션 한 줄로 바꿔 줘요." },
      { tag: "실무", text: "이메일 로그인 서비스에서 대소문자 정규화를 안 하면 Kim@x.com과 kim@x.com이 다른 계정이 되어 '가입은 됐는데 로그인이 안 된다'는 문의가 와요. create_user에서 email.lower()로 저장하고 로그인 폼에서도 소문자로 바꿔 비교하세요." },
    ],
    tables: [{
      title: "AbstractUser vs AbstractBaseUser",
      head: ["항목", "AbstractUser", "AbstractBaseUser + PermissionsMixin"],
      rows: [
        ["기본 필드", "username · email · 이름 등 포함", "password · last_login만"],
        ["로그인 ID", "username (변경 가능)", "USERNAME_FIELD로 지정"],
        ["매니저", "기본 UserManager", "직접 구현"],
        ["작업량", "적음", "많음"],
        ["용도", "필드 추가", "이메일 로그인 · 구조 변경"],
      ],
    }],
    terms: [
      ["커스텀 User 모델", "프로젝트가 직접 정의한 사용자 모델"],
      ["AbstractUser", "기본 User의 필드를 모두 가진 추상 모델"],
      ["AbstractBaseUser", "비밀번호·로그인 기능만 가진 최소 추상 모델"],
      ["USERNAME_FIELD", "로그인 식별자로 쓸 필드 지정"],
      ["PermissionsMixin", "권한·그룹·슈퍼유저 기능을 더하는 믹스인"],
    ],
  },

  /* ---------- 10-5 사용자와 권한 ---------- */
  {
    id: "permissions", file: "ch10/05-permissions.html",
    title: "사용자 · 그룹 · 권한",
    summary: "권한(Permission)은 '앱.코드명' 형태로 모델마다 add·change·delete·view가 자동 생성되고 Meta.permissions로 커스텀 권한을 추가한다. 사용자에게 직접 주기보다 역할별 그룹(Group)에 권한을 묶어 사용자를 그룹에 넣는 RBAC 방식이 관리하기 쉽다. 그룹·권한 구성은 데이터 마이그레이션이나 관리 명령으로 코드화한다",
    analogy: {
      icon: "🏷️", title: "직급별 열쇠 꾸러미",
      text: [
        "직원마다 열쇠를 하나하나 나눠 주면 관리가 안 돼요. '<b>CS팀 열쇠 꾸러미</b>', '<b>물류팀 열쇠 꾸러미</b>'(그룹)를 만들어 두고 사람을 꾸러미에 넣어요.",
        "새 문이 생기면 <b>꾸러미에 열쇠 하나만 추가</b>하면 팀원 전체가 열 수 있어요.",
      ],
    },
    scene: {
      nodes: [
        { id: "u1", kind: "box", label: "김CS", x: 20, y: 30, w: 140, h: 40, color: "blue" },
        { id: "u2", kind: "box", label: "박CS", x: 20, y: 80, w: 140, h: 40, color: "blue" },
        { id: "u3", kind: "box", label: "이물류", x: 20, y: 130, w: 140, h: 40, color: "blue" },
        { id: "g1", kind: "box", label: "그룹: CS", x: 250, y: 50, w: 170, h: 44, color: "purple" },
        { id: "g2", kind: "box", label: "그룹: 물류", x: 250, y: 128, w: 170, h: 44, color: "purple" },
        { id: "p1", kind: "box", label: "orders.view_order · change_order", x: 500, y: 30, w: 270, h: 40, color: "green", hidden: true },
        { id: "p2", kind: "box", label: "orders.ship_order (커스텀)", x: 500, y: 130, w: 270, h: 40, color: "green", hidden: true },
        { id: "meta", kind: "box", label: "Meta.permissions = [(\"ship_order\", \"출고 처리\")]", x: 20, y: 205, w: 750, h: 40, color: "orange", hidden: true },
        { id: "code", kind: "box", label: "그룹 · 권한 구성은 데이터 마이그레이션 · 관리 명령으로 코드화", x: 20, y: 265, w: 750, h: 40, color: "red", hidden: true },
      ],
      links: [{ from: "u1", to: "g1" }, { from: "u2", to: "g1" }, { from: "u3", to: "g2" }, { id: "l1", from: "g1", to: "p1", hidden: true }, { id: "l2", from: "g2", to: "p2", hidden: true }],
    },
    steps: [
      { title: "그룹에 소속", text: "사용자를 역할별 <b>그룹</b>에 넣어요. 사람 단위가 아니라 <b>역할 단위</b>로 관리해요(RBAC).",
        do: [{ hl: "g1 g2" }] },
      { title: "그룹에 권한", text: "권한은 <b>그룹에 묶어서</b> 부여해요. 그룹의 모든 사용자가 그 권한을 갖게 돼요.",
        do: [{ show: "p1 p2 l1 l2" }, { move: [{ path: "u1 g1 p1", label: "", color: "green" }, { path: "u3 g2 p2", label: "", color: "green" }] }] },
      { title: "커스텀 권한", text: "add·change·delete·view 외 업무 권한은 <b>Meta.permissions</b>로 만들어요(출고 처리, 환불 승인).",
        do: [{ show: "meta" }, { hl: "meta p2" }] },
      { title: "코드화", text: "그룹·권한 구성은 Admin에서 손으로 만들지 말고 <b>데이터 마이그레이션·관리 명령</b>으로 코드에 남겨요.",
        do: [{ show: "code" }, { hl: "code" }] },
      { title: "검사", text: "검사는 늘 <b>권한 이름</b>으로 — user.has_perm('orders.ship_order'). 그룹 이름으로 분기하지 않아요.",
        do: [{ hl: "p2" }] },
    ],
    explain: [
      "<b>권한(Permission)</b>: auth_permission 테이블의 행으로, content_type(어느 모델) + <b>codename</b>(change_order) + name(사람이 읽는 이름)으로 구성되고 코드에서는 '<b>앱라벨.codename</b>'(orders.change_order)으로 써요. migrate 때 모델마다 <b>add · change · delete · view</b> 4개가 자동 생성되고(Meta.default_permissions로 조정), 업무용 권한은 <b>Meta.permissions</b> = [('ship_order', '출고 처리'), ('approve_refund', '환불 승인')]로 추가해요(마이그레이션 후 생성). 모델과 무관한 권한(리포트 보기)도 '리포트' 같은 이름의 모델 Meta에 두는 게 일반적이에요. 권한은 '이 사용자가 이 <b>종류</b>의 작업을 할 수 있다'까지만 말하고, '어떤 객체에'는 10-2의 객체 수준 규칙으로 다뤄요.",
      "<b>그룹과 RBAC</b>: <b>Group</b>은 권한 묶음이에요. 사용자에게 권한을 하나하나 주면(user.user_permissions.add(…)) 사람이 늘수록 누가 무엇을 할 수 있는지 파악할 수 없어요. 대신 역할별 그룹 — 'CS'(주문 view·change), '물류'(주문 view + ship_order), '정산'(approve_refund) — 을 만들고 사용자를 그룹에 넣는 <b>역할 기반 접근 제어(RBAC)</b>로 관리해요: user.groups.add(Group.objects.get(name='CS')). 사용자의 최종 권한 = 직접 권한 ∪ 소속 그룹 권한(user.get_all_permissions()). 슈퍼유저는 검사 없이 모두 통과하니 일상 업무 계정에 쓰지 않아요. 검사 코드는 <b>항상 권한으로</b> — if user.groups.filter(name='CS').exists()처럼 그룹 이름으로 분기하면 역할이 바뀔 때 코드를 고쳐야 하고, 권한 체계와 어긋나요.",
      "<b>구성의 코드화와 운영</b>: Admin에서 손으로 그룹을 만들면 개발·스테이징·운영 환경마다 구성이 달라지고 재현이 안 돼요. 그룹과 권한 할당을 <b>데이터 마이그레이션</b>(RunPython — apps.get_model('auth', 'Group'), 7-6)이나 <b>멱등한 관리 명령</b>(python manage.py setup_roles — get_or_create로 여러 번 실행해도 같은 결과)으로 코드에 남겨요. 주의 — 권한 행은 post_migrate 시점에 만들어지므로 같은 마이그레이션 묶음에서 새로 만든 커스텀 권한을 그룹에 할당하려면 관리 명령으로 나중에 실행하거나 create_permissions를 먼저 호출해요. 운영: (1) 정기적으로 '누가 어떤 그룹에 있나' 점검(권한 리뷰 — 퇴사·부서 이동 반영), (2) 최소 권한 원칙, (3) 권한 변경 이력은 LogEntry·django-simple-history로 감사. 사내 SSO(Entra ID·Okta)의 그룹과 Django 그룹을 로그인 시 동기화하는 패턴도 많이 써요.",
    ],
    points: [
      "권한 = <b>'앱라벨.codename'</b>, 모델마다 <b>add · change · delete · view</b> 자동",
      "업무 권한은 <b>Meta.permissions</b>, 객체 수준은 별도 규칙(10-2)",
      "<b>그룹 = 권한 묶음</b>, 사용자는 그룹에 → <b>RBAC</b>, 최종 권한 = 직접 ∪ 그룹",
      "검사는 <b>권한 이름으로</b>(has_perm), 그룹 이름 분기 X, 슈퍼유저는 최소",
      "그룹 구성은 <b>데이터 마이그레이션 · 멱등 관리 명령</b>으로 코드화, 정기 권한 리뷰",
    ],
    practice: [
      { tag: "Django", text: "python manage.py setup_roles 같은 관리 명령에 ROLES = {'CS': ['orders.view_order', 'orders.change_order'], '물류': ['orders.view_order', 'orders.ship_order']}를 두고 get_or_create + permissions.set()으로 구성하세요. 배포 파이프라인에서 migrate 뒤에 실행하면 모든 환경의 역할이 같아져요." },
      { tag: "AWS", text: "AWS IAM에서 사용자에게 정책을 직접 붙이지 않고 IAM 그룹·역할에 붙이는 것과 같은 원리예요. Django도 사용자 개별 권한(user_permissions)은 예외적인 경우에만 쓰고, 기본은 그룹으로 관리하세요." },
    ],
    tables: [{
      title: "권한 부여 방식 비교",
      head: ["방식", "장점", "단점"],
      rows: [
        ["사용자에게 직접", "예외 처리 간단", "인원이 늘면 파악 불가"],
        ["그룹 (RBAC)", "역할 단위 관리 · 감사 쉬움", "역할 설계 필요"],
        ["슈퍼유저", "검사 없이 전부", "위험 — 최소 인원만"],
      ],
    }],
    terms: [
      ["Permission", "'앱.codename'으로 표현되는 작업 권한"],
      ["Group", "여러 권한을 묶은 역할 단위"],
      ["RBAC", "역할 기반 접근 제어"],
      ["Meta.permissions", "모델에 커스텀 권한을 정의하는 옵션"],
      ["최소 권한 원칙", "업무에 필요한 최소한의 권한만 부여하는 원칙"],
    ],
  },

  /* ---------- 10-6 django-allauth ---------- */
  {
    id: "allauth", file: "ch10/06-allauth.html",
    title: "django-allauth (가입 · 이메일 인증 · 소셜 로그인)",
    summary: "django-allauth는 회원가입, 이메일 인증, 비밀번호 재설정, 소셜 로그인(Google·GitHub·LINE 등), MFA를 한 패키지로 제공하는 서드파티 앱이다. INSTALLED_APPS·인증 백엔드·미들웨어·URL을 추가하고 ACCOUNT_* 설정으로 로그인 방식과 이메일 인증을 정한다. 소셜 로그인은 공급자 앱의 클라이언트 ID·시크릿과 리다이렉트 URI를 등록한다",
    analogy: {
      icon: "🔑", title: "통합 출입 관리 시스템",
      text: [
        "직접 만들면 <b>가입 창구·이메일 확인·비밀번호 분실 창구·외부 신분증(Google) 확인</b>을 모두 따로 세워야 해요.",
        "allauth는 이걸 <b>한 세트로 설치</b>해 주는 출입 관리 시스템이에요. 우리는 <b>규칙(설정)과 디자인(템플릿)</b>만 정하면 돼요.",
      ],
    },
    scene: {
      nodes: [
        { id: "app", kind: "box", label: "allauth · allauth.account · socialaccount", x: 20, y: 25, w: 750, h: 40, color: "purple" },
        { id: "sign", kind: "box", label: "가입 · 로그인 · 이메일 인증", x: 20, y: 85, w: 240, h: 44, color: "blue", hidden: true },
        { id: "pw", kind: "box", label: "비밀번호 재설정 · 변경", x: 275, y: 85, w: 240, h: 44, color: "blue", hidden: true },
        { id: "mfa", kind: "box", label: "MFA (TOTP · 복구 코드)", x: 530, y: 85, w: 240, h: 44, color: "blue", hidden: true },
        { id: "user", kind: "box", label: "사용자 브라우저", x: 20, y: 165, w: 180, h: 44, color: "green", hidden: true },
        { id: "prov", kind: "box", label: "Google · GitHub · LINE (OAuth2/OIDC)", x: 250, y: 165, w: 300, h: 44, color: "orange", hidden: true },
        { id: "cb", kind: "box", label: "콜백 → 계정 연결", x: 590, y: 165, w: 180, h: 44, color: "green", hidden: true },
        { id: "set", kind: "box", label: "ACCOUNT_LOGIN_METHODS · ACCOUNT_EMAIL_VERIFICATION · 템플릿 오버라이드", x: 20, y: 245, w: 750, h: 40, color: "red", hidden: true },
      ],
      links: [{ id: "l1", from: "user", to: "prov", hidden: true }, { id: "l2", from: "prov", to: "cb", hidden: true }],
    },
    steps: [
      { title: "한 패키지", text: "<b>django-allauth</b>는 로컬 계정과 소셜 계정을 함께 다루는 인증 패키지예요.",
        do: [{ hl: "app" }] },
      { title: "로컬 계정 기능", text: "<b>가입·로그인·이메일 인증</b>, 비밀번호 재설정, <b>MFA</b>까지 화면과 흐름을 제공해요.",
        do: [{ show: "sign pw mfa" }, { hl: "sign pw mfa" }] },
      { title: "소셜 로그인", text: "사용자를 <b>Google 등 공급자</b>로 보내 로그인시키고, 콜백으로 돌아오면 계정을 만들거나 연결해요.",
        do: [{ show: "user prov cb l1 l2" }, { move: { path: "user prov cb", label: "OAuth", color: "orange" } }] },
      { title: "설정", text: "<b>ACCOUNT_LOGIN_METHODS</b>(이메일·아이디), <b>ACCOUNT_EMAIL_VERIFICATION</b>(필수 여부) 등으로 규칙을 정해요.",
        do: [{ show: "set" }, { hl: "set" }] },
      { title: "디자인", text: "templates/account/… 템플릿을 덮어써 화면을 사이트 디자인에 맞춰요.",
        do: [{ hl: "set sign" }] },
    ],
    explain: [
      "<b>왜 allauth인가</b>: Django 내장 auth는 로그인·비밀번호 재설정 뷰는 있지만 <b>회원가입, 이메일 인증, 소셜 로그인, MFA</b>는 없어요. 이걸 직접 만들면 토큰 만료·재전송·계정 연결·보안 이슈를 모두 다뤄야 해요. <b>django-allauth</b>는 이를 통합 제공하는 가장 널리 쓰이는 패키지예요: 로컬 계정(가입·로그인·로그아웃·이메일 인증·여러 이메일 관리·비밀번호 변경·재설정), <b>소셜 계정</b>(Google, GitHub, Apple, Microsoft, LINE, Kakao, Naver 등 수십 개 공급자 — OAuth2·OpenID Connect·SAML), <b>MFA</b>(TOTP 인증 앱, 복구 코드, WebAuthn·패스키), 로그인 시도 제한, 헤드리스 API 모드(React·모바일 앱용). 기능·설정 이름이 버전마다 바뀌어 왔으니(예: ACCOUNT_AUTHENTICATION_METHOD → ACCOUNT_LOGIN_METHODS) 사용하는 버전의 공식 문서를 확인해요.",
      "<b>설치와 설정</b>: pip install \"django-allauth[socialaccount]\" → INSTALLED_APPS에 'allauth', 'allauth.account', 'allauth.socialaccount', 'allauth.socialaccount.providers.google'(쓰는 공급자), (MFA는 'allauth.mfa') → <b>AUTHENTICATION_BACKENDS</b> = ['django.contrib.auth.backends.ModelBackend', 'allauth.account.auth_backends.AuthenticationBackend'] → MIDDLEWARE에 'allauth.account.middleware.AccountMiddleware' → urls.py에 path('accounts/', include('allauth.urls')) → migrate. 주요 설정: <b>ACCOUNT_LOGIN_METHODS = {'email'}</b>(이메일로 로그인), ACCOUNT_SIGNUP_FIELDS(가입 시 받을 필드 — 'email*', 'password1*'…), <b>ACCOUNT_EMAIL_VERIFICATION = 'mandatory'</b>(인증해야 로그인 — 'optional', 'none'), ACCOUNT_UNIQUE_EMAIL, LOGIN_REDIRECT_URL. 이메일 발송을 위해 EMAIL_BACKEND(개발은 console, 운영은 SES·SMTP)가 필요해요. 화면은 templates/account/login.html 등을 프로젝트에 두어 덮어쓰고, 가입 시 추가 정보는 ACCOUNT_SIGNUP_FORM_CLASS나 어댑터(DefaultAccountAdapter 상속 — save_user, is_open_for_signup으로 가입 제한)로 처리해요.",
      "<b>소셜 로그인 흐름과 주의</b>: (1) 사용자가 'Google로 로그인' 클릭 → (2) allauth가 Google 인가 페이지로 리다이렉트(client_id, redirect_uri, scope, state) → (3) 사용자가 동의 → (4) Google이 <b>콜백 URL</b>(/accounts/google/login/callback/)로 code를 보냄 → (5) allauth가 code를 토큰으로 교환하고 사용자 정보(이메일·이름)를 받아 → (6) 기존 계정과 연결하거나 새 계정 생성 후 login(). 준비: 공급자 콘솔(Google Cloud Console 등)에 OAuth 클라이언트를 만들고 <b>승인된 리디렉션 URI</b>에 운영·개발 콜백 URL을 정확히 등록, client_id·secret은 SOCIALACCOUNT_PROVIDERS 설정의 APP에 환경 변수로(또는 Admin의 Social applications — 사이트 연결 필요). 주의: (1) 이메일이 같다고 기존 계정에 자동 연결하면 계정 탈취 위험이 있으니 공급자가 이메일을 검증했는지 확인하는 설정(SOCIALACCOUNT_EMAIL_AUTHENTICATION 관련)을 신중히, (2) HTTPS·정확한 도메인 필수(리버스 프록시 뒤라면 SECURE_PROXY_SSL_HEADER로 https 인식), (3) React SPA에선 allauth의 headless 모드나 dj-rest-auth + JWT 조합을 검토해요(15장). 사내 시스템은 Entra ID·Okta 같은 IdP의 OIDC·SAML 연동을 써요.",
    ],
    points: [
      "allauth = <b>가입 · 이메일 인증 · 재설정 · 소셜 로그인 · MFA</b> 통합 (내장 auth에 없는 것)",
      "설치: INSTALLED_APPS · <b>AUTHENTICATION_BACKENDS</b> · AccountMiddleware · <b>allauth.urls</b> · migrate",
      "<b>ACCOUNT_LOGIN_METHODS · ACCOUNT_EMAIL_VERIFICATION</b> · 어댑터 · 템플릿 오버라이드 (버전별 문서 확인)",
      "소셜: 공급자 콘솔에 <b>리디렉션 URI</b> 등록, client_id · secret은 환경 변수",
      "주의: 이메일 자동 연결(계정 탈취) · HTTPS · 프록시 헤더, SPA는 headless · JWT 검토",
    ],
    practice: [
      { tag: "AWS", text: "allauth의 이메일 인증·비밀번호 재설정 메일은 운영에서 Amazon SES로 보내세요(django-ses 또는 SMTP 엔드포인트). SES 샌드박스 해제, 발신 도메인의 SPF·DKIM 설정을 하지 않으면 인증 메일이 스팸함으로 가서 '가입이 안 된다'는 문의가 쏟아져요." },
      { tag: "실무", text: "Google 로그인이 개발에선 되는데 운영에서 redirect_uri_mismatch가 난다면, 콘솔에 https://운영도메인/accounts/google/login/callback/이 정확히 등록됐는지, ALB 뒤에서 Django가 http로 인식해 http 콜백을 만들고 있지 않은지(SECURE_PROXY_SSL_HEADER) 확인하세요." },
    ],
    tables: [{
      title: "내장 auth vs allauth",
      head: ["기능", "django.contrib.auth", "django-allauth"],
      rows: [
        ["로그인 · 로그아웃", "O", "O"],
        ["비밀번호 재설정", "O", "O"],
        ["회원가입", "X (직접 구현)", "O"],
        ["이메일 인증", "X", "O"],
        ["소셜 로그인", "X", "O (수십 개 공급자)"],
        ["MFA", "X", "O"],
      ],
    }],
    terms: [
      ["django-allauth", "가입·이메일 인증·소셜 로그인을 제공하는 Django 패키지"],
      ["OAuth 2.0", "외부 서비스에 권한을 위임하는 인가 프로토콜"],
      ["OIDC", "OAuth 2.0 위에 신원 확인을 더한 인증 프로토콜"],
      ["리디렉션 URI", "로그인 후 공급자가 돌려보낼 콜백 주소"],
      ["MFA", "비밀번호 외 추가 수단으로 확인하는 다단계 인증"],
    ],
  },
];
