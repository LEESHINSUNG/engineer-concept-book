/* 챕터 6. Hugging Face와 셀프 호스팅 */
window.BOOK.chapters.find((c) => c.id === "ch6").concepts = [
  /* ---------- 6-1 Hugging Face와 Hub ---------- */
  {
    id: "hf", file: "ch6/01-hf.html",
    title: "Hugging Face와 Hub",
    summary: "모델·데이터셋·데모를 공유하는 AI 업계의 'GitHub'. 오픈 모델을 찾고 받는 출발점이다",
    analogy: {
      icon: "🏬", title: "AI 부품 대형 마트",
      text: [
        "Hugging Face Hub는 <b>AI 부품 대형 마트</b>예요. 진열대엔 수십만 개의 모델(엔진), 데이터셋(재료), Spaces(시연 코너)가 있어요.",
        "각 상품엔 <b>설명서(모델 카드)</b>와 사용 조건(라이선스)이 붙어 있고, 계산대(라이브러리)를 통하면 코드 한 줄로 집에 가져갈 수 있어요.",
      ],
    },
    scene: {
      nodes: [
        { id: "hub", kind: "zone", label: "Hugging Face Hub (git 기반 저장소)", x: 30, y: 25, w: 470, h: 310, color: "orange" },
        { id: "mod", kind: "box", label: "Models: 가중치 · 설정 · 토크나이저", x: 55, y: 65, w: 420, h: 46, color: "blue" },
        { id: "ds", kind: "box", label: "Datasets: 학습·평가용 데이터", x: 55, y: 135, w: 420, h: 46, color: "green" },
        { id: "sp", kind: "box", label: "Spaces: Gradio·Streamlit 데모 앱", x: 55, y: 205, w: 420, h: 46, color: "purple" },
        { id: "card", kind: "box", label: "모델 카드 · 라이선스 · 다운로드 수", x: 55, y: 275, w: 420, h: 46, color: "red", hidden: true },
        { id: "dev", icon: "👩‍💻", label: "개발자", x: 660, y: 180, size: 50 },
      ],
      links: [{ id: "l1", from: "dev", to: "mod" }, { id: "l2", from: "dev", to: "ds", dashed: true }, { id: "l3", from: "dev", to: "sp", dashed: true }],
    },
    steps: [
      { title: "모델 저장소", text: "Hub의 각 모델은 <b>git 저장소</b>예요. 가중치 파일, 설정(config), 토크나이저, 모델 카드가 들어 있고 버전(커밋)도 관리돼요.",
        do: [{ hl: "mod" }, { move: { path: "mod dev", label: "다운로드", color: "blue" } }] },
      { title: "데이터셋", text: "학습·평가용 <b>데이터셋</b>도 공유돼요. datasets 라이브러리로 바로 불러와 파인튜닝이나 평가에 써요.",
        do: [{ hl: "ds" }] },
      { title: "Spaces", text: "<b>Spaces</b>는 Gradio·Streamlit 등으로 만든 데모 앱을 호스팅해요. 모델을 설치하지 않고 브라우저에서 먼저 써 볼 수 있어요.",
        do: [{ hl: "sp" }] },
      { title: "고를 때 볼 것", text: "<b>모델 카드</b>(용도·한계·평가), 라이선스, 다운로드 수·좋아요, 최근 업데이트, 지원 라이브러리를 확인해요. 출처가 불분명한 모델은 주의해요.",
        do: [{ show: "card" }, { hl: "card" }] },
      { title: "토큰과 접근", text: "일부 모델은 <b>사용 동의</b>가 필요한 게이트 모델이에요. 동의 후 발급한 <b>액세스 토큰</b>으로 내려받아요. 비공개 사내 모델 저장소로도 쓸 수 있어요.",
        do: [{ note: { id: "n1", x: 660, y: 280, text: "게이트 모델 → 토큰", color: "orange" } }] },
    ],
    explain: [
      "<b>Hugging Face</b>는 오픈 AI 생태계의 중심 플랫폼이자 회사예요. 핵심은 <b>Hub</b>로, 모델·데이터셋·Spaces(데모 앱)를 git 기반 저장소로 호스팅해요. 거의 모든 오픈 웨이트 모델(Llama·Qwen·Gemma·Mistral 등)이 여기에 공개되고, 커뮤니티의 파인튜닝·양자화 버전도 함께 올라와요.",
      "라이브러리 생태계도 중요해요. <b>transformers</b>(모델 로딩·추론·학습), <b>datasets</b>, <b>tokenizers</b>, <b>huggingface_hub</b>(다운로드·업로드·추론 클라이언트), <b>peft</b>(LoRA 등 효율적 파인튜닝), <b>accelerate</b>, 브라우저용 <b>Transformers.js</b>(6-5) 등이 있어요. 가중치 파일은 안전한 <b>safetensors</b> 형식이 표준이에요.",
      "<b>보안·신뢰</b>: 누구나 업로드할 수 있으므로 공식 조직 계정의 모델인지, 라이선스가 맞는지 확인해요. 예전 pickle 형식 가중치는 로딩 시 임의 코드 실행 위험이 있어 safetensors를 우선하고, trust_remote_code 옵션은 코드를 검토한 경우에만 켜요. 기업은 비공개 저장소·조직 기능으로 사내 모델을 관리하기도 해요.",
    ],
    points: [
      "Hugging Face Hub = <b>AI의 GitHub</b>",
      "<b>Models · Datasets · Spaces</b>",
      "고를 땐 <b>모델 카드·라이선스·출처</b> 확인",
      "가중치는 <b>safetensors</b> 우선",
      "게이트·비공개 모델은 <b>액세스 토큰</b>으로",
    ],
    practice: [
      { tag: "실무", text: "일본어·한국어 지원 모델을 찾을 땐 Hub에서 언어·태스크 필터를 걸고 다운로드 수로 정렬해 후보를 고른 뒤, 모델 카드의 평가 결과와 라이선스를 확인하고 Spaces 데모가 있으면 먼저 써 보세요." },
      { tag: "AWS", text: "Hub에서 받은 모델을 SageMaker나 EC2 GPU 인스턴스에 배포할 수 있어요. 매번 Hub에서 받지 말고 S3에 미러링해 두면 배포 속도와 외부 의존성을 줄일 수 있어요." },
    ],
    tables: [{
      title: "Hub의 구성",
      head: ["구성", "내용", "활용"],
      rows: [
        ["Models", "가중치·설정·토크나이저", "추론·파인튜닝"],
        ["Datasets", "학습·평가 데이터", "학습·벤치마크"],
        ["Spaces", "데모 앱 호스팅", "설치 없이 체험·시연"],
        ["모델 카드", "용도·한계·라이선스", "선택·검증"],
      ],
    }],
    terms: [
      ["Hugging Face Hub", "모델·데이터셋·데모를 공유하는 플랫폼"],
      ["모델 카드", "모델의 설명·용도·한계·라이선스 문서"],
      ["safetensors", "임의 코드 실행 위험이 없는 가중치 저장 형식"],
      ["Spaces", "Hub에서 호스팅되는 데모 앱"],
      ["게이트 모델", "이용 동의 후 접근 가능한 모델"],
    ],
  },

  /* ---------- 6-2 Hugging Face 모델 ---------- */
  {
    id: "hf-models", file: "ch6/02-hf-models.html",
    title: "Hugging Face의 모델들",
    summary: "같은 모델도 원본·지시 튜닝·양자화·파생 버전이 따로 있다. 이름을 읽을 줄 알면 고르기 쉽다",
    analogy: {
      icon: "🏷️", title: "같은 제품의 여러 판본",
      text: [
        "한 책에도 <b>원서, 해설판, 포켓판, 번역판</b>이 있죠. 모델도 원본(base), 대화용(instruct), 경량판(양자화), 특화판(파인튜닝)이 따로 올라와요.",
        "모델 이름의 꼬리표(Instruct, 7B, GGUF, Q4…)를 읽을 줄 알면 <b>내 목적에 맞는 판본</b>을 바로 고를 수 있어요.",
      ],
    },
    scene: {
      nodes: [
        { id: "base", kind: "box", label: "원본(base): 이어 쓰기용", x: 40, y: 50, w: 230, h: 46, color: "blue" },
        { id: "inst", kind: "box", label: "Instruct / Chat: 대화·지시용", x: 40, y: 140, w: 230, h: 46, color: "green" },
        { id: "q", kind: "box", label: "양자화: GGUF · AWQ · GPTQ", x: 320, y: 140, w: 230, h: 46, color: "orange", hidden: true },
        { id: "ft", kind: "box", label: "파인튜닝 파생: 도메인·언어 특화", x: 320, y: 50, w: 230, h: 46, color: "purple", hidden: true },
        { id: "name", kind: "box", label: "예) Org/Model-7B-Instruct-GGUF (Q4_K_M)", x: 40, y: 260, w: 510, h: 46, color: "red", hidden: true },
        { id: "mem", kind: "box", label: "7B: 14GB → 4bit 5GB", x: 585, y: 140, w: 190, h: 46, color: "blue", hidden: true },
      ],
      links: [{ from: "base", to: "inst" }, { id: "lq", from: "inst", to: "q", hidden: true }, { id: "lf", from: "base", to: "ft", hidden: true }, { id: "lm", from: "q", to: "mem", hidden: true }],
    },
    steps: [
      { title: "원본과 지시 튜닝", text: "<b>base</b>는 사전학습만 한 모델(이어 쓰기), <b>Instruct·Chat</b>은 지시를 따르도록 후학습한 모델이에요. 앱에서 쓰는 건 대부분 Instruct예요.",
        do: [{ hl: "base inst" }] },
      { title: "파생 모델", text: "커뮤니티가 특정 언어·도메인(법률·의료·코드)에 맞춰 <b>파인튜닝한 파생 모델</b>도 많아요. 원본 라이선스를 따르는지 확인해요.",
        do: [{ show: "ft lf" }, { hl: "ft" }] },
      { title: "양자화 버전", text: "가중치 정밀도를 낮춘 <b>양자화 버전</b>이 따로 올라와요. GGUF(llama.cpp·Ollama용), AWQ·GPTQ(GPU 서버용) 등 실행 환경별 형식이 달라요.",
        do: [{ show: "q lq" }, { hl: "q" }] },
      { title: "메모리 어림", text: "필요 메모리 ≈ <b>파라미터 수 × 바이트</b>. 7B 모델은 16bit면 약 14GB, 4bit 양자화면 약 4~5GB예요. 여기에 컨텍스트(KV 캐시) 메모리가 더해져요.",
        do: [{ show: "mem lm" }, { hl: "mem" }] },
      { title: "이름 읽기", text: "<b>조직/모델-크기-용도-형식(양자화 수준)</b> 순으로 읽어요. 7B는 파라미터 70억, Instruct는 대화용, GGUF는 형식, Q4_K_M은 4bit 계열 양자화예요.",
        do: [{ show: "name" }, { hl: "name" }] },
    ],
    explain: [
      "<b>모델 판본</b>: 같은 계열에도 (1) <b>base</b>(사전학습만), (2) <b>instruct/chat</b>(지시 이행·대화 후학습), (3) 특정 작업 특화(코드·수학·비전), (4) 커뮤니티 <b>파인튜닝 파생</b>, (5) <b>양자화</b> 버전이 따로 올라와요. 앱에서 대화·지시용으로 쓸 땐 instruct 계열을, 직접 파인튜닝의 출발점으로는 base 또는 instruct를 고르는 게 일반적이에요.",
      "<b>양자화 형식</b>: <b>GGUF</b>는 llama.cpp 계열(Ollama·LM Studio 포함)의 파일 형식으로 CPU·Apple Silicon·소비자 GPU에서 돌리기 좋아요. Q4_K_M, Q5, Q8 같은 접미사가 양자화 방식·비트 수를 뜻해요. <b>AWQ·GPTQ</b>는 GPU 서버(vLLM 등)에서 많이 쓰는 4bit 양자화 형식이에요. 비트를 낮출수록 작고 빠르지만 품질이 조금씩 떨어져요.",
      "<b>메모리 어림 계산</b>: 가중치 메모리 ≈ 파라미터 수 × (비트/8). FP16/BF16은 파라미터당 2바이트, 8bit는 1바이트, 4bit는 약 0.5바이트예요. 실제로는 컨텍스트 길이·동시 요청 수에 비례하는 <b>KV 캐시</b>와 런타임 오버헤드가 더해지므로 여유를 둬야 해요. MoE 모델은 전체 파라미터는 크지만 토큰당 활성 파라미터는 작아, 메모리는 많이 들고 계산은 상대적으로 가벼워요.",
    ],
    points: [
      "<b>base</b>(이어 쓰기) vs <b>Instruct</b>(대화·지시)",
      "커뮤니티 <b>파생 모델</b>은 원본 라이선스 확인",
      "<b>GGUF</b>(로컬) · <b>AWQ·GPTQ</b>(GPU 서버) 양자화",
      "메모리 ≈ <b>파라미터 × 바이트</b> + KV 캐시",
      "이름 = <b>조직/모델-크기-용도-형식</b>",
    ],
    practice: [
      { tag: "실무", text: "16GB 메모리 노트북에서 로컬 모델을 돌린다면 7~8B급 Instruct 모델의 4bit GGUF부터 시작해 보세요. 14B 이상은 메모리가 빠듯해 다른 작업과 함께 쓰기 어려울 수 있어요." },
      { tag: "AWS", text: "EC2 GPU 인스턴스를 고를 때 'GPU 메모리 ≥ 가중치 + KV 캐시 + 여유'를 기준으로 계산하세요. 메모리가 부족하면 양자화 버전을 쓰거나 GPU 여러 장에 나눠 올려야 해요." },
    ],
    tables: [{
      title: "정밀도별 메모리 어림 (7B 모델, 가중치만)",
      head: ["정밀도", "파라미터당", "약 메모리"],
      rows: [
        ["FP16 / BF16", "2바이트", "~14GB"],
        ["8bit", "1바이트", "~7GB"],
        ["4bit (GGUF Q4·AWQ 등)", "~0.5바이트", "~4~5GB"],
      ],
    }],
    terms: [
      ["Instruct 모델", "지시를 따르도록 후학습한 모델"],
      ["GGUF", "llama.cpp 계열의 양자화 모델 파일 형식"],
      ["AWQ / GPTQ", "GPU 추론용 4bit 양자화 기법"],
      ["KV 캐시", "생성 중 이전 토큰의 어텐션 값을 저장하는 메모리"],
      ["7B", "파라미터 약 70억 개"],
    ],
  },

  /* ---------- 6-3 Hugging Face Tasks ---------- */
  {
    id: "hf-tasks", file: "ch6/03-hf-tasks.html",
    title: "Hugging Face Tasks와 pipeline",
    summary: "'무엇을 하고 싶은가(태스크)'로 모델을 찾고, pipeline 한 줄로 바로 실행한다",
    analogy: {
      icon: "🗂️", title: "업무별 전문가 찾기",
      text: [
        "'번역해 줄 사람', '사진 속 물건 찾아 줄 사람'처럼 <b>할 일로 전문가를 찾는</b> 인력 사무소예요.",
        "꼭 거대한 LLM이 아니어도, 감정 분석·개체명 인식처럼 <b>좁은 일엔 작고 빠른 전문 모델</b>이 더 싸고 정확할 때가 많아요.",
      ],
    },
    scene: {
      nodes: [
        { id: "nlp", kind: "box", label: "텍스트: 분류 · 개체명 · 요약 · 번역 · 생성", x: 30, y: 40, w: 340, h: 44, color: "blue" },
        { id: "cv", kind: "box", label: "비전: 이미지 분류 · 객체 탐지 · 분할", x: 30, y: 105, w: 340, h: 44, color: "green" },
        { id: "au", kind: "box", label: "오디오: 음성 인식 · 오디오 분류 · TTS", x: 30, y: 170, w: 340, h: 44, color: "orange" },
        { id: "mm", kind: "box", label: "멀티모달: 이미지→텍스트 · 문서 QA", x: 30, y: 235, w: 340, h: 44, color: "purple" },
        { id: "pipe", kind: "box", label: "pipeline(\"sentiment-analysis\")", x: 450, y: 105, w: 310, h: 50, color: "red", hidden: true },
        { id: "res", kind: "box", label: "[{label: POSITIVE, score: 0.98}]", x: 450, y: 210, w: 310, h: 46, color: "green", hidden: true },
      ],
      links: [{ id: "lp", from: "nlp", to: "pipe", hidden: true }, { id: "lr", from: "pipe", to: "res", hidden: true }],
    },
    steps: [
      { title: "태스크로 분류", text: "Hub는 모델을 <b>태스크</b>(text-classification, translation, object-detection …)로 분류해요. 하고 싶은 일로 모델을 찾을 수 있어요.",
        do: [{ hl: "nlp cv au mm" }] },
      { title: "다양한 영역", text: "텍스트뿐 아니라 <b>비전·오디오·멀티모달</b> 태스크가 있어요. 각 태스크 페이지엔 설명·대표 모델·데이터셋·평가 지표가 정리돼 있어요.",
        do: [{ hl: "cv au" }] },
      { title: "pipeline 한 줄", text: "transformers의 <b>pipeline(태스크)</b>을 부르면 적당한 기본 모델을 받아 전처리·추론·후처리를 한 번에 해요. 모델을 직접 지정하는 게 좋아요.",
        do: [{ show: "pipe lp" }, { move: { path: "nlp pipe", label: "이 제품 최고!", color: "blue" } }] },
      { title: "결과", text: "태스크별로 정해진 형식의 결과(라벨·점수, 박스 좌표, 텍스트 등)가 나와요.",
        do: [{ show: "res lr" }, { move: { path: "pipe res", label: "결과", color: "green" } }] },
      { title: "LLM과 나눠 쓰기", text: "대량 감정 분석·스팸 분류·개체명 추출 같은 <b>좁은 작업</b>은 작은 전문 모델이 LLM보다 훨씬 싸고 빠를 수 있어요. 복잡한 판단만 LLM에 맡겨요.",
        do: [{ note: { id: "n1", x: 600, y: 300, text: "좁은 일은 작은 모델", color: "purple" } }] },
    ],
    explain: [
      "<b>Hugging Face Tasks</b>는 AI 문제를 태스크 단위로 정리한 체계예요. 텍스트(분류·토큰 분류/NER·질의응답·요약·번역·생성·문장 유사도·제로샷 분류), 비전(이미지 분류·객체 탐지·분할·깊이 추정), 오디오(음성 인식·오디오 분류·음성 합성), 멀티모달(이미지 캡션·시각 질의응답·문서 질의응답) 등이 있어요. 각 태스크 페이지에서 개념·대표 모델·데이터셋·지표를 볼 수 있어요.",
      "<b>pipeline</b>은 transformers의 고수준 API로, 태스크 이름(과 모델 ID)만 주면 토크나이저·모델 로딩, 전처리, 추론, 후처리를 묶어 실행해요. 프로토타입에 매우 편하고, 운영에서는 <b>모델 ID와 버전(revision)을 명시</b>해 기본 모델이 바뀌어도 결과가 달라지지 않게 해요. GPU가 있으면 device 설정으로 가속해요.",
      "<b>작은 전문 모델 vs LLM</b>: 정해진 라벨 분류, 개체명 인식, 임베딩, 재정렬 같은 작업은 수천만~수억 파라미터의 작은 모델이 CPU에서도 빠르게 돌고, 라벨 데이터로 파인튜닝하면 LLM보다 정확할 때도 있어요. 반대로 라벨이 자주 바뀌거나 설명·추론이 필요하면 LLM의 제로샷·Few-shot이 유리해요. 두 가지를 조합하는 설계가 비용 효율적이에요.",
    ],
    points: [
      "Tasks = <b>할 일 기준</b>으로 모델 찾기",
      "<b>텍스트·비전·오디오·멀티모달</b> 태스크",
      "<b>pipeline</b>으로 한 줄 추론",
      "운영에선 <b>모델 ID·버전 명시</b>",
      "좁은 작업은 <b>작은 전문 모델</b>이 싸고 빠름",
    ],
    practice: [
      { tag: "Django", text: "리뷰 감정 분석처럼 대량·단순한 작업은 transformers pipeline으로 작은 모델을 Celery 워커에서 돌리면 API 비용 없이 처리할 수 있어요. 모델은 워커 시작 시 한 번만 로드하세요." },
      { tag: "실무", text: "문의 분류에 LLM을 쓰다 비용이 커지면, LLM이 라벨링한 결과 수천 건을 모아 작은 분류 모델을 파인튜닝하는 '증류' 방식으로 바꾸는 것도 좋은 전략이에요." },
    ],
    tables: [{
      title: "태스크 예시",
      head: ["영역", "태스크", "예시 용도"],
      rows: [
        ["텍스트", "text-classification", "감정·스팸 분류"],
        ["텍스트", "token-classification (NER)", "이름·주소 추출"],
        ["비전", "object-detection", "제품 결함 위치"],
        ["오디오", "automatic-speech-recognition", "음성 → 텍스트"],
        ["멀티모달", "document-question-answering", "문서 이미지 질의"],
      ],
    }],
    terms: [
      ["태스크", "모델이 수행하는 문제 유형"],
      ["pipeline", "태스크 단위로 추론 전 과정을 묶은 transformers API"],
      ["NER", "문장에서 이름·장소 등 개체를 찾는 작업"],
      ["제로샷 분류", "학습 없이 라벨 이름만으로 분류하는 것"],
      ["증류", "큰 모델의 출력으로 작은 모델을 학습시키는 기법"],
    ],
  },

  /* ---------- 6-4 Inference SDK ---------- */
  {
    id: "inference-sdk", file: "ch6/04-inference-sdk.html",
    title: "Hugging Face Inference SDK",
    summary: "모델을 직접 띄우지 않고 Hugging Face를 통해 원격으로 추론을 호출하는 클라이언트",
    analogy: {
      icon: "🛎️", title: "배달 주문 앱",
      text: [
        "요리를 직접 하려면 주방(GPU)과 재료(모델 다운로드)가 필요해요. <b>배달 앱</b>을 쓰면 메뉴만 고르면 여러 식당 중 한 곳이 만들어 보내 줘요.",
        "Inference SDK는 그 앱이에요. <b>모델 이름만 지정</b>하면 Hugging Face나 제휴 추론 업체가 실행해서 결과를 돌려줘요.",
      ],
    },
    scene: {
      nodes: [
        { id: "app", icon: "🖥️", label: "우리 코드", x: 70, y: 180, size: 50 },
        { id: "cl", kind: "box", label: "InferenceClient (Python · JS)", x: 160, y: 155, w: 230, h: 50, color: "blue" },
        { id: "rt", kind: "box", label: "Hugging Face 라우터", x: 440, y: 155, w: 160, h: 50, color: "orange" },
        { id: "p1", kind: "box", label: "추론 제공 업체 A", x: 640, y: 60, w: 140, h: 40, color: "green" },
        { id: "p2", kind: "box", label: "추론 제공 업체 B", x: 640, y: 160, w: 140, h: 40, color: "green" },
        { id: "ep", kind: "box", label: "Inference Endpoints (전용)", x: 600, y: 260, w: 180, h: 44, color: "purple", hidden: true },
      ],
      links: [{ from: "app", to: "cl" }, { from: "cl", to: "rt" }, { from: "rt", to: "p1" }, { from: "rt", to: "p2" }, { id: "le", from: "cl", to: "ep", dashed: true, hidden: true }],
    },
    steps: [
      { title: "클라이언트 만들기", text: "huggingface_hub의 <b>InferenceClient</b>(JS는 @huggingface/inference)를 HF 토큰으로 만들어요.",
        do: [{ hl: "cl" }, { move: { path: "app cl", label: "HF 토큰", color: "blue" } }] },
      { title: "태스크 메서드", text: "chat_completion, text_to_image, automatic_speech_recognition, feature_extraction(임베딩)처럼 <b>태스크별 메서드</b>를 호출해요. 채팅은 OpenAI와 비슷한 형식이에요.",
        do: [{ move: { path: "cl rt", label: "model + 입력", color: "orange" } }] },
      { title: "추론 제공 업체", text: "요청은 Hugging Face 라우터를 거쳐 <b>여러 추론 제공 업체</b> 중 하나에서 실행돼요. 업체를 직접 지정하거나 자동 선택하게 할 수 있어요.",
        do: [{ move: [{ path: "rt p1", label: "실행", color: "green" }, { path: "p1 rt cl", label: "결과", color: "green", delay: 800 }] }] },
      { title: "전용 엔드포인트", text: "트래픽이 많거나 데이터 격리가 필요하면 <b>Inference Endpoints</b>로 원하는 모델을 전용 GPU 인스턴스에 배포해 같은 클라이언트로 호출해요.",
        do: [{ show: "ep le" }, { hl: "ep" }] },
      { title: "언제 쓰나", text: "오픈 모델을 <b>GPU 없이 빠르게 시험</b>하거나, 여러 모델을 비교하거나, 소규모 기능에 쓰기 좋아요. 무료 한도·요금·제공 모델은 바뀌니 확인해요.",
        do: [{ note: { id: "n1", x: 280, y: 290, text: "GPU 없이 오픈 모델 시험", color: "blue" } }] },
    ],
    explain: [
      "<b>Inference SDK</b>는 Hugging Face의 원격 추론을 호출하는 클라이언트 라이브러리예요. Python의 huggingface_hub <b>InferenceClient</b>와 JavaScript의 @huggingface/inference가 있어요. 채팅 생성(OpenAI 호환에 가까운 chat_completion), 텍스트-이미지, 음성 인식, 임베딩(feature_extraction), 분류 등 태스크별 메서드를 제공하고 스트리밍도 지원해요.",
      "실행 백엔드는 크게 두 가지예요. (1) <b>Inference Providers</b>: Hugging Face가 여러 서버리스 추론 업체를 하나의 API·토큰·청구로 묶어 주는 방식. 모델 ID만으로 호출하고 업체를 지정하거나 자동 라우팅할 수 있어요. (2) <b>Inference Endpoints</b>: 선택한 모델을 내 전용 인스턴스(클라우드·리전·GPU 선택)에 배포하는 관리형 서비스로, 데이터 격리·안정적 지연이 필요할 때 써요.",
      "<b>장단점</b>: GPU·서버 없이 수많은 오픈 모델을 바로 써 볼 수 있고, 코드가 단순해요. 반면 서버리스는 모델·업체에 따라 지연·가용성이 달라지고, 데이터가 외부 업체로 가므로 정책 검토가 필요해요. 대량·상시 트래픽이라면 전용 엔드포인트나 자체 호스팅(6-6)과 비용을 비교해요.",
    ],
    points: [
      "<b>InferenceClient</b>로 원격 추론 호출",
      "<b>태스크별 메서드</b>: 채팅·이미지·음성·임베딩",
      "<b>Inference Providers</b>: 여러 업체를 하나의 API로",
      "<b>Inference Endpoints</b>: 전용 인스턴스 배포",
      "GPU 없이 <b>오픈 모델 시험·비교</b>에 유용",
    ],
    practice: [
      { tag: "Django", text: "자체 GPU 없이 오픈 임베딩 모델을 쓰고 싶다면 InferenceClient.feature_extraction으로 벡터를 받아 pgvector에 저장해 보세요. 나중에 트래픽이 커지면 같은 모델을 자체 서버로 옮기면 돼요." },
      { tag: "실무", text: "여러 오픈 모델을 평가 세트로 비교할 때, 각 모델을 직접 띄우는 대신 Inference SDK로 모델 ID만 바꿔 가며 돌리면 준비 시간을 크게 줄일 수 있어요." },
    ],
    tables: [{
      title: "Hugging Face 추론 방식 비교",
      head: ["방식", "특징", "적합"],
      rows: [
        ["Inference Providers", "서버리스·여러 업체·토큰 하나", "시험·소규모"],
        ["Inference Endpoints", "전용 인스턴스·리전 선택", "운영·격리 필요"],
        ["로컬 transformers", "직접 실행·완전 통제", "GPU 보유·오프라인"],
      ],
    }],
    terms: [
      ["InferenceClient", "Hugging Face 원격 추론 Python 클라이언트"],
      ["Inference Providers", "여러 서버리스 추론 업체를 묶은 HF 기능"],
      ["Inference Endpoints", "모델을 전용 인스턴스에 배포하는 HF 서비스"],
      ["서버리스 추론", "인프라 관리 없이 요청 단위로 쓰는 추론"],
    ],
  },

  /* ---------- 6-5 Transformers.js ---------- */
  {
    id: "transformers-js", file: "ch6/05-transformers-js.html",
    title: "Transformers.js",
    summary: "브라우저나 Node.js 안에서 모델을 직접 실행한다. 서버 비용 0, 데이터는 사용자 기기에 머문다",
    analogy: {
      icon: "🎒", title: "휴대용 통역기",
      text: [
        "보통은 통역을 맡기려면 <b>통역 센터(서버)</b>에 전화해야 해요. Transformers.js는 <b>주머니 속 통역기</b>를 주는 거예요.",
        "인터넷이 약해도, 말한 내용이 밖으로 나가지 않아도 바로 통역돼요. 다만 주머니에 들어갈 만큼 <b>작은 모델</b>만 가능해요.",
      ],
    },
    scene: {
      nodes: [
        { id: "br", kind: "zone", label: "사용자 브라우저", x: 30, y: 25, w: 480, h: 310, color: "blue" },
        { id: "ui", kind: "box", label: "웹 페이지 (React 등)", x: 60, y: 60, w: 200, h: 46, color: "blue" },
        { id: "tjs", kind: "box", label: "Transformers.js pipeline", x: 60, y: 150, w: 200, h: 46, color: "orange" },
        { id: "rt", kind: "box", label: "ONNX Runtime · WebGPU", x: 60, y: 240, w: 200, h: 46, color: "purple" },
        { id: "cache", kind: "box", label: "모델 캐시 (재사용)", x: 290, y: 150, w: 200, h: 46, color: "green", hidden: true },
        { id: "hub", icon: "🤗", label: "Hub (ONNX 모델)", x: 680, y: 170, size: 50 },
      ],
      links: [{ from: "ui", to: "tjs" }, { from: "tjs", to: "rt" }, { id: "lh", from: "hub", to: "cache", dashed: true, hidden: true }, { id: "lc", from: "cache", to: "tjs", hidden: true }],
    },
    steps: [
      { title: "JS용 transformers", text: "<b>Transformers.js</b>는 Python transformers와 비슷한 pipeline API를 JavaScript로 제공해요. 브라우저·Node.js·웹 워커에서 동작해요.",
        do: [{ hl: "tjs" }, { move: { path: "ui tjs", label: "pipeline 호출", color: "orange" } }] },
      { title: "모델 다운로드", text: "처음 실행할 때 Hub에서 <b>ONNX 형식 모델</b>을 받아요. 브라우저 캐시에 저장돼 다음부터는 바로 로드돼요.",
        do: [{ show: "cache lc lh" }, { move: { path: "hub cache", label: "ONNX 모델", color: "green" } }] },
      { title: "기기에서 실행", text: "<b>ONNX Runtime</b>이 WebAssembly(CPU)나 <b>WebGPU</b>(GPU)로 추론해요. 서버로 데이터를 보내지 않아요.",
        do: [{ hl: "rt" }, { move: { path: "tjs rt", label: "추론", color: "purple" } }] },
      { title: "잘 맞는 작업", text: "임베딩·감정 분석·번역·음성 인식·배경 제거·객체 탐지 같은 <b>작은 모델 작업</b>, 그리고 개인정보를 밖에 보내면 안 되는 기능에 좋아요.",
        do: [{ hl: "ui" }] },
      { title: "한계", text: "모델 다운로드 크기, 기기 성능 편차, 메모리 제한 때문에 <b>큰 LLM은 부담</b>이에요. 웹 워커로 UI 멈춤을 막고, 로딩 진행률을 보여 줘요.",
        do: [{ note: { id: "n1", x: 650, y: 300, text: "큰 모델은 부담", color: "red" } }] },
    ],
    explain: [
      "<b>Transformers.js</b>는 Hugging Face가 만든 JavaScript 라이브러리로, Python transformers와 비슷한 <b>pipeline API</b>로 모델을 브라우저·Node.js·Deno 등에서 직접 실행해요. 내부적으로 <b>ONNX Runtime</b>을 쓰며, 기본은 WebAssembly(CPU), 지원 브라우저에선 <b>WebGPU</b>로 GPU 가속을 할 수 있어요. 모델은 ONNX로 변환된 버전(Hub에 많이 올라와 있음)을 사용하고, 양자화된 버전으로 다운로드 크기를 줄여요.",
      "<b>장점</b>: (1) <b>서버 비용 없음</b> — 연산이 사용자 기기에서 일어남, (2) <b>프라이버시</b> — 입력 데이터가 기기를 떠나지 않음, (3) 오프라인 동작, (4) 네트워크 왕복 없는 낮은 지연. 브라우저 내 의미 검색(임베딩), 실시간 음성 인식, 이미지 배경 제거, 텍스트 분류, 번역 등에 쓰여요.",
      "<b>주의점</b>: 첫 실행 시 모델 다운로드(수십~수백 MB)가 필요해 로딩 UX가 중요해요. 기기마다 성능 차이가 크고, 모바일은 메모리 한계가 있어요. 무거운 추론은 <b>웹 워커</b>에서 돌려 메인 스레드(UI)를 막지 않게 해요. 큰 LLM은 브라우저에서도 실행 예제가 있지만, 일반 사용자 대상 서비스에는 아직 소형 모델 위주가 현실적이에요.",
    ],
    points: [
      "Transformers.js = <b>JS로 모델을 기기에서 실행</b>",
      "<b>ONNX Runtime</b> + WASM / <b>WebGPU</b>",
      "<b>서버 비용 0 · 프라이버시 · 오프라인</b>",
      "첫 다운로드 후 <b>캐시</b>로 재사용",
      "<b>웹 워커</b> 사용, 큰 모델은 부담",
    ],
    practice: [
      { tag: "React", text: "React 앱에서 Transformers.js를 웹 워커로 띄워 임베딩 모델을 실행하면, 사용자가 업로드한 메모를 서버로 보내지 않고 브라우저 안에서 의미 검색할 수 있어요. 로딩 진행률 콜백으로 프로그레스 바를 보여 주세요." },
      { tag: "실무", text: "개인정보가 담긴 문서의 마스킹 전처리(이름·전화번호 NER)를 브라우저에서 먼저 하고, 마스킹된 텍스트만 서버 LLM에 보내는 구조도 가능해요." },
    ],
    tables: [{
      title: "브라우저 실행 vs 서버 실행",
      head: ["", "브라우저 (Transformers.js)", "서버 (API·자체 호스팅)"],
      rows: [
        ["비용", "서버 비용 없음", "요청·GPU 비용"],
        ["데이터", "기기에 머묾", "서버로 전송"],
        ["모델 크기", "소형 위주", "대형 가능"],
        ["성능 일관성", "기기마다 다름", "일정"],
      ],
    }],
    terms: [
      ["Transformers.js", "JS로 모델을 브라우저·Node에서 실행하는 HF 라이브러리"],
      ["ONNX", "프레임워크 간 호환되는 모델 표현 형식"],
      ["WebGPU", "브라우저에서 GPU 연산을 쓰는 웹 표준 API"],
      ["WebAssembly", "브라우저에서 빠르게 실행되는 바이너리 형식"],
      ["웹 워커", "메인 스레드와 별도로 스크립트를 실행하는 브라우저 기능"],
    ],
  },

  /* ---------- 6-6 셀프 호스팅 ---------- */
  {
    id: "self-hosted", file: "ch6/06-self-hosted.html",
    title: "셀프 호스팅 AI 모델",
    summary: "오픈 모델을 내 서버·클라우드 GPU에서 직접 운영한다. 통제권을 얻는 대신 운영 책임을 진다",
    analogy: {
      icon: "🏭", title: "외주 생산 vs 자체 공장",
      text: [
        "API는 <b>외주 생산</b>이에요. 주문한 만큼만 돈을 내고 공장 관리는 신경 안 써요. 자체 호스팅은 <b>내 공장</b>을 짓는 거예요.",
        "공장이 있으면 기밀 유지·맞춤 생산이 자유롭지만, 기계(GPU) 구매·유지보수·야간 당직은 모두 내 몫이에요. <b>가동률</b>이 낮으면 오히려 손해예요.",
      ],
    },
    scene: {
      nodes: [
        { id: "app", icon: "🖥️", label: "우리 앱", x: 70, y: 180, size: 50 },
        { id: "gw", kind: "box", label: "OpenAI 호환 엔드포인트", x: 160, y: 155, w: 200, h: 50, color: "blue" },
        { id: "eng", kind: "box", label: "추론 서버: vLLM · TGI · SGLang · llama.cpp", x: 410, y: 60, w: 360, h: 50, color: "orange" },
        { id: "gpu", kind: "box", label: "GPU (온프레미스 · 클라우드)", x: 410, y: 155, w: 360, h: 50, color: "green" },
        { id: "ops", kind: "box", label: "운영: 모니터링 · 오토스케일 · 업데이트 · 보안", x: 410, y: 250, w: 360, h: 50, color: "red", hidden: true },
      ],
      links: [{ from: "app", to: "gw" }, { from: "gw", to: "eng" }, { from: "eng", to: "gpu" }, { id: "lo", from: "gpu", to: "ops", hidden: true }],
    },
    steps: [
      { title: "왜 직접?", text: "<b>데이터를 외부로 보낼 수 없을 때</b>, 모델 버전을 완전히 통제하고 싶을 때, 파인튜닝 모델을 써야 할 때, 대량 트래픽에서 비용을 낮추고 싶을 때 고려해요.",
        do: [{ hl: "app" }] },
      { title: "추론 서버", text: "<b>vLLM·TGI·SGLang</b>(GPU 서버용, 높은 처리량)이나 <b>llama.cpp</b>(CPU·소형 GPU용) 같은 추론 엔진이 모델을 띄워요.",
        do: [{ hl: "eng" }] },
      { title: "호환 API로 노출", text: "대부분의 추론 서버는 <b>OpenAI 호환 엔드포인트</b>를 제공해, 앱 코드는 base_url만 바꾸면 돼요.",
        do: [{ move: [{ path: "app gw eng", label: "chat 요청", color: "blue" }, { path: "eng gpu", label: "연산", color: "green", delay: 700 }] }] },
      { title: "운영 책임", text: "GPU 확보, 장애 대응, 오토스케일, 모델 업데이트, 보안 패치, <b>모니터링</b>(지연·처리량·GPU 사용률)이 모두 우리 몫이에요.",
        do: [{ show: "ops lo" }, { hl: "ops" }] },
      { title: "비용 판단", text: "GPU는 <b>사용하지 않아도 시간당 비용</b>이 나가요. 트래픽이 적거나 들쭉날쭉하면 API가 싸고, 꾸준히 많으면 자체 호스팅이 유리할 수 있어요. 직접 계산해 비교해요.",
        do: [{ note: { id: "n1", x: 200, y: 280, text: "가동률이 비용을 좌우", color: "orange" } }] },
    ],
    explain: [
      "<b>셀프 호스팅</b>은 오픈 웨이트 모델을 자체 인프라(온프레미스 서버, 클라우드 GPU 인스턴스, 쿠버네티스 클러스터)에서 직접 실행하는 방식이에요. 이유는 주로 (1) <b>데이터 주권·규제</b>(외부 전송 불가), (2) 모델·버전의 완전한 통제, (3) 자체 파인튜닝 모델 서빙, (4) 대량·상시 트래픽에서의 <b>단가 절감</b>, (5) 오프라인·폐쇄망 환경이에요.",
      "<b>추론 엔진</b>: <b>vLLM</b>은 PagedAttention과 연속 배칭으로 높은 처리량을 내는 대표적 GPU 서빙 엔진이에요. Hugging Face <b>TGI</b>, <b>SGLang</b>, NVIDIA 계열(TensorRT-LLM 등)도 있어요. CPU·Apple Silicon·소형 GPU에서는 <b>llama.cpp</b>(GGUF)가 널리 쓰이고, 개인 PC용으로는 이를 감싼 Ollama·LM Studio(6-7)가 편해요. 대부분 OpenAI 호환 API를 제공해요.",
      "<b>비용 비교</b>: API는 토큰당 과금이라 사용량에 비례하고, 자체 호스팅은 GPU 시간당 비용이 <b>고정적</b>이에요. '하루 처리 토큰 ÷ GPU가 처리할 수 있는 토큰'으로 필요한 GPU 수를 어림하고, 엔지니어 운영 시간까지 비용에 넣어 비교해요. 보통 초기엔 API로 검증하고, 규제·비용 요구가 명확해질 때 자체 호스팅으로 옮기는 경로가 안전해요.",
    ],
    points: [
      "이유: <b>데이터 통제 · 버전 통제 · 맞춤 모델 · 대량 비용</b>",
      "엔진: <b>vLLM · TGI · SGLang</b>(GPU), <b>llama.cpp</b>(로컬)",
      "대부분 <b>OpenAI 호환 API</b> 제공",
      "운영(장애·스케일·보안·모니터링)은 <b>우리 책임</b>",
      "GPU는 <b>놀아도 과금</b> → 가동률로 판단",
    ],
    practice: [
      { tag: "AWS", text: "AWS에서는 GPU EC2 인스턴스에 vLLM 컨테이너를 띄우거나, EKS에서 GPU 노드 그룹으로 운영하거나, SageMaker 엔드포인트를 쓰는 방법이 있어요. 야간에 트래픽이 없다면 스케줄로 인스턴스를 내려 비용을 아끼세요." },
      { tag: "실무", text: "폐쇄망 고객사 프로젝트라면 모델 가중치·추론 엔진 이미지·의존 패키지를 사전에 반입해야 해요. 반입 절차가 오래 걸리니 모델 선정을 일찍 확정하는 게 중요해요." },
    ],
    tables: [{
      title: "API vs 셀프 호스팅",
      head: ["", "API", "셀프 호스팅"],
      rows: [
        ["비용 구조", "토큰 비례 (변동비)", "GPU 시간 (고정비)"],
        ["데이터", "제공자에게 전송", "내부 보관"],
        ["운영 부담", "거의 없음", "큼"],
        ["모델 선택", "제공 모델 내", "오픈 모델·자체 파인튜닝"],
        ["적합", "검증·변동 트래픽", "규제·대량 상시 트래픽"],
      ],
    }],
    terms: [
      ["셀프 호스팅", "모델을 자체 인프라에서 직접 운영하는 것"],
      ["vLLM", "고처리량 GPU LLM 서빙 엔진"],
      ["TGI", "Hugging Face의 Text Generation Inference 서버"],
      ["llama.cpp", "CPU·소형 GPU용 경량 LLM 추론 엔진"],
      ["가동률", "자원이 실제로 사용되는 시간 비율"],
    ],
  },

  /* ---------- 6-7 Ollama와 LM Studio ---------- */
  {
    id: "ollama-lmstudio", file: "ch6/07-ollama-lmstudio.html",
    title: "Ollama와 LM Studio",
    summary: "내 PC에서 오픈 모델을 명령 한 줄(Ollama)이나 클릭 몇 번(LM Studio)으로 돌리는 도구",
    analogy: {
      icon: "☕", title: "캡슐 커피 머신",
      text: [
        "원두를 갈고 추출 온도를 맞추는(llama.cpp 직접 빌드) 대신, <b>캡슐만 넣으면 커피가 나오는</b> 머신이에요.",
        "<b>Ollama</b>는 버튼 하나짜리 머신(터미널 명령), <b>LM Studio</b>는 화면이 달린 머신(GUI)이에요. 둘 다 같은 원리의 캡슐(GGUF 모델)을 써요.",
      ],
    },
    scene: {
      nodes: [
        { id: "pc", kind: "zone", label: "내 PC (Mac · Windows · Linux)", x: 30, y: 25, w: 500, h: 310, color: "blue" },
        { id: "ol", kind: "box", label: "Ollama: ollama run 모델명", x: 60, y: 65, w: 220, h: 46, color: "green" },
        { id: "lm", kind: "box", label: "LM Studio: GUI로 검색·채팅", x: 60, y: 160, w: 220, h: 46, color: "purple" },
        { id: "eng", kind: "box", label: "llama.cpp 계열 엔진 · GPU/CPU", x: 60, y: 255, w: 440, h: 46, color: "orange" },
        { id: "srv", kind: "box", label: "로컬 서버: OpenAI 호환 API", x: 310, y: 110, w: 190, h: 50, color: "blue", hidden: true },
        { id: "app", icon: "🧑‍💻", label: "내 앱 · 에디터 · 에이전트", x: 670, y: 135, size: 50, hidden: true },
      ],
      links: [{ from: "ol", to: "eng" }, { from: "lm", to: "eng" }, { id: "l1", from: "ol", to: "srv", hidden: true }, { id: "l2", from: "lm", to: "srv", hidden: true }, { id: "l3", from: "srv", to: "app", hidden: true }],
    },
    steps: [
      { title: "Ollama", text: "<b>Ollama</b>는 터미널에서 <b>ollama run 모델명</b> 한 줄로 모델을 받아 바로 대화해요. 라이브러리에 인기 모델이 정리돼 있어요.",
        do: [{ hl: "ol" }, { move: { path: "ol eng", label: "모델 실행", color: "green" } }] },
      { title: "LM Studio", text: "<b>LM Studio</b>는 데스크톱 앱이에요. Hugging Face에서 모델을 검색·다운로드하고, 내 PC 사양에 맞는지 보여 주며, 채팅 화면에서 바로 써 볼 수 있어요.",
        do: [{ hl: "lm" }, { move: { path: "lm eng", label: "GGUF 로드", color: "purple" } }] },
      { title: "로컬 API 서버", text: "둘 다 <b>로컬 HTTP 서버</b>를 띄워 OpenAI 호환 API를 제공해요. 내 앱·스크립트에서 base_url만 localhost로 바꿔 호출해요.",
        do: [{ show: "srv l1 l2" }, { hl: "srv" }] },
      { title: "도구와 연결", text: "에디터 확장, RAG 앱, 에이전트 프레임워크 등 OpenAI 호환을 지원하는 <b>많은 도구</b>를 로컬 모델에 연결할 수 있어요.",
        do: [{ show: "app l3" }, { move: { path: "srv app", label: "/v1/chat/completions", color: "blue" } }] },
      { title: "용도와 한계", text: "개발·실험·오프라인·민감 데이터 처리에 좋아요. 하지만 동시 사용자가 많은 <b>운영 서버용으로는</b> vLLM 같은 엔진이 더 적합해요.",
        do: [{ note: { id: "n1", x: 650, y: 290, text: "개발·개인용에 최적", color: "green" } }] },
    ],
    explain: [
      "<b>Ollama</b>는 로컬에서 LLM을 쉽게 실행하는 오픈소스 도구예요. ollama pull/run 명령으로 모델을 받고 실행하며, <b>Modelfile</b>로 시스템 프롬프트·파라미터를 지정한 나만의 모델을 만들 수 있어요. 백그라운드 서버가 REST API와 <b>OpenAI 호환 API</b>를 제공해, 개발 중인 앱을 로컬 모델에 연결하기 좋아요. 임베딩 모델과 비전 모델도 지원해요.",
      "<b>LM Studio</b>는 GUI 기반 데스크톱 앱으로, Hugging Face의 GGUF 모델(Apple Silicon에선 MLX 형식도)을 검색·다운로드하고, 내 하드웨어에서 돌아갈지 표시하며, 채팅 UI로 바로 시험할 수 있어요. 개발자 모드에서 로컬 서버를 켜면 OpenAI 호환 엔드포인트가 열려요. 명령어에 익숙하지 않은 사람도 쉽게 로컬 모델을 다룰 수 있는 게 장점이에요.",
      "<b>쓰임새</b>: (1) 개발 중 API 비용 없이 프롬프트·앱 흐름 테스트, (2) 사내 문서·개인 메모처럼 <b>외부로 보내기 어려운 데이터</b> 처리, (3) 오프라인 환경, (4) 오픈 모델 비교. 한계는 PC 사양에 따른 속도·모델 크기 제약, 그리고 동시 요청 처리 능력이에요. 팀 공용·운영 서버라면 vLLM 등 서빙 엔진을 고려해요.",
    ],
    points: [
      "<b>Ollama</b>: 명령 한 줄로 로컬 모델 실행",
      "<b>LM Studio</b>: GUI로 검색·다운로드·채팅",
      "둘 다 <b>OpenAI 호환 로컬 서버</b> 제공",
      "개발·오프라인·<b>민감 데이터</b>에 유용",
      "다중 사용자 운영엔 <b>vLLM 등</b>",
    ],
    practice: [
      { tag: "Django", text: "로컬 개발 환경 settings에서 LLM base_url을 Ollama 로컬 서버(OpenAI 호환 경로)로, 운영 settings에선 상용 API로 두면, 개발 중 API 비용 없이 기능 흐름을 테스트할 수 있어요. 단, 품질 평가는 운영 모델로 따로 해야 해요." },
      { tag: "실무", text: "회의 녹음이나 사내 자료처럼 외부 전송이 부담스러운 데이터를 다루는 개인 도구라면, 전사·요약 단계를 Ollama의 로컬 모델로 처리하는 구성을 먼저 검토해 보세요." },
    ],
    tables: [{
      title: "Ollama vs LM Studio",
      head: ["", "Ollama", "LM Studio"],
      rows: [
        ["인터페이스", "CLI + 백그라운드 서버", "GUI 데스크톱 앱"],
        ["모델 출처", "Ollama 라이브러리 (+HF GGUF)", "Hugging Face 검색"],
        ["커스터마이즈", "Modelfile", "GUI 설정"],
        ["API", "REST + OpenAI 호환", "OpenAI 호환 로컬 서버"],
        ["추천 대상", "개발자·자동화", "입문·비교 실험"],
      ],
    }],
    terms: [
      ["Ollama", "로컬 LLM 실행·관리 도구 (CLI·서버)"],
      ["LM Studio", "로컬 LLM용 GUI 데스크톱 앱"],
      ["Modelfile", "Ollama 모델의 기반·프롬프트·파라미터 정의 파일"],
      ["MLX", "Apple Silicon용 머신러닝 프레임워크"],
    ],
  },

  /* ---------- 6-8 추론 엔지니어링 ---------- */
  {
    id: "inference-eng", file: "ch6/08-inference-eng.html",
    title: "추론 엔지니어링",
    summary: "같은 모델을 더 빠르고, 더 많이, 더 싸게 돌리기 위한 기법들: 양자화·배칭·KV 캐시·추측 디코딩",
    analogy: {
      icon: "🚌", title: "버스 회사 운영",
      text: [
        "승객(요청)을 한 명씩 택시로 태우면 비싸요. <b>버스에 모아 태우고(배칭)</b>, 차를 가볍게 만들고(양자화), 자주 가는 길은 기억해 두면(KV 캐시) 훨씬 효율적이죠.",
        "추론 엔지니어링은 <b>같은 차(모델)로 더 많은 승객을 더 빨리</b> 나르는 운영 기술이에요.",
      ],
    },
    scene: {
      nodes: [
        { id: "req", kind: "box", label: "요청들 (동시 다발)", x: 30, y: 155, w: 150, h: 50, color: "blue" },
        { id: "bat", kind: "box", label: "연속 배칭", x: 220, y: 60, w: 190, h: 44, color: "green" },
        { id: "kv", kind: "box", label: "KV 캐시 · PagedAttention", x: 220, y: 158, w: 190, h: 44, color: "orange" },
        { id: "q", kind: "box", label: "양자화 (8bit · 4bit)", x: 220, y: 256, w: 190, h: 44, color: "purple" },
        { id: "spec", kind: "box", label: "추측 디코딩", x: 440, y: 60, w: 150, h: 44, color: "red", hidden: true },
        { id: "gpu", icon: "🎛️", label: "GPU", x: 700, y: 180, size: 54 },
        { id: "met", kind: "box", label: "지표: TTFT · 토큰/초 · 처리량 · 비용", x: 420, y: 270, w: 350, h: 44, color: "blue", hidden: true },
      ],
      links: [{ from: "req", to: "bat" }, { from: "bat", to: "kv" }, { from: "kv", to: "gpu" }, { from: "q", to: "gpu", dashed: true }, { id: "ls", from: "spec", to: "gpu", dashed: true, hidden: true }],
    },
    steps: [
      { title: "무엇을 재나", text: "<b>TTFT</b>(첫 토큰까지 시간), <b>토큰/초</b>(생성 속도), <b>처리량</b>(초당 처리 요청·토큰), <b>비용</b>(토큰당). 지연과 처리량은 서로 맞바꾸는 관계예요.",
        do: [{ show: "met" }, { hl: "met" }] },
      { title: "배칭", text: "GPU는 한 번에 여러 요청을 처리할 때 효율이 높아요. <b>연속 배칭</b>은 끝난 요청 자리에 새 요청을 바로 끼워 넣어 GPU를 쉬지 않게 해요.",
        do: [{ hl: "bat" }, { move: { path: "req bat", label: "요청 묶기", color: "green" } }] },
      { title: "KV 캐시", text: "생성할 때마다 앞 토큰을 다시 계산하지 않도록 <b>KV 캐시</b>에 저장해요. vLLM의 <b>PagedAttention</b>은 이 메모리를 페이지 단위로 관리해 낭비를 줄여요.",
        do: [{ hl: "kv" }, { move: { path: "bat kv gpu", label: "캐시 재사용", color: "orange" } }] },
      { title: "양자화", text: "가중치(때로는 KV 캐시도)의 <b>정밀도를 낮춰</b> 메모리와 대역폭을 아껴요. 더 작은 GPU에 올리고 더 빨리 돌릴 수 있지만 품질 손실을 평가해야 해요.",
        do: [{ hl: "q" }] },
      { title: "추측 디코딩", text: "작은 '초안' 모델이 여러 토큰을 미리 예측하고 큰 모델이 <b>한 번에 검증</b>해요. 결과 품질은 그대로 두고 생성 속도를 높이는 기법이에요.",
        do: [{ show: "spec ls" }, { hl: "spec" }] },
    ],
    explain: [
      "<b>추론 엔지니어링</b>은 모델 추론의 지연·처리량·비용을 최적화하는 분야예요. LLM 추론은 두 단계로 나뉘어요. 입력 전체를 한 번에 처리하는 <b>프리필(prefill)</b>(TTFT에 영향, 연산 집약적)과, 토큰을 하나씩 생성하는 <b>디코드(decode)</b>(토큰/초에 영향, 메모리 대역폭 집약적)예요. 두 단계의 병목이 달라 최적화 방법도 달라요.",
      "<b>핵심 기법</b>: (1) <b>연속 배칭</b>으로 GPU 활용률 향상, (2) <b>KV 캐시</b>와 PagedAttention으로 메모리 효율화, 공통 프롬프트 앞부분의 <b>프리픽스 캐싱</b>, (3) 가중치·KV 캐시 <b>양자화</b>, (4) <b>추측 디코딩</b>(초안 모델 + 검증), (5) FlashAttention 같은 최적화된 커널, (6) 큰 모델을 여러 GPU에 나누는 텐서·파이프라인 병렬화, (7) 프리필과 디코드를 다른 장비에서 처리하는 분리 서빙.",
      "<b>애플리케이션 수준</b>의 최적화도 큰 효과가 있어요. 출력 길이 줄이기(지연의 주범), 작은 모델로 라우팅, 공통 시스템 프롬프트를 앞에 고정해 캐시 적중률 높이기, 응답 캐싱, 스트리밍으로 체감 지연 줄이기. API를 쓰는 AI 엔지니어도 이 원리를 알면 제공자의 프롬프트 캐싱·배치 API를 더 잘 활용할 수 있어요.",
    ],
    points: [
      "지표: <b>TTFT · 토큰/초 · 처리량 · 비용</b>",
      "<b>프리필</b>(연산) vs <b>디코드</b>(메모리 대역폭)",
      "<b>연속 배칭 · KV 캐시 · 양자화</b>",
      "<b>추측 디코딩</b>으로 품질 유지하며 속도 ↑",
      "앱 수준: <b>짧은 출력 · 라우팅 · 캐시 적중</b>",
    ],
    practice: [
      { tag: "실무", text: "API를 쓰더라도 시스템 프롬프트·도구 정의처럼 매번 같은 내용을 프롬프트 맨 앞에 고정 순서로 두면 제공자 쪽 프롬프트 캐싱 적중률이 올라 비용과 TTFT가 줄어요(챕터 7)." },
      { tag: "AWS", text: "자체 호스팅이라면 CloudWatch에 GPU 사용률·대기열 길이·TTFT·토큰/초를 대시보드로 올리고, 대기열이 길어지면 인스턴스를 늘리는 오토스케일 기준으로 삼으세요." },
    ],
    tables: [{
      title: "최적화 기법 요약",
      head: ["기법", "개선 지표", "대가"],
      rows: [
        ["연속 배칭", "처리량", "개별 지연 약간 ↑ 가능"],
        ["KV·프리픽스 캐시", "TTFT·처리량", "메모리 사용"],
        ["양자화", "메모리·속도", "품질 손실 가능"],
        ["추측 디코딩", "토큰/초", "초안 모델 추가 비용"],
        ["출력 길이 제한", "지연·비용", "답의 상세도"],
      ],
    }],
    terms: [
      ["프리필", "입력 토큰 전체를 한 번에 처리하는 단계"],
      ["디코드", "출력 토큰을 하나씩 생성하는 단계"],
      ["연속 배칭", "요청을 동적으로 묶어 GPU를 계속 활용하는 방식"],
      ["PagedAttention", "KV 캐시를 페이지 단위로 관리하는 vLLM 기법"],
      ["추측 디코딩", "작은 모델의 초안을 큰 모델이 검증해 속도를 높이는 기법"],
    ],
  },
];
