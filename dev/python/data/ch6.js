/* 챕터 6. 객체 지향 프로그래밍 */
window.BOOK.chapters.find((c) => c.id === "ch6").concepts = [
  /* ---------- 6-1 패러다임 ---------- */
  {
    id: "paradigms", file: "ch6/01-paradigms.html",
    title: "프로그래밍 패러다임",
    summary: "파이썬은 절차적·객체 지향·함수형 패러다임을 모두 지원하는 다중 패러다임 언어다. 순서대로 처리하는 스크립트는 절차적으로, 상태와 동작을 묶을 땐 클래스로, 데이터 변환 파이프라인은 함수형으로 — 문제에 맞게 섞어 쓴다",
    analogy: {
      icon: "🍳", title: "요리하는 세 가지 방식",
      text: [
        "<b>절차적</b>은 레시피를 1번부터 차례로 따라 하는 것, <b>객체 지향</b>은 '오븐·냉장고'처럼 각자 상태와 기능을 가진 기구에게 일을 맡기는 것이에요.",
        "<b>함수형</b>은 '씻기 → 썰기 → 볶기'처럼 재료를 바꾸는 단계를 이어 붙이는 것이에요. 좋은 요리사는 상황에 따라 섞어 써요.",
      ],
    },
    scene: {
      nodes: [
        { id: "py", kind: "box", label: "🐍 파이썬 (다중 패러다임)", x: 260, y: 130, w: 280, h: 50, color: "blue" },
        { id: "proc", kind: "box", label: "절차적: 순서대로 명령", x: 20, y: 30, w: 240, h: 50, color: "orange" },
        { id: "oop", kind: "box", label: "객체 지향: 상태 + 동작", x: 280, y: 30, w: 240, h: 50, color: "green", hidden: true },
        { id: "fp", kind: "box", label: "함수형: 순수 함수 · 변환", x: 540, y: 30, w: 230, h: 50, color: "purple", hidden: true },
        { id: "ex1", kind: "box", label: "스크립트 · 배치", x: 20, y: 240, w: 240, h: 44, color: "orange", hidden: true },
        { id: "ex2", kind: "box", label: "모델 · 서비스 · 위젯", x: 280, y: 240, w: 240, h: 44, color: "green", hidden: true },
        { id: "ex3", kind: "box", label: "map · 컴프리헨션 · 파이프라인", x: 540, y: 240, w: 230, h: 44, color: "purple", hidden: true },
      ],
      links: [{ from: "py", to: "proc" }, { id: "l2", from: "py", to: "oop", hidden: true }, { id: "l3", from: "py", to: "fp", hidden: true }],
    },
    steps: [
      { title: "절차적", text: "<b>위에서 아래로</b> 명령을 실행하고 함수로 단계를 나눠요. 짧은 스크립트·배치 작업에 가장 단순해요.",
        do: [{ hl: "proc" }] },
      { title: "객체 지향", text: "<b>데이터(상태)와 그 데이터를 다루는 동작</b>을 객체로 묶어요. 복잡한 도메인을 모델링할 때 강해요.",
        do: [{ show: "oop l2" }, { hl: "oop" }] },
      { title: "함수형", text: "<b>부수 효과 없는 순수 함수</b>로 데이터를 변환하고, 함수를 값처럼 넘기고 조합해요.",
        do: [{ show: "fp l3" }, { hl: "fp" }] },
      { title: "다중 패러다임", text: "파이썬은 한 가지를 강요하지 않아요. 한 프로젝트 안에서도 <b>문제에 맞게 섞어</b> 써요.",
        do: [{ hl: "py proc oop fp" }] },
      { title: "언제 무엇을", text: "흐름 위주면 <b>절차</b>, 상태가 얽히면 <b>클래스</b>, 데이터 변환이면 <b>함수형</b> — 억지로 클래스를 만들지 않아요.",
        do: [{ show: "ex1 ex2 ex3" }, { hl: "ex1 ex2 ex3" }] },
    ],
    explain: [
      "<b>패러다임이란</b>: 프로그래밍 패러다임은 '<b>코드를 어떤 관점으로 구성할지</b>'에 대한 스타일이에요. <b>절차적(procedural)</b> — 명령을 순서대로 실행하고 반복·조건·함수로 구조화해요(C, 셸 스크립트). <b>객체 지향(OOP)</b> — 프로그램을 상태와 동작을 가진 <b>객체</b>들의 상호작용으로 봐요(Java, C#). <b>함수형(FP)</b> — 값을 바꾸지 않고(불변), 같은 입력에 같은 출력을 내는 <b>순수 함수</b>를 조합해 데이터를 변환해요(Haskell, 부분적으로 JavaScript). 그 밖에 선언적(SQL — 무엇을 원하는지만 기술), 이벤트 주도, 반응형 등이 있어요. 파이썬은 이 중 하나를 강요하지 않는 <b>다중 패러다임 언어</b>예요 — 모든 것이 객체이면서도 클래스 없이 함수만으로 프로그램을 짤 수 있어요.",
      "<b>파이썬에서의 각 스타일</b>: 절차적 — 모듈 수준 함수 + if __name__ == '__main__': main()(5-3)으로 대부분의 스크립트·자동화를 써요. 객체 지향 — class로 상태와 동작을 묶고, 상속·다형성·던더 메서드(6-2~6-6)로 내장 타입처럼 동작하는 객체를 만들어요. Django 모델·뷰, 예외 계층, 서비스 클라이언트가 대표 예. 함수형 — 일급 함수·람다·클로저·데코레이터(2장), 컴프리헨션·제너레이터(4장), map·filter·functools(reduce, partial)·itertools·operator, 불변 자료형(tuple, frozenset, frozen dataclass). 다만 파이썬은 꼬리 호출 최적화가 없고(2-6) 람다가 한 줄로 제한되는 등 '순수 함수형' 언어는 아니어서, 함수형 '스타일'을 적절히 빌려 쓰는 정도가 자연스러워요.",
      "<b>선택 기준</b>: (1) 처음부터 끝까지 흐르는 작업(파일 읽기 → 가공 → 저장)은 <b>함수 몇 개면 충분</b>해요 — 메서드가 하나뿐인 클래스, 상태가 없는 클래스는 그냥 함수로. (2) 여러 함수가 같은 데이터를 계속 주고받거나(설정·연결·캐시를 들고 다님), 같은 인터페이스의 여러 구현이 필요하면(결제 수단별 처리) <b>클래스</b>가 좋아요. (3) 데이터 변환·집계는 부수 효과 없는 함수와 컴프리헨션으로 짜면 테스트가 쉬워요. 실무에선 '<b>함수형 코어, 명령형 셸</b>' — 계산 로직은 순수 함수로, DB·네트워크·파일 같은 부수 효과는 바깥 경계에 모으는 구조가 테스트와 유지 보수에 유리해요. 어떤 패러다임이든 목표는 같아요: 읽기 쉽고 바꾸기 쉬운 코드.",
    ],
    points: [
      "패러다임 = 코드를 구성하는 <b>관점 · 스타일</b>",
      "<b>절차적</b>(순서) · <b>객체 지향</b>(상태 + 동작) · <b>함수형</b>(순수 함수 · 불변)",
      "파이썬은 <b>다중 패러다임</b> — 강요 없이 섞어 씀",
      "상태 없는 · 메서드 하나뿐인 클래스는 <b>그냥 함수로</b>",
      "<b>함수형 코어, 명령형 셸</b>: 계산은 순수 함수, 부수 효과는 경계로",
    ],
    practice: [
      { tag: "Django", text: "Django 자체는 객체 지향(모델·클래스 기반 뷰)이지만, 가격 계산·할인 규칙 같은 핵심 로직을 순수 함수(calc_total(items, coupon) → Decimal)로 빼 두면 DB 없이 단위 테스트할 수 있어요. 뷰는 DB에서 읽고 → 순수 함수 호출 → 저장만 해요." },
      { tag: "React", text: "React가 클래스 컴포넌트에서 함수 컴포넌트 + 훅으로 옮겨 간 것도 '상태와 부수 효과를 경계로 모으고 나머지는 순수하게'라는 흐름이에요. 파이썬에서도 같은 원칙으로 계산과 I/O를 분리하면 테스트가 쉬워져요." },
    ],
    tables: [{
      title: "패러다임 비교",
      head: ["패러다임", "핵심 단위", "파이썬 도구", "적합"],
      rows: [
        ["절차적", "명령 · 함수", "def · 반복 · 조건", "스크립트 · 배치"],
        ["객체 지향", "객체 (상태 + 동작)", "class · 상속 · 던더", "도메인 모델 · 서비스"],
        ["함수형", "순수 함수 · 불변 값", "람다 · 컴프리헨션 · functools", "데이터 변환"],
      ],
    }],
    terms: [
      ["패러다임", "프로그램을 구성하는 관점과 스타일"],
      ["절차적 프로그래밍", "명령을 순서대로 실행하는 방식"],
      ["객체 지향 프로그래밍", "상태와 동작을 객체로 묶어 구성하는 방식"],
      ["순수 함수", "같은 입력에 같은 출력, 부수 효과가 없는 함수"],
      ["다중 패러다임", "여러 패러다임을 함께 지원하는 언어의 성질"],
    ],
  },

  /* ---------- 6-2 OOP ---------- */
  {
    id: "oop", file: "ch6/02-oop.html",
    title: "객체 지향의 4가지 원칙",
    summary: "객체 지향은 캡슐화·추상화·상속·다형성으로 복잡도를 다룬다. 파이썬에서는 덕 타이핑이 다형성의 핵심이고, 상속보다 조합을 선호하며, 프로토콜·ABC로 인터페이스를 표현한다. SOLID 같은 설계 원칙이 좋은 클래스 설계의 기준이 된다",
    analogy: {
      icon: "🚗", title: "자동차 운전",
      text: [
        "운전자는 엔진 내부를 몰라도 <b>핸들·페달</b>만으로 운전해요(<b>추상화·캡슐화</b>). 트럭도 승용차도 '운전한다'는 같은 방식이에요(<b>다형성</b>).",
        "새 차종은 기존 차의 설계를 <b>물려받아</b> 일부만 바꿔 만들어요(<b>상속</b>). 하지만 엔진·바퀴를 <b>부품으로 조립</b>하는 편이 더 유연할 때가 많아요(<b>조합</b>).",
      ],
    },
    scene: {
      nodes: [
        { id: "obj", kind: "box", label: "객체 = 상태 + 동작", x: 280, y: 130, w: 240, h: 50, color: "blue" },
        { id: "enc", kind: "box", label: "캡슐화: 내부 숨기기", x: 20, y: 30, w: 240, h: 50, color: "green" },
        { id: "abs", kind: "box", label: "추상화: 핵심만 노출", x: 540, y: 30, w: 230, h: 50, color: "orange", hidden: true },
        { id: "inh", kind: "box", label: "상속: 물려받아 확장", x: 20, y: 230, w: 240, h: 50, color: "purple", hidden: true },
        { id: "poly", kind: "box", label: "다형성: 같은 호출, 다른 동작", x: 540, y: 230, w: 230, h: 50, color: "red", hidden: true },
        { id: "duck", kind: "box", label: "덕 타이핑 · 조합 > 상속", x: 280, y: 290, w: 240, h: 30, color: "blue", hidden: true },
      ],
      links: [{ from: "obj", to: "enc" }, { id: "la", from: "obj", to: "abs", hidden: true }, { id: "li", from: "obj", to: "inh", hidden: true }, { id: "lp", from: "obj", to: "poly", hidden: true }],
    },
    steps: [
      { title: "캡슐화", text: "객체의 <b>내부 상태를 숨기고</b> 메서드를 통해서만 바꾸게 해요. 잘못된 상태를 막아요(6-6).",
        do: [{ hl: "enc obj" }] },
      { title: "추상화", text: "사용자에게 <b>필요한 기능만</b> 보여 주고 복잡한 세부는 감춰요. order.pay()만 알면 돼요.",
        do: [{ show: "abs la" }, { hl: "abs" }] },
      { title: "상속", text: "부모 클래스의 속성·메서드를 <b>물려받아</b> 확장하거나 바꿔요(6-5).",
        do: [{ show: "inh li" }, { hl: "inh" }] },
      { title: "다형성", text: "<b>같은 메서드 호출</b>이 객체의 타입에 따라 <b>다르게 동작</b>해요. 카드·계좌이체 모두 pay().",
        do: [{ show: "poly lp" }, { hl: "poly" }] },
      { title: "파이썬다운 OOP", text: "타입보다 <b>할 수 있는 일</b>을 보는 <b>덕 타이핑</b>, 깊은 상속 대신 <b>조합</b>을 선호해요.",
        do: [{ show: "duck" }, { hl: "duck" }] },
    ],
    explain: [
      "<b>네 가지 원칙</b>: (1) <b>캡슐화</b> — 데이터와 그것을 다루는 메서드를 한 객체에 묶고, 내부 상태는 숨긴 채 정해진 메서드로만 바꾸게 해 '항상 올바른 상태'(불변식)를 지켜요(6-6). (2) <b>추상화</b> — 사용자에게 필요한 인터페이스만 노출하고 구현 세부를 감춰요. 호출자는 storage.save(file)만 알면 되고 S3인지 로컬 디스크인지 몰라도 돼요. (3) <b>상속</b> — 기존 클래스의 기능을 물려받아 재사용하고 확장해요(6-5). (4) <b>다형성</b> — 같은 인터페이스(메서드 이름)를 여러 타입이 각자 방식으로 구현해서, 호출하는 코드는 타입을 몰라도 돼요 — for shape in shapes: shape.area(). 이 원칙들은 결국 '<b>변경의 영향을 좁히는</b>' 도구예요: 내부를 바꿔도 바깥이 깨지지 않게.",
      "<b>파이썬식 다형성 — 덕 타이핑</b>: '오리처럼 걷고 꽥꽥거리면 오리다' — 파이썬은 객체의 <b>타입이 아니라 필요한 메서드를 가졌는지</b>로 판단해요. 파일을 받는 함수는 진짜 파일이 아니어도 read()만 있으면(io.StringIO, 업로드 파일, S3 스트림) 동작하고, for 문은 __iter__만 있으면 어떤 객체든 순회해요(4-7). 그래서 isinstance로 타입을 일일이 검사하기보다 그냥 호출하고(EAFP, 3-4) 필요한 동작을 문서화해요. 인터페이스를 명시하고 싶으면 (1) <b>typing.Protocol</b>(10장 — 구조적 타이핑, 상속 없이 '이 메서드를 가진 것'을 타입으로 표현, 정적 검사기가 확인), (2) <b>abc.ABC + @abstractmethod</b>(명시적 상속 계약 — 구현 안 하면 인스턴스 생성 시 TypeError)를 써요.",
      "<b>설계 원칙</b>: <b>조합(composition) > 상속</b> — '~이다(is-a)' 관계가 명확할 때만 상속하고, '~을 가진다(has-a)'면 다른 객체를 속성으로 가져요(OrderService가 PaymentGateway를 가짐). 깊은 상속 계층은 부모 변경이 자식 전체를 흔드는 취약한 구조가 돼요. <b>SOLID</b>: 단일 책임(클래스는 한 가지 이유로만 변경), 개방-폐쇄(확장엔 열고 수정엔 닫기 — 새 결제 수단 추가 시 기존 코드 수정 없이), 리스코프 치환(자식은 부모 자리에 그대로 들어갈 수 있어야), 인터페이스 분리(작은 인터페이스), 의존성 역전(구체 클래스가 아니라 추상에 의존 — 생성자로 주입받아 테스트 시 가짜로 교체). 원칙은 도구일 뿐이니 작은 코드에 과한 추상화(인터페이스·팩토리 남발)는 오히려 읽기 어렵게 만들어요 — '<b>지금 필요한 만큼</b>' 설계하세요.",
    ],
    points: [
      "<b>캡슐화 · 추상화 · 상속 · 다형성</b> = 변경의 영향을 좁히는 도구",
      "<b>덕 타이핑</b>: 타입이 아니라 '할 수 있는 일'로 판단",
      "인터페이스 명시: <b>typing.Protocol</b>(구조적) · <b>abc.ABC</b>(명시적)",
      "<b>조합 > 상속</b>: is-a일 때만 상속, has-a는 속성으로",
      "<b>SOLID</b>, 의존성 주입으로 테스트 쉽게, 과한 추상화 금지",
    ],
    practice: [
      { tag: "Django", text: "결제 수단별로 if method == 'card': … elif 'bank': …가 여러 곳에 퍼져 있다면, 같은 charge(order) 메서드를 가진 CardGateway·BankGateway 클래스를 만들고 GATEWAYS[method].charge(order)로 호출하세요. 새 수단을 추가할 때 기존 코드를 고치지 않아도 돼요(다형성 + 개방-폐쇄)." },
      { tag: "AWS", text: "class ReportService: def __init__(self, storage): self.storage = storage 처럼 저장소를 생성자로 주입받으면, 운영에선 S3Storage(boto3), 테스트에선 InMemoryStorage를 넣을 수 있어요. 테스트가 AWS 없이 빠르게 돌아요(의존성 역전)." },
    ],
    tables: [{
      title: "OOP 4원칙",
      head: ["원칙", "의미", "파이썬 도구"],
      rows: [
        ["캡슐화", "내부 상태 숨기고 메서드로 보호", "_이름 · property"],
        ["추상화", "필요한 인터페이스만 노출", "ABC · Protocol"],
        ["상속", "기능을 물려받아 확장", "class B(A) · super()"],
        ["다형성", "같은 호출, 타입별 동작", "덕 타이핑 · 메서드 오버라이드"],
      ],
    }],
    terms: [
      ["캡슐화", "데이터와 메서드를 묶고 내부를 숨기는 원칙"],
      ["다형성", "같은 인터페이스가 타입마다 다르게 동작하는 성질"],
      ["덕 타이핑", "타입 대신 필요한 메서드 보유 여부로 판단하는 방식"],
      ["조합", "다른 객체를 속성으로 가져 기능을 구성하는 방식"],
      ["SOLID", "객체 지향 설계의 다섯 가지 원칙"],
    ],
  },

  /* ---------- 6-3 클래스 ---------- */
  {
    id: "classes", file: "ch6/03-classes.html",
    title: "클래스와 인스턴스",
    summary: "class는 객체를 만드는 설계도이고, 호출하면 인스턴스가 생긴다. __init__에서 self에 인스턴스 속성을 설정하고, 클래스 본문의 변수는 모든 인스턴스가 공유하는 클래스 속성이다. 데이터 중심 클래스는 @dataclass로 보일러플레이트를 줄인다",
    analogy: {
      icon: "🍪", title: "쿠키 틀과 쿠키",
      text: [
        "<b>클래스</b>는 쿠키 틀, <b>인스턴스</b>는 그 틀로 찍어 낸 쿠키예요. 틀 하나로 쿠키를 몇 개든 만들 수 있어요.",
        "쿠키마다 <b>토핑(인스턴스 속성)</b>은 따로지만, '틀 모양'(클래스 속성)은 모두 같아요.",
      ],
    },
    scene: {
      nodes: [
        { id: "cls", kind: "box", label: "class Order: (설계도)", x: 20, y: 120, w: 220, h: 56, color: "blue" },
        { id: "i1", kind: "box", label: "o1: id=1, total=3000", x: 320, y: 50, w: 240, h: 44, color: "green" },
        { id: "i2", kind: "box", label: "o2: id=2, total=5000", x: 320, y: 125, w: 240, h: 44, color: "green", hidden: true },
        { id: "init", kind: "box", label: "__init__(self, id, total)", x: 20, y: 220, w: 300, h: 44, color: "orange", hidden: true },
        { id: "cattr", kind: "box", label: "클래스 속성 TAX = 0.1 (공유)", x: 340, y: 220, w: 430, h: 44, color: "purple", hidden: true },
        { id: "self", kind: "box", label: "self = 이 인스턴스", x: 600, y: 50, w: 170, h: 44, color: "red", hidden: true },
        { id: "dc", kind: "box", label: "@dataclass: __init__ · __repr__ · __eq__ 자동", x: 20, y: 280, w: 750, h: 38, color: "blue", hidden: true },
      ],
      links: [{ from: "cls", to: "i1" }, { id: "l2", from: "cls", to: "i2", hidden: true }],
    },
    steps: [
      { title: "인스턴스 생성", text: "<b>Order(1, 3000)</b>처럼 클래스를 호출하면 새 <b>인스턴스</b>가 만들어져요.",
        do: [{ move: { path: "cls i1", label: "Order(1, 3000)", color: "green" } }] },
      { title: "__init__", text: "<b>__init__</b>이 새 인스턴스를 받아 <b>self.id = id</b>처럼 인스턴스 속성을 설정해요(생성자 역할).",
        do: [{ show: "init" }, { hl: "init i1" }] },
      { title: "self", text: "메서드의 첫 인자 <b>self</b>는 '<b>호출된 그 인스턴스</b>'예요. o1.total_with_tax()는 Order.total_with_tax(o1)과 같아요.",
        do: [{ show: "self i2 l2" }, { hl: "self i1 i2" }] },
      { title: "클래스 속성", text: "클래스 본문의 변수는 <b>모든 인스턴스가 공유</b>해요. 가변 객체를 클래스 속성으로 두면 공유 버그가 나요.",
        do: [{ show: "cattr" }, { hl: "cattr" }] },
      { title: "dataclass", text: "데이터를 담는 클래스는 <b>@dataclass</b>로 __init__·__repr__·__eq__를 자동 생성해요.",
        do: [{ show: "dc" }, { hl: "dc" }] },
    ],
    explain: [
      "<b>클래스와 인스턴스</b>: class Order: 로 정의한 <b>클래스</b>는 그 자체로 객체이자 '인스턴스를 만드는 공장'이에요. Order(1, 3000)처럼 호출하면 (1) __new__가 빈 인스턴스를 만들고, (2) <b>__init__(self, id, total)</b>이 그 인스턴스(self)에 속성을 채워요 — __init__은 아무것도 반환하지 않아요(None). 인스턴스 속성은 self.id = id처럼 <b>self에 대입</b>해 만들고, 각 인스턴스가 따로 가져요(o1.__dict__에 저장). 모든 속성은 __init__에서 한 번은 정의해 두는 게 좋아요(나중에 다른 메서드에서 갑자기 생기면 추적이 어려움). 이름 규칙: 클래스는 PascalCase(1-2), isinstance(o1, Order)로 타입 확인, type(o1)은 Order.",
      "<b>self와 속성 조회</b>: 메서드는 클래스 안에 정의한 함수이고, 첫 매개변수 <b>self</b>로 호출된 인스턴스를 받아요(이름은 관례지만 반드시 self로). o1.pay()는 실제로 Order.pay(o1)로 호출돼요. 속성을 읽을 때는 <b>인스턴스 → 클래스 → 부모 클래스</b> 순서로 찾아요(6-5 MRO). 그래서 클래스 본문에 둔 <b>클래스 속성</b>(TAX = 0.1, 기본값, 상수)은 모든 인스턴스가 공유하고, self.TAX로 읽을 수 있어요. 하지만 self.TAX = 0.2처럼 <b>인스턴스에 대입하면</b> 그 인스턴스에만 새 속성이 생겨 클래스 속성을 가려요. 함정: 클래스 속성으로 가변 객체를 두면(items = []) 모든 인스턴스가 같은 리스트를 공유해 한 주문의 항목이 다른 주문에 섞여요 → __init__에서 self.items = []로 만들어요.",
      "<b>dataclass</b>: 데이터를 담는 클래스는 __init__, __repr__, __eq__를 매번 손으로 쓰기 번거로워요. <b>@dataclasses.dataclass</b>와 타입 힌트로 필드를 선언하면 자동 생성돼요: @dataclass class Order: id: int; total: Decimal; items: list[Item] = field(default_factory=list)(가변 기본값은 default_factory). 옵션: <b>frozen=True</b>(불변 + 해시 가능 — dict 키로 사용), order=True(비교 연산), <b>slots=True</b>(3.10+, 메모리 절약·오타 속성 방지), kw_only=True. __post_init__에서 검증·파생 필드 계산, dataclasses.asdict로 딕셔너리 변환, replace로 바뀐 사본. 외부 입력을 검증·변환해야 하면 <b>Pydantic</b>(10장), 단순 불변 레코드면 NamedTuple(4-2)도 좋아요. 클래스는 빈 상태로 시작해 필요한 동작이 생길 때 메서드를 추가해 키워 가요.",
    ],
    points: [
      "<b>클래스</b> = 설계도 · 공장, 호출하면 <b>인스턴스</b>",
      "<b>__init__(self, …)</b>에서 <b>self.x = …</b>로 인스턴스 속성, 반환값 없음",
      "<b>self</b> = 호출된 인스턴스, o.m() == Class.m(o)",
      "<b>클래스 속성은 공유</b>, 가변 객체를 클래스 속성으로 두지 않기",
      "<b>@dataclass</b>: 필드 선언 → __init__ · __repr__ · __eq__ 자동, frozen · slots · default_factory",
    ],
    practice: [
      { tag: "Django", text: "Django 모델 클래스의 필드(name = models.CharField())는 클래스 속성처럼 보이지만, 메타클래스가 이를 읽어 DB 컬럼과 인스턴스 속성으로 바꿔요. 그래서 모델에선 __init__을 오버라이드하지 말고, 생성 로직은 클래스 메서드(Order.create(...))나 매니저 메서드로 만드세요." },
      { tag: "React", text: "API 응답을 딕셔너리로 계속 넘기는 대신 @dataclass(frozen=True) class UserDTO: id: int; name: str로 변환하면, React의 TypeScript 타입처럼 필드 오타를 IDE와 타입 검사기가 잡아 줘요." },
    ],
    tables: [{
      title: "속성 종류",
      head: ["종류", "정의 위치", "공유"],
      rows: [
        ["인스턴스 속성", "__init__의 self.x = …", "인스턴스마다 따로"],
        ["클래스 속성", "클래스 본문 x = …", "모든 인스턴스 공유"],
        ["dataclass 필드", "x: int = 0 (타입 힌트)", "인스턴스 속성으로 생성"],
      ],
    }],
    terms: [
      ["클래스", "객체의 속성과 동작을 정의한 설계도"],
      ["인스턴스", "클래스로부터 만들어진 개별 객체"],
      ["self", "메서드가 호출된 인스턴스를 가리키는 첫 매개변수"],
      ["클래스 속성", "클래스에 정의되어 모든 인스턴스가 공유하는 속성"],
      ["dataclass", "필드 선언으로 특수 메서드를 자동 생성하는 데코레이터"],
    ],
  },

  /* ---------- 6-4 메서드와 던더 메서드 ---------- */
  {
    id: "dunder", file: "ch6/04-dunder.html",
    title: "메서드와 던더 메서드",
    summary: "메서드에는 인스턴스 메서드, @classmethod(대체 생성자), @staticmethod, @property(계산된 속성)가 있다. __repr__·__str__·__eq__·__len__·__iter__ 같은 던더(특수) 메서드를 구현하면 내 객체가 print·==·len·for·+ 같은 내장 문법과 자연스럽게 동작한다",
    analogy: {
      icon: "🔌", title: "표준 콘센트 규격",
      text: [
        "가전제품이 <b>표준 플러그 모양</b>만 맞추면 어느 콘센트에나 꽂혀요. 던더 메서드는 파이썬의 <b>표준 플러그 규격</b>이에요.",
        "__len__ 플러그를 달면 len()에, __iter__를 달면 for 문에, __add__를 달면 + 기호에 <b>그대로 꽂혀</b> 동작해요.",
      ],
    },
    scene: {
      nodes: [
        { id: "obj", kind: "box", label: "Cart 객체", x: 300, y: 140, w: 200, h: 50, color: "blue" },
        { id: "len", kind: "box", label: "len(cart) → __len__", x: 20, y: 30, w: 240, h: 44, color: "green" },
        { id: "it", kind: "box", label: "for x in cart → __iter__", x: 280, y: 30, w: 240, h: 44, color: "green" },
        { id: "eq", kind: "box", label: "a == b → __eq__", x: 540, y: 30, w: 230, h: 44, color: "green" },
        { id: "repr", kind: "box", label: "repr · print → __repr__ · __str__", x: 20, y: 245, w: 370, h: 44, color: "orange", hidden: true },
        { id: "add", kind: "box", label: "a + b → __add__", x: 410, y: 245, w: 360, h: 44, color: "purple", hidden: true },
        { id: "kinds", kind: "box", label: "@classmethod · @staticmethod · @property", x: 20, y: 300, w: 750, h: 22, color: "red", hidden: true },
      ],
      links: [{ from: "len", to: "obj" }, { from: "it", to: "obj" }, { from: "eq", to: "obj" }, { id: "l1", from: "repr", to: "obj", hidden: true }, { id: "l2", from: "add", to: "obj", hidden: true }],
    },
    steps: [
      { title: "메서드 종류", text: "<b>인스턴스 메서드</b>(self), <b>@classmethod</b>(cls — 대체 생성자), <b>@staticmethod</b>(둘 다 없음), <b>@property</b>(속성처럼 읽는 메서드).",
        do: [{ show: "kinds" }, { hl: "kinds" }] },
      { title: "던더 메서드", text: "<b>__이름__</b> 형태의 특수 메서드는 파이썬이 <b>내장 문법</b>을 실행할 때 대신 불러요. len(x)는 x.__len__().",
        do: [{ move: { path: "len obj", label: "__len__", color: "green" } }] },
      { title: "컨테이너처럼", text: "<b>__len__·__iter__·__getitem__·__contains__</b>를 구현하면 len·for·인덱싱·in이 동작해요.",
        do: [{ hl: "len it" }] },
      { title: "표현과 비교", text: "<b>__repr__</b>(개발자용 표현)은 꼭 구현하고, <b>__eq__·__hash__·__lt__</b>로 비교·정렬을 정의해요.",
        do: [{ show: "repr l1" }, { hl: "repr eq" }] },
      { title: "연산자", text: "<b>__add__·__mul__·__matmul__</b>로 연산자를 오버로딩해요. 지원하지 않는 타입엔 <b>NotImplemented</b>를 반환해요.",
        do: [{ show: "add l2" }, { hl: "add" }] },
    ],
    explain: [
      "<b>메서드의 종류</b>: (1) <b>인스턴스 메서드</b> — 첫 인자 self, 인스턴스 상태를 읽고 바꿈(대부분). (2) <b>@classmethod</b> — 첫 인자 <b>cls</b>(클래스 자체), 주로 <b>대체 생성자</b>: Order.from_dict(data), datetime.fromisoformat(s) — cls(...)로 만들어 하위 클래스에서 호출하면 하위 클래스 인스턴스가 나와요. (3) <b>@staticmethod</b> — self·cls 없음, 클래스와 관련 있지만 상태가 필요 없는 헬퍼(모듈 함수로 빼도 무방). (4) <b>@property</b> — 메서드를 <b>속성처럼</b> 읽게 해요: @property def total(self): return sum(i.price for i in self.items) → order.total(괄호 없이). @total.setter로 대입 시 검증도 가능(6-6). 계산 비용이 크고 값이 변하지 않으면 <b>@functools.cached_property</b>로 첫 접근 때 한 번만 계산해요.",
      "<b>던더(특수) 메서드</b>: double underscore의 줄임말로, 파이썬이 내장 문법을 실행할 때 <b>약속된 이름의 메서드</b>를 대신 호출해요(파이썬 데이터 모델). 표현 — <b>__repr__</b>(repr(), 디버거·로그·REPL — 'Order(id=1, total=3000)'처럼 개발자가 알아볼 수 있게, 가능하면 다시 만들 수 있는 코드 모양), __str__(str()·print() — 사용자용, 없으면 __repr__ 사용). 비교 — <b>__eq__</b>(==, 기본은 is와 같음), __lt__ 등(정렬 — functools.total_ordering으로 하나만 정의해도 나머지 생성), <b>__hash__</b>(__eq__을 정의하면 해시가 None이 되어 dict 키 불가 — 불변 객체면 함께 정의). 컨테이너 — <b>__len__</b>, <b>__getitem__</b>(인덱싱·슬라이싱), __setitem__, <b>__contains__</b>(in), <b>__iter__</b>(for — 4-7). 진리값 — __bool__. 호출 — __call__(인스턴스를 함수처럼). 컨텍스트 — __enter__/__exit__(3-6).",
      "<b>연산자 오버로딩과 원칙</b>: <b>__add__</b>(+), __sub__, __mul__, __truediv__, <b>__matmul__</b>(@ — 1-4), __radd__(왼쪽 피연산자가 지원 못 할 때 오른쪽이 처리 — sum()이 0 + obj를 하므로 필요), __iadd__(+=). 모르는 타입을 받으면 예외 대신 <b>return NotImplemented</b>를 반환해야 파이썬이 상대편 메서드를 시도해요. 예: Money(1000, 'JPY') + Money(500, 'JPY') — 통화가 다르면 ValueError. 원칙: (1) 던더는 <b>내장 동작과 같은 의미</b>일 때만 구현해요(+가 저장을 하면 안 됨), (2) 던더를 직접 호출하지 말고(x.__len__()) 내장 함수를 써요(len(x)), (3) 내 이름으로 새 던더(__myname__)를 만들지 않아요(파이썬 예약), (4) 대부분은 <b>@dataclass</b>(__init__·__repr__·__eq__)나 collections.abc 상속(Sequence를 상속하고 __getitem__·__len__만 구현하면 나머지 자동)으로 해결돼요.",
    ],
    points: [
      "<b>인스턴스(self) · @classmethod(cls, 대체 생성자) · @staticmethod</b>",
      "<b>@property</b>: 계산된 속성 · setter 검증, <b>cached_property</b>",
      "던더 = 내장 문법의 훅: <b>__repr__ · __eq__ · __hash__ · __len__ · __iter__ · __getitem__</b>",
      "<b>__repr__은 꼭</b>, __eq__ 정의 시 __hash__ 함께 고려",
      "연산자 <b>__add__ · __radd__</b>, 모르는 타입엔 <b>NotImplemented</b>, 같은 의미일 때만",
    ],
    practice: [
      { tag: "Django", text: "Django 모델에 def __str__(self): return f'{self.order_no} ({self.customer})'를 정의하면 admin 목록·셀렉트 박스·셸 출력이 'Order object (1)' 대신 읽을 수 있게 바뀌어요. 자주 쓰는 계산값은 @property로 만들어 템플릿에서 {{ order.total }}처럼 써요." },
      { tag: "실무", text: "로그에 객체를 찍을 때 __repr__이 없으면 <app.Order object at 0x7f…>만 남아 장애 분석이 어려워요. 주요 도메인 클래스에는 식별자와 핵심 상태가 보이는 __repr__을 꼭 정의하세요(비밀번호·토큰은 제외)." },
    ],
    tables: [{
      title: "던더 메서드와 내장 문법",
      head: ["문법", "호출되는 메서드"],
      rows: [
        ["repr(x) · print(x)", "__repr__ · __str__"],
        ["x == y · x < y", "__eq__ · __lt__"],
        ["len(x) · bool(x)", "__len__ · __bool__"],
        ["x[i] · v in x · for v in x", "__getitem__ · __contains__ · __iter__"],
        ["x + y · x @ y", "__add__ · __matmul__"],
        ["with x · x()", "__enter__/__exit__ · __call__"],
      ],
    }],
    terms: [
      ["던더 메서드", "__이름__ 형태로 내장 문법과 연결되는 특수 메서드"],
      ["classmethod", "클래스를 첫 인자로 받는 메서드 (대체 생성자)"],
      ["property", "메서드를 속성처럼 읽고 쓰게 하는 데코레이터"],
      ["__repr__", "개발자용 객체 문자열 표현을 정의하는 메서드"],
      ["NotImplemented", "연산을 지원하지 않음을 알려 상대 메서드를 시도하게 하는 값"],
    ],
  },

  /* ---------- 6-5 상속 ---------- */
  {
    id: "inheritance", file: "ch6/05-inheritance.html",
    title: "상속",
    summary: "class Child(Parent)는 부모의 속성과 메서드를 물려받고, 같은 이름으로 정의하면 오버라이드된다. super()로 부모 구현을 호출하며, 다중 상속은 MRO(C3 선형화) 순서로 메서드를 찾는다. 추상 기본 클래스와 믹스인을 활용하되 깊은 상속보다 조합을 우선한다",
    analogy: {
      icon: "👨‍👧", title: "가업을 물려받기",
      text: [
        "자식은 부모의 <b>가게와 레시피</b>를 물려받아 그대로 쓰거나, 일부 메뉴를 <b>자기 방식으로 바꿔요</b>(오버라이드).",
        "바꾸면서도 '<b>기본 육수는 아버지 방식대로</b>'처럼 부모 방법을 불러 쓰는 게 super()예요.",
      ],
    },
    scene: {
      nodes: [
        { id: "base", kind: "box", label: "Notifier: send() · format()", x: 260, y: 20, w: 280, h: 50, color: "blue" },
        { id: "mail", kind: "box", label: "EmailNotifier", x: 60, y: 130, w: 220, h: 50, color: "green" },
        { id: "slack", kind: "box", label: "SlackNotifier", x: 520, y: 130, w: 220, h: 50, color: "green", hidden: true },
        { id: "ov", kind: "box", label: "send() 오버라이드", x: 60, y: 210, w: 220, h: 40, color: "orange", hidden: true },
        { id: "sup", kind: "box", label: "super().format() 호출", x: 300, y: 210, w: 200, h: 40, color: "purple", hidden: true },
        { id: "mro", kind: "box", label: "MRO: Email → Notifier → object", x: 520, y: 210, w: 250, h: 40, color: "red", hidden: true },
        { id: "abc", kind: "box", label: "ABC · @abstractmethod · 믹스인 · 조합 우선", x: 20, y: 275, w: 750, h: 40, color: "blue", hidden: true },
      ],
      links: [{ from: "base", to: "mail" }, { id: "ls", from: "base", to: "slack", hidden: true }],
    },
    steps: [
      { title: "물려받기", text: "<b>class EmailNotifier(Notifier)</b>는 부모의 메서드를 그대로 물려받아요. 공통 코드를 한곳에 둬요.",
        do: [{ move: { path: "base mail", label: "상속", color: "blue" } }] },
      { title: "오버라이드", text: "자식에서 <b>같은 이름</b>의 메서드를 정의하면 부모 것을 <b>대체</b>해요. 형제 클래스는 각자 다르게 구현해요.",
        do: [{ show: "slack ls ov" }, { hl: "ov slack" }] },
      { title: "super()", text: "<b>super().format()</b>으로 부모 구현을 불러 확장해요. __init__에서도 <b>super().__init__()</b>을 잊지 마세요.",
        do: [{ show: "sup" }, { hl: "sup" }] },
      { title: "MRO", text: "메서드는 <b>MRO</b> 순서(자식 → 부모 → … → object)로 찾아요. 다중 상속도 이 순서로 정리돼요.",
        do: [{ show: "mro" }, { hl: "mro" }] },
      { title: "추상과 조합", text: "<b>ABC</b>로 '반드시 구현할 메서드'를 강제하고, 작은 기능은 <b>믹스인</b>으로. 깊은 상속보다 <b>조합</b>을 먼저 고려해요.",
        do: [{ show: "abc" }, { hl: "abc" }] },
    ],
    explain: [
      "<b>상속과 오버라이드</b>: class Child(Parent): 로 정의하면 Child는 Parent의 모든 속성·메서드를 물려받아요. 모든 클래스는 결국 <b>object</b>를 상속해요. 자식에서 같은 이름의 메서드를 정의하면 <b>오버라이드</b>(대체)되고, 새 메서드를 추가해 <b>확장</b>할 수 있어요. 호출하는 쪽은 부모 타입으로 다루면서 실제 객체에 맞는 메서드가 실행돼요 — 다형성(6-2). isinstance(obj, Parent)는 자식 인스턴스에도 True, issubclass(Child, Parent)로 관계를 확인해요. 상속은 '<b>is-a</b>' 관계가 명확할 때만 — EmailNotifier는 Notifier다(O), Order는 list다(X — 리스트를 가진다). 리스코프 치환: 자식은 부모가 쓰이던 모든 곳에서 문제없이 동작해야 해요(부모보다 더 까다로운 조건을 요구하거나 예외를 새로 던지면 안 됨).",
      "<b>super()와 MRO</b>: <b>super()</b>는 '<b>MRO상 다음 클래스</b>'의 메서드를 호출해요. 자식 __init__에서 <b>super().__init__(…)</b>을 호출하지 않으면 부모가 설정하는 속성이 만들어지지 않아 AttributeError가 나는 흔한 실수가 생겨요. 메서드 확장: def format(self, msg): base = super().format(msg); return f'[메일] {base}'. <b>MRO(Method Resolution Order)</b>는 속성을 찾는 클래스 순서로, Child.__mro__ 또는 Child.mro()로 볼 수 있어요. <b>다중 상속</b> class C(A, B)에서는 <b>C3 선형화</b>로 '자식이 부모보다 먼저, 선언 순서(A가 B보다 먼저) 유지' 규칙의 순서를 만들어 다이아몬드 상속에서도 공통 부모가 한 번만 호출되게 해요 — 그래서 협력적 다중 상속에선 모든 클래스가 super()를 일관되게 써야 해요.",
      "<b>ABC·믹스인·조합</b>: <b>추상 기본 클래스</b>: from abc import ABC, abstractmethod / class Notifier(ABC): @abstractmethod def send(self, msg): … — 추상 메서드를 구현하지 않은 하위 클래스는 인스턴스화할 때 TypeError가 나서 '계약'을 강제해요. collections.abc의 Sequence·Mapping·Iterable을 상속하면 몇 개 메서드만 구현해도 나머지가 자동으로 생겨요. <b>믹스인(Mixin)</b>은 단독으로 쓰지 않고 작은 기능 하나를 섞어 넣는 클래스예요(Django의 LoginRequiredMixin, TimestampMixin) — 보통 왼쪽에 둬요. 주의: 상속 계층이 3단계를 넘거나 '코드 재사용만을 위한 상속'이 되면 부모 변경이 예측 못 한 곳을 깨뜨려요. 이럴 땐 <b>조합</b> — 기능을 가진 객체를 속성으로 받아 위임 — 이 더 유연하고 테스트하기 쉬워요. 내장 타입(dict, list)을 직접 상속하면 일부 메서드가 오버라이드를 무시하니 collections.UserDict나 abc를 써요.",
    ],
    points: [
      "<b>class Child(Parent)</b>: 물려받기 · <b>오버라이드</b> · 확장, 모든 클래스는 object",
      "상속은 <b>is-a</b>일 때만, 자식은 부모 자리에 그대로 (리스코프)",
      "<b>super()</b> = MRO상 다음 클래스, <b>super().__init__()</b> 잊지 않기",
      "<b>MRO · C3 선형화</b>: Class.__mro__, 다중 상속은 협력적 super",
      "<b>ABC + @abstractmethod</b>(계약 강제) · <b>믹스인</b> · 깊은 상속보다 <b>조합</b>",
    ],
    practice: [
      { tag: "Django", text: "클래스 기반 뷰는 class OrderListView(LoginRequiredMixin, PermissionRequiredMixin, ListView)처럼 믹스인을 왼쪽에, 기본 뷰를 오른쪽 끝에 둬요. MRO 순서대로 dispatch가 실행되므로 순서를 바꾸면 인증 검사가 건너뛰어질 수 있어요." },
      { tag: "Django", text: "모든 모델에 created_at·updated_at이 필요하면 class TimeStampedModel(models.Model): … class Meta: abstract = True 추상 모델을 만들어 상속하세요. 추상 모델은 자체 테이블 없이 필드만 자식 테이블에 들어가요." },
    ],
    tables: [{
      title: "상속 관련 도구",
      head: ["도구", "역할"],
      rows: [
        ["super()", "MRO상 다음 클래스의 메서드 호출"],
        ["Class.__mro__", "메서드 탐색 순서 확인"],
        ["ABC · @abstractmethod", "하위 클래스에 구현 강제"],
        ["믹스인", "작은 기능을 섞어 넣는 보조 클래스"],
        ["isinstance · issubclass", "인스턴스 · 상속 관계 확인"],
      ],
    }],
    terms: [
      ["상속", "부모 클래스의 속성·메서드를 물려받는 것"],
      ["오버라이드", "부모 메서드를 같은 이름으로 다시 정의하는 것"],
      ["super()", "MRO상 다음 클래스의 메서드를 호출하는 내장 함수"],
      ["MRO", "속성·메서드를 찾는 클래스 순서"],
      ["믹스인", "단독으로 쓰지 않고 기능을 섞어 넣는 클래스"],
    ],
  },

  /* ---------- 6-6 캡슐화 ---------- */
  {
    id: "encapsulation", file: "ch6/06-encapsulation.html",
    title: "캡슐화",
    summary: "파이썬에는 private 키워드가 없고, _이름은 '내부용' 관례, __이름은 이름 맹글링으로 하위 클래스와의 충돌을 피한다. 속성 접근을 제어할 땐 getter/setter 대신 @property를 쓰고, 객체가 항상 올바른 상태(불변식)를 유지하도록 메서드로만 상태를 바꾸게 한다",
    analogy: {
      icon: "🏦", title: "은행 창구",
      text: [
        "은행 금고(<b>내부 상태</b>)에 손님이 직접 들어가 돈을 꺼내지 않아요. <b>창구(메서드)</b>에 요청하면 직원이 잔액을 확인하고 처리해요.",
        "파이썬의 금고는 잠겨 있지 않고 '<b>직원 전용</b>' 표지판(_)만 붙어 있어요. 어른끼리의 약속을 믿는 거예요.",
      ],
    },
    scene: {
      nodes: [
        { id: "user", kind: "box", label: "호출자", x: 20, y: 130, w: 140, h: 50, color: "blue" },
        { id: "api", kind: "box", label: "deposit() · withdraw() · balance", x: 220, y: 130, w: 300, h: 50, color: "green" },
        { id: "inner", kind: "box", label: "_balance (내부 상태)", x: 580, y: 130, w: 190, h: 50, color: "orange" },
        { id: "rule", kind: "box", label: "불변식: 잔액 ≥ 0 검사", x: 220, y: 40, w: 300, h: 44, color: "red", hidden: true },
        { id: "conv", kind: "box", label: "_이름 = 내부용 관례", x: 20, y: 225, w: 240, h: 44, color: "orange", hidden: true },
        { id: "mangle", kind: "box", label: "__이름 → _Class__이름", x: 280, y: 225, w: 240, h: 44, color: "purple", hidden: true },
        { id: "prop", kind: "box", label: "@property · setter", x: 540, y: 225, w: 230, h: 44, color: "blue", hidden: true },
      ],
      links: [{ from: "user", to: "api" }, { from: "api", to: "inner" }, { id: "lr", from: "api", to: "rule", hidden: true }],
    },
    steps: [
      { title: "메서드로만 변경", text: "호출자는 <b>공개 메서드</b>로 요청하고, 내부 상태 <b>_balance</b>는 객체가 직접 관리해요.",
        do: [{ move: { path: "user api inner", label: "withdraw(500)", color: "green" } }] },
      { title: "불변식 보호", text: "메서드 안에서 '<b>잔액은 0 이상</b>' 같은 규칙을 검사해요. 아무 데서나 대입하면 이 규칙이 깨져요.",
        do: [{ show: "rule lr" }, { hl: "rule" }] },
      { title: "_ 관례", text: "<b>_이름</b>은 '내부용이니 쓰지 마세요'라는 <b>약속</b>이에요. 접근은 막지 않아요.",
        do: [{ show: "conv" }, { hl: "conv inner" }] },
      { title: "__ 맹글링", text: "<b>__이름</b>은 <b>_클래스명__이름</b>으로 바뀌어 하위 클래스의 같은 이름과 충돌하지 않게 해요. 보안 기능은 아니에요.",
        do: [{ show: "mangle" }, { hl: "mangle" }] },
      { title: "property", text: "getter/setter 메서드 대신 <b>@property</b>로 속성처럼 읽고, <b>setter</b>에서 값을 검증해요.",
        do: [{ show: "prop" }, { hl: "prop" }] },
    ],
    explain: [
      "<b>파이썬의 접근 제어</b>: Java의 private/protected 같은 강제 접근 제어가 없어요. 대신 '<b>우리는 모두 성인이다(We are all consenting adults)</b>'라는 철학으로 <b>이름 관례</b>를 써요. <b>_이름</b>(앞밑줄 하나) — '내부 구현이라 바뀔 수 있으니 바깥에서 쓰지 마세요'라는 신호. 접근은 가능하지만 린터·IDE가 경고하고, from module import *에서 제외돼요. 공개 API(밑줄 없음)만 문서화하고 하위 호환성을 지키면 되니 내부는 자유롭게 바꿀 수 있어요. <b>__이름</b>(앞밑줄 둘, 뒤는 없음) — <b>이름 맹글링</b>: 클래스 안에서 __balance는 _Account__balance로 바뀌어 저장돼요. 목적은 숨김이 아니라 <b>하위 클래스가 같은 이름을 써도 충돌하지 않게</b> 하는 것 — 여전히 obj._Account__balance로 접근할 수 있어 보안 수단이 아니에요. 대부분은 _ 하나로 충분해요. __이름__(앞뒤 둘)은 던더(6-4)로 다른 의미예요.",
      "<b>property로 접근 제어</b>: Java식 get_balance()/set_balance() 메서드를 미리 만들 필요가 없어요. 처음엔 <b>공개 속성</b>(self.balance)으로 시작하고, 나중에 검증이나 계산이 필요해지면 <b>@property</b>로 바꿔도 호출부(account.balance)는 그대로예요. @property def balance(self): return self._balance — 읽기 전용(setter 없으면 대입 시 AttributeError). @balance.setter def balance(self, value): if value < 0: raise ValueError('잔액은 0 이상'); self._balance = value — 대입 시 검증. 계산된 속성(full_name, total), 지연 로딩(cached_property), 단위 변환에도 써요. 더 강한 불변성이 필요하면 @dataclass(frozen=True), __slots__(정의되지 않은 속성 추가 차단, 메모리 절약), 또는 상태를 바꾸는 대신 새 객체를 반환하는 방식(dataclasses.replace)을 써요.",
      "<b>캡슐화의 진짜 목적 — 불변식</b>: 캡슐화의 핵심은 숨기기가 아니라 <b>객체가 항상 올바른 상태</b>(불변식, invariant)를 유지하게 하는 거예요. 예: 주문의 total은 항상 items의 합이어야 하고, 결제된 주문엔 항목을 추가할 수 없어야 해요. 바깥에서 order.items.append(x)나 order.status = 'paid'를 직접 하면 이 규칙이 깨져요 → order.add_item(x), order.mark_paid() 같은 <b>의도를 드러내는 메서드</b>로만 바꾸게 하고, 그 안에서 규칙을 검사해요('묻지 말고 시켜라 — Tell, Don't Ask'). 내부 리스트를 그대로 돌려주면 바깥에서 수정할 수 있으니 tuple(self._items)나 사본을 반환해요. 장점: 규칙이 한곳에 모여 버그가 줄고, 내부 구현(리스트 → 딕셔너리)을 바꿔도 호출부가 깨지지 않아요.",
    ],
    points: [
      "강제 private 없음 — <b>'모두 성인' 철학</b>, 이름 관례",
      "<b>_이름</b> = 내부용 신호 (접근은 가능)",
      "<b>__이름</b> = 이름 맹글링 → _Class__이름, 하위 클래스 충돌 방지 (보안 아님)",
      "getter/setter 대신 <b>@property</b> + setter 검증, 공개 속성으로 시작",
      "목적은 <b>불변식 유지</b>: 의도를 드러내는 메서드로만 상태 변경, 내부 컬렉션은 사본 반환",
    ],
    practice: [
      { tag: "Django", text: "order.status = 'shipped'; order.save()가 뷰·관리 명령·Celery 작업에 흩어져 있으면 '결제 전 배송' 같은 잘못된 전이를 막을 수 없어요. 모델에 def ship(self): if self.status != Status.PAID: raise InvalidTransition; self.status = Status.SHIPPED 메서드를 만들고 모든 곳이 이걸 쓰게 하세요(django-fsm 같은 상태 머신 패키지도 있어요)." },
      { tag: "React", text: "React에서 state를 직접 바꾸지 않고 setState·reducer의 액션으로만 바꾸게 하는 것도 캡슐화예요. 파이썬 객체도 cart.add(item)처럼 의도를 드러내는 메서드로만 상태를 바꾸게 하면 상태 변경 지점이 한곳에 모여 디버깅이 쉬워져요." },
    ],
    tables: [{
      title: "이름 관례",
      head: ["형태", "의미", "접근"],
      rows: [
        ["name", "공개 API", "자유"],
        ["_name", "내부용 (관례)", "가능하지만 비권장"],
        ["__name", "이름 맹글링 (_Class__name)", "하위 클래스 충돌 방지"],
        ["__name__", "던더 (특수 메서드)", "파이썬 예약"],
        ["name_", "예약어 충돌 회피", "자유"],
      ],
    }],
    terms: [
      ["캡슐화", "상태를 객체 안에 두고 메서드로만 바꾸게 하는 것"],
      ["이름 맹글링", "__이름을 _클래스명__이름으로 바꾸는 파이썬 규칙"],
      ["불변식", "객체가 항상 만족해야 하는 조건"],
      ["property", "속성 접근에 로직을 붙이는 데코레이터"],
      ["__slots__", "인스턴스 속성을 고정해 메모리를 줄이는 클래스 선언"],
    ],
  },
];
