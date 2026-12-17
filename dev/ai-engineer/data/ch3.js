/* 챕터 3. 생성 제어와 출력 */
window.BOOK.chapters.find((c) => c.id === "ch3").concepts = [
  /* ---------- 3-1 샘플링 파라미터 ---------- */
  {
    id: "sampling", file: "ch3/01-sampling.html",
    title: "샘플링 파라미터",
    summary: "모델이 만든 '다음 토큰 확률표'에서 실제로 어떤 토큰을 고를지 정하는 손잡이들",
    analogy: {
      icon: "🎰", title: "가중치 달린 룰렛",
      text: [
        "모델은 다음 토큰마다 <b>룰렛판</b>을 만들어요. '서울' 칸은 넓고 '부산' 칸은 좁죠. 샘플링은 이 룰렛을 돌려 하나를 뽑는 거예요.",
        "샘플링 파라미터는 <b>룰렛판을 손보는 도구</b>예요. 넓은 칸을 더 넓히거나(temperature ↓), 좁은 칸을 아예 지우거나(top-k·top-p), 이미 나온 칸을 줄이는(반복 페널티) 식이에요.",
      ],
    },
    scene: {
      nodes: [
        { id: "m", icon: "🧠", label: "LLM", x: 70, y: 175, size: 50 },
        { id: "logit", kind: "box", label: "확률표: 서울 .70 · 수도 .15 · 부산 .08 · …", x: 140, y: 150, w: 300, h: 50, color: "blue" },
        { id: "knob", kind: "box", label: "temperature · top-k · top-p · 페널티", x: 480, y: 60, w: 290, h: 46, color: "orange" },
        { id: "pick", kind: "box", label: "선택된 토큰: 서울", x: 520, y: 150, w: 210, h: 50, color: "green" },
        { id: "greedy", kind: "box", label: "그리디: 항상 1등만 → 결정적에 가까움", x: 140, y: 260, w: 300, h: 44, color: "purple", hidden: true },
        { id: "rand", kind: "box", label: "샘플링: 확률대로 뽑기 → 다양성", x: 480, y: 260, w: 290, h: 44, color: "red", hidden: true },
      ],
      links: [{ from: "m", to: "logit" }, { from: "logit", to: "pick" }, { from: "knob", to: "pick", dashed: true }],
    },
    steps: [
      { title: "확률표가 나온다", text: "LLM은 매 단계 어휘 전체에 대한 <b>확률 분포</b>를 내놓아요. 아직 어떤 토큰을 쓸지는 정해지지 않았어요.",
        do: [{ move: { path: "m logit", label: "다음 토큰 확률", color: "blue" } }] },
      { title: "고르는 방법", text: "이 분포에서 토큰 하나를 고르는 과정이 <b>디코딩(샘플링)</b>이에요. 같은 모델이라도 고르는 방식에 따라 답의 성격이 달라져요.",
        do: [{ move: { path: "logit pick", label: "1개 선택", color: "green" } }] },
      { title: "손잡이들", text: "API에서 조절할 수 있는 대표 파라미터: <b>temperature, top_p, top_k, 반복·빈도 페널티, max_tokens, stop</b>. 제공자마다 지원 범위가 달라요.",
        do: [{ hl: "knob" }] },
      { title: "그리디 vs 샘플링", text: "항상 1등 토큰만 고르면(<b>그리디</b>) 일관되지만 단조롭고 반복에 빠지기 쉬워요. 확률대로 뽑으면 <b>다양하지만</b> 가끔 엉뚱해져요.",
        do: [{ show: "greedy rand" }, { hl: "greedy rand" }] },
      { title: "용도에 맞게", text: "분류·추출·코드처럼 <b>정답이 있는 일</b>은 무작위성을 낮게, 아이디어·카피처럼 <b>다양성이 필요한 일</b>은 높게 설정해요.",
        do: [{ note: { id: "n1", x: 625, y: 320, text: "정답형 ↓ · 창작형 ↑", color: "orange" } }] },
    ],
    explain: [
      "LLM의 출력층은 각 토큰의 점수(<b>logit</b>)를 내고, 이를 소프트맥스로 확률로 바꿔요. <b>샘플링 파라미터</b>는 이 확률 분포를 변형하거나 후보를 제한해 최종 토큰 선택을 조절해요. 대표적으로 temperature(분포의 날카로움), top-k(상위 k개만), top-p(누적 확률 p까지만), 반복·빈도·존재 페널티가 있어요.",
      "길이와 종료를 제어하는 파라미터도 있어요. <b>max_tokens</b>(출력 최대 길이)는 비용·지연을 제한하고, <b>stop</b>(정지 시퀀스)은 특정 문자열이 나오면 생성을 멈춰요. 일부 API는 <b>seed</b>로 재현성을 높이는 기능을 제공하지만, 완전한 결정성을 보장하진 않는 경우가 많아요.",
      "주의: 최근의 <b>추론(reasoning) 모델</b> 중에는 temperature 같은 샘플링 파라미터를 지원하지 않거나 고정값만 허용하는 경우가 있어요. 또 제공자마다 기본값·범위가 달라요. 파라미터를 바꾸기 전에 해당 모델 문서를 확인하고, 바꾼 뒤엔 평가 세트로 효과를 측정하는 습관이 필요해요.",
    ],
    points: [
      "샘플링 = <b>확률표에서 토큰 고르기</b>",
      "대표 파라미터: <b>temperature · top-p · top-k · 페널티</b>",
      "<b>max_tokens · stop</b>으로 길이·종료 제어",
      "정답형 작업은 <b>무작위성 낮게</b>",
      "모델마다 <b>지원 여부·기본값이 다름</b>",
    ],
    practice: [
      { tag: "Django", text: "LLM 호출 래퍼 함수에 temperature·max_tokens를 기능별 기본값으로 두고 로그에 함께 남기세요. 나중에 '왜 이 답이 나왔지?'를 재현할 때 프롬프트만큼 파라미터도 중요해요." },
      { tag: "실무", text: "'같은 질문에 답이 매번 달라요'라는 문의가 오면, 먼저 temperature 설정을 확인하세요. 다만 0으로 해도 완전히 같지 않을 수 있다는 점도 함께 설명해야 해요." },
    ],
    tables: [{
      title: "주요 생성 파라미터",
      head: ["파라미터", "역할"],
      rows: [
        ["temperature", "확률 분포를 날카롭게(↓)/평평하게(↑)"],
        ["top_k", "상위 k개 토큰만 후보로"],
        ["top_p", "누적 확률 p까지의 토큰만 후보로"],
        ["frequency/presence penalty", "이미 나온 토큰의 확률 낮추기"],
        ["max_tokens · stop", "출력 길이 상한 · 정지 문자열"],
      ],
    }],
    terms: [
      ["logit", "소프트맥스 전, 각 토큰의 원시 점수"],
      ["소프트맥스", "점수들을 합이 1인 확률로 바꾸는 함수"],
      ["디코딩", "확률 분포에서 실제 출력 토큰을 정하는 과정"],
      ["그리디 디코딩", "매번 확률 1등 토큰만 고르는 방식"],
      ["정지 시퀀스", "나오면 생성을 멈추는 지정 문자열"],
    ],
  },

  /* ---------- 3-2 Temperature ---------- */
  {
    id: "temperature", file: "ch3/02-temperature.html",
    title: "Temperature",
    summary: "확률 분포를 얼마나 날카롭게(보수적으로) 또는 평평하게(모험적으로) 만들지 정하는 값",
    analogy: {
      icon: "🌡️", title: "모험심 다이얼",
      text: [
        "온도가 낮으면 모델은 <b>늘 가던 단골집</b>(가장 확률 높은 토큰)만 가요. 안정적이지만 매번 같은 말이에요.",
        "온도가 높으면 <b>처음 보는 골목</b>도 들어가 봐요. 신선한 표현이 나오지만, 너무 높으면 길을 잃어 엉뚱한 말을 해요.",
      ],
    },
    scene: {
      nodes: [
        { id: "low", kind: "box", label: "T 낮음: 서울 ███████████ 97%", x: 40, y: 50, w: 340, h: 46, color: "blue" },
        { id: "mid", kind: "box", label: "T 보통: 서울 ███████ 70% · 수도 ██ 15%", x: 40, y: 140, w: 340, h: 46, color: "green" },
        { id: "high", kind: "box", label: "T 높음: 서울 ███ 35% · 수도 ██ 25% · …", x: 40, y: 230, w: 340, h: 46, color: "red" },
        { id: "r1", kind: "box", label: "일관·사실형: 분류, 추출, 코드", x: 450, y: 50, w: 310, h: 46, color: "blue", hidden: true },
        { id: "r2", kind: "box", label: "균형: 일반 대화, 설명", x: 450, y: 140, w: 310, h: 46, color: "green", hidden: true },
        { id: "r3", kind: "box", label: "다양성: 아이디어, 카피 (너무 높으면 횡설수설)", x: 450, y: 230, w: 310, h: 46, color: "red", hidden: true },
      ],
      links: [{ id: "l1", from: "low", to: "r1", hidden: true }, { id: "l2", from: "mid", to: "r2", hidden: true }, { id: "l3", from: "high", to: "r3", hidden: true }],
    },
    steps: [
      { title: "점수를 온도로 나눈다", text: "temperature T는 확률로 바꾸기 전 점수(logit)를 <b>T로 나누는</b> 값이에요. T가 작으면 점수 차가 커지고, T가 크면 차이가 줄어요.",
        do: [{ hl: "mid" }] },
      { title: "낮은 온도", text: "T가 0에 가까우면 1등 토큰이 거의 모든 확률을 가져가요. <b>그리디 디코딩</b>과 비슷해져 같은 입력에 비슷한 답이 나와요.",
        do: [{ hl: "low" }, { show: "r1 l1" }] },
      { title: "보통 온도", text: "기본값 근처에서는 주요 후보 몇 개가 확률을 나눠 가져요. 자연스러운 문장과 적당한 변화가 생겨요.",
        do: [{ hl: "mid" }, { show: "r2 l2" }] },
      { title: "높은 온도", text: "T가 크면 분포가 평평해져 낮은 확률의 토큰도 자주 뽑혀요. <b>창의적</b>이지만 사실 오류·문법 붕괴 위험이 커져요.",
        do: [{ hl: "high" }, { show: "r3 l3" }] },
      { title: "0이어도 완전히 같진 않다", text: "T=0이라도 GPU 연산 순서나 서버 측 배치 처리 때문에 <b>미세하게 다른 결과</b>가 나올 수 있어요. 재현성이 중요하면 결과를 저장해 두세요.",
        do: [{ note: { id: "n1", x: 400, y: 310, text: "T=0 ≠ 완전한 결정성", color: "purple" } }] },
    ],
    explain: [
      "<b>Temperature</b>는 소프트맥스 전에 logit을 T로 나눠 확률 분포의 모양을 바꿔요. 수식으로는 p_i ∝ exp(z_i / T). T &lt; 1이면 분포가 날카로워져 상위 토큰에 확률이 몰리고, T &gt; 1이면 평평해져 하위 토큰도 선택될 기회가 늘어요. 허용 범위와 기본값은 제공자·모델마다 달라요.",
      "용도별 경향: 분류·정보 추출·SQL·코드 생성·사실 기반 Q&amp;A처럼 <b>정답이 하나에 가까운 작업</b>은 낮게, 브레인스토밍·마케팅 문구·이야기 생성처럼 <b>다양성이 가치인 작업</b>은 높게 둬요. 단, 정확한 최적값은 작업마다 다르므로 평가 세트로 몇 가지 값을 비교해 정하는 게 좋아요.",
      "temperature와 top_p는 둘 다 무작위성을 조절하므로, 일반적으로 <b>둘 중 하나만</b> 조정하는 것이 권장돼요. 둘을 동시에 크게 바꾸면 효과를 해석하기 어려워요. 또한 temperature는 '창의성' 자체를 높이는 게 아니라 '덜 뻔한 토큰을 뽑을 확률'을 높일 뿐이라는 점을 기억하세요.",
    ],
    points: [
      "logit을 <b>T로 나눠</b> 분포 모양을 바꾼다",
      "T ↓: <b>날카로움</b> → 일관·보수적",
      "T ↑: <b>평평함</b> → 다양·모험적, 오류 위험 ↑",
      "temperature와 top_p는 <b>하나만</b> 조정 권장",
      "T=0이어도 <b>완전한 결정성은 아님</b>",
    ],
    practice: [
      { tag: "Django", text: "문의 분류 API는 낮은 온도로, 답변 초안 작성 API는 보통 온도로 따로 설정해 두세요. 같은 모델이라도 기능별로 파라미터를 다르게 쓰는 게 일반적이에요." },
      { tag: "React", text: "글쓰기 도우미 화면에 '보수적 ↔ 창의적' 슬라이더를 두고 내부적으로 temperature를 바꾸는 UI도 흔한 패턴이에요. 단, 허용 범위를 서버에서 제한하세요." },
    ],
    tables: [{
      title: "작업별 temperature 경향",
      head: ["작업", "경향", "이유"],
      rows: [
        ["분류·추출·코드", "낮게", "정답에 가까운 출력이 중요"],
        ["Q&A·요약", "낮게~보통", "사실성과 자연스러움 균형"],
        ["대화·설명", "보통", "자연스러운 변화"],
        ["아이디어·카피", "높게", "다양한 후보가 가치"],
      ],
    }],
    terms: [
      ["temperature", "logit을 나누는 값, 분포의 날카로움 조절"],
      ["결정성", "같은 입력에 항상 같은 출력이 나오는 성질"],
      ["재현성", "같은 조건에서 결과를 다시 얻을 수 있는 정도"],
    ],
  },

  /* ---------- 3-3 Top-K / Top-P ---------- */
  {
    id: "top-k-p", file: "ch3/03-top-k-p.html",
    title: "Top-K와 Top-P 샘플링",
    summary: "확률 낮은 '꼬리' 토큰을 후보에서 잘라내 엉뚱한 선택을 막는 두 가지 방법",
    analogy: {
      icon: "🏆", title: "결선 진출자 정하기",
      text: [
        "<b>Top-K</b>는 '무조건 상위 K명만 결선 진출'이에요. 실력 차가 커도 작아도 인원수는 고정이에요.",
        "<b>Top-P</b>는 '상위권 득표율을 더해서 P%가 될 때까지 진출'이에요. 1등이 압도적이면 1~2명만, 박빙이면 여러 명이 올라가요. 상황에 맞춰 인원이 바뀌어요.",
      ],
    },
    scene: {
      nodes: [
        { id: "a", kind: "box", label: "서울 0.50", x: 40, y: 50, w: 130, h: 40, color: "green" },
        { id: "b", kind: "box", label: "수도 0.25", x: 40, y: 100, w: 130, h: 40, color: "green" },
        { id: "c", kind: "box", label: "한양 0.12", x: 40, y: 150, w: 130, h: 40, color: "orange" },
        { id: "d", kind: "box", label: "부산 0.06", x: 40, y: 200, w: 130, h: 40, color: "red" },
        { id: "e", kind: "box", label: "바나나 0.01 …", x: 40, y: 250, w: 130, h: 40, color: "red" },
        { id: "k", kind: "box", label: "Top-K (k=3): 서울·수도·한양만", x: 260, y: 90, w: 260, h: 46, color: "blue", hidden: true },
        { id: "p", kind: "box", label: "Top-P (p=0.9): 누적 0.93까지 → 4개", x: 260, y: 200, w: 260, h: 46, color: "purple", hidden: true },
        { id: "rn", kind: "box", label: "남은 후보끼리 확률 재조정 후 뽑기", x: 560, y: 145, w: 210, h: 50, color: "green", hidden: true },
      ],
      links: [{ id: "lk", from: "c", to: "k", hidden: true }, { id: "lp", from: "d", to: "p", hidden: true }, { id: "lr1", from: "k", to: "rn", hidden: true }, { id: "lr2", from: "p", to: "rn", hidden: true }],
    },
    steps: [
      { title: "긴 꼬리 문제", text: "어휘가 수만 개라, 하나하나는 작아도 <b>엉뚱한 토큰들의 확률을 합치면</b> 무시 못 할 크기가 돼요. 그대로 뽑으면 가끔 '바나나'가 나와요.",
        do: [{ hl: "d e" }] },
      { title: "Top-K", text: "확률 순으로 <b>상위 K개만</b> 후보로 남겨요. k=3이면 서울·수도·한양만 남아요. 단순하지만 상황에 상관없이 개수가 고정이에요.",
        do: [{ show: "k lk" }, { hl: "a b c k" }] },
      { title: "Top-P (뉴클리어스)", text: "확률 순으로 더해 가며 <b>누적 확률이 p에 도달할 때까지</b>만 남겨요. 분포가 날카로우면 적게, 평평하면 많이 남아 유연해요.",
        do: [{ show: "p lp" }, { hl: "a b c d p" }] },
      { title: "재조정 후 뽑기", text: "남은 후보들의 확률 합이 1이 되도록 <b>다시 나눈 뒤</b>, 그 안에서 샘플링해요.",
        do: [{ show: "rn lr1 lr2" }, { hl: "rn" }, { move: { path: "p rn", label: "후보 4개", color: "purple" } }] },
      { title: "실무 지원 현황", text: "top_p는 대부분의 API가 지원하고, top_k는 <b>일부 제공자만</b> 노출해요. 오픈 모델을 직접 돌리면(Ollama·vLLM 등) 둘 다 쓸 수 있는 경우가 많아요.",
        do: [{ note: { id: "n1", x: 665, y: 60, text: "top_p가 더 흔함", color: "purple" } }] },
    ],
    explain: [
      "<b>Top-K 샘플링</b>은 매 단계 확률 상위 K개의 토큰만 남기고 나머지를 제외한 뒤 샘플링해요. 구현이 단순하지만, 분포가 한 토큰에 몰린 경우에도 K개를 남기거나, 반대로 후보가 많은 경우에도 K개로 잘라 버리는 경직성이 있어요.",
      "<b>Top-P(뉴클리어스) 샘플링</b>은 확률 내림차순으로 누적합을 구해 p 이상이 되는 최소 집합만 남겨요. 모델이 확신할 때는 후보가 적고, 불확실할 때는 많아져 분포에 <b>적응적</b>이에요. p=1이면 제한이 없고, p를 낮출수록 보수적이 돼요.",
      "실제 적용 순서는 구현마다 다르지만 대체로 temperature로 분포를 조정한 뒤 top-k·top-p로 후보를 자르고 샘플링해요. 일반 권장은 <b>temperature와 top_p 중 하나 위주로 조정</b>하는 것이에요. min-p 같은 변형 기법도 있으나, 상용 API에서는 지원이 제한적이에요.",
    ],
    points: [
      "목적: 확률 낮은 <b>꼬리 토큰 제거</b>",
      "Top-K: <b>상위 K개 고정</b>",
      "Top-P: <b>누적 확률 p까지</b>, 분포에 적응적",
      "남은 후보로 <b>확률 재조정</b> 후 샘플링",
      "top_p가 더 <b>널리 지원</b>됨",
    ],
    practice: [
      { tag: "실무", text: "출력에 가끔 뜬금없는 단어가 섞인다면 temperature를 낮추거나 top_p를 0.8~0.9 정도로 낮춰 꼬리를 잘라 보세요. 바꾼 뒤엔 평가 세트로 품질 변화를 확인해야 해요." },
      { tag: "Django", text: "여러 제공자를 지원하는 래퍼를 만들 때, top_k처럼 일부 API만 받는 파라미터는 제공자별로 걸러서 전달해야 오류를 피할 수 있어요." },
    ],
    tables: [{
      title: "Top-K vs Top-P",
      head: ["", "Top-K", "Top-P"],
      rows: [
        ["기준", "개수 (K개)", "누적 확률 (p)"],
        ["분포 변화 대응", "고정", "자동 조절"],
        ["API 지원", "일부", "대부분"],
        ["값을 낮추면", "후보 수 감소", "보수적 출력"],
      ],
    }],
    terms: [
      ["Top-K", "확률 상위 K개 토큰만 후보로 남기는 샘플링"],
      ["Top-P / 뉴클리어스", "누적 확률 p까지의 토큰만 남기는 샘플링"],
      ["긴 꼬리", "개별 확률은 작지만 수가 매우 많은 하위 토큰들"],
    ],
  },

  /* ---------- 3-4 반복 페널티 ---------- */
  {
    id: "repetition", file: "ch3/04-repetition.html",
    title: "반복 페널티",
    summary: "이미 나온 토큰의 확률을 깎아 같은 말이 되풀이되는 것을 막는다",
    analogy: {
      icon: "🗣️", title: "말버릇 고치기",
      text: [
        "'그러니까~ 그러니까~'를 반복하는 사람에게 <b>같은 말을 할 때마다 벌점</b>을 주면 다른 표현을 찾게 돼요.",
        "하지만 벌점이 너무 세면 '서울'을 두 번 말해야 하는데도 피해 버려서 <b>오히려 이상한 말</b>을 하게 돼요.",
      ],
    },
    scene: {
      nodes: [
        { id: "out", kind: "box", label: "지금까지: 좋은 제품입니다. 좋은 제품입니다. 좋은", x: 40, y: 50, w: 420, h: 46, color: "red" },
        { id: "cnt", kind: "box", label: "등장 횟수: 좋은 ×3 · 제품 ×2", x: 40, y: 150, w: 260, h: 46, color: "orange", hidden: true },
        { id: "pen", kind: "box", label: "점수 감소: 횟수 × 빈도 페널티 + 존재 페널티", x: 340, y: 150, w: 420, h: 46, color: "purple", hidden: true },
        { id: "new", kind: "box", label: "다음 토큰 후보 재정렬 → 새로운 표현", x: 340, y: 255, w: 420, h: 46, color: "green", hidden: true },
      ],
      links: [{ id: "l1", from: "out", to: "cnt", hidden: true }, { id: "l2", from: "cnt", to: "pen", hidden: true }, { id: "l3", from: "pen", to: "new", hidden: true }],
    },
    steps: [
      { title: "반복 루프", text: "자기회귀 생성은 같은 구절이 한 번 나오면 그 구절의 확률이 더 높아져 <b>계속 반복</b>하는 루프에 빠질 수 있어요. 특히 낮은 온도·작은 모델에서 잘 생겨요.",
        do: [{ hl: "out" }] },
      { title: "등장 기록", text: "지금까지 생성한(설정에 따라 입력 포함) 토큰들이 <b>몇 번 나왔는지</b> 셉니다.",
        do: [{ show: "cnt l1" }, { hl: "cnt" }] },
      { title: "점수 깎기", text: "<b>빈도 페널티</b>는 나온 횟수에 비례해, <b>존재 페널티</b>는 한 번이라도 나왔으면 일정량 점수를 깎아요.",
        do: [{ show: "pen l2" }, { hl: "pen" }, { move: { path: "cnt pen", label: "횟수", color: "orange" } }] },
      { title: "새로운 표현", text: "점수가 깎인 반복 토큰 대신 <b>다른 단어·주제</b>가 선택될 가능성이 높아져요.",
        do: [{ show: "new l3" }, { hl: "new" }] },
      { title: "과하면 부작용", text: "고유명사·코드 변수명·JSON 키처럼 <b>반복이 필요한</b> 출력에서 페널티가 크면 오히려 망가져요. 기본값에서 조금씩 조정하세요.",
        do: [{ note: { id: "n1", x: 170, y: 270, text: "코드·JSON엔 주의", color: "red" } }] },
    ],
    explain: [
      "<b>반복 페널티</b>는 이미 등장한 토큰의 logit을 낮춰 반복을 억제하는 기법이에요. OpenAI 계열 API에서는 <b>frequency_penalty</b>(등장 횟수에 비례해 감점)와 <b>presence_penalty</b>(한 번이라도 등장하면 고정 감점, 새 주제 유도)를 제공해 왔고, Hugging Face·로컬 추론 엔진에서는 곱셈 방식의 <b>repetition_penalty</b>를 흔히 써요. 지원 여부·이름·범위는 제공자마다 달라요.",
      "frequency 페널티는 같은 단어의 남발을 줄이는 데, presence 페널티는 이미 다룬 주제를 벗어나 <b>새로운 내용</b>으로 넘어가게 하는 데 효과적이에요. 로컬 엔진에서는 n-gram 반복 자체를 금지하는 옵션(no_repeat_ngram_size)도 있어요.",
      "부작용: 페널티는 '필요한 반복'과 '불필요한 반복'을 구분하지 못해요. 코드·JSON·표처럼 같은 키워드가 반복돼야 하는 출력이나 정확한 용어를 반복해야 하는 문서에서는 품질이 떨어질 수 있어요. 반복 문제는 먼저 <b>프롬프트 개선</b>(형식 지정, 길이 제한)이나 더 좋은 모델로 해결되는지 확인하는 게 좋아요.",
    ],
    points: [
      "반복 루프 = 자기회귀 생성의 <b>흔한 실패</b>",
      "<b>빈도 페널티</b>: 횟수에 비례해 감점",
      "<b>존재 페널티</b>: 나왔으면 고정 감점 → 새 주제",
      "코드·JSON엔 <b>부작용</b> 주의",
      "먼저 <b>프롬프트·모델</b>로 해결 시도",
    ],
    practice: [
      { tag: "실무", text: "상품 설명을 여러 개 생성할 때 비슷한 표현이 반복된다면, 페널티보다 먼저 '앞에서 쓴 표현을 피하라'는 지시와 예시를 넣어 보세요. 그래도 남으면 presence_penalty를 소폭 올려 비교해요." },
      { tag: "Django", text: "로컬 모델로 긴 보고서를 생성하다 같은 문단이 무한 반복되면 max_tokens 상한과 함께 repetition_penalty를 설정해 두세요. 무한 반복은 비용과 시간 낭비로 직결돼요." },
    ],
    tables: [{
      title: "페널티 종류",
      head: ["종류", "방식", "주 효과"],
      rows: [
        ["frequency_penalty", "등장 횟수 × 계수만큼 감점", "단어 남발 감소"],
        ["presence_penalty", "등장 여부로 고정 감점", "새 주제 유도"],
        ["repetition_penalty", "등장 토큰 점수를 비율로 축소", "로컬 엔진에서 반복 억제"],
      ],
    }],
    terms: [
      ["frequency penalty", "등장 횟수에 비례한 감점"],
      ["presence penalty", "한 번이라도 등장하면 주는 고정 감점"],
      ["n-gram", "연속된 n개 토큰의 묶음"],
      ["반복 루프", "같은 구절이 계속 이어지는 생성 실패"],
    ],
  },

  /* ---------- 3-5 긴 컨텍스트 처리 ---------- */
  {
    id: "long-context", file: "ch3/05-long-context.html",
    title: "긴 컨텍스트 처리",
    summary: "긴 문서는 '한 번에 넣기', '나눠서 처리 후 합치기', '필요한 부분만 찾기' 중에서 고른다",
    analogy: {
      icon: "📚", title: "두꺼운 보고서 읽기",
      text: [
        "500쪽 보고서를 요약해야 할 때, (1) 한 사람이 <b>통째로 읽거나</b>, (2) 장별로 <b>여러 사람이 요약한 뒤 합치거나</b>, (3) 질문에 필요한 <b>색인을 찾아 해당 쪽만</b> 읽을 수 있어요.",
        "방법마다 시간·비용·정확도가 달라요. 질문의 성격에 맞는 읽기 전략을 고르는 게 핵심이에요.",
      ],
    },
    scene: {
      nodes: [
        { id: "doc", icon: "📄", label: "긴 문서", x: 70, y: 180, size: 52 },
        { id: "a", kind: "box", label: "① 통째로: 긴 컨텍스트 모델에 전부", x: 160, y: 50, w: 290, h: 46, color: "blue" },
        { id: "b", kind: "box", label: "② 맵리듀스: 조각별 요약 → 합치기", x: 160, y: 157, w: 290, h: 46, color: "green" },
        { id: "c", kind: "box", label: "③ 검색: 관련 조각만 (RAG)", x: 160, y: 264, w: 290, h: 46, color: "purple" },
        { id: "m", icon: "🧠", label: "LLM", x: 700, y: 180, size: 50 },
        { id: "note", kind: "box", label: "중요 지시는 문서 뒤(질문 근처)에", x: 500, y: 50, w: 270, h: 46, color: "orange", hidden: true },
      ],
      links: [{ from: "doc", to: "a" }, { from: "doc", to: "b" }, { from: "doc", to: "c" }, { from: "a", to: "m" }, { from: "b", to: "m" }, { from: "c", to: "m" }],
    },
    steps: [
      { title: "통째로 넣기", text: "컨텍스트가 큰 모델이면 문서 전체를 넣을 수 있어요. 구현이 가장 쉽고 문서 전체의 흐름을 반영하지만, <b>요청마다 비용·지연이 크고</b> 중간 내용을 놓칠 수 있어요.",
        do: [{ hl: "a" }, { move: { path: "doc a m", label: "전체 문서", color: "blue" } }] },
      { title: "맵리듀스", text: "문서를 조각으로 나눠 <b>각각 요약(map)</b>하고, 요약들을 <b>다시 합쳐(reduce)</b> 최종 결과를 만들어요. 병렬 처리가 가능하고 아주 긴 문서도 다룰 수 있어요.",
        do: [{ hl: "b" }, { move: { path: "doc b m", label: "조각 요약들", color: "green" } }] },
      { title: "필요한 부분만", text: "특정 질문에 답할 때는 관련 조각만 <b>검색</b>해 넣어요(RAG). 가장 저렴하고 빠르지만 '문서 전체 요약' 같은 질문엔 맞지 않아요.",
        do: [{ hl: "c" }, { move: { path: "doc c m", label: "관련 조각 3개", color: "purple" } }] },
      { title: "배치 요령", text: "긴 문서를 넣을 땐 <b>문서를 먼저, 질문·지시는 뒤에</b> 두는 것이 효과적이라고 여러 제공자 가이드가 권장해요. 문서마다 태그로 구분하는 것도 도움이 돼요.",
        do: [{ show: "note" }, { hl: "note" }] },
      { title: "캐싱과 결합", text: "같은 긴 문서에 여러 번 질문한다면 <b>프롬프트 캐싱</b>(챕터 7)으로 반복 입력 비용과 지연을 줄일 수 있어요.",
        do: [{ note: { id: "n1", x: 600, y: 290, text: "반복 질문 → 캐싱", color: "green" } }] },
    ],
    explain: [
      "<b>긴 컨텍스트 처리</b>의 세 가지 전략: (1) <b>스터핑(stuffing)</b> — 전체를 한 번에 넣기. 단순하고 전체 맥락을 쓰지만 비용·지연이 크고 한도가 있어요. (2) <b>맵리듀스·정제(refine)</b> — 조각별로 처리한 뒤 합치거나, 앞의 결과를 다음 조각으로 넘기며 점진적으로 다듬어요. (3) <b>검색(RAG)</b> — 질문과 관련된 조각만 골라 넣어요.",
      "선택 기준은 <b>질문의 성격</b>이에요. '이 계약서 전체의 위험 조항을 정리해'처럼 전체를 봐야 하면 스터핑이나 맵리듀스, '해지 조건이 뭐야?'처럼 특정 부분이면 검색이 맞아요. 문서 간 비교·종합은 맵리듀스 후 종합 단계가 유용해요.",
      "긴 입력의 품질 팁: 지시를 문서 뒤 질문 근처에 두기, 문서별로 구분자·메타데이터(제목·날짜) 붙이기, 답하기 전에 <b>관련 인용을 먼저 뽑게 하기</b>, 출력에 근거 위치를 포함시키기. 그리고 모델이 '긴 컨텍스트 지원'을 해도 실제 활용 품질은 모델마다 다르므로 직접 테스트가 필요해요(needle-in-a-haystack 같은 테스트가 대표적).",
    ],
    points: [
      "전략 셋: <b>통째로 · 맵리듀스 · 검색</b>",
      "전체를 봐야 하면 <b>통째로/맵리듀스</b>, 특정 부분이면 <b>검색</b>",
      "문서는 앞, <b>지시·질문은 뒤</b>",
      "<b>인용 먼저 뽑기</b>로 정확도 향상",
      "반복 질문은 <b>프롬프트 캐싱</b>과 결합",
    ],
    practice: [
      { tag: "Django", text: "수백 쪽 PDF 요약 기능은 Celery 같은 백그라운드 작업으로 조각별 요약(map)을 병렬 처리하고 마지막에 합치는(reduce) 구조가 안정적이에요. 웹 요청 하나에서 처리하면 타임아웃이 나기 쉬워요." },
      { tag: "실무", text: "회의록 여러 개를 '지난 분기 결정 사항'으로 정리할 땐, 회의록마다 결정 사항만 추출(map)한 뒤 중복을 합치는(reduce) 방식이 전체를 한꺼번에 넣는 것보다 누락이 적은 경우가 많아요." },
    ],
    tables: [{
      title: "긴 문서 전략 비교",
      head: ["전략", "장점", "단점", "적합한 질문"],
      rows: [
        ["통째로", "구현 쉬움·전체 맥락", "비용·지연·한도", "전체 요약 (문서가 한도 내)"],
        ["맵리듀스", "길이 제한 없음·병렬", "조각 간 맥락 손실", "아주 긴 문서 요약·추출"],
        ["검색(RAG)", "저렴·빠름", "검색 실패 시 누락", "특정 사실 질문"],
      ],
    }],
    terms: [
      ["스터핑", "문서 전체를 프롬프트에 한 번에 넣는 방식"],
      ["맵리듀스", "나눠 처리(map) 후 결과를 합치는(reduce) 방식"],
      ["refine", "조각을 차례로 보며 결과를 점진적으로 고치는 방식"],
      ["needle in a haystack", "긴 문서 속 특정 정보를 찾는지 보는 테스트"],
    ],
  },

  /* ---------- 3-6 구조화 출력 ---------- */
  {
    id: "structured-outputs", file: "ch3/06-structured-outputs.html",
    title: "구조화 출력",
    summary: "자유 문장 대신 정해진 JSON 스키마에 맞는 출력을 받아 코드에서 바로 쓰게 한다",
    analogy: {
      icon: "📋", title: "자유 서술 vs 신청서 양식",
      text: [
        "'자기소개를 써 주세요'라고 하면 사람마다 형식이 달라 정리하기 힘들어요. <b>이름·나이·연락처 칸이 있는 양식</b>을 주면 바로 엑셀에 옮길 수 있죠.",
        "구조화 출력은 LLM에게 <b>양식(JSON 스키마)</b>을 주고 그 칸에 맞춰 답하게 하는 거예요. 프로그램이 받아서 바로 처리할 수 있어요.",
      ],
    },
    scene: {
      nodes: [
        { id: "in", kind: "box", label: "문의: 3일 전 주문한 신발이 안 와요", x: 30, y: 40, w: 300, h: 46, color: "blue" },
        { id: "sch", kind: "box", label: "스키마: category · urgency · days", x: 30, y: 140, w: 300, h: 46, color: "orange" },
        { id: "m", icon: "🧠", label: "LLM", x: 420, y: 115, size: 50 },
        { id: "js", kind: "box", label: "{ category: 배송, urgency: 중, days: 3 }", x: 480, y: 40, w: 300, h: 50, color: "green", hidden: true },
        { id: "val", kind: "box", label: "검증 (Pydantic 등) → DB 저장", x: 480, y: 160, w: 300, h: 46, color: "purple", hidden: true },
        { id: "bad", kind: "box", label: "프롬프트만으로는: 설명 문구·코드블록·누락 키", x: 30, y: 270, w: 420, h: 44, color: "red", hidden: true },
      ],
      links: [{ from: "in", to: "m" }, { from: "sch", to: "m" }, { id: "lj", from: "m", to: "js", hidden: true }, { id: "lv", from: "js", to: "val", hidden: true }],
    },
    steps: [
      { title: "왜 필요한가", text: "LLM 답을 코드에서 쓰려면 <b>파싱 가능한 형식</b>이어야 해요. '여기 JSON입니다:' 같은 문구 하나만 섞여도 파싱이 깨져요.",
        do: [{ show: "bad" }, { hl: "bad" }] },
      { title: "스키마 제공", text: "필드 이름·타입·허용 값(enum)·필수 여부를 담은 <b>JSON 스키마</b>를 요청과 함께 보내요.",
        do: [{ hl: "sch" }, { move: [{ path: "in m", label: "입력", color: "blue" }, { path: "sch m", label: "스키마", color: "orange", delay: 500 }] }] },
      { title: "스키마대로 생성", text: "구조화 출력을 지원하는 API는 생성 단계에서 <b>스키마에 맞는 토큰만</b> 나오도록 제한(제약 디코딩)해, 형식 오류를 크게 줄여요.",
        do: [{ show: "js lj" }, { move: { path: "m js", label: "JSON", color: "green" } }] },
      { title: "그래도 검증", text: "형식이 맞아도 <b>값이 맞는지</b>는 별개예요. Pydantic·Zod 등으로 검증하고, 실패 시 재시도·기본값 처리를 둬요.",
        do: [{ show: "val lv" }, { hl: "val" }, { move: { path: "js val", label: "검증", color: "purple" } }] },
      { title: "도구 호출과의 관계", text: "함수 호출(챕터 13)도 같은 원리예요. 모델이 <b>함수 인자를 JSON으로</b> 만들어 주면 앱이 실행해요.",
        do: [{ note: { id: "n1", x: 630, y: 260, text: "함수 호출도 같은 원리", color: "purple" } }] },
    ],
    explain: [
      "<b>구조화 출력(Structured Outputs)</b>은 모델 출력을 JSON 같은 정해진 구조로 받는 기법이에요. 수준은 세 가지예요. (1) <b>프롬프트 지시</b>: '다음 JSON 형식으로만 답하라' — 쉽지만 형식이 깨질 수 있어요. (2) <b>JSON 모드</b>: 유효한 JSON만 보장하되 스키마는 보장 안 함. (3) <b>스키마 강제</b>: 제공된 JSON 스키마를 따르도록 생성 자체를 제한. 주요 제공자들이 (3)에 해당하는 기능을 제공하지만 지원하는 스키마 문법 범위는 서로 달라요.",
      "SDK들은 <b>Pydantic(Python)·Zod(TypeScript)</b> 모델을 바로 스키마로 넘기고, 응답을 그 객체로 파싱해 주는 헬퍼를 제공하기도 해요. 오픈 모델에서는 Outlines·llama.cpp grammar 같은 라이브러리로 문법 제약 디코딩을 할 수 있어요.",
      "설계 팁: 필드 설명(description)을 스키마에 적으면 품질이 올라가요. 분류 값은 <b>enum</b>으로 제한하고, 모델이 판단 근거를 쓸 <b>reasoning 필드를 답보다 앞에</b> 두면 정확도가 오르기도 해요. 너무 깊은 중첩이나 거대한 스키마는 피하고, 형식이 맞아도 값(날짜 범위·ID 존재 여부)은 반드시 서버에서 검증하세요.",
    ],
    points: [
      "목적: LLM 출력을 <b>코드에서 바로</b> 쓰기",
      "수준: <b>프롬프트 지시 &lt; JSON 모드 &lt; 스키마 강제</b>",
      "<b>Pydantic·Zod</b>로 스키마 정의·파싱",
      "분류 값은 <b>enum</b>, 필드에 <b>설명</b>",
      "형식이 맞아도 <b>값 검증</b>은 필수",
    ],
    practice: [
      { tag: "Django", text: "문의 자동 분류에서 Pydantic 모델(category: Literal[...], urgency: Literal[...])을 정의해 구조화 출력으로 받고, 검증된 값만 Ticket 모델에 저장하세요. 정의된 선택지 밖의 값이 DB에 들어가는 일을 막을 수 있어요." },
      { tag: "React", text: "Zod 스키마로 AI 응답을 받으면 TypeScript 타입이 자동으로 맞춰져, 화면 컴포넌트에서 필드를 안전하게 쓸 수 있어요. 스트리밍 중 부분 JSON을 다루는 라이브러리도 있어요." },
    ],
    tables: [{
      title: "구조화 출력의 수준",
      head: ["방식", "보장", "비고"],
      rows: [
        ["프롬프트 지시", "없음", "가장 쉬움, 파싱 실패 대비 필요"],
        ["JSON 모드", "유효한 JSON", "키·타입은 보장 안 됨"],
        ["스키마 강제", "스키마 준수", "지원 문법 범위는 제공자별 상이"],
        ["함수 호출", "인자 스키마", "도구 실행과 연결"],
      ],
    }],
    terms: [
      ["JSON 스키마", "JSON 데이터의 구조·타입을 정의하는 표준"],
      ["제약 디코딩", "문법·스키마에 맞는 토큰만 생성하도록 제한하는 기법"],
      ["Pydantic", "Python 데이터 검증·스키마 라이브러리"],
      ["Zod", "TypeScript 스키마 검증 라이브러리"],
      ["enum", "허용 값 목록으로 제한된 타입"],
    ],
  },

  /* ---------- 3-7 스트리밍 응답 ---------- */
  {
    id: "streaming", file: "ch3/07-streaming.html",
    title: "스트리밍 응답",
    summary: "답이 다 만들어질 때까지 기다리지 않고, 생성되는 토큰을 바로바로 화면에 보낸다",
    analogy: {
      icon: "🎙️", title: "녹화 방송 vs 생방송",
      text: [
        "녹화 방송은 <b>다 찍고 편집한 뒤</b> 내보내서 시청자는 한참 기다려요. 생방송은 <b>찍는 즉시</b> 보여 줘서 기다림이 거의 없어요.",
        "LLM은 어차피 한 토큰씩 만들어요. 그걸 모아 두지 않고 <b>생방송처럼</b> 흘려보내면 사용자는 첫 글자를 금방 보게 돼요.",
      ],
    },
    scene: {
      nodes: [
        { id: "ui", icon: "🖥️", label: "브라우저", x: 70, y: 180, size: 50 },
        { id: "be", kind: "box", label: "백엔드 (프록시)", x: 270, y: 155, w: 170, h: 50, color: "orange" },
        { id: "llm", icon: "🧠", label: "LLM API", x: 690, y: 180, size: 50 },
        { id: "sse", kind: "box", label: "SSE: data: {\"delta\":\"안녕\"} …", x: 200, y: 50, w: 320, h: 44, color: "blue", hidden: true },
        { id: "end", kind: "box", label: "끝 이벤트: usage · 종료 사유", x: 470, y: 270, w: 260, h: 44, color: "purple", hidden: true },
      ],
      links: [{ id: "a", from: "ui", to: "be" }, { id: "b", from: "be", to: "llm" }],
    },
    steps: [
      { title: "스트림 요청", text: "API 요청에 <b>stream: true</b>(제공자마다 표기 다름)를 붙이면, 응답이 한 덩어리가 아니라 작은 이벤트들의 흐름으로 와요.",
        do: [{ move: { path: "ui be llm", label: "stream: true", color: "orange" } }] },
      { title: "조각이 흘러온다", text: "모델이 토큰을 만들 때마다 <b>delta(조각)</b> 이벤트가 와요. 보통 HTTP 위의 <b>SSE(Server-Sent Events)</b> 형식이에요.",
        do: [{ show: "sse" }, { move: [{ path: "llm be", label: "안녕", color: "blue" }, { path: "llm be", label: "하세요", color: "blue", delay: 500 }, { path: "llm be", label: "!", color: "blue", delay: 1000 }] }] },
      { title: "그대로 화면까지", text: "백엔드는 받은 조각을 <b>버퍼링하지 않고</b> 브라우저로 넘기고, 화면은 조각을 이어 붙여 표시해요. 첫 글자까지 시간(TTFT)이 체감 속도를 좌우해요.",
        do: [{ move: [{ path: "be ui", label: "안녕", color: "green" }, { path: "be ui", label: "하세요", color: "green", delay: 500 }] }] },
      { title: "마지막 이벤트", text: "끝에는 <b>종료 사유</b>(정상 종료·길이 초과·도구 호출 등)와 <b>토큰 사용량</b>이 담긴 이벤트가 와요. 로그·과금 집계에 필요해요.",
        do: [{ show: "end" }, { hl: "end" }] },
      { title: "주의할 점", text: "중간에 끊기면 부분 응답만 남아요. <b>취소 버튼</b>(연결 중단), 재시도, 프록시·로드밸런서의 버퍼링·타임아웃 설정을 챙겨야 해요.",
        do: [{ hl: "be" }, { note: { id: "n1", x: 355, y: 290, text: "버퍼링·타임아웃 확인", color: "red" } }] },
    ],
    explain: [
      "<b>스트리밍 응답</b>은 LLM이 생성하는 토큰을 완성 전에 조각 단위로 전달받는 방식이에요. 전체 생성 시간은 같지만 사용자가 <b>첫 내용을 보기까지의 시간(TTFT)</b>이 크게 줄어 체감 속도가 좋아져요. 주요 LLM API는 대부분 SSE 기반 스트리밍을 지원하고, 이벤트 형식(텍스트 delta, 도구 호출 delta, 사용량 등)은 제공자마다 달라요.",
      "아키텍처: 브라우저가 LLM API를 직접 호출하면 API 키가 노출되므로, 보통 <b>백엔드가 프록시</b>로 스트림을 받아 그대로 클라이언트에 전달해요. 이때 서버 프레임워크가 응답을 모아 두지 않도록(StreamingResponse 등) 하고, Nginx 같은 리버스 프록시의 버퍼링을 꺼야 실제로 흘러가요. 클라이언트는 fetch의 ReadableStream이나 EventSource로 받아요.",
      "운영 고려 사항: (1) 사용자가 <b>취소</b>하면 백엔드도 상위 요청을 중단해야 비용이 덜 나가요. (2) 스트리밍 중에는 전체 내용을 미리 검사할 수 없어 <b>모더레이션·검증</b>이 어려워요(문장 단위 검사·사후 처리로 보완). (3) 구조화 출력·도구 호출도 스트리밍될 수 있어, 부분 JSON을 다룰 준비가 필요해요. (4) 완료 후 전체 텍스트와 usage를 저장해요.",
    ],
    points: [
      "스트리밍 = 토큰을 <b>만드는 즉시 전달</b>",
      "전체 시간은 같아도 <b>TTFT ↓ → 체감 속도 ↑</b>",
      "형식은 주로 <b>SSE</b>, 이벤트 구조는 제공자별",
      "API 키 보호를 위해 <b>백엔드 프록시</b>",
      "취소·버퍼링·타임아웃·<b>사후 검증</b> 챙기기",
    ],
    practice: [
      { tag: "Django", text: "Django에서는 StreamingHttpResponse(또는 ASGI 환경의 비동기 제너레이터)로 LLM 스트림을 그대로 흘려보낼 수 있어요. Nginx 앞단이 있다면 X-Accel-Buffering: no 헤더 등으로 버퍼링을 꺼야 실시간으로 보여요." },
      { tag: "React", text: "fetch 응답의 body.getReader()로 조각을 읽어 상태에 이어 붙이고, AbortController로 '생성 중지' 버튼을 구현하세요. Vercel AI SDK 같은 라이브러리는 이 패턴을 훅(useChat 등)으로 제공해요." },
    ],
    tables: [{
      title: "일반 응답 vs 스트리밍",
      head: ["", "일반 응답", "스트리밍"],
      rows: [
        ["첫 내용 표시", "전체 생성 후", "첫 토큰 직후"],
        ["구현 난이도", "쉬움", "프록시·버퍼링·취소 처리 필요"],
        ["사전 검증", "가능", "어려움 (사후·부분 검사)"],
        ["적합한 곳", "백그라운드 작업·짧은 분류", "채팅·긴 글 생성 UI"],
      ],
    }],
    terms: [
      ["SSE", "서버가 HTTP 연결로 이벤트를 계속 보내는 표준"],
      ["delta", "스트림으로 오는 응답의 증분 조각"],
      ["TTFT", "첫 토큰이 도착하기까지의 시간"],
      ["AbortController", "브라우저에서 fetch 요청을 취소하는 API"],
      ["finish reason", "생성이 끝난 이유 (정상·길이 초과·도구 호출 등)"],
    ],
  },
];
