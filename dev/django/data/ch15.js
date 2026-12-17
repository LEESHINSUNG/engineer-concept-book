/* 챕터 15. REST API */
window.BOOK.chapters.find((c) => c.id === "ch15").concepts = [
  /* ---------- 15-1 Django REST Framework ---------- */
  {
    id: "drf", file: "ch15/01-drf.html",
    title: "Django REST Framework 개요",
    summary: "Django REST Framework(DRF)는 Django 위에서 JSON API를 만드는 표준 툴킷이다. 시리얼라이저(검증·변환), APIView·ViewSet(요청 처리), 라우터(URL), 인증·권한·스로틀링, 페이지네이션·필터링, 브라우저에서 시험할 수 있는 Browsable API를 제공한다. React·모바일 앱의 백엔드는 HTML 대신 DRF API로 데이터를 주고받는다",
    analogy: {
      icon: "🍱", title: "포장 전문 주방",
      text: [
        "Django가 손님에게 <b>차려진 상(HTML)</b>을 내놓는 식당이라면, DRF는 <b>도시락(JSON)으로 포장</b>해 배달앱(React·모바일)에 넘기는 주방이에요.",
        "포장 규격(시리얼라이저), 주문 창구(뷰), 배달 주소표(라우터), <b>출입 확인(인증·권한)</b>이 모두 정해져 있어요.",
      ],
    },
    scene: {
      nodes: [
        { id: "fe", kind: "box", label: "React · 모바일 앱", x: 20, y: 40, w: 180, h: 44, color: "blue" },
        { id: "rt", kind: "box", label: "Router (URL)", x: 230, y: 40, w: 140, h: 44, color: "purple" },
        { id: "auth", kind: "box", label: "인증 · 권한 · 스로틀", x: 400, y: 40, w: 180, h: 44, color: "red", hidden: true },
        { id: "vs", kind: "box", label: "ViewSet", x: 610, y: 40, w: 160, h: 44, color: "green", hidden: true },
        { id: "ser", kind: "box", label: "Serializer: 검증 · 모델 ↔ JSON", x: 400, y: 115, w: 370, h: 44, color: "orange", hidden: true },
        { id: "extra", kind: "box", label: "페이지네이션 · 필터 · Browsable API · OpenAPI 문서", x: 20, y: 190, w: 750, h: 40, color: "purple", hidden: true },
        { id: "json", kind: "box", label: "{\"id\": 1, \"status\": \"paid\", \"total\": 32000}", x: 20, y: 250, w: 750, h: 40, color: "blue", hidden: true },
      ],
      links: [{ from: "fe", to: "rt" }, { id: "l1", from: "rt", to: "auth", hidden: true }, { id: "l2", from: "auth", to: "vs", hidden: true }, { id: "l3", from: "vs", to: "ser", hidden: true }],
    },
    steps: [
      { title: "API 요청", text: "React·모바일 앱이 <b>JSON API</b>를 호출해요. 라우터가 URL을 ViewSet에 연결해요.",
        do: [{ move: { path: "fe rt", label: "GET", color: "blue" } }] },
      { title: "인증 · 권한", text: "뷰 실행 전에 <b>인증</b>(누구인가), <b>권한</b>(해도 되나), <b>스로틀</b>(요청 수 제한)을 검사해요.",
        do: [{ show: "auth vs l1 l2" }, { move: { path: "rt auth vs", label: "", color: "red" } }] },
      { title: "직렬화", text: "<b>시리얼라이저</b>가 모델 ↔ JSON을 변환하고 입력을 검증해요.",
        do: [{ show: "ser l3" }, { move: { path: "vs ser", label: "", color: "orange" } }] },
      { title: "부가 기능", text: "<b>페이지네이션·필터·Browsable API</b>·스키마(OpenAPI) 문서화를 제공해요.",
        do: [{ show: "extra" }, { hl: "extra" }] },
      { title: "JSON 응답", text: "결과는 <b>JSON</b>으로 돌아가 프런트가 화면을 그려요.",
        do: [{ show: "json" }, { hl: "json" }] },
    ],
    explain: [
      "<b>왜 DRF인가</b>: Django만으로도 JsonResponse로 API를 만들 수 있지만, 실제 API에는 반복되는 일이 많아요 — 입력 검증과 오류 응답 형식, 모델 ↔ JSON 변환, 인증(세션·토큰·JWT), 권한, 페이지네이션, 필터링, 요청 수 제한, 콘텐츠 협상, API 문서. <b>Django REST Framework</b>는 이걸 Django 방식(클래스 기반 뷰, 모델·폼과 비슷한 시리얼라이저)으로 제공하는 사실상 표준 툴킷이에요. 구성 요소: <b>Serializer</b>(15-2 — 폼의 API 버전), <b>APIView·Generic views·ViewSet</b>(15-3), <b>Router</b>(15-4), Request·Response(request.data, 상태 코드), 인증·권한·스로틀링, 페이지네이션·필터, 예외 처리(일관된 오류 JSON), <b>Browsable API</b>(브라우저로 API를 열면 HTML 폼으로 시험 가능).",
      "<b>설치와 기본 설정</b>: pip install djangorestframework → INSTALLED_APPS에 'rest_framework' → settings.<b>REST_FRAMEWORK</b> = {'DEFAULT_AUTHENTICATION_CLASSES': ['rest_framework.authentication.SessionAuthentication', …], '<b>DEFAULT_PERMISSION_CLASSES</b>': ['rest_framework.permissions.<b>IsAuthenticated</b>'](기본을 '로그인 필요'로 두고 공개 API만 AllowAny로 여는 게 안전), 'DEFAULT_PAGINATION_CLASS': 'rest_framework.pagination.PageNumberPagination', 'PAGE_SIZE': 20, 'DEFAULT_FILTER_BACKENDS': ['django_filters.rest_framework.DjangoFilterBackend', 'rest_framework.filters.SearchFilter', 'rest_framework.filters.OrderingFilter'], 'DEFAULT_THROTTLE_RATES': {'anon': '100/hour', 'user': '1000/hour'}}. <b>인증 방식</b> — SessionAuthentication(같은 도메인의 웹 프런트 — CSRF 필요, 5-4), TokenAuthentication(간단한 토큰), <b>JWT</b>(djangorestframework-simplejwt — 모바일·분리된 프런트, 액세스·리프레시 토큰), OAuth2. 운영에선 Browsable API 렌더러를 끄거나 관리자에게만 보이게 하기도 해요.",
      "<b>API 설계 기본</b>: (1) <b>리소스 중심 URL</b> — /api/orders/(목록·생성), /api/orders/{id}/(조회·수정·삭제), 동사 대신 HTTP 메서드(GET·POST·PUT·PATCH·DELETE), (2) <b>상태 코드</b> — 200·201(생성)·204(삭제)·400(검증 실패)·401(인증 필요)·403(권한 없음)·404·409(충돌)·429(요청 과다), (3) <b>일관된 오류 형식</b> — {\"field\": [\"메시지\"]} 또는 커스텀 예외 핸들러로 {\"code\": …, \"message\": …}, (4) <b>버전 관리</b> — /api/v1/ 또는 Accept 헤더, (5) <b>문서화</b> — <b>drf-spectacular</b>로 OpenAPI 3 스키마 생성 → Swagger UI·Redoc, 프런트는 openapi-typescript로 TypeScript 타입 자동 생성, (6) <b>CORS</b>(django-cors-headers — 11-1), (7) 성능 — 시리얼라이저 중첩 필드의 N+1(8-8, 13-7). React 프런트와 함께라면 API가 '<b>계약</b>'이니 스키마를 기준으로 프런트·백엔드가 협업해요.",
    ],
    points: [
      "DRF = Django의 <b>JSON API 표준 툴킷</b> (검증 · 변환 · 인증 · 권한 · 페이지 · 필터 · 문서)",
      "구성: <b>Serializer · APIView/ViewSet · Router</b> · Request/Response · <b>Browsable API</b>",
      "<b>REST_FRAMEWORK</b> 설정: 기본 권한 <b>IsAuthenticated</b> · 페이지네이션 · 필터 · 스로틀",
      "인증: <b>Session</b>(같은 도메인 · CSRF) · Token · <b>JWT(simplejwt)</b> · OAuth2",
      "설계: 리소스 URL · 메서드 · <b>상태 코드</b> · 일관된 오류 · 버전 · <b>drf-spectacular(OpenAPI)</b> · CORS",
    ],
    practice: [
      { tag: "React", text: "drf-spectacular로 /api/schema/를 만들고 프런트에서 openapi-typescript로 타입을 생성하면, 백엔드가 필드를 바꿨을 때 React 빌드에서 타입 오류로 바로 드러나요. Swagger UI(/api/docs/)는 QA·프런트 개발자의 API 시험 화면으로도 써요." },
      { tag: "실무", text: "REST_FRAMEWORK의 DEFAULT_PERMISSION_CLASSES를 AllowAny로 두면 새로 만든 API가 실수로 공개될 수 있어요. 기본은 IsAuthenticated로 두고, 공개해야 하는 API(로그인·상품 목록)만 permission_classes = [AllowAny]로 명시적으로 여세요." },
    ],
    tables: [{
      title: "DRF 인증 방식",
      head: ["방식", "적합한 경우", "주의"],
      rows: [
        ["SessionAuthentication", "같은 도메인의 웹 프런트", "CSRF 토큰 필요"],
        ["TokenAuthentication", "간단한 내부 API", "토큰 만료 없음"],
        ["JWT (simplejwt)", "모바일 · 분리된 SPA", "저장 위치 · 갱신 · 폐기"],
        ["OAuth2", "외부 앱에 권한 위임", "설정 복잡"],
      ],
    }],
    terms: [
      ["DRF", "Django 기반 REST API 툴킷"],
      ["Browsable API", "브라우저에서 API를 시험할 수 있는 DRF 화면"],
      ["JWT", "서명된 JSON 토큰 기반 인증 방식"],
      ["OpenAPI", "REST API를 기술하는 표준 스키마 형식"],
      ["스로틀링", "사용자·IP별 요청 수를 제한하는 기능"],
    ],
  },

  /* ---------- 15-2 시리얼라이저 ---------- */
  {
    id: "serializers", file: "ch15/02-serializers.html",
    title: "시리얼라이저",
    summary: "시리얼라이저는 모델 인스턴스·쿼리셋을 JSON으로 바꾸고(직렬화), 요청 데이터를 검증해 파이썬 값·모델로 바꾼다(역직렬화). ModelSerializer는 모델에서 필드를 자동 생성하고 Meta.fields·read_only_fields로 노출을 정하며, validate_<필드>·validate로 검증하고 create·update로 저장한다. 중첩·SerializerMethodField는 N+1을 일으키기 쉬우니 쿼리셋을 함께 최적화한다",
    analogy: {
      icon: "🔄", title: "통역사 겸 검수원",
      text: [
        "밖으로 나갈 땐 <b>내부 장부(모델)를 공용어(JSON)로 통역</b>하고, 들어올 땐 <b>신청서(JSON)를 검수</b>해 장부에 적을 수 있는 형태로 바꿔요.",
        "Django 폼(5장)의 <b>API 버전</b>이라고 생각하면 쉬워요.",
      ],
    },
    scene: {
      nodes: [
        { id: "m", kind: "box", label: "Order 인스턴스", x: 20, y: 30, w: 200, h: 44, color: "blue" },
        { id: "s", kind: "box", label: "OrderSerializer(ModelSerializer)", x: 260, y: 30, w: 290, h: 44, color: "purple" },
        { id: "j", kind: "box", label: "JSON 응답", x: 590, y: 30, w: 180, h: 44, color: "green" },
        { id: "in", kind: "box", label: "요청 JSON → serializer(data=…)", x: 20, y: 110, w: 370, h: 40, color: "orange", hidden: true },
        { id: "val", kind: "box", label: "is_valid() → validated_data → save()", x: 410, y: 110, w: 360, h: 40, color: "orange", hidden: true },
        { id: "meta", kind: "box", label: "Meta.fields · read_only_fields · validate_<필드> · validate()", x: 20, y: 175, w: 750, h: 40, color: "red", hidden: true },
        { id: "nest", kind: "box", label: "중첩 · SerializerMethodField → N+1 주의 (select · prefetch)", x: 20, y: 235, w: 750, h: 40, color: "red", hidden: true },
      ],
      links: [{ from: "m", to: "s" }, { from: "s", to: "j" }],
    },
    steps: [
      { title: "직렬화", text: "모델 인스턴스를 <b>serializer(instance).data</b>로 딕셔너리·JSON으로 바꿔요.",
        do: [{ move: { path: "m s j", label: "출력", color: "green" } }] },
      { title: "역직렬화 · 검증", text: "요청 데이터는 <b>serializer(data=request.data)</b>로 받고 <b>is_valid()</b>로 검증해요.",
        do: [{ show: "in val" }, { hl: "in val" }] },
      { title: "저장", text: "검증되면 <b>validated_data</b>로 <b>save()</b> — create() 또는 update()가 호출돼요.",
        do: [{ hl: "val" }] },
      { title: "필드 · 검증 규칙", text: "<b>Meta.fields</b>(허용 목록), <b>read_only_fields</b>, <b>validate_필드·validate()</b>로 규칙을 정해요.",
        do: [{ show: "meta" }, { hl: "meta" }] },
      { title: "N+1 주의", text: "<b>중첩 시리얼라이저·메서드 필드</b>는 행마다 쿼리를 만들기 쉬워요. 뷰 쿼리셋을 최적화해요.",
        do: [{ show: "nest" }, { hl: "nest" }] },
    ],
    explain: [
      "<b>두 방향</b>: (1) <b>직렬화</b>(출력) — OrderSerializer(order).data → {'id': 1, 'status': 'paid', …}, 여러 개는 OrderSerializer(qs, many=True).data. Decimal·datetime 같은 파이썬 타입을 JSON 가능한 값으로 바꿔요. (2) <b>역직렬화</b>(입력) — s = OrderSerializer(data=request.data); <b>s.is_valid(raise_exception=True)</b>(실패 시 400과 필드별 오류 JSON); s.<b>validated_data</b>(검증·변환된 값); s.<b>save()</b>(instance가 없으면 create(), 있으면 update() 호출). 수정은 OrderSerializer(order, data=request.data, <b>partial=True</b>)(PATCH — 일부 필드만). Django 폼(5장)과 거의 같은 구조라 '<b>API용 폼</b>'으로 이해하면 쉬워요. 단, 시리얼라이저는 모델의 full_clean()을 자동 호출하지 않아요 — 모델 clean()의 규칙은 시리얼라이저 validate에도 두거나 DB 제약으로 보장해요(5-3).",
      "<b>ModelSerializer와 검증</b>: class OrderSerializer(serializers.ModelSerializer): class Meta: model = Order; <b>fields = ['id', 'status', 'total', 'customer', 'created_at']</b>; <b>read_only_fields</b> = ['id', 'status', 'total', 'created_at']. 모델에서 필드 타입·max_length·choices·required·unique 검증을 자동으로 만들어요. ModelForm(5-3)과 같은 이유로 <b>fields = '__all__' 대신 허용 목록</b>을 써야 is_staff·discount 같은 필드의 대량 할당을 막아요. 검증: <b>validate_quantity(self, value)</b>(필드 하나 — 값을 return), <b>validate(self, attrs)</b>(여러 필드 관계 — 시작일 ≤ 종료일), validators=[UniqueTogetherValidator(…)]. 서버가 정할 값(작성자)은 뷰에서 serializer.save(user=request.user)로 넘기거나 HiddenField(default=CurrentUserDefault()). 쓰기와 읽기 표현이 다르면(입력은 customer_id, 출력은 고객 이름 객체) 필드를 나누거나(write_only·read_only) 읽기·쓰기 시리얼라이저를 분리해요.",
      "<b>관계·계산 필드와 성능</b>: 관계 표현 — PrimaryKeyRelatedField(기본 — id), StringRelatedField(__str__), SlugRelatedField(slug_field='code'), <b>중첩 시리얼라이저</b>(customer = CustomerSerializer(read_only=True) — 객체로), <b>source</b>='customer.name'(관계의 속성 하나만 평평하게). 계산 값 — <b>SerializerMethodField</b>(def get_item_count(self, obj): return obj.items.count()). 문제는 이게 목록에서 <b>행마다 실행</b>된다는 점이에요 — 주문 50건이면 customer 조회 50번 + items.count() 50번 → 101개 쿼리(N+1). 해결은 시리얼라이저가 아니라 <b>뷰의 get_queryset</b>에서: Order.objects.select_related('customer').prefetch_related('items__product').annotate(item_count=Count('items')) → 시리얼라이저에선 item_count = serializers.IntegerField(read_only=True)(annotate 값 사용). django-silk(13-7)나 assertNumQueries(14장)로 쿼리 수를 확인해요. 대량 생성은 ListSerializer + bulk_create로. 시리얼라이저는 '<b>표현과 검증</b>'에 집중하고, 여러 모델에 걸친 업무 흐름은 서비스 함수로 빼면 테스트하기 쉬워요.",
    ],
    points: [
      "<b>직렬화</b>(모델 → JSON, .data · many=True) / <b>역직렬화</b>(data= → <b>is_valid → validated_data → save</b>)",
      "save()는 <b>create · update</b> 호출, PATCH는 <b>partial=True</b>, 모델 full_clean은 자동 X",
      "<b>ModelSerializer</b>: <b>fields 허용 목록</b> · read_only_fields (__all__ 대량 할당 주의)",
      "<b>validate_필드 · validate()</b>, 서버 값은 <b>save(user=…)</b> · CurrentUserDefault",
      "관계: PK · 중첩 · <b>source</b>, <b>SerializerMethodField</b> → N+1 → 뷰에서 select · prefetch · annotate",
    ],
    practice: [
      { tag: "React", text: "React 주문 목록에 고객 이름과 상품 수를 보여 주려고 중첩 CustomerSerializer와 get_item_count를 썼다면, ViewSet.get_queryset에 select_related('customer')와 annotate(item_count=Count('items'))를 넣고 시리얼라이저는 annotate 값을 읽게 바꾸세요. 쿼리 101개가 2개로 줄어요." },
      { tag: "Django", text: "주문 생성 API에서 status와 total을 클라이언트가 보낼 수 있게 열어 두면 0원 결제 주문이 생길 수 있어요. 두 필드를 read_only_fields에 넣고 서버가 서비스 함수에서 계산해 serializer.save(total=…, status='pending')로 채우세요." },
    ],
    tables: [{
      title: "Django Form vs DRF Serializer",
      head: ["항목", "Form · ModelForm", "Serializer · ModelSerializer"],
      rows: [
        ["입력", "request.POST", "request.data (JSON 등)"],
        ["검증", "is_valid() · cleaned_data", "is_valid() · validated_data"],
        ["필드 검증", "clean_<필드>", "validate_<필드>"],
        ["여러 필드", "clean()", "validate()"],
        ["출력", "HTML 위젯", "JSON (.data)"],
        ["모델 full_clean", "자동 호출", "자동 호출 X"],
      ],
    }],
    terms: [
      ["직렬화", "객체를 JSON 같은 전송 형식으로 바꾸는 것"],
      ["역직렬화", "전송 데이터를 검증해 객체로 바꾸는 것"],
      ["ModelSerializer", "모델 정의로 필드를 자동 생성하는 시리얼라이저"],
      ["validated_data", "검증을 통과한 입력 값"],
      ["SerializerMethodField", "메서드로 계산한 값을 출력하는 읽기 전용 필드"],
    ],
  },

  /* ---------- 15-3 뷰와 ViewSet ---------- */
  {
    id: "viewsets", file: "ch15/03-viewsets.html",
    title: "API 뷰와 ViewSet",
    summary: "DRF 뷰는 @api_view 함수, APIView 클래스, ListCreateAPIView 같은 제네릭 뷰, 하나의 클래스로 목록·생성·조회·수정·삭제를 묶는 ViewSet·ModelViewSet 순으로 추상화 수준이 높아진다. get_queryset으로 사용자 데이터 범위와 쿼리 최적화를, get_serializer_class로 동작별 시리얼라이저를, permission_classes로 권한을 정하고 @action으로 커스텀 엔드포인트를 추가한다",
    analogy: {
      icon: "🏪", title: "창구 묶음",
      text: [
        "APIView는 <b>창구 하나를 직접 운영</b>하는 것, 제네릭 뷰는 <b>표준 업무 매뉴얼이 있는 창구</b>예요.",
        "ModelViewSet은 '<b>조회·접수·변경·취소</b>' 창구를 <b>한 팀이 통째로</b> 맡는 거예요. 특별 업무(@action)도 추가할 수 있어요.",
      ],
    },
    scene: {
      nodes: [
        { id: "a1", kind: "box", label: "@api_view · APIView — 직접 구현", x: 20, y: 25, w: 750, h: 36, color: "blue" },
        { id: "a2", kind: "box", label: "Generic: ListCreateAPIView · RetrieveUpdateDestroyAPIView", x: 20, y: 75, w: 750, h: 36, color: "green", hidden: true },
        { id: "a3", kind: "box", label: "ModelViewSet: list · create · retrieve · update · partial_update · destroy", x: 20, y: 125, w: 750, h: 36, color: "purple", hidden: true },
        { id: "q", kind: "box", label: "get_queryset: user 필터 · select/prefetch", x: 20, y: 185, w: 370, h: 44, color: "orange", hidden: true },
        { id: "p", kind: "box", label: "permission_classes · get_serializer_class", x: 410, y: 185, w: 360, h: 44, color: "red", hidden: true },
        { id: "act", kind: "box", label: "@action(detail=True, methods=[\"post\"]) def cancel → /orders/1/cancel/", x: 20, y: 250, w: 750, h: 40, color: "purple", hidden: true },
      ],
      links: [],
    },
    steps: [
      { title: "직접 구현", text: "<b>@api_view·APIView</b>는 get·post 메서드를 직접 써요. 특수한 엔드포인트에 적합해요.",
        do: [{ hl: "a1" }] },
      { title: "제네릭 뷰", text: "<b>ListCreateAPIView</b> 등은 queryset·serializer_class만 지정하면 표준 동작을 해요.",
        do: [{ show: "a2" }, { hl: "a2" }] },
      { title: "ModelViewSet", text: "<b>한 클래스</b>로 목록·생성·조회·수정·삭제 6개 동작을 모두 제공해요. 라우터와 짝이에요.",
        do: [{ show: "a3" }, { hl: "a3" }] },
      { title: "범위 · 권한", text: "<b>get_queryset</b>으로 사용자 데이터 범위와 쿼리 최적화를, <b>permission_classes</b>로 권한을 정해요.",
        do: [{ show: "q p" }, { hl: "q p" }] },
      { title: "@action", text: "CRUD에 없는 동작(주문 취소)은 <b>@action</b>으로 추가 엔드포인트를 만들어요.",
        do: [{ show: "act" }, { hl: "act" }] },
    ],
    explain: [
      "<b>추상화 단계</b>: (1) <b>@api_view(['GET', 'POST'])</b> 함수 뷰 — request.data, Response(data, status=201)를 쓰는 FBV(3-2와 같은 감각). (2) <b>APIView</b> 클래스 — def get(self, request) · def post(…), 인증·권한·스로틀이 적용되는 CBV(3-3). (3) <b>제네릭 뷰</b>(3-4의 API 버전) — <b>ListAPIView, CreateAPIView, ListCreateAPIView, RetrieveAPIView, RetrieveUpdateDestroyAPIView</b> 등: class OrderList(ListCreateAPIView): serializer_class = OrderSerializer; def get_queryset(self): …. 믹스인(ListModelMixin, CreateModelMixin…) 조합으로 필요한 동작만. (4) <b>ViewSet</b> — 'URL 하나당 뷰 하나'가 아니라 <b>리소스 하나당 클래스 하나</b>로, list·create·retrieve·update·partial_update·destroy '<b>동작(action)</b>'을 메서드로 정의하고 라우터(15-4)가 URL과 HTTP 메서드를 연결해요. <b>ModelViewSet</b>은 6개 동작을 모두 구현해 두었고, <b>ReadOnlyModelViewSet</b>은 list·retrieve만. 필요한 동작만 원하면 GenericViewSet + 믹스인 조합.",
      "<b>핵심 훅</b>: class OrderViewSet(ModelViewSet): serializer_class = OrderSerializer; permission_classes = [IsAuthenticated]; def <b>get_queryset</b>(self): return Order.objects.filter(<b>user=self.request.user</b>).select_related('customer').prefetch_related('items__product') — (1) <b>데이터 범위</b>(남의 주문은 목록에도 안 나오고 상세는 404 — IDOR 방지, 10-2), (2) <b>쿼리 최적화</b>(N+1 — 15-2)를 한 곳에서. 클래스 속성 queryset = Order.objects.all()만 두면 모든 사용자 데이터가 노출되니 주의. <b>get_serializer_class</b>(self): 목록은 가벼운 OrderListSerializer, 상세는 OrderDetailSerializer, 생성은 OrderCreateSerializer처럼 동작(self.action)별로 분리. <b>perform_create</b>(self, serializer): serializer.save(user=self.request.user)(서버가 채울 값). <b>get_permissions</b>: 동작별 권한(list는 로그인, destroy는 관리자). 객체 권한은 BasePermission의 has_object_permission(request, view, obj) 구현 — get_object()가 호출해요.",
      "<b>@action과 기타</b>: CRUD에 맞지 않는 동작은 <b>@action</b>으로 — @action(detail=True, methods=['post']) def cancel(self, request, pk=None): order = self.get_object(); order.cancel(by=request.user)(6-6의 모델 메서드); return Response(OrderSerializer(order).data) → POST /api/orders/1/cancel/. detail=False면 컬렉션 수준(/api/orders/summary/). 기타 — <b>필터링</b>(django-filter의 filterset_fields·FilterSet — 허용 필드만, 8-4), search_fields, ordering_fields, <b>페이지네이션</b>(PageNumber·LimitOffset·<b>CursorPagination</b> — 무한 스크롤·대용량에 안정적, 3-8), <b>스로틀</b>(throttle_classes · ScopedRateThrottle — 로그인·OTP API 보호), 예외 처리(커스텀 EXCEPTION_HANDLER로 일관된 오류 형식), 테스트(APITestCase·APIClient — force_authenticate). 원칙: ViewSet은 '<b>HTTP와 권한·범위</b>'를 다루고, 비즈니스 규칙은 모델 메서드·서비스 함수에 둬서 Admin·Celery·관리 명령과 같은 규칙을 공유해요.",
    ],
    points: [
      "<b>@api_view · APIView</b>(직접) → <b>제네릭 뷰</b>(ListCreate · RetrieveUpdateDestroy) → <b>ViewSet</b>",
      "<b>ModelViewSet</b> = list · create · retrieve · update · partial_update · destroy, ReadOnlyModelViewSet",
      "<b>get_queryset</b>: 사용자 범위(IDOR 방지) + select · prefetch (queryset = all() 주의)",
      "<b>get_serializer_class</b>(동작별) · <b>perform_create</b>(save(user=…)) · get_permissions · has_object_permission",
      "<b>@action</b>(detail=True/False) · django-filter · <b>CursorPagination</b> · 스로틀 · APITestCase",
    ],
    practice: [
      { tag: "React", text: "React 무한 스크롤 주문 목록은 PageNumberPagination보다 CursorPagination(ordering='-created_at')이 안정적이에요. 스크롤 중 새 주문이 들어와도 중복·누락이 없고, 응답의 next URL을 그대로 다음 요청에 쓰면 돼요." },
      { tag: "Django", text: "ModelViewSet에 queryset = Order.objects.all()만 두고 get_queryset을 오버라이드하지 않으면 로그인한 누구나 전체 주문을 볼 수 있어요. get_queryset에서 request.user로 필터하고, 테스트에 '다른 사용자의 주문 상세는 404' 케이스를 넣으세요." },
    ],
    tables: [{
      title: "ModelViewSet 동작과 URL",
      head: ["동작", "HTTP", "URL"],
      rows: [
        ["list", "GET", "/api/orders/"],
        ["create", "POST", "/api/orders/"],
        ["retrieve", "GET", "/api/orders/{id}/"],
        ["update · partial_update", "PUT · PATCH", "/api/orders/{id}/"],
        ["destroy", "DELETE", "/api/orders/{id}/"],
        ["@action cancel", "POST", "/api/orders/{id}/cancel/"],
      ],
    }],
    terms: [
      ["APIView", "DRF의 기본 클래스 기반 API 뷰"],
      ["제네릭 API 뷰", "표준 CRUD 동작을 구현한 DRF 뷰 클래스"],
      ["ViewSet", "리소스의 여러 동작을 한 클래스로 묶은 뷰"],
      ["@action", "ViewSet에 커스텀 엔드포인트를 추가하는 데코레이터"],
      ["perform_create", "생성 시 저장 동작을 바꾸는 ViewSet 훅"],
    ],
  },

  /* ---------- 15-4 라우터 ---------- */
  {
    id: "routers", file: "ch15/04-routers.html",
    title: "DRF 라우터",
    summary: "라우터는 ViewSet을 등록하면 목록·상세 URL 패턴과 HTTP 메서드 매핑, @action URL, URL 이름을 자동으로 생성한다. SimpleRouter와 API 루트 뷰를 포함한 DefaultRouter가 있고, router.register('orders', OrderViewSet, basename='order')로 등록해 include(router.urls)로 연결한다. URL 이름은 basename-list·basename-detail 형식이며 중첩 리소스는 drf-nested-routers를 쓴다",
    analogy: {
      icon: "🗺️", title: "자동 주소 배정",
      text: [
        "새 부서(ViewSet)를 등록하면 <b>안내 데스크가 주소를 자동으로 배정</b>해요 — '주문 목록은 3층 1호', '주문 하나는 3층 1호의 번호 창구'.",
        "주소를 일일이 적지 않아도 되고, <b>이름표(URL 이름)</b>도 규칙대로 붙어요.",
      ],
    },
    scene: {
      nodes: [
        { id: "reg", kind: "box", label: "router.register(\"orders\", OrderViewSet, basename=\"order\")", x: 20, y: 25, w: 750, h: 40, color: "purple" },
        { id: "u1", kind: "box", label: "orders/ → 목록 · 생성 (order-list)", x: 20, y: 90, w: 370, h: 44, color: "green", hidden: true },
        { id: "u2", kind: "box", label: "orders/{pk}/ → 조회·수정·삭제 (order-detail)", x: 410, y: 90, w: 360, h: 44, color: "green", hidden: true },
        { id: "u3", kind: "box", label: "orders/{pk}/cancel/ (@action → order-cancel)", x: 20, y: 150, w: 750, h: 40, color: "orange", hidden: true },
        { id: "inc", kind: "box", label: "path(\"api/v1/\", include(router.urls))", x: 20, y: 210, w: 370, h: 44, color: "blue", hidden: true },
        { id: "def", kind: "box", label: "DefaultRouter: API 루트 · SimpleRouter", x: 410, y: 210, w: 360, h: 44, color: "blue", hidden: true },
        { id: "nest", kind: "box", label: "중첩: /orders/{id}/items/ → drf-nested-routers · 또는 필터", x: 20, y: 272, w: 750, h: 36, color: "red", hidden: true },
      ],
      links: [],
    },
    steps: [
      { title: "등록", text: "<b>router.register(접두사, ViewSet, basename)</b>으로 ViewSet을 등록해요.",
        do: [{ hl: "reg" }] },
      { title: "자동 URL", text: "목록 URL(<b>-list</b>)과 상세 URL(<b>-detail</b>)이 만들어지고 HTTP 메서드가 동작에 연결돼요.",
        do: [{ show: "u1 u2" }, { hl: "u1 u2" }] },
      { title: "@action URL", text: "<b>@action</b>도 자동으로 URL과 이름(order-cancel)이 붙어요.",
        do: [{ show: "u3" }, { hl: "u3" }] },
      { title: "연결", text: "<b>include(router.urls)</b>로 프로젝트 URLconf에 연결해요. <b>DefaultRouter</b>는 API 루트 페이지도 만들어요.",
        do: [{ show: "inc def" }, { hl: "inc def" }] },
      { title: "중첩", text: "/orders/1/items/ 같은 <b>중첩 리소스</b>는 drf-nested-routers나 쿼리 파라미터 필터로 표현해요.",
        do: [{ show: "nest" }, { hl: "nest" }] },
    ],
    explain: [
      "<b>라우터의 역할</b>: ViewSet은 '동작(list, retrieve…)'만 정의하고 URL을 모르기 때문에, 그 동작을 <b>URL 패턴 + HTTP 메서드</b>에 연결해 줄 무언가가 필요해요. 직접 연결하면 OrderViewSet.as_view({'get': 'list', 'post': 'create'})처럼 번거롭고 실수하기 쉬워요. <b>라우터</b>는 ViewSet을 등록만 하면 표준 REST URL을 자동으로 만들어 줘요: from rest_framework.routers import DefaultRouter; router = DefaultRouter(); <b>router.register('orders', OrderViewSet, basename='order')</b>; router.register('products', ProductViewSet) → urls.py: urlpatterns = [path('api/v1/', <b>include(router.urls)</b>)]. 생성 결과 — ^orders/$(GET list, POST create, 이름 order-list), ^orders/{pk}/$(GET retrieve, PUT update, PATCH partial_update, DELETE destroy, 이름 order-detail), @action URL(orders/{pk}/cancel/, 이름 order-cancel).",
      "<b>옵션과 이름</b>: (1) <b>SimpleRouter</b> — 위 URL만, (2) <b>DefaultRouter</b> — 추가로 <b>API 루트 뷰</b>(/api/v1/ — 등록된 엔드포인트 목록, Browsable API 탐색에 편리)와 형식 접미사(.json) 지원. <b>basename</b> — URL 이름의 접두사. ViewSet에 queryset 속성이 있으면 모델 이름으로 자동 추론되지만, get_queryset만 오버라이드한 경우(권장 방식 — 15-3)엔 <b>반드시 지정</b>해야 해요. URL 이름은 reverse('order-detail', args=[1])나 시리얼라이저의 HyperlinkedIdentityField에서 쓰고, 앱 네임스페이스와 함께 쓰면 'api:order-detail'. lookup_field = 'public_id'(ViewSet)로 pk 대신 UUID를 URL에 쓰고(6-2), lookup_value_regex로 형식 제한. trailing_slash=False로 끝 슬래시를 없앨 수도 있어요(프런트와 규칙 통일). @action의 url_path·url_name으로 경로·이름 지정.",
      "<b>중첩 리소스와 구성 팁</b>: '주문의 항목들'처럼 부모에 속한 리소스는 (1) <b>drf-nested-routers</b> — /orders/{order_pk}/items/로 중첩 URL 생성, ViewSet에서 self.kwargs['order_pk']로 부모 확인(부모 접근 권한도 검사), (2) 평평하게 /items/?order=1 필터(django-filter) — 단순하고 캐시·문서화가 쉬움, (3) 주문 상세 응답에 항목을 중첩 포함(읽기 전용). 깊은 중첩(3단계 이상)은 URL이 길고 권한 검사가 복잡해지니 피해요. 구성 팁 — 앱마다 api/urls.py에 라우터를 두고 프로젝트 urls.py에서 path('api/v1/', include([…]))로 모으거나, 하나의 공용 라우터에 여러 앱의 ViewSet을 등록해요. API 버전은 URL 접두사(api/v1/, api/v2/)로 나누면 프런트·모바일 구버전을 유지하며 점진적으로 바꿀 수 있어요. 라우터가 만든 전체 URL은 drf-spectacular 스키마나 django-extensions의 show_urls로 확인해요.",
    ],
    points: [
      "라우터 = ViewSet을 <b>URL 패턴 + HTTP 메서드</b>에 자동 연결 (as_view 매핑 대신)",
      "<b>register(접두사, ViewSet, basename)</b> → <b>include(router.urls)</b>",
      "URL 이름 <b>basename-list · basename-detail</b> · @action(order-cancel), get_queryset만 있으면 <b>basename 필수</b>",
      "<b>SimpleRouter</b> vs <b>DefaultRouter</b>(API 루트), lookup_field(UUID) · trailing_slash",
      "중첩: <b>drf-nested-routers</b> · 쿼리 필터 · 상세에 포함, 깊은 중첩 피하기, <b>api/v1/</b> 버전 접두사",
    ],
    practice: [
      { tag: "React", text: "React에서 API 경로를 하드코딩하기보다 DefaultRouter의 API 루트(/api/v1/)나 drf-spectacular 스키마로 엔드포인트를 확인하고, openapi-typescript로 생성한 타입·클라이언트를 쓰면 경로 오타와 메서드 실수가 줄어요. 끝 슬래시 유무 규칙도 프런트와 맞춰 두세요." },
      { tag: "Django", text: "OrderViewSet에서 queryset 속성을 지우고 get_queryset으로 사용자 필터를 넣었더니 서버 시작 시 'basename argument not specified' 오류가 난다면, router.register('orders', OrderViewSet, basename='order')처럼 basename을 명시하세요." },
    ],
    tables: [{
      title: "SimpleRouter vs DefaultRouter",
      head: ["기능", "SimpleRouter", "DefaultRouter"],
      rows: [
        ["목록 · 상세 URL", "O", "O"],
        ["@action URL", "O", "O"],
        ["API 루트 뷰", "X", "O"],
        ["형식 접미사 (.json)", "X", "O"],
      ],
    }],
    terms: [
      ["라우터", "ViewSet을 URL 패턴에 자동 연결하는 DRF 도구"],
      ["basename", "라우터가 만드는 URL 이름의 접두사"],
      ["DefaultRouter", "API 루트 뷰를 포함하는 DRF 라우터"],
      ["lookup_field", "상세 URL에서 객체를 찾을 필드"],
      ["중첩 리소스", "부모 리소스 아래에 속한 하위 리소스"],
    ],
  },

  /* ---------- 15-5 Django Ninja ---------- */
  {
    id: "ninja", file: "ch15/05-ninja.html",
    title: "Django Ninja",
    summary: "Django Ninja는 파이썬 타입 힌트와 Pydantic 스키마로 API를 정의하는 Django용 API 프레임워크로, FastAPI와 비슷한 문법에 자동 검증·OpenAPI 문서·async 지원을 제공한다. NinjaAPI에 @api.get·@api.post 데코레이터로 함수형 엔드포인트를 만들고 Schema·ModelSchema로 입출력을 정한다. DRF보다 가볍고 빠르지만 생태계는 작아, 프로젝트 성격에 따라 선택한다",
    analogy: {
      icon: "⚡", title: "간편 주문 키오스크",
      text: [
        "DRF가 <b>규정집이 두꺼운 대형 창구</b>라면, Ninja는 <b>메뉴판(타입 힌트)대로 바로 주문받는 키오스크</b>예요.",
        "메뉴판에 '<b>수량은 정수</b>'라고 적어 두면 검증과 안내문(문서)이 <b>자동으로</b> 만들어져요.",
      ],
    },
    scene: {
      nodes: [
        { id: "api", kind: "box", label: "api = NinjaAPI()", x: 20, y: 25, w: 240, h: 44, color: "purple" },
        { id: "ep", kind: "box", label: "@api.post(\"/orders\", response=OrderOut)", x: 290, y: 25, w: 480, h: 44, color: "green" },
        { id: "sch", kind: "box", label: "class OrderIn(Schema): product_id: int; quantity: int", x: 20, y: 95, w: 750, h: 40, color: "orange", hidden: true },
        { id: "val", kind: "box", label: "Pydantic 자동 검증 → 422 오류", x: 20, y: 155, w: 370, h: 44, color: "red", hidden: true },
        { id: "doc", kind: "box", label: "/api/docs 자동 OpenAPI 문서", x: 410, y: 155, w: 360, h: 44, color: "blue", hidden: true },
        { id: "async", kind: "box", label: "async def 엔드포인트 · Router로 앱별 분리 · ModelSchema", x: 20, y: 220, w: 750, h: 40, color: "purple", hidden: true },
        { id: "cmp", kind: "box", label: "DRF: 생태계 · Admin 친화 / Ninja: 타입 · 속도 · async", x: 20, y: 278, w: 750, h: 36, color: "orange", hidden: true },
      ],
      links: [{ from: "api", to: "ep" }],
    },
    steps: [
      { title: "엔드포인트", text: "<b>NinjaAPI</b>를 만들고 <b>@api.get·@api.post</b> 데코레이터로 함수형 엔드포인트를 정의해요.",
        do: [{ move: { path: "api ep", label: "", color: "green" } }] },
      { title: "스키마", text: "입력·출력을 <b>Schema</b>(Pydantic 모델)의 <b>타입 힌트</b>로 정해요.",
        do: [{ show: "sch" }, { hl: "sch" }] },
      { title: "검증 · 문서", text: "타입대로 <b>자동 검증</b>(실패 시 422)되고, <b>/api/docs</b>에 OpenAPI 문서가 자동 생성돼요.",
        do: [{ show: "val doc" }, { hl: "val doc" }] },
      { title: "async · 구조", text: "<b>async def</b> 엔드포인트를 지원하고, <b>Router</b>로 앱별로 나누며 ModelSchema로 모델에서 스키마를 만들어요.",
        do: [{ show: "async" }, { hl: "async" }] },
      { title: "선택", text: "DRF는 <b>생태계·관례</b>, Ninja는 <b>타입·속도·async</b>가 강점이에요.",
        do: [{ show: "cmp" }, { hl: "cmp" }] },
    ],
    explain: [
      "<b>Django Ninja란</b>: Django Ninja는 <b>FastAPI 스타일</b>(타입 힌트 + Pydantic)을 Django에 가져온 API 프레임워크예요. Django의 ORM·인증·Admin·마이그레이션은 그대로 쓰고, API 계층만 더 간결하고 타입 중심으로 작성해요. 특징 — (1) 파이썬 <b>타입 힌트</b>가 곧 검증 규칙과 문서, (2) <b>Pydantic</b>(v2) 기반 빠른 검증·직렬화, (3) <b>OpenAPI 문서 자동 생성</b>(/api/docs — Swagger UI), (4) <b>async 엔드포인트</b>를 자연스럽게 지원(12-1), (5) 적은 코드량과 IDE 자동 완성. 설치: pip install django-ninja → api.py에 api = NinjaAPI() → urls.py에 path('api/', api.urls).",
      "<b>작성 방식</b>: 스키마 — from ninja import Schema, ModelSchema; class OrderIn(Schema): product_id: int; quantity: int = 1 / class OrderOut(<b>ModelSchema</b>): class Meta: model = Order; fields = ['id', 'status', 'total', 'created_at']. 엔드포인트 — @api.post('/orders', response={201: OrderOut}, <b>auth=django_auth</b>) def create_order(request, payload: OrderIn): order = services.create_order(user=request.auth, **payload.dict()); return 201, order / @api.get('/orders/{order_id}', response=OrderOut) def get_order(request, order_id: int): return get_object_or_404(Order, id=order_id, user=request.auth)(객체 범위 검사는 여전히 직접 — 10-2). 경로 파라미터·쿼리 파라미터(def list_orders(request, status: str | None = None))·본문이 <b>함수 시그니처의 타입</b>으로 구분되고 검증돼요. 검증 실패는 <b>422</b>와 필드별 오류. 목록은 @paginate 데코레이터, 앱별 분리는 <b>Router</b>(orders_router = Router() → api.add_router('/orders/', orders_router)), 인증은 django_auth(세션), HttpBearer 상속(토큰·JWT — django-ninja-jwt), APIKey. 응답 스키마로 출력 필드를 제한하니 민감 필드가 실수로 나가지 않아요.",
      "<b>DRF와 비교·선택</b>: <b>DRF</b> — 가장 오래되고 넓은 생태계(django-filter, simplejwt, drf-spectacular, nested routers, 수많은 튜토리얼·채용 시장 표준), ViewSet·라우터로 CRUD를 빠르게, Browsable API, 클래스 기반 확장. 단점 — 보일러플레이트가 많고, 시리얼라이저가 상대적으로 느리며, async 지원이 제한적. <b>Ninja</b> — 타입 힌트 기반 간결함, 빠른 Pydantic 검증, 자연스러운 async, FastAPI 경험을 그대로 활용. 단점 — 생태계가 작고, ViewSet 같은 CRUD 자동화가 적어 엔드포인트를 더 명시적으로 써야 하며, 팀에 따라 익숙하지 않을 수 있어요. 선택 기준 — 기존 DRF 프로젝트·팀 표준·풍부한 서드파티가 중요하면 DRF, 새 API 중심 프로젝트·타입 안정성·async(LLM 스트리밍·외부 API 병렬)가 중요하면 Ninja. 한 프로젝트에서 둘을 함께 쓸 수도 있어요(기존은 DRF, 새 모듈은 Ninja). 어느 쪽이든 비즈니스 로직을 서비스 함수에 두면 API 계층 교체가 쉬워요. 버전별 기능은 공식 문서를 확인해요.",
    ],
    points: [
      "Django Ninja = <b>타입 힌트 + Pydantic</b>(FastAPI 스타일), Django ORM · 인증 그대로",
      "<b>NinjaAPI · @api.get/post</b> · path('api/', api.urls), 자동 <b>OpenAPI 문서(/api/docs)</b>",
      "<b>Schema · ModelSchema</b>로 입출력, 시그니처 타입으로 경로 · 쿼리 · 본문 검증 → <b>422</b>",
      "<b>async def</b> · <b>Router</b>(앱별) · @paginate · django_auth · HttpBearer, 객체 범위 검사는 직접",
      "<b>DRF</b>(생태계 · ViewSet · 표준) vs <b>Ninja</b>(간결 · 속도 · async), 혼용 가능 · 로직은 서비스 함수",
    ],
    practice: [
      { tag: "React", text: "Ninja의 /api/openapi.json을 openapi-typescript에 넣으면 OrderIn·OrderOut 스키마가 그대로 React의 TypeScript 타입이 돼요. 백엔드 타입 힌트를 바꾸면 프런트 빌드에서 바로 불일치가 드러나 '필드 이름 오타' 버그가 사라져요." },
      { tag: "실무", text: "LLM 응답 스트리밍이나 여러 외부 API 병렬 호출 같은 새 기능을 기존 DRF 프로젝트에 추가해야 한다면, 그 모듈만 Django Ninja의 async 엔드포인트로 만들고 /api/v2/ai/ 아래에 두는 방식도 좋아요. 인증·모델·서비스 함수는 그대로 공유해요." },
    ],
    tables: [{
      title: "DRF vs Django Ninja",
      head: ["항목", "DRF", "Django Ninja"],
      rows: [
        ["스타일", "클래스 · 시리얼라이저", "함수 · 타입 힌트"],
        ["검증", "Serializer", "Pydantic Schema"],
        ["CRUD 자동화", "ViewSet · 라우터", "직접 작성 (간결)"],
        ["문서", "drf-spectacular (추가)", "기본 내장"],
        ["async", "제한적", "자연스럽게 지원"],
        ["생태계", "매우 넓음", "작음 · 성장 중"],
      ],
    }],
    terms: [
      ["Django Ninja", "타입 힌트 기반의 Django API 프레임워크"],
      ["Pydantic", "타입 힌트로 데이터 검증·직렬화를 하는 라이브러리"],
      ["Schema", "Ninja의 입출력 데이터 정의 클래스"],
      ["ModelSchema", "Django 모델에서 필드를 가져오는 Ninja 스키마"],
      ["422 Unprocessable Entity", "형식은 맞지만 검증에 실패한 요청의 상태 코드"],
    ],
  },
];
