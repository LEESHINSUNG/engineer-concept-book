/* 챕터 9. SES */
window.BOOK.chapters.find((c) => c.id === "ch9").concepts = [
  /* ---------- 9-1 SES ---------- */
  {
    id: "ses", file: "ch9/01-ses.html",
    title: "Amazon SES",
    summary: "SES는 앱에서 회원 가입 확인·비밀번호 재설정·알림·마케팅 메일을 대량으로 보내는 관리형 이메일 발송 서비스다",
    analogy: {
      icon: "📮", title: "대형 우편 발송 대행사",
      text: [
        "직접 우체국을 차리지 않고 <b>발송 대행사</b>에 맡기면, 대량 발송·반송 처리·발송 기록을 대신 관리해 줘요.",
        "대신 대행사는 <b>보내는 사람이 진짜인지</b>, <b>스팸을 보내지 않는지</b>를 꼼꼼히 확인해요. 평판이 나빠지면 모두의 편지가 스팸함으로 가니까요.",
      ],
    },
    scene: {
      nodes: [
        { id: "app", kind: "box", label: "앱 (Django · Lambda)", x: 30, y: 140, w: 190, h: 56, color: "blue" },
        { id: "ses", kind: "box", label: "Amazon SES (API · SMTP)", x: 280, y: 140, w: 220, h: 56, color: "orange" },
        { id: "isp", kind: "box", label: "수신 메일 서버 (Gmail 등)", x: 560, y: 140, w: 210, h: 56, color: "green" },
        { id: "auth", kind: "box", label: "발신자 확인 · DKIM · SPF · DMARC", x: 280, y: 40, w: 300, h: 44, color: "purple", hidden: true },
        { id: "fb", kind: "box", label: "반송 · 수신 거부 · 이벤트 → SNS 등", x: 280, y: 250, w: 300, h: 44, color: "red", hidden: true },
      ],
      links: [{ from: "app", to: "ses" }, { from: "ses", to: "isp" }, { id: "lf", from: "isp", to: "fb", dashed: true, hidden: true }],
    },
    steps: [
      { title: "발송 방법", text: "앱은 <b>SES API</b>(boto3 등)나 <b>SMTP</b>로 메일을 넘겨요. 기존 메일 라이브러리는 SMTP 설정만 바꾸면 돼요.",
        do: [{ move: { path: "app ses", label: "SendEmail", color: "blue" } }] },
      { title: "전달", text: "SES가 수신 측 메일 서버로 전달해요. 재시도·대량 처리·확장은 SES가 맡아요.",
        do: [{ move: { path: "ses isp", label: "SMTP", color: "orange" } }] },
      { title: "신뢰 증명", text: "받는 쪽은 '<b>진짜 그 도메인이 보냈나</b>'를 확인해요. 발신자 확인, <b>DKIM·SPF·DMARC</b>가 받은편지함 도달의 열쇠예요.",
        do: [{ show: "auth" }, { hl: "auth" }] },
      { title: "피드백", text: "<b>반송</b>(없는 주소)과 <b>수신 거부</b>(스팸 신고)를 받아 처리해야 해요. 방치하면 계정이 정지될 수 있어요.",
        do: [{ show: "fb lf" }, { move: { path: "isp fb", label: "반송·신고", color: "red" } }] },
      { title: "이 챕터", text: "샌드박스 → 발신자 확인 → DKIM → 피드백 → 구성 세트 → 평판·전용 IP 순서로, <b>메일이 스팸함에 가지 않게</b> 운영하는 법을 다뤄요.",
        do: [{ hl: "ses" }] },
    ],
    explain: [
      "<b>Amazon SES(Simple Email Service)</b>는 클라우드 기반 이메일 발송 서비스예요. 트랜잭션 메일(회원 가입 확인, 비밀번호 재설정, 주문 확인, 알림)과 마케팅 메일(뉴스레터, 프로모션)을 대량으로 보낼 수 있고, 메일 수신(수신 규칙으로 S3 저장·Lambda 실행)도 일부 리전에서 지원해요. 발송 방법은 (1) <b>SES API</b>(SendEmail — 단순·원시 MIME·템플릿), (2) <b>SMTP 인터페이스</b>(SMTP 자격 증명으로 기존 메일 라이브러리·서버에서 사용)예요. 요금은 발송 수(1,000통 단위)와 데이터량 기준이라 대량 발송에 저렴해요.",
      "<b>왜 '운영'이 중요한가</b>: 이메일은 받는 쪽(Gmail, Outlook, 통신사)이 스팸 여부를 판단해요. 판단 근거는 (1) <b>발신 인증</b> — 그 도메인이 보낸 게 맞는지(SPF·DKIM·DMARC), (2) <b>평판</b> — 이 IP·도메인이 그동안 반송·스팸 신고가 많았는지, (3) <b>콘텐츠와 수신자 반응</b>이에요. SES는 많은 고객이 IP를 공유하므로 AWS도 각 계정의 반송률·불만률을 엄격히 감시하고, 기준을 넘으면 발송을 중지시켜요.",
      "<b>이 챕터의 흐름</b>: 새 계정은 <b>샌드박스</b>에서 시작하고 발송 한도가 있어요(9-2). 보내는 주소·도메인을 <b>확인</b>하고(9-3), <b>DKIM·SPF·DMARC</b>로 인증을 갖추고(9-4), <b>반송·불만 피드백</b>을 처리하고(9-5), <b>구성 세트</b>로 이벤트를 추적하며(9-6), <b>평판</b>을 관리하고 필요하면 <b>전용 IP</b>를 써요(9-7). 대형 메일 사업자들이 대량 발신자에게 SPF·DKIM·DMARC와 간편 수신 거부를 요구하는 추세라 이 내용들은 사실상 필수예요.",
    ],
    points: [
      "SES = 관리형 <b>이메일 발송</b> (트랜잭션·마케팅)",
      "발송: <b>API</b> 또는 <b>SMTP</b>",
      "도달률 = <b>인증(DKIM·SPF·DMARC) + 평판 + 콘텐츠</b>",
      "<b>반송·불만</b> 처리 안 하면 계정 정지 위험",
      "샌드박스 → 확인 → 인증 → 피드백 → 추적 → 평판",
    ],
    practice: [
      { tag: "Django", text: "django-ses 패키지로 EMAIL_BACKEND = 'django_ses.SESBackend'와 AWS_SES_REGION_NAME을 설정하면 send_mail()이 SES API로 발송돼요. 자격 증명은 EC2·ECS의 IAM 역할에 ses:SendEmail 권한을 주면 되고, SMTP 방식보다 설정이 단순해요." },
      { tag: "실무", text: "트랜잭션 메일(비밀번호 재설정)과 마케팅 메일을 같은 도메인·같은 설정으로 보내면 마케팅 메일의 스팸 신고가 중요한 트랜잭션 메일 도달률까지 떨어뜨려요. 서브도메인(mail.example.com / news.example.com)과 구성 세트를 나누세요." },
    ],
    tables: [{
      title: "SES 발송 방법",
      head: ["방법", "특징", "적합"],
      rows: [
        ["SES API (SDK)", "IAM 역할로 인증, 템플릿·대량 발송", "AWS에서 동작하는 앱"],
        ["SMTP 인터페이스", "SMTP 자격 증명, 기존 라이브러리 그대로", "레거시 시스템·메일 서버"],
        ["템플릿 발송", "변수 치환 템플릿을 SES에 저장", "대량 개인화 메일"],
      ],
    }],
    terms: [
      ["SES", "AWS의 관리형 이메일 발송·수신 서비스"],
      ["트랜잭션 메일", "사용자 행동에 따라 자동으로 보내는 메일"],
      ["도달률", "보낸 메일이 받은편지함에 도착하는 비율"],
      ["SMTP 자격 증명", "SES SMTP 엔드포인트용 사용자 이름·비밀번호"],
    ],
  },

  /* ---------- 9-2 샌드박스와 발송 한도 ---------- */
  {
    id: "sandbox-limits", file: "ch9/02-sandbox-limits.html",
    title: "샌드박스와 발송 한도",
    summary: "새 SES 계정은 리전마다 샌드박스에서 시작해 확인된 주소로만 소량 발송할 수 있다. 프로덕션 액세스를 받은 뒤에도 일일 한도와 초당 발송률이 있다",
    analogy: {
      icon: "🚗", title: "임시 면허와 정식 면허",
      text: [
        "<b>임시 면허(샌드박스)</b>로는 연습장(확인된 주소)에서만 조금 운전할 수 있어요.",
        "<b>정식 면허(프로덕션 액세스)</b>를 받아도 처음엔 <b>속도·주행 거리 제한</b>이 있고, 무사고 기록이 쌓이면 한도가 올라가요.",
      ],
    },
    scene: {
      nodes: [
        { id: "sb", kind: "zone", label: "샌드박스 (리전별, 새 계정 기본)", x: 30, y: 20, w: 340, h: 200, color: "red" },
        { id: "s1", kind: "box", label: "확인된 주소·도메인으로만 발송", x: 50, y: 60, w: 300, h: 40, color: "red" },
        { id: "s2", kind: "box", label: "하루 200통 · 초당 1통", x: 50, y: 115, w: 300, h: 40, color: "red" },
        { id: "s3", kind: "box", label: "메일박스 시뮬레이터로 테스트", x: 50, y: 165, w: 300, h: 40, color: "red" },
        { id: "req", kind: "box", label: "프로덕션 액세스 요청 (용도 설명)", x: 420, y: 60, w: 350, h: 50, color: "purple" },
        { id: "prod", kind: "zone", label: "프로덕션", x: 420, y: 140, w: 350, h: 190, color: "green" },
        { id: "q1", kind: "box", label: "24시간 발송 할당량", x: 440, y: 180, w: 310, h: 40, color: "green" },
        { id: "q2", kind: "box", label: "최대 발송률 (초당)", x: 440, y: 230, w: 310, h: 40, color: "green" },
        { id: "q3", kind: "box", label: "초과 시 스로틀 오류 · 증설 요청", x: 440, y: 280, w: 310, h: 40, color: "orange", hidden: true },
      ],
      links: [{ from: "sb", to: "req" }, { from: "req", to: "prod" }],
    },
    steps: [
      { title: "샌드박스", text: "새 계정은 <b>리전마다</b> 샌드박스 상태예요. <b>확인된</b> 이메일 주소·도메인으로만 보낼 수 있어요.",
        do: [{ hl: "sb s1" }] },
      { title: "작은 한도", text: "샌드박스에서는 <b>하루 200통, 초당 1통</b>까지 보낼 수 있어요. 개발·테스트용이에요.",
        do: [{ hl: "s2" }] },
      { title: "테스트", text: "<b>메일박스 시뮬레이터</b> 주소(success@·bounce@·complaint@simulator.amazonses.com)로 반송·불만 처리를 실제 평판 영향 없이 테스트해요.",
        do: [{ hl: "s3" }] },
      { title: "프로덕션 액세스", text: "콘솔에서 <b>용도·수신자 확보 방법·반송 처리 계획</b>을 설명해 요청해요. 승인되면 아무 주소로나 보낼 수 있어요.",
        do: [{ move: { path: "req prod", label: "승인", color: "purple" } }] },
      { title: "발송 할당량", text: "프로덕션에도 <b>24시간 할당량</b>과 <b>최대 초당 발송률</b>이 있어요. 넘으면 스로틀 오류가 나니 재시도·큐를 두고, 필요하면 증설을 요청해요.",
        do: [{ show: "q3" }, { hl: "q1 q2 q3" }] },
    ],
    explain: [
      "<b>샌드박스</b>는 스팸·남용을 막기 위해 새 SES 계정에 적용되는 제한 상태예요. <b>리전 단위</b>로 적용되므로 도쿄 리전에서 프로덕션 액세스를 받아도 다른 리전은 여전히 샌드박스예요. 샌드박스에서는 (1) <b>확인된 자격 증명</b>(이메일 주소·도메인)으로만 보낼 수 있고(받는 사람도 확인돼 있어야 함), (2) 24시간 동안 최대 200통, (3) 초당 최대 1통으로 제한돼요. 메일박스 시뮬레이터 주소로는 확인 없이 보낼 수 있어 반송·불만·수신 거부 처리 로직을 안전하게 테스트할 수 있어요.",
      "<b>프로덕션 액세스 요청</b>: 콘솔(또는 지원 케이스)에서 메일 유형(트랜잭션·마케팅), 웹사이트 URL, 수신자 목록을 어떻게 모았는지(옵트인), 반송·불만을 어떻게 처리할지, 수신 거부 방법, 예상 발송량을 구체적으로 적어야 승인 가능성이 높아요. 승인 후에는 확인되지 않은 수신자에게도 보낼 수 있지만, <b>보내는 주소(발신자)는 여전히 확인된 자격 증명</b>이어야 해요.",
      "<b>발송 할당량</b>: 프로덕션 계정에도 (1) <b>24시간 발송 할당량</b>(지난 24시간 동안 보낼 수 있는 최대 수신자 수)과 (2) <b>최대 발송률</b>(초당 수신자 수)이 있어요. 수신자 기준이라 한 메일에 받는 사람이 5명이면 5로 계산돼요. 초과하면 Throttling·'Maximum sending rate exceeded' 오류가 나므로, 대량 발송은 SQS 큐와 일정 속도의 워커로 보내고 지수 백오프로 재시도해요. 평판이 좋고 사용량이 꾸준히 늘면 한도가 자동으로 오르기도 하고, Service Quotas나 지원 요청으로 증설할 수 있어요. 현재 할당량은 GetAccount API·콘솔에서 확인해요.",
    ],
    points: [
      "새 계정 = <b>리전별 샌드박스</b>",
      "샌드박스: <b>확인된 주소만 · 하루 200통 · 초당 1통</b>",
      "<b>메일박스 시뮬레이터</b>로 반송·불만 테스트",
      "<b>프로덕션 액세스</b>: 용도·옵트인·반송 처리 설명",
      "<b>24시간 할당량 + 초당 발송률</b>, 큐·재시도",
    ],
    practice: [
      { tag: "Django", text: "회원 가입이 몰릴 때 send_mail()을 요청 안에서 바로 호출하면 발송률 초과 오류가 사용자 화면 오류로 이어져요. Celery 작업으로 넘기고 rate_limit(예: '10/s')과 재시도를 설정하면 SES 한도 안에서 안정적으로 보내져요." },
      { tag: "실무", text: "프로덕션 액세스 요청서가 반려되는 가장 흔한 이유는 '수신자 확보 방법'과 '반송 처리 방법' 설명이 모호한 경우예요. '회원 가입 시 이메일 인증을 거친 사용자에게만 발송, 반송·불만은 SNS로 받아 자동으로 발송 제외'처럼 구체적으로 쓰세요." },
    ],
    tables: [{
      title: "샌드박스 vs 프로덕션",
      head: ["", "샌드박스", "프로덕션"],
      rows: [
        ["수신자", "확인된 주소만 (+시뮬레이터)", "누구나"],
        ["발신자", "확인된 자격 증명", "확인된 자격 증명"],
        ["24시간 한도", "200통", "계정별 할당량 (증설 가능)"],
        ["초당 발송률", "1통", "계정별 발송률"],
        ["적용 범위", "리전별", "리전별"],
      ],
    }],
    terms: [
      ["샌드박스", "새 SES 계정의 제한된 발송 상태"],
      ["프로덕션 액세스", "샌드박스를 벗어나 누구에게나 발송할 수 있는 상태"],
      ["발송 할당량", "24시간 동안 보낼 수 있는 최대 수신자 수"],
      ["최대 발송률", "초당 보낼 수 있는 최대 수신자 수"],
      ["메일박스 시뮬레이터", "반송·불만 등을 시험하는 SES 테스트 주소"],
    ],
  },

  /* ---------- 9-3 자격 증명 확인 ---------- */
  {
    id: "identity", file: "ch9/03-identity.html",
    title: "자격 증명(발신자) 확인",
    summary: "SES로 보내려면 발신 이메일 주소나 도메인이 내 것임을 증명해야 한다. 도메인 확인은 DNS 레코드로 하며, 사용자 지정 MAIL FROM으로 SPF 정렬까지 맞춘다",
    analogy: {
      icon: "🪪", title: "명의 확인",
      text: [
        "택배 대행사에 '<b>○○회사 이름으로</b> 보내 주세요'라고 하려면 그 회사 사람이라는 <b>증명</b>이 필요해요.",
        "주소 하나만 증명하려면 <b>그 메일함으로 온 확인 링크</b>를 누르고, 회사 전체(도메인)를 증명하려면 <b>회사 건물(DNS)에 표지판</b>을 걸어요.",
      ],
    },
    scene: {
      nodes: [
        { id: "em", kind: "box", label: "이메일 주소 확인: 링크 클릭", x: 30, y: 40, w: 300, h: 50, color: "blue" },
        { id: "dom", kind: "box", label: "도메인 확인: example.com", x: 30, y: 140, w: 300, h: 50, color: "green" },
        { id: "dns", kind: "box", label: "DNS에 DKIM CNAME 3개 추가", x: 400, y: 140, w: 370, h: 50, color: "purple" },
        { id: "ok", kind: "box", label: "확인 완료 → @example.com 모두 발신 가능", x: 400, y: 220, w: 370, h: 44, color: "green", hidden: true },
        { id: "mf", kind: "box", label: "사용자 지정 MAIL FROM: bounce.example.com (MX · SPF)", x: 30, y: 290, w: 740, h: 44, color: "orange", hidden: true },
      ],
      links: [{ from: "dom", to: "dns" }, { id: "lo", from: "dns", to: "ok", hidden: true }],
    },
    steps: [
      { title: "자격 증명", text: "SES에서 보내는 사람을 <b>자격 증명(identity)</b>이라 불러요. <b>이메일 주소</b> 또는 <b>도메인</b> 단위예요.",
        do: [{ hl: "em dom" }] },
      { title: "이메일 주소", text: "주소를 등록하면 그 주소로 <b>확인 메일</b>이 오고, 링크를 누르면 그 주소 하나만 발신할 수 있어요. 테스트에 편해요.",
        do: [{ hl: "em" }] },
      { title: "도메인", text: "도메인을 등록하면 SES가 준 <b>DKIM CNAME 레코드</b>를 DNS에 넣어 소유를 증명해요. Route 53이면 버튼 한 번으로 추가돼요.",
        do: [{ move: { path: "dom dns", label: "레코드 추가", color: "purple" } }] },
      { title: "확인 완료", text: "확인되면 그 도메인의 <b>어떤 주소로든</b> 보낼 수 있어요(noreply@, support@). 운영에서는 도메인 확인이 기본이에요.",
        do: [{ show: "ok lo" }, { hl: "ok" }] },
      { title: "MAIL FROM", text: "반송이 돌아오는 주소(MAIL FROM)를 <b>내 서브도메인</b>으로 바꾸고 MX·SPF 레코드를 넣으면 <b>SPF가 내 도메인과 정렬</b>돼 DMARC 통과에 유리해요.",
        do: [{ show: "mf" }, { hl: "mf" }] },
    ],
    explain: [
      "<b>자격 증명(Verified Identity)</b>은 SES에서 메일을 보낼 수 있는 발신자로, 소유가 확인된 <b>이메일 주소</b> 또는 <b>도메인</b>이에요. 리전별로 확인해요. (1) <b>이메일 주소 자격 증명</b> — 등록하면 그 주소로 확인 링크가 담긴 메일이 오고, 클릭하면 그 주소 하나로만 보낼 수 있어요(샌드박스의 수신자 확인에도 써요). (2) <b>도메인 자격 증명</b> — 도메인의 DNS에 SES가 제시한 레코드를 추가해 소유를 증명하면 그 도메인과 하위 주소 전부로 보낼 수 있어요. 현재 SES v2에서는 도메인 확인이 <b>DKIM 레코드</b>(9-4)로 이뤄져서, 확인과 서명 설정이 한 번에 돼요.",
      "<b>Route 53과의 연동</b>: 도메인을 Route 53에서 관리한다면 SES 콘솔에서 'Route 53에 레코드 게시'로 자동 추가돼요. 다른 DNS 업체라면 표시된 CNAME 레코드를 직접 추가하고, 전파 후 SES가 주기적으로 확인해 상태가 'Verified'로 바뀌어요(최대 72시간까지 재확인). 레코드를 지우면 확인과 DKIM 서명이 실패하니 DNS 정리 시 주의해요.",
      "<b>사용자 지정 MAIL FROM 도메인</b>: 메일에는 사용자가 보는 'From' 주소와, 반송이 돌아오는 봉투 발신자 'MAIL FROM(Return-Path)'이 따로 있어요. 기본값은 amazonses.com 하위 도메인이라 SPF 검사는 통과하지만 <b>내 도메인과 정렬(alignment)되지 않아</b> DMARC가 SPF 측면에서는 실패해요. bounce.example.com 같은 서브도메인을 MAIL FROM으로 지정하고 <b>MX 레코드</b>(SES 피드백 엔드포인트)와 <b>SPF TXT 레코드</b>(v=spf1 include:amazonses.com ~all)를 추가하면 SPF·DKIM 모두 내 도메인으로 정렬돼 도달률과 신뢰도가 올라가요.",
    ],
    points: [
      "자격 증명 = <b>이메일 주소</b> 또는 <b>도메인</b> (리전별)",
      "주소: <b>확인 링크</b> / 도메인: <b>DNS 레코드</b>",
      "도메인 확인은 <b>DKIM CNAME</b>으로 (Route 53 자동)",
      "운영은 <b>도메인 확인</b>이 기본",
      "<b>사용자 지정 MAIL FROM</b> + MX·SPF → SPF 정렬",
    ],
    practice: [
      { tag: "Django", text: "DEFAULT_FROM_EMAIL = 'noreply@mail.example.com'처럼 확인된 도메인의 주소를 쓰세요. 확인되지 않은 주소(예: 개인 gmail)를 From에 넣으면 SES가 'Email address is not verified' 오류로 거부해요." },
      { tag: "AWS", text: "도메인 자격 증명을 만들 때 '사용자 지정 MAIL FROM 도메인'을 함께 설정하고, MX 레코드 실패 시 동작을 'Use default MAIL FROM'으로 두면 DNS 문제가 생겨도 발송은 계속돼요. 설정 후 받은 메일의 헤더에서 spf=pass, dkim=pass, dmarc=pass를 확인하세요." },
    ],
    tables: [{
      title: "자격 증명 비교",
      head: ["", "이메일 주소", "도메인"],
      rows: [
        ["확인 방법", "확인 링크 클릭", "DNS 레코드 (DKIM CNAME)"],
        ["발신 범위", "그 주소 하나", "도메인의 모든 주소"],
        ["DKIM 서명", "도메인 설정에 따름", "Easy DKIM 자동"],
        ["용도", "테스트 · 개인", "운영 서비스"],
      ],
    }],
    terms: [
      ["자격 증명(Identity)", "SES에서 발신이 허용된 확인된 주소·도메인"],
      ["MAIL FROM", "반송이 돌아오는 봉투 발신자 주소"],
      ["SPF 정렬", "SPF가 검사한 도메인이 From 도메인과 일치하는 것"],
      ["Return-Path", "메일 헤더에 기록되는 봉투 발신자"],
    ],
  },

  /* ---------- 9-4 DKIM ---------- */
  {
    id: "dkim", file: "ch9/04-dkim.html",
    title: "DKIM 설정 (+ SPF · DMARC)",
    summary: "DKIM은 메일에 도메인의 전자 서명을 붙여 위조·변조를 막는다. SPF·DMARC와 함께 갖춰야 받은편지함에 안정적으로 도착한다",
    analogy: {
      icon: "🔏", title: "회사 직인과 등록 명부",
      text: [
        "<b>DKIM</b>은 공문서에 찍는 <b>회사 직인</b>이에요. 받는 쪽은 공개된 직인 견본(DNS의 공개키)과 대조해 진짜인지, 중간에 고쳐지지 않았는지 확인해요.",
        "<b>SPF</b>는 '우리 편지는 이 우체국들에서만 보낸다'는 <b>등록 명부</b>, <b>DMARC</b>는 '검사에 실패한 편지는 이렇게 처리하라'는 <b>회사 방침</b>이에요.",
      ],
    },
    scene: {
      nodes: [
        { id: "ses", kind: "box", label: "SES: 개인키로 메일 서명", x: 30, y: 50, w: 230, h: 50, color: "orange" },
        { id: "mail", kind: "box", label: "메일 헤더 DKIM-Signature: d=example.com", x: 300, y: 50, w: 300, h: 50, color: "blue" },
        { id: "isp", kind: "box", label: "수신 서버 검증", x: 640, y: 50, w: 130, h: 50, color: "green" },
        { id: "dns", kind: "zone", label: "DNS (example.com)", x: 30, y: 150, w: 740, h: 180, color: "purple" },
        { id: "d1", kind: "box", label: "DKIM: …_domainkey CNAME ×3 (공개키)", x: 50, y: 190, w: 340, h: 40, color: "purple" },
        { id: "d2", kind: "box", label: "SPF: v=spf1 include:amazonses.com", x: 410, y: 190, w: 340, h: 40, color: "purple", hidden: true },
        { id: "d3", kind: "box", label: "DMARC: _dmarc TXT p=none → quarantine → reject", x: 50, y: 260, w: 700, h: 40, color: "red", hidden: true },
      ],
      links: [{ from: "ses", to: "mail" }, { from: "mail", to: "isp" }, { id: "lk", from: "isp", to: "d1", dashed: true }],
    },
    steps: [
      { title: "서명", text: "SES가 메일 헤더와 본문으로 만든 해시에 <b>개인키로 서명</b>해 DKIM-Signature 헤더를 붙여요.",
        do: [{ move: { path: "ses mail", label: "서명", color: "orange" } }] },
      { title: "검증", text: "수신 서버는 헤더의 도메인·셀렉터로 <b>DNS에서 공개키</b>를 찾아 서명을 검증해요. 통과하면 위조·변조가 없다는 뜻이에요.",
        do: [{ move: { path: "mail isp d1", label: "공개키 조회", color: "green" } }] },
      { title: "Easy DKIM", text: "SES가 키를 만들고 관리해요. 우리는 <b>CNAME 레코드 3개</b>만 DNS에 넣으면 되고, 키 교체도 자동이에요. 직접 키를 쓰는 BYODKIM도 있어요.",
        do: [{ hl: "d1" }] },
      { title: "SPF", text: "<b>SPF</b>는 '이 도메인 메일은 이 서버들만 보낸다'는 목록이에요. MAIL FROM 도메인에 include:amazonses.com을 넣어요.",
        do: [{ show: "d2" }, { hl: "d2" }] },
      { title: "DMARC", text: "<b>DMARC</b>는 SPF·DKIM이 <b>From 도메인과 정렬</b>돼 통과했는지 보고, 실패 시 처리 방침과 보고서 수신처를 정해요. p=none으로 시작해 점차 강화해요.",
        do: [{ show: "d3" }, { hl: "d3" }] },
    ],
    explain: [
      "<b>DKIM(DomainKeys Identified Mail)</b>은 발신 도메인이 메일에 <b>전자 서명</b>을 붙이고, 수신 측이 DNS에 게시된 <b>공개키</b>로 검증하는 이메일 인증 방식이에요. 서명은 DKIM-Signature 헤더에 담기고(d=도메인, s=셀렉터), 수신 서버는 셀렉터._domainkey.도메인의 DNS 레코드에서 공개키를 가져와 검증해요. 통과하면 (1) 그 도메인이 보낸 메일이고 (2) 전송 중 내용이 바뀌지 않았다는 뜻이에요.",
      "<b>SES의 DKIM 설정</b>: (1) <b>Easy DKIM</b>(권장) — SES가 키 쌍(기본 2048비트)을 생성·관리하고 정기적으로 교체하며, 우리는 SES가 제시한 <b>CNAME 레코드 3개</b>를 DNS에 추가하기만 하면 돼요. 이 레코드가 도메인 확인도 겸해요. (2) <b>BYODKIM</b> — 직접 만든 키 쌍을 등록하고 공개키를 TXT 레코드로 게시(키를 직접 통제해야 할 때). 도메인 자격 증명에 DKIM이 설정되면 그 도메인의 모든 발송 메일에 자동으로 서명돼요.",
      "<b>SPF와 DMARC까지</b>: (1) <b>SPF</b> — 봉투 발신자(MAIL FROM) 도메인의 TXT 레코드에 허가된 발송 서버 목록을 게시. SES는 사용자 지정 MAIL FROM 도메인에 v=spf1 include:amazonses.com ~all을 둬요. (2) <b>DMARC</b> — _dmarc.example.com TXT 레코드로 정책(p=none·quarantine·reject)과 집계 보고서 수신 주소(rua)를 지정. DMARC는 SPF 또는 DKIM 중 하나가 <b>From 도메인과 정렬</b>돼 통과해야 성공으로 봐요. 처음엔 p=none으로 보고서를 받아 문제를 확인하고 quarantine → reject로 단계적으로 강화해요. 대형 메일 사업자들이 대량 발신자에게 이 세 가지를 요구하고 있어 사실상 필수예요.",
    ],
    points: [
      "<b>DKIM</b>: 개인키 서명 + DNS 공개키 검증 → 위조·변조 방지",
      "<b>Easy DKIM</b>: CNAME 3개, 키 관리·교체 자동",
      "<b>SPF</b>: 허가된 발송 서버 목록 (MAIL FROM 도메인)",
      "<b>DMARC</b>: 정렬된 SPF·DKIM 확인 + 실패 정책·보고서",
      "DMARC는 <b>p=none → quarantine → reject</b> 단계적으로",
    ],
    practice: [
      { tag: "AWS", text: "SES 도메인 설정을 마쳤다면 Gmail로 테스트 메일을 보내 '원본 보기'에서 SPF·DKIM·DMARC가 모두 PASS인지 확인하세요. DKIM은 PASS인데 DMARC가 FAIL이라면 From 도메인과 서명 도메인이 다른(정렬 안 된) 경우가 많아요." },
      { tag: "실무", text: "DMARC를 처음 도입할 땐 'v=DMARC1; p=none; rua=mailto:dmarc@example.com'으로 몇 주 보고서를 모으세요. 사내 다른 시스템(그룹웨어, 영업 툴)이 같은 도메인으로 보내고 있는 걸 발견하는 경우가 많고, 그걸 정리한 뒤 정책을 강화해야 정상 메일이 막히지 않아요." },
    ],
    tables: [{
      title: "이메일 인증 3종",
      head: ["방식", "확인하는 것", "DNS 레코드"],
      rows: [
        ["SPF", "보낸 서버가 허가된 서버인가", "MAIL FROM 도메인 TXT"],
        ["DKIM", "서명이 유효하고 내용이 안 바뀌었나", "셀렉터._domainkey CNAME/TXT"],
        ["DMARC", "정렬된 SPF·DKIM 통과 여부 + 실패 정책", "_dmarc TXT"],
      ],
    }],
    terms: [
      ["DKIM", "도메인 전자 서명으로 메일을 인증하는 방식"],
      ["셀렉터", "DKIM 공개키 레코드를 찾기 위한 이름"],
      ["Easy DKIM", "SES가 키를 생성·관리하는 DKIM 설정 방식"],
      ["SPF", "도메인의 허가된 발송 서버 목록"],
      ["DMARC", "SPF·DKIM 결과의 정렬과 실패 처리 정책"],
    ],
  },

  /* ---------- 9-5 피드백 처리 ---------- */
  {
    id: "feedback", file: "ch9/05-feedback.html",
    title: "반송·불만 피드백 처리",
    summary: "반송(없는 주소)과 불만(스팸 신고)을 SNS·이벤트로 받아 해당 주소로 다시 보내지 않게 처리해야 평판과 계정을 지킬 수 있다",
    analogy: {
      icon: "↩️", title: "반송 우편 정리",
      text: [
        "'<b>수취인 불명</b>'으로 돌아온 편지 주소로 계속 보내면 우체국이 우리를 의심해요. '<b>이런 거 보내지 마세요</b>' 항의를 무시해도 마찬가지예요.",
        "돌아온 편지와 항의는 <b>바로 명단에서 빼는 것</b>이 대량 발송의 기본 예의예요.",
      ],
    },
    scene: {
      nodes: [
        { id: "ses", kind: "box", label: "SES 발송", x: 30, y: 60, w: 160, h: 46, color: "orange" },
        { id: "isp", kind: "box", label: "수신 서버", x: 250, y: 60, w: 160, h: 46, color: "green" },
        { id: "b", kind: "box", label: "반송: 영구(hard) · 일시(soft)", x: 470, y: 30, w: 300, h: 42, color: "red" },
        { id: "c", kind: "box", label: "불만: 사용자가 스팸 신고", x: 470, y: 90, w: 300, h: 42, color: "purple" },
        { id: "sns", kind: "box", label: "SNS 토픽 / 이벤트", x: 250, y: 180, w: 200, h: 46, color: "blue", hidden: true },
        { id: "lam", kind: "box", label: "처리: 주소를 발송 금지로", x: 500, y: 180, w: 270, h: 46, color: "green", hidden: true },
        { id: "sup", kind: "box", label: "계정 수준 억제 목록 (자동)", x: 30, y: 280, w: 360, h: 46, color: "orange", hidden: true },
        { id: "db", kind: "box", label: "앱 DB: email_status = bounced", x: 410, y: 280, w: 360, h: 46, color: "green", hidden: true },
      ],
      links: [{ from: "ses", to: "isp" }, { from: "isp", to: "b" }, { from: "isp", to: "c" }, { id: "l1", from: "isp", to: "sns", hidden: true }, { id: "l2", from: "sns", to: "lam", hidden: true }, { id: "l3", from: "lam", to: "db", hidden: true }],
    },
    steps: [
      { title: "반송", text: "<b>영구 반송</b>(존재하지 않는 주소)과 <b>일시 반송</b>(메일함 가득·서버 일시 오류)이 있어요. 영구 반송 주소는 다시 보내면 안 돼요.",
        do: [{ move: { path: "isp b", label: "550 없는 주소", color: "red" } }] },
      { title: "불만", text: "받는 사람이 <b>스팸 신고</b>를 하면 메일 사업자가 피드백 루프로 알려 줘요. 이 사람에게도 더 보내면 안 돼요.",
        do: [{ move: { path: "isp c", label: "스팸 신고", color: "purple" } }] },
      { title: "알림 받기", text: "자격 증명이나 구성 세트에서 반송·불만을 <b>SNS 토픽</b>(또는 이벤트 대상)으로 받도록 설정해요.",
        do: [{ show: "sns l1" }, { move: { path: "isp sns", label: "피드백", color: "blue" } }] },
      { title: "자동 처리", text: "SNS → SQS·Lambda가 해당 주소를 <b>앱 DB에서 발송 금지</b>로 표시해요. 회원 정보 화면에 '메일 주소 확인 필요'를 띄우기도 해요.",
        do: [{ show: "lam db l2 l3" }, { move: { path: "sns lam db", label: "발송 금지", color: "green" } }] },
      { title: "억제 목록", text: "SES의 <b>계정 수준 억제 목록</b>도 반송·불만 주소를 자동으로 막아 줘요. 그래도 앱 쪽 목록 관리가 기본이에요.",
        do: [{ show: "sup" }, { hl: "sup" }] },
    ],
    explain: [
      "<b>반송(Bounce)</b>은 메일이 배달되지 못하고 돌아오는 것으로, (1) <b>영구 반송(Hard bounce)</b> — 주소가 없거나 도메인이 없음. 다시 보내도 실패하므로 즉시 발송 대상에서 제외해야 해요. (2) <b>일시 반송(Soft bounce)</b> — 메일함 용량 초과, 수신 서버 일시 장애, 메시지 크기 초과 등. SES가 일정 시간 재시도하고, 계속 실패하면 최종 반송돼요. <b>불만(Complaint)</b>은 수신자가 메일을 스팸으로 신고한 것으로, 메일 사업자의 피드백 루프(FBL)를 통해 SES로 전달돼요. 둘 다 높으면 발신자 평판이 떨어지고 SES가 계정 발송을 일시 중지할 수 있어요(9-7).",
      "<b>알림 받는 방법</b>: (1) <b>이메일 피드백 전달</b> — 기본값, 반송·불만을 발신 주소(또는 Return-Path)로 메일로 전달(사람이 보는 용도, 자동 처리 어려움). (2) <b>SNS 알림</b> — 자격 증명별로 반송·불만·배달 알림을 SNS 토픽으로 받아 SQS·Lambda·HTTP로 자동 처리. (3) <b>구성 세트 이벤트 게시</b>(9-6) — 반송·불만·배달·열람·클릭 등을 EventBridge·Firehose·CloudWatch로 보내 분석까지. 운영에서는 SNS나 이벤트 게시로 <b>자동 처리</b>하는 게 기본이에요.",
      "<b>억제 목록</b>: SES의 <b>계정 수준 억제 목록(suppression list)</b>을 켜면 반송·불만이 발생한 주소가 자동으로 등록되고, 이후 그 주소로의 발송은 SES가 막아요(발송 시도는 반송 이벤트로 기록). 구성 세트별로 재정의할 수도 있어요. 하지만 앱 입장에서는 왜 메일이 안 가는지 알 수 없으므로, 피드백을 받아 <b>앱 DB의 사용자 상태</b>(email_bounced, unsubscribed)를 갱신하고 화면에서 이메일 재확인을 요청하는 흐름을 함께 만드는 게 좋아요. 마케팅 메일에는 원클릭 수신 거부(List-Unsubscribe 헤더)를 넣어 스팸 신고 대신 구독 해지를 선택하게 해요.",
    ],
    points: [
      "<b>영구 반송</b>: 즉시 제외 / <b>일시 반송</b>: 재시도",
      "<b>불만</b>: 스팸 신고, 피드백 루프로 전달",
      "알림: 이메일 전달 · <b>SNS</b> · <b>이벤트 게시</b>",
      "<b>SNS → SQS·Lambda → 앱 DB</b>에 발송 금지",
      "<b>계정 수준 억제 목록</b> + 원클릭 수신 거부",
    ],
    practice: [
      { tag: "Django", text: "SES 반송·불만 SNS 토픽을 SQS로 구독하고, Celery 작업이 메시지를 읽어 User.email_status를 'bounced'·'complained'로 바꾸게 하세요. 발송 함수에서는 이 상태인 사용자를 건너뛰고, 마이페이지에 이메일 재설정 안내를 보여 주면 돼요." },
      { tag: "AWS", text: "SNS 알림을 설정할 때 '원본 헤더 포함' 옵션을 켜 두면 어떤 메일(어떤 템플릿·캠페인)이 반송·불만을 만들었는지 추적할 수 있어요. 특정 템플릿의 불만이 높다면 내용이나 발송 대상을 다시 점검하세요." },
    ],
    tables: [{
      title: "피드백 종류와 대응",
      head: ["종류", "원인", "대응"],
      rows: [
        ["영구 반송", "없는 주소·도메인", "즉시 발송 제외"],
        ["일시 반송", "메일함 초과·일시 장애", "재시도 후 반복 시 제외"],
        ["불만", "스팸 신고", "즉시 발송 제외·원인 분석"],
        ["배달", "정상 도착", "기록 (선택)"],
      ],
    }],
    terms: [
      ["영구 반송", "주소가 없어 영구적으로 배달 불가능한 반송"],
      ["일시 반송", "일시적 원인으로 배달되지 않은 반송"],
      ["불만(Complaint)", "수신자의 스팸 신고"],
      ["피드백 루프", "메일 사업자가 스팸 신고를 발신자에게 알리는 체계"],
      ["억제 목록", "발송을 자동으로 막는 주소 목록"],
    ],
  },

  /* ---------- 9-6 구성 세트 ---------- */
  {
    id: "config-sets", file: "ch9/06-config-sets.html",
    title: "구성 세트 (Configuration Sets)",
    summary: "구성 세트는 메일에 적용할 규칙 묶음이다. 발송·배달·반송·열람·클릭 이벤트를 어디로 보낼지, 어떤 IP 풀을 쓸지 정한다",
    analogy: {
      icon: "📦", title: "택배 서비스 옵션",
      text: [
        "택배를 보낼 때 '<b>배송 추적 문자 받기</b>', '<b>특급 차량 사용</b>' 같은 옵션 묶음을 고르듯,",
        "메일마다 <b>구성 세트</b>를 지정하면 그 메일의 추적 이벤트를 어디로 보낼지, 어떤 발송 IP를 쓸지가 정해져요.",
      ],
    },
    scene: {
      nodes: [
        { id: "mail", kind: "box", label: "구성 세트 이름 지정", x: 30, y: 140, w: 240, h: 56, color: "blue" },
        { id: "cs", kind: "zone", label: "구성 세트 transactional", x: 310, y: 20, w: 230, h: 320, color: "purple" },
        { id: "ev", kind: "box", label: "이벤트 대상", x: 330, y: 60, w: 190, h: 42, color: "purple" },
        { id: "tr", kind: "box", label: "열람·클릭 추적 도메인", x: 330, y: 120, w: 190, h: 42, color: "green" },
        { id: "ip", kind: "box", label: "전용 IP 풀 지정", x: 330, y: 180, w: 190, h: 42, color: "orange" },
        { id: "rep", kind: "box", label: "평판 지표 · 억제 설정", x: 330, y: 240, w: 190, h: 42, color: "red" },
        { id: "d1", kind: "box", label: "CloudWatch 지표", x: 590, y: 30, w: 180, h: 40, color: "blue" },
        { id: "d2", kind: "box", label: "EventBridge · SNS", x: 590, y: 85, w: 180, h: 40, color: "blue" },
        { id: "d3", kind: "box", label: "Firehose → S3 분석", x: 590, y: 140, w: 180, h: 40, color: "blue" },
      ],
      links: [{ from: "mail", to: "cs" }, { from: "ev", to: "d1" }, { from: "ev", to: "d2" }, { from: "ev", to: "d3" }],
    },
    steps: [
      { title: "적용 방법", text: "발송 API에 <b>ConfigurationSetName</b>을 넣거나(SMTP는 헤더), 자격 증명에 기본 구성 세트를 지정해요.",
        do: [{ move: { path: "mail cs", label: "적용", color: "blue" } }] },
      { title: "이벤트 대상", text: "<b>발송·배달·반송·불만·거부·열람·클릭·배달 지연·구독</b> 이벤트를 골라 CloudWatch·EventBridge·SNS·Firehose로 보내요.",
        do: [{ hl: "ev" }, { move: [{ path: "ev d1", label: "지표", color: "blue" }, { path: "ev d3", label: "로그", color: "blue", delay: 300 }] }] },
      { title: "열람·클릭 추적", text: "열람은 투명 이미지, 클릭은 링크 리디렉션으로 추적해요. <b>사용자 지정 추적 도메인</b>(HTTPS)을 쓰면 링크 신뢰도가 올라가요.",
        do: [{ hl: "tr" }] },
      { title: "IP 풀", text: "구성 세트마다 <b>전용 IP 풀</b>을 지정해 트랜잭션·마케팅 메일의 발송 IP를 분리할 수 있어요(9-7).",
        do: [{ hl: "ip" }] },
      { title: "평판·억제", text: "구성 세트 단위로 <b>평판 지표</b>를 보고, 계정 억제 목록 설정을 재정의하거나 발송을 일시 중지할 수 있어요.",
        do: [{ hl: "rep" }] },
    ],
    explain: [
      "<b>구성 세트(Configuration Set)</b>는 SES로 보내는 메일에 적용하는 규칙의 모음이에요. 발송할 때 API 파라미터(ConfigurationSetName)나 SMTP 헤더(X-SES-CONFIGURATION-SET)로 지정하고, 도메인 자격 증명에 <b>기본 구성 세트</b>를 지정해 두면 따로 지정하지 않은 메일에도 적용돼요. 트랜잭션용·마케팅용·서비스별로 나눠 만드는 게 일반적이에요.",
      "<b>이벤트 게시(Event Destinations)</b>: 추적할 이벤트 유형 — Send(SES가 수락), Delivery(수신 서버 도착), Bounce, Complaint, Reject(바이러스 등으로 SES가 거부), Open, Click, Rendering Failure(템플릿 오류), DeliveryDelay(일시 지연), Subscription(수신 거부 관련) — 을 골라 대상으로 보내요. 대상은 (1) <b>CloudWatch</b> — 메시지 태그 차원별 지표로 대시보드·경보, (2) <b>Amazon EventBridge</b>·<b>SNS</b> — 실시간 처리, (3) <b>Kinesis Data Firehose</b> — S3·데이터 웨어하우스로 저장해 분석이에요. 메일에 <b>메시지 태그</b>(campaign=welcome)를 붙이면 지표와 이벤트를 태그별로 나눠 볼 수 있어요.",
      "<b>그 밖의 설정</b>: (1) <b>열람·클릭 추적</b> — 열람은 1×1 투명 이미지, 클릭은 링크를 SES 추적 URL로 바꿔 기록. 사용자 지정 리디렉션 도메인(HTTPS 지원)을 설정하면 링크가 내 도메인으로 보여요. 이미지 차단·메일 앱의 프라이버시 기능 때문에 열람률은 참고 지표로만 봐요. (2) <b>전용 IP 풀</b> 지정, (3) <b>평판 지표</b> 활성화와 발송 일시 중지, (4) 억제 목록 재정의, (5) <b>TLS 필수</b>(수신 서버와 TLS로만 전달), (6) 아카이빙·VDM(Virtual Deliverability Manager) 연동. 구성 세트는 '어떤 메일이 어떤 결과를 냈는지' 보이게 하는 운영의 중심이에요.",
    ],
    points: [
      "구성 세트 = 메일에 적용하는 <b>규칙 묶음</b>",
      "적용: <b>API 파라미터 · SMTP 헤더 · 기본 구성 세트</b>",
      "이벤트: <b>발송·배달·반송·불만·열람·클릭…</b>",
      "대상: <b>CloudWatch · EventBridge · SNS · Firehose</b>",
      "<b>추적 도메인 · IP 풀 · 평판 지표 · TLS 필수</b>",
    ],
    practice: [
      { tag: "Django", text: "django-ses는 AWS_SES_CONFIGURATION_SET 설정으로 모든 메일에 구성 세트를 붙일 수 있어요. 비밀번호 재설정 메일에는 'transactional', 뉴스레터에는 'marketing'처럼 메일 종류별로 다르게 지정하려면 EmailMessage의 headers에 X-SES-CONFIGURATION-SET을 넣으세요." },
      { tag: "AWS", text: "구성 세트의 이벤트를 Firehose → S3에 저장하고 Athena로 '템플릿별 반송률·불만률'을 집계하면, 어떤 메일이 평판을 깎는지 숫자로 보여요. CloudWatch에는 반송·불만 이벤트만 지표로 보내 경보를 거세요." },
    ],
    tables: [{
      title: "이벤트 대상 비교",
      head: ["대상", "강점", "용도"],
      rows: [
        ["CloudWatch", "지표·경보", "반송률·불만률 감시"],
        ["EventBridge", "규칙 기반 라우팅", "다른 서비스와 연동"],
        ["SNS", "간단한 알림·구독", "자동 처리 (SQS·Lambda)"],
        ["Firehose", "대량 저장", "S3·분석 (Athena)"],
      ],
    }],
    terms: [
      ["구성 세트", "메일에 적용하는 이벤트·IP 풀·추적 규칙 묶음"],
      ["이벤트 대상", "SES 이벤트를 보낼 AWS 서비스"],
      ["메시지 태그", "메일을 분류해 지표·이벤트를 나누는 이름=값"],
      ["추적 도메인", "열람·클릭 추적 링크에 쓰는 사용자 도메인"],
    ],
  },

  /* ---------- 9-7 발신자 평판과 전용 IP ---------- */
  {
    id: "reputation", file: "ch9/07-reputation.html",
    title: "발신자 평판과 전용 IP",
    summary: "반송률·불만률이 높으면 평판이 떨어져 스팸함으로 가거나 계정이 중지된다. 발송량이 많으면 전용 IP로 평판을 독립적으로 관리할 수 있다",
    analogy: {
      icon: "⭐", title: "배달 기사의 평점",
      text: [
        "배달 기사 평점이 낮으면 배달 앱이 <b>주문을 덜 주거나 정지</b>시켜요. 평점은 쌓기 어렵고 깎이긴 쉬워요.",
        "<b>공유 IP</b>는 여러 기사가 한 평점을 같이 쓰는 것, <b>전용 IP</b>는 내 평점만 따로 갖는 거예요. 새 기사는 처음에 <b>조금씩 배달하며</b> 평점을 쌓아요(워밍업).",
      ],
    },
    scene: {
      nodes: [
        { id: "br", kind: "box", label: "반송률: 낮게 유지 (5% 넘으면 검토)", x: 30, y: 30, w: 360, h: 44, color: "red" },
        { id: "cr", kind: "box", label: "불만률: 아주 낮게 (0.1% 넘으면 검토)", x: 30, y: 90, w: 360, h: 44, color: "purple" },
        { id: "st", kind: "box", label: "정상 → 검토 중 → 발송 일시 중지", x: 30, y: 150, w: 360, h: 44, color: "orange" },
        { id: "sh", kind: "box", label: "공유 IP 풀 (기본)", x: 450, y: 30, w: 320, h: 44, color: "blue" },
        { id: "dip", kind: "box", label: "전용 IP: 표준(수동·자동 워밍업)", x: 450, y: 110, w: 320, h: 44, color: "green", hidden: true },
        { id: "mip", kind: "box", label: "관리형 전용 IP: SES가 자동 관리", x: 450, y: 170, w: 320, h: 44, color: "green", hidden: true },
        { id: "warm", kind: "box", label: "워밍업: 발송량을 몇 주에 걸쳐 점진 증가", x: 450, y: 240, w: 320, h: 50, color: "orange", hidden: true },
        { id: "good", kind: "box", label: "옵트인 · 목록 정리 · 수신 거부 쉽게 · 인증", x: 30, y: 240, w: 360, h: 50, color: "green", hidden: true },
      ],
      links: [{ from: "br", to: "st" }, { from: "cr", to: "st" }],
    },
    steps: [
      { title: "평판 지표", text: "SES는 계정의 <b>반송률</b>과 <b>불만률</b>을 계속 계산해요. 평판 대시보드에서 확인할 수 있어요.",
        do: [{ hl: "br cr" }] },
      { title: "단계적 조치", text: "기준을 넘으면 '<b>검토 중</b>'이 되고 개선 기간이 주어져요. 더 나빠지면 <b>발송이 일시 중지</b>될 수 있어요.",
        do: [{ hl: "st" }] },
      { title: "평판 지키기", text: "<b>옵트인한 사람에게만</b>, 오래된 목록 정리, 쉬운 수신 거부, 인증(DKIM·SPF·DMARC), 피드백 자동 처리가 기본이에요.",
        do: [{ show: "good" }, { hl: "good" }] },
      { title: "공유 vs 전용 IP", text: "기본은 여러 고객이 함께 쓰는 <b>공유 IP</b>예요. 발송량이 많고 꾸준하면 <b>전용 IP</b>로 내 평판을 따로 관리할 수 있어요.",
        do: [{ show: "dip mip" }, { hl: "sh dip mip" }] },
      { title: "워밍업", text: "새 IP는 평판이 없어서 <b>몇 주에 걸쳐 발송량을 늘리는 워밍업</b>이 필요해요. 관리형 전용 IP는 이를 자동으로 해 줘요.",
        do: [{ show: "warm" }, { hl: "warm" }] },
    ],
    explain: [
      "<b>발신자 평판(Sender Reputation)</b>은 메일 사업자와 SES가 발신자를 얼마나 신뢰하는지예요. SES는 계정별로 <b>반송률</b>(영구 반송 기준)과 <b>불만률</b>을 계산해 평판 대시보드에 보여 주고, 기준을 넘으면 단계적으로 조치해요. 일반적으로 알려진 기준은 반송률 약 5%·불만률 약 0.1%를 넘으면 '<b>검토 중(Under review)</b>'으로 개선 기간을 주고, 반송률 약 10%·불만률 약 0.5% 수준이면 <b>발송 일시 중지</b>가 될 수 있다는 거예요(정확한 기준은 공식 문서 확인). 실제로는 이보다 훨씬 낮게 유지하는 것이 목표예요.",
      "<b>평판 관리 습관</b>: (1) <b>옵트인</b>한 수신자에게만 보내기(구매·수집한 목록 금지), (2) 가입 시 이메일 확인(더블 옵트인), (3) 오랫동안 반응 없는 주소 정리, (4) <b>원클릭 수신 거부</b>와 명확한 발신자 정보, (5) SPF·DKIM·DMARC 갖추기, (6) 반송·불만 <b>자동 처리</b>(9-5), (7) 트랜잭션과 마케팅 분리, (8) CloudWatch 경보로 반송률·불만률 상승을 조기에 감지(Reputation.BounceRate, Reputation.ComplaintRate 지표). 구성 세트 단위로 발송을 일시 중지해 문제 있는 캠페인만 멈출 수도 있어요.",
      "<b>전용 IP</b>: 기본적으로 SES는 여러 고객이 함께 쓰는 <b>공유 IP 풀</b>로 발송하고, AWS가 이 풀의 평판을 관리해요. 발송량이 많고 꾸준한 경우 <b>전용 IP</b>를 임대해 내 평판을 독립적으로 관리할 수 있어요. (1) <b>표준 전용 IP</b> — IP를 직접 받아 수동 또는 자동 워밍업, 구성 세트로 IP 풀 지정. (2) <b>관리형 전용 IP</b> — SES가 발송량에 맞춰 IP 수를 늘리고 메일 사업자별로 워밍업을 자동 관리. 새 IP는 평판 기록이 없어서 처음부터 대량 발송하면 차단되므로 <b>몇 주에 걸쳐 점진적으로 발송량을 늘리는 워밍업</b>이 필수예요. 발송량이 적거나 들쭉날쭉하면 오히려 공유 IP가 유리해요. 전용 IP는 월 요금이 있어요.",
    ],
    points: [
      "평판 = <b>반송률 + 불만률</b> (대시보드·CloudWatch)",
      "기준 초과 → <b>검토 중 → 발송 일시 중지</b>",
      "<b>옵트인 · 목록 정리 · 쉬운 수신 거부 · 인증</b>",
      "기본은 <b>공유 IP</b>, 대량·꾸준하면 <b>전용 IP</b>",
      "새 IP는 <b>워밍업</b> 필수 (관리형은 자동)",
    ],
    practice: [
      { tag: "AWS", text: "CloudWatch에 'Reputation.BounceRate > 0.02'와 'Reputation.ComplaintRate > 0.0005' 경보를 걸어 두세요. SES가 검토 상태로 바꾸기 훨씬 전에 문제를 알 수 있어, 원인 캠페인을 멈추고 목록을 정리할 시간을 벌 수 있어요." },
      { tag: "실무", text: "오래전에 모은 회원 메일 목록으로 갑자기 대량 뉴스레터를 보내면 반송률이 크게 튀는 경우가 많아요. 먼저 최근 활동 회원에게만 보내고, 오래된 주소는 소량씩 나눠 보내며 반송된 주소를 정리한 뒤 범위를 넓히세요." },
    ],
    tables: [{
      title: "공유 IP vs 전용 IP",
      head: ["", "공유 IP (기본)", "표준 전용 IP", "관리형 전용 IP"],
      rows: [
        ["평판", "여러 고객과 공유 (AWS 관리)", "내 것만", "내 것만"],
        ["워밍업", "불필요", "수동·자동", "자동"],
        ["적합", "소·중량, 불규칙", "대량·꾸준", "대량·운영 부담 최소화"],
        ["추가 요금", "없음", "IP별 월 요금", "월 요금 + 사용량"],
      ],
    }],
    terms: [
      ["발신자 평판", "메일 사업자·SES가 발신자를 신뢰하는 정도"],
      ["반송률", "발송 대비 영구 반송 비율"],
      ["불만률", "발송 대비 스팸 신고 비율"],
      ["전용 IP", "한 고객만 쓰는 발송 IP 주소"],
      ["IP 워밍업", "새 IP의 발송량을 점진적으로 늘려 평판을 쌓는 과정"],
    ],
  },
];
