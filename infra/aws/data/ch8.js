/* 챕터 8. CloudFront */
window.BOOK.chapters.find((c) => c.id === "ch8").concepts = [
  /* ---------- 8-1 CloudFront ---------- */
  {
    id: "cloudfront", file: "ch8/01-cloudfront.html",
    title: "CloudFront: AWS의 CDN",
    summary: "CloudFront는 전 세계 엣지 로케이션에 콘텐츠를 캐시해 사용자 가까이에서 빠르게 전달하는 CDN이다. 보안·TLS·오리진 보호도 함께 맡는다",
    analogy: {
      icon: "🏬", title: "동네 편의점 물류",
      text: [
        "본사 창고(오리진)에서 매번 물건을 보내면 느려요. 인기 상품을 <b>동네 편의점(엣지)</b>에 미리 쌓아 두면 바로 살 수 있어요.",
        "편의점에 없으면 <b>지역 물류 센터</b>, 그래도 없으면 본사에서 가져와 진열해 두고 다음 손님에게 바로 줘요.",
      ],
    },
    scene: {
      nodes: [
        { id: "u1", kind: "device", icon: "🧑", label: "도쿄 사용자", x: 60, y: 70, size: 50 },
        { id: "u2", kind: "device", icon: "🧑", label: "서울 사용자", x: 60, y: 230, size: 50 },
        { id: "e1", kind: "box", label: "엣지 (도쿄)", x: 160, y: 50, w: 150, h: 44, color: "orange" },
        { id: "e2", kind: "box", label: "엣지 (서울)", x: 160, y: 210, w: 150, h: 44, color: "orange" },
        { id: "rec", kind: "box", label: "리전 엣지 캐시", x: 370, y: 130, w: 160, h: 50, color: "purple" },
        { id: "org", kind: "box", label: "오리진: S3 · ALB", x: 600, y: 130, w: 170, h: 50, color: "green" },
        { id: "hit", kind: "box", label: "캐시 적중 → 즉시 응답", x: 160, y: 120, w: 150, h: 40, color: "green", hidden: true },
        { id: "sec", kind: "box", label: "TLS · WAF · Shield · OAC로 오리진 보호", x: 370, y: 270, w: 400, h: 46, color: "red", hidden: true },
      ],
      links: [{ from: "u1", to: "e1" }, { from: "u2", to: "e2" }, { from: "e1", to: "rec" }, { from: "e2", to: "rec" }, { from: "rec", to: "org" }],
    },
    steps: [
      { title: "가까운 엣지로", text: "사용자 요청은 DNS로 <b>가장 가까운 엣지 로케이션</b>에 도착해요.",
        do: [{ move: [{ path: "u1 e1", label: "GET /app.js", color: "orange" }, { path: "u2 e2", label: "GET", color: "orange", delay: 300 }] }] },
      { title: "캐시 적중", text: "엣지에 캐시돼 있으면(<b>Hit</b>) 바로 응답해요. 오리진까지 가지 않으니 빠르고 오리진 부하도 줄어요.",
        do: [{ show: "hit" }, { hl: "hit e1" }] },
      { title: "캐시 미스", text: "없으면(<b>Miss</b>) <b>리전 엣지 캐시</b>를 거쳐 <b>오리진</b>에서 가져와 캐시에 넣고 응답해요.",
        do: [{ move: { path: "e2 rec org", label: "Miss", color: "purple" } }] },
      { title: "동적 콘텐츠도", text: "캐시하지 않는 API도 CloudFront를 거치면 AWS 백본망과 <b>유지된 연결</b>로 더 빠르고 안정적이에요.",
        do: [{ hl: "rec org" }] },
      { title: "보안", text: "<b>TLS</b>, 기본 DDoS 방어(<b>Shield Standard</b>), <b>WAF</b>, S3를 CloudFront만 읽게 하는 <b>OAC</b>로 오리진을 보호해요.",
        do: [{ show: "sec" }, { hl: "sec" }] },
    ],
    explain: [
      "<b>Amazon CloudFront</b>는 AWS의 CDN(콘텐츠 전송 네트워크)이에요. 전 세계 수백 곳의 <b>엣지 로케이션</b>과 그 뒤의 <b>리전 엣지 캐시</b>로 구성돼, 정적 파일(이미지·JS·CSS·동영상)과 동적 콘텐츠(API·HTML)를 사용자 가까이에서 전달해요. 요청은 가장 가까운 엣지로 라우팅되고, 캐시에 있으면 바로 응답(Hit), 없으면 리전 캐시 → <b>오리진</b>(S3, ALB, EC2, API Gateway, 외부 HTTP 서버) 순으로 가져와 캐시해요(Miss).",
      "<b>장점</b>: (1) <b>지연 감소</b> — 물리적으로 가까운 곳에서 응답, (2) <b>오리진 부하·비용 감소</b> — 같은 콘텐츠는 오리진에 한 번만 요청, AWS 오리진에서 CloudFront로 가는 전송은 무료라 S3에서 직접 내보내는 것보다 비용이 낮아지는 경우가 많아요, (3) <b>동적 가속</b> — 캐시하지 않아도 엣지에서 TLS 처리, AWS 백본망, 오리진과의 연결 재사용으로 빨라짐, (4) HTTP/2·HTTP/3, 압축(gzip·Brotli) 지원.",
      "<b>보안 기능</b>: 무료 ACM 인증서로 HTTPS, <b>AWS Shield Standard</b>(기본 DDoS 방어), <b>AWS WAF</b> 연동(SQL 인젝션·봇·국가 차단), <b>지역 제한</b>, 서명된 URL·쿠키(유료 콘텐츠), 필드 수준 암호화, 그리고 S3 버킷을 비공개로 두고 CloudFront만 읽게 하는 <b>OAC(Origin Access Control)</b>. ALB 오리진은 CloudFront 관리형 프리픽스 목록만 허용하거나 사용자 지정 헤더로 우회 접근을 막아요. 이 챕터에서는 배포(8-2), 정책(8-3), 무효화(8-4), 엣지 컴퓨팅(8-5)을 차례로 다뤄요.",
    ],
    points: [
      "CloudFront = AWS의 <b>CDN</b>",
      "<b>엣지 → 리전 엣지 캐시 → 오리진</b>",
      "캐시 <b>Hit</b>는 즉시, <b>Miss</b>는 오리진에서 가져와 캐시",
      "<b>지연↓ · 오리진 부하↓ · 동적 가속</b>",
      "<b>TLS · Shield · WAF · OAC</b>로 보호",
    ],
    practice: [
      { tag: "React", text: "React 빌드 결과(dist)는 S3 비공개 버킷 + CloudFront(OAC)로 배포하는 게 표준이에요. S3 정적 웹사이트 호스팅을 퍼블릭으로 여는 것보다 안전하고, HTTPS·커스텀 도메인·캐시까지 한 번에 해결돼요." },
      { tag: "Django", text: "Django 앞에 CloudFront를 두면 /static/*은 길게 캐시하고 나머지 경로는 캐시하지 않게 동작을 나눌 수 있어요. collectstatic 결과를 S3에 올리고 같은 배포에서 서빙하면 앱 서버 부하가 크게 줄어요." },
    ],
    tables: [{
      title: "CloudFront 구성 요소",
      head: ["구성 요소", "역할"],
      rows: [
        ["엣지 로케이션", "사용자 가까이에서 캐시·응답"],
        ["리전 엣지 캐시", "엣지 뒤의 더 큰 중간 캐시"],
        ["오리진", "원본 콘텐츠 (S3 · ALB · 사용자 지정)"],
        ["배포 (Distribution)", "도메인·오리진·동작 설정 묶음"],
        ["OAC", "S3 오리진을 CloudFront 전용으로 보호"],
      ],
    }],
    terms: [
      ["CDN", "콘텐츠를 사용자 가까운 곳에 캐시해 전달하는 네트워크"],
      ["오리진", "CloudFront가 원본 콘텐츠를 가져오는 서버"],
      ["캐시 적중률", "요청 중 캐시에서 응답한 비율"],
      ["OAC", "S3 오리진에 CloudFront만 접근하게 하는 기능"],
      ["Shield Standard", "모든 고객에게 기본 제공되는 DDoS 방어"],
    ],
  },

  /* ---------- 8-2 배포 ---------- */
  {
    id: "distributions", file: "ch8/02-distributions.html",
    title: "배포 (Distribution)",
    summary: "배포는 CloudFront 설정의 단위다. 오리진, 경로별 동작(캐시 동작), 도메인·인증서, 가격 등급 등을 정의한다",
    analogy: {
      icon: "🗺️", title: "택배 분류 규칙표",
      text: [
        "'<b>/images로 시작하는 물건은 A 창고, /api는 B 창고, 나머지는 C 창고</b>'처럼 분류 규칙표가 있어요.",
        "배포의 <b>동작(behavior)</b>이 이 규칙이에요. 경로마다 어느 오리진으로 보낼지, 얼마나 캐시할지 정해요.",
      ],
    },
    scene: {
      nodes: [
        { id: "dist", kind: "zone", label: "배포 d123.cloudfront.net · www.example.com", x: 30, y: 20, w: 450, h: 320, color: "purple" },
        { id: "b1", kind: "box", label: "동작 /static/* → S3 · 오래 캐시", x: 50, y: 65, w: 410, h: 44, color: "green" },
        { id: "b2", kind: "box", label: "동작 /api/* → ALB · 캐시 안 함", x: 50, y: 125, w: 410, h: 44, color: "orange" },
        { id: "b3", kind: "box", label: "기본(*) → S3 index.html", x: 50, y: 185, w: 410, h: 44, color: "blue" },
        { id: "cfg", kind: "box", label: "ACM 인증서(us-east-1) · 가격 등급 · 로그", x: 50, y: 260, w: 410, h: 44, color: "red", hidden: true },
        { id: "s3", kind: "box", label: "S3 버킷 (OAC)", x: 560, y: 80, w: 210, h: 50, color: "green" },
        { id: "alb", kind: "box", label: "ALB (Django API)", x: 560, y: 170, w: 210, h: 50, color: "orange" },
        { id: "grp", kind: "box", label: "오리진 그룹: 장애 시 보조", x: 560, y: 260, w: 210, h: 50, color: "blue", hidden: true },
      ],
      links: [{ from: "b1", to: "s3" }, { from: "b2", to: "alb" }, { from: "b3", to: "s3" }],
    },
    steps: [
      { title: "배포", text: "배포를 만들면 <b>dxxxx.cloudfront.net</b> 도메인이 생겨요. 설정을 바꾸면 전 세계 엣지에 몇 분에 걸쳐 반영돼요.",
        do: [{ hl: "dist" }] },
      { title: "오리진", text: "콘텐츠를 가져올 <b>오리진</b>을 등록해요. S3는 <b>OAC</b>로, ALB·사용자 지정 오리진은 HTTPS로 연결해요.",
        do: [{ hl: "s3 alb" }] },
      { title: "동작 (경로 패턴)", text: "<b>경로 패턴</b>마다 오리진과 캐시·정책을 정해요. 구체적인 패턴이 먼저 평가되고, 남은 건 <b>기본(*)</b> 동작이 받아요.",
        do: [{ move: [{ path: "b1 s3", label: "/static", color: "green" }, { path: "b2 alb", label: "/api", color: "orange", delay: 300 }] }] },
      { title: "도메인·인증서", text: "<b>대체 도메인 이름</b>(www.example.com)과 <b>us-east-1 리전의 ACM 인증서</b>를 연결하고 Route 53 별칭으로 가리켜요.",
        do: [{ show: "cfg" }, { hl: "cfg" }] },
      { title: "그 밖의 설정", text: "<b>오리진 그룹</b>(장애 조치), 가격 등급(엣지 범위), 기본 루트 객체, 오류 페이지, 지역 제한, 접근 로그 등을 설정해요.",
        do: [{ show: "grp" }, { hl: "grp" }] },
    ],
    explain: [
      "<b>배포(Distribution)</b>는 CloudFront가 콘텐츠를 어떻게 전달할지 정한 설정 묶음이에요. 만들면 d1234abcd.cloudfront.net 같은 도메인이 할당되고, 설정 변경은 전 세계 엣지로 전파돼요. 주요 구성은 (1) <b>오리진</b> — S3 버킷(OAC 권장), S3 정적 웹사이트 엔드포인트, ALB·EC2, API Gateway, Lambda 함수 URL, 외부 HTTP 서버, (2) <b>오리진 그룹</b> — 기본 오리진이 특정 오류(5xx 등)를 낼 때 보조 오리진으로 전환, (3) <b>동작(Cache Behavior)</b>, (4) 도메인·인증서, (5) 기타 설정이에요.",
      "<b>동작(Behavior)</b>은 <b>경로 패턴</b>(/static/*, /api/*, *.jpg)마다 (1) 대상 오리진, (2) 뷰어 프로토콜 정책(HTTP→HTTPS 리디렉션), (3) 허용 HTTP 메서드(GET·HEAD만 또는 POST·PUT 포함), (4) 캐시 정책·오리진 요청 정책·응답 헤더 정책(8-3), (5) 압축, (6) 엣지 함수 연결(8-5)을 정해요. 경로 패턴은 우선순위 순으로 평가되고, 어디에도 맞지 않으면 <b>기본 동작(*)</b>이 처리해요. 그래서 하나의 도메인으로 정적 파일은 S3, API는 ALB로 나눌 수 있어요.",
      "<b>도메인과 그 밖의 설정</b>: www.example.com 같은 <b>대체 도메인 이름(CNAME)</b>을 쓰려면 그 도메인의 인증서가 <b>us-east-1(버지니아 북부) 리전의 ACM</b>에 있어야 해요(CloudFront가 글로벌 서비스라서). DNS는 Route 53 별칭 레코드로 배포를 가리켜요. 그 밖에 <b>가격 등급</b>(모든 엣지 / 일부 지역만 써서 비용 절감), <b>기본 루트 객체</b>(index.html), <b>사용자 지정 오류 응답</b>(SPA에서 403·404 → /index.html 200), <b>지역 제한</b>, 표준·실시간 <b>로그</b>, WAF 웹 ACL 연결, IPv6, HTTP/3 설정이 있어요.",
    ],
    points: [
      "배포 = CloudFront <b>설정 단위</b>, dxxx.cloudfront.net",
      "<b>오리진</b>: S3(OAC) · ALB · API GW · 사용자 지정",
      "<b>동작</b>: 경로 패턴 → 오리진 + 정책, 기본(*)",
      "대체 도메인 + <b>us-east-1 ACM 인증서</b>",
      "<b>오리진 그룹 · 가격 등급 · 오류 응답 · 로그</b>",
    ],
    practice: [
      { tag: "React", text: "React Router를 쓰는 SPA를 S3+CloudFront로 배포하면 /users/1 같은 경로에서 S3가 403·404를 돌려줘요. 배포의 사용자 지정 오류 응답에서 403·404를 /index.html, 상태 200으로 바꾸면 해결돼요." },
      { tag: "Django", text: "하나의 배포에 기본 동작(*)은 S3의 React, /api/*와 /admin/*은 ALB의 Django로 보내면 프론트·백엔드가 같은 도메인을 써서 CORS와 쿠키 설정이 단순해져요. /api/* 동작은 모든 HTTP 메서드를 허용하고 캐시를 꺼요." },
    ],
    tables: [{
      title: "동작 예시",
      head: ["경로 패턴", "오리진", "캐시", "메서드"],
      rows: [
        ["/static/*", "S3", "길게 (예: 1년)", "GET · HEAD"],
        ["/api/*", "ALB", "안 함", "모든 메서드"],
        ["/admin/*", "ALB", "안 함", "모든 메서드"],
        ["* (기본)", "S3 (SPA)", "짧게 (index.html)", "GET · HEAD"],
      ],
    }],
    terms: [
      ["배포", "CloudFront의 오리진·동작·도메인 설정 묶음"],
      ["동작(Behavior)", "경로 패턴별 라우팅·캐시 규칙"],
      ["오리진 그룹", "장애 시 보조 오리진으로 전환하는 설정"],
      ["대체 도메인 이름", "배포에 연결하는 사용자 도메인"],
      ["가격 등급", "사용할 엣지 범위를 정해 비용을 조절하는 설정"],
    ],
  },

  /* ---------- 8-3 정책 ---------- */
  {
    id: "cf-policies", file: "ch8/03-cf-policies.html",
    title: "캐시 · 오리진 요청 · 응답 헤더 정책",
    summary: "캐시 정책은 무엇을 캐시 키로 삼고 얼마나 캐시할지, 오리진 요청 정책은 오리진에 무엇을 넘길지, 응답 헤더 정책은 어떤 헤더를 붙일지 정한다",
    analogy: {
      icon: "🏷️", title: "보관함 번호표",
      text: [
        "보관함은 <b>번호표(캐시 키)</b>가 같으면 같은 물건을 내줘요. 번호표에 '색깔'까지 넣으면 색깔별로 따로 보관해야 해서 보관함이 금방 꽉 차요.",
        "그래서 <b>꼭 필요한 정보만 번호표에</b> 넣고, 나머지 정보는 창고에 <b>전달만</b> 해요(오리진 요청 정책).",
      ],
    },
    scene: {
      nodes: [
        { id: "req", kind: "box", label: "요청: /list?page=2 · 쿠키 · 헤더", x: 30, y: 140, w: 230, h: 56, color: "blue" },
        { id: "cp", kind: "box", label: "캐시 정책: 캐시 키 + TTL", x: 300, y: 40, w: 250, h: 50, color: "green" },
        { id: "orp", kind: "box", label: "오리진 요청 정책: 전달 항목", x: 300, y: 145, w: 250, h: 50, color: "orange" },
        { id: "rhp", kind: "box", label: "응답 헤더 정책: CORS · 보안 헤더", x: 300, y: 250, w: 250, h: 50, color: "purple" },
        { id: "key", kind: "box", label: "키 = 경로 + page", x: 600, y: 40, w: 170, h: 50, color: "green", hidden: true },
        { id: "org", kind: "box", label: "오리진", x: 600, y: 145, w: 170, h: 50, color: "orange" },
        { id: "res", kind: "box", label: "HSTS · CSP 추가", x: 600, y: 250, w: 170, h: 50, color: "purple", hidden: true },
      ],
      links: [{ from: "req", to: "cp" }, { from: "req", to: "orp" }, { from: "orp", to: "org" }, { id: "lr", from: "rhp", to: "res", dashed: true, hidden: true }],
    },
    steps: [
      { title: "캐시 키", text: "캐시 정책은 <b>캐시 키</b>(어떤 요청을 같은 것으로 볼지)에 넣을 <b>쿼리 문자열·헤더·쿠키</b>를 정해요. 적을수록 적중률이 높아요.",
        do: [{ show: "key" }, { move: { path: "req cp key", label: "키 계산", color: "green" } }] },
      { title: "TTL", text: "캐시 정책의 <b>최소·기본·최대 TTL</b>과 오리진의 Cache-Control 헤더가 함께 캐시 기간을 정해요.",
        do: [{ hl: "cp" }] },
      { title: "오리진 요청 정책", text: "캐시 키에는 안 넣지만 <b>오리진에 전달해야 하는</b> 헤더·쿠키·쿼리를 정해요(예: 국가 헤더, 로그용 값).",
        do: [{ move: { path: "req orp org", label: "전달", color: "orange" } }] },
      { title: "응답 헤더 정책", text: "오리진 코드를 고치지 않고 <b>CORS 헤더, 보안 헤더(HSTS·CSP·X-Frame-Options)</b>, 사용자 지정 헤더를 응답에 붙여요.",
        do: [{ show: "res lr" }, { hl: "rhp res" }] },
      { title: "관리형 정책", text: "<b>CachingOptimized</b>(정적 파일), <b>CachingDisabled</b>(API), AllViewer(모두 전달) 같은 AWS 관리형 정책으로 쉽게 시작해요.",
        do: [{ hl: "cp orp rhp" }] },
    ],
    explain: [
      "<b>캐시 정책(Cache Policy)</b>은 두 가지를 정해요. (1) <b>캐시 키</b> — URL 경로 외에 어떤 <b>쿼리 문자열·HTTP 헤더·쿠키</b>를 캐시 구분에 쓸지. 캐시 키에 들어간 값은 자동으로 오리진에도 전달돼요. (2) <b>TTL</b> — 최소·기본·최대 TTL. 오리진 응답의 Cache-Control: max-age·s-maxage·Expires 헤더가 있으면 최소~최대 범위 안에서 그 값을 따르고, 없으면 기본 TTL을 써요. 캐시 키에 값을 많이 넣을수록 같은 콘텐츠가 여러 사본으로 쪼개져 <b>캐시 적중률이 떨어져요</b>. 압축(gzip·Brotli) 지원 여부도 캐시 정책에서 설정해요.",
      "<b>오리진 요청 정책(Origin Request Policy)</b>은 캐시 키와 별개로 캐시 미스 때 <b>오리진에 전달할</b> 헤더·쿠키·쿼리 문자열을 정해요. 예: 캐시는 경로만으로 하되, 오리진에는 CloudFront-Viewer-Country 헤더나 User-Agent를 넘겨 로그·분기용으로 쓰기. 이렇게 분리해서 '오리진에 필요한 정보'와 '캐시를 쪼개는 정보'를 따로 관리해요. API처럼 캐시하지 않는 동작에는 CachingDisabled 캐시 정책 + AllViewer(모든 헤더·쿠키·쿼리 전달) 계열 오리진 요청 정책을 흔히 조합해요(Host 헤더 전달 여부는 오리진에 맞게 선택).",
      "<b>응답 헤더 정책(Response Headers Policy)</b>은 CloudFront가 뷰어에게 보내는 응답에 헤더를 추가·제거해요. (1) <b>CORS</b> 헤더(Access-Control-Allow-Origin 등), (2) <b>보안 헤더</b> — Strict-Transport-Security, Content-Security-Policy, X-Content-Type-Options, X-Frame-Options, Referrer-Policy, (3) 사용자 지정 헤더, (4) Server-Timing. 모든 정책은 AWS <b>관리형 정책</b>과 직접 만드는 사용자 지정 정책이 있고, 여러 배포·동작에서 재사용해요. 예전 방식인 '레거시 캐시 설정'(동작마다 TTL·전달 헤더 직접 지정)보다 정책 방식이 권장돼요.",
    ],
    points: [
      "<b>캐시 정책</b>: 캐시 키(쿼리·헤더·쿠키) + <b>TTL</b>",
      "캐시 키가 많을수록 <b>적중률↓</b>",
      "<b>오리진 요청 정책</b>: 캐시 키 밖에서 오리진에 전달",
      "<b>응답 헤더 정책</b>: CORS · 보안 헤더",
      "<b>관리형 정책</b>(CachingOptimized · CachingDisabled)으로 시작",
    ],
    practice: [
      { tag: "React", text: "React SPA 배포에 관리형 응답 헤더 정책 'SecurityHeadersPolicy'를 연결하면 HSTS·X-Frame-Options 등이 자동으로 붙어요. 보안 점검에서 자주 지적되는 헤더 누락을 코드 수정 없이 해결할 수 있어요." },
      { tag: "Django", text: "Django API 동작에 캐시를 켜고 싶다면 인증이 필요 없는 목록 API만 별도 경로로 두고, 캐시 키에 필요한 쿼리 문자열(page, category)만 넣으세요. Authorization 헤더나 세션 쿠키를 캐시 키에 넣으면 사실상 사용자마다 캐시가 따로 생겨 의미가 없어져요." },
    ],
    tables: [{
      title: "세 가지 정책 비교",
      head: ["정책", "정하는 것", "대표 관리형 정책"],
      rows: [
        ["캐시 정책", "캐시 키 · TTL · 압축", "CachingOptimized · CachingDisabled"],
        ["오리진 요청 정책", "오리진에 추가로 전달할 값", "AllViewer · CORS-S3Origin"],
        ["응답 헤더 정책", "뷰어 응답에 붙일 헤더", "SecurityHeadersPolicy · CORS-…"],
      ],
    }],
    terms: [
      ["캐시 키", "캐시에서 같은 객체로 볼지 구분하는 값의 조합"],
      ["TTL", "캐시에 객체를 보관하는 시간"],
      ["Cache-Control", "캐시 동작을 지시하는 HTTP 응답 헤더"],
      ["오리진 요청 정책", "캐시 미스 때 오리진에 전달할 값을 정하는 정책"],
      ["응답 헤더 정책", "응답에 CORS·보안 헤더를 붙이는 정책"],
    ],
  },

  /* ---------- 8-4 무효화 ---------- */
  {
    id: "invalidations", file: "ch8/04-invalidations.html",
    title: "무효화 (Invalidations)",
    summary: "무효화는 엣지에 캐시된 객체를 TTL 전에 지워 다음 요청 때 오리진에서 새로 가져오게 한다. 자주 바뀌는 파일은 파일 이름 버전 관리가 더 낫다",
    analogy: {
      icon: "📰", title: "잘못 나간 신문 회수",
      text: [
        "신문에 오타가 있으면 <b>모든 가판대에서 회수</b>하고 새 신문을 놓아요. 시간도 들고, 자주 하면 비용도 커요.",
        "처음부터 <b>호수(버전)가 다른 새 신문</b>을 내면 회수할 필요가 없어요. 파일 이름에 버전을 붙이는 방식이에요.",
      ],
    },
    scene: {
      nodes: [
        { id: "dev", kind: "device", icon: "👩‍💻", label: "배포", x: 60, y: 60, size: 50 },
        { id: "inv", kind: "box", label: "무효화 요청: /index.html · /images/*", x: 140, y: 40, w: 300, h: 50, color: "red" },
        { id: "e1", kind: "box", label: "엣지 A 캐시 삭제", x: 500, y: 20, w: 270, h: 40, color: "orange" },
        { id: "e2", kind: "box", label: "엣지 B 캐시 삭제", x: 500, y: 75, w: 270, h: 40, color: "orange" },
        { id: "next", kind: "box", label: "다음 요청 → 오리진에서 새 파일", x: 500, y: 140, w: 270, h: 44, color: "green", hidden: true },
        { id: "cost", kind: "box", label: "매월 일정 경로까지 무료 · 이후 경로당 요금", x: 140, y: 140, w: 300, h: 44, color: "purple", hidden: true },
        { id: "ver", kind: "box", label: "더 좋은 방법: app.3f9a1c.js 처럼 파일명 버전", x: 140, y: 230, w: 630, h: 50, color: "blue", hidden: true },
        { id: "html", kind: "box", label: "index.html만 짧은 TTL 또는 무효화", x: 140, y: 295, w: 630, h: 40, color: "green", hidden: true },
      ],
      links: [{ from: "dev", to: "inv" }, { from: "inv", to: "e1" }, { from: "inv", to: "e2" }],
    },
    steps: [
      { title: "왜 필요한가", text: "파일을 바꿔도 엣지에는 <b>TTL이 끝날 때까지 옛 파일</b>이 남아요. 바로 바꾸려면 무효화해요.",
        do: [{ hl: "inv" }] },
      { title: "무효화 요청", text: "<b>경로</b>(/index.html)나 <b>와일드카드</b>(/images/*, /*)로 요청하면 모든 엣지의 해당 캐시가 지워져요. 보통 몇 분 걸려요.",
        do: [{ move: [{ path: "inv e1", label: "삭제", color: "red" }, { path: "inv e2", label: "삭제", color: "red", delay: 300 }] }] },
      { title: "다시 채워짐", text: "다음 요청은 캐시 미스가 되어 <b>오리진에서 새 파일</b>을 가져와요. 그 순간 오리진 부하가 늘 수 있어요.",
        do: [{ show: "next" }, { hl: "next" }] },
      { title: "요금", text: "매월 <b>일정 수의 경로까지 무료</b>, 넘으면 경로당 요금이 붙어요. 와일드카드 하나는 경로 하나로 세요.",
        do: [{ show: "cost" }, { hl: "cost" }] },
      { title: "버전 파일명", text: "빌드 도구가 만드는 <b>해시 파일명</b>(app.3f9a1c.js)은 내용이 바뀌면 이름이 바뀌어 무효화가 필요 없어요. <b>index.html만</b> 짧게 캐시하거나 무효화해요.",
        do: [{ show: "ver html" }, { hl: "ver html" }] },
    ],
    explain: [
      "<b>무효화(Invalidation)</b>는 CloudFront 엣지 캐시에 있는 객체를 만료 시간(TTL) 전에 제거하는 작업이에요. 무효화된 경로의 다음 요청은 캐시 미스가 되어 오리진에서 최신 객체를 가져와요. 경로는 /index.html처럼 정확히 지정하거나 /images/*, /*처럼 <b>와일드카드</b>로 지정할 수 있고, 하나의 요청에 여러 경로를 넣을 수 있어요. 전파는 보통 몇 분 안에 끝나고, 진행 상태는 콘솔·API로 확인해요.",
      "<b>요금과 한계</b>: 매월 일정 개수(현재 1,000개)의 무효화 경로까지 무료이고, 그 이상은 경로당 요금이 붙어요(와일드카드 경로는 많은 파일에 적용돼도 경로 1개로 계산). 동시에 진행할 수 있는 무효화 수에도 한도가 있어요. 그리고 무효화는 <b>브라우저 캐시나 중간 프록시 캐시는 지우지 못해요</b> — 사용자의 브라우저가 이미 가진 파일은 Cache-Control에 따라 계속 쓰일 수 있어요. 대량 무효화 직후에는 모든 요청이 오리진으로 몰려 부하가 커질 수 있다는 점도 주의해요.",
      "<b>권장 패턴 — 버전 관리된 파일 이름</b>: Vite·webpack 같은 빌드 도구는 app.3f9a1c.js처럼 <b>내용 해시가 들어간 파일명</b>을 만들어요. 내용이 바뀌면 이름이 바뀌니 새 URL은 처음부터 캐시 미스이고, 옛 파일은 그대로 둬도 문제가 없어요. 그래서 해시 파일은 Cache-Control: max-age=31536000, immutable로 <b>아주 길게</b> 캐시하고, 파일 목록을 가리키는 <b>index.html만</b> no-cache·짧은 TTL로 두거나 배포 때 /index.html만 무효화해요. Django의 ManifestStaticFilesStorage도 같은 원리로 해시 파일명을 만들어요.",
    ],
    points: [
      "무효화 = TTL 전에 <b>엣지 캐시 강제 삭제</b>",
      "경로·<b>와일드카드</b>, 전파는 <b>몇 분</b>",
      "월 일정 경로까지 <b>무료</b>, 이후 경로당 과금",
      "<b>브라우저 캐시</b>는 못 지움",
      "권장: <b>해시 파일명 + 긴 캐시</b>, index.html만 짧게",
    ],
    practice: [
      { tag: "React", text: "CI 배포 스크립트에서 'aws s3 sync dist/ s3://bucket --delete' 후 'aws cloudfront create-invalidation --paths /index.html'만 실행하세요. 해시가 붙은 JS·CSS는 무효화가 필요 없어서 매 배포 /* 무효화보다 빠르고 오리진 부하도 적어요." },
      { tag: "Django", text: "STATICFILES_STORAGE(또는 STORAGES의 staticfiles)를 ManifestStaticFilesStorage 계열로 설정하면 collectstatic이 style.a1b2c3.css처럼 해시 파일명을 만들어요. CloudFront에서 /static/*을 1년 캐시해도 배포 때 무효화할 필요가 없어요." },
    ],
    tables: [{
      title: "캐시 갱신 방법 비교",
      head: ["방법", "장점", "단점"],
      rows: [
        ["TTL 만료 대기", "추가 작업 없음", "반영이 늦음"],
        ["무효화", "즉시 반영", "요금 · 몇 분 소요 · 오리진 부하"],
        ["해시 파일명", "즉시·확실·무료, 긴 캐시 가능", "빌드 도구 필요, HTML은 별도 처리"],
      ],
    }],
    terms: [
      ["무효화", "엣지 캐시의 객체를 TTL 전에 제거하는 작업"],
      ["캐시 버스팅", "URL을 바꿔 새 파일을 강제로 받게 하는 기법"],
      ["해시 파일명", "파일 내용의 해시를 이름에 넣은 파일명"],
      ["immutable", "파일이 절대 바뀌지 않음을 알리는 Cache-Control 지시어"],
    ],
  },

  /* ---------- 8-5 Lambda@Edge ---------- */
  {
    id: "lambda-edge", file: "ch8/05-lambda-edge.html",
    title: "Lambda@Edge와 CloudFront Functions",
    summary: "CloudFront의 요청·응답 흐름 중간에 코드를 실행해 헤더 수정, 리디렉션, 인증, A/B 테스트를 사용자 가까이에서 처리한다",
    analogy: {
      icon: "🛃", title: "공항 게이트의 직원",
      text: [
        "비행기(오리진)까지 가기 전에 <b>게이트 직원</b>이 탑승권 확인·좌석 안내·짐 표시를 해 줘요.",
        "<b>CloudFront Functions</b>는 빠르게 도장만 찍는 직원, <b>Lambda@Edge</b>는 서류 검토나 다른 부서 확인까지 할 수 있는 직원이에요.",
      ],
    },
    scene: {
      nodes: [
        { id: "user", kind: "device", icon: "🧑", label: "뷰어", x: 50, y: 170, size: 50 },
        { id: "vreq", kind: "box", label: "① 뷰어 요청", x: 130, y: 60, w: 150, h: 44, color: "blue" },
        { id: "cache", kind: "box", label: "CloudFront 캐시", x: 320, y: 145, w: 160, h: 56, color: "purple" },
        { id: "oreq", kind: "box", label: "② 오리진 요청", x: 520, y: 60, w: 150, h: 44, color: "orange" },
        { id: "org", kind: "box", label: "오리진", x: 690, y: 145, w: 90, h: 56, color: "green" },
        { id: "ores", kind: "box", label: "③ 오리진 응답", x: 520, y: 250, w: 150, h: 44, color: "orange" },
        { id: "vres", kind: "box", label: "④ 뷰어 응답", x: 130, y: 250, w: 150, h: 44, color: "blue" },
        { id: "cff", kind: "box", label: "CF Functions: ①④ 초경량", x: 280, y: 310, w: 240, h: 34, color: "green", hidden: true },
      ],
      links: [{ from: "user", to: "vreq" }, { from: "vreq", to: "cache" }, { from: "cache", to: "oreq" }, { from: "oreq", to: "org" }, { from: "org", to: "ores" }, { from: "ores", to: "cache" }, { from: "cache", to: "vres" }, { from: "vres", to: "user" }],
    },
    steps: [
      { title: "뷰어 요청", text: "CloudFront가 요청을 받은 직후, <b>캐시 확인 전</b>에 실행돼요. URL 재작성, 리디렉션, 인증 토큰 검사에 써요.",
        do: [{ hl: "vreq" }, { move: { path: "user vreq cache", label: "요청", color: "blue" } }] },
      { title: "오리진 요청", text: "<b>캐시 미스</b>일 때 오리진으로 가기 직전에 실행돼요. 오리진 선택 변경, 헤더 추가에 써요.",
        do: [{ hl: "oreq" }, { move: { path: "cache oreq org", label: "Miss", color: "orange" } }] },
      { title: "오리진 응답", text: "오리진 응답을 <b>캐시에 넣기 전</b>에 실행돼요. 응답 헤더 수정, 오류 응답 바꾸기에 써요.",
        do: [{ hl: "ores" }, { move: { path: "org ores cache", label: "응답", color: "orange" } }] },
      { title: "뷰어 응답", text: "뷰어에게 보내기 직전에 실행돼요. 보안 헤더·쿠키 추가에 써요.",
        do: [{ hl: "vres" }, { move: { path: "cache vres user", label: "응답", color: "blue" } }] },
      { title: "두 가지 선택지", text: "<b>CloudFront Functions</b>는 뷰어 이벤트(①④)용 초경량 JS로 싸고 빨라요. 네트워크 호출·긴 처리·본문 접근이 필요하면 <b>Lambda@Edge</b>(Node.js·Python)를 써요.",
        do: [{ show: "cff" }, { hl: "cff" }] },
    ],
    explain: [
      "<b>Lambda@Edge</b>는 CloudFront의 요청·응답 처리 흐름에서 Lambda 함수를 실행하는 기능이에요. 함수는 <b>us-east-1 리전</b>에서 Node.js나 Python으로 만들고 <b>버전 번호가 붙은 함수</b>를 배포의 동작에 연결하면, CloudFront가 전 세계 리전 엣지 캐시로 복제해 사용자와 가까운 곳에서 실행해요. 연결 지점(트리거)은 네 가지예요: (1) <b>뷰어 요청</b> — 요청을 받은 직후·캐시 확인 전, (2) <b>오리진 요청</b> — 캐시 미스로 오리진에 가기 전, (3) <b>오리진 응답</b> — 오리진 응답을 받은 후·캐시 전, (4) <b>뷰어 응답</b> — 뷰어에게 보내기 전.",
      "<b>CloudFront Functions</b>는 더 가벼운 대안으로, 뷰어 요청·뷰어 응답 이벤트에서만 동작하는 경량 JavaScript 함수예요. 모든 엣지 로케이션에서 1밀리초 미만으로 실행되도록 설계돼 매우 많은 요청을 싸게 처리하지만, 네트워크 호출·파일 시스템·요청 본문 접근이 불가능하고 실행 시간·메모리 제한이 엄격해요. 키-값 데이터는 CloudFront KeyValueStore로 참조할 수 있어요. 반면 Lambda@Edge는 네 이벤트 모두 가능하고, 외부 API 호출, 더 긴 실행 시간, 요청 본문 접근(옵션)이 가능하지만 상대적으로 비싸고 지연이 커요.",
      "<b>활용 예와 선택 기준</b>: (1) URL 재작성·정규화(/about → /about/index.html), 리디렉션(구 URL → 신 URL), (2) 캐시 키 정규화로 적중률 향상, (3) 보안 헤더 추가, (4) JWT·서명 쿠키 검사(가벼우면 Functions, 외부 키 조회 필요하면 Lambda@Edge), (5) A/B 테스트 쿠키에 따른 오리진 분기, (6) 디바이스·국가별 콘텐츠, (7) 이미지 리사이즈(오리진 응답). 단순 헤더·URL 조작은 <b>CloudFront Functions</b>, 외부 호출·무거운 로직은 <b>Lambda@Edge</b>가 원칙이에요. Lambda@Edge 로그는 실행된 리전의 CloudWatch Logs에 남아서 디버깅할 때 여러 리전을 확인해야 해요.",
    ],
    points: [
      "<b>Lambda@Edge</b>: us-east-1에서 만들어 엣지로 복제",
      "트리거: <b>뷰어 요청 · 오리진 요청 · 오리진 응답 · 뷰어 응답</b>",
      "<b>CloudFront Functions</b>: 뷰어 이벤트 · 초경량·저렴",
      "Functions는 <b>네트워크 호출·본문 접근 불가</b>",
      "단순 조작은 <b>Functions</b>, 무거운 로직은 <b>Lambda@Edge</b>",
    ],
    practice: [
      { tag: "React", text: "S3 정적 사이트에서 /docs/ 같은 디렉터리 경로가 index.html을 못 찾는 문제는 뷰어 요청 CloudFront Function으로 uri가 '/'로 끝나면 'index.html'을 붙여 주면 해결돼요. 몇 줄짜리 코드로 충분해요." },
      { tag: "AWS", text: "Lambda@Edge 함수를 수정했다면 새 버전을 발행하고 배포 동작의 함수 ARN을 그 버전으로 바꿔야 반영돼요. $LATEST는 연결할 수 없고, 로그는 실제로 실행된 리전의 CloudWatch Logs에 생기니 도쿄 사용자의 로그는 도쿄 리전에서 찾아요." },
    ],
    tables: [{
      title: "CloudFront Functions vs Lambda@Edge",
      head: ["", "CloudFront Functions", "Lambda@Edge"],
      rows: [
        ["이벤트", "뷰어 요청 · 뷰어 응답", "4가지 모두"],
        ["언어", "JavaScript (경량 런타임)", "Node.js · Python"],
        ["네트워크 호출", "불가", "가능"],
        ["실행 위치", "모든 엣지 로케이션", "리전 엣지 캐시"],
        ["비용·지연", "매우 낮음", "상대적으로 높음"],
        ["대표 용도", "URL 재작성 · 헤더 · 리디렉션", "인증 · 외부 조회 · 이미지 처리"],
      ],
    }],
    terms: [
      ["Lambda@Edge", "CloudFront 이벤트에서 실행되는 Lambda 함수"],
      ["CloudFront Functions", "뷰어 이벤트용 초경량 엣지 함수"],
      ["뷰어 요청", "CloudFront가 요청을 받은 직후 이벤트"],
      ["오리진 요청", "캐시 미스로 오리진에 가기 직전 이벤트"],
      ["KeyValueStore", "CloudFront Functions가 참조하는 엣지 키-값 저장소"],
    ],
  },
];
