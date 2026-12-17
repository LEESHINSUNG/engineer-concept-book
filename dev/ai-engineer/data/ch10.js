/* 챕터 10. 임베딩 */
window.BOOK.chapters.find((c) => c.id === "ch10").concepts = [
  /* ---------- 10-1 임베딩이란 ---------- */
  {
    id: "embeddings", file: "ch10/01-embeddings.html",
    title: "임베딩이란",
    summary: "텍스트·이미지 같은 데이터를 '의미가 비슷하면 가까운' 숫자 벡터로 바꾼 것. 검색·추천·RAG의 공통 기반이다",
    analogy: {
      icon: "🗺️", title: "의미 지도 위의 좌표",
      text: [
        "모든 문장을 <b>거대한 지도 위의 한 점</b>으로 찍는다고 상상해 보세요. '강아지 산책'과 '반려견 데리고 걷기'는 단어가 달라도 <b>바로 옆</b>에 찍히고, '주식 시장'은 멀리 찍혀요.",
        "임베딩은 이 <b>좌표</b>예요. 실제로는 2차원이 아니라 수백~수천 차원이지만, '가까우면 비슷한 뜻'이라는 원리는 같아요.",
      ],
    },
    scene: {
      nodes: [
        { id: "t1", kind: "box", label: "강아지 산책", x: 30, y: 40, w: 170, h: 38, color: "blue" },
        { id: "t2", kind: "box", label: "반려견 데리고 걷기", x: 30, y: 100, w: 170, h: 38, color: "blue" },
        { id: "t3", kind: "box", label: "주식 시장 하락", x: 30, y: 160, w: 170, h: 38, color: "orange" },
        { id: "em", kind: "box", label: "임베딩 모델", x: 250, y: 95, w: 140, h: 50, color: "purple" },
        { id: "map", kind: "zone", label: "벡터 공간 (2D로 그린 그림)", x: 440, y: 20, w: 330, h: 230, color: "green" },
        { id: "p1", kind: "box", label: "● 강아지 산책", x: 480, y: 60, w: 130, h: 30, color: "blue", hidden: true },
        { id: "p2", kind: "box", label: "● 반려견 걷기", x: 520, y: 100, w: 130, h: 30, color: "blue", hidden: true },
        { id: "p3", kind: "box", label: "● 주식 하락", x: 620, y: 200, w: 120, h: 30, color: "orange", hidden: true },
        { id: "use", kind: "box", label: "활용: 의미 검색 · RAG · 추천 · 분류 · 이상 탐지 · 군집", x: 30, y: 290, w: 740, h: 44, color: "red", hidden: true },
      ],
      links: [{ from: "t1", to: "em" }, { from: "t2", to: "em" }, { from: "t3", to: "em" }, { id: "lm", from: "em", to: "map" }],
    },
    steps: [
      { title: "숫자로 바꾸기", text: "컴퓨터는 '의미'를 직접 다루지 못해요. <b>임베딩 모델</b>이 텍스트를 받아 고정 길이의 실수 배열(벡터)로 바꿔요.",
        do: [{ move: [{ path: "t1 em", label: "텍스트", color: "blue" }, { path: "t3 em", label: "텍스트", color: "orange", delay: 400 }] }] },
      { title: "의미가 가까우면 벡터도 가깝다", text: "모델은 비슷한 의미의 문장이 <b>가까운 벡터</b>가 되도록 학습됐어요. 단어가 하나도 겹치지 않아도 의미가 같으면 가까워요.",
        do: [{ show: "p1 p2" }, { move: { path: "em map", label: "좌표", color: "purple" } }] },
      { title: "다른 의미는 멀리", text: "'주식 시장 하락'은 강아지 문장들과 <b>멀리</b> 떨어진 곳에 찍혀요. 이 거리로 '얼마나 비슷한지'를 숫자로 잴 수 있어요.",
        do: [{ show: "p3" }, { hl: "p3" }] },
      { title: "단어 일치를 넘어서", text: "키워드 검색은 '환불'과 '돈 돌려받기'를 다른 것으로 보지만, 임베딩은 <b>같은 의도</b>로 인식해요. 다국어 모델이면 언어가 달라도 가까워요.",
        do: [{ hl: "p1 p2" }] },
      { title: "AI 엔지니어의 기본 재료", text: "의미 검색, <b>RAG</b>, 추천, 분류, 이상 탐지, 군집까지 모두 '벡터 간 거리'로 풀어요. 이 챕터와 다음 두 챕터의 공통 기반이에요.",
        do: [{ show: "use" }, { hl: "use" }] },
    ],
    explain: [
      "<b>임베딩(Embedding)</b>은 텍스트·이미지·오디오 같은 데이터를 의미를 보존하는 <b>고정 길이의 밀집 벡터</b>로 표현한 것이에요. 예를 들어 한 문장이 768개나 1,536개의 실수로 표현돼요. 핵심 성질은 '<b>의미가 비슷한 입력은 벡터 공간에서 가깝다</b>'는 것이에요. 그래서 벡터 간 거리(코사인 유사도 등)로 의미적 유사성을 계산할 수 있어요.",
      "임베딩 모델은 대량의 문장 쌍(질문-답, 같은 뜻의 문장 등)으로 <b>대조 학습(contrastive learning)</b>을 해서, 관련 있는 쌍은 가깝게, 관련 없는 쌍은 멀게 배치하도록 훈련돼요. 그래서 키워드가 겹치지 않아도 의미가 같으면 가까워지고, 다국어 모델이라면 '환불'과 '返金'과 'refund'도 가까워질 수 있어요.",
      "LLM과의 차이: LLM은 텍스트를 <b>생성</b>하고, 임베딩 모델은 텍스트를 <b>표현</b>해요. 임베딩은 생성 모델보다 훨씬 작고 빠르고 저렴해서 수백만 개 문서를 미리 변환해 두는 데 적합해요. 한계도 있어요. 부정('좋다' vs '좋지 않다')·숫자·정확한 고유명사 구분에 약할 수 있어 키워드 검색과 함께 쓰는 하이브리드 검색이 흔해요(챕터 12).",
    ],
    points: [
      "임베딩 = 데이터를 <b>의미 보존 벡터</b>로",
      "<b>의미가 비슷하면 가깝다</b>",
      "키워드가 달라도 <b>같은 의도</b>를 인식",
      "생성 모델보다 <b>작고 빠르고 저렴</b>",
      "부정·숫자·고유명사엔 약함 → <b>하이브리드 검색</b>",
    ],
    practice: [
      { tag: "Django", text: "FAQ 모델에 embedding 필드(pgvector)를 추가하고, 저장 시 signal이나 Celery 작업으로 임베딩을 계산해 두세요. 이후 '비슷한 질문 찾기'는 SQL 한 줄의 거리 정렬로 끝나요." },
      { tag: "실무", text: "일본어·한국어 문의가 섞인 서비스라면 다국어 임베딩 모델을 쓰세요. 언어가 달라도 같은 의미의 질문을 묶을 수 있어, 언어별로 FAQ를 따로 관리하는 부담이 줄어요." },
    ],
    tables: [{
      title: "키워드 검색 vs 임베딩 검색",
      head: ["", "키워드 (BM25 등)", "임베딩 (의미)"],
      rows: [
        ["'환불' ↔ '돈 돌려받기'", "다른 것으로 봄", "비슷하다고 봄"],
        ["정확한 코드·품번", "강함", "약할 수 있음"],
        ["다국어", "언어별로 따로", "다국어 모델이면 통합"],
        ["준비", "색인만", "임베딩 계산 필요"],
      ],
    }],
    terms: [
      ["임베딩", "의미를 보존하는 고정 길이 숫자 벡터"],
      ["벡터 공간", "임베딩들이 놓이는 다차원 공간"],
      ["대조 학습", "관련 쌍은 가깝게, 무관한 쌍은 멀게 학습하는 방식"],
      ["밀집 벡터", "대부분의 값이 0이 아닌 벡터"],
    ],
  },

  /* ---------- 10-2 임베딩 모델 고르기 ---------- */
  {
    id: "embedding-models", file: "ch10/02-embedding-models.html",
    title: "임베딩 모델과 고르는 법",
    summary: "언어·도메인·차원·입력 길이·비용·호스팅 방식을 기준으로, 내 데이터에서 검색 품질이 좋은 모델을 고른다",
    analogy: {
      icon: "👓", title: "용도에 맞는 안경",
      text: [
        "안경도 <b>근시용·원시용·선글라스</b>가 있죠. 어떤 안경이 '최고'인지가 아니라 <b>무엇을 보려는지</b>가 중요해요.",
        "임베딩 모델도 다국어용, 코드용, 긴 문서용, 가벼운 모델이 있어요. 리더보드 1위보다 <b>내 데이터를 잘 보는 안경</b>을 골라야 해요.",
      ],
    },
    scene: {
      nodes: [
        { id: "req", kind: "box", label: "내 요구사항", x: 30, y: 155, w: 140, h: 50, color: "blue" },
        { id: "c1", kind: "box", label: "언어: 한·일·영 다국어?", x: 230, y: 30, w: 230, h: 38, color: "green" },
        { id: "c2", kind: "box", label: "도메인: 일반 · 법률 · 코드", x: 230, y: 85, w: 230, h: 38, color: "orange" },
        { id: "c3", kind: "box", label: "차원: 384 ~ 3072", x: 230, y: 140, w: 230, h: 38, color: "purple" },
        { id: "c4", kind: "box", label: "최대 입력 길이", x: 230, y: 195, w: 230, h: 38, color: "red" },
        { id: "c5", kind: "box", label: "API vs 오픈 모델 · 비용", x: 230, y: 250, w: 230, h: 38, color: "blue" },
        { id: "mteb", kind: "box", label: "MTEB 리더보드: 후보 추리기", x: 520, y: 80, w: 250, h: 46, color: "orange", hidden: true },
        { id: "own", kind: "box", label: "내 데이터로 검색 평가 → 결정", x: 520, y: 210, w: 250, h: 46, color: "green", hidden: true },
      ],
      links: [{ from: "req", to: "c1" }, { from: "req", to: "c2" }, { from: "req", to: "c3" }, { from: "req", to: "c4" }, { from: "req", to: "c5" }, { id: "lm", from: "mteb", to: "own", hidden: true }],
    },
    steps: [
      { title: "언어와 도메인", text: "한국어·일본어가 섞이면 <b>다국어 모델</b>, 코드 검색이면 코드 특화 모델이 유리해요. 영어 중심 모델은 다른 언어에서 품질이 크게 떨어질 수 있어요.",
        do: [{ hl: "c1 c2" }] },
      { title: "차원", text: "차원이 클수록 표현력은 늘지만 <b>저장 공간·검색 비용</b>이 늘어요. 일부 모델은 차원을 잘라 써도 품질이 유지되도록(Matryoshka) 학습됐어요.",
        do: [{ hl: "c3" }] },
      { title: "입력 길이와 비용", text: "한 번에 넣을 수 있는 <b>최대 토큰</b>(수백~수천), API 단가 또는 자체 호스팅 비용, 처리 속도를 확인해요.",
        do: [{ hl: "c4 c5" }] },
      { title: "리더보드로 후보", text: "<b>MTEB</b> 같은 공개 벤치마크로 검색·분류 등 태스크별 상위 후보를 추려요. 단, 벤치마크 성적이 내 데이터 성능과 같진 않아요.",
        do: [{ show: "mteb" }, { hl: "mteb" }] },
      { title: "내 데이터로 결정", text: "실제 질문 50~100개와 정답 문서로 <b>검색 적중률</b>(Recall@k 등)을 재서 비교해요. 이게 가장 확실한 선택 기준이에요.",
        do: [{ show: "own lm" }, { hl: "own" }] },
    ],
    explain: [
      "<b>임베딩 모델 선택 기준</b>: (1) <b>언어</b> — 다국어 지원과 한국어·일본어 품질, (2) <b>도메인</b> — 일반 텍스트·코드·법률·의료 등, (3) <b>차원</b> — 저장·검색 비용과 품질의 트레이드오프, (4) <b>최대 입력 길이</b> — 청크 크기 결정에 영향, (5) <b>제공 방식</b> — API(OpenAI·Cohere·Google·Voyage·Jina 등) 또는 오픈 모델(BGE·E5·GTE·Qwen 임베딩 등)을 직접 호스팅, (6) <b>비용·속도</b>, (7) 멀티모달(이미지) 지원 여부.",
      "<b>MTEB(Massive Text Embedding Benchmark)</b>는 검색·분류·군집·재정렬·문장 유사도 등 여러 태스크로 임베딩 모델을 비교하는 대표 벤치마크예요. 언어별 리더보드도 있어 후보를 좁히는 데 유용해요. 다만 벤치마크 데이터에 맞춰 과적합된 모델도 있고 내 도메인과 다를 수 있으므로, 최종 결정은 <b>내 데이터로 만든 검색 평가 세트</b>로 해요.",
      "실무 팁: 질문과 문서에 서로 다른 접두어나 input_type을 요구하는 모델(예: query·passage 구분)이 많으니 문서를 확인하세요. 모델을 바꾸면 전체 재임베딩이 필요하므로 처음부터 모델명·버전·차원을 벡터와 함께 저장하고, <b>Matryoshka</b> 방식 모델이라면 차원을 줄여 저장 비용을 아끼는 것도 고려해요.",
    ],
    points: [
      "기준: <b>언어 · 도메인 · 차원 · 입력 길이 · 비용</b>",
      "<b>API</b> 또는 <b>오픈 모델</b> 셀프 호스팅",
      "<b>MTEB</b>로 후보 추리기",
      "최종 결정은 <b>내 데이터의 검색 평가</b>",
      "query/document <b>구분 요구</b> 확인, 모델 정보 함께 저장",
    ],
    practice: [
      { tag: "Django", text: "후보 임베딩 모델 3개로 같은 문서를 임베딩해 각각 다른 pgvector 컬럼(또는 테이블)에 저장하고, 실제 문의 100개에 대해 정답 FAQ가 상위 5위 안에 드는 비율을 management command로 계산해 보세요. 숫자로 비교하면 결정이 쉬워요." },
      { tag: "실무", text: "일본어 사내 문서 검색이라면 영어 중심 모델과 다국어 모델의 차이가 크게 나요. 반드시 일본어 질문으로 평가하세요. 영어 벤치마크 점수만 보고 고르면 낭패를 볼 수 있어요." },
    ],
    tables: [{
      title: "선택 기준 정리",
      head: ["기준", "확인할 것"],
      rows: [
        ["언어", "한국어·일본어 검색 품질"],
        ["차원", "저장 비용 · Matryoshka 지원"],
        ["입력 길이", "최대 토큰 → 청크 크기"],
        ["입력 구분", "query / document 접두어·타입"],
        ["제공 방식", "API 단가 vs GPU 호스팅"],
      ],
    }],
    terms: [
      ["MTEB", "임베딩 모델을 여러 태스크로 비교하는 벤치마크"],
      ["Matryoshka 임베딩", "앞부분 차원만 잘라 써도 품질이 유지되게 학습한 임베딩"],
      ["Recall@k", "정답이 상위 k개 안에 포함되는 비율"],
      ["input_type", "질문용·문서용 등 임베딩 용도를 지정하는 옵션"],
    ],
  },

  /* ---------- 10-3 Cohere·Gemini·Jina 임베딩 ---------- */
  {
    id: "hosted-embeddings", file: "ch10/03-hosted-embeddings.html",
    title: "Cohere · Gemini · Jina AI 임베딩",
    summary: "API로 쓰는 대표 임베딩 서비스들. 용도별 입력 타입, 차원 조절, 압축, 다국어·멀티모달 지원이 특징이다",
    analogy: {
      icon: "🏪", title: "전문 번역 사무소들",
      text: [
        "같은 '번역'이라도 사무소마다 <b>법률 문서에 강한 곳, 다국어에 강한 곳, 빠르고 싼 곳</b>이 있어요.",
        "임베딩 API도 회사마다 강점이 달라요. 공통 원리는 같으니, <b>입력 타입·차원·압축·언어</b> 옵션을 비교해 고르면 돼요.",
      ],
    },
    scene: {
      nodes: [
        { id: "co", kind: "box", label: "Cohere Embed", x: 30, y: 40, w: 220, h: 46, color: "blue" },
        { id: "co2", kind: "box", label: "input_type · 다국어 · 압축", x: 30, y: 95, w: 220, h: 50, color: "blue", hidden: true },
        { id: "ge", kind: "box", label: "Gemini Embedding", x: 290, y: 40, w: 220, h: 46, color: "green" },
        { id: "ge2", kind: "box", label: "task_type · 출력 차원 조절", x: 290, y: 95, w: 220, h: 50, color: "green", hidden: true },
        { id: "ji", kind: "box", label: "Jina AI", x: 550, y: 40, w: 220, h: 46, color: "orange" },
        { id: "ji2", kind: "box", label: "다국어 · 긴 입력 · 리랭커 · Reader", x: 550, y: 95, w: 220, h: 50, color: "orange", hidden: true },
        { id: "q", kind: "box", label: "질문 → 'query' 타입", x: 100, y: 230, w: 260, h: 44, color: "purple", hidden: true },
        { id: "d", kind: "box", label: "문서 → 'document' 타입", x: 440, y: 230, w: 260, h: 44, color: "purple", hidden: true },
      ],
      links: [{ id: "a", from: "co", to: "co2", hidden: true }, { id: "b", from: "ge", to: "ge2", hidden: true }, { id: "c", from: "ji", to: "ji2", hidden: true }],
    },
    steps: [
      { title: "Cohere Embed", text: "기업용 RAG에 많이 쓰여요. <b>input_type</b>(검색 문서·검색 질의·분류·군집)을 지정하고, 다국어를 지원하며, <b>int8·binary</b> 같은 압축 형식으로 저장 비용을 줄일 수 있어요.",
        do: [{ show: "co2 a" }, { hl: "co co2" }] },
      { title: "Gemini Embedding", text: "Google의 임베딩 모델로 Gemini API·Vertex AI에서 써요. <b>task_type</b>으로 용도를 지정하고, <b>출력 차원을 줄여</b> 저장 공간을 아낄 수 있어요.",
        do: [{ show: "ge2 b" }, { hl: "ge ge2" }] },
      { title: "Jina AI", text: "다국어·<b>긴 입력</b>에 강한 임베딩 모델과 함께, 재정렬용 <b>리랭커</b>, 웹 페이지를 LLM용 텍스트로 바꾸는 <b>Reader</b> 등 검색 기반 도구를 제공해요. 일부 모델은 오픈 웨이트로도 공개돼요.",
        do: [{ show: "ji2 c" }, { hl: "ji ji2" }] },
      { title: "질문과 문서를 구분", text: "세 서비스 모두 <b>질문용과 문서용 임베딩을 구분</b>하는 옵션이 있어요. 질문은 짧고 문서는 길어서, 구분하면 검색 정확도가 올라가요.",
        do: [{ show: "q d" }, { hl: "q d" }] },
      { title: "공통 체크", text: "모델명·차원·입력 타입을 <b>문서와 함께 저장</b>하고, 데이터가 외부 API로 간다는 점(정책)과 레이트 리밋·배치 처리 방법을 확인해요.",
        do: [{ note: { id: "n1", x: 400, y: 320, text: "모델·차원·타입을 함께 저장", color: "red" } }] },
    ],
    explain: [
      "<b>Cohere Embed</b>는 Cohere의 임베딩 모델 계열로, 다국어 지원과 기업용 검색에 강점을 내세워요. 요청 시 <b>input_type</b>(search_document·search_query·classification·clustering)을 지정해 용도에 맞는 벡터를 만들고, float 외에 <b>int8·binary 등 압축 임베딩</b>을 받아 벡터 저장 비용을 크게 줄일 수 있어요. 최근 버전은 이미지 임베딩도 지원해요. 같은 회사의 Rerank 모델과 함께 RAG 파이프라인에 자주 쓰여요.",
      "<b>Gemini Embedding</b>은 Google의 텍스트 임베딩 모델로 Gemini API와 Vertex AI에서 제공돼요. <b>task_type</b>(검색 질의·검색 문서·의미 유사도·분류·군집 등)으로 용도를 지정하고, Matryoshka 방식으로 <b>output_dimensionality</b>를 지정해 차원을 줄일 수 있어요. 다국어 성능이 좋고 MTEB 상위권에 오른 바 있어요.",
      "<b>Jina AI</b>는 검색(search foundation)에 특화된 회사로, 다국어·긴 컨텍스트 임베딩 모델(일부 오픈 웨이트), 멀티모달 임베딩, 리랭커, 웹 페이지를 LLM 친화적 텍스트로 변환하는 Reader API 등을 제공해요. 긴 문서를 먼저 통째로 인코딩한 뒤 청크별 벡터를 만드는 'late chunking' 같은 기법도 소개했어요. 세 서비스 모두 세부 모델·가격·옵션은 자주 바뀌니 공식 문서를 기준으로 해요.",
    ],
    points: [
      "<b>Cohere</b>: input_type · 다국어 · int8/binary 압축",
      "<b>Gemini</b>: task_type · 출력 차원 조절",
      "<b>Jina</b>: 다국어·긴 입력 · 리랭커 · Reader",
      "공통: <b>질문용/문서용 구분</b> 옵션",
      "외부 API → <b>데이터 정책·레이트 리밋</b> 확인",
    ],
    practice: [
      { tag: "Django", text: "문서 색인 시에는 '문서' 타입으로, 검색 질의 시에는 '질의' 타입으로 임베딩하도록 임베딩 함수에 kind 인자를 두세요. 이 구분을 빼먹으면 같은 모델이라도 검색 품질이 눈에 띄게 떨어질 수 있어요." },
      { tag: "실무", text: "수백만 건을 임베딩할 땐 벡터 저장 비용이 커져요. Cohere의 int8·binary나 Gemini의 차원 축소 옵션으로 저장량을 줄이고, 줄인 후의 검색 품질을 평가 세트로 확인하세요." },
    ],
    tables: [{
      title: "세 서비스 비교 (대표 특징)",
      head: ["", "Cohere Embed", "Gemini Embedding", "Jina AI"],
      rows: [
        ["용도 지정", "input_type", "task_type", "task 지정 옵션"],
        ["차원·압축", "int8·binary 등", "출력 차원 축소", "모델별 차원 축소"],
        ["강점", "기업 RAG·Rerank 연계", "Google 생태계·다국어", "긴 입력·검색 도구 세트"],
        ["오픈 웨이트", "주로 API", "API", "일부 모델 공개"],
      ],
    }],
    terms: [
      ["input_type / task_type", "임베딩 용도(질의·문서 등)를 지정하는 옵션"],
      ["binary 임베딩", "각 차원을 1비트로 압축한 임베딩"],
      ["리랭커", "검색 후보를 질문 관련도로 재정렬하는 모델"],
      ["late chunking", "문서 전체를 인코딩한 뒤 청크별 벡터를 만드는 기법"],
    ],
  },

  /* ---------- 10-4 Sentence Transformers ---------- */
  {
    id: "sentence-transformers", file: "ch10/04-sentence-transformers.html",
    title: "Sentence Transformers",
    summary: "오픈 임베딩 모델을 Python 몇 줄로 로컬에서 실행·비교·파인튜닝하게 해 주는 대표 라이브러리",
    analogy: {
      icon: "🔧", title: "만능 공구 세트",
      text: [
        "임베딩 API가 <b>렌탈 공구</b>라면, Sentence Transformers는 <b>집에 두는 공구 세트</b>예요. 원하는 공구(모델)를 끼워 바로 쓰고, 필요하면 내 용도에 맞게 갈아 쓸(파인튜닝) 수도 있어요.",
        "데이터가 밖으로 나가지 않고, 호출당 비용도 없어요. 대신 실행할 컴퓨터는 내가 준비해야 해요.",
      ],
    },
    scene: {
      nodes: [
        { id: "hub", icon: "🤗", label: "Hugging Face Hub", x: 70, y: 180, size: 50 },
        { id: "st", kind: "box", label: "SentenceTransformer(\"모델명\")", x: 170, y: 155, w: 250, h: 50, color: "blue" },
        { id: "enc", kind: "box", label: "model.encode(문장들) → 벡터", x: 470, y: 60, w: 300, h: 46, color: "green" },
        { id: "sim", kind: "box", label: "유사도 계산 · 의미 검색 유틸", x: 470, y: 155, w: 300, h: 46, color: "orange" },
        { id: "ce", kind: "box", label: "CrossEncoder: 재정렬 (리랭커)", x: 470, y: 250, w: 300, h: 46, color: "purple", hidden: true },
        { id: "ft", kind: "box", label: "내 데이터로 파인튜닝", x: 170, y: 270, w: 250, h: 46, color: "red", hidden: true },
      ],
      links: [{ from: "hub", to: "st" }, { from: "st", to: "enc" }, { from: "st", to: "sim" }, { id: "lc", from: "st", to: "ce", hidden: true }, { id: "lf", from: "st", to: "ft", hidden: true }],
    },
    steps: [
      { title: "모델 불러오기", text: "<b>SentenceTransformer(\"모델명\")</b> 한 줄로 Hub의 임베딩 모델을 받아 로드해요. 다국어·경량·고성능 모델을 골라 쓸 수 있어요.",
        do: [{ move: { path: "hub st", label: "모델 다운로드", color: "blue" } }] },
      { title: "인코딩", text: "<b>model.encode(문장 리스트)</b>로 벡터를 얻어요. 배치 처리, GPU 가속, 정규화 옵션을 지원해요.",
        do: [{ hl: "enc" }, { move: { path: "st enc", label: "encode", color: "green" } }] },
      { title: "유사도·검색", text: "코사인 유사도 계산, 작은 규모의 <b>의미 검색</b>, 중복 문장 찾기, 군집 같은 유틸리티가 내장돼 있어요.",
        do: [{ hl: "sim" }] },
      { title: "CrossEncoder", text: "질문과 문서를 <b>함께 넣어 관련도 점수</b>를 내는 CrossEncoder(리랭커)도 지원해요. 느리지만 정확해서 상위 후보 재정렬에 써요.",
        do: [{ show: "ce lc" }, { hl: "ce" }] },
      { title: "파인튜닝", text: "내 도메인의 질문-문서 쌍으로 <b>파인튜닝</b>하면 전문 용어가 많은 분야에서 검색 품질을 크게 올릴 수 있어요.",
        do: [{ show: "ft lf" }, { hl: "ft" }] },
    ],
    explain: [
      "<b>Sentence Transformers(SBERT)</b>는 문장·문단·이미지 임베딩을 계산하고 활용하는 Python 라이브러리예요. BERT 같은 트랜스포머를 문장 임베딩에 맞게 학습시키는 연구에서 출발했고, 현재는 Hugging Face가 유지보수해요. Hub에 수많은 호환 모델(경량 영어 모델, 다국어 E5·BGE 계열 등)이 있어 <b>모델 이름만 바꿔</b> 비교할 수 있어요.",
      "<b>두 가지 모델 구조</b>: (1) <b>바이 인코더(Bi-Encoder)</b> — 질문과 문서를 각각 벡터로 만들어 거리를 비교. 문서 벡터를 미리 계산해 둘 수 있어 대규모 검색에 적합. (2) <b>크로스 인코더(Cross-Encoder)</b> — 질문과 문서를 한 번에 넣어 관련도 점수를 계산. 정확하지만 쌍마다 계산해야 해서 느림. 그래서 '바이 인코더로 후보 수십 개 → 크로스 인코더로 재정렬'하는 2단계 구성이 흔해요.",
      "<b>장점</b>은 로컬 실행(데이터가 밖으로 나가지 않음, 호출 비용 없음, 오프라인), 다양한 모델 선택, 그리고 손쉬운 <b>파인튜닝</b>이에요. 도메인 질문-정답 쌍이나 LLM으로 생성한 합성 질문으로 학습하면 전문 분야 검색이 크게 좋아질 수 있어요. 대량 처리라면 GPU가 있으면 좋고, CPU에서도 소형 모델은 충분히 실용적이에요.",
    ],
    points: [
      "Sentence Transformers = <b>오픈 임베딩 Python 라이브러리</b>",
      "<b>encode()</b>로 벡터, 유사도·검색 유틸 내장",
      "<b>바이 인코더</b>(빠른 검색) vs <b>크로스 인코더</b>(정확한 재정렬)",
      "로컬 실행: <b>데이터 보호·비용 0·오프라인</b>",
      "도메인 데이터로 <b>파인튜닝</b> 가능",
    ],
    practice: [
      { tag: "Django", text: "Celery 워커 시작 시 SentenceTransformer 모델을 한 번 로드해 전역으로 두고, 문서 저장 작업에서 encode로 벡터를 만들어 pgvector에 저장하세요. 외부 API 없이 사내 문서 의미 검색을 만들 수 있어요." },
      { tag: "실무", text: "검색 결과의 순서가 아쉬우면 다국어 CrossEncoder 리랭커를 상위 20개에만 적용해 보세요. 전체 비용은 크게 늘지 않으면서 상위 결과의 정확도가 확연히 좋아지는 경우가 많아요." },
    ],
    tables: [{
      title: "바이 인코더 vs 크로스 인코더",
      head: ["", "바이 인코더", "크로스 인코더"],
      rows: [
        ["입력", "질문·문서 따로", "질문+문서 함께"],
        ["출력", "벡터", "관련도 점수"],
        ["속도", "빠름 (문서 벡터 미리 계산)", "느림 (쌍마다 계산)"],
        ["정확도", "좋음", "더 좋음"],
        ["역할", "1차 검색", "2차 재정렬"],
      ],
    }],
    terms: [
      ["Sentence Transformers", "문장 임베딩 계산·활용 Python 라이브러리"],
      ["바이 인코더", "입력을 각각 벡터로 만들어 비교하는 구조"],
      ["크로스 인코더", "두 입력을 함께 넣어 관련도를 직접 계산하는 구조"],
      ["합성 질문", "LLM으로 문서에서 생성한 학습·평가용 질문"],
    ],
  },

  /* ---------- 10-5 의미 검색 ---------- */
  {
    id: "semantic-search", file: "ch10/05-semantic-search.html",
    title: "의미 검색 (Semantic Search)",
    summary: "키워드 일치가 아니라 질문의 '의미'와 가까운 문서를 벡터 거리로 찾는다",
    analogy: {
      icon: "🙋", title: "센스 있는 서점 직원",
      text: [
        "'회사에서 상사랑 잘 지내는 법 책 있어요?'라고 물으면, 제목에 그 단어가 없어도 <b>'직장 내 관계' 코너의 책</b>을 찾아 주는 직원이 있죠.",
        "의미 검색은 그 직원처럼 <b>질문의 뜻</b>을 이해해 비슷한 내용을 찾아요. 제목 글자만 맞춰 보는 검색과 달라요.",
      ],
    },
    scene: {
      nodes: [
        { id: "docs", kind: "box", label: "문서들 (미리)", x: 30, y: 40, w: 160, h: 46, color: "green" },
        { id: "emb1", kind: "box", label: "임베딩", x: 230, y: 40, w: 120, h: 46, color: "purple" },
        { id: "vdb", kind: "box", label: "벡터 저장소", x: 400, y: 40, w: 160, h: 46, color: "orange" },
        { id: "q", kind: "box", label: "질문: 돈 돌려받고 싶어요", x: 30, y: 180, w: 200, h: 46, color: "blue" },
        { id: "emb2", kind: "box", label: "같은 모델로 임베딩", x: 270, y: 180, w: 170, h: 46, color: "purple" },
        { id: "top", kind: "box", label: "가까운 상위 k개: 환불 정책 · 반품 절차", x: 480, y: 170, w: 290, h: 66, color: "red", hidden: true },
        { id: "hy", kind: "box", label: "+ 키워드 검색 결합 (하이브리드)", x: 400, y: 290, w: 370, h: 44, color: "green", hidden: true },
      ],
      links: [{ from: "docs", to: "emb1" }, { from: "emb1", to: "vdb" }, { from: "q", to: "emb2" }, { id: "ls", from: "emb2", to: "top", hidden: true }, { id: "lv", from: "vdb", to: "top", dashed: true, hidden: true }],
    },
    steps: [
      { title: "미리 색인", text: "검색 대상 문서를 (필요하면 청크로 나눠) <b>임베딩해 저장</b>해 둬요. 한 번만 하면 되고, 문서가 바뀌면 그 부분만 다시 해요.",
        do: [{ move: { path: "docs emb1 vdb", label: "벡터 저장", color: "green" } }] },
      { title: "질문 임베딩", text: "사용자 질문을 <b>같은 임베딩 모델</b>로 벡터로 바꿔요. 모델이 다르면 비교할 수 없어요.",
        do: [{ move: { path: "q emb2", label: "질문", color: "blue" } }] },
      { title: "가까운 것 찾기", text: "질문 벡터와 <b>가장 가까운</b> 문서 벡터 상위 k개를 찾아요. '환불'이라는 단어가 없어도 환불 정책이 1위로 나와요.",
        do: [{ show: "top ls lv" }, { move: { path: "emb2 top", label: "유사도 정렬", color: "red" } }] },
      { title: "임계값과 필터", text: "유사도가 너무 낮으면 '관련 문서 없음'으로 처리하고, 날짜·카테고리·<b>권한</b> 같은 메타데이터 필터를 함께 걸어요.",
        do: [{ hl: "top" }] },
      { title: "하이브리드 검색", text: "품번·코드·고유명사처럼 <b>정확한 단어</b>가 중요한 질문엔 키워드 검색이 강해요. 둘을 합친 <b>하이브리드 검색</b>이 실무 표준에 가까워요.",
        do: [{ show: "hy" }, { hl: "hy" }] },
    ],
    explain: [
      "<b>의미 검색(Semantic Search)</b>은 질문과 문서를 같은 임베딩 모델로 벡터화하고, 벡터 간 유사도로 관련 문서를 찾는 방식이에요. 과정은 (1) 문서 임베딩·저장(색인), (2) 질문 임베딩, (3) 최근접 이웃 검색(상위 k개), (4) 필터·임계값·재정렬이에요. 동의어, 다른 표현, 다른 언어로 된 질문도 의도가 같으면 찾아 줘요.",
      "<b>한계와 보완</b>: 임베딩은 정확한 키워드(에러 코드, 품번, 사람 이름)나 부정 표현, 숫자 조건에 약할 수 있어요. 그래서 BM25 같은 <b>키워드 검색과 결합한 하이브리드 검색</b>을 많이 쓰고, 두 결과 순위를 합칠 땐 RRF(Reciprocal Rank Fusion) 같은 방법을 써요. 상위 결과의 순서는 리랭커로 다듬어요.",
      "<b>품질 측정</b>: 실제 질문과 정답 문서 쌍으로 Recall@k(정답이 상위 k에 있는가), MRR(정답이 몇 위인가), nDCG 같은 지표를 재요. 청크 크기, 임베딩 모델, 하이브리드 가중치, 리랭커 유무를 바꿔 가며 이 지표로 비교하는 것이 검색 튜닝의 기본이에요. 의미 검색은 RAG(챕터 12)의 '검색' 단계 그 자체예요.",
    ],
    points: [
      "의미 검색 = <b>벡터 유사도</b>로 관련 문서 찾기",
      "<b>색인 → 질문 임베딩 → 상위 k → 필터·재정렬</b>",
      "질문·문서는 <b>같은 모델</b>로",
      "정확한 키워드엔 약함 → <b>하이브리드 검색</b>",
      "<b>Recall@k · MRR</b>로 품질 측정",
    ],
    practice: [
      { tag: "Django", text: "PostgreSQL 하나로 하이브리드 검색을 할 수 있어요. pgvector로 의미 검색 상위 50개, PostgreSQL 전문 검색(SearchVector)으로 키워드 상위 50개를 구해 RRF로 합치면 별도 검색 엔진 없이도 꽤 좋은 품질이 나와요." },
      { tag: "React", text: "검색 결과에 유사도 점수를 그대로 보여 주기보다 '관련도 높음/보통' 정도로 단순화하고, 결과가 없을 때 '비슷한 질문' 제안을 보여 주면 사용자 경험이 좋아져요." },
    ],
    tables: [{
      title: "검색 방식 비교",
      head: ["방식", "강점", "약점"],
      rows: [
        ["키워드 (BM25)", "정확한 단어·코드", "동의어·다른 표현"],
        ["의미 (벡터)", "의도·다국어", "정확한 키워드·숫자"],
        ["하이브리드", "둘의 장점 결합", "튜닝 필요"],
        ["+ 리랭커", "상위 순서 정확도", "추가 지연·비용"],
      ],
    }],
    terms: [
      ["의미 검색", "의미 유사도로 문서를 찾는 검색"],
      ["BM25", "단어 빈도 기반의 대표적 키워드 검색 알고리즘"],
      ["하이브리드 검색", "키워드 검색과 벡터 검색을 결합한 방식"],
      ["RRF", "여러 검색 결과의 순위를 합치는 방법"],
      ["MRR", "정답이 처음 나오는 순위의 역수 평균"],
    ],
  },

  /* ---------- 10-6 추천·이상 탐지·분류 ---------- */
  {
    id: "applications", file: "ch10/06-applications.html",
    title: "추천 · 이상 탐지 · 데이터 분류",
    summary: "벡터 거리 하나로 '비슷한 것 추천', '동떨어진 것 찾기', '가까운 무리로 분류'를 모두 할 수 있다",
    analogy: {
      icon: "🏫", title: "교실 자리 배치",
      text: [
        "학생들을 <b>취향이 비슷한 친구끼리 가까이</b> 앉혔다고 해 봐요. 옆자리 친구가 좋아하는 걸 추천하고(<b>추천</b>), 아무 무리와도 멀리 떨어진 학생을 찾고(<b>이상 탐지</b>), 어느 무리 근처에 앉았는지로 동아리를 정해요(<b>분류</b>).",
        "임베딩 공간이 바로 그 교실이에요. 거리만 재면 세 가지 일을 모두 할 수 있어요.",
      ],
    },
    scene: {
      nodes: [
        { id: "sp", kind: "zone", label: "임베딩 공간", x: 30, y: 20, w: 470, h: 320, color: "blue" },
        { id: "ga", kind: "box", label: "● ● ● 배송 문의 무리", x: 60, y: 60, w: 190, h: 40, color: "green" },
        { id: "gb", kind: "box", label: "● ● ● 결제 문의 무리", x: 280, y: 60, w: 190, h: 40, color: "orange" },
        { id: "new", kind: "box", label: "★ 새 문의", x: 90, y: 150, w: 130, h: 36, color: "purple" },
        { id: "out", kind: "box", label: "✖ 어디에도 안 속함", x: 300, y: 270, w: 180, h: 40, color: "red" },
        { id: "r", kind: "box", label: "추천: 가까운 항목 제안", x: 540, y: 50, w: 230, h: 46, color: "green", hidden: true },
        { id: "c", kind: "box", label: "분류: 가까운 무리의 라벨", x: 540, y: 150, w: 230, h: 46, color: "purple", hidden: true },
        { id: "a", kind: "box", label: "이상 탐지: 멀리 떨어진 점", x: 540, y: 265, w: 230, h: 46, color: "red", hidden: true },
      ],
      links: [{ id: "l1", from: "new", to: "ga", dashed: true }, { id: "lr", from: "ga", to: "r", hidden: true }, { id: "lc", from: "new", to: "c", hidden: true }, { id: "la", from: "out", to: "a", hidden: true }],
    },
    steps: [
      { title: "공간에 배치", text: "문의·상품·로그를 모두 임베딩하면 비슷한 것끼리 <b>무리(군집)</b>를 이뤄요.",
        do: [{ hl: "ga gb" }] },
      { title: "추천", text: "사용자가 본 상품·글과 <b>가까운 항목</b>을 추천해요. 사용자의 관심사를 여러 벡터의 평균으로 표현하기도 해요.",
        do: [{ show: "r lr" }, { hl: "ga r" }] },
      { title: "분류", text: "새 데이터가 어느 <b>라벨 무리에 가까운지</b>로 분류해요. 라벨별 예시 벡터와 비교(k-NN)하거나, 임베딩을 입력으로 간단한 분류기를 학습시켜요.",
        do: [{ show: "c lc" }, { move: { path: "new ga", label: "가장 가까운 무리", color: "purple" } }] },
      { title: "이상 탐지", text: "어떤 무리와도 <b>멀리 떨어진</b> 데이터는 이상치일 가능성이 높아요. 처음 보는 유형의 오류 로그, 수상한 거래 설명, 스팸 등을 찾아요.",
        do: [{ show: "a la" }, { hl: "out a" }] },
      { title: "LLM보다 싸고 빠르다", text: "임베딩은 한 번 계산해 두면 거리 계산만 하면 되므로 대량 데이터에 <b>LLM 호출보다 훨씬 저렴</b>해요. 애매한 경우만 LLM에 넘기는 조합이 효율적이에요.",
        do: [{ note: { id: "n1", x: 265, y: 210, text: "대량 처리에 저렴", color: "green" } }] },
    ],
    explain: [
      "<b>추천 시스템(Recommendation)</b>: 상품·콘텐츠 설명을 임베딩하면 '이것과 비슷한 항목'을 바로 찾을 수 있어요(콘텐츠 기반 추천). 사용자가 최근 본 항목 벡터의 평균이나 가중합으로 사용자 관심 벡터를 만들어 가까운 항목을 추천하기도 해요. 신규 항목도 설명만 있으면 바로 추천 대상이 돼 <b>콜드 스타트</b> 문제를 줄여요. 대규모 서비스에선 협업 필터링·행동 데이터와 결합해요.",
      "<b>이상 탐지(Anomaly Detection)</b>: 정상 데이터들이 모인 영역에서 <b>멀리 떨어진 점</b>을 찾는 방식이에요. 무리 중심과의 거리, k번째 이웃까지의 거리, Isolation Forest 같은 알고리즘을 임베딩에 적용해요. 새로운 유형의 오류 로그, 평소와 다른 문의, 사기성 거래 메모, 이상한 사용자 리뷰 탐지에 써요.",
      "<b>데이터 분류(Classification)</b>: (1) 라벨별 대표 예시와의 유사도로 분류(k-NN·프로토타입), (2) 임베딩을 특징으로 로지스틱 회귀 같은 <b>가벼운 분류기</b>를 학습, (3) 라벨 이름 자체를 임베딩해 비교하는 제로샷 분류. 라벨 데이터 수백 개만 있어도 꽤 정확하고 LLM 분류보다 훨씬 싸고 빨라요. 군집화(k-means 등)로 라벨이 없는 데이터에서 주제를 발견할 수도 있어요.",
    ],
    points: [
      "<b>추천</b>: 가까운 항목, 콜드 스타트에 유리",
      "<b>이상 탐지</b>: 어느 무리와도 먼 점",
      "<b>분류</b>: k-NN · 가벼운 분류기 · 제로샷",
      "<b>군집화</b>로 라벨 없는 데이터의 주제 발견",
      "대량 처리는 <b>LLM보다 훨씬 저렴</b>",
    ],
    practice: [
      { tag: "Django", text: "블로그·FAQ 상세 페이지에 '관련 글' 위젯을 만들 때, 현재 글의 임베딩과 가까운 글 5개를 pgvector로 조회하면 태그를 일일이 관리하지 않아도 꽤 정확한 추천이 돼요." },
      { tag: "AWS", text: "CloudWatch 로그의 에러 메시지를 하루 단위로 임베딩해 기존 에러 무리들과의 거리를 계산하면 '처음 보는 유형의 에러'만 골라 알림을 보낼 수 있어요. 같은 에러 반복 알림의 피로를 줄여 줘요." },
    ],
    tables: [{
      title: "임베딩 활용 패턴",
      head: ["용도", "방법", "예"],
      rows: [
        ["추천", "가까운 항목", "관련 글·비슷한 상품"],
        ["분류", "가까운 라벨·가벼운 분류기", "문의 카테고리"],
        ["이상 탐지", "먼 점 찾기", "새로운 에러 유형"],
        ["군집화", "k-means 등", "리뷰 주제 발견"],
        ["중복 탐지", "매우 가까운 쌍", "중복 문의 병합"],
      ],
    }],
    terms: [
      ["콘텐츠 기반 추천", "항목 내용의 유사성으로 추천하는 방식"],
      ["콜드 스타트", "데이터가 없는 신규 사용자·항목 추천의 어려움"],
      ["k-NN", "가장 가까운 k개 이웃의 라벨로 분류하는 방법"],
      ["군집화", "비슷한 데이터끼리 묶는 비지도 학습"],
      ["이상치", "대부분의 데이터와 동떨어진 데이터"],
    ],
  },

  /* ---------- 10-7 유사도 검색 ---------- */
  {
    id: "similarity-search", file: "ch10/07-similarity-search.html",
    title: "유사도 검색 수행하기",
    summary: "코사인·내적·유클리드 거리로 벡터의 가까움을 재고, 상위 k개를 찾는다. 정확 검색과 근사 검색이 있다",
    analogy: {
      icon: "📏", title: "자로 재기 vs 대충 동네로 찾기",
      text: [
        "친구 집에서 가장 가까운 편의점을 찾을 때, 도시의 <b>모든 편의점까지 거리를 다 재면</b> 정확하지만 오래 걸려요.",
        "<b>먼저 같은 동네만 보고 그 안에서 재면</b> 훨씬 빠르고 거의 항상 맞아요. 이게 정확 검색과 근사 검색(ANN)의 차이예요.",
      ],
    },
    scene: {
      nodes: [
        { id: "q", kind: "box", label: "질문 벡터 q", x: 30, y: 155, w: 140, h: 50, color: "blue" },
        { id: "cos", kind: "box", label: "코사인 유사도: 방향이 얼마나 같은가", x: 220, y: 40, w: 300, h: 44, color: "green" },
        { id: "dot", kind: "box", label: "내적: 정규화 벡터면 코사인과 같음", x: 220, y: 100, w: 300, h: 44, color: "orange" },
        { id: "l2", kind: "box", label: "유클리드(L2): 직선 거리", x: 220, y: 160, w: 300, h: 44, color: "purple" },
        { id: "exact", kind: "box", label: "정확 검색: 전부 비교 (작은 데이터)", x: 220, y: 240, w: 300, h: 44, color: "red", hidden: true },
        { id: "ann", kind: "box", label: "근사 검색 ANN: 빠름·약간의 누락", x: 220, y: 295, w: 300, h: 44, color: "blue", hidden: true },
        { id: "topk", kind: "box", label: "상위 k개 + 점수", x: 580, y: 155, w: 190, h: 50, color: "green", hidden: true },
      ],
      links: [{ from: "q", to: "cos" }, { from: "q", to: "dot" }, { from: "q", to: "l2" }, { id: "lt", from: "l2", to: "topk", hidden: true }],
    },
    steps: [
      { title: "코사인 유사도", text: "두 벡터의 <b>방향</b>이 얼마나 같은지(−1~1)를 재요. 텍스트 임베딩에서 가장 많이 쓰고, 1에 가까울수록 의미가 비슷해요.",
        do: [{ hl: "cos" }] },
      { title: "내적", text: "벡터 길이를 1로 <b>정규화</b>했다면 내적과 코사인 유사도는 같은 값이에요. 계산이 가장 빨라 많은 시스템이 정규화 후 내적을 써요.",
        do: [{ hl: "dot" }] },
      { title: "유클리드 거리", text: "두 점 사이 <b>직선 거리</b>예요. 작을수록 가까워요. 정규화된 벡터에선 코사인과 순위가 같아요. 모델이 권장하는 거리 함수를 따르는 게 좋아요.",
        do: [{ hl: "l2" }] },
      { title: "정확 vs 근사", text: "벡터가 수만 개 이하면 <b>전부 비교</b>(정확 검색)해도 충분히 빨라요. 수백만 개 이상이면 <b>근사 최근접 이웃(ANN)</b> 인덱스로 일부만 비교해 속도를 얻어요.",
        do: [{ show: "exact ann" }, { hl: "exact ann" }] },
      { title: "상위 k개", text: "결과는 <b>상위 k개와 점수</b>예요. k를 너무 작게 잡으면 정답을 놓치고, 크게 잡으면 후속 처리(리랭킹·LLM 입력) 비용이 늘어요.",
        do: [{ show: "topk lt" }, { move: { path: "q l2 topk", label: "top-k", color: "green" } }] },
    ],
    explain: [
      "<b>유사도·거리 함수</b>: (1) <b>코사인 유사도</b> = 두 벡터 내적 ÷ (길이 곱). 방향만 비교해 문서 길이 영향을 덜 받아요. (2) <b>내적(dot product)</b> — 정규화된 벡터에서는 코사인과 동일. (3) <b>유클리드(L2) 거리</b> — 직선 거리. 정규화된 벡터에서는 코사인과 같은 순위를 줘요. 임베딩 모델마다 권장 함수가 있으니 문서를 따르고, 벡터 DB 인덱스도 같은 함수로 만들어야 해요.",
      "<b>정확 검색(exact / brute-force kNN)</b>은 모든 벡터와 거리를 계산해 정확한 상위 k를 구해요. 수만 개 정도면 밀리초 단위로 충분히 빨라요. <b>근사 최근접 이웃(ANN)</b> 검색은 HNSW·IVF 같은 인덱스(10-8)로 후보를 좁혀 계산해, 수백만~수십억 개에서도 빠르지만 일부 정답을 놓칠 수 있어요. 이 '놓치지 않는 비율'을 <b>재현율(recall)</b>로 측정해 속도와 균형을 맞춰요.",
      "<b>실무 고려</b>: 메타데이터 필터(권한·날짜·카테고리)를 검색과 함께 적용하는 방법(사전 필터 vs 사후 필터)에 따라 결과 개수와 속도가 달라져요. 사후 필터는 k개를 찾은 뒤 거르므로 결과가 너무 적어질 수 있어요. 또 유사도 점수의 절대값은 모델마다 분포가 달라 '0.8 이상이면 관련'처럼 고정 기준을 그대로 옮기지 말고 데이터로 임계값을 정해요.",
    ],
    points: [
      "<b>코사인</b>(방향) · <b>내적</b> · <b>유클리드</b>(직선 거리)",
      "정규화 벡터면 <b>내적 = 코사인</b>",
      "작은 데이터는 <b>정확 검색</b>으로 충분",
      "대규모는 <b>ANN</b>: 빠르지만 일부 누락 → recall로 측정",
      "<b>필터 방식·임계값</b>은 데이터로 조정",
    ],
    practice: [
      { tag: "Django", text: "pgvector에서는 CosineDistance·L2Distance·MaxInnerProduct 같은 거리 함수로 order_by 하면 돼요. 문서가 수만 개 이하라면 인덱스 없이 정확 검색으로 시작하고, 느려지면 그때 HNSW 인덱스를 추가하세요." },
      { tag: "실무", text: "권한별로 볼 수 있는 문서가 다른 서비스에서 '상위 10개를 찾고 권한 필터'를 하면 결과가 2~3개만 남는 일이 생겨요. 검색 단계에서 권한 조건을 함께 거는 사전 필터 방식을 쓰세요." },
    ],
    tables: [{
      title: "거리 함수 비교",
      head: ["함수", "의미", "값의 해석"],
      rows: [
        ["코사인 유사도", "방향의 일치", "1에 가까울수록 비슷"],
        ["내적", "방향 + 크기", "클수록 비슷 (정규화 시 코사인과 같음)"],
        ["유클리드(L2)", "직선 거리", "작을수록 비슷"],
      ],
    }],
    terms: [
      ["코사인 유사도", "두 벡터 사이 각도의 코사인 값"],
      ["정규화", "벡터 길이를 1로 맞추는 처리"],
      ["ANN", "근사 최근접 이웃 검색"],
      ["top-k", "가장 가까운 상위 k개 결과"],
      ["사전 필터", "검색 단계에서 조건을 함께 적용하는 방식"],
    ],
  },

  /* ---------- 10-8 임베딩 인덱싱 ---------- */
  {
    id: "indexing", file: "ch10/08-indexing.html",
    title: "임베딩 인덱싱",
    summary: "수백만 개 벡터에서도 빠르게 찾도록 미리 구조를 만들어 두는 것. HNSW·IVF·PQ가 대표적이다",
    analogy: {
      icon: "📇", title: "도서관 분류 체계",
      text: [
        "책이 10권이면 다 훑어봐도 되지만, 100만 권이면 <b>분류 번호·서가·색인 카드</b>가 있어야 찾을 수 있어요.",
        "벡터 인덱스는 벡터용 분류 체계예요. <b>동네별로 나누거나(IVF)</b>, <b>지름길 지도를 만들거나(HNSW)</b>, <b>요약 카드로 압축하거나(PQ)</b> 해서 빠르게 찾아요.",
      ],
    },
    scene: {
      nodes: [
        { id: "flat", kind: "box", label: "Flat: 전부 비교 · 정확 · 느림", x: 30, y: 40, w: 340, h: 46, color: "blue" },
        { id: "ivf", kind: "box", label: "IVF: 군집으로 나눠 가까운 군집만 탐색", x: 30, y: 110, w: 340, h: 46, color: "green" },
        { id: "hnsw", kind: "box", label: "HNSW: 계층형 그래프로 지름길 탐색", x: 30, y: 180, w: 340, h: 46, color: "orange" },
        { id: "pq", kind: "box", label: "PQ·양자화: 벡터 압축으로 메모리 절약", x: 30, y: 250, w: 340, h: 46, color: "purple" },
        { id: "tr", kind: "box", label: "속도 ↔ 정확도(recall) ↔ 메모리", x: 450, y: 110, w: 320, h: 60, color: "red", hidden: true },
        { id: "op", kind: "box", label: "운영: 추가·삭제 · 재색인 · 모델 교체", x: 450, y: 230, w: 320, h: 50, color: "blue", hidden: true },
      ],
      links: [{ id: "l1", from: "hnsw", to: "tr", hidden: true }, { id: "l2", from: "pq", to: "op", hidden: true }],
    },
    steps: [
      { title: "Flat (인덱스 없음)", text: "모든 벡터와 비교해요. <b>100% 정확</b>하지만 데이터가 커지면 느려져요. 작은 데이터·정답 비교 기준으로 써요.",
        do: [{ hl: "flat" }] },
      { title: "IVF", text: "벡터를 미리 군집으로 나눠 두고, 질문과 <b>가까운 몇 개 군집만</b> 탐색해요. 탐색 군집 수(nprobe)로 속도와 정확도를 조절해요.",
        do: [{ hl: "ivf" }] },
      { title: "HNSW", text: "벡터를 <b>여러 층의 그래프</b>로 연결해, 위층에서 크게 이동하고 아래층에서 세밀하게 찾아요. 빠르고 정확해 가장 널리 쓰이지만 메모리를 많이 써요.",
        do: [{ hl: "hnsw" }] },
      { title: "압축", text: "<b>PQ(곱 양자화)</b>·스칼라 양자화·binary로 벡터를 압축해 메모리를 크게 줄여요. 대신 정확도가 조금 떨어져 재정렬로 보완하기도 해요.",
        do: [{ hl: "pq" }] },
      { title: "트레이드오프와 운영", text: "모든 인덱스는 <b>속도·정확도·메모리</b>를 맞바꿔요. 데이터 추가·삭제, 인덱스 재구축, 임베딩 모델 교체 시 재색인 계획도 함께 세워요.",
        do: [{ show: "tr op l1 l2" }, { hl: "tr" }] },
    ],
    explain: [
      "<b>임베딩 인덱싱</b>은 대량의 벡터에서 근사 최근접 이웃을 빠르게 찾도록 자료구조를 미리 만드는 것이에요. 대표 방식: (1) <b>Flat</b> — 인덱스 없이 전수 비교(정확, 느림), (2) <b>IVF(Inverted File)</b> — k-means로 공간을 군집으로 나누고 가까운 군집만 탐색, (3) <b>HNSW(Hierarchical Navigable Small World)</b> — 계층형 근접 그래프로 탐색, 높은 recall과 빠른 속도로 가장 널리 쓰임, (4) <b>PQ(Product Quantization)</b> 등 압축 — 메모리 절약. IVF+PQ처럼 조합하기도 해요.",
      "<b>튜닝 파라미터</b>: HNSW는 연결 수(M)와 구축·탐색 시 후보 크기(ef_construction·ef_search)를 키울수록 정확하지만 느리고 메모리가 늘어요. IVF는 군집 수(nlist)와 탐색 군집 수(nprobe)를 조절해요. 최적값은 데이터 크기·차원·요구 지연에 따라 달라서, 정확 검색 결과를 기준으로 recall과 지연을 측정하며 맞춰요.",
      "<b>운영 고려</b>: HNSW는 삽입은 쉽지만 삭제·대량 갱신이 비효율적일 수 있고, IVF는 데이터 분포가 바뀌면 재학습이 필요해요. 인덱스 구축 시간과 메모리도 계획해야 해요. 이런 인덱스는 FAISS 같은 라이브러리나 벡터 DB·pgvector가 내부적으로 제공하므로, 직접 구현하기보다 <b>원리를 이해하고 파라미터를 고르는 것</b>이 AI 엔지니어의 역할이에요(챕터 11).",
    ],
    points: [
      "인덱스 = <b>대량 벡터를 빠르게 찾기 위한 구조</b>",
      "<b>Flat</b>(정확) · <b>IVF</b>(군집) · <b>HNSW</b>(그래프) · <b>PQ</b>(압축)",
      "HNSW가 <b>가장 널리 쓰임</b>, 메모리 많이 사용",
      "항상 <b>속도 ↔ recall ↔ 메모리</b> 트레이드오프",
      "갱신·삭제·<b>재색인</b> 운영 계획 필요",
    ],
    practice: [
      { tag: "Django", text: "pgvector에서 문서 수가 늘어 검색이 느려지면 마이그레이션으로 HNSW 인덱스(vector_cosine_ops 등 거리 함수에 맞는 연산자)를 추가하세요. 인덱스와 쿼리의 거리 함수가 다르면 인덱스가 쓰이지 않아요." },
      { tag: "AWS", text: "OpenSearch의 k-NN 기능도 HNSW·IVF 같은 인덱스를 선택해 쓸 수 있어요. 인덱스 유형에 따라 메모리 요구량이 크게 달라지니 인스턴스 크기 산정 시 함께 계산하세요." },
    ],
    tables: [{
      title: "인덱스 방식 비교",
      head: ["방식", "속도", "정확도", "메모리", "비고"],
      rows: [
        ["Flat", "느림", "100%", "보통", "소규모·기준값"],
        ["IVF", "빠름", "nprobe로 조절", "보통", "분포 변화 시 재학습"],
        ["HNSW", "매우 빠름", "높음", "큼", "가장 널리 사용"],
        ["IVF+PQ", "빠름", "다소 낮음", "작음", "초대규모"],
      ],
    }],
    terms: [
      ["HNSW", "계층형 근접 그래프 기반 ANN 인덱스"],
      ["IVF", "군집으로 공간을 나눠 일부만 탐색하는 인덱스"],
      ["PQ", "벡터를 부분별로 양자화해 압축하는 기법"],
      ["recall", "근사 검색이 정확한 결과를 얼마나 찾았는지의 비율"],
      ["재색인", "인덱스를 처음부터 다시 만드는 것"],
    ],
  },
];
