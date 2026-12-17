window.CATALOG = {
  intro: "나를 위한 개념서. 엔지니어 종류 → 엔지니어 → 챕터 → 개념 순서로 하나씩 쌓아갑니다.",
  categories: [
    { icon: "🏗️", name: "인프라 엔지니어", desc: "서비스가 돌아가는 바닥(네트워크·서버·클라우드)을 만들고 지키는 사람들",
      engineers: [
        { icon: "🌐", name: "네트워크 엔지니어", desc: "데이터가 어디로, 어떻게 이동하는지 설계·운영", href: "infra/network-engineer/index.html" },
        { icon: "🐧", name: "Linux", desc: "명령어·파일·텍스트 처리·프로세스·systemd·디스크·네트워킹·쉘 스크립트·컨테이너 (roadmap.sh/linux)", href: "infra/linux/index.html" },
        { icon: "☁️", name: "AWS", desc: "EC2·VPC·IAM·S3·RDS·DynamoDB·ECS·Lambda 등 AWS 핵심 서비스 (roadmap.sh/aws)", href: "infra/aws/index.html" },
      ] },
    { icon: "🛡️", name: "보안 엔지니어", desc: "시스템과 데이터를 공격으로부터 보호",
      engineers: [ { icon: "🔐", name: "보안 엔지니어", desc: "취약점 대응·보안 설계" } ] },
    { icon: "💻", name: "개발 엔지니어", desc: "소프트웨어를 만드는 사람들",
      engineers: [
        { icon: "🗄️", name: "서버(백엔드) 엔지니어", desc: "서버·API·DB·인증·확장·AI 연동 (roadmap.sh/backend)", href: "dev/server-engineer/index.html" },
        { icon: "🎨", name: "프론트엔드 엔지니어", desc: "브라우저·HTML/CSS/JS·프레임워크·빌드·성능·AI 기능 (roadmap.sh/frontend)", href: "dev/frontend-engineer/index.html" },
        { icon: "🤖", name: "AI 엔지니어", desc: "LLM·프롬프트·임베딩·RAG·에이전트·MCP·평가 (roadmap.sh/ai-engineer)", href: "dev/ai-engineer/index.html" },
        { icon: "🐍", name: "Python", desc: "문법·자료 구조·OOP·패키지 관리·동시성·타입·테스트·웹 프레임워크 (roadmap.sh/python)", href: "dev/python/index.html" },
        { icon: "🟩", name: "Django", desc: "요청 흐름·뷰·템플릿·ORM·Admin·인증·비동기·테스트·DRF·배포 (roadmap.sh/django)", href: "dev/django/index.html" },
      ] },
  ],
};
