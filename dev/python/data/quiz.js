/* 챕터 확인 퀴즈 (챕터당 15문제) */
window.QUIZ = window.QUIZ || {};
(function () {
  // 정답 위치가 한쪽에 몰리지 않도록 문제 번호에 따라 보기를 회전
  const mc = (id, concept, q, choices, answer, explain) => {
    const k = (parseInt(id.slice(1), 10) * 3 + 1) % choices.length, r = (k - answer + choices.length) % choices.length;
    const c = choices.map((_, i) => choices[(i - r + choices.length) % choices.length]);
    return { id, type: "mc", concept, q, choices: c, answer: k, explain };
  };
  const od = (id, concept, q, items, explain) => ({ id, type: "order", concept, q, items, explain });


  window.QUIZ.ch1 = [
    mc("q1", "intro", "CPython이 .py 소스를 실행하는 과정으로 옳은 것은?", ["소스를 바이트코드로 컴파일한 뒤 가상 머신이 실행", "소스를 바로 기계어로 컴파일해 실행 파일을 만든다", "소스를 JavaScript로 변환해 실행", "소스를 한 글자씩 CPU가 직접 해석"], 0, "CPython은 소스를 바이트코드(.pyc)로 컴파일하고, 가상 머신이 바이트코드를 실행해요."),
    mc("q2", "intro", "'1' + 1 이 TypeError가 나는 이유와 관련된 파이썬의 성질은?", ["강한 타입", "약한 타입", "정적 타입", "컴파일 언어"], 0, "파이썬은 동적이지만 강한 타입이라 서로 다른 타입을 자동으로 섞지 않아요."),
    mc("q3", "intro", "python -m venv .venv 의 -m 옵션 의미는?", ["모듈을 스크립트처럼 실행", "메모리 제한 설정", "멀티스레드 실행", "최적화 모드 실행"], 0, "-m은 지정한 모듈을 찾아 스크립트처럼 실행해요(venv, pip, http.server 등)."),
    mc("q4", "syntax", "파이썬에서 코드 블록을 구분하는 방법은?", ["콜론(:)과 들여쓰기", "중괄호 { }", "begin / end 키워드", "세미콜론(;)"], 0, "복합문 머리 끝의 콜론 뒤에 들여쓴 줄들이 블록이에요."),
    mc("q5", "syntax", "PEP 8에서 클래스 이름 규칙은?", ["PascalCase", "snake_case", "UPPER_SNAKE", "kebab-case"], 0, "클래스는 PascalCase, 변수·함수는 snake_case, 상수는 UPPER_SNAKE예요."),
    mc("q6", "syntax", "input() 함수가 돌려주는 값의 타입은?", ["항상 str", "입력에 따라 int 또는 str", "항상 bytes", "항상 list"], 0, "input()은 항상 문자열을 돌려주므로 숫자는 int() 등으로 변환해야 해요."),
    mc("q7", "variables", "a = [1, 2]; b = a; b.append(3) 후 a의 값은?", ["[1, 2, 3]", "[1, 2]", "[3]", "오류 발생"], 0, "b = a는 같은 리스트 객체를 공유하므로 b로 바꾸면 a에도 보여요."),
    mc("q8", "variables", "다음 중 불변(immutable) 타입은?", ["tuple", "list", "dict", "set"], 0, "int·float·str·tuple·frozenset·bytes가 불변이에요."),
    mc("q9", "variables", "def add(x, items=[]) 같은 정의가 위험한 이유는?", ["기본 리스트가 한 번만 만들어져 호출 간에 공유된다", "리스트는 기본값으로 쓸 수 없어 문법 오류다", "호출할 때마다 메모리가 두 배가 된다", "items가 항상 None이 된다"], 0, "기본 인자는 정의 시점에 한 번 평가되므로 가변 기본값은 None으로 받고 안에서 생성해요."),
    mc("q10", "operators", "-7 // 2 의 결과는?", ["-4", "-3", "-3.5", "3"], 0, "//는 바닥(내림) 방향 나눗셈이라 -3.5를 내려 -4가 돼요."),
    mc("q11", "operators", "'' or '기본값' 의 결과는?", ["'기본값'", "''", "True", "False"], 0, "or는 첫 번째 참 값을 돌려주는데 빈 문자열은 거짓이라 '기본값'이 반환돼요."),
    mc("q12", "operators", "A @ B 의 @ 연산자 용도는?", ["행렬 곱 (__matmul__)", "데코레이터 적용", "원소별 곱", "이메일 주소 연결"], 0, "@는 PEP 465로 추가된 행렬 곱 연산자로 NumPy 등이 __matmul__로 구현해요."),
    mc("q13", "typecasting", "bool('False') 의 결과는?", ["True", "False", "ValueError", "None"], 0, "비어 있지 않은 문자열은 모두 참이라 True예요. 문자열 해석은 직접 비교해야 해요."),
    mc("q14", "typecasting", "int('3.5') 를 실행하면?", ["ValueError", "3", "4", "3.5"], 0, "소수점이 있는 문자열은 int()가 직접 변환하지 못해요. int(float('3.5'))처럼 거쳐야 해요."),
    od("q15", "comments", "PEP 257 기준 여러 줄 독스트링의 구성 순서는?", ["한 문장 요약", "빈 줄", "상세 설명", "Args · Returns · Raises 섹션"], "첫 줄 요약, 빈 줄, 상세 설명, 그리고 인자·반환·예외 섹션 순으로 써요."),
  ];

  window.QUIZ.ch2 = [
    mc("q1", "conditionals", "if · elif · else 체인의 실행 방식으로 옳은 것은?", ["위에서부터 처음 참인 블록 하나만 실행", "참인 블록을 모두 실행", "else를 항상 마지막에 실행", "아래에서부터 검사"], 0, "처음 참인 조건의 블록만 실행하고 나머지는 건너뛰어요."),
    mc("q2", "conditionals", "값이 '없음'(None)인지 정확히 검사하는 방법은?", ["if x is None:", "if not x:", "if x == False:", "if x == 0:"], 0, "not x는 0·빈 문자열도 거짓으로 보니 None 검사는 is None이 정확해요."),
    mc("q3", "conditionals", "match/case 문이 추가된 파이썬 버전은?", ["3.10", "3.6", "3.8", "2.7"], 0, "구조적 패턴 매칭은 3.10(PEP 634)부터예요."),
    mc("q4", "loops", "for … else 의 else 블록이 실행되는 경우는?", ["루프가 break 없이 끝났을 때", "루프가 한 번도 돌지 않았을 때만", "break로 빠져나왔을 때", "예외가 발생했을 때"], 0, "루프 else는 break 없이 끝까지 돌았을 때 실행돼요. 검색 실패 처리에 유용해요."),
    mc("q5", "loops", "리스트를 순회하며 번호와 값을 함께 얻는 파이썬다운 방법은?", ["enumerate(items)", "range(len(items))", "items.index(x)", "zip(items)"], 0, "enumerate가 (번호, 값) 쌍을 돌려줘요."),
    mc("q6", "loops", "순회 중인 리스트에서 원소를 지우면 생기는 문제는?", ["일부 원소를 건너뛴다", "자동으로 사본을 순회한다", "SyntaxError", "속도가 빨라진다"], 0, "인덱스가 당겨져 원소를 건너뛰어요. 새 리스트를 만들거나 사본을 순회해요."),
    mc("q7", "functions", "def send(to, *, retry=False) 에서 retry의 특징은?", ["키워드로만 전달 가능", "위치로만 전달 가능", "필수 인자", "튜플로 모인다"], 0, "* 뒤의 매개변수는 키워드 전용이에요."),
    mc("q8", "functions", "def f(*args, **kwargs) 에서 kwargs의 타입은?", ["dict", "tuple", "list", "set"], 0, "*args는 튜플, **kwargs는 딕셔너리로 모여요."),
    mc("q9", "functions", "return 문이 없는 함수를 호출하면 반환값은?", ["None", "0", "빈 문자열", "오류 발생"], 0, "return이 없으면 None을 돌려줘요."),
    mc("q10", "scope", "이름을 찾는 LEGB 순서로 옳은 것은?", ["Local → Enclosing → Global → Built-in", "Global → Local → Built-in → Enclosing", "Built-in → Global → Enclosing → Local", "Local → Global → Enclosing → Built-in"], 0, "지역 → 감싸는 함수 → 모듈 전역 → 내장 순이에요."),
    mc("q11", "scope", "count = 0 (전역) 후 def inc(): count += 1 을 호출하면?", ["UnboundLocalError", "count가 1이 된다", "NameError 없이 무시", "SyntaxError"], 0, "함수 안 대입으로 count가 지역이 되어 읽기 전에 쓰는 오류가 나요. global count가 필요해요."),
    mc("q12", "lambdas", "람다에 대한 설명으로 옳은 것은?", ["본문에 식 하나만 쓸 수 있다", "여러 줄 문장을 쓸 수 있다", "return 문이 필수다", "변수에 대입하는 것이 권장된다"], 0, "람다는 식 하나만 가능하고, 이름에 대입할 거면 def를 쓰라고 PEP 8이 권해요."),
    mc("q13", "recursion", "파이썬에서 깊은 재귀가 RecursionError를 내는 이유는?", ["재귀 깊이 제한이 있고 꼬리 호출 최적화가 없다", "재귀는 문법상 금지다", "스택이 무한하다", "자동으로 반복문으로 바뀐다"], 0, "기본 깊이 제한(약 1000)이 있고 TCO를 하지 않아 스택이 쌓여요."),
    mc("q14", "decorators", "@timer 를 def f(): 위에 붙인 것과 같은 코드는?", ["f = timer(f)", "f = f(timer)", "timer = f(timer)", "f.timer()"], 0, "@deco는 정의 직후 f = deco(f)를 하는 문법 설탕이에요."),
    od("q15", "decorators", "로깅 데코레이터의 래퍼가 실행되는 순서는?", ["wrapper(*args, **kwargs) 호출됨", "전처리 (시작 로그)", "result = func(*args, **kwargs)", "후처리 (종료 로그)", "return result"], "래퍼는 전처리 → 원래 함수 호출 → 후처리 → 결과 반환 순이에요."),
  ];

  window.QUIZ.ch3 = [
    mc("q1", "strings", "문자열 s에 s[0] = 'h' 를 실행하면?", ["TypeError (문자열은 불변)", "첫 글자가 h로 바뀐다", "새 문자열이 반환된다", "IndexError"], 0, "str은 불변이라 원소 대입이 안 되고, 바꾸려면 새 문자열을 만들어야 해요."),
    mc("q2", "strings", "루프에서 많은 조각을 이어 붙일 때 권장 방법은?", ["리스트에 모아 ''.join(parts)", "s += piece 반복", "s = s + piece 반복", "str.concat 사용"], 0, "join은 한 번에 합쳐 효율적이에요."),
    mc("q3", "strings", "문자열을 UTF-8 바이트로 바꾸는 메서드는?", ["s.encode('utf-8')", "s.decode('utf-8')", "bytes.to(s)", "s.bytes()"], 0, "str → bytes는 encode, bytes → str은 decode예요."),
    mc("q4", "regex", "입력 문자열 전체가 형식에 맞는지 검증할 때 적합한 함수는?", ["re.fullmatch", "re.search", "re.findall", "re.split"], 0, "search는 일부만 맞아도 통과하므로 검증엔 fullmatch를 써요."),
    mc("q5", "regex", "정규식 패턴을 r'…' 원시 문자열로 쓰는 이유는?", ["백슬래시를 이스케이프로 해석하지 않게", "패턴을 자동 컴파일하려고", "대소문자를 무시하려고", "실행 속도를 높이려고"], 0, "\\d 같은 백슬래시가 파이썬 문자열 이스케이프로 먼저 해석되는 걸 막아요."),
    mc("q6", "regex", "<.*> 패턴이 태그 여러 개를 통째로 일치시키는 이유는?", ["기본 반복이 탐욕적이라서", "re.S 플래그가 없어서", "그룹이 없어서", "fullmatch를 안 써서"], 0, "* 는 최대한 길게 맞추는 탐욕적 반복이에요. 최소 매칭은 *? 를 써요."),
    mc("q7", "files", "open(path, 'w') 의 동작으로 옳은 것은?", ["기존 내용을 지우고 새로 쓴다", "끝에 추가한다", "파일이 있으면 오류", "읽기 전용으로 연다"], 0, "w는 덮어쓰기, a는 추가, x는 이미 있으면 오류예요."),
    mc("q8", "files", "수 GB 로그 파일을 메모리 걱정 없이 읽는 방법은?", ["for line in f: 로 한 줄씩", "f.read()", "f.readlines()", "list(f)"], 0, "파일 객체를 순회하면 한 줄씩 지연 로드돼요."),
    mc("q9", "files", "텍스트 파일을 열 때 encoding='utf-8'을 명시하는 이유는?", ["생략하면 OS 기본 인코딩이 쓰여 환경마다 달라진다", "명시하지 않으면 파일을 못 연다", "바이너리 모드가 되기 때문", "속도가 두 배가 된다"], 0, "기본 인코딩이 OS마다 달라 윈도 등에서 깨질 수 있어요."),
    mc("q10", "error-handling", "try 문의 else 절이 실행되는 시점은?", ["try 블록에서 예외가 없을 때", "예외가 났을 때", "항상", "finally 다음"], 0, "else는 성공 시에만, finally는 항상 실행돼요."),
    mc("q11", "error-handling", "except 안에서 원래 트레이스백을 유지하며 예외를 다시 던지는 방법은?", ["인자 없이 raise", "raise Exception()", "return e", "pass"], 0, "except 블록에서 raise만 쓰면 원래 예외가 그대로 다시 전파돼요."),
    mc("q12", "error-handling", "파이썬이 선호하는 '먼저 시도하고 실패를 처리하는' 스타일은?", ["EAFP", "LBYL", "DRY", "KISS"], 0, "Easier to Ask Forgiveness than Permission — 경쟁 조건도 피할 수 있어요."),
    mc("q13", "exceptions", "except Exception: 으로 잡히지 않는 예외는?", ["KeyboardInterrupt", "ValueError", "KeyError", "FileNotFoundError"], 0, "KeyboardInterrupt·SystemExit는 BaseException 바로 아래라 Exception에 포함되지 않아요."),
    mc("q14", "exceptions", "raise AppError('실패') from e 의 효과는?", ["원인 예외를 __cause__로 연결해 트레이스백에 함께 표시", "e를 무시하고 숨긴다", "e를 다시 던진다", "AppError를 e의 하위 클래스로 만든다"], 0, "from e는 원인을 명시적으로 연결해 디버깅을 돕고, from None이 원인을 숨겨요."),
    od("q15", "context-managers", "with open(p) as f: 블록의 실행 순서는?", ["open(p)로 매니저 생성", "__enter__ 호출 → f에 담김", "블록 본문 실행", "__exit__ 호출 (예외여도)"], "획득(enter) → 사용 → 해제(exit) 순이고, 예외가 나도 exit가 실행돼요."),
  ];

  window.QUIZ.ch4 = [
    mc("q1", "lists", "리스트에서 O(n)이 걸리는 연산은?", ["insert(0, x)", "append(x)", "a[i]", "pop()"], 0, "맨 앞 삽입은 모든 원소를 밀어야 해서 O(n)이에요. 앞에서 넣고 빼려면 deque를 써요."),
    mc("q2", "lists", "a = a.sort() 를 실행한 뒤 a의 값은?", ["None", "정렬된 리스트", "원래 리스트", "오류 발생"], 0, "sort()는 제자리 정렬하고 None을 반환해요. 새 리스트가 필요하면 sorted(a)."),
    mc("q3", "lists", "a.append([1, 2]) 와 a.extend([1, 2]) 의 차이는?", ["append는 리스트 하나를 원소로, extend는 원소 두 개를 추가", "둘은 완전히 같다", "append는 앞에, extend는 뒤에 추가", "extend는 새 리스트를 반환"], 0, "append는 객체 하나를, extend는 이터러블의 원소들을 붙여요."),
    mc("q4", "tuples", "원소가 하나인 튜플을 만드는 올바른 표기는?", ["(1,)", "(1)", "[1]", "tuple 1"], 0, "튜플을 만드는 건 쉼표예요. (1)은 정수 1이에요."),
    mc("q5", "tuples", "튜플이 딕셔너리 키가 될 수 있는 이유는?", ["불변이라 해시 가능하기 때문", "순서가 있기 때문", "리스트보다 작기 때문", "인덱스가 있기 때문"], 0, "불변 객체는 해시값이 고정돼 키로 쓸 수 있어요(안에 가변 원소가 없을 때)."),
    mc("q6", "sets", "빈 세트를 만드는 방법은?", ["set()", "{}", "[]", "()"], 0, "{}는 빈 딕셔너리예요."),
    mc("q7", "sets", "A - B 의 결과는?", ["A에만 있고 B에는 없는 원소", "둘 다 있는 원소", "한쪽에만 있는 원소 전부", "A와 B의 모든 원소"], 0, "차집합이에요. 둘 다는 &, 한쪽에만은 ^, 전부는 |."),
    mc("q8", "sets", "x in s 가 큰 데이터에서도 빠른 이유는?", ["해시 테이블로 평균 O(1)에 찾기 때문", "항상 정렬되어 있기 때문", "이진 탐색을 하기 때문", "원소가 적기 때문"], 0, "세트와 딕셔너리는 해시로 위치를 바로 계산해요."),
    mc("q9", "dicts", "d.get('k', 0) 에서 키 'k'가 없을 때 결과는?", ["0", "KeyError", "None", "'k'"], 0, "get은 키가 없으면 지정한 기본값을 돌려줘요. d['k']는 KeyError."),
    mc("q10", "dicts", "{**a, **b} 에서 같은 키가 양쪽에 있으면?", ["b의 값이 남는다", "a의 값이 남는다", "오류가 난다", "두 값이 리스트로 합쳐진다"], 0, "병합은 뒤쪽 값이 이겨요. a | b도 같아요."),
    mc("q11", "dicts", "단어 빈도를 세기에 가장 적합한 도구는?", ["collections.Counter", "OrderedDict", "frozenset", "tuple"], 0, "Counter(words).most_common(n)으로 바로 셀 수 있어요."),
    mc("q12", "comprehensions", "[x for row in m for x in row] 에서 for의 실행 순서는?", ["for row가 바깥, for x가 안쪽", "for x가 바깥, for row가 안쪽", "동시에 실행", "오른쪽 for부터"], 0, "중첩 for는 일반 루프를 쓴 순서대로 왼쪽이 바깥이에요."),
    mc("q13", "genexp", "sum(x * x for x in range(10**7)) 이 메모리를 적게 쓰는 이유는?", ["제너레이터가 값을 하나씩 만들기 때문", "sum이 결과를 압축하기 때문", "range가 리스트를 캐시하기 때문", "정수가 작기 때문"], 0, "제너레이터 표현식은 지연 평가로 한 번에 하나씩만 메모리에 둬요."),
    mc("q14", "iterators", "for 문이 반복을 멈추는 신호는?", ["StopIteration 예외", "None 반환", "False 반환", "IndexError"], 0, "이터레이터의 next()가 StopIteration을 일으키면 for가 종료돼요."),
    od("q15", "iterators", "for x in obj: 의 내부 동작 순서는?", ["it = iter(obj)", "x = next(it)", "본문 실행 후 다시 next(it)", "StopIteration이면 종료"], "iter()로 이터레이터를 얻고 next()를 반복하다 StopIteration에서 멈춰요."),
  ];

  window.QUIZ.ch5 = [
    mc("q1", "modules", "같은 모듈을 여러 파일에서 import하면 모듈 코드는 몇 번 실행되나?", ["한 번 (sys.modules 캐시)", "import할 때마다", "파일 수만큼", "실행되지 않는다"], 0, "처음 import 때 한 번 실행되고 이후엔 sys.modules의 객체를 재사용해요."),
    mc("q2", "modules", "프로젝트에 random.py 파일을 만들면 생길 수 있는 문제는?", ["표준 random 대신 내 파일이 import된다", "pip 설치가 막힌다", "SyntaxError", "아무 문제 없다"], 0, "sys.path에서 스크립트 폴더가 먼저 검색돼 표준 모듈을 가려요(섀도잉)."),
    mc("q3", "modules", "두 모듈이 서로를 import해 'partially initialized module' 오류가 나는 문제는?", ["순환 import", "모듈 섀도잉", "네임스페이스 패키지", "상대 import"], 0, "공통 부분 분리, 의존 방향 정리, 지연 import로 해결해요."),
    mc("q4", "modules", "PEP 8의 import 그룹 순서는?", ["표준 → 서드파티 → 로컬", "로컬 → 서드파티 → 표준", "알파벳 순 하나의 그룹", "서드파티 → 표준 → 로컬"], 0, "그룹 사이에 빈 줄을 두고, ruff·isort가 자동 정렬해요."),
    mc("q5", "builtin-modules", "비밀번호 재설정 토큰을 만들 때 적합한 모듈은?", ["secrets", "random", "math", "time"], 0, "random은 예측 가능해 보안용이 아니에요. secrets.token_urlsafe를 써요."),
    mc("q6", "builtin-modules", "시간대(Asia/Tokyo)를 다루는 표준 모듈은?", ["zoneinfo", "calendar", "locale", "timeit"], 0, "3.9+ zoneinfo.ZoneInfo('Asia/Tokyo')를 써요."),
    mc("q7", "builtin-modules", "subprocess 사용 시 명령 주입을 피하는 방법은?", ["인자를 리스트로 넘기고 shell=True에 입력을 넣지 않는다", "shell=True를 항상 쓴다", "입력을 f-string으로 명령에 넣는다", "os.system을 쓴다"], 0, "subprocess.run(['cmd', arg])처럼 리스트로 넘기면 셸 해석이 없어요."),
    mc("q8", "custom-modules", "if __name__ == \"__main__\": 블록이 실행되는 경우는?", ["파일을 직접 실행했을 때", "다른 모듈이 import했을 때", "항상", "테스트 실행 시에만"], 0, "직접 실행하면 __name__이 \"__main__\", import되면 모듈 이름이에요."),
    mc("q9", "custom-modules", "from ..models import Order 같은 상대 import가 실패하는 실행 방식은?", ["python shop/services/payment.py", "python -m shop.services.payment", "import shop.services.payment", "pytest로 실행"], 0, "파일을 직접 실행하면 부모 패키지를 몰라 상대 import가 실패해요. python -m을 써요."),
    mc("q10", "custom-modules", "디렉터리를 일반 패키지로 만들고 공개 API를 모으는 파일은?", ["__init__.py", "__main__.py", "setup.cfg", "conftest.py"], 0, "__init__.py는 패키지 import 시 실행돼요. __main__.py는 python -m 실행용."),
    mc("q11", "common-packages", "동기·비동기를 모두 지원하는 HTTP 클라이언트는?", ["httpx", "requests", "pandas", "click"], 0, "requests는 동기 전용, httpx는 둘 다 지원해요."),
    mc("q12", "common-packages", "서드파티 패키지를 고를 때 우선 확인할 항목으로 거리가 먼 것은?", ["로고 디자인", "최근 릴리스와 유지 보수 상태", "라이선스", "사용자 수와 채택 사례"], 0, "유지 보수·사용자·라이선스·의존성·보안을 확인해요."),
    mc("q13", "glob", "하위 폴더까지 모든 .csv를 찾는 glob 사용법은?", ["glob('**/*.csv', recursive=True)", "glob('*.csv')", "glob('?.csv')", "glob('[csv]')"], 0, "**와 recursive=True를 함께 써요. pathlib은 rglob('*.csv')."),
    mc("q14", "glob", "glob 결과를 월 순서대로 처리하려면?", ["sorted()로 정렬한다", "그대로 쓴다 (항상 이름순)", "reversed()를 쓴다", "iglob을 쓴다"], 0, "glob 결과 순서는 보장되지 않아요."),
    od("q15", "modules", "import utils 실행 시 내부 동작 순서는?", ["sys.modules 캐시 확인", "sys.path에서 파일 검색", "모듈 코드 1회 실행", "sys.modules 등록 후 이름 바인딩"], "캐시 → 검색 → 실행 → 등록 순이에요."),
  ];

  window.QUIZ.ch6 = [
    mc("q1", "paradigms", "파이썬을 '다중 패러다임 언어'라고 하는 이유는?", ["절차적·객체 지향·함수형 스타일을 모두 지원해서", "여러 운영체제에서 실행돼서", "여러 버전이 공존해서", "컴파일과 인터프리트를 모두 해서"], 0, "한 가지 스타일을 강요하지 않고 섞어 쓸 수 있어요."),
    mc("q2", "paradigms", "상태가 없고 메서드가 하나뿐인 클래스에 대한 권장은?", ["그냥 함수로 만든다", "반드시 상속 계층을 만든다", "싱글턴으로 만든다", "던더 메서드를 추가한다"], 0, "억지로 클래스를 만들 필요가 없어요."),
    mc("q3", "oop", "타입이 아니라 필요한 메서드를 가졌는지로 판단하는 파이썬 방식은?", ["덕 타이핑", "정적 타이핑", "이름 맹글링", "C3 선형화"], 0, "read()만 있으면 파일처럼 다룰 수 있는 것이 덕 타이핑이에요."),
    mc("q4", "oop", "'~을 가진다(has-a)' 관계일 때 권장되는 설계는?", ["조합 (다른 객체를 속성으로)", "상속", "다중 상속", "전역 변수"], 0, "상속은 is-a일 때만, has-a는 조합으로 표현해요."),
    mc("q5", "classes", "class Cart: items = [] 처럼 정의했을 때 생기는 문제는?", ["모든 인스턴스가 같은 리스트를 공유한다", "items에 접근할 수 없다", "SyntaxError", "인스턴스마다 새 리스트가 생긴다"], 0, "클래스 속성은 공유돼요. __init__에서 self.items = []로 만들어요."),
    mc("q6", "classes", "o.pay() 호출과 같은 의미의 호출은?", ["Order.pay(o)", "pay(Order, o)", "o.pay(Order)", "Order().pay()"], 0, "인스턴스 메서드는 self로 인스턴스를 받아요."),
    mc("q7", "classes", "@dataclass에서 리스트 기본값을 안전하게 주는 방법은?", ["field(default_factory=list)", "items: list = []", "items = list", "items: list = None만 가능"], 0, "가변 기본값은 default_factory로 매번 새로 만들어요."),
    mc("q8", "dunder", "len(obj) 를 호출하면 파이썬이 실행하는 메서드는?", ["obj.__len__()", "obj.len()", "obj.__size__()", "obj.__count__()"], 0, "던더 메서드가 내장 문법과 연결돼요."),
    mc("q9", "dunder", "Order.from_dict(data) 같은 대체 생성자에 적합한 메서드 종류는?", ["@classmethod", "@staticmethod", "@property", "인스턴스 메서드"], 0, "cls를 받아 cls(...)로 생성하므로 하위 클래스에서도 올바르게 동작해요."),
    mc("q10", "dunder", "__add__에서 지원하지 않는 타입을 받았을 때 반환해야 하는 값은?", ["NotImplemented", "None", "False", "0"], 0, "NotImplemented를 반환하면 파이썬이 상대편의 __radd__를 시도해요."),
    mc("q11", "inheritance", "자식 __init__에서 super().__init__()을 빠뜨리면?", ["부모가 설정하는 속성이 없어 AttributeError가 날 수 있다", "자동으로 호출된다", "SyntaxError", "부모 클래스가 삭제된다"], 0, "부모 초기화가 실행되지 않아요."),
    mc("q12", "inheritance", "다중 상속에서 메서드를 찾는 순서를 확인하는 방법은?", ["Class.__mro__", "Class.__dict__", "dir(Class)", "Class.__bases__만"], 0, "MRO(C3 선형화)가 탐색 순서를 정해요."),
    mc("q13", "inheritance", "@abstractmethod를 구현하지 않은 하위 클래스를 인스턴스화하면?", ["TypeError", "정상 생성된다", "NotImplementedError", "경고만 출력"], 0, "ABC가 추상 메서드 구현을 강제해요."),
    mc("q14", "encapsulation", "클래스 Account 안의 __balance 속성은 실제로 어떤 이름으로 저장되나?", ["_Account__balance", "__balance", "_balance", "Account.balance"], 0, "이름 맹글링으로 하위 클래스와의 충돌을 피해요. 보안 기능은 아니에요."),
    mc("q15", "encapsulation", "getter/setter 메서드 대신 파이썬에서 권장되는 방법은?", ["@property와 setter", "__getattr__ 남용", "전역 함수", "모든 속성을 __이름으로"], 0, "공개 속성으로 시작하고 필요할 때 property로 바꿔도 호출부가 그대로예요."),
  ];

  window.QUIZ.ch7 = [
    mc("q1", "dsa", "3n² + 5n + 2 의 Big-O 표기는?", ["O(n²)", "O(3n²)", "O(n)", "O(n² + n)"], 0, "상수 배수와 낮은 차수 항은 무시하고 최고차항만 남겨요."),
    mc("q2", "dsa", "n이 100만일 때 O(log n) 알고리즘의 대략적인 단계 수는?", ["약 20", "약 1000", "약 100만", "약 1"], 0, "log₂(10⁶) ≈ 20이에요."),
    mc("q3", "dsa", "루프 안에서 리스트에 대한 in 검사를 반복할 때 흔한 개선책은?", ["리스트를 set으로 바꾼다", "리스트를 정렬만 한다", "while 루프로 바꾼다", "리스트를 튜플로 바꾼다"], 0, "set의 in은 평균 O(1)이라 전체가 O(n²)에서 O(n)이 돼요."),
    mc("q4", "arrays-linked", "배열에서 a[i] 접근이 O(1)인 이유는?", ["연속 메모리라 주소를 바로 계산할 수 있어서", "해시를 쓰기 때문에", "항상 정렬돼 있어서", "노드가 다음을 가리켜서"], 0, "시작 주소 + i × 원소 크기로 위치를 계산해요."),
    mc("q5", "arrays-linked", "연결 리스트의 약점은?", ["i번째 원소 접근이 O(n)", "앞에 추가가 O(n)", "크기가 고정", "삽입이 항상 O(n)"], 0, "처음부터 next를 따라가야 해요."),
    mc("q6", "hashmaps", "해시 테이블에서 서로 다른 키가 같은 버킷으로 가는 현상은?", ["충돌", "재귀", "오버플로", "언더플로"], 0, "체이닝이나 개방 주소법(CPython)으로 처리해요."),
    mc("q7", "hashmaps", "__eq__를 재정의한 클래스를 dict 키로 쓰려면 함께 맞춰야 하는 것은?", ["__hash__", "__repr__", "__len__", "__iter__"], 0, "a == b이면 hash(a) == hash(b)여야 해요."),
    mc("q8", "hashmaps", "해시 테이블의 적재율이 임계값을 넘으면 일어나는 일은?", ["더 큰 테이블로 확장하고 재해시", "오래된 키를 삭제", "정렬된 배열로 바뀜", "아무 일도 없음"], 0, "드물게 O(n)이 들지만 평균 O(1)이 유지돼요."),
    mc("q9", "heaps-stacks-queues", "파이썬에서 FIFO 큐의 꺼내기를 O(1)로 하려면?", ["collections.deque의 popleft()", "list.pop(0)", "list.pop()", "heapq.heappop()"], 0, "list.pop(0)은 뒤 원소를 모두 옮겨 O(n)이에요."),
    mc("q10", "heaps-stacks-queues", "괄호 짝 검사나 실행 취소(Undo)에 적합한 구조는?", ["스택 (LIFO)", "큐 (FIFO)", "해시맵", "힙"], 0, "마지막에 넣은 것을 먼저 꺼내는 구조예요."),
    mc("q11", "heaps-stacks-queues", "heapq로 최대 힙처럼 쓰는 방법은?", ["값에 음수를 붙여 넣는다", "heapq.maxheap()을 쓴다", "reverse=True 옵션", "list.sort(reverse=True) 후 heappop"], 0, "heapq는 최소 힙만 제공해요."),
    mc("q12", "bst", "이진 탐색 트리를 중위 순회하면 얻는 결과는?", ["오름차순 정렬된 값", "삽입한 순서", "역순", "레벨 순서"], 0, "왼쪽 → 노드 → 오른쪽 순으로 방문해요."),
    mc("q13", "bst", "1, 2, 3, 4…를 차례로 BST에 넣으면 생기는 문제는?", ["한쪽으로 치우쳐 연산이 O(n)이 된다", "삽입이 거부된다", "자동으로 균형이 잡힌다", "중복으로 처리된다"], 0, "그래서 AVL·레드블랙 같은 균형 트리를 써요."),
    mc("q14", "sorting", "파이썬 sorted()의 정렬 알고리즘 특징으로 옳은 것은?", ["Timsort 기반 안정 정렬", "퀵 정렬 기반 불안정 정렬", "버블 정렬", "힙 정렬"], 0, "병합 + 삽입 정렬을 결합하고 같은 키의 순서를 유지해요."),
    od("q15", "sorting", "병합 정렬의 진행 순서는?", ["배열을 반으로 분할", "크기 1이 될 때까지 재귀 분할", "작은 조각부터 정렬된 두 조각 병합", "전체 정렬된 배열 완성"], "분할 정복: 나누고, 정렬된 조각을 합쳐 올라가요."),
  ];

  window.QUIZ.ch8 = [
    mc("q1", "package-managers", "락 파일의 주된 역할은?", ["전이 의존성까지 정확한 버전·해시를 고정해 재현", "패키지를 압축해 배포", "가상 환경을 활성화", "파이썬 버전을 설치"], 0, "개발·CI·운영이 같은 버전으로 설치되게 해요."),
    mc("q2", "package-managers", "~=5.1 버전 표기의 의미는?", ["5.1 이상, 6.0 미만(호환 릴리스)", "정확히 5.1", "5.1 미만", "모든 버전"], 0, "호환 릴리스 연산자예요."),
    mc("q3", "pypi-pip", "pip 대신 python -m pip를 권장하는 이유는?", ["지금 쓰는 파이썬의 pip을 확실히 실행하려고", "더 빨라서", "관리자 권한이 생겨서", "캐시를 지워서"], 0, "여러 파이썬이 있을 때 엉뚱한 환경에 설치하는 실수를 막아요."),
    mc("q4", "pypi-pip", "pip이 우선 설치하는 미리 빌드된 배포 형식은?", ["wheel (.whl)", "sdist (.tar.gz)", "egg", "zip"], 0, "wheel이 없으면 sdist를 받아 빌드해요."),
    mc("q5", "pypi-pip", "최근 리눅스에서 시스템 파이썬에 pip install 시 externally-managed-environment 오류가 나는 이유는?", ["PEP 668로 시스템 환경 설치를 막기 때문", "인터넷 연결 문제", "pip 버전이 낮아서", "PyPI 장애"], 0, "가상 환경을 만들어 설치하세요."),
    mc("q6", "virtualenv", "가상 환경 활성화(activate)가 실제로 하는 일은?", ["PATH 앞에 .venv/bin을 추가", "파이썬을 새로 컴파일", "패키지를 전역에 복사", "시스템 파이썬을 교체"], 0, "그래서 .venv/bin/python으로 직접 실행해도 같은 효과예요."),
    mc("q7", "virtualenv", ".venv 디렉터리에 대한 올바른 관리 방법은?", [".gitignore에 넣고 의존성 목록으로 재생성", "Git에 커밋", "서버로 그대로 복사", "모든 프로젝트가 공유"], 0, "절대 경로·OS 바이너리가 들어 있어 다른 환경에서 깨져요."),
    mc("q8", "pyenv", "pyenv에서 버전 결정 우선순위로 옳은 것은?", ["shell > local(.python-version) > global", "global > local > shell", "local > global > shell", "항상 global"], 0, "PYENV_VERSION, .python-version, global 순이에요."),
    mc("q9", "pyenv", "pyenv와 가상 환경의 역할 분담으로 옳은 것은?", ["pyenv는 인터프리터 버전, venv는 패키지 격리", "둘 다 패키지 격리", "pyenv는 패키지 설치 전용", "venv가 파이썬 버전을 설치"], 0, "선택한 버전으로 venv를 만들어 써요."),
    mc("q10", "project-tools", "Poetry의 기능으로 pipenv에 없는 것은?", ["패키지 빌드·PyPI 배포", "락 파일 생성", "가상 환경 관리", "개발 의존성 분리"], 0, "pipenv는 애플리케이션 관리용이에요."),
    mc("q11", "project-tools", "운영 이미지에서 개발용 패키지를 빼고 설치하는 데 쓰는 개념은?", ["의존성 그룹", "전이 의존성", "shim", "채널"], 0, "dev·test 그룹을 나눠 운영엔 main만 설치해요."),
    mc("q12", "uv", "uv에 대한 설명으로 옳지 않은 것은?", ["파이썬으로 작성돼 파이썬이 먼저 필요하다", "Rust로 만든 단일 실행 파일이다", "uv python install로 파이썬을 설치한다", "uv.lock으로 버전을 고정한다"], 0, "uv는 Rust 바이너리라 파이썬 없이 설치돼요."),
    mc("q13", "uv", "CLI 도구를 설치 없이 일회 실행하는 uv 명령은?", ["uvx", "uv sync", "uv lock", "uv venv"], 0, "uvx ruff check처럼 써요. 설치는 uv tool install."),
    mc("q14", "conda", "Conda가 pip과 다른 핵심 특징은?", ["C/C++·CUDA 같은 비파이썬 라이브러리도 관리", "PyPI만 사용", "가상 환경을 만들 수 없음", "파이썬 2만 지원"], 0, "언어 중립 패키지 관리자예요."),
    mc("q15", "pyproject", "pyproject.toml에서 프로젝트 이름·버전·의존성을 적는 표준 테이블은?", ["[project] (PEP 621)", "[build-system]", "[tool.pip]", "[metadata]"], 0, "[build-system]은 빌드 백엔드, [tool.*]는 도구 설정이에요."),
  ];

  window.QUIZ.ch9 = [
    mc("q1", "concurrency", "동시성과 병렬성에 대한 설명으로 옳은 것은?", ["동시성은 번갈아 함께 진행, 병렬성은 같은 순간 여러 코어에서 실행", "둘은 같은 말이다", "병렬성은 코어 하나로 가능하다", "동시성은 반드시 여러 코어가 필요하다"], 0, "동시성은 구조, 병렬성은 실제 동시 실행이에요."),
    mc("q2", "concurrency", "외부 API를 많이 호출하는 I/O 바운드 작업에 알맞지 않은 선택은?", ["CPU 수만큼 프로세스만 늘리기가 유일한 해법", "ThreadPoolExecutor", "asyncio + httpx", "gevent"], 0, "I/O 대기는 스레드·asyncio로 충분해요. 프로세스는 CPU 바운드용."),
    mc("q3", "gil", "GIL이 있는 CPython에서 순수 파이썬 CPU 계산을 스레드 4개로 나누면?", ["거의 빨라지지 않는다", "4배 빨라진다", "자동으로 프로세스로 바뀐다", "오류가 난다"], 0, "한 번에 한 스레드만 바이트코드를 실행해요."),
    mc("q4", "gil", "GIL이 존재하는 주된 이유는?", ["참조 카운트 메모리 관리를 단순하고 안전하게 하려고", "보안 강화", "네트워크 속도 향상", "파이썬 문법 단순화"], 0, "단일 스레드 성능과 C 확장 작성 용이성도 이유예요."),
    mc("q5", "gil", "GIL이 있어도 스레드로 효과를 보는 경우는?", ["네트워크·파일 I/O 대기", "순수 파이썬 반복 계산", "재귀 함수", "문자열 연결 반복"], 0, "I/O 대기 중에는 GIL을 놓아요."),
    mc("q6", "threading", "여러 스레드가 counter += 1 을 실행할 때 필요한 것은?", ["Lock으로 임계 구역 보호", "아무것도 필요 없다 (GIL)", "daemon=True", "sleep 추가"], 0, "복합 연산이라 GIL과 별개로 경쟁 조건이 생겨요."),
    mc("q7", "threading", "ThreadPoolExecutor에서 작업 중 난 예외를 확인하는 방법은?", ["future.result() 호출", "자동으로 메인에서 출력됨", "print(future)", "executor.shutdown()"], 0, "result()에서 예외가 다시 발생해요."),
    mc("q8", "multiprocessing", "멀티프로세싱이 CPU 바운드 작업을 병렬화할 수 있는 이유는?", ["프로세스마다 별도의 GIL을 가져서", "GIL을 끄기 때문에", "스레드보다 가벼워서", "메모리를 공유해서"], 0, "각 프로세스가 독립된 인터프리터예요."),
    mc("q9", "multiprocessing", "ProcessPoolExecutor에 람다를 작업 함수로 넘기면 생기는 문제는?", ["pickle할 수 없어 오류", "더 빨라진다", "자동으로 스레드로 실행", "문제없다"], 0, "인자·함수는 pickle로 직렬화되므로 모듈 최상위 함수를 써요."),
    mc("q10", "multiprocessing", "spawn 방식에서 풀 생성 코드를 if __name__ == \"__main__\": 안에 둬야 하는 이유는?", ["자식이 메인 모듈을 다시 import하기 때문", "속도를 높이려고", "pickle을 끄려고", "GIL을 해제하려고"], 0, "없으면 자식이 또 풀을 만들려다 오류가 나요."),
    mc("q11", "asyncio", "async def 함수를 그냥 호출(await 없이)하면?", ["코루틴 객체만 반환되고 실행되지 않는다", "즉시 실행된다", "스레드가 생성된다", "SyntaxError"], 0, "await나 이벤트 루프가 실행해야 해요."),
    mc("q12", "asyncio", "코루틴 안에서 time.sleep(5)를 호출하면?", ["이벤트 루프 전체가 5초 멈춘다", "그 코루틴만 멈춘다", "자동으로 비동기가 된다", "오류가 난다"], 0, "await asyncio.sleep(5)를 써야 해요."),
    mc("q13", "asyncio", "3.11+에서 여러 태스크를 구조적으로 실행하고 실패 시 나머지를 취소하는 도구는?", ["asyncio.TaskGroup", "asyncio.Lock", "threading.Event", "asyncio.Queue"], 0, "실패는 ExceptionGroup으로 전달돼요."),
    mc("q14", "gevent", "gevent가 async/await 없이 기존 동기 코드를 동시 실행할 수 있는 핵심 기법은?", ["monkey patching으로 표준 모듈을 협력적 버전으로 교체", "GIL 제거", "프로세스 복제", "컴파일 최적화"], 0, "patch_all()을 맨 처음 호출해야 해요."),
    od("q15", "asyncio", "await 시 이벤트 루프의 동작 순서는?", ["코루틴 A가 await로 I/O 요청", "A가 루프에 제어를 양보", "루프가 준비된 코루틴 B를 실행", "I/O가 끝나면 루프가 A를 재개"], "협력적 전환: await에서 양보하고, 완료되면 재개돼요."),
  ];

  window.QUIZ.ch10 = [
    mc("q1", "typing", "def f(x: int) 에 f('abc')를 호출하면 실행 시점에 일어나는 일은?", ["힌트 때문에 막히지 않고 실행된다", "TypeError로 즉시 막힌다", "자동으로 int로 변환된다", "SyntaxError"], 0, "타입 힌트는 런타임에 강제되지 않아요. 검사기가 실행 전에 찾아요."),
    mc("q2", "typing", "점진적 타이핑에서 힌트가 없는 부분은 어떻게 취급되나?", ["Any", "object", "None", "오류"], 0, "그래서 타입 있는 코드와 없는 코드가 함께 동작해요."),
    mc("q3", "static-typing", "if user is None: return 다음 줄에서 검사기가 user를 User로 판단하는 기능은?", ["타입 좁히기", "타입 추론 실패", "덕 타이핑", "몽키 패칭"], 0, "is None·isinstance·match로 좁혀요."),
    mc("q4", "static-typing", "boto3·Django처럼 타입 정보가 부족한 라이브러리를 검사하려면?", ["타입 스텁 패키지 설치 (boto3-stubs, django-stubs)", "모든 곳에 Any", "검사기 끄기", "런타임 assert만"], 0, "스텁이 타입 정보를 제공해요."),
    mc("q5", "annotations", "값이 없을 수도 있는 User를 3.10+ 문법으로 표현하면?", ["User | None", "User?", "Optional<User>", "User or None"], 0, "이전 문법은 Optional[User]예요."),
    mc("q6", "annotations", "'asc' 또는 'desc' 두 값만 허용하는 타입은?", ["Literal['asc', 'desc']", "str", "Enum만 가능", "Any"], 0, "Literal은 특정 값만 허용해요."),
    mc("q7", "annotations", "상속 없이 read() 메서드만 있으면 통과하는 구조적 타입은?", ["Protocol", "TypedDict", "NewType", "Final"], 0, "덕 타이핑을 타입으로 표현해요."),
    mc("q8", "annotations", "Any를 남용하면 생기는 문제는?", ["그 부분의 타입 검사가 사실상 꺼진다", "실행 속도가 느려진다", "SyntaxError", "메모리가 늘어난다"], 0, "정말 아무거나면 object를 쓰고 좁혀요."),
    mc("q9", "mypy", "mypy 기본 모드에서 힌트가 없는 함수의 본문은?", ["검사하지 않는다", "엄격하게 검사한다", "실행해서 검사한다", "삭제한다"], 0, "check_untyped_defs나 strict로 넓혀요."),
    mc("q10", "mypy", "mypy가 추론한 타입을 확인하는 진단 함수는?", ["reveal_type()", "type()", "print_type()", "inspect()"], 0, "확인 후 코드에서 지워요."),
    mc("q11", "mypy", "Django 모델·ORM의 동적 동작을 mypy가 이해하도록 돕는 것은?", ["django-stubs 플러그인", "gevent", "pyenv", "Celery"], 0, "plugins 설정에 추가해요."),
    mc("q12", "pyright-pyrefly", "VS Code의 Pylance 확장이 사용하는 검사 엔진은?", ["pyright", "mypy", "pyrefly", "ruff"], 0, "Pylance는 pyright 기반이에요."),
    mc("q13", "pyright-pyrefly", "pyrefly에 대한 설명으로 옳은 것은?", ["Meta가 Rust로 만든 검사기 겸 언어 서버", "Microsoft가 TypeScript로 만든 검사기", "파이썬 패키지 관리자", "포매터"], 0, "대규모 코드베이스의 속도를 목표로 해요."),
    mc("q14", "pydantic", "Pydantic이 정적 타입 검사로 대체할 수 없는 이유는?", ["외부 입력은 실행 중에 들어와 런타임 검증이 필요해서", "Pydantic이 더 빨라서", "정적 검사는 파이썬을 지원하지 않아서", "타입 힌트를 쓰지 않아서"], 0, "JSON·폼·환경 변수는 경계에서 검증해야 해요."),
    mc("q15", "pydantic", "Pydantic v2에서 dict를 모델로 검증·생성하는 메서드는?", ["Model.model_validate(data)", "Model.parse_obj(data)", "Model.from_dict(data)", "Model.load(data)"], 0, "parse_obj는 v1 API예요. 출력은 model_dump."),
  ];

  window.QUIZ.ch11 = [
    mc("q1", "formatting", "포매터와 린터의 차이로 옳은 것은?", ["포매터는 동작을 바꾸지 않고 모양만, 린터는 문제를 경고", "둘은 같은 도구다", "린터는 코드 모양만 바꾼다", "포매터는 버그를 찾는다"], 0, "포매터는 재작성, 린터는 분석·경고(일부 자동 수정)예요."),
    mc("q2", "formatting", "전체 코드에 포매터를 처음 적용한 커밋이 git blame을 오염시키지 않게 하는 방법은?", [".git-blame-ignore-revs에 커밋 등록", "커밋을 squash", "포매터를 끄기", "브랜치 삭제"], 0, "blame.ignoreRevsFile로 지정해요."),
    mc("q3", "black-yapf", "black의 기본 줄 길이는?", ["88", "79", "100", "120"], 0, "PEP 8의 79보다 약간 긴 88이에요."),
    mc("q4", "black-yapf", "black과 비교한 yapf의 특징은?", ["설정 옵션이 풍부해 기존 스타일에 맞출 수 있다", "설정이 전혀 없다", "Rust로 만들어 가장 빠르다", "린터 기능이 있다"], 0, "pep8·google 스타일 기반으로 수십 개 옵션을 조정해요."),
    mc("q5", "ruff", "ruff에 대한 설명으로 옳지 않은 것은?", ["mypy를 대체하는 타입 검사기다", "Rust로 만든 린터 겸 포매터다", "flake8·isort 등 규칙을 통합했다", "ruff check --fix로 자동 수정한다"], 0, "타입 검사는 mypy·pyright가 맡아요."),
    mc("q6", "ruff", "ruff에서 import 정렬 규칙 묶음의 접두사는?", ["I", "F", "B", "S"], 0, "I는 isort, F는 pyflakes, B는 bugbear, S는 bandit."),
    mc("q7", "sphinx", "Sphinx에서 독스트링으로부터 API 문서를 만드는 확장은?", ["autodoc", "intersphinx", "viewcode", "myst_parser"], 0, "Google·NumPy 스타일 해석은 napoleon이 도와요."),
    mc("q8", "testing", "테스트 피라미드에서 가장 많이 두어야 하는 테스트는?", ["단위 테스트", "E2E 테스트", "수동 테스트", "부하 테스트"], 0, "빠르고 실패 원인이 명확해요."),
    mc("q9", "testing", "테스트 코드의 AAA 구조 순서는?", ["Arrange → Act → Assert", "Act → Assert → Arrange", "Assert → Arrange → Act", "Arrange → Assert → Act"], 0, "준비 → 실행 → 검증이에요."),
    mc("q10", "unittest", "unittest에서 각 테스트 메서드 실행 전마다 호출되는 메서드는?", ["setUp", "setUpClass", "tearDown", "__init__"], 0, "setUpClass는 클래스당 한 번이에요."),
    mc("q11", "unittest", "views.py가 from app.clients import send_sms로 가져다 쓸 때 올바른 patch 대상은?", ["app.views.send_sms", "app.clients.send_sms만", "send_sms", "app.send_sms"], 0, "'사용되는 곳'의 이름을 패치해요."),
    mc("q12", "pytest", "pytest에서 테스트 함수가 픽스처를 받는 방법은?", ["매개변수 이름으로 요청", "self.fixture 호출", "import 필수", "전역 변수"], 0, "의존성 주입 방식이에요. 공용은 conftest.py에."),
    mc("q13", "pytest", "같은 테스트를 여러 입력 케이스로 실행하는 pytest 기능은?", ["@pytest.mark.parametrize", "@pytest.fixture", "conftest.py", "--lf"], 0, "케이스마다 따로 보고돼요."),
    mc("q14", "doctest", "doctest가 검증하는 것은?", ["독스트링의 >>> 예제 실행 결과가 적힌 출력과 같은지", "코드 스타일", "타입 힌트", "커버리지"], 0, "문서 예제가 실제로 맞는지 보장해요."),
    mc("q15", "tox", "tox의 주된 용도는?", ["여러 파이썬·의존성 버전 조합에서 격리된 환경으로 테스트", "코드 포맷", "문서 호스팅", "패키지 업로드"], 0, "로컬과 CI에서 같은 명령으로 재현해요."),
  ];

  window.QUIZ.ch12 = [
    mc("q1", "frameworks", "WSGI와 ASGI의 차이로 옳은 것은?", ["ASGI는 비동기·웹소켓까지 지원하는 후속 규약", "WSGI가 웹소켓 전용이다", "둘은 같은 규약이다", "ASGI는 동기 전용이다"], 0, "WSGI는 gunicorn, ASGI는 uvicorn이 대표 서버예요."),
    mc("q2", "frameworks", "관리자 화면·인증·ORM이 모두 필요한 업무 시스템에 가장 생산적인 선택은?", ["Django", "aiohttp", "Plotly Dash", "Tornado"], 0, "배터리 포함 풀스택 프레임워크예요."),
    mc("q3", "django", "Django의 MTV에서 V가 하는 일은?", ["요청을 받아 응답을 만드는 로직", "HTML 템플릿", "DB 테이블 정의", "정적 파일 서빙"], 0, "Model-Template-View에서 View가 MVC의 컨트롤러 역할이에요."),
    mc("q4", "django", "Django ORM에서 외래 키 관계의 N+1 쿼리를 줄이는 메서드는?", ["select_related · prefetch_related", "all()", "values()", "count()"], 0, "관련 객체를 한 번에 가져와요."),
    mc("q5", "django", "운영 배포 전 보안 설정 누락을 점검하는 명령은?", ["manage.py check --deploy", "manage.py migrate", "manage.py runserver", "manage.py shell"], 0, "DEBUG·HSTS·쿠키 보안 설정 등을 점검해요."),
    mc("q6", "flask", "Flask 코어를 이루는 두 라이브러리는?", ["Werkzeug와 Jinja2", "Starlette와 Pydantic", "SQLAlchemy와 Alembic", "asyncio와 uvloop"], 0, "나머지 기능은 확장으로 붙여요."),
    mc("q7", "flask", "Flask 앱을 기능별로 나누고 설정별 앱을 만드는 패턴은?", ["블루프린트 + 애플리케이션 팩토리", "미들웨어 체인", "트래버설", "콜백 연쇄"], 0, "create_app()에서 블루프린트를 등록해요."),
    mc("q8", "fastapi", "FastAPI에서 요청 본문이 Pydantic 모델 검증에 실패하면 반환되는 상태 코드는?", ["422", "500", "200", "301"], 0, "함수 실행 전에 필드별 오류와 함께 응답해요."),
    mc("q9", "fastapi", "FastAPI에서 DB 세션·인증 사용자를 엔드포인트에 주입하는 도구는?", ["Depends", "Blueprint", "view_config", "callback"], 0, "yield로 정리 코드를 쓸 수 있어요."),
    mc("q10", "fastapi", "FastAPI에서 동기 DB 드라이버를 쓰는 엔드포인트는 어떻게 선언하는 게 안전한가?", ["그냥 def로 선언 (스레드 풀에서 실행)", "async def로 선언", "lambda로 선언", "classmethod로 선언"], 0, "async def 안의 블로킹 호출은 이벤트 루프를 멈춰요."),
    mc("q11", "aiohttp", "aiohttp 클라이언트 사용 시 권장 사항은?", ["ClientSession을 재사용하고 타임아웃을 설정", "요청마다 새 세션 생성", "타임아웃 없이 무한 대기", "time.sleep으로 속도 조절"], 0, "세션은 연결 풀을 가져요."),
    mc("q12", "sanic-tornado", "Jupyter 서버가 기반으로 하는 프레임워크는?", ["Tornado", "Sanic", "Pyramid", "Dash"], 0, "Tornado는 asyncio 이전부터 비동기 I/O를 지원했어요."),
    mc("q13", "sanic-tornado", "Sanic의 특징으로 옳은 것은?", ["Flask 비슷한 문법에 async 우선, 내장 고성능 서버", "WSGI 전용 동기 프레임워크", "데이터 대시보드 전용", "ORM과 관리자 내장"], 0, "모든 핸들러가 async def예요."),
    mc("q14", "pyramid", "URL 경로를 리소스 객체 트리로 따라가는 Pyramid의 라우팅 방식은?", ["트래버설", "URL 디스패치", "블루프린트", "콜백"], 0, "CMS·계층형 데이터와 ACL 권한에 강해요."),
    mc("q15", "dash", "Plotly Dash에서 입력 값이 바뀔 때 그래프를 갱신하는 구조는?", ["@callback(Output, Input) 함수", "@app.route", "Depends", "RequestHandler"], 0, "레이아웃 + 콜백 구조이고 내부는 Flask + React예요."),
  ];
})();
