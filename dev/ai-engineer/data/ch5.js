/* 챕터 5. Claude·Gemini·그 밖의 모델 */
window.BOOK.chapters.find((c) => c.id === "ch5").concepts = [
  /* ---------- 5-1 Anthropic Claude ---------- */
  {
    id: "claude", file: "ch5/01-claude.html",
    title: "Anthropic의 Claude",
    summary: "긴 문서 이해·코딩·지시 이행에 강점을 내세우는 Anthropic의 모델 계열. 크기별 등급으로 나뉜다",
    analogy: {
      icon: "📚", title: "꼼꼼한 연구원 팀",
      text: [
        "Claude 계열은 <b>크기가 다른 연구원 팀</b>이에요. 가장 노련한 수석 연구원, 균형 잡힌 중견 연구원, 빠르게 처리하는 신입 연구원이 각각 있어요.",
        "어떤 연구원에게 맡길지는 <b>일의 난이도와 예산</b>에 따라 정해요. 어려운 분석은 수석에게, 대량 분류는 신입에게.",
      ],
    },
    scene: {
      nodes: [
        { id: "app", icon: "🖥️", label: "우리 앱", x: 70, y: 180, size: 50 },
        { id: "big", kind: "box", label: "최상위 등급: 가장 어려운 작업", x: 200, y: 50, w: 270, h: 46, color: "purple" },
        { id: "mid", kind: "box", label: "중간 등급: 품질·속도 균형", x: 200, y: 157, w: 270, h: 46, color: "blue" },
        { id: "small", kind: "box", label: "소형 등급: 빠름·저렴", x: 200, y: 264, w: 270, h: 46, color: "green" },
        { id: "where", kind: "box", label: "Claude API · Bedrock · Vertex AI", x: 510, y: 140, w: 260, h: 80, color: "orange", hidden: true },
      ],
      links: [{ from: "app", to: "big" }, { from: "app", to: "mid" }, { from: "app", to: "small" }],
    },
    steps: [
      { title: "등급별 모델", text: "Claude는 세대마다 <b>최상위·중간·소형</b> 등급의 모델을 내놓아요. 등급이 높을수록 똑똑하지만 느리고 비싸요.",
        do: [{ hl: "big mid small" }] },
      { title: "어려운 작업", text: "복잡한 코딩·긴 문서 분석·다단계 에이전트 작업은 <b>상위 등급</b>이 유리해요. 답 전에 더 생각하게 하는 확장 사고(extended thinking) 기능도 있어요.",
        do: [{ move: { path: "app big", label: "복잡한 분석", color: "purple" } }] },
      { title: "일상 작업", text: "대부분의 대화·요약·작성은 <b>중간 등급</b>, 대량 분류·추출·실시간 응답은 <b>소형 등급</b>이 비용 대비 효율이 좋아요.",
        do: [{ move: [{ path: "app mid", label: "일반 요청", color: "blue" }, { path: "app small", label: "대량 분류", color: "green", delay: 500 }] }] },
      { title: "어디서 쓰나", text: "Anthropic의 <b>Claude API</b>로 직접 쓰거나, <b>AWS Bedrock·Google Vertex AI</b> 같은 클라우드를 통해 쓸 수 있어요. 기존 클라우드 계약·리전·권한 체계에 맞춰 고를 수 있어요.",
        do: [{ show: "where" }, { hl: "where" }] },
      { title: "확인 습관", text: "모델 이름·컨텍스트 길이·가격·기능 지원 범위는 계속 바뀌어요. 구체적인 값은 <b>Anthropic 공식 문서</b>에서 확인해요.",
        do: [{ note: { id: "n1", x: 640, y: 290, text: "최신 정보는 공식 문서", color: "orange" } }] },
    ],
    explain: [
      "<b>Claude</b>는 Anthropic이 만든 LLM 계열이에요. 세대마다 성능·속도·비용이 다른 여러 등급(최상위·중간·소형)으로 제공돼요. 긴 컨텍스트 처리, 코딩, 지시 이행, 도구 사용·에이전트 작업, 이미지·PDF 입력 이해 등을 지원하고, 어려운 문제에서 답 전에 더 깊이 생각하게 하는 <b>확장 사고(extended thinking)</b> 기능을 제공하는 모델도 있어요.",
      "<b>접근 경로</b>: Anthropic의 Claude API(Claude Developer Platform), AWS Bedrock, Google Cloud Vertex AI 등에서 쓸 수 있어요(제공 범위는 시기에 따라 다를 수 있음). 이미 AWS나 GCP를 쓰는 조직이라면 기존 IAM·청구·리전 체계 안에서 쓰는 쪽이 도입이 쉬울 수 있어요. 경로마다 지원 기능과 출시 시점이 조금씩 다를 수 있어요.",
      "<b>Anthropic의 특징</b>: AI 안전 연구에 중점을 두는 회사로, 모델의 행동 원칙과 안전성 평가 자료를 공개해 왔어요. 개발자 관점에서는 프롬프트 캐싱, 배치 처리, 도구 사용, 구조화 출력, 파일·PDF 입력 같은 실무 기능과 함께, 에이전트형 코딩 도구인 Claude Code와 에이전트 개발용 SDK(챕터 13·18)로 생태계가 이어져요.",
    ],
    points: [
      "Claude = Anthropic의 <b>LLM 계열</b>, 등급별 모델",
      "<b>상위</b>: 어려운 작업 · <b>중간</b>: 균형 · <b>소형</b>: 빠름·저렴",
      "어려운 문제엔 <b>확장 사고</b> 기능",
      "<b>Claude API · Bedrock · Vertex AI</b> 등으로 접근",
      "세부 스펙은 <b>공식 문서</b>로 확인",
    ],
    practice: [
      { tag: "AWS", text: "회사가 AWS를 쓰고 있다면 Bedrock에서 Claude 모델 접근을 활성화해 IAM 역할로 호출할 수 있어요. API 키를 따로 관리하지 않고 기존 권한·감사 체계(CloudTrail)를 그대로 쓸 수 있는 게 장점이에요." },
      { tag: "실무", text: "긴 사양서·계약서 분석이나 코드 리뷰처럼 정확도가 중요한 작업은 상위 등급으로, 문의 분류처럼 양이 많은 작업은 소형 등급으로 나눠 쓰면 비용과 품질을 함께 잡을 수 있어요." },
    ],
    tables: [{
      title: "접근 경로 비교",
      head: ["경로", "장점", "고려 사항"],
      rows: [
        ["Claude API (직접)", "최신 기능 가장 빠름", "별도 계정·키 관리"],
        ["AWS Bedrock", "IAM·VPC·청구 통합", "기능 출시 시점 차이 가능"],
        ["Google Vertex AI", "GCP 권한·리전 통합", "기능 출시 시점 차이 가능"],
      ],
    }],
    terms: [
      ["Claude", "Anthropic의 대형 언어 모델 계열"],
      ["확장 사고", "답하기 전 더 길게 추론하게 하는 Claude 기능"],
      ["AWS Bedrock", "여러 파운데이션 모델을 API로 제공하는 AWS 서비스"],
      ["모델 등급", "같은 세대 안의 크기·성능별 구분"],
    ],
  },

  /* ---------- 5-2 Claude Messages API ---------- */
  {
    id: "messages-api", file: "ch5/02-messages-api.html",
    title: "Claude Messages API",
    summary: "system 지시와 user·assistant가 번갈아 오는 messages, 그리고 콘텐츠 블록으로 Claude와 대화한다",
    analogy: {
      icon: "✉️", title: "규칙이 정해진 편지 교환",
      text: [
        "편지 맨 위엔 <b>'이번 대화의 규칙'(system)</b>을 따로 적고, 본문엔 나와 상대의 편지를 <b>번갈아</b> 붙여 보내요.",
        "편지 한 통엔 글뿐 아니라 사진, 문서, '이 도구를 써 줘'라는 쪽지 같은 <b>여러 종류의 블록</b>을 담을 수 있어요.",
      ],
    },
    scene: {
      nodes: [
        { id: "req", kind: "zone", label: "POST /v1/messages", x: 30, y: 25, w: 380, h: 310, color: "blue" },
        { id: "hd", kind: "box", label: "헤더: x-api-key · anthropic-version", x: 55, y: 60, w: 330, h: 40, color: "orange" },
        { id: "md", kind: "box", label: "model · max_tokens (필수)", x: 55, y: 112, w: 330, h: 40, color: "purple" },
        { id: "sys", kind: "box", label: "system: 역할·규칙", x: 55, y: 164, w: 330, h: 40, color: "green" },
        { id: "msg", kind: "box", label: "messages: user ↔ assistant 번갈아", x: 55, y: 216, w: 330, h: 40, color: "blue" },
        { id: "blk", kind: "box", label: "content 블록: text · image · document …", x: 55, y: 268, w: 330, h: 40, color: "red", hidden: true },
        { id: "res", kind: "box", label: "응답: content 블록 · stop_reason · usage", x: 470, y: 150, w: 300, h: 60, color: "green", hidden: true },
      ],
      links: [{ id: "lr", from: "msg", to: "res", hidden: true }],
    },
    steps: [
      { title: "인증과 버전", text: "API 키는 <b>x-api-key</b> 헤더로, API 버전은 <b>anthropic-version</b> 헤더로 보내요. SDK를 쓰면 자동으로 처리돼요.",
        do: [{ hl: "hd" }] },
      { title: "필수 값", text: "<b>model</b>과 <b>max_tokens</b>(출력 최대 토큰)는 필수예요. max_tokens에 도달하면 답이 중간에 끊기니 넉넉히 잡되 비용을 고려해요.",
        do: [{ hl: "md" }] },
      { title: "system과 messages", text: "역할·규칙은 최상위 <b>system</b> 필드에 두고, <b>messages</b>에는 user와 assistant 차례를 번갈아 넣어요. 마지막을 assistant로 시작해 두면 답의 앞부분을 미리 채울 수도 있어요.",
        do: [{ hl: "sys msg" }] },
      { title: "콘텐츠 블록", text: "메시지 content는 문자열 또는 <b>블록 배열</b>이에요. text·image·document(PDF)·tool_use·tool_result 같은 블록으로 멀티모달과 도구 호출을 표현해요.",
        do: [{ show: "blk" }, { hl: "blk" }] },
      { title: "응답 읽기", text: "응답도 <b>content 블록 배열</b>로 와요. <b>stop_reason</b>(end_turn·max_tokens·tool_use 등)으로 왜 멈췄는지 확인하고, usage로 토큰을 기록해요.",
        do: [{ show: "res lr" }, { move: { path: "msg res", label: "응답", color: "green" } }] },
    ],
    explain: [
      "<b>Messages API</b>는 Claude의 기본 대화 API예요. 요청의 핵심 필드는 model, max_tokens, messages이고, 시스템 프롬프트는 OpenAI Chat Completions처럼 messages 안의 'system' 역할이 아니라 <b>최상위 system 필드</b>로 보내요. messages는 user로 시작해 user·assistant가 번갈아 와야 하고, API 자체는 stateless라 대화 기록을 매번 함께 보내요.",
      "<b>콘텐츠 블록 구조</b>가 특징이에요. 한 메시지 안에 텍스트, 이미지(base64·URL), PDF 문서, 도구 사용 요청(<b>tool_use</b>), 도구 실행 결과(<b>tool_result</b>), 사고 블록 등을 여러 개 담을 수 있어요. 도구 호출 흐름은 응답의 stop_reason이 tool_use일 때 앱이 도구를 실행하고, 그 결과를 tool_result 블록으로 담아 다시 보내는 방식이에요(챕터 13).",
      "<b>실무 기능</b>: 스트리밍(SSE 이벤트 단위), 프롬프트 캐싱(cache_control로 반복되는 긴 앞부분 재사용, 챕터 7), 대량 비동기 처리용 Message Batches, 토큰 수 세기 엔드포인트 등이 있어요. 공식 SDK(Python·TypeScript 등)를 쓰면 재시도·타입·스트리밍 헬퍼가 제공돼요. 세부 파라미터와 기능은 버전에 따라 바뀌므로 문서를 기준으로 해요.",
    ],
    points: [
      "<b>model · max_tokens · messages</b> 필수",
      "시스템 지시는 <b>최상위 system</b> 필드",
      "messages는 <b>user ↔ assistant 번갈아</b>",
      "content는 <b>블록 배열</b> (text·image·document·tool_use …)",
      "<b>stop_reason</b>으로 종료 이유 확인",
    ],
    practice: [
      { tag: "Django", text: "공식 Python SDK로 client.messages.create(model=..., max_tokens=..., system=..., messages=[...])를 호출하고, response.content의 text 블록을 이어 붙여 결과를 얻어요. stop_reason이 max_tokens면 답이 잘린 것이니 로그로 경고를 남기세요." },
      { tag: "실무", text: "OpenAI 코드를 Claude로 옮길 때 가장 흔한 실수는 system 메시지를 messages 배열에 그대로 두는 것과 max_tokens 누락이에요. 이 두 가지만 챙겨도 대부분의 변환 오류를 피할 수 있어요." },
    ],
    tables: [{
      title: "OpenAI Chat Completions와 비교",
      head: ["항목", "OpenAI Chat Completions", "Claude Messages"],
      rows: [
        ["시스템 지시", "messages 안 system 역할", "최상위 system 필드"],
        ["max_tokens", "선택", "필수"],
        ["응답 위치", "choices[0].message", "content 블록 배열"],
        ["종료 이유", "finish_reason", "stop_reason"],
        ["도구 호출", "tool_calls", "tool_use / tool_result 블록"],
      ],
    }],
    terms: [
      ["Messages API", "Claude의 기본 대화 생성 API"],
      ["content 블록", "메시지를 이루는 text·image·tool_use 등의 단위"],
      ["stop_reason", "응답 생성이 멈춘 이유"],
      ["tool_use / tool_result", "도구 호출 요청과 실행 결과를 담는 블록"],
      ["anthropic-version", "요청에 사용하는 API 버전을 지정하는 헤더"],
    ],
  },

  /* ---------- 5-3 Gemini ---------- */
  {
    id: "gemini", file: "ch5/03-gemini.html",
    title: "Google Gemini와 Gemini API",
    summary: "처음부터 멀티모달로 설계된 Google의 모델 계열. AI Studio의 API 키로 빠르게 시작한다",
    analogy: {
      icon: "🎬", title: "보고 듣고 읽는 편집자",
      text: [
        "Gemini는 <b>글·사진·영상·음성을 한꺼번에 받아 보는 편집자</b>예요. 강의 영상을 통째로 주고 '3분쯤 나온 그래프 설명해 줘'라고 할 수 있어요.",
        "Google 계정만 있으면 <b>AI Studio</b>라는 작업실에서 바로 시험해 보고, 거기서 받은 키로 앱에 붙일 수 있어요.",
      ],
    },
    scene: {
      nodes: [
        { id: "studio", kind: "box", label: "Google AI Studio: 프롬프트 실험 · API 키 발급", x: 30, y: 40, w: 360, h: 46, color: "orange" },
        { id: "app", icon: "🖥️", label: "우리 앱 (google-genai SDK)", x: 110, y: 200, size: 50 },
        { id: "api", kind: "box", label: "Gemini API: generateContent", x: 300, y: 175, w: 220, h: 50, color: "blue" },
        { id: "m", icon: "✨", label: "Gemini 모델", x: 650, y: 200, size: 50 },
        { id: "mm", kind: "box", label: "입력: 텍스트 · 이미지 · 오디오 · 영상 · PDF", x: 450, y: 50, w: 320, h: 46, color: "purple", hidden: true },
        { id: "fx", kind: "box", label: "Google 검색 그라운딩 · 코드 실행 · 함수 호출", x: 300, y: 285, w: 470, h: 44, color: "green", hidden: true },
      ],
      links: [{ id: "lk", from: "studio", to: "app", dashed: true }, { from: "app", to: "api" }, { from: "api", to: "m" }, { id: "lm", from: "mm", to: "m", hidden: true }],
    },
    steps: [
      { title: "AI Studio에서 시작", text: "<b>Google AI Studio</b>에서 프롬프트를 바로 시험하고 API 키를 발급받아요. 시험해 본 설정을 코드로 내보낼 수도 있어요.",
        do: [{ hl: "studio" }, { move: { path: "studio app", label: "API 키", color: "orange" } }] },
      { title: "콘텐츠 생성 호출", text: "SDK(google-genai 등)로 <b>generateContent</b>를 호출해요. 입력은 contents(역할과 parts 배열), 시스템 지시는 별도 설정으로 넣어요.",
        do: [{ move: [{ path: "app api m", label: "contents", color: "blue" }, { path: "m api app", label: "응답", color: "blue", delay: 900 }] }] },
      { title: "네이티브 멀티모달", text: "Gemini는 처음부터 <b>멀티모달</b>로 설계돼 이미지·오디오·영상·PDF를 직접 입력할 수 있어요. 큰 파일은 Files API로 올린 뒤 참조해요.",
        do: [{ show: "mm lm" }, { move: { path: "mm m", label: "영상·PDF", color: "purple" } }] },
      { title: "긴 컨텍스트", text: "아주 긴 컨텍스트를 지원하는 모델이 있어 긴 영상·대용량 문서·코드베이스를 한 번에 다루는 데 강점이 있어요(값은 모델별로 문서 확인).",
        do: [{ hl: "m" }] },
      { title: "도구 기능", text: "<b>Google 검색 그라운딩</b>(최신 정보로 답하고 출처 제공), 코드 실행, 함수 호출, 구조화 출력, 그리고 OpenAI 호환 엔드포인트도 제공해요.",
        do: [{ show: "fx" }, { hl: "fx" }] },
    ],
    explain: [
      "<b>Gemini</b>는 Google(DeepMind)이 개발한 멀티모달 모델 계열이에요. 세대마다 고성능(Pro 계열)·빠르고 저렴한(Flash 계열)·초경량 변형 등을 제공하고, 생각(thinking) 기능을 갖춘 모델도 있어요. 텍스트뿐 아니라 이미지·오디오·영상·PDF를 직접 이해하는 <b>네이티브 멀티모달</b>과 매우 긴 컨텍스트가 특징이에요. Google 제품(검색·Workspace·Android) 전반에 탑재되기도 해요.",
      "<b>Gemini API</b>(Gemini Developer API)는 Google AI Studio에서 발급한 API 키로 쓰는 개발자용 API예요. 공식 SDK(google-genai 등)로 generateContent·스트리밍·채팅·임베딩·Files API를 사용해요. 시험용 무료 등급이 있는 대신, 무료 등급 데이터는 제품 개선에 쓰일 수 있다는 약관이 있어 <b>민감 데이터에는 유료 등급이나 Vertex AI</b>를 쓰는 게 일반적이에요. 정확한 조건은 약관을 확인하세요.",
      "<b>특징 기능</b>: Google 검색 결과로 답을 보강하는 <b>그라운딩</b>, 모델이 코드를 실행해 계산하는 코드 실행, 함수 호출, JSON 스키마 응답, 컨텍스트 캐싱, 그리고 이미지 생성(5-5)·음성 생성 모델 등이 있어요. OpenAI 호환 엔드포인트를 제공해 기존 OpenAI SDK 코드로 시험해 볼 수도 있어요.",
    ],
    points: [
      "Gemini = Google의 <b>네이티브 멀티모달</b> 모델 계열",
      "<b>Pro·Flash</b> 등 성능·속도별 변형",
      "<b>AI Studio</b>에서 실험·키 발급 → Gemini API",
      "<b>매우 긴 컨텍스트</b>·영상·오디오 입력",
      "<b>검색 그라운딩</b>·코드 실행·함수 호출",
    ],
    practice: [
      { tag: "실무", text: "교육 영상이나 회의 녹화 파일을 Files API로 올려 '이 영상의 주요 결정 사항과 타임스탬프를 정리해 줘'처럼 요청하면, 별도 STT 없이 영상에서 바로 요약을 뽑을 수 있어요." },
      { tag: "Django", text: "개발 중엔 AI Studio 키로 빠르게 프로토타입을 만들고, 고객 데이터를 다루는 운영 환경에서는 같은 모델을 Vertex AI(5-4)로 호출하도록 클라이언트 설정만 분기하는 구성이 흔해요." },
    ],
    tables: [{
      title: "Gemini 주요 기능",
      head: ["기능", "설명"],
      rows: [
        ["멀티모달 입력", "이미지·오디오·영상·PDF 직접 입력"],
        ["긴 컨텍스트", "대용량 문서·긴 영상 한 번에"],
        ["검색 그라운딩", "Google 검색으로 최신 정보·출처"],
        ["코드 실행", "모델이 코드를 실행해 계산·분석"],
        ["컨텍스트 캐싱", "반복 입력 비용 절감"],
      ],
    }],
    terms: [
      ["Gemini", "Google의 멀티모달 모델 계열"],
      ["Google AI Studio", "Gemini 프롬프트 실험·API 키 발급 웹 도구"],
      ["generateContent", "Gemini API의 콘텐츠 생성 메서드"],
      ["그라운딩", "외부 정보(검색 등)에 근거해 답을 생성하는 것"],
    ],
  },

  /* ---------- 5-4 Vertex AI ---------- */
  {
    id: "vertex", file: "ch5/04-vertex.html",
    title: "Vertex AI",
    summary: "Google Cloud의 기업용 AI 플랫폼. Gemini와 타사·오픈 모델을 GCP의 보안·권한·리전 체계 안에서 쓴다",
    analogy: {
      icon: "🏢", title: "회사 전용 출입 게이트",
      text: [
        "AI Studio가 <b>누구나 들어오는 체험관</b>이라면, Vertex AI는 <b>사원증으로만 들어가는 회사 건물</b>이에요.",
        "같은 Gemini를 쓰더라도 누가 어떤 권한으로 썼는지 기록되고, 데이터가 어느 지역 건물에 머무는지 정할 수 있어요.",
      ],
    },
    scene: {
      nodes: [
        { id: "gcp", kind: "zone", label: "Google Cloud 프로젝트", x: 200, y: 20, w: 570, h: 320, color: "blue" },
        { id: "app", icon: "🖥️", label: "우리 서버", x: 80, y: 180, size: 50 },
        { id: "iam", kind: "box", label: "IAM · 서비스 계정 인증", x: 230, y: 155, w: 180, h: 50, color: "orange" },
        { id: "gar", kind: "box", label: "Model Garden: Gemini · Claude · 오픈 모델", x: 450, y: 60, w: 300, h: 50, color: "purple" },
        { id: "reg", kind: "box", label: "리전 선택 · VPC 보안", x: 450, y: 155, w: 300, h: 50, color: "green", hidden: true },
        { id: "ml", kind: "box", label: "튜닝 · 평가 · 파이프라인 · 엔드포인트", x: 450, y: 250, w: 300, h: 50, color: "red", hidden: true },
      ],
      links: [{ from: "app", to: "iam" }, { from: "iam", to: "gar" }, { id: "lr", from: "iam", to: "reg", hidden: true }, { id: "lm", from: "iam", to: "ml", hidden: true }],
    },
    steps: [
      { title: "GCP 인증", text: "API 키 대신 <b>서비스 계정·IAM</b>으로 인증해요. 누가 어떤 모델을 호출할 수 있는지 권한으로 통제하고, 호출 기록은 감사 로그에 남아요.",
        do: [{ hl: "iam" }, { move: { path: "app iam", label: "서비스 계정", color: "orange" } }] },
      { title: "Model Garden", text: "<b>Gemini</b>뿐 아니라 Claude 같은 파트너 모델, Llama·Gemma 같은 오픈 모델을 한 플랫폼에서 골라 쓸 수 있어요.",
        do: [{ hl: "gar" }, { move: { path: "iam gar", label: "모델 호출", color: "purple" } }] },
      { title: "리전과 보안", text: "<b>리전</b>을 지정해 데이터 처리 위치를 정하고, VPC 서비스 제어 같은 기업 보안 기능과 엮을 수 있어요. 일본·한국 리전 요구가 있는 고객사에 중요해요.",
        do: [{ show: "reg lr" }, { hl: "reg" }] },
      { title: "MLOps 기능", text: "튜닝, 평가, 파이프라인, 자체 모델 배포용 <b>엔드포인트</b> 같은 ML 플랫폼 기능도 함께 있어요. Vertex AI는 원래 ML 엔지니어용 플랫폼이에요.",
        do: [{ show: "ml lm" }, { hl: "ml" }] },
      { title: "언제 고르나", text: "고객 데이터·사내 데이터를 다루는 <b>운영 환경</b>, 이미 GCP를 쓰는 조직, 리전·감사 요구가 있는 경우 Vertex AI가 맞아요. 빠른 실험은 AI Studio가 편해요.",
        do: [{ note: { id: "n1", x: 100, y: 290, text: "운영·기업 → Vertex", color: "blue" } }] },
    ],
    explain: [
      "<b>Vertex AI</b>는 Google Cloud의 통합 AI/ML 플랫폼이에요. 생성형 AI 측면에서는 Gemini 모델을 기업 환경에서 호출하는 경로이자, <b>Model Garden</b>을 통해 파트너 모델(Anthropic Claude 등)과 오픈 모델(Llama·Gemma·Mistral 등)을 함께 제공해요. 전통 ML 측면에서는 학습·튜닝·평가·파이프라인·모델 배포·피처 스토어 같은 MLOps 기능을 제공해요.",
      "<b>Gemini API(AI Studio)와의 차이</b>: 같은 Gemini 모델이라도 Vertex AI는 GCP <b>IAM 인증</b>, 프로젝트 단위 청구, <b>리전 지정</b>, VPC 서비스 제어, 감사 로그, 엔터프라이즈 데이터 약관이 적용돼요. 최근 Google의 통합 SDK(google-genai)는 설정 하나로 두 백엔드를 전환할 수 있게 설계돼 있어요.",
      "<b>AWS와의 대응</b>: AWS에서 Bedrock(파운데이션 모델 API) + SageMaker(ML 플랫폼)가 하는 역할을 Google에서는 Vertex AI가 한 지붕 아래에서 제공한다고 보면 이해하기 쉬워요. 그 외에 RAG 엔진, 에이전트 빌더·에이전트 런타임 같은 상위 서비스도 Vertex AI 브랜드 아래 제공돼요(서비스 구성은 자주 바뀌어요).",
    ],
    points: [
      "Vertex AI = Google Cloud의 <b>기업용 AI 플랫폼</b>",
      "<b>IAM·리전·감사 로그</b>로 통제",
      "<b>Model Garden</b>: Gemini + 파트너 + 오픈 모델",
      "튜닝·평가·배포 등 <b>MLOps</b> 기능 포함",
      "실험은 AI Studio, <b>운영은 Vertex</b>가 흔한 구성",
    ],
    practice: [
      { tag: "AWS", text: "AWS에 익숙하다면 'Vertex AI ≈ Bedrock + SageMaker'로 대응시켜 보세요. 서비스 계정은 IAM 역할, 프로젝트는 계정(어카운트), 리전 개념은 거의 같아요." },
      { tag: "실무", text: "고객사가 '데이터를 일본 국내에서만 처리해야 한다'고 요구하면, 해당 리전에서 원하는 모델이 제공되는지부터 확인하세요. 모델마다 지원 리전이 달라 설계를 바꿔야 할 수도 있어요." },
    ],
    tables: [{
      title: "AI Studio(Gemini API) vs Vertex AI",
      head: ["", "Gemini API (AI Studio)", "Vertex AI"],
      rows: [
        ["인증", "API 키", "IAM · 서비스 계정"],
        ["대상", "개인·스타트업·실험", "기업·운영 환경"],
        ["리전·보안", "제한적", "리전 지정 · VPC SC · 감사 로그"],
        ["모델", "Gemini 중심", "Gemini + 파트너 + 오픈 모델"],
        ["부가 기능", "단순", "튜닝·평가·파이프라인·배포"],
      ],
    }],
    terms: [
      ["Vertex AI", "Google Cloud의 통합 AI·ML 플랫폼"],
      ["Model Garden", "Vertex AI의 모델 카탈로그"],
      ["서비스 계정", "사람이 아닌 애플리케이션용 GCP 계정"],
      ["VPC 서비스 제어", "GCP 리소스 접근 경계를 정하는 보안 기능"],
    ],
  },

  /* ---------- 5-5 Nano Banana ---------- */
  {
    id: "nanobanana", file: "ch5/05-nanobanana.html",
    title: "NanoBanana (Gemini 이미지 생성)",
    summary: "Gemini의 이미지 생성·편집 모델 별칭. 대화하듯 이미지를 만들고 고치며 일관성을 유지한다",
    analogy: {
      icon: "🍌", title: "대화하며 고치는 포토샵 장인",
      text: [
        "'이 사진의 배경을 바닷가로', '이번엔 같은 사람이 모자를 쓴 모습으로'처럼 <b>말로 계속 주문하면</b> 이미지를 고쳐 주는 장인이에요.",
        "특히 <b>같은 인물·물건을 여러 장에서 일관되게</b> 유지하거나, 여러 사진을 합쳐 하나로 만드는 데 강점을 내세워요.",
      ],
    },
    scene: {
      nodes: [
        { id: "u", icon: "🙂", label: "사용자", x: 70, y: 180, size: 50 },
        { id: "t1", kind: "box", label: "1차: 상품 사진 + 흰 배경으로", x: 170, y: 50, w: 250, h: 44, color: "blue" },
        { id: "t2", kind: "box", label: "2차: 같은 상품, 카페 테이블 위", x: 170, y: 157, w: 250, h: 44, color: "orange" },
        { id: "t3", kind: "box", label: "3차: 글자 'SALE' 넣기", x: 170, y: 264, w: 250, h: 44, color: "purple" },
        { id: "m", icon: "🍌", label: "Gemini 이미지 모델", x: 560, y: 180, size: 54 },
        { id: "sid", kind: "box", label: "SynthID 워터마크 포함", x: 480, y: 280, w: 220, h: 40, color: "red", hidden: true },
      ],
      links: [{ from: "u", to: "t1" }, { from: "t1", to: "m" }, { from: "t2", to: "m" }, { from: "t3", to: "m" }],
    },
    steps: [
      { title: "별칭의 정체", text: "<b>Nano Banana</b>는 Google의 Gemini 이미지 생성·편집 모델에 붙은 별칭이에요. Gemini API·AI Studio·Vertex AI에서 정식 모델 이름으로 호출해요.",
        do: [{ hl: "m" }] },
      { title: "생성과 편집", text: "텍스트로 새 이미지를 만들거나, 기존 이미지를 넣고 <b>자연어로 편집</b>해요. 마스크를 그리지 않아도 '배경만 바꿔' 같은 지시를 이해해요.",
        do: [{ move: { path: "t1 m", label: "이미지+지시", color: "blue" } }] },
      { title: "대화형 반복", text: "결과를 보고 <b>이어서 수정</b>을 요청하는 멀티턴 편집이 가능해요. 앞의 맥락을 유지해 같은 상품·인물을 일관되게 다뤄요.",
        do: [{ move: [{ path: "t2 m", label: "같은 상품", color: "orange" }, { path: "t3 m", label: "글자 추가", color: "purple", delay: 700 }] }] },
      { title: "여러 이미지 합성", text: "인물 사진과 배경 사진처럼 <b>여러 장을 입력</b>해 하나의 장면으로 합치는 것도 지원해요. 상품 연출 이미지·썸네일 제작에 쓰여요.",
        do: [{ hl: "t1 t2" }] },
      { title: "워터마크와 정책", text: "생성·편집된 이미지에는 Google의 <b>SynthID</b> 비가시 워터마크가 들어가요. 실존 인물·저작물 관련 정책도 확인해야 해요.",
        do: [{ show: "sid" }, { hl: "sid" }] },
    ],
    explain: [
      "<b>Nano Banana</b>는 Google이 Gemini 기반 이미지 생성·편집 모델(예: Gemini Flash Image 계열)에 붙인 별칭으로, 공개 직후 큰 화제가 되며 널리 알려졌어요. 이후 더 고성능 버전도 같은 계열 별칭으로 나왔어요. 개발자는 Gemini API·Vertex AI에서 문서에 적힌 <b>정식 모델 ID</b>로 호출해요(별칭과 모델 ID의 대응은 시기에 따라 달라질 수 있어 문서 확인이 필요해요).",
      "<b>특징</b>: (1) 자연어 지시만으로 하는 이미지 편집(배경 교체, 물체 추가·제거, 스타일 변환), (2) 여러 이미지를 합치는 합성, (3) 멀티턴 대화 속에서 같은 캐릭터·상품의 <b>일관성 유지</b>, (4) Gemini의 세계 지식을 활용한 이미지 생성. 응답은 텍스트와 이미지가 섞인 parts로 오고, 이미지는 base64 데이터로 받아요.",
      "<b>활용과 주의</b>: 이커머스 상품 연출 이미지, 마케팅 시안, 썸네일, 인테리어·패션 시뮬레이션 등에 쓰여요. 생성물에는 SynthID 워터마크가 포함되고, 실존 인물·저작권 콘텐츠·유해 콘텐츠에는 정책 제한이 있어요. 사용자 업로드 이미지를 편집하는 서비스라면 초상권과 동의, 모더레이션을 설계에 포함하세요.",
    ],
    points: [
      "Nano Banana = <b>Gemini 이미지 생성·편집 모델</b>의 별칭",
      "<b>자연어 편집</b>: 마스크 없이 지시로 수정",
      "<b>멀티턴</b> 편집과 인물·상품 <b>일관성</b>",
      "<b>여러 이미지 합성</b> 지원",
      "<b>SynthID</b> 워터마크·정책 확인",
    ],
    practice: [
      { tag: "실무", text: "쇼핑몰 상품 사진 한 장으로 '흰 배경 → 생활 연출 → 시즌 이벤트 배너'를 대화형으로 만들면, 촬영 없이 여러 시안을 빠르게 얻을 수 있어요. 최종본은 사람이 색감·상품 형태 왜곡을 확인해야 해요." },
      { tag: "Django", text: "생성된 base64 이미지를 디코딩해 S3에 저장하고, 원본 이미지 ID·지시문·모델 ID를 함께 기록해 두면 같은 편집을 재현하거나 이력을 추적할 수 있어요." },
    ],
    tables: [{
      title: "이미지 생성 API 비교 관점",
      head: ["관점", "확인할 것"],
      rows: [
        ["편집 방식", "자연어만 / 마스크 필요"],
        ["일관성", "멀티턴에서 인물·상품 유지 정도"],
        ["글자 표현", "이미지 속 텍스트 정확도"],
        ["출력", "해상도·비율·워터마크"],
        ["정책", "실존 인물·상표 제한"],
      ],
    }],
    terms: [
      ["Nano Banana", "Gemini 이미지 생성·편집 모델의 별칭"],
      ["멀티턴 편집", "대화를 이어 가며 이미지를 반복 수정하는 것"],
      ["SynthID", "Google의 AI 생성물 비가시 워터마크 기술"],
      ["합성(composition)", "여러 이미지를 하나의 장면으로 합치는 것"],
    ],
  },

  /* ---------- 5-6 Mistral·Cohere·DeepSeek ---------- */
  {
    id: "other-providers", file: "ch5/06-other-providers.html",
    title: "Mistral AI · Cohere · DeepSeek",
    summary: "각자 다른 강점을 가진 제공자들: 유럽의 효율형, 기업 검색 특화, 저비용 오픈 추론 모델",
    analogy: {
      icon: "🍜", title: "전문 식당 골목",
      text: [
        "대형 체인점(OpenAI·Google·Anthropic) 말고도 골목엔 <b>개성 있는 전문점</b>이 있어요. 가성비 좋은 집, 회사 단체 주문에 강한 집, 레시피를 공개한 집.",
        "요구사항(비용·데이터 위치·특정 기능)에 따라 <b>전문점이 더 잘 맞는</b> 경우가 있어요.",
      ],
    },
    scene: {
      nodes: [
        { id: "mi", kind: "box", label: "Mistral AI 🇫🇷", x: 40, y: 50, w: 220, h: 46, color: "orange" },
        { id: "mi2", kind: "box", label: "오픈 + 상용 · 효율 · 코드·OCR", x: 40, y: 110, w: 220, h: 46, color: "orange", hidden: true },
        { id: "co", kind: "box", label: "Cohere 🇨🇦", x: 290, y: 50, w: 220, h: 46, color: "blue" },
        { id: "co2", kind: "box", label: "기업용 · Embed · Rerank · RAG", x: 290, y: 110, w: 220, h: 46, color: "blue", hidden: true },
        { id: "ds", kind: "box", label: "DeepSeek 🇨🇳", x: 540, y: 50, w: 220, h: 46, color: "purple" },
        { id: "ds2", kind: "box", label: "오픈 웨이트 · 추론 · 저비용", x: 540, y: 110, w: 220, h: 46, color: "purple", hidden: true },
        { id: "chk", kind: "box", label: "선택 시 확인: 데이터 처리 위치 · 약관 · 라이선스 · 평가 결과", x: 90, y: 250, w: 620, h: 50, color: "red", hidden: true },
      ],
      links: [{ id: "a", from: "mi", to: "mi2", hidden: true }, { id: "b", from: "co", to: "co2", hidden: true }, { id: "c", from: "ds", to: "ds2", hidden: true }],
    },
    steps: [
      { title: "Mistral AI", text: "프랑스 기업으로 <b>오픈 웨이트 모델과 상용 모델</b>을 함께 내요. 효율적인 모델, 코드 특화 모델, 문서 OCR 등이 있고, 유럽 데이터 규정을 중시하는 고객에게 선택지가 돼요.",
        do: [{ show: "mi2 a" }, { hl: "mi mi2" }] },
      { title: "Cohere", text: "캐나다 기업으로 <b>기업용</b>에 집중해요. Command 계열 생성 모델과 함께 <b>Embed(임베딩)·Rerank(재정렬)</b> 모델이 RAG 구축에서 많이 쓰여요. 프라이빗 배포 옵션도 강조해요.",
        do: [{ show: "co2 b" }, { hl: "co co2" }] },
      { title: "DeepSeek", text: "중국 기업으로 <b>오픈 웨이트</b>로 공개한 고성능 모델과 추론 모델이 낮은 비용으로 큰 주목을 받았어요. 가중치를 받아 직접 호스팅할 수도 있어요.",
        do: [{ show: "ds2 c" }, { hl: "ds ds2" }] },
      { title: "API vs 셀프 호스팅", text: "같은 모델이라도 <b>제공자 API</b>를 쓰면 데이터가 그 회사 서버로 가고, <b>오픈 웨이트를 직접 호스팅</b>하면 내부에 머물러요. 특히 해외 API는 데이터 처리 위치·약관 검토가 필요해요.",
        do: [{ hl: "mi2 ds2" }] },
      { title: "선택 기준", text: "회사 이름보다 <b>내 평가 세트 결과, 데이터 위치, 약관, 라이선스, 가격</b>이 기준이에요.",
        do: [{ show: "chk" }, { hl: "chk" }] },
    ],
    explain: [
      "<b>Mistral AI</b>는 프랑스의 AI 기업으로, Apache 2.0 등 개방적 라이선스의 오픈 웨이트 모델과 고성능 상용 모델을 함께 제공해요. 소형·효율형 모델, 코드 생성 모델, 멀티모달·문서 OCR 기능 등으로 알려져 있고, 자체 API(La Plateforme)와 주요 클라우드에서 쓸 수 있어요. 유럽 기업으로서 EU 데이터 규정 대응을 강점으로 내세워요.",
      "<b>Cohere</b>는 캐나다의 기업용 AI 회사예요. Command 계열 생성 모델, 다국어 <b>Embed</b> 임베딩 모델, 검색 결과의 순위를 다시 매기는 <b>Rerank</b> 모델이 대표적이에요. 특히 Rerank는 벡터 검색 결과를 정교하게 재정렬해 RAG 품질을 높이는 데 자주 쓰여요(챕터 12). 클라우드 마켓플레이스·프라이빗 배포 등 기업 도입 옵션을 강조해요.",
      "<b>DeepSeek</b>는 중국의 AI 연구 기업으로, 고성능 범용 모델과 추론 모델을 <b>오픈 웨이트</b>(MIT 등 개방적 라이선스)로 공개하고 저렴한 API 가격을 제시해 업계에 큰 반향을 일으켰어요. MoE(전문가 혼합) 구조로 효율을 높인 것이 특징이에요. 공식 API는 데이터가 중국 서버에서 처리될 수 있어 많은 기업이 정책상 제한하고, 대신 오픈 웨이트를 자체 또는 신뢰하는 클라우드에서 호스팅해 쓰기도 해요.",
    ],
    points: [
      "<b>Mistral</b>: 오픈+상용, 효율형, 유럽",
      "<b>Cohere</b>: 기업용, <b>Embed·Rerank</b>로 RAG에 강함",
      "<b>DeepSeek</b>: 오픈 웨이트 추론 모델, 저비용, MoE",
      "API 사용 vs 셀프 호스팅 → <b>데이터 경로</b>가 다름",
      "기준은 <b>평가·데이터 위치·약관·라이선스</b>",
    ],
    practice: [
      { tag: "실무", text: "RAG 검색 품질이 아쉬울 때 벡터 검색으로 상위 20~50개를 뽑고 Rerank 모델로 상위 5개를 다시 고르는 2단계 구성을 시도해 보세요. 생성 모델을 바꾸지 않고도 답의 정확도가 크게 오르는 경우가 많아요." },
      { tag: "AWS", text: "Bedrock 같은 클라우드 플랫폼은 여러 제공자의 모델을 같은 계정·리전 안에서 제공해요. 해외 제공자 API로 직접 데이터를 보내기 곤란할 때 대안이 될 수 있으니 제공 모델 목록을 확인해 보세요." },
    ],
    tables: [{
      title: "세 제공자 요약",
      head: ["", "Mistral AI", "Cohere", "DeepSeek"],
      rows: [
        ["본사", "프랑스", "캐나다", "중국"],
        ["강점", "효율형·오픈+상용", "기업 RAG (Embed·Rerank)", "오픈 추론 모델·저비용"],
        ["오픈 웨이트", "일부 모델", "일부 연구용", "주요 모델 공개"],
        ["주의", "모델별 라이선스 상이", "용도별 모델 조합", "공식 API의 데이터 처리 위치"],
      ],
    }],
    terms: [
      ["Rerank", "검색 결과를 질문과의 관련도로 다시 정렬하는 모델"],
      ["MoE", "여러 전문가 하위망 중 일부만 활성화하는 모델 구조"],
      ["데이터 레지던시", "데이터가 저장·처리되는 지리적 위치"],
      ["Apache 2.0", "상업 사용이 자유로운 오픈소스 라이선스"],
    ],
  },

  /* ---------- 5-7 Qwen·Llama·Gemma ---------- */
  {
    id: "open-models", file: "ch5/07-open-models.html",
    title: "오픈 웨이트 모델: Qwen · Llama · Gemma",
    summary: "직접 내려받아 돌릴 수 있는 대표 오픈 모델 계열. 크기 선택과 라이선스 확인이 핵심이다",
    analogy: {
      icon: "🧰", title: "공개된 설계도로 만든 엔진",
      text: [
        "이 모델들은 <b>설계도(가중치)가 공개된 엔진</b>이에요. 내 공장(서버)에서 직접 돌리고, 필요하면 개조(파인튜닝)도 해요.",
        "다만 엔진마다 <b>사용 허가 조건(라이선스)</b>이 다르고, 큰 엔진일수록 돌리는 데 큰 연료(GPU 메모리)가 필요해요.",
      ],
    },
    scene: {
      nodes: [
        { id: "qw", kind: "box", label: "Qwen (Alibaba): 다양한 크기 · 다국어 · 코드", x: 40, y: 40, w: 340, h: 46, color: "orange" },
        { id: "ll", kind: "box", label: "Llama (Meta): 대표 오픈 생태계", x: 40, y: 110, w: 340, h: 46, color: "blue" },
        { id: "ge", kind: "box", label: "Gemma (Google): 경량 · 온디바이스", x: 40, y: 180, w: 340, h: 46, color: "green" },
        { id: "hf", icon: "🤗", label: "Hugging Face에서 다운로드", x: 490, y: 110, size: 50, hidden: true },
        { id: "run", kind: "box", label: "Ollama · vLLM · 클라우드 GPU", x: 560, y: 210, w: 210, h: 46, color: "purple", hidden: true },
        { id: "lic", kind: "box", label: "라이선스: Apache 2.0 / 커뮤니티 라이선스 / 사용 약관", x: 40, y: 280, w: 480, h: 46, color: "red", hidden: true },
      ],
      links: [{ id: "l1", from: "ll", to: "hf", hidden: true }, { id: "l2", from: "hf", to: "run", hidden: true }],
    },
    steps: [
      { title: "Qwen", text: "<b>Alibaba</b>의 모델 계열이에요. 소형부터 대형·MoE까지 <b>크기 선택지가 넓고</b>, 다국어(한·중·일 포함)·코드·수학·멀티모달 변형이 있어요. 상당수가 개방적인 라이선스예요.",
        do: [{ hl: "qw" }] },
      { title: "Llama", text: "<b>Meta</b>의 모델 계열로 오픈 모델 생태계를 크게 키웠어요. 파생 모델·도구·튜토리얼이 매우 많아요. 자체 커뮤니티 라이선스에 <b>사용 조건</b>이 있어요.",
        do: [{ hl: "ll" }] },
      { title: "Gemma", text: "<b>Google</b>이 Gemini 연구를 바탕으로 만든 <b>경량</b> 오픈 모델이에요. 노트북·모바일 등 작은 기기에서 돌리기 좋은 크기가 많아요. Gemma 이용 약관이 적용돼요.",
        do: [{ hl: "ge" }] },
      { title: "받아서 돌리기", text: "보통 <b>Hugging Face</b>에서 가중치를 받아 Ollama(로컬)·vLLM(서버) 등으로 실행하거나, 클라우드의 관리형 엔드포인트로 써요(챕터 6).",
        do: [{ show: "hf run l1 l2" }, { move: { path: "ll hf run", label: "가중치", color: "purple" } }] },
      { title: "라이선스 확인", text: "'오픈'이라도 조건이 달라요. 상업 사용 가능 여부, 사용자 수 제한, 금지 용도, <b>파생 모델 표기 의무</b> 등을 모델 카드에서 꼭 확인해요.",
        do: [{ show: "lic" }, { hl: "lic" }] },
    ],
    explain: [
      "<b>Qwen(통의천문)</b>은 Alibaba Cloud의 모델 계열로, 매우 작은 모델부터 대형·MoE 모델까지 폭넓은 크기를 오픈 웨이트로 공개해 왔어요. 다국어 성능이 좋고 코드(Qwen Coder)·수학·비전-언어(Qwen VL)·임베딩 등 특화 변형이 풍부해서, 오픈 모델 파인튜닝의 베이스로 자주 쓰여요. 상당수 모델이 Apache 2.0이지만 모델별로 라이선스를 확인해야 해요.",
      "<b>Llama</b>는 Meta의 모델 계열로, 가중치 공개 이후 수많은 파생 모델과 도구 생태계가 생겨났어요. <b>Llama 커뮤니티 라이선스</b>는 상업 사용을 허용하되 초대형 서비스의 사용자 수 조건, 이용 정책, 파생 모델 이름·표기 규칙 같은 조건을 두고 있어요. <b>Gemma</b>는 Google의 경량 오픈 모델 계열로, 작은 크기에서 좋은 성능을 내 로컬·온디바이스 용도에 적합하고 Gemma 이용 약관이 적용돼요.",
      "<b>크기 고르기</b>: 파라미터 수가 클수록 품질이 좋아지는 경향이 있지만 GPU 메모리와 추론 비용이 늘어요. 대략 '파라미터 수 × 정밀도(바이트)'만큼 메모리가 필요하고, <b>양자화</b>(4bit 등)로 줄일 수 있어요(챕터 6). 실무에서는 작은 모델로 시작해 평가 세트로 품질을 확인하고, 부족하면 크기를 올리거나 파인튜닝하는 순서가 효율적이에요.",
    ],
    points: [
      "<b>Qwen</b>: 크기 선택지 넓음, 다국어·코드·비전",
      "<b>Llama</b>: 가장 큰 오픈 생태계, 커뮤니티 라이선스",
      "<b>Gemma</b>: Google의 경량 모델, 온디바이스",
      "Hugging Face에서 받아 <b>Ollama·vLLM</b>으로 실행",
      "'오픈'도 <b>라이선스 조건</b>이 제각각",
    ],
    practice: [
      { tag: "실무", text: "사내망에서만 돌아가야 하는 문서 요약 도구라면, 노트북에서 Ollama로 소형 Qwen·Gemma·Llama 모델을 각각 받아 같은 평가 문서로 비교해 보세요. 일본어·한국어 품질 차이가 모델마다 꽤 커요." },
      { tag: "Django", text: "로컬 모델도 Ollama가 OpenAI 호환 엔드포인트를 제공하므로, 4-7에서 만든 base_url 설정 방식 그대로 Django 앱에 연결할 수 있어요." },
    ],
    tables: [{
      title: "대표 오픈 모델 계열",
      head: ["계열", "개발사", "특징", "라이선스 (모델별 확인)"],
      rows: [
        ["Qwen", "Alibaba", "크기 다양·다국어·코드", "다수 Apache 2.0"],
        ["Llama", "Meta", "최대 생태계·파생 모델", "Llama 커뮤니티 라이선스"],
        ["Gemma", "Google", "경량·온디바이스", "Gemma 이용 약관"],
        ["Mistral (일부)", "Mistral AI", "효율형", "다수 Apache 2.0"],
      ],
    }],
    terms: [
      ["모델 카드", "모델의 용도·성능·라이선스·한계를 적은 문서"],
      ["양자화", "가중치 정밀도를 낮춰 메모리·연산을 줄이는 기법"],
      ["파생 모델", "기존 오픈 모델을 파인튜닝해 만든 모델"],
      ["온디바이스", "서버가 아닌 사용자 기기에서 모델을 실행하는 것"],
    ],
  },

  /* ---------- 5-8 SDK 직접 사용 ---------- */
  {
    id: "sdks", file: "ch5/08-sdks.html",
    title: "SDK 직접 사용하기",
    summary: "프레임워크 없이 각 제공자의 공식 SDK로 호출하면 단순하고 최신 기능을 바로 쓸 수 있다",
    analogy: {
      icon: "🚲", title: "자전거 vs 자동 변속 전기차",
      text: [
        "LangChain 같은 프레임워크는 <b>여러 기능이 달린 전기차</b>예요. 편하지만 고장 나면 어디가 문제인지 찾기 어렵고, 새 기능이 들어오기까지 기다려야 해요.",
        "공식 SDK는 <b>구조가 다 보이는 자전거</b>예요. 단순하고, 제조사 신기능을 바로 쓰고, 문제 생기면 바로 알 수 있어요.",
      ],
    },
    scene: {
      nodes: [
        { id: "app", kind: "box", label: "우리 코드", x: 30, y: 155, w: 150, h: 50, color: "blue" },
        { id: "wrap", kind: "box", label: "얇은 래퍼: complete(prompt, model)", x: 220, y: 155, w: 260, h: 50, color: "purple", hidden: true },
        { id: "s1", kind: "box", label: "openai SDK", x: 560, y: 60, w: 200, h: 44, color: "green" },
        { id: "s2", kind: "box", label: "anthropic SDK", x: 560, y: 158, w: 200, h: 44, color: "orange" },
        { id: "s3", kind: "box", label: "google-genai SDK", x: 560, y: 256, w: 200, h: 44, color: "blue" },
        { id: "feat", kind: "box", label: "재시도 · 타임아웃 · 타입 · 스트리밍 헬퍼", x: 120, y: 280, w: 330, h: 44, color: "green", hidden: true },
      ],
      links: [{ id: "d1", from: "app", to: "s1" }, { id: "d2", from: "app", to: "s2" }, { id: "d3", from: "app", to: "s3" }, { id: "w0", from: "app", to: "wrap", hidden: true }, { id: "w1", from: "wrap", to: "s1", hidden: true }, { id: "w2", from: "wrap", to: "s2", hidden: true }, { id: "w3", from: "wrap", to: "s3", hidden: true }],
    },
    steps: [
      { title: "공식 SDK", text: "각 제공자는 Python·TypeScript 등 <b>공식 SDK</b>를 제공해요. HTTP 요청을 직접 짜는 것보다 안전하고 편해요.",
        do: [{ move: [{ path: "app s1", label: "responses.create", color: "green" }, { path: "app s2", label: "messages.create", color: "orange", delay: 400 }, { path: "app s3", label: "generate_content", color: "blue", delay: 800 }] }] },
      { title: "SDK가 해 주는 일", text: "인증 헤더, <b>자동 재시도</b>(429·5xx), 타임아웃, 타입 정의, 스트리밍 파싱, 페이지네이션, 에러 클래스 등을 처리해 줘요.",
        do: [{ show: "feat" }, { hl: "feat" }] },
      { title: "얇은 래퍼", text: "여러 제공자를 쓴다면 프레임워크 대신 우리 프로젝트에 맞는 <b>얇은 래퍼 함수</b>를 두고 그 안에서 SDK를 호출해요. 로그·비용 기록도 한곳에서.",
        do: [{ hide: "d1 d2 d3" }, { show: "wrap w0 w1 w2 w3" }, { hl: "wrap" }] },
      { title: "언제 프레임워크?", text: "복잡한 RAG 파이프라인·에이전트 그래프·많은 통합이 필요하면 LangChain·LlamaIndex 같은 <b>프레임워크</b>가 시간을 아껴 줘요(챕터 12·13). 단순 호출엔 과할 수 있어요.",
        do: [{ note: { id: "n1", x: 350, y: 60, text: "단순하면 SDK, 복잡하면 프레임워크", color: "purple" } }] },
      { title: "운영 체크", text: "API 키는 <b>환경 변수·시크릿 매니저</b>로, SDK 버전은 고정하고 변경 로그를 확인하며, 타임아웃과 재시도 횟수는 명시적으로 설정해요.",
        do: [{ hl: "app wrap" }] },
    ],
    explain: [
      "<b>SDK 직접 사용</b>은 LangChain 같은 추상화 프레임워크 없이 OpenAI·Anthropic·Google 등의 공식 클라이언트 라이브러리로 모델을 호출하는 방식이에요. 장점은 (1) 코드가 단순하고 디버깅이 쉬움, (2) 제공자의 <b>새 기능을 바로</b> 사용, (3) 의존성이 적고 동작이 예측 가능, (4) 공식 문서 예제를 그대로 활용할 수 있다는 점이에요.",
      "공식 SDK는 인증, 기본 <b>재시도(지수 백오프)</b>, 타임아웃, 요청·응답 타입, 스트리밍 이벤트 파싱, 비동기 클라이언트, 파일 업로드 등을 제공해요. 각 SDK의 재시도 기본값과 타임아웃 기본값을 확인하고, 서비스 특성에 맞게 명시적으로 설정하는 게 좋아요(예: 사용자 대기 화면은 짧게, 배치 작업은 길게).",
      "여러 제공자를 오가야 한다면 <b>얇은 내부 래퍼</b>(우리 도메인에 맞는 함수 몇 개)를 두는 게 실용적이에요. 래퍼에서 모델 라우팅, 공통 로깅(프롬프트 버전·토큰·지연·비용), 에러 변환, 폴백을 처리하면 비즈니스 코드는 제공자를 몰라도 돼요. LiteLLM처럼 여러 SDK를 통일된 인터페이스로 감싸는 경량 라이브러리도 선택지예요.",
    ],
    points: [
      "공식 SDK = <b>단순 · 최신 기능 · 예측 가능</b>",
      "SDK가 <b>재시도·타임아웃·타입·스트리밍</b> 처리",
      "다중 제공자면 <b>얇은 내부 래퍼</b>",
      "복잡한 파이프라인·에이전트엔 <b>프레임워크</b> 고려",
      "키는 <b>시크릿 관리</b>, SDK 버전 <b>고정</b>",
    ],
    practice: [
      { tag: "Django", text: "ai/client.py 같은 모듈에 generate(task, messages) 함수 하나를 두고, 내부에서 작업 종류별로 모델·SDK를 고르고 AICallLog 모델에 토큰·지연·비용을 기록하게 하세요. 뷰나 Celery 작업은 이 함수만 호출하면 돼요." },
      { tag: "AWS", text: "API 키는 코드나 .env를 저장소에 올리지 말고 AWS Secrets Manager나 SSM Parameter Store에 두고, 애플리케이션이 시작할 때 읽어 오게 하세요." },
    ],
    tables: [{
      title: "SDK 직접 vs 프레임워크",
      head: ["", "SDK 직접", "프레임워크 (LangChain 등)"],
      rows: [
        ["코드 복잡도", "낮음", "추상화 층이 많음"],
        ["신기능 반영", "즉시", "지원될 때까지 대기 가능"],
        ["디버깅", "쉬움", "내부 동작 파악 필요"],
        ["통합·컴포넌트", "직접 구현", "로더·검색기·에이전트 등 풍부"],
        ["적합", "단순 호출·핵심 경로", "복잡한 RAG·에이전트 프로토타입"],
      ],
    }],
    terms: [
      ["SDK", "API 사용을 돕는 공식 클라이언트 라이브러리"],
      ["지수 백오프", "실패 시 대기 시간을 점점 늘리며 재시도하는 방식"],
      ["래퍼", "다른 코드를 감싸 단순한 인터페이스를 제공하는 코드"],
      ["시크릿 매니저", "API 키 등 민감 정보를 안전하게 저장하는 서비스"],
    ],
  },
];
