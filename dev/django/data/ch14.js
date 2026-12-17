/* 챕터 14. 테스트 */
window.BOOK.chapters.find((c) => c.id === "ch14").concepts = [
  /* ---------- 14-1 Django 테스트 프레임워크 ---------- */
  {
    id: "test-framework", file: "ch14/01-test-framework.html",
    title: "Django 테스트 프레임워크",
    summary: "Django 테스트 프레임워크는 manage.py test로 테스트를 찾아 실행하며, 실행 시 별도의 테스트 DB를 만들고 끝나면 삭제한다. 테스트 클라이언트로 HTTP 요청을 흉내 내고, RequestFactory·assertNumQueries·override_settings·메일 outbox 같은 도구를 제공한다. 테스트는 단위·통합·E2E 피라미드로 구성하고 CI에서 매 커밋마다 자동 실행한다",
    analogy: {
      icon: "🧪", title: "실험실의 모의 환경",
      text: [
        "실제 공장(운영 DB)에서 실험하지 않고, <b>똑같이 만든 실험실</b>(테스트 DB)에서 실험한 뒤 <b>실험이 끝나면 치워요</b>.",
        "손님 대신 <b>모의 손님</b>(테스트 클라이언트)이 주문해 보고, 결과가 기대와 같은지 <b>체크리스트</b>(assert)로 확인해요.",
      ],
    },
    scene: {
      nodes: [
        { id: "cmd", kind: "box", label: "python manage.py test", x: 20, y: 30, w: 240, h: 44, color: "purple" },
        { id: "find", kind: "box", label: "test*.py 찾기", x: 290, y: 30, w: 180, h: 44, color: "blue" },
        { id: "db", kind: "box", label: "테스트 DB 생성 (test_shop)", x: 500, y: 30, w: 270, h: 44, color: "orange" },
        { id: "run", kind: "box", label: "각 테스트 실행 → 트랜잭션 롤백", x: 290, y: 100, w: 480, h: 40, color: "green", hidden: true },
        { id: "drop", kind: "box", label: "끝나면 테스트 DB 삭제", x: 500, y: 160, w: 270, h: 40, color: "orange", hidden: true },
        { id: "tools", kind: "box", label: "Client · RequestFactory · assertNumQueries · override_settings · mail.outbox", x: 20, y: 225, w: 750, h: 40, color: "purple", hidden: true },
        { id: "pyr", kind: "box", label: "단위(많이) → 통합 → E2E(적게) · CI 자동 실행", x: 20, y: 280, w: 750, h: 34, color: "red", hidden: true },
      ],
      links: [{ from: "cmd", to: "find" }, { from: "find", to: "db" }, { id: "l1", from: "db", to: "run", hidden: true }, { id: "l2", from: "run", to: "drop", hidden: true }],
    },
    steps: [
      { title: "테스트 찾기", text: "<b>manage.py test</b>가 앱들에서 <b>test*.py</b> 파일의 테스트를 찾아요.",
        do: [{ move: { path: "cmd find", label: "탐색", color: "blue" } }] },
      { title: "테스트 DB", text: "운영·개발 DB를 건드리지 않게 <b>test_ 접두사의 별도 DB</b>를 만들고 마이그레이션을 적용해요.",
        do: [{ move: { path: "find db", label: "생성", color: "orange" } }] },
      { title: "격리 실행", text: "각 테스트는 <b>트랜잭션 안에서 실행 후 롤백</b>돼 서로 영향을 주지 않아요.",
        do: [{ show: "run drop l1 l2" }, { move: { path: "db run drop", label: "", color: "green" } }] },
      { title: "도구", text: "<b>테스트 클라이언트</b>로 요청, <b>assertNumQueries</b>로 쿼리 수, <b>override_settings</b>, 메일 outbox 등을 써요.",
        do: [{ show: "tools" }, { hl: "tools" }] },
      { title: "피라미드 · CI", text: "<b>단위 테스트를 많이</b>, E2E는 핵심만. <b>CI</b>에서 매 커밋마다 자동 실행해요.",
        do: [{ show: "pyr" }, { hl: "pyr" }] },
    ],
    explain: [
      "<b>왜 테스트인가</b>: 테스트는 '<b>코드가 의도대로 동작한다는 증거</b>'이자 '<b>고쳐도 안전하다는 보험</b>'이에요. 기능이 늘수록 수동 확인은 불가능해지고, 한 곳을 고치면 다른 곳이 깨지는 회귀가 생겨요. 자동 테스트가 있으면 리팩터링·Django 업그레이드·의존성 업데이트를 자신 있게 할 수 있고, 테스트 자체가 '이 함수는 이렇게 쓰는 것'이라는 실행 가능한 문서가 돼요. Django는 파이썬 표준 <b>unittest</b> 위에 웹 테스트 도구를 더한 프레임워크를 내장하고 있고, 많은 팀이 <b>pytest</b>(14-4)로 실행해요.",
      "<b>실행 흐름</b>: <b>python manage.py test</b>(전체), test orders(앱), test orders.tests.test_views.OrderListTests.test_empty(특정 테스트). 흐름: (1) 테스트 러너가 INSTALLED_APPS 경로에서 <b>test*.py</b> 파일의 TestCase 클래스와 test_로 시작하는 메서드를 찾아요, (2) <b>테스트 DB</b>를 만들어요 — 설정 DB 이름 앞에 test_를 붙인 별도 DB에 마이그레이션 적용(운영 데이터는 절대 건드리지 않음 — 그래서 테스트 실행 계정엔 DB 생성 권한이 필요), (3) 각 테스트를 실행 — TestCase는 테스트마다 <b>트랜잭션으로 감싸 끝나면 롤백</b>해 격리, (4) 끝나면 테스트 DB 삭제(--keepdb로 재사용해 속도 향상). 옵션: --parallel(여러 프로세스로 병렬), --failfast(첫 실패에서 중단), --shuffle(순서 의존성 발견), --tag·--exclude-tag, -v 2(상세), --debug-sql, --pdb(실패 시 디버거 — 13-5). 테스트 중엔 DEBUG가 False로 강제되고, EMAIL_BACKEND는 메모리(locmem)로 바뀌어 실제 메일이 나가지 않아요.",
      "<b>도구와 전략</b>: 내장 도구 — <b>self.client</b>(테스트 클라이언트 — get/post로 URL·미들웨어·뷰·템플릿 전체를 통과하는 요청, force_login(user)로 로그인), <b>RequestFactory</b>(미들웨어 없이 요청 객체만 만들어 뷰 함수를 직접 호출 — 빠른 단위 테스트), assertContains·assertRedirects·assertTemplateUsed·assertFormError, <b>assertNumQueries(n)</b>(쿼리 수 회귀 방지 — 8-8), <b>@override_settings</b>(테스트 동안 설정 변경), <b>mail.outbox</b>(보낸 메일 확인), captureOnCommitCallbacks(on_commit 콜백 실행 — 8-7), freezegun·time-machine(시간 고정), unittest.mock(외부 API 대체). <b>테스트 피라미드</b>: 바닥에 빠르고 많은 <b>단위 테스트</b>(모델 메서드·폼 검증·서비스 함수·유틸), 중간에 <b>통합 테스트</b>(뷰 + DB + 템플릿, API 엔드포인트), 꼭대기에 적은 수의 <b>E2E 테스트</b>(Playwright로 실제 브라우저 — 로그인·결제 같은 핵심 흐름). <b>CI</b>(GitHub Actions)에서 PR마다 운영과 같은 DB(PostgreSQL 서비스 컨테이너)로 실행하고, 실패하면 병합을 막아요. 커버리지(coverage.py)는 '테스트되지 않은 곳'을 찾는 지표로 쓰고, 숫자 자체를 목표로 삼지는 않아요.",
    ],
    points: [
      "테스트 = 동작의 <b>증거</b> + 수정의 <b>보험</b> + 실행 가능한 문서",
      "<b>manage.py test</b> → test*.py 탐색 → <b>test_ DB 생성</b> → 테스트마다 <b>롤백 격리</b> → 삭제",
      "--keepdb · --parallel · --failfast · --shuffle · --tag · --pdb, 테스트 중 DEBUG=False · 메일 locmem",
      "<b>Client · force_login · RequestFactory · assertNumQueries · override_settings · mail.outbox</b> · mock",
      "<b>피라미드</b>(단위 多 → 통합 → E2E 少), <b>CI에서 운영과 같은 DB</b>로, 커버리지는 빈 곳 찾기용",
    ],
    practice: [
      { tag: "AWS", text: "GitHub Actions에서 services로 postgres 컨테이너를 띄우고 DATABASE_URL을 넘겨 manage.py test --parallel을 실행하세요. 로컬 SQLite에서만 통과하는 테스트(JSONField 조회·대소문자 정렬)를 운영 배포 전에 잡을 수 있고, 통과해야만 ECS 배포 단계로 넘어가게 하세요." },
      { tag: "실무", text: "버그 신고가 오면 고치기 전에 그 상황을 재현하는 테스트를 먼저 쓰고 실패를 확인한 뒤 수정하세요(13-4). 이렇게 쌓인 테스트가 같은 버그의 재발을 영구히 막아 줘요." },
    ],
    tables: [{
      title: "테스트 피라미드",
      head: ["층", "대상", "도구", "개수"],
      rows: [
        ["단위", "모델 메서드 · 폼 · 서비스 함수", "TestCase · pytest", "많이"],
        ["통합", "뷰 · API · DB · 템플릿", "Client · APIClient", "중간"],
        ["E2E", "로그인 · 결제 등 핵심 흐름", "Playwright · LiveServerTestCase", "적게"],
      ],
    }],
    terms: [
      ["테스트 러너", "테스트를 찾아 실행하고 결과를 보고하는 도구"],
      ["테스트 DB", "테스트 실행 시 만들어지는 별도 데이터베이스"],
      ["테스트 클라이언트", "HTTP 요청을 흉내 내는 Django 테스트 도구"],
      ["RequestFactory", "요청 객체를 만들어 뷰를 직접 호출하는 도구"],
      ["테스트 피라미드", "단위·통합·E2E 테스트의 권장 비율 모델"],
    ],
  },

  /* ---------- 14-2 tests.py ---------- */
  {
    id: "tests-py", file: "ch14/02-tests-py.html",
    title: "tests.py와 테스트 구성",
    summary: "startapp이 만드는 tests.py는 시작점일 뿐이고, 테스트가 늘면 앱 안에 tests/ 패키지를 만들어 test_models.py·test_views.py·test_forms.py처럼 대상별로 나눈다. 테스트는 Arrange-Act-Assert 구조로 한 가지 동작만 검증하고, 이름에 의도를 담으며, 공통 준비는 setUpTestData·팩토리로 모은다. 경계값·실패 경로·권한까지 테스트한다",
    analogy: {
      icon: "🗂️", title: "점검표 바인더",
      text: [
        "처음엔 <b>점검표 한 장</b>(tests.py)으로 시작하지만, 항목이 많아지면 <b>칸막이 바인더</b>(tests/ 폴더)로 <b>설비별로 나눠</b> 꽂아요.",
        "각 점검 항목은 '<b>준비 → 작동 → 확인</b>' 세 줄로 써서 누가 봐도 무엇을 확인하는지 알 수 있게 해요.",
      ],
    },
    scene: {
      nodes: [
        { id: "one", kind: "box", label: "orders/tests.py (시작)", x: 20, y: 30, w: 250, h: 44, color: "blue" },
        { id: "pkg", kind: "zone", label: "orders/tests/", x: 330, y: 15, w: 440, h: 160, color: "purple", hidden: true },
        { id: "t1", kind: "box", label: "test_models.py", x: 350, y: 50, w: 190, h: 34, color: "green", hidden: true },
        { id: "t2", kind: "box", label: "test_views.py", x: 560, y: 50, w: 190, h: 34, color: "green", hidden: true },
        { id: "t3", kind: "box", label: "test_forms.py", x: 350, y: 95, w: 190, h: 34, color: "green", hidden: true },
        { id: "t4", kind: "box", label: "test_services.py", x: 560, y: 95, w: 190, h: 34, color: "green", hidden: true },
        { id: "aaa", kind: "box", label: "Arrange(준비) → Act(실행) → Assert(확인)", x: 20, y: 200, w: 750, h: 40, color: "orange", hidden: true },
        { id: "what", kind: "box", label: "성공 · 실패 경로 · 경계값 · 권한(남의 데이터) · 쿼리 수", x: 20, y: 258, w: 750, h: 40, color: "red", hidden: true },
      ],
      links: [],
    },
    steps: [
      { title: "시작점", text: "<b>startapp</b>이 만든 tests.py에서 시작해요. 처음 몇 개 테스트는 여기에 써도 돼요.",
        do: [{ hl: "one" }] },
      { title: "패키지로 분리", text: "테스트가 늘면 <b>tests/ 패키지</b>(__init__.py 필수)로 바꾸고 tests.py는 지워요.",
        do: [{ show: "pkg t1 t2 t3 t4" }, { hl: "pkg" }] },
      { title: "대상별 파일", text: "<b>test_models · test_views · test_forms · test_services</b>처럼 대상별로 나누고, 팩토리를 함께 둬요.",
        do: [{ hl: "t1 t2 t3 t4" }] },
      { title: "AAA 구조", text: "각 테스트는 <b>준비 → 실행 → 확인</b> 순서로, <b>한 가지 동작</b>만 검증해요.",
        do: [{ show: "aaa" }, { hl: "aaa" }] },
      { title: "무엇을", text: "성공뿐 아니라 <b>실패 경로·경계값·권한</b>(남의 데이터 접근 차단)까지 테스트해요.",
        do: [{ show: "what" }, { hl: "what" }] },
    ],
    explain: [
      "<b>파일 구성</b>: startapp은 앱마다 <b>tests.py</b>를 만들어 줘요 — 작은 앱은 이걸로 충분해요. 테스트가 수십 개로 늘면 한 파일이 너무 길어지니 <b>tests/ 패키지</b>로 바꿔요: orders/tests/__init__.py(비어 있어도 필수 — 없으면 테스트를 못 찾음), test_models.py, test_forms.py, test_views.py(또는 test_api.py), test_services.py, test_tasks.py, 공통 준비 코드는 factories.py·conftest.py(pytest). 이때 tests.py와 tests/를 함께 두면 이름이 충돌하니 tests.py는 지워요. 파일 이름은 기본 패턴 <b>test*.py</b>에 맞춰야 러너가 찾아요(--pattern으로 변경 가능). 앱에 속하지 않는 통합·E2E 테스트는 프로젝트 루트의 tests/ 폴더에 두기도 해요. 테스트 코드도 프로덕션 코드처럼 리뷰·리팩터링 대상이에요.",
      "<b>좋은 테스트의 구조</b>: <b>Arrange-Act-Assert</b>(준비-실행-확인) — def test_cancel_paid_order_sets_status_canceled(self): order = OrderFactory(status='paid')(준비); order.cancel(by=self.staff)(실행); order.refresh_from_db(); self.assertEqual(order.status, Order.Status.CANCELED)(확인). 원칙 — (1) <b>한 테스트는 한 가지 동작</b>만(실패했을 때 원인이 바로 보이게), (2) <b>이름에 의도</b>를 — test_1이 아니라 test_shipped_order_cannot_be_canceled, (3) 테스트끼리 <b>독립</b> — 순서나 다른 테스트가 만든 데이터에 의존하지 않기(--shuffle로 확인), (4) <b>결정적</b> — 현재 시각·랜덤·외부 API에 의존하면 가끔 실패하는 테스트(flaky)가 되니 시간 고정·mock 사용, (5) 구현이 아니라 <b>동작</b>을 검증(내부 함수 호출 횟수보다 결과 상태·응답).",
      "<b>무엇을 테스트할까</b>: 우선순위 — (1) <b>비즈니스 규칙</b>(금액 계산·할인·상태 전이·재고) — 버그 비용이 가장 큼, (2) <b>권한·접근 제어</b> — 로그인 안 하면 리다이렉트, 남의 주문은 404(IDOR — 10-2), 권한 없는 사용자는 403, (3) <b>폼·시리얼라이저 검증</b> — 경계값(수량 0·1·최대값, 빈 문자열, 너무 긴 값), 잘못된 형식, (4) <b>뷰·API 통합</b> — 상태 코드, 템플릿·응답 데이터, 리다이렉트, 메시지, (5) <b>성능 회귀</b> — 목록 API의 assertNumQueries, (6) 마이그레이션의 데이터 이전(RunPython). 테스트하지 않아도 되는 것 — Django 자체 기능(CharField가 문자열을 저장하는지), 서드파티 라이브러리 내부. '성공 경로 하나'만 있는 테스트는 가장 흔한 약점이에요 — 실패·예외 경로가 실제 운영 사고의 원인이 되는 경우가 많아요.",
    ],
    points: [
      "시작은 <b>tests.py</b>, 늘면 <b>tests/ 패키지</b>(__init__.py 필수, tests.py 삭제)",
      "대상별 <b>test_models · test_forms · test_views · test_services</b> + factories · conftest",
      "<b>Arrange → Act → Assert</b>, <b>한 테스트 한 동작</b>, 이름에 의도",
      "<b>독립 · 결정적</b>(시간 고정 · mock), 구현보다 <b>동작</b> 검증",
      "우선: <b>비즈니스 규칙 · 권한(IDOR) · 검증 경계값 · 실패 경로</b> · 쿼리 수",
    ],
    practice: [
      { tag: "Django", text: "주문 상세 뷰 테스트에는 '본인 주문은 200', '남의 주문은 404', '비로그인은 로그인 페이지로 302' 세 가지를 꼭 넣으세요. 나중에 누군가 get_queryset 필터를 실수로 지워도(10-2) 이 테스트가 바로 잡아 줘요." },
      { tag: "실무", text: "'가끔 실패하는 테스트'는 대부분 현재 시각·순서 의존·외부 API 때문이에요. timezone.now()를 쓰는 테스트는 time-machine으로 시각을 고정하고, 외부 결제 API는 mock으로 대체하세요. flaky 테스트를 방치하면 팀이 테스트 실패를 무시하게 돼요." },
    ],
    tables: [{
      title: "테스트 파일 구성 예",
      head: ["파일", "대상"],
      rows: [
        ["test_models.py", "모델 메서드 · 제약 · 매니저"],
        ["test_forms.py", "폼 검증 · 경계값"],
        ["test_views.py / test_api.py", "상태 코드 · 권한 · 응답"],
        ["test_services.py", "비즈니스 흐름 · 트랜잭션"],
        ["test_tasks.py", "Celery 작업 · 멱등성"],
        ["factories.py", "테스트 데이터 팩토리"],
      ],
    }],
    terms: [
      ["tests.py", "startapp이 만드는 기본 테스트 모듈"],
      ["Arrange-Act-Assert", "준비·실행·확인 순서의 테스트 구조"],
      ["flaky 테스트", "같은 코드에서 성공·실패가 들쭉날쭉한 테스트"],
      ["경계값 테스트", "허용 범위의 끝과 바로 바깥 값을 검증하는 테스트"],
      ["회귀", "고쳤던 문제가 다시 생기는 것"],
    ],
  },

  /* ---------- 14-3 unittest와 TestCase ---------- */
  {
    id: "testcase", file: "ch14/03-testcase.html",
    title: "unittest와 TestCase 클래스들",
    summary: "Django 테스트는 unittest를 확장한 클래스로 작성한다. SimpleTestCase는 DB 없이, TestCase는 테스트마다 트랜잭션 롤백으로 빠르게 격리하며 setUpTestData로 클래스 단위 데이터를 한 번만 만든다. TransactionTestCase는 실제 커밋·on_commit·select_for_update 동작을, LiveServerTestCase는 실제 서버를 띄워 브라우저 테스트를 할 때 쓴다. assertEqual·assertRaises 등 단언 메서드로 검증한다",
    analogy: {
      icon: "🧰", title: "실험 장비 등급",
      text: [
        "<b>SimpleTestCase</b>는 계산기만 있는 책상, <b>TestCase</b>는 실험 후 <b>되감기 버튼</b>이 있는 실험대예요.",
        "<b>TransactionTestCase</b>는 진짜로 저장하고 <b>매번 청소</b>하는 실험실, <b>LiveServerTestCase</b>는 <b>실제 매장을 열어</b> 손님(브라우저)을 들이는 실험이에요.",
      ],
    },
    scene: {
      nodes: [
        { id: "u", kind: "box", label: "unittest.TestCase", x: 20, y: 25, w: 750, h: 36, color: "blue" },
        { id: "s", kind: "box", label: "SimpleTestCase — DB 없음", x: 20, y: 80, w: 750, h: 36, color: "green" },
        { id: "tt", kind: "box", label: "TransactionTestCase — 실제 커밋 · 테이블 비우기", x: 20, y: 135, w: 750, h: 36, color: "orange", hidden: true },
        { id: "t", kind: "box", label: "TestCase — 롤백 · setUpTestData (기본)", x: 20, y: 190, w: 370, h: 50, color: "purple", hidden: true },
        { id: "live", kind: "box", label: "LiveServerTestCase — 실제 서버 + 브라우저", x: 410, y: 190, w: 360, h: 50, color: "red", hidden: true },
        { id: "as", kind: "box", label: "assertEqual · assertTrue · assertRaises · assertContains · assertRedirects", x: 20, y: 265, w: 750, h: 40, color: "blue", hidden: true },
      ],
      links: [{ from: "u", to: "s" }, { id: "l1", from: "s", to: "tt", hidden: true }, { id: "l2", from: "tt", to: "t", hidden: true }, { id: "l3", from: "tt", to: "live", hidden: true }],
    },
    steps: [
      { title: "기반", text: "모두 파이썬 <b>unittest.TestCase</b>를 확장해요. <b>SimpleTestCase</b>는 DB 접근을 막아 가장 빨라요.",
        do: [{ hl: "u s" }] },
      { title: "TransactionTestCase", text: "<b>실제로 커밋</b>하고 테스트 후 테이블을 비워요. 느리지만 on_commit·잠금 동작을 확인할 수 있어요.",
        do: [{ show: "tt l1" }, { hl: "tt" }] },
      { title: "TestCase", text: "<b>트랜잭션 롤백</b>으로 빠르게 격리하고, <b>setUpTestData</b>로 클래스 데이터를 한 번만 만들어요.",
        do: [{ show: "t l2" }, { hl: "t" }] },
      { title: "LiveServerTestCase", text: "<b>실제 서버</b>를 띄워 Playwright·Selenium 브라우저로 E2E 테스트를 해요.",
        do: [{ show: "live l3" }, { hl: "live" }] },
      { title: "단언", text: "<b>assertEqual·assertRaises</b>와 Django의 <b>assertContains·assertRedirects</b> 등으로 결과를 확인해요.",
        do: [{ show: "as" }, { hl: "as" }] },
    ],
    explain: [
      "<b>unittest 기초</b>: 파이썬 표준 unittest는 클래스 기반이에요 — TestCase를 상속한 클래스에 <b>test_로 시작하는 메서드</b>를 쓰면 각각이 테스트예요. 준비·정리 훅 — <b>setUp()</b>(각 테스트 전), tearDown()(각 테스트 후), setUpClass()·tearDownClass()(클래스 전체 전후). 단언 메서드 — <b>assertEqual(a, b)</b>, assertNotEqual, assertTrue·assertFalse, assertIsNone, assertIn, assertGreater, assertAlmostEqual(소수), <b>with self.assertRaises(ValidationError):</b>(예외 발생 확인), assertLogs(로그 출력 확인), self.subTest(…)(여러 입력을 한 테스트에서 반복하며 각각 보고). @skip·@skipIf·@expectedFailure. 단언이 실패하면 기대값과 실제값의 차이를 보여 줘요 — 그래서 assertTrue(a == b)보다 assertEqual(a, b)가 실패 메시지가 친절해요.",
      "<b>Django TestCase 계층</b>: (1) <b>SimpleTestCase</b> — DB 쿼리를 막아요(실수로 쿼리하면 오류). 유틸 함수·템플릿 필터·URL reverse·폼(DB 없는) 테스트에, 가장 빠름. self.client와 assertContains·assertRedirects·assertTemplateUsed·assertHTMLEqual·assertJSONEqual 같은 Django 단언을 제공. (2) <b>TransactionTestCase</b> — 각 테스트 후 <b>모든 테이블을 비워(flush)</b> 정리해요. 실제로 커밋되므로 <b>on_commit 콜백, select_for_update, 여러 연결 간 동작, 트랜잭션 오류 처리</b>를 테스트할 때 필요하지만 느려요. (3) <b>TestCase</b> — 가장 많이 써요. 클래스 전체와 각 테스트를 <b>트랜잭션·세이브포인트로 감싸 롤백</b>하므로 빠르고 격리돼요. <b>setUpTestData(cls)</b>(클래스 메서드)에서 만든 데이터는 <b>클래스당 한 번</b>만 만들어지고 테스트마다 롤백으로 초기 상태가 유지돼 setUp에서 매번 만드는 것보다 훨씬 빨라요(4.1+는 테스트 중 수정돼도 메모리 복사본으로 복원). 단, 실제 커밋이 없어 on_commit은 captureOnCommitCallbacks(execute=True)로 실행해요. (4) <b>LiveServerTestCase · StaticLiveServerTestCase</b> — 실제 HTTP 서버를 별도 스레드로 띄워(self.live_server_url) Playwright·Selenium 브라우저 E2E 테스트(정적 파일까지 서빙).",
      "<b>예제와 팁</b>: class OrderViewTests(TestCase): @classmethod def setUpTestData(cls): cls.user = User.objects.create_user('kim', password='pw'); cls.other = User.objects.create_user('lee', password='pw'); cls.order = Order.objects.create(user=cls.user, …) / def test_owner_can_view(self): self.client.force_login(self.user); res = self.client.get(reverse('orders:detail', args=[self.order.pk])); self.assertEqual(res.status_code, 200); self.assertContains(res, '주문 #') / def test_other_user_gets_404(self): self.client.force_login(self.other); res = self.client.get(…); self.assertEqual(res.status_code, 404). 팁 — (1) 로그인은 client.login(비밀번호 해싱 비용)보다 <b>force_login</b>이 빨라요, (2) 테스트 전용 빠른 해셔 PASSWORD_HASHERS = ['django.contrib.auth.hashers.MD5PasswordHasher']를 테스트 설정에서만, (3) DRF는 APITestCase·APIClient(15장), (4) 여러 DB를 쓰면 databases = {'default', 'replica'} 속성을 지정해요. 같은 테스트를 pytest로도 그대로 실행할 수 있어요(14-4).",
    ],
    points: [
      "unittest: <b>test_ 메서드</b> · setUp · tearDown · <b>assertEqual · assertRaises</b> · subTest",
      "<b>SimpleTestCase</b>: DB 없음 · 가장 빠름 (유틸 · URL · 템플릿 필터)",
      "<b>TestCase</b>: <b>트랜잭션 롤백</b> 격리 · <b>setUpTestData</b>(클래스당 1회) — 기본 선택",
      "<b>TransactionTestCase</b>: 실제 커밋 · flush, <b>on_commit · select_for_update</b> 테스트 (느림)",
      "<b>LiveServerTestCase</b>: 실제 서버 + 브라우저 E2E, 로그인은 <b>force_login</b> · 테스트용 빠른 해셔",
    ],
    practice: [
      { tag: "Django", text: "setUp()에서 매 테스트마다 상품 100개를 만들고 있다면 setUpTestData()로 옮기세요. 클래스당 한 번만 만들어지고 테스트마다 롤백으로 초기 상태가 유지돼, 테스트 클래스 하나의 실행 시간이 몇 배 줄어요." },
      { tag: "실무", text: "주문 저장 후 on_commit으로 메일 작업을 등록하는 코드는 일반 TestCase에선 콜백이 실행되지 않아 '메일이 안 갔다'는 테스트가 실패해요. with self.captureOnCommitCallbacks(execute=True): 블록 안에서 실행하고 mail.outbox를 확인하세요." },
    ],
    tables: [{
      title: "Django 테스트 클래스 선택",
      head: ["클래스", "DB", "속도", "용도"],
      rows: [
        ["SimpleTestCase", "사용 불가", "가장 빠름", "유틸 · URL · 필터"],
        ["TestCase", "롤백 격리", "빠름", "대부분의 테스트"],
        ["TransactionTestCase", "실제 커밋 · flush", "느림", "on_commit · 잠금"],
        ["LiveServerTestCase", "실제 커밋 + 서버", "가장 느림", "브라우저 E2E"],
      ],
    }],
    terms: [
      ["TestCase", "트랜잭션 롤백으로 격리하는 Django 테스트 클래스"],
      ["setUpTestData", "클래스당 한 번 테스트 데이터를 만드는 메서드"],
      ["TransactionTestCase", "실제 커밋하고 테이블을 비워 정리하는 테스트 클래스"],
      ["단언 (assertion)", "기대 결과를 확인하는 검사문"],
      ["force_login", "비밀번호 확인 없이 사용자를 로그인시키는 테스트 메서드"],
    ],
  },

  /* ---------- 14-4 pytest ---------- */
  {
    id: "pytest", file: "ch14/04-pytest.html",
    title: "pytest (pytest-django)",
    summary: "pytest는 plain assert와 함수형 테스트, 강력한 픽스처, 파라미터화, 풍부한 플러그인을 제공하는 파이썬 테스트 도구로, pytest-django 플러그인으로 Django 프로젝트를 테스트한다. DB 접근은 @pytest.mark.django_db로 허용하고, client·admin_client·settings·django_assert_num_queries 같은 픽스처를 쓴다. 기존 unittest 스타일 테스트도 그대로 실행된다",
    analogy: {
      icon: "🔧", title: "만능 공구 세트",
      text: [
        "unittest가 <b>기본 공구함</b>이라면 pytest는 <b>필요한 공구를 자동으로 건네주는 조수</b>가 딸린 세트예요.",
        "'<b>로그인된 손님이 필요해</b>'라고 함수 인자에 적기만 하면 조수(픽스처)가 준비해 줘요.",
      ],
    },
    scene: {
      nodes: [
        { id: "inst", kind: "box", label: "pytest · pytest-django · DJANGO_SETTINGS_MODULE", x: 20, y: 25, w: 750, h: 40, color: "purple" },
        { id: "test", kind: "box", label: "def test_owner_sees_order(client, user, order):", x: 20, y: 85, w: 480, h: 44, color: "blue", hidden: true },
        { id: "fx", kind: "box", label: "픽스처 주입 (conftest.py)", x: 530, y: 85, w: 240, h: 44, color: "green", hidden: true },
        { id: "mark", kind: "box", label: "@pytest.mark.django_db — DB 허용", x: 20, y: 150, w: 370, h: 44, color: "orange", hidden: true },
        { id: "as", kind: "box", label: "assert res.status_code == 200", x: 410, y: 150, w: 360, h: 44, color: "blue", hidden: true },
        { id: "param", kind: "box", label: "@pytest.mark.parametrize(\"qty, ok\", [(0, False), (1, True), (100, False)])", x: 20, y: 215, w: 750, h: 40, color: "purple", hidden: true },
        { id: "plug", kind: "box", label: "pytest-xdist(병렬) · pytest-cov · --pdb · -k · --lf", x: 20, y: 272, w: 750, h: 36, color: "red", hidden: true },
      ],
      links: [{ id: "l1", from: "fx", to: "test", hidden: true }],
    },
    steps: [
      { title: "설정", text: "<b>pytest-django</b>를 설치하고 pyproject.toml에 <b>DJANGO_SETTINGS_MODULE</b>을 지정해요.",
        do: [{ hl: "inst" }] },
      { title: "픽스처 주입", text: "테스트 함수의 <b>인자 이름</b>으로 필요한 것을 요청하면 <b>conftest.py</b>의 픽스처가 준비해 줘요.",
        do: [{ show: "test fx l1" }, { move: { path: "fx test", label: "주입", color: "green" } }] },
      { title: "DB · assert", text: "DB가 필요하면 <b>@pytest.mark.django_db</b>, 확인은 그냥 <b>assert</b>로 써요.",
        do: [{ show: "mark as" }, { hl: "mark as" }] },
      { title: "파라미터화", text: "<b>parametrize</b>로 같은 테스트를 여러 입력(경계값)으로 반복해요.",
        do: [{ show: "param" }, { hl: "param" }] },
      { title: "플러그인", text: "<b>xdist</b>(병렬), <b>cov</b>(커버리지), --pdb, -k(이름 필터), --lf(지난 실패만) 등을 써요.",
        do: [{ show: "plug" }, { hl: "plug" }] },
    ],
    explain: [
      "<b>왜 pytest인가</b>: pytest는 파이썬 커뮤니티에서 가장 널리 쓰이는 테스트 도구예요. 장점 — (1) <b>plain assert</b>: self.assertEqual(a, b) 대신 assert a == b, 실패 시 값을 자동으로 펼쳐 보여 줘요(assert rewriting), (2) 클래스 없이 <b>함수</b>로 테스트 작성, (3) <b>픽스처</b> — 의존성 주입 방식의 재사용 가능한 준비 코드(14-5에서 Django fixture와 구분), (4) <b>parametrize</b> — 입력만 바꿔 같은 테스트 반복, (5) 풍부한 <b>플러그인</b>과 친절한 실패 출력, (6) 기존 unittest·Django TestCase 테스트도 수정 없이 그대로 실행돼 점진적 도입이 가능해요. Django 공식 러너보다 표현력이 좋아 많은 Django 팀이 pytest를 기본으로 써요.",
      "<b>pytest-django 설정과 사용</b>: pip install pytest pytest-django → pyproject.toml: [tool.pytest.ini_options] DJANGO_SETTINGS_MODULE = \"config.settings.test\"; python_files = [\"test_*.py\", \"*_test.py\", \"tests.py\"]; addopts = \"--reuse-db -q\". 실행: pytest(전체), pytest orders/tests/test_views.py::test_owner_sees_order, <b>-k cancel</b>(이름에 cancel 포함), <b>--lf</b>(지난번 실패만), -x(첫 실패에서 중단), <b>--pdb</b>, --reuse-db(테스트 DB 재사용), --create-db. <b>DB 접근</b>: pytest-django는 기본적으로 DB 접근을 막아요 — 테스트에 <b>@pytest.mark.django_db</b>를 붙여야 하고(TestCase처럼 롤백 격리), transaction=True면 TransactionTestCase처럼 실제 커밋. 내장 픽스처: <b>client</b>, admin_client, <b>admin_user</b>, django_user_model, rf(RequestFactory), <b>settings</b>(테스트 안에서 settings.X = … 로 변경 후 자동 복원), mailoutbox, <b>django_assert_num_queries</b>, django_capture_on_commit_callbacks, live_server.",
      "<b>예제와 생태계</b>: @pytest.mark.django_db def test_other_user_gets_404(client, order, django_user_model): other = django_user_model.objects.create_user('lee', password='pw'); client.force_login(other); res = client.get(reverse('orders:detail', args=[order.pk])); assert res.status_code == 404. 파라미터화: @pytest.mark.parametrize('qty, valid', [(0, False), (1, True), (99, True), (100, False)]) def test_quantity_bounds(qty, valid): assert OrderForm(data={'quantity': qty, …}).is_valid() is valid — 경계값 네 개를 한 함수로. 플러그인 — <b>pytest-xdist</b>(-n auto — CPU 수만큼 병렬, 테스트 DB도 워커별로 생성), <b>pytest-cov</b>(--cov=orders --cov-report=term-missing — 테스트 안 된 줄 표시), pytest-mock(mocker 픽스처), pytest-randomly(순서 무작위 — 의존성 발견), pytest-playwright(E2E), <b>factory_boy</b>와 pytest-factoryboy(14-5), freezegun·time-machine. 주의 — pytest와 manage.py test를 섞어 쓰면 설정 차이로 결과가 다를 수 있으니 CI와 로컬에서 같은 명령을 써요.",
    ],
    points: [
      "pytest = <b>plain assert</b> · 함수 테스트 · <b>픽스처 주입</b> · <b>parametrize</b> · 플러그인, unittest 테스트도 실행",
      "<b>pytest-django</b> + pyproject의 <b>DJANGO_SETTINGS_MODULE</b>, --reuse-db",
      "DB는 <b>@pytest.mark.django_db</b>(transaction=True면 실제 커밋)",
      "픽스처: <b>client · admin_client · django_user_model · rf · settings · mailoutbox · django_assert_num_queries</b>",
      "<b>-k · --lf · -x · --pdb</b>, <b>xdist(-n auto) · cov · mock · randomly</b> · factory_boy, CI와 같은 명령",
    ],
    practice: [
      { tag: "Django", text: "할인 쿠폰 검증처럼 입력 조합이 많은 규칙은 @pytest.mark.parametrize로 (만료된 쿠폰, 최소 금액 미달, 정상, 중복 사용) 케이스를 표처럼 나열하세요. 새 규칙이 생기면 한 줄만 추가하면 되고, 실패 시 어떤 케이스인지 바로 보여요." },
      { tag: "AWS", text: "CI 시간이 길어졌다면 pytest -n auto --reuse-db로 병렬 실행하고, GitHub Actions의 러너 코어 수에 맞춰 워커를 늘리세요. pytest --cov --cov-report=xml 결과를 PR 코멘트로 올리면 새 코드의 미테스트 줄이 리뷰에서 보여요." },
    ],
    tables: [{
      title: "unittest 스타일 vs pytest",
      head: ["항목", "Django TestCase", "pytest + pytest-django"],
      rows: [
        ["형식", "클래스 + test_ 메서드", "함수 (클래스도 가능)"],
        ["단언", "self.assertEqual", "assert"],
        ["준비", "setUp · setUpTestData", "픽스처 (conftest.py)"],
        ["DB 접근", "자동", "@pytest.mark.django_db"],
        ["반복 입력", "subTest", "parametrize"],
        ["병렬", "--parallel", "pytest-xdist"],
      ],
    }],
    terms: [
      ["pytest", "파이썬 테스트 프레임워크"],
      ["pytest-django", "pytest로 Django를 테스트하게 하는 플러그인"],
      ["parametrize", "같은 테스트를 여러 입력으로 반복하는 기능"],
      ["conftest.py", "pytest 픽스처를 공유하는 설정 파일"],
      ["pytest-xdist", "테스트를 여러 프로세스로 병렬 실행하는 플러그인"],
    ],
  },

  /* ---------- 14-5 픽스처 ---------- */
  {
    id: "fixtures", file: "ch14/05-fixtures.html",
    title: "픽스처 (테스트 데이터 준비)",
    summary: "'픽스처'는 두 가지 뜻으로 쓰인다. Django fixture는 dumpdata로 만든 JSON·YAML 데이터 파일을 loaddata나 TestCase.fixtures로 불러오는 것이고, pytest fixture는 테스트에 주입되는 준비 함수다. 테스트 데이터는 모델이 바뀌면 깨지는 JSON 파일보다 factory_boy 같은 팩토리로 코드에서 만드는 방식이 유지보수에 유리하다",
    analogy: {
      icon: "🎬", title: "촬영 소품 준비",
      text: [
        "Django fixture는 <b>미리 찍어 둔 사진</b>(JSON)을 붙여 세트를 꾸미는 것 — 빠르지만 <b>세트 설계가 바뀌면</b> 사진이 안 맞아요.",
        "팩토리는 <b>소품 제작 틀</b>이에요. '빨간 의자 하나'라고 하면 <b>지금 설계에 맞게</b> 바로 만들어 줘요.",
      ],
    },
    scene: {
      nodes: [
        { id: "d1", kind: "box", label: "dumpdata → orders.json", x: 20, y: 25, w: 280, h: 44, color: "blue" },
        { id: "d2", kind: "box", label: "loaddata · TestCase.fixtures", x: 330, y: 25, w: 260, h: 44, color: "blue" },
        { id: "risk", kind: "box", label: "모델 변경 시 깨짐", x: 610, y: 25, w: 160, h: 44, color: "red", hidden: true },
        { id: "pf", kind: "box", label: "@pytest.fixture def order(user): …", x: 20, y: 105, w: 370, h: 44, color: "green", hidden: true },
        { id: "fb", kind: "box", label: "factory_boy: OrderFactory(status=\"paid\")", x: 410, y: 105, w: 360, h: 44, color: "green", hidden: true },
        { id: "sub", kind: "box", label: "SubFactory · Sequence · Faker · LazyAttribute · build vs create", x: 20, y: 175, w: 750, h: 40, color: "purple", hidden: true },
        { id: "use", kind: "box", label: "JSON fixture는 초기 마스터 데이터 · 테스트 데이터는 팩토리", x: 20, y: 240, w: 750, h: 40, color: "orange", hidden: true },
      ],
      links: [{ from: "d1", to: "d2" }, { id: "l1", from: "d2", to: "risk", hidden: true }],
    },
    steps: [
      { title: "Django fixture", text: "<b>dumpdata</b>로 DB 데이터를 JSON으로 저장하고 <b>loaddata</b>·<b>TestCase.fixtures</b>로 불러와요.",
        do: [{ move: { path: "d1 d2", label: "JSON", color: "blue" } }] },
      { title: "단점", text: "필드가 추가·변경되면 JSON 파일을 모두 고쳐야 하고, 테스트에 <b>무슨 데이터가 중요한지</b> 보이지 않아요.",
        do: [{ show: "risk l1" }, { hl: "risk" }] },
      { title: "pytest fixture", text: "pytest의 픽스처는 <b>데이터 파일이 아니라 준비 함수</b>예요. 인자로 주입돼요(14-4).",
        do: [{ show: "pf" }, { hl: "pf" }] },
      { title: "팩토리", text: "<b>factory_boy</b>로 기본값을 갖춘 객체를 만들고, 테스트에 중요한 값만 지정해요.",
        do: [{ show: "fb sub" }, { hl: "fb sub" }] },
      { title: "선택 기준", text: "JSON fixture는 <b>초기 마스터 데이터</b>에, 테스트 데이터는 <b>팩토리</b>로 만들어요.",
        do: [{ show: "use" }, { hl: "use" }] },
    ],
    explain: [
      "<b>두 가지 '픽스처'</b>: 테스트 문맥에서 fixture는 '<b>테스트 전에 고정해 두는 준비물</b>'이라는 뜻인데, Django와 pytest가 다른 의미로 써서 헷갈려요. (1) <b>Django fixture</b> — 모델 데이터를 직렬화한 <b>파일</b>(JSON·YAML·XML). python manage.py <b>dumpdata</b> orders.Product --indent 2 &gt; orders/fixtures/products.json으로 만들고, <b>loaddata</b> products(앱의 fixtures/ 폴더나 FIXTURE_DIRS에서 찾음)로 DB에 넣어요. 테스트에선 class ProductTests(TestCase): <b>fixtures = ['products.json']</b>. (2) <b>pytest fixture</b> — @pytest.fixture로 정의한 <b>함수</b>로, 테스트 인자 이름으로 주입되는 준비 코드(14-4): @pytest.fixture def paid_order(db, user): return Order.objects.create(user=user, status='paid'). 범위(scope='function' 기본, 'module', 'session'), yield로 정리 코드, 다른 픽스처에 의존 가능, conftest.py로 공유.",
      "<b>JSON fixture의 한계</b>: 데이터 파일 방식은 간단하지만 테스트용으로는 문제가 많아요 — (1) 모델에 필수 필드가 추가되거나 이름이 바뀌면 <b>모든 JSON 파일을 고쳐야</b> 해요(loaddata는 마이그레이션의 기본값을 쓰지 않아요), (2) 테스트 코드만 봐서는 <b>어떤 데이터가 이 테스트에 중요한지</b> 보이지 않아요(pk=3인 상품이 왜 품절인지 JSON을 열어야 앎), (3) pk를 하드코딩해 데이터끼리 충돌하기 쉽고, (4) 파일이 커지면 모든 테스트가 느려져요. 그래서 JSON fixture는 <b>초기 마스터 데이터</b>(국가·카테고리 코드 — 데이터 마이그레이션도 선택지), 개발 환경 시드 데이터, 환경 간 데이터 복사 정도에 쓰고, 테스트 데이터는 코드로 만드는 게 권장돼요. 참고로 loaddata는 save()를 거치지 않고 시그널에 raw=True를 넘겨요.",
      "<b>팩토리 (factory_boy)</b>: pip install factory_boy → class UserFactory(factory.django.DjangoModelFactory): class Meta: model = User; username = <b>factory.Sequence</b>(lambda n: f'user{n}'); email = factory.LazyAttribute(lambda o: f'{o.username}@example.com') / class OrderFactory(DjangoModelFactory): class Meta: model = Order; user = <b>factory.SubFactory</b>(UserFactory); status = 'pending'; total = factory.Faker('pydecimal', left_digits=5, right_digits=0, positive=True). 사용 — OrderFactory()(관련 User까지 자동 생성·저장), <b>OrderFactory(status='paid')</b>(테스트에 중요한 값만 명시 — 의도가 코드에 드러나요), OrderFactory.create_batch(20), <b>OrderFactory.build()</b>(DB에 저장하지 않은 인스턴스 — 빠른 단위 테스트), Trait(class Params: shipped = factory.Trait(status='shipped', shipped_at=…) → OrderFactory(shipped=True)), post_generation(M2M 연결). 모델이 바뀌면 <b>팩토리 한 곳만</b> 고치면 돼요. pytest-factoryboy로 팩토리를 픽스처로 자동 등록할 수도 있어요. 대안 — model-bakery(필수 필드를 자동으로 채움). Faker 값은 시드를 고정해 재현 가능하게 해요.",
    ],
    points: [
      "<b>Django fixture</b> = 데이터 파일(<b>dumpdata · loaddata</b> · TestCase.fixtures)",
      "<b>pytest fixture</b> = 주입되는 <b>준비 함수</b>(scope · yield 정리 · conftest.py)",
      "JSON fixture 한계: <b>모델 변경 시 깨짐</b> · 중요한 값이 안 보임 · pk 충돌 · 느림",
      "<b>factory_boy</b>: Sequence · <b>SubFactory</b> · Faker · LazyAttribute · Trait, <b>build vs create</b>",
      "JSON은 <b>초기 마스터 · 시드 데이터</b>, 테스트 데이터는 <b>팩토리</b>(중요한 값만 명시)",
    ],
    practice: [
      { tag: "Django", text: "테스트마다 User.objects.create_user(…)와 Order.objects.create(필드 10개…)를 반복하고 있다면 factories.py에 UserFactory·OrderFactory를 만드세요. 이후 테스트는 OrderFactory(status='shipped')처럼 그 테스트에 중요한 값만 쓰면 되고, 주문 모델에 필수 필드가 추가돼도 팩토리 한 곳만 고치면 돼요." },
      { tag: "실무", text: "개발 환경용 시드 데이터가 필요하면 운영 DB를 dumpdata로 통째로 내리지 마세요(개인정보 유출). 팩토리로 가짜 데이터를 만드는 seed_dev 관리 명령을 만들거나, 마스킹된 스테이징 데이터를 쓰세요." },
    ],
    tables: [{
      title: "테스트 데이터 준비 방법 비교",
      head: ["방법", "장점", "단점"],
      rows: [
        ["JSON fixture (loaddata)", "간단 · 대량 마스터 데이터", "모델 변경에 취약 · 의도 불명확"],
        ["setUp · setUpTestData", "명시적 · 내장", "반복 코드 증가"],
        ["pytest fixture", "주입 · 재사용 · 범위 조절", "pytest 필요"],
        ["factory_boy 팩토리", "기본값 · 관계 자동 · 유지보수 쉬움", "패키지 추가"],
      ],
    }],
    terms: [
      ["Django fixture", "loaddata로 불러오는 직렬화된 데이터 파일"],
      ["dumpdata / loaddata", "DB 데이터를 파일로 내보내기 / 불러오기 명령"],
      ["pytest fixture", "테스트에 주입되는 준비 함수"],
      ["factory_boy", "테스트용 모델 객체를 만드는 팩토리 라이브러리"],
      ["SubFactory", "관련 객체를 함께 만드는 factory_boy 선언"],
    ],
  },
];
