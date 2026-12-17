/* 챕터 9. Django Admin */
window.BOOK.chapters.find((c) => c.id === "ch9").concepts = [
  /* ---------- 9-1 Django Admin ---------- */
  {
    id: "admin", file: "ch9/01-admin.html",
    title: "Django Admin 개요",
    summary: "Django Admin은 모델 정의를 읽어 데이터 목록·검색·생성·수정·삭제 화면을 자동으로 만드는 내부 관리 도구다. createsuperuser로 계정을 만들고 is_staff 사용자만 로그인하며, 모델 권한(add·change·delete·view)으로 접근을 제한한다. 운영자·CS팀용 백오피스로 유용하지만 고객용 화면으로 쓰지 않고 URL·접근 경로를 보호한다",
    analogy: {
      icon: "🗄️", title: "창고 관리실",
      text: [
        "Admin은 매장 뒤편의 <b>창고 관리실</b>이에요. 설계도(모델)만 있으면 <b>선반 목록·재고 장부·입출고 양식</b>이 자동으로 생겨요.",
        "직원증(<b>is_staff</b>)이 있는 사람만 들어올 수 있고, 손님용 매장(고객 화면)으로 쓰는 곳은 아니에요.",
      ],
    },
    scene: {
      nodes: [
        { id: "model", kind: "box", label: "models.py (Order · Product)", x: 20, y: 30, w: 260, h: 44, color: "blue" },
        { id: "reg", kind: "box", label: "admin.site.register(Order)", x: 310, y: 30, w: 230, h: 44, color: "purple" },
        { id: "ui", kind: "box", label: "/admin/ 자동 화면", x: 570, y: 30, w: 200, h: 44, color: "green" },
        { id: "crud", kind: "box", label: "목록 · 검색 · 추가 · 수정 · 삭제 · 변경 이력", x: 20, y: 105, w: 750, h: 40, color: "green", hidden: true },
        { id: "su", kind: "box", label: "createsuperuser · is_staff 로그인", x: 20, y: 170, w: 370, h: 44, color: "orange", hidden: true },
        { id: "perm", kind: "box", label: "권한: add · change · delete · view", x: 410, y: 170, w: 360, h: 44, color: "orange", hidden: true },
        { id: "use", kind: "box", label: "내부 백오피스용 · 고객 화면 X · URL 보호", x: 20, y: 245, w: 750, h: 40, color: "red", hidden: true },
      ],
      links: [{ from: "model", to: "reg" }, { from: "reg", to: "ui" }],
    },
    steps: [
      { title: "자동 생성", text: "모델을 <b>admin에 등록</b>하면 /admin/에 그 모델의 관리 화면이 <b>자동으로</b> 생겨요.",
        do: [{ move: { path: "model reg ui", label: "등록", color: "purple" } }] },
      { title: "기본 기능", text: "목록·검색·추가·수정·삭제, 그리고 누가 언제 무엇을 바꿨는지 <b>변경 이력</b>(LogEntry)까지 제공해요.",
        do: [{ show: "crud" }, { hl: "crud" }] },
      { title: "로그인", text: "<b>createsuperuser</b>로 관리자를 만들고, <b>is_staff=True</b>인 사용자만 Admin에 로그인해요.",
        do: [{ show: "su" }, { hl: "su" }] },
      { title: "권한", text: "모델마다 <b>add·change·delete·view</b> 권한이 자동 생성돼 스태프별로 할 수 있는 일을 나눠요.",
        do: [{ show: "perm" }, { hl: "perm" }] },
      { title: "용도", text: "Admin은 <b>내부 운영자용</b>이에요. 고객용 기능은 별도 뷰로 만들고, Admin URL·접근은 보호해요.",
        do: [{ show: "use" }, { hl: "use" }] },
    ],
    explain: [
      "<b>Admin이란</b>: django.contrib.admin은 모델의 메타데이터(필드 타입, 관계, choices, verbose_name)를 읽어 <b>CRUD 관리 화면을 자동 생성</b>하는 앱이에요. startproject에 기본 포함돼 있고, 루트 urls.py에 path('admin/', admin.site.urls)가 이미 있어요. 모델을 앱의 admin.py에서 등록하기만 하면 — 목록(페이지네이션 포함), 상세 편집 폼(ModelForm 기반 — 5-3의 검증 그대로), 추가, 삭제(관련 객체 확인 화면 포함), 변경 이력(<b>LogEntry</b> — 누가, 언제, 어떤 객체를 추가·변경·삭제했는지) — 가 생겨요. 'Django의 킬러 기능'으로 불릴 만큼, 데이터 입력·운영 도구를 만드는 시간을 크게 줄여 줘요. 신문사 편집국의 내부 도구에서 출발한 Django의 역사와도 연결돼요.",
      "<b>사용자와 권한</b>: Admin 로그인 조건은 <b>is_active=True이고 is_staff=True</b>인 사용자예요. 첫 계정은 <b>python manage.py createsuperuser</b>(is_superuser=True — 모든 권한). 각 모델에는 migrate 시 4가지 권한이 자동 생성돼요 — <b>add_모델, change_모델, delete_모델, view_모델</b>. 스태프 사용자에게 개별 권한이나 <b>그룹</b>(CS팀: 주문 조회·변경, 물류팀: 배송 변경)을 부여하면 Admin에서 보이는 모델·버튼이 그에 맞게 달라져요(10장). view 권한만 있으면 읽기 전용 화면이 돼요. 슈퍼유저는 최소 인원만, 일상 업무는 권한을 제한한 스태프 계정으로 하는 게 원칙이에요. Admin 화면 제목은 admin.site.site_header = '쇼핑몰 관리', site_title, index_title로 바꿔요.",
      "<b>어디까지 Admin으로 할까</b>: Admin은 '<b>신뢰할 수 있는 내부 사용자가 데이터를 직접 다루는 도구</b>'로 설계됐어요. 공식 문서도 Admin을 사이트 전체의 프런트엔드로 쓰지 말라고 해요. 적합 — 운영자·CS팀의 데이터 조회·수정, 마스터 데이터 관리(상품·카테고리), 개발·디버깅, 간단한 승인 흐름(9-3 액션). 부적합 — 고객용 화면, 복잡한 업무 흐름(다단계 승인·대량 편집 UI), 높은 수준의 디자인이 필요한 화면 — 이런 건 일반 뷰나 React 화면으로 만들어요. 보안: (1) URL을 /admin/ 대신 추측하기 어려운 경로로 바꾸고(근본 보안은 아니지만 자동 공격 감소), (2) 운영에선 IP 제한(사내망·VPN), 2단계 인증(django-otp·django-allauth MFA), 로그인 시도 제한(django-axes), (3) HTTPS 필수, (4) LogEntry로 변경 이력을 감사하고 필요하면 django-simple-history로 필드 단위 이력을 남겨요.",
    ],
    points: [
      "Admin = 모델 메타데이터로 <b>CRUD 화면 자동 생성</b>, 변경 이력(<b>LogEntry</b>)",
      "로그인 = <b>is_active + is_staff</b>, 첫 계정은 <b>createsuperuser</b>",
      "모델마다 <b>add · change · delete · view</b> 권한, <b>그룹</b>으로 팀별 부여",
      "<b>내부 백오피스용</b> — 고객 화면 · 복잡한 업무 흐름은 별도 뷰 · React",
      "보안: URL 변경 · <b>IP 제한 · 2FA · 로그인 시도 제한</b> · HTTPS · 이력 감사",
    ],
    practice: [
      { tag: "AWS", text: "운영 Admin을 인터넷에 그대로 열어 두면 무차별 로그인 시도가 들어와요. ALB 리스너 규칙으로 /secret-admin/* 경로는 사내 IP·VPN 대역만 허용하거나, AWS WAF의 IP 세트 규칙을 걸고 Django 쪽엔 django-axes로 로그인 실패 잠금을 추가하세요." },
      { tag: "실무", text: "CS팀 전원을 슈퍼유저로 만들면 실수로 상품·설정까지 지울 수 있어요. 'CS' 그룹을 만들어 주문 view·change 권한만 주고, 삭제는 관리자만 가능하게 하세요. 누가 무엇을 바꿨는지는 Admin의 '변경 이력'으로 확인할 수 있어요." },
    ],
    tables: [{
      title: "Admin 접근 조건",
      head: ["사용자 속성", "Admin에서"],
      rows: [
        ["is_active=False", "로그인 불가"],
        ["is_staff=False", "로그인 불가"],
        ["is_staff + 권한 없음", "로그인되지만 빈 화면"],
        ["is_staff + view 권한", "읽기 전용 화면"],
        ["is_superuser", "모든 모델 · 모든 작업"],
      ],
    }],
    terms: [
      ["Django Admin", "모델 기반으로 자동 생성되는 관리 화면"],
      ["is_staff", "Admin 로그인 가능 여부를 나타내는 사용자 속성"],
      ["createsuperuser", "모든 권한을 가진 관리자를 만드는 명령"],
      ["LogEntry", "Admin에서의 추가·변경·삭제 이력"],
      ["모델 권한", "모델별 add·change·delete·view 권한"],
    ],
  },

  /* ---------- 9-2 admin.py ---------- */
  {
    id: "admin-py", file: "ch9/02-admin-py.html",
    title: "admin.py와 ModelAdmin",
    summary: "각 앱의 admin.py에서 @admin.register(Model) 데코레이터나 admin.site.register로 모델을 등록하고, ModelAdmin 클래스로 화면을 설정한다. 목록은 list_display·list_filter·search_fields·ordering, 편집 화면은 fields·fieldsets·readonly_fields·autocomplete_fields로 구성한다. 관계가 많은 목록은 list_select_related로 N+1을 막는다",
    analogy: {
      icon: "🎚️", title: "관리실 배치도",
      text: [
        "admin.py는 창고 관리실의 <b>배치도</b>예요. '<b>목록 표에는 어떤 열</b>을, <b>왼쪽엔 어떤 필터</b>를, <b>검색창은 어디를 찾을지</b>'를 적어요.",
        "배치도(ModelAdmin)를 안 그리면 Django가 <b>기본 배치</b>로 대충 만들어 줘요.",
      ],
    },
    scene: {
      nodes: [
        { id: "dec", kind: "box", label: "@admin.register(Order)", x: 20, y: 25, w: 300, h: 44, color: "purple" },
        { id: "cls", kind: "box", label: "class OrderAdmin(admin.ModelAdmin)", x: 340, y: 25, w: 430, h: 44, color: "purple" },
        { id: "list", kind: "box", label: "list_display · list_filter · search_fields · ordering", x: 20, y: 90, w: 750, h: 40, color: "blue", hidden: true },
        { id: "form", kind: "box", label: "fields · fieldsets · readonly_fields · autocomplete_fields", x: 20, y: 150, w: 750, h: 40, color: "green", hidden: true },
        { id: "perf", kind: "box", label: "list_select_related · list_per_page · show_full_result_count", x: 20, y: 210, w: 750, h: 40, color: "orange", hidden: true },
        { id: "col", kind: "box", label: "@admin.display(description=\"합계\", ordering=…)", x: 20, y: 270, w: 750, h: 40, color: "red", hidden: true },
      ],
      links: [{ from: "dec", to: "cls" }],
    },
    steps: [
      { title: "등록", text: "<b>@admin.register(모델)</b> 데코레이터로 모델과 <b>ModelAdmin</b> 클래스를 연결해요.",
        do: [{ move: { path: "dec cls", label: "연결", color: "purple" } }] },
      { title: "목록 화면", text: "<b>list_display</b>(열), <b>list_filter</b>(오른쪽 필터), <b>search_fields</b>(검색 대상), ordering(정렬).",
        do: [{ show: "list" }, { hl: "list" }] },
      { title: "편집 화면", text: "<b>fields·fieldsets</b>(배치·그룹), <b>readonly_fields</b>(읽기 전용), <b>autocomplete_fields</b>(FK 검색 선택).",
        do: [{ show: "form" }, { hl: "form" }] },
      { title: "성능", text: "목록에 관계 필드를 표시하면 N+1이 생겨요. <b>list_select_related</b>로 JOIN해요.",
        do: [{ show: "perf" }, { hl: "perf" }] },
      { title: "계산 열", text: "메서드에 <b>@admin.display</b>를 붙이면 계산 값·관계 값을 목록 열로 쓸 수 있어요.",
        do: [{ show: "col" }, { hl: "col" }] },
    ],
    explain: [
      "<b>등록 방법</b>: 각 앱의 <b>admin.py</b>(startapp이 생성, Django가 자동으로 찾아 import — autodiscover)에서 모델을 등록해요. 가장 간단한 형태는 admin.site.register(Order) — 기본 설정의 화면이 생겨요. 설정을 바꾸려면 <b>ModelAdmin</b>을 상속한 클래스를 만들고 데코레이터로 연결해요: from django.contrib import admin; from .models import Order; <b>@admin.register(Order)</b> class OrderAdmin(admin.ModelAdmin): list_display = ['id', 'customer', 'status', 'total', 'created_at']. 여러 모델을 한 번에 등록할 수도 있고(@admin.register(A, B)), 서드파티 앱의 등록을 바꾸려면 admin.site.unregister(User) 후 다시 등록해요(커스텀 UserAdmin — 10장). 모델의 __str__이 목록·선택 상자·이력에 쓰이니 의미 있게 정의해 둬요(6-1).",
      "<b>목록 화면 옵션 (changelist)</b>: <b>list_display</b> — 표시할 열(필드명, 관계는 메서드로, '__str__'), <b>list_display_links</b> — 상세로 가는 링크 열, <b>list_filter</b> — 오른쪽 필터 패널(BooleanField·choices·FK·날짜 — DateFieldListFilter, 관계 'customer__city', 커스텀 SimpleListFilter), <b>search_fields</b> — 검색창 대상('customer__email', '=id' 정확 일치, '^code' 앞부분 일치 — icontains가 기본이라 큰 테이블에선 느릴 수 있음), <b>ordering</b>, <b>date_hierarchy</b> = 'created_at'(연·월·일 드릴다운), <b>list_editable</b> — 목록에서 바로 수정(status 등, 링크 열과 겹치면 안 됨), list_per_page, <b>list_select_related</b> = ['customer'](목록에서 관계 접근 시 JOIN — N+1 방지, 8-8), show_full_result_count = False(큰 테이블에서 전체 COUNT 쿼리 생략). 계산 열: @admin.display(description='합계', ordering='total_amount') def total_display(self, obj): return f'{obj.total:,}원' — ordering을 주면 그 열로 정렬 가능, 집계 값은 get_queryset에서 annotate해 두고 정렬에 써요.",
      "<b>편집 화면 옵션 (changeform)</b>: <b>fields</b> — 표시할 필드와 순서(튜플로 묶으면 한 줄에), <b>fieldsets</b> — 제목 있는 그룹으로 나누기: fieldsets = [('기본 정보', {'fields': ['customer', 'status']}), ('배송', {'fields': ['address', 'tracking_no'], 'classes': ['collapse']})], <b>readonly_fields</b> — 읽기 전용(created_at, 계산 값 메서드도 가능), exclude, <b>autocomplete_fields</b> = ['customer'] — FK·M:N을 드롭다운 대신 검색형 선택(대상 모델 Admin에 search_fields 필요 — 고객 수만 명일 때 필수, 기본 드롭다운은 전체를 렌더링해 페이지가 멈춰요), raw_id_fields(ID 입력), <b>filter_horizontal</b>(M:N 좌우 선택), prepopulated_fields = {'slug': ['title']}(제목 입력 시 슬러그 자동), radio_fields, formfield_overrides(필드 타입별 위젯 변경), form(커스텀 ModelForm 지정 — 추가 검증), save_on_top, view_on_site(get_absolute_url 링크). 검증 규칙은 모델·폼에 두면 Admin에도 자동 적용돼요(5-3).",
    ],
    points: [
      "앱의 <b>admin.py</b>(autodiscover), <b>@admin.register(모델)</b> + <b>ModelAdmin</b>",
      "목록: <b>list_display · list_filter · search_fields</b> · ordering · date_hierarchy · list_editable",
      "<b>list_select_related</b>(N+1 방지) · show_full_result_count=False, 계산 열은 <b>@admin.display</b>",
      "편집: <b>fields · fieldsets · readonly_fields</b> · prepopulated_fields · form",
      "큰 FK는 <b>autocomplete_fields</b>(대상에 search_fields) · raw_id_fields, M:N은 filter_horizontal",
    ],
    practice: [
      { tag: "Django", text: "주문 편집 화면을 열 때 몇 초씩 걸린다면 대개 customer FK 드롭다운이 고객 수만 명을 전부 렌더링해서예요. OrderAdmin에 autocomplete_fields = ['customer'], CustomerAdmin에 search_fields = ['name', 'email']을 추가하세요." },
      { tag: "실무", text: "CS팀이 고객 전화번호로 주문을 찾는 일이 많다면 search_fields에 'customer__phone'을, 처리 대기 주문을 빨리 보려면 list_filter에 'status'와 'created_at'을 넣으세요. 화면 몇 줄 설정으로 문의 대응 시간이 크게 줄어요." },
    ],
    tables: [{
      title: "ModelAdmin 주요 옵션",
      head: ["화면", "옵션", "역할"],
      rows: [
        ["목록", "list_display", "표시할 열"],
        ["목록", "list_filter · search_fields", "필터 · 검색"],
        ["목록", "list_select_related", "관계 JOIN (N+1 방지)"],
        ["편집", "fieldsets", "필드 그룹 배치"],
        ["편집", "readonly_fields", "읽기 전용 필드"],
        ["편집", "autocomplete_fields", "검색형 FK 선택"],
      ],
    }],
    terms: [
      ["admin.py", "앱의 Admin 등록·설정을 두는 모듈"],
      ["ModelAdmin", "모델의 Admin 화면을 설정하는 클래스"],
      ["list_display", "목록 화면에 표시할 열 설정"],
      ["autocomplete_fields", "관계 필드를 검색형 선택으로 바꾸는 설정"],
      ["@admin.display", "메서드를 목록 열로 쓸 때 설명·정렬을 지정하는 데코레이터"],
    ],
  },

  /* ---------- 9-3 Admin 커스터마이징 ---------- */
  {
    id: "admin-custom", file: "ch9/03-admin-custom.html",
    title: "Admin 커스터마이징 (인라인 · 액션 · 권한 · 템플릿)",
    summary: "Admin은 인라인으로 부모·자식 모델을 한 화면에서 편집하고, 액션으로 선택한 여러 객체에 일괄 작업을 수행한다. get_queryset·has_change_permission·get_readonly_fields 같은 메서드로 사용자별 데이터와 권한을 제어하고, save_model·커스텀 SimpleListFilter·템플릿 오버라이드·커스텀 URL로 기능을 확장한다. 복잡한 업무 화면은 Admin 밖에서 만든다",
    analogy: {
      icon: "🛠️", title: "관리실 개조 공사",
      text: [
        "기본 관리실에 <b>서랍 속 서랍(인라인)</b>을 달고, '<b>선택한 상자 모두 출고 처리</b>' 버튼(액션)을 붙이는 공사예요.",
        "직원마다 <b>볼 수 있는 선반과 열 수 있는 서랍</b>을 다르게 정할 수도 있어요(권한 메서드).",
      ],
    },
    scene: {
      nodes: [
        { id: "inl", kind: "box", label: "inlines = [OrderItemInline] — 주문 + 항목 한 화면", x: 20, y: 25, w: 750, h: 40, color: "blue" },
        { id: "act", kind: "box", label: "@admin.action → 선택 항목 일괄 '배송 처리'", x: 20, y: 80, w: 750, h: 40, color: "green", hidden: true },
        { id: "qs", kind: "box", label: "get_queryset — 담당 지점만", x: 20, y: 140, w: 370, h: 44, color: "orange", hidden: true },
        { id: "perm", kind: "box", label: "has_*_permission · get_readonly_fields", x: 410, y: 140, w: 360, h: 44, color: "orange", hidden: true },
        { id: "save", kind: "box", label: "save_model · SimpleListFilter", x: 20, y: 205, w: 370, h: 44, color: "purple", hidden: true },
        { id: "tpl", kind: "box", label: "템플릿 오버라이드 · get_urls", x: 410, y: 205, w: 360, h: 44, color: "purple", hidden: true },
        { id: "lim", kind: "box", label: "복잡한 업무 흐름은 Admin 밖 (일반 뷰 · React)", x: 20, y: 270, w: 750, h: 40, color: "red", hidden: true },
      ],
      links: [],
    },
    steps: [
      { title: "인라인", text: "<b>TabularInline·StackedInline</b>으로 주문 화면 안에서 주문 항목을 함께 추가·수정해요.",
        do: [{ hl: "inl" }] },
      { title: "액션", text: "<b>@admin.action</b>으로 목록에서 선택한 여러 객체에 '배송 처리', 'CSV 내보내기' 같은 일괄 작업을 해요.",
        do: [{ show: "act" }, { hl: "act" }] },
      { title: "데이터 · 권한 제어", text: "<b>get_queryset</b>으로 보이는 데이터를, <b>has_*_permission</b>·get_readonly_fields로 할 수 있는 일을 사용자별로 정해요.",
        do: [{ show: "qs perm" }, { hl: "qs perm" }] },
      { title: "확장", text: "<b>save_model</b>(저장 시 값 채우기), 커스텀 필터, <b>템플릿 오버라이드</b>, get_urls로 화면을 확장해요.",
        do: [{ show: "save tpl" }, { hl: "save tpl" }] },
      { title: "한계", text: "다단계 승인·복잡한 대량 편집처럼 Admin 구조에 안 맞는 일은 <b>별도 화면</b>으로 만들어요.",
        do: [{ show: "lim" }, { hl: "lim" }] },
    ],
    explain: [
      "<b>인라인</b>: 부모·자식 관계(주문 ↔ 주문 항목, 상품 ↔ 이미지)를 한 화면에서 편집하려면 class OrderItemInline(admin.<b>TabularInline</b>): model = OrderItem; extra = 0; fields = ['product', 'quantity', 'unit_price']; autocomplete_fields = ['product'] → OrderAdmin에 <b>inlines = [OrderItemInline]</b>. TabularInline은 표 형태, <b>StackedInline</b>은 필드가 많은 자식에 적합한 세로 배치. 옵션: extra(빈 행 수), min_num·max_num, can_delete, readonly_fields, show_change_link, classes = ['collapse']. 인라인은 내부적으로 inlineformset(5-1)이라 부모와 함께 저장되고, 자식이 수백 개면 화면이 무거우니 그땐 링크로 별도 목록을 보여 줘요. 인라인 자식의 쿼리도 get_queryset·select_related로 최적화해요.",
      "<b>액션과 저장 훅</b>: 목록에서 체크한 여러 객체에 작업 — @admin.action(description='선택한 주문 배송 처리', permissions=['change']) def mark_shipped(self, request, queryset): n = queryset.filter(status='paid').update(status='shipped', shipped_at=timezone.now()); self.message_user(request, f'{n}건을 배송 처리했어요', messages.SUCCESS) → <b>actions = ['mark_shipped']</b>. 기본 '선택한 항목 삭제' 액션은 실수 위험이 크면 actions에서 빼거나 admin.site.disable_action('delete_selected'). 액션은 CSV 내보내기(HttpResponse 반환), 확인 중간 페이지(TemplateResponse) 반환도 가능해요. 대량 작업이 오래 걸리면 Celery 작업으로 넘겨요(12장). queryset.update()는 save()·시그널을 거치지 않으니(8-3) 비즈니스 규칙이 save나 메서드에 있다면 반복해서 order.ship()을 호출해요. 저장 훅: <b>save_model(self, request, obj, form, change)</b> — if not change: obj.created_by = request.user; super().save_model(…), save_formset(인라인 저장), delete_model, response_change(저장 후 이동).",
      "<b>사용자별 제어와 화면 확장</b>: (1) <b>get_queryset(request)</b> — qs = super().get_queryset(request); return qs if request.user.is_superuser else qs.filter(branch=request.user.branch) — 지점 담당자는 자기 지점 주문만, 동시에 select_related·annotate로 목록 최적화. (2) <b>has_add/change/delete/view_permission(request, obj=None)</b> — 모델 권한보다 세밀하게(배송 완료된 주문은 수정 불가: return obj is None or obj.status != 'shipped'). (3) <b>get_readonly_fields·get_fields·get_list_display</b> — 사용자·객체 상태에 따라 화면 변경. (4) 커스텀 <b>SimpleListFilter</b> — '이번 주 미처리', '재고 부족' 같은 업무용 필터(lookups·queryset 구현). (5) <b>템플릿 오버라이드</b> — 프로젝트 templates/admin/orders/order/change_form.html로 특정 모델 화면만, templates/admin/base_site.html로 로고·색상 변경(4-1의 첫 일치 규칙), change_form_template 속성. (6) <b>get_urls</b> + admin_site.admin_view()로 Admin 안에 커스텀 페이지(리포트) 추가. (7) 테마 — django-unfold·Jazzmin 같은 패키지로 현대적인 디자인. 원칙: Admin 커스터마이징이 과해져 ModelAdmin이 수백 줄이 되면 '<b>이건 Admin이 아니라 별도 화면</b>'이라는 신호예요.",
    ],
    points: [
      "<b>인라인</b>: TabularInline · StackedInline, extra · max_num, 자식이 많으면 링크로",
      "<b>@admin.action</b>(description · permissions) · message_user, 위험한 delete_selected 정리",
      "액션의 update()는 save · 시그널 우회 → 규칙 메서드 호출 · 오래 걸리면 Celery",
      "<b>get_queryset · has_*_permission · get_readonly_fields</b>로 사용자 · 상태별 제어, <b>save_model</b>",
      "<b>SimpleListFilter</b> · <b>템플릿 오버라이드</b> · get_urls · 테마, 과하면 <b>별도 화면</b>으로",
    ],
    practice: [
      { tag: "Django", text: "Admin 액션에서 queryset.update(status='shipped')만 하면 배송 알림 메일·재고 확정 같은 Order.ship() 로직이 빠져요. for order in queryset.select_for_update(): order.ship(by=request.user)를 transaction.atomic 안에서 실행하고, 건수가 많으면 Celery 작업으로 넘기세요." },
      { tag: "실무", text: "지점이 여러 개인 회사에서 OrderAdmin.get_queryset으로 request.user의 지점 주문만 보이게 하고, has_delete_permission은 슈퍼유저만 True로 두면 하나의 Admin으로 지점별 운영 화면을 안전하게 제공할 수 있어요. URL로 다른 지점 주문 ID를 직접 입력해도 get_queryset 범위 밖이라 열리지 않아요." },
    ],
    tables: [{
      title: "자주 오버라이드하는 메서드",
      head: ["메서드", "용도"],
      rows: [
        ["get_queryset", "보이는 데이터 범위 · 최적화"],
        ["has_*_permission", "객체 · 상태별 권한"],
        ["get_readonly_fields", "조건부 읽기 전용"],
        ["save_model · save_formset", "저장 시 값 채우기 · 후처리"],
        ["get_urls", "커스텀 Admin 페이지"],
      ],
    }],
    terms: [
      ["인라인", "부모 편집 화면에 자식 모델을 함께 표시하는 기능"],
      ["Admin 액션", "선택한 여러 객체에 일괄 작업을 하는 기능"],
      ["get_queryset", "Admin에서 보이는 객체 범위를 정하는 메서드"],
      ["SimpleListFilter", "커스텀 목록 필터를 만드는 클래스"],
      ["템플릿 오버라이드", "같은 경로의 템플릿으로 기본 화면을 덮어쓰는 방법"],
    ],
  },
];
