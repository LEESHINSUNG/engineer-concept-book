/* 챕터 4. OpenAI 플랫폼 */
window.BOOK.chapters.find((c) => c.id === "ch4").concepts = [
  /* ---------- 4-1 OpenAI 모델 ---------- */
  {
    id: "openai-models", file: "ch4/01-openai-models.html",
    title: "OpenAI 모델 (GPT · o 시리즈)",
    summary: "범용 GPT 계열과 '생각하고 답하는' 추론 계열, 그리고 크기별 변형을 작업에 맞게 고른다",
    analogy: {
      icon: "🏥", title: "병원의 진료과",
      text: [
        "<b>GPT 계열</b>은 무엇이든 빠르게 봐 주는 가정의학과예요. 대부분의 일상 질문을 빠르고 무난하게 처리해요.",
        "<b>추론(o) 계열</b>은 정밀 검사를 하는 전문의예요. 시간과 비용이 더 들지만, 복잡한 수학·코딩·계획 문제에서 신중하게 따져 보고 답해요. 크기별 변형(mini 등)은 같은 과의 '빠른 진료' 창구예요.",
      ],
    },
    scene: {
      nodes: [
        { id: "app", icon: "🖥️", label: "우리 앱", x: 70, y: 180, size: 50 },
        { id: "gpt", kind: "box", label: "GPT 계열: 범용 · 빠른 응답", x: 210, y: 60, w: 260, h: 50, color: "blue" },
        { id: "o", kind: "box", label: "추론 계열: 내부 사고 후 답변", x: 210, y: 155, w: 260, h: 50, color: "purple" },
        { id: "mini", kind: "box", label: "소형 변형: 저렴 · 빠름", x: 210, y: 250, w: 260, h: 50, color: "green" },
        { id: "think", kind: "box", label: "추론 토큰: 보이지 않지만 과금", x: 530, y: 155, w: 240, h: 50, color: "red", hidden: true },
        { id: "doc", kind: "box", label: "모델명·가격은 공식 문서로 확인", x: 530, y: 60, w: 240, h: 50, color: "orange", hidden: true },
      ],
      links: [{ from: "app", to: "gpt" }, { from: "app", to: "o" }, { from: "app", to: "mini" }, { id: "lt", from: "o", to: "think", dashed: true, hidden: true }],
    },
    steps: [
      { title: "GPT 계열", text: "대화·작문·요약·코드·이미지 이해까지 폭넓게 하는 <b>범용 모델</b>이에요. 대부분의 기능은 여기서 시작해요.",
        do: [{ hl: "gpt" }, { move: { path: "app gpt", label: "일반 요청", color: "blue" } }] },
      { title: "추론 계열", text: "답하기 전에 내부적으로 단계별로 생각하는 <b>추론 모델</b>이에요. 수학·복잡한 코딩·다단계 계획에서 강하지만 느리고 비쌀 수 있어요.",
        do: [{ hl: "o" }, { move: { path: "app o", label: "어려운 문제", color: "purple" } }] },
      { title: "보이지 않는 토큰", text: "추론 모델의 내부 사고는 응답에 그대로 보이지 않지만 <b>추론 토큰</b>으로 사용량에 포함돼요. '추론 노력(effort)' 같은 설정으로 양을 조절할 수 있는 경우가 많아요.",
        do: [{ show: "think lt" }, { hl: "think" }] },
      { title: "크기별 변형", text: "같은 세대에도 mini·nano처럼 <b>작고 저렴한 변형</b>이 있어요. 분류·추출 같은 단순 작업은 여기로 보내는 게 비용 면에서 유리해요.",
        do: [{ hl: "mini" }, { move: { path: "app mini", label: "단순 작업", color: "green" } }] },
      { title: "이름은 계속 바뀐다", text: "모델 라인업과 이름은 자주 바뀌어요. 이 개념서는 '<b>범용·추론·소형</b>'이라는 구분만 익히고, 구체적인 모델명·가격·컨텍스트 길이는 공식 문서에서 확인해요.",
        do: [{ show: "doc" }, { hl: "doc" }] },
    ],
    explain: [
      "OpenAI는 크게 <b>GPT 계열</b>(범용 대화·생성 모델, 멀티모달 입력 지원)과 <b>o 계열</b>로 알려진 <b>추론 모델</b>을 제공해 왔고, 이후 세대에서는 두 성격을 합친 모델도 나오고 있어요. 각 세대에는 대형·소형(mini·nano 등) 변형이 있어 품질과 비용·속도 사이에서 고를 수 있어요. 그 밖에 임베딩·이미지·음성·모더레이션용 모델이 별도로 있어요.",
      "<b>추론 모델</b>은 응답 전에 내부 사고(chain of thought)를 길게 생성하도록 학습됐어요. 이 사고 토큰은 보통 원문 그대로 반환되지 않지만 출력 토큰처럼 <b>과금되고 지연을 늘려요</b>. 그래서 단순 작업에는 오히려 비효율적이고, 정확도가 중요한 복잡한 문제에 쓰는 게 맞아요. temperature 같은 일부 샘플링 파라미터를 지원하지 않는 경우도 있어요.",
      "실무 원칙: (1) 코드에 모델 이름을 하드코딩하지 말고 <b>설정으로 분리</b>, (2) 운영에서는 <b>스냅샷(날짜 고정) 버전</b>을 써서 예고 없는 동작 변화를 줄이기, (3) 모델 지원 종료(deprecation) 공지를 확인하고 교체 전 평가 세트로 비교하기. OpenAI뿐 아니라 모든 제공자에 똑같이 적용돼요.",
    ],
    points: [
      "<b>GPT 계열</b>: 범용·빠름, 대부분 기능의 출발점",
      "<b>추론 계열</b>: 복잡한 문제에 강함, 느리고 비쌀 수 있음",
      "추론 토큰은 <b>보이지 않아도 과금</b>",
      "<b>소형 변형</b>으로 단순 작업 비용 절감",
      "모델명은 <b>설정으로 분리</b>, 운영은 <b>버전 고정</b>",
    ],
    practice: [
      { tag: "Django", text: "settings에 OPENAI_MODEL_DEFAULT, OPENAI_MODEL_REASONING처럼 용도별 모델을 환경 변수로 두면, 새 모델이 나왔을 때 배포 설정만 바꿔 A/B 비교를 할 수 있어요." },
      { tag: "실무", text: "추론 모델로 바꿨더니 비용이 급증했다면 usage의 추론 토큰 항목을 확인해 보세요. 질문 난이도에 따라 일반 모델과 추론 모델을 라우팅하는 게 흔한 해결책이에요." },
    ],
    tables: [{
      title: "모델 계열 비교 (일반적 경향)",
      head: ["계열", "강점", "약점", "예시 작업"],
      rows: [
        ["범용(GPT)", "빠름·다재다능", "복잡한 추론에서 실수", "대화·요약·작문"],
        ["추론(o 등)", "수학·코딩·계획", "지연·비용 ↑", "버그 분석·복잡한 판단"],
        ["소형(mini·nano)", "저렴·빠름", "품질 한계", "분류·추출·라우팅"],
      ],
    }],
    terms: [
      ["추론 모델", "답하기 전 내부적으로 길게 사고하도록 학습된 모델"],
      ["추론 토큰", "내부 사고에 쓰이는, 보통 보이지 않는 출력 토큰"],
      ["스냅샷 버전", "날짜 등으로 고정된 특정 모델 버전"],
      ["deprecation", "모델·기능의 지원 종료 예고"],
    ],
  },

  /* ---------- 4-2 Responses API ---------- */
  {
    id: "responses-api", file: "ch4/02-responses-api.html",
    title: "OpenAI Responses API",
    summary: "텍스트 생성·멀티모달 입력·내장 도구·대화 상태를 하나의 엔드포인트로 다루는 OpenAI의 최신 기본 API",
    analogy: {
      icon: "🧑‍💼", title: "만능 비서 창구",
      text: [
        "예전 창구(Chat Completions)는 <b>대화만</b> 받아 주는 곳이었어요. 검색이나 파일 찾기가 필요하면 다른 창구를 직접 돌아다녀야 했죠.",
        "Responses API는 <b>통합 창구</b>예요. 질문을 넣으면 필요할 때 웹 검색·파일 검색 같은 도구를 알아서 쓰고, 이전 대화도 번호표(이전 응답 ID)로 이어 받아 줘요.",
      ],
    },
    scene: {
      nodes: [
        { id: "app", icon: "🖥️", label: "우리 서버", x: 70, y: 180, size: 50 },
        { id: "api", kind: "box", label: "POST /v1/responses", x: 200, y: 155, w: 200, h: 50, color: "blue" },
        { id: "m", icon: "🧠", label: "모델", x: 500, y: 180, size: 50 },
        { id: "tools", kind: "box", label: "내장 도구: 웹 검색 · 파일 검색 · 코드 실행 …", x: 440, y: 50, w: 330, h: 46, color: "purple", hidden: true },
        { id: "fn", kind: "box", label: "우리 함수 (function calling)", x: 560, y: 270, w: 210, h: 46, color: "green", hidden: true },
        { id: "st", kind: "box", label: "previous_response_id로 대화 연결", x: 140, y: 270, w: 270, h: 46, color: "orange", hidden: true },
      ],
      links: [{ from: "app", to: "api" }, { from: "api", to: "m" }, { id: "lt", from: "m", to: "tools", hidden: true }, { id: "lf", from: "m", to: "fn", hidden: true }, { id: "ls", from: "api", to: "st", dashed: true, hidden: true }],
    },
    steps: [
      { title: "하나의 요청", text: "model, <b>input</b>(텍스트 또는 텍스트+이미지 등), instructions(시스템 지시)를 보내면 응답 객체가 와요. 결과 텍스트는 output 배열(SDK에선 output_text 편의 속성)에 담겨요.",
        do: [{ move: [{ path: "app api m", label: "input", color: "blue" }, { path: "m api app", label: "output", color: "blue", delay: 900 }] }] },
      { title: "내장 도구", text: "tools에 <b>웹 검색·파일 검색</b> 같은 OpenAI 호스팅 도구를 지정하면, 모델이 필요할 때 서버 쪽에서 직접 실행해 결과를 반영해요.",
        do: [{ show: "tools lt" }, { move: { path: "m tools", label: "검색 실행", color: "purple" } }] },
      { title: "우리 함수 호출", text: "우리 시스템의 기능(주문 조회 등)은 <b>함수 정의</b>로 등록해요. 모델이 호출을 요청하면 우리 서버가 실행하고 결과를 다시 보내요(챕터 13).",
        do: [{ show: "fn lf" }, { move: { path: "m fn", label: "함수 호출 요청", color: "green" } }] },
      { title: "대화 상태", text: "이전 응답 ID(<b>previous_response_id</b>)를 넘기면 대화 기록을 매번 다시 보내지 않아도 이어져요. 저장 여부는 store 옵션 등으로 정해요. 물론 직접 기록을 관리해 보내도 돼요.",
        do: [{ show: "st ls" }, { hl: "st" }] },
      { title: "Chat Completions와의 관계", text: "기존 <b>Chat Completions</b>(messages 배열)도 계속 널리 쓰이고 많은 호환 API의 표준이에요. OpenAI는 새 프로젝트에 Responses API를 권장하고, 예전 Assistants API는 이쪽으로 대체하는 방향이에요.",
        do: [{ note: { id: "n1", x: 250, y: 30, text: "신규 = Responses 권장", color: "blue" } }] },
    ],
    explain: [
      "<b>Responses API</b>는 OpenAI가 Chat Completions 이후 내놓은 통합 API예요. 하나의 엔드포인트에서 텍스트·이미지·파일 입력, 구조화 출력, 함수 호출, 그리고 OpenAI가 호스팅하는 <b>내장 도구</b>(웹 검색, 파일 검색, 코드 실행 등 — 제공 범위는 변할 수 있음)를 다뤄요. 응답은 메시지·도구 호출·추론 요약 같은 <b>여러 종류의 출력 항목(item)</b> 배열로 와요.",
      "<b>상태 관리</b>가 큰 차이예요. Chat Completions는 완전히 stateless라 매번 전체 messages를 보내야 했지만, Responses API는 응답을 저장해 두고 <b>previous_response_id</b>로 다음 요청을 이어 갈 수 있어요(Conversations 같은 별도 객체를 쓰는 방식도 있음). 단, 데이터 보관 정책이 중요한 서비스라면 저장 옵션과 보관 기간을 확인하고, 필요하면 직접 기록을 관리하세요.",
      "<b>선택 가이드</b>: 새로 만드는 OpenAI 기반 기능, 특히 도구·에이전트·추론 모델을 쓰는 경우는 Responses API가 기본이에요. 여러 제공자를 바꿔 가며 쓰거나 OpenAI 호환 API(4-7)와 코드를 공유하려면 Chat Completions 형식이 여전히 편해요. 두 API 모두 스트리밍을 지원하지만 <b>이벤트 형식이 달라요</b>.",
    ],
    points: [
      "Responses API = OpenAI의 <b>통합 기본 API</b>",
      "<b>input · instructions · tools</b>로 요청",
      "<b>내장 도구</b>(검색 등) + <b>우리 함수</b> 호출",
      "<b>previous_response_id</b>로 대화 이어 가기",
      "Chat Completions는 <b>호환 표준</b>으로 여전히 중요",
    ],
    practice: [
      { tag: "Django", text: "공식 Python SDK로 client.responses.create(model=..., instructions=..., input=...)를 호출하고 response.output_text를 쓰는 것이 기본 형태예요. 응답의 id와 usage를 DB에 저장해 두면 이후 대화 연결과 비용 추적에 함께 쓸 수 있어요." },
      { tag: "실무", text: "웹 검색 같은 내장 도구는 편리하지만 호출당 추가 비용과 지연이 생기고, 결과 출처를 통제하기 어려워요. 사내 데이터라면 자체 RAG나 함수 호출로 범위를 명확히 하는 것이 안전해요." },
    ],
    tables: [{
      title: "Chat Completions vs Responses",
      head: ["", "Chat Completions", "Responses"],
      rows: [
        ["입력", "messages 배열", "input (+ instructions)"],
        ["대화 상태", "매번 전체 전송", "previous_response_id 등 서버 저장 가능"],
        ["내장 도구", "없음", "웹·파일 검색 등"],
        ["출력", "choices[].message", "output 항목 배열"],
        ["호환성", "많은 타사 API가 같은 형식", "OpenAI 중심 (일부 호환 확산 중)"],
      ],
    }],
    terms: [
      ["Responses API", "OpenAI의 통합 응답 생성 API"],
      ["Chat Completions", "messages 배열 기반의 기존 대화 API"],
      ["previous_response_id", "이전 응답과 대화를 잇는 식별자"],
      ["내장 도구", "제공자 서버에서 실행되는 검색 등 도구"],
    ],
  },

  /* ---------- 4-3 Vision ---------- */
  {
    id: "vision", file: "ch4/03-vision.html",
    title: "OpenAI Vision (이미지 입력)",
    summary: "텍스트와 함께 이미지를 입력해 사진·스크린샷·문서를 이해하게 한다",
    analogy: {
      icon: "👀", title: "사진 보여 주며 물어보기",
      text: [
        "전화로 '이상한 소리가 나요'라고 설명하는 것보다 <b>사진 한 장 보내며 물어보는 게</b> 훨씬 빠르죠.",
        "Vision 기능은 모델에게 <b>눈</b>을 준 거예요. 영수증·차트·화면 캡처를 보고 내용을 읽고, 설명하고, 판단해요.",
      ],
    },
    scene: {
      nodes: [
        { id: "img", icon: "🧾", label: "영수증 사진", x: 70, y: 110, size: 50 },
        { id: "txt", kind: "box", label: "질문: 합계와 날짜를 JSON으로", x: 20, y: 230, w: 220, h: 46, color: "blue" },
        { id: "req", kind: "box", label: "input: [텍스트, 이미지(URL·base64)]", x: 280, y: 155, w: 260, h: 50, color: "orange" },
        { id: "m", icon: "🧠", label: "멀티모달 모델", x: 650, y: 180, size: 50 },
        { id: "out", kind: "box", label: "{ total: 12,800, date: 2026-11-01 }", x: 480, y: 270, w: 290, h: 46, color: "green", hidden: true },
        { id: "det", kind: "box", label: "detail: low(저렴) / high(정밀)", x: 300, y: 50, w: 240, h: 44, color: "purple", hidden: true },
      ],
      links: [{ from: "img", to: "req" }, { from: "txt", to: "req" }, { from: "req", to: "m" }, { id: "lo", from: "m", to: "out", hidden: true }],
    },
    steps: [
      { title: "이미지와 텍스트 함께", text: "입력에 텍스트와 이미지를 <b>함께</b> 넣어요. 이미지는 공개 URL이나 <b>base64 데이터 URL</b>, 또는 업로드한 파일 ID로 전달해요.",
        do: [{ move: [{ path: "img req", label: "이미지", color: "orange" }, { path: "txt req", label: "질문", color: "blue", delay: 400 }] }] },
      { title: "모델이 본다", text: "이미지도 내부적으로 <b>토큰으로 환산</b>되어 처리돼요. 그래서 이미지 크기와 개수만큼 입력 비용이 들어요.",
        do: [{ move: { path: "req m", label: "멀티모달 입력", color: "orange" } }] },
      { title: "해상도 옵션", text: "<b>detail</b> 같은 옵션으로 저해상도(빠르고 저렴)·고해상도(작은 글씨까지)를 고를 수 있어요. 문서 OCR엔 높게, 대략적 분류엔 낮게.",
        do: [{ show: "det" }, { hl: "det" }] },
      { title: "구조화된 결과", text: "구조화 출력과 결합하면 영수증·명함·송장에서 <b>필드를 바로 추출</b>할 수 있어요.",
        do: [{ show: "out lo" }, { move: { path: "m out", label: "JSON", color: "green" } }] },
      { title: "한계", text: "작은 글씨·회전된 이미지·정밀한 위치·개수 세기·전문 의료 판독 등에는 약하거나 부정확할 수 있어요. 중요 데이터는 <b>사람 확인</b>이나 검증 로직을 둬요.",
        do: [{ note: { id: "n1", x: 150, y: 330, text: "정밀 판독은 검증 필요", color: "red" } }] },
    ],
    explain: [
      "OpenAI의 GPT 계열 모델 다수는 <b>이미지 입력</b>을 지원해요(한때 'Vision API'라고 불렸지만 지금은 일반 텍스트 생성 API에 통합된 기능이에요). Responses API나 Chat Completions의 입력에 이미지 항목을 넣으면 되고, 한 요청에 여러 장도 넣을 수 있어요. PDF 같은 파일 입력을 지원하는 모델도 있어요.",
      "<b>비용과 해상도</b>: 이미지는 크기에 따라 토큰으로 환산되어 과금돼요. 고해상도 모드는 이미지를 타일로 나눠 세밀하게 보지만 토큰이 많이 들어요. 업로드 전에 서버에서 적당한 크기로 줄이면 비용과 지연을 아낄 수 있어요. 정확한 계산 방식은 모델마다 다르니 문서를 확인하세요.",
      "<b>대표 활용</b>: 영수증·송장·명함 정보 추출, 스크린샷 기반 버그 리포트 요약, 차트·표 해석, 상품 사진 태깅, UI 디자인 피드백, 손글씨 메모 디지털화. 주의할 점은 개인정보가 담긴 이미지(신분증 등)의 전송 정책, 이미지 속 텍스트를 통한 <b>프롬프트 인젝션</b> 가능성(챕터 16), 그리고 정밀 판독의 한계예요.",
    ],
    points: [
      "이미지는 <b>텍스트와 함께</b> 입력 (URL·base64·파일 ID)",
      "이미지도 <b>토큰으로 환산</b>되어 과금",
      "<b>detail(해상도)</b>로 비용·정밀도 조절",
      "구조화 출력과 결합 → <b>정보 추출</b>",
      "정밀 판독·개인정보·이미지 속 인젝션 <b>주의</b>",
    ],
    practice: [
      { tag: "Django", text: "경비 정산 기능에서 업로드된 영수증을 Pillow로 리사이즈한 뒤 base64로 보내고, 구조화 출력으로 금액·날짜·가맹점을 받아 폼에 미리 채워 주세요. 사용자는 확인만 하면 돼요." },
      { tag: "React", text: "이미지 업로드 전 미리보기와 함께 '분석 중' 상태를 보여 주고, 추출 결과를 폼 필드에 넣되 사용자가 수정할 수 있게 하는 것이 좋은 UX예요." },
    ],
    tables: [{
      title: "이미지 입력 활용 예",
      head: ["사례", "입력", "출력"],
      rows: [
        ["경비 정산", "영수증 사진", "금액·날짜·가맹점 JSON"],
        ["버그 리포트", "에러 화면 캡처", "현상 요약·재현 단서"],
        ["데이터 분석", "차트 이미지", "추세 설명"],
        ["상품 관리", "상품 사진", "카테고리·속성 태그"],
      ],
    }],
    terms: [
      ["멀티모달", "텍스트·이미지 등 여러 형태의 입력을 다루는 것"],
      ["base64", "바이너리 데이터를 텍스트로 인코딩하는 방식"],
      ["OCR", "이미지 속 글자를 텍스트로 읽어 내는 기술"],
      ["detail", "이미지 처리 해상도 수준 옵션"],
    ],
  },

  /* ---------- 4-4 Embeddings API ---------- */
  {
    id: "embeddings-api", file: "ch4/04-embeddings-api.html",
    title: "OpenAI Embeddings API",
    summary: "텍스트를 의미를 담은 숫자 벡터로 바꿔 주는 API. 검색·추천·분류의 재료가 된다",
    analogy: {
      icon: "🗺️", title: "의미 지도 위의 좌표",
      text: [
        "모든 문장에 <b>지도 좌표</b>를 붙인다고 생각해 보세요. '환불하고 싶어요'와 '돈 돌려받을 수 있나요'는 단어가 달라도 <b>가까운 위치</b>에 찍혀요.",
        "Embeddings API는 문장을 받아 이 좌표(벡터)를 돌려줘요. 좌표 사이 거리를 재면 의미가 얼마나 비슷한지 알 수 있어요.",
      ],
    },
    scene: {
      nodes: [
        { id: "t1", kind: "box", label: "환불하고 싶어요", x: 30, y: 60, w: 180, h: 42, color: "blue" },
        { id: "t2", kind: "box", label: "돈 돌려받을 수 있나요", x: 30, y: 140, w: 180, h: 42, color: "blue" },
        { id: "t3", kind: "box", label: "배송 언제 와요?", x: 30, y: 220, w: 180, h: 42, color: "orange" },
        { id: "api", kind: "box", label: "embeddings 엔드포인트", x: 270, y: 135, w: 190, h: 50, color: "purple" },
        { id: "v", kind: "box", label: "[0.012, -0.08, …] × 수백~수천 차원", x: 500, y: 60, w: 270, h: 46, color: "green", hidden: true },
        { id: "sim", kind: "box", label: "코사인 유사도: 환불↔돈 0.89 · 환불↔배송 0.31", x: 470, y: 220, w: 300, h: 50, color: "red", hidden: true },
      ],
      links: [{ from: "t1", to: "api" }, { from: "t2", to: "api" }, { from: "t3", to: "api" }, { id: "lv", from: "api", to: "v", hidden: true }, { id: "ls", from: "v", to: "sim", hidden: true }],
    },
    steps: [
      { title: "텍스트 보내기", text: "임베딩 모델 이름과 <b>input</b>(문자열 하나 또는 여러 개 배열)을 보내요. 여러 개를 한 번에 보내면 호출 수를 줄일 수 있어요.",
        do: [{ move: [{ path: "t1 api", label: "문장1", color: "blue" }, { path: "t2 api", label: "문장2", color: "blue", delay: 300 }, { path: "t3 api", label: "문장3", color: "orange", delay: 600 }] }] },
      { title: "벡터가 온다", text: "각 입력마다 <b>고정 길이 실수 배열</b>(벡터)이 와요. 차원 수는 모델마다 다르고, 일부 모델은 dimensions 옵션으로 줄일 수 있어요.",
        do: [{ show: "v lv" }, { move: { path: "api v", label: "벡터 3개", color: "green" } }] },
      { title: "유사도 계산", text: "두 벡터의 <b>코사인 유사도</b>로 의미가 얼마나 가까운지 계산해요. '환불'과 '돈 돌려받기'는 높고, '배송'은 낮아요.",
        do: [{ show: "sim ls" }, { hl: "sim" }] },
      { title: "어디에 쓰나", text: "의미 검색, RAG, 중복 문의 묶기, 추천, 분류, 이상 탐지. 벡터는 <b>벡터 DB</b>에 저장해 빠르게 찾아요(챕터 10·11).",
        do: [{ note: { id: "n1", x: 640, y: 150, text: "→ 벡터 DB에 저장", color: "purple" } }] },
      { title: "모델을 바꾸면", text: "임베딩 모델이 다르면 <b>벡터 공간도 달라서</b> 섞어 쓸 수 없어요. 모델을 바꾸면 전체 문서를 다시 임베딩해야 해요.",
        do: [{ hl: "api" }, { note: { id: "n2", x: 365, y: 290, text: "모델 변경 = 전체 재임베딩", color: "red" } }] },
    ],
    explain: [
      "<b>Embeddings API</b>는 텍스트를 받아 의미를 표현하는 <b>밀집 벡터(dense vector)</b>를 돌려줘요. OpenAI는 소형(저렴·빠름)과 대형(정확도 ↑) 임베딩 모델을 제공해 왔고, 최근 모델은 <b>dimensions</b> 파라미터로 출력 차원을 줄여 저장 공간·검색 속도를 아낄 수 있어요. 요금은 입력 토큰 기준이며 생성 모델보다 훨씬 저렴한 편이에요.",
      "<b>유사도 측정</b>: 보통 코사인 유사도를 써요. OpenAI 임베딩은 길이가 1로 정규화되어 있어 내적(dot product)과 코사인 유사도가 같은 값이 돼요. 값이 1에 가까울수록 의미가 비슷해요. 절대적인 '몇 이상이면 같은 의미'라는 기준은 없으니 데이터로 임계값을 정해야 해요.",
      "<b>운영 주의점</b>: (1) 입력 길이 한도가 있어 긴 문서는 <b>청크로 나눠</b> 임베딩해요(챕터 12). (2) 대량 임베딩은 배치 요청·Batch API로 비용과 레이트 리밋을 관리해요. (3) 임베딩 모델명과 차원을 문서와 함께 저장해 두고, 모델을 바꿀 땐 <b>전체 재색인</b> 계획을 세워요. (4) 질의와 문서는 같은 모델로 임베딩해야 해요.",
    ],
    points: [
      "임베딩 = 텍스트 → <b>의미 벡터</b>",
      "<b>코사인 유사도</b>로 의미 거리 측정",
      "<b>dimensions</b>로 차원 축소 가능 (모델에 따라)",
      "생성 모델보다 <b>훨씬 저렴</b>, 입력 토큰 과금",
      "모델 변경 시 <b>전체 재임베딩</b>",
    ],
    practice: [
      { tag: "Django", text: "PostgreSQL을 쓰고 있다면 pgvector 확장으로 Document 모델에 VectorField를 추가해 임베딩을 저장하고, 코사인 거리로 정렬해 의미 검색을 바로 구현할 수 있어요. 별도 벡터 DB 없이 시작하기 좋아요." },
      { tag: "실무", text: "FAQ 수백 개를 미리 임베딩해 두고 새 문의를 임베딩해 가장 가까운 FAQ를 추천하면, 생성 모델 호출 없이도 저렴하게 '비슷한 질문' 기능을 만들 수 있어요." },
    ],
    tables: [{
      title: "임베딩 사용 흐름",
      head: ["단계", "하는 일"],
      rows: [
        ["색인", "문서를 청크로 나눠 임베딩 → 벡터 저장"],
        ["질의", "질문을 같은 모델로 임베딩"],
        ["검색", "코사인 유사도 상위 k개 찾기"],
        ["활용", "RAG 입력·추천·중복 묶기"],
      ],
    }],
    terms: [
      ["임베딩", "텍스트 의미를 담은 고정 길이 벡터"],
      ["코사인 유사도", "두 벡터 방향의 유사 정도 (-1~1)"],
      ["차원(dimension)", "벡터를 이루는 숫자의 개수"],
      ["정규화", "벡터 길이를 1로 맞추는 처리"],
    ],
  },

  /* ---------- 4-5 이미지 생성 API ---------- */
  {
    id: "image-gen", file: "ch4/05-image-gen.html",
    title: "DALL·E와 이미지 생성 API",
    summary: "텍스트 설명으로 이미지를 만들거나, 기존 이미지를 지시대로 편집한다",
    analogy: {
      icon: "🎨", title: "말로 주문하는 일러스트레이터",
      text: [
        "'노을 지는 바다 위 작은 등대, 수채화풍'이라고 말하면 <b>그림을 그려 주는 화가</b>예요.",
        "이미 있는 그림을 주고 '하늘만 밤으로 바꿔 줘'라고 하면 <b>부분 수정</b>도 해 줘요. 다만 화가마다 잘 그리는 스타일과 실수하는 부분(글자·손가락 등)이 있어요.",
      ],
    },
    scene: {
      nodes: [
        { id: "p", kind: "box", label: "프롬프트: 등대, 노을, 수채화풍", x: 30, y: 60, w: 250, h: 46, color: "blue" },
        { id: "opt", kind: "box", label: "옵션: 크기 · 품질 · 개수 · 형식", x: 30, y: 150, w: 250, h: 46, color: "orange" },
        { id: "api", kind: "box", label: "이미지 생성 엔드포인트", x: 330, y: 105, w: 200, h: 50, color: "purple" },
        { id: "img", icon: "🖼️", label: "생성 이미지 (URL·base64)", x: 680, y: 130, size: 54 },
        { id: "edit", kind: "box", label: "편집: 원본 + 지시 (+마스크) → 수정본", x: 280, y: 260, w: 300, h: 46, color: "green", hidden: true },
        { id: "pol", kind: "box", label: "정책 필터 · 권리 확인", x: 600, y: 260, w: 180, h: 46, color: "red", hidden: true },
      ],
      links: [{ from: "p", to: "api" }, { from: "opt", to: "api" }, { from: "api", to: "img" }, { id: "le", from: "edit", to: "api", hidden: true }],
    },
    steps: [
      { title: "프롬프트로 생성", text: "원하는 장면을 <b>구체적으로 묘사</b>한 프롬프트를 보내요. 대상·구도·스타일·조명·색감을 명확히 할수록 결과가 좋아요.",
        do: [{ move: { path: "p api", label: "설명", color: "blue" } }] },
      { title: "옵션", text: "<b>크기(비율), 품질, 생성 개수, 출력 형식</b>(URL 또는 base64) 등을 지정해요. 품질이 높을수록 비용과 시간이 늘어요.",
        do: [{ move: { path: "opt api", label: "size·quality", color: "orange" } }] },
      { title: "이미지 받기", text: "생성된 이미지를 URL 또는 base64로 받아요. URL은 <b>유효 기간이 짧을 수 있어</b> 우리 스토리지(S3 등)에 바로 저장하는 게 안전해요.",
        do: [{ move: { path: "api img", label: "이미지", color: "purple" } }] },
      { title: "편집", text: "원본 이미지와 지시(필요하면 수정할 영역을 표시한 <b>마스크</b>)를 보내 일부만 바꾸거나 스타일을 변환할 수 있어요.",
        do: [{ show: "edit le" }, { move: { path: "edit api", label: "원본+지시", color: "green" } }] },
      { title: "정책과 권리", text: "실존 인물·상표·폭력물 등은 <b>정책 필터</b>로 거절될 수 있어요. 생성물의 상업적 이용은 약관·저작권·초상권을 확인해요.",
        do: [{ show: "pol" }, { hl: "pol" }] },
    ],
    explain: [
      "<b>DALL·E</b>는 OpenAI의 텍스트-이미지 생성 모델 계열이고, 이후 GPT 기반의 이미지 생성 모델(gpt-image 계열 등)이 나와 더 정확한 지시 이행과 이미지 속 글자 표현을 내세우고 있어요. API로는 <b>생성(generations)</b>과 <b>편집(edits)</b> 기능을 제공하며, Responses API에서 이미지 생성을 도구로 쓰는 방식도 있어요. 구체적인 모델·옵션·지원 상태는 시기에 따라 바뀌므로 문서를 확인하세요.",
      "<b>좋은 이미지 프롬프트</b>: 주제(무엇), 구성(어디에·어떤 구도), 스타일(사진·수채화·3D·플랫 일러스트), 조명·색감, 용도(배너·아이콘)를 구체적으로 써요. 이미지 안에 넣을 문구는 따옴표로 정확히 적고, 원하지 않는 요소도 명시해요. 같은 프롬프트로 여러 장을 만들어 고르는 것도 일반적이에요.",
      "<b>운영 고려</b>: 이미지 생성은 텍스트보다 <b>느리고 비싸서</b> 비동기 작업·진행 표시가 필요해요. 결과는 자체 스토리지에 저장하고, 생성 프롬프트와 모델 정보를 메타데이터로 남겨요. 콘텐츠 정책 위반 요청은 거절되므로 에러 처리를 해 두고, 사용자 생성 콘텐츠라면 모더레이션(챕터 16)을 함께 둬요.",
    ],
    points: [
      "<b>생성</b>(텍스트→이미지)과 <b>편집</b>(원본+지시) 두 가지",
      "프롬프트는 <b>주제·구도·스타일·조명</b>을 구체적으로",
      "<b>크기·품질·개수</b>로 비용 조절",
      "결과 URL은 <b>바로 자체 스토리지에 저장</b>",
      "정책 필터·<b>저작권·초상권</b> 확인",
    ],
    practice: [
      { tag: "Django", text: "이미지 생성 요청은 Celery 작업으로 넘기고, 완료되면 S3에 저장한 뒤 모델 레코드에 경로·프롬프트·모델명을 기록하세요. 웹 요청 안에서 기다리면 타임아웃이 나기 쉬워요." },
      { tag: "AWS", text: "생성된 이미지를 S3에 올리고 CloudFront로 배포하면, 짧은 유효 기간의 원본 URL에 의존하지 않고 안정적으로 서비스할 수 있어요." },
    ],
    tables: [{
      title: "이미지 API 기능",
      head: ["기능", "입력", "용도"],
      rows: [
        ["생성", "텍스트 프롬프트", "일러스트·배너·시안"],
        ["편집", "원본 + 지시 (+마스크)", "배경 교체·부분 수정"],
        ["이미지 이해", "이미지 + 질문", "설명·추출 (4-3 Vision)"],
      ],
    }],
    terms: [
      ["텍스트-이미지 생성", "텍스트 설명으로 이미지를 만드는 것"],
      ["마스크", "편집할 영역을 표시한 이미지"],
      ["인페인팅", "이미지 일부를 지시대로 다시 그리는 편집"],
      ["콘텐츠 정책", "생성이 금지된 내용에 대한 제공자 규칙"],
    ],
  },

  /* ---------- 4-6 Whisper ---------- */
  {
    id: "whisper", file: "ch4/06-whisper.html",
    title: "Whisper와 음성 API",
    summary: "음성 파일을 텍스트로 받아쓰고(STT), 필요하면 번역하며, 반대로 텍스트를 음성으로 만든다(TTS)",
    analogy: {
      icon: "📝", title: "속기사와 낭독자",
      text: [
        "Whisper는 <b>여러 언어를 알아듣는 속기사</b>예요. 회의 녹음을 주면 받아써 주고, 원하면 영어로 번역해서 적어 줘요.",
        "TTS는 그 반대로, 원고를 주면 <b>자연스럽게 읽어 주는 낭독자</b>예요. 둘을 LLM과 이으면 음성 비서가 돼요.",
      ],
    },
    scene: {
      nodes: [
        { id: "mic", icon: "🎙️", label: "회의 녹음 (mp3)", x: 70, y: 110, size: 50 },
        { id: "stt", kind: "box", label: "음성 → 텍스트 (Whisper 등)", x: 160, y: 85, w: 230, h: 50, color: "purple" },
        { id: "txt", kind: "box", label: "전사본 (+타임스탬프)", x: 450, y: 85, w: 200, h: 50, color: "blue" },
        { id: "llm", icon: "🧠", label: "LLM 요약", x: 710, y: 110, size: 46, hidden: true },
        { id: "tts", kind: "box", label: "텍스트 → 음성 (TTS)", x: 450, y: 240, w: 200, h: 50, color: "green", hidden: true },
        { id: "spk", icon: "🔊", label: "음성 응답", x: 240, y: 265, size: 46, hidden: true },
      ],
      links: [{ from: "mic", to: "stt" }, { from: "stt", to: "txt" }, { id: "ll", from: "txt", to: "llm", hidden: true }, { id: "lt", from: "tts", to: "spk", hidden: true }],
    },
    steps: [
      { title: "파일 업로드", text: "음성 파일(mp3·wav·m4a 등)을 전사 엔드포인트에 <b>업로드</b>해요. 파일 크기 제한이 있어 긴 녹음은 나눠서 보내요.",
        do: [{ move: { path: "mic stt", label: "audio", color: "purple" } }] },
      { title: "전사", text: "모델이 언어를 감지해 <b>텍스트로 받아써요</b>. 언어를 지정하거나, 고유명사·전문 용어를 프롬프트로 알려 주면 정확도가 올라가요.",
        do: [{ move: { path: "stt txt", label: "텍스트", color: "blue" } }] },
      { title: "형식과 번역", text: "출력 형식으로 일반 텍스트, JSON, <b>자막 형식(SRT·VTT)</b>, 단어·구간 타임스탬프를 고를 수 있어요(모델별 지원 상이). 영어로의 번역 엔드포인트도 있어요.",
        do: [{ hl: "txt" }] },
      { title: "LLM과 연결", text: "전사본을 LLM에 넘기면 <b>요약·결정 사항·할 일 추출</b>이 가능해요. 회의록 자동화의 기본 파이프라인이에요.",
        do: [{ show: "llm ll" }, { move: { path: "txt llm", label: "전사본", color: "blue" } }] },
      { title: "음성으로 답하기", text: "<b>TTS</b> 엔드포인트로 텍스트를 여러 목소리의 음성으로 바꿀 수 있어요. 실시간 대화에는 음성을 직접 주고받는 <b>Realtime API</b> 같은 별도 방식도 있어요.",
        do: [{ show: "tts spk lt" }, { move: { path: "tts spk", label: "mp3", color: "green" } }] },
    ],
    explain: [
      "<b>Whisper</b>는 OpenAI가 공개한 다국어 음성 인식 모델로, API(전사·번역 엔드포인트)로도 제공되고 <b>오픈 웨이트</b>로 공개되어 직접 실행할 수도 있어요. 이후 GPT 기반의 새 전사 모델들도 같은 엔드포인트에서 제공되고 있어요. 다국어 인식, 자동 언어 감지, 영어 번역, 타임스탬프 출력 등을 지원해요(기능 지원은 모델별로 달라요).",
      "<b>정확도 높이기</b>: 언어를 명시하고, 프롬프트에 고유명사·회사 용어를 넣고, 잡음이 적은 녹음을 쓰고, 긴 파일은 무음 구간 기준으로 나눠요. 화자 구분(누가 말했는지)은 기본 전사만으로는 안 되는 경우가 많아, 화자 분리(diarization)를 지원하는 모델이나 별도 도구를 써야 해요.",
      "<b>TTS와 실시간 음성</b>: TTS 엔드포인트는 텍스트를 미리 정의된 목소리로 합성해요. 음성 비서처럼 지연이 중요한 서비스는 STT → LLM → TTS를 순서대로 잇는 대신, 음성 입출력을 직접 다루는 실시간(Realtime) API를 쓰기도 해요. 음성 데이터는 개인정보가 될 수 있으므로 녹음 동의와 보관 정책을 꼭 확인하세요.",
    ],
    points: [
      "<b>STT</b>: 음성 → 텍스트, 다국어·자동 감지",
      "<b>자막 형식·타임스탬프</b> 출력 가능 (모델별)",
      "언어 지정·<b>용어 프롬프트</b>로 정확도 ↑",
      "Whisper는 <b>오픈 웨이트</b>로도 실행 가능",
      "<b>TTS</b>·실시간 API로 음성 응답",
    ],
    practice: [
      { tag: "실무", text: "Teams·Zoom 회의 녹음을 자동으로 받아써 요약하는 도구라면 'STT → 타임스탬프 포함 전사 → LLM 요약·할 일 추출' 파이프라인이 기본이에요. 일본어 회의라면 언어를 ja로 지정하고 사내 용어 목록을 프롬프트로 넣어 보세요." },
      { tag: "Django", text: "업로드된 음성은 ffmpeg로 일정 길이로 나누고 각 조각을 비동기로 전사한 뒤, 오프셋을 더해 타임스탬프를 이어 붙이면 긴 녹음도 처리할 수 있어요." },
    ],
    tables: [{
      title: "음성 관련 기능",
      head: ["기능", "입력 → 출력", "활용"],
      rows: [
        ["전사 (STT)", "음성 → 같은 언어 텍스트", "회의록·자막"],
        ["번역", "음성 → 영어 텍스트", "다국어 회의"],
        ["TTS", "텍스트 → 음성", "안내 음성·낭독"],
        ["실시간", "음성 ↔ 음성", "음성 비서·상담"],
      ],
    }],
    terms: [
      ["STT / ASR", "음성을 텍스트로 바꾸는 음성 인식"],
      ["전사(transcription)", "음성 내용을 글로 받아 적는 것"],
      ["화자 분리", "누가 언제 말했는지 구분하는 것 (diarization)"],
      ["SRT / VTT", "타임코드가 포함된 자막 파일 형식"],
    ],
  },

  /* ---------- 4-7 OpenAI 호환 API와 OpenRouter ---------- */
  {
    id: "compatible", file: "ch4/07-compatible.html",
    title: "OpenAI 호환 API와 OpenRouter",
    summary: "많은 제공자가 OpenAI와 같은 요청 형식을 지원해, base_url만 바꿔 여러 모델을 쓸 수 있다",
    analogy: {
      icon: "🔌", title: "표준 콘센트와 멀티 어댑터",
      text: [
        "OpenAI API 형식은 일종의 <b>표준 콘센트 모양</b>이 됐어요. 다른 회사들도 같은 모양으로 맞춰 두면, 우리 플러그(코드)를 그대로 꽂을 수 있어요.",
        "<b>OpenRouter</b>는 여러 나라 콘센트를 하나로 모은 <b>멀티 어댑터</b>예요. 키 하나로 여러 회사의 모델을 같은 방식으로 꽂아 쓸 수 있어요.",
      ],
    },
    scene: {
      nodes: [
        { id: "code", kind: "box", label: "OpenAI SDK 코드 (같은 형식)", x: 30, y: 155, w: 220, h: 50, color: "blue" },
        { id: "oa", kind: "box", label: "OpenAI", x: 330, y: 40, w: 150, h: 40, color: "green" },
        { id: "or", kind: "box", label: "OpenRouter", x: 330, y: 160, w: 150, h: 40, color: "purple" },
        { id: "loc", kind: "box", label: "Ollama · vLLM (로컬)", x: 330, y: 280, w: 150, h: 40, color: "orange" },
        { id: "m1", kind: "box", label: "Anthropic 모델", x: 570, y: 100, w: 190, h: 36, color: "red", hidden: true },
        { id: "m2", kind: "box", label: "Google 모델", x: 570, y: 160, w: 190, h: 36, color: "blue", hidden: true },
        { id: "m3", kind: "box", label: "오픈 모델들", x: 570, y: 220, w: 190, h: 36, color: "green", hidden: true },
      ],
      links: [{ from: "code", to: "oa" }, { from: "code", to: "or" }, { from: "code", to: "loc" }, { id: "l1", from: "or", to: "m1", hidden: true }, { id: "l2", from: "or", to: "m2", hidden: true }, { id: "l3", from: "or", to: "m3", hidden: true }],
    },
    steps: [
      { title: "사실상의 표준", text: "Chat Completions 형식(messages 배열)은 너무 널리 쓰여서 많은 제공자·도구가 <b>같은 형식의 엔드포인트</b>를 제공해요.",
        do: [{ hl: "code" }, { move: { path: "code oa", label: "chat.completions", color: "green" } }] },
      { title: "base_url만 바꾸기", text: "OpenAI SDK의 <b>base_url</b>과 API 키, 모델명만 바꾸면 다른 제공자나 로컬 서버(Ollama·vLLM·LM Studio)로 요청을 보낼 수 있어요.",
        do: [{ move: { path: "code loc", label: "base_url=localhost", color: "orange" } }] },
      { title: "OpenRouter", text: "<b>OpenRouter</b>는 여러 회사의 모델을 하나의 OpenAI 호환 API와 하나의 키·청구서로 쓰게 해 주는 중개 서비스예요.",
        do: [{ show: "m1 m2 m3 l1 l2 l3" }, { move: { path: "code or", label: "model: 제공자/모델명", color: "purple" } }] },
      { title: "라우팅과 폴백", text: "같은 모델을 여러 호스팅 업체 중에서 고르거나, 장애 시 다른 제공자로 넘기는 <b>폴백</b> 같은 기능을 제공해요. 모델 비교 실험에도 편해요.",
        do: [{ move: [{ path: "or m1", label: "요청", color: "red" }, { path: "or m3", label: "폴백", color: "green", delay: 700 }] }] },
      { title: "'호환'의 한계", text: "기본 대화는 같아도 <b>도구 호출·구조화 출력·스트리밍 이벤트·멀티모달</b> 세부는 제공자마다 다를 수 있어요. 중개를 거치면 데이터 경로와 지연도 하나 늘어요.",
        do: [{ note: { id: "n1", x: 140, y: 290, text: "세부 기능은 확인 필요", color: "red" } }] },
    ],
    explain: [
      "<b>OpenAI 호환 API</b>는 OpenAI의 Chat Completions(일부는 Responses·Embeddings까지) 요청·응답 형식을 따르는 엔드포인트예요. Google Gemini, Mistral, DeepSeek 등 여러 상용 제공자와 Ollama·vLLM·LM Studio 같은 로컬 추론 서버가 이런 엔드포인트를 제공해요. 덕분에 기존 코드와 OpenAI SDK, LangChain 같은 프레임워크를 거의 그대로 재사용할 수 있어요.",
      "<b>OpenRouter</b>는 수백 개의 모델을 하나의 OpenAI 호환 API로 묶어 제공하는 <b>모델 게이트웨이/중개 서비스</b>예요. 하나의 키와 크레딧으로 여러 제공자를 쓰고, 모델별 가격·지연을 비교하고, 제공자 선택·폴백 같은 라우팅 옵션을 쓸 수 있어요. 비슷한 역할을 자체 호스팅으로 하는 LiteLLM 같은 오픈소스 프록시도 있어요.",
      "<b>주의점</b>: (1) '호환'은 보통 핵심 기능 위주라 고급 기능(도구 호출 세부, 추론 설정, 캐싱, 이미지 입력)은 제공자 고유 API가 더 완전할 수 있어요. (2) 게이트웨이를 거치면 <b>데이터가 한 곳을 더 지나므로</b> 데이터 정책·보관·리전을 확인해야 해요. (3) 같은 모델명이라도 호스팅 업체에 따라 양자화·설정이 달라 품질이 다를 수 있어요.",
    ],
    points: [
      "Chat Completions 형식 = <b>사실상의 표준</b>",
      "<b>base_url·키·모델명</b>만 바꿔 제공자 전환",
      "로컬 서버(Ollama·vLLM)도 <b>같은 코드로</b>",
      "<b>OpenRouter</b>: 키 하나로 여러 모델, 라우팅·폴백",
      "고급 기능·데이터 경로는 <b>제공자별 확인</b>",
    ],
    practice: [
      { tag: "Django", text: "LLM 클라이언트를 만들 때 base_url·api_key·model을 설정에서 읽도록 하면, 개발 중엔 로컬 Ollama로, 운영에선 상용 API로 같은 코드를 돌릴 수 있어요. 개발 단계의 API 비용을 아끼는 데도 좋아요." },
      { tag: "실무", text: "여러 모델을 평가 세트로 비교할 때 OpenRouter를 쓰면 제공자마다 계정·SDK를 따로 준비하지 않아도 돼요. 다만 운영 환경에 들일 땐 데이터 정책과 계약 조건을 별도로 검토하세요." },
    ],
    tables: [{
      title: "연결 방식 비교",
      head: ["방식", "장점", "단점"],
      rows: [
        ["제공자 고유 API", "모든 기능·최신 기능", "제공자마다 코드 다름"],
        ["OpenAI 호환 엔드포인트", "코드 재사용", "고급 기능 차이"],
        ["게이트웨이 (OpenRouter 등)", "키 하나·비교·폴백", "중개 경로·정책 확인"],
        ["자체 프록시 (LiteLLM 등)", "통제·로깅 일원화", "직접 운영"],
      ],
    }],
    terms: [
      ["OpenAI 호환", "OpenAI API와 같은 요청·응답 형식을 지원하는 것"],
      ["base_url", "SDK가 요청을 보낼 API 서버 주소"],
      ["모델 게이트웨이", "여러 모델 제공자를 하나의 API로 묶는 중개 계층"],
      ["폴백", "장애·실패 시 다른 제공자·모델로 넘기는 것"],
    ],
  },
];
