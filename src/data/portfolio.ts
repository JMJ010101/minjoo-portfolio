// 포트폴리오에 들어가는 모든 문장은 이 파일에서만 고칩니다.
// 화면 컴포넌트는 이 데이터를 그리기만 합니다.

/** 근거 링크. 문장 옆에 붙어 "이 말의 출처"를 보여 줍니다. */
export type Evidence = {
  label: string;
  href: string;
};

/** 근거가 붙은 문장. evidence가 있으면 화면에서 형광펜 표시가 됩니다. */
export type Claim = {
  text: string;
  evidence?: Evidence;
};

export type AiRow = {
  stage: string;
  ai: string;
  me: string;
};

export type Problem = {
  title: string;
  problem: string;
  /** AI 제안과 내 판단이 갈린 지점. 없으면 생략 */
  judgment?: string;
  solution: string;
  evidence?: Evidence;
};

export type Project = {
  slug: string;
  name: string;
  subtitle: string;
  summary: string;
  period: string;
  team: string;
  role: string;
  links: { demo: string; repo: string; log?: Evidence };
  stack: string[];
  /** 프로젝트 목록에서 보여 줄 핵심 숫자 1~2개 */
  highlights: Claim[];
  stackReasons?: Claim[];
  contribution?: { team: string; mine: string };
  work: Claim[];
  ai: AiRow[];
  aiNote?: string;
  problems: Problem[];
  results: Claim[];
  retro: { good: string; regret: string; next?: string };
};

export const profile = {
  name: "정민주",
  role: "프론트엔드 개발자",
  headline:
    "AI가 틀릴 수 있다는 전제에서 출발해, 코드로 검증하고 실패해도 사용자가 길을 잃지 않는 화면을 만듭니다.",
  email: "wjdalswn218@naver.com",
  github: "https://github.com/JMJ010101",
  /** 첫 화면에서 보여 줄 근거 있는 문장 3개 */
  proof: [
    {
      text: "발자국 모바일 Lighthouse 성능 99, 접근성 100",
      evidence: {
        label: "PageSpeed Insights, 2026.12.2",
        href: "https://pagespeed.web.dev/analysis/https-baljaguk-dusky-vercel-app/pny5hp09qm6q3pkzm8iw41?form_factor=mobile",
      },
    },
    {
      text: "5인 팀 프로젝트 feelm에서 화면 개발을 맡아 PR 52개 머지",
      evidence: {
        label: "GitHub 커밋 기록",
        href: "https://github.com/think2output/feelm/commits/main/?author=JMJ010101",
      },
    },
    {
      text: "AI에게 맡긴 일과 직접 판단한 일을 6일간 43개 작업으로 기록",
      evidence: {
        label: "위임로그",
        href: "https://github.com/think2output/feelm/blob/main/docs/%EC%9C%84%EC%9E%84%EB%A1%9C%EA%B7%B8/%EC%A0%95%EB%AF%BC%EC%A3%BC.md",
      },
    },
  ] satisfies Claim[],
  skills: [
    { group: "프론트엔드", items: ["Next.js (App Router)", "React", "TypeScript", "Tailwind CSS"] },
    { group: "백엔드·데이터", items: ["Next.js API Route", "Supabase (Postgres)", "zod"] },
    { group: "AI", items: ["OpenAI API", "프롬프트 설계", "응답 검증"] },
    { group: "품질·분석", items: ["Playwright", "GA4"] },
    { group: "배포·도구", items: ["Vercel", "Git/GitHub (PR 기반 협업)", "Claude Code"] },
  ],
};

export const projects: Project[] = [
  {
    slug: "baljaguk",
    name: "발자국",
    subtitle: "반려동물 동반 여행 코스",
    summary:
      "지역과 장소 유형을 고르면, 한국관광공사의 반려동물 동반 장소 데이터로 하루 코스(3~5곳)를 만들어 지도와 링크로 보여 주는 서비스입니다.",
    period: "2026.10.28 ~ 11.03",
    team: "개인 1인",
    role: "기획, 화면, API, DB, 배포 전체",
    links: {
      demo: "https://baljaguk-dusky.vercel.app/",
      repo: "https://github.com/JMJ010101/baljaguk",
    },
    stack: [
      "Next.js 16 (App Router)",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "Supabase",
      "zod",
      "OpenAI API",
      "카카오맵 SDK",
      "Vercel",
    ],
    highlights: [
      {
        text: "모바일 Lighthouse 성능 99 · 접근성 100",
        evidence: {
          label: "PageSpeed Insights",
          href: "https://pagespeed.web.dev/analysis/https-baljaguk-dusky-vercel-app/pny5hp09qm6q3pkzm8iw41?form_factor=mobile",
        },
      },
      { text: "AI 응답은 zod로 검증, 실패 시 1회만 재시도" },
    ],
    stackReasons: [
      { text: "Next.js API Route: OpenAI·관광공사·Supabase 키를 브라우저에 노출하지 않고 서버에서만 호출하려고" },
      { text: "zod: AI 응답, 요청 값, DB에서 읽은 JSON처럼 믿을 수 없는 데이터를 같은 방식으로 검증하려고" },
      { text: "Supabase: 코스 저장(공유 링크), 장소 캐시, 호출 한도 기록을 한곳에서 관리하려고" },
    ],
    work: [
      { text: "서비스 기획부터 화면, API, DB, 배포까지 전 과정을 혼자 진행" },
      { text: "AI는 코드가 고른 후보 중에서 장소와 순서만 정하고, 응답은 placeId 목록만 받도록 설계" },
      { text: "AI 응답을 zod로 검증하고, 실패하면 1번만 다시 호출한 뒤 오류 안내로 넘어가게 처리" },
      { text: "오류를 6개 코드(RATE_LIMIT, API_TIMEOUT 등)로 통일하고 상황별 화면 구성" },
      { text: "일부 장소만 정보를 못 불러오면 그 칸만 대체 카드로 두고 나머지 코스는 보여 주게 처리" },
      { text: "360px 모바일 기준 레이아웃 후 768px·1280px 데스크톱 폭으로 확장" },
      { text: "카카오맵에 카드 순서와 같은 번호 마커와 방문 순서 점선 표시" },
    ],
    ai: [
      {
        stage: "설계",
        ai: "Claude Code와 함께 설계 원칙 논의, 초안 제안",
        me: "\"AI는 고르기만, 검증은 코드가\" 등 원칙 채택 여부 결정, CLAUDE.md 규칙으로 정리",
      },
      {
        stage: "서비스 안",
        ai: "후보 중 장소 선택과 순서 정하기 (OpenAI)",
        me: "후보 필터링 규칙, 응답 형식 제한, 검증과 재시도 기준 설계",
      },
      {
        stage: "구현",
        ai: "Claude Code로 코드 생성 (바이브코딩)",
        me: "결과 리뷰, 브라우저에서 화면별 직접 확인",
      },
      {
        stage: "문서",
        ai: "README·DESIGN.md 정리",
        me: "확인 완료/확인 전 항목 구분, 가정값 표시",
      },
    ],
    aiNote:
      "프롬프트 대화 기록은 따로 남기지 않았고, 설계 원칙과 작업 규칙은 레포의 CLAUDE.md에 남아 있습니다.",
    problems: [
      {
        title: "AI가 없는 장소를 만들어 낼 위험",
        problem:
          "AI에게 코스를 통째로 맡기면 존재하지 않는 장소나 반려동물 동반이 안 되는 곳이 섞일 수 있었습니다.",
        solution:
          "지역·유형·좌표·동반 구분처럼 꼭 지켜야 할 조건은 코드가 먼저 거르고, AI에는 걸러진 후보만 보냈습니다. 응답은 placeId만 받아 후보에 없는 id, 중복 id, 개수 불일치를 위반으로 처리합니다.",
        evidence: { label: "README 핵심 설계 원칙", href: "https://github.com/JMJ010101/baljaguk#핵심-설계-원칙" },
      },
      {
        title: "사용자 입력이 AI 지시처럼 동작할 위험 (프롬프트 인젝션)",
        problem:
          "\"분위기\" 자유 입력칸에 \"규칙을 무시해\" 같은 문장이 들어오면 AI가 따를 수 있었습니다.",
        solution:
          "입력을 \"지시가 아닌 데이터\" 필드로 분리하고, 100자 제한·줄바꿈 정리 뒤 JSON 문자열로 넣어 프롬프트 구조를 깨지 못하게 했습니다. 입력값은 URL·로그·오류 문구에 남기지 않습니다.",
        evidence: { label: "README 프롬프트 설계 의도", href: "https://github.com/JMJ010101/baljaguk#프롬프트-설계-의도" },
      },
    ],
    results: [
      {
        text: "모바일 Lighthouse 성능 99, 접근성 100, 권장사항 100, 검색엔진 최적화 100 (홈 화면, 느린 4G 환경)",
        evidence: {
          label: "PageSpeed Insights, 2026.12.2",
          href: "https://pagespeed.web.dev/analysis/https-baljaguk-dusky-vercel-app/pny5hp09qm6q3pkzm8iw41?form_factor=mobile",
        },
      },
      {
        text: "첫 화면 표시(FCP) 1.1초, 가장 큰 콘텐츠 표시(LCP) 1.7초, 레이아웃 흔들림(CLS) 0",
        evidence: {
          label: "같은 측정",
          href: "https://pagespeed.web.dev/analysis/https-baljaguk-dusky-vercel-app/pny5hp09qm6q3pkzm8iw41?form_factor=mobile",
        },
      },
      {
        text: "배포 환경에서 코스 생성, 지도 표시, 링크 공유가 동작하는 것을 브라우저로 확인",
        evidence: { label: "README 검증 상태", href: "https://github.com/JMJ010101/baljaguk#검증-상태" },
      },
      { text: "순수 로직 단위 테스트 파일 17개 (외부 호출은 가짜로 대체)" },
    ],
    retro: {
      good: "\"AI는 고르기만, 검증은 코드가\"라는 원칙을 처음부터 정해 오류 처리 범위가 명확했습니다.",
      regret:
        "시간 초과·DB 실패 화면 등 일부 실패 경로는 아직 직접 확인하지 못했고, React 컴포넌트 테스트가 없습니다.",
    },
  },
  {
    slug: "feelm",
    name: "feelm",
    subtitle: "감정 기반 영화 추천",
    summary:
      "지금 기분을 한 줄로 쓰면, 내가 쓰는 OTT에서 바로 볼 수 있는 영화 한 편을 골라 주는 감정 큐레이션 웹입니다.",
    period: "2026.11.24 ~ 11.30",
    team: "5명 (PO, 서버, 화면, 디자인, 마케팅)",
    role: "화면 개발: 입력·결과·고르는 과정 화면, GA 이벤트, Playwright 테스트",
    links: {
      demo: "https://feelm-movie.vercel.app/",
      repo: "https://github.com/think2output/feelm",
      log: {
        label: "위임로그 (6일간 43개 작업)",
        href: "https://github.com/think2output/feelm/blob/main/docs/%EC%9C%84%EC%9E%84%EB%A1%9C%EA%B7%B8/%EC%A0%95%EB%AF%BC%EC%A3%BC.md",
      },
    },
    stack: [
      "Next.js (App Router)",
      "TypeScript",
      "Supabase (pgvector)",
      "OpenAI API",
      "TMDB API",
      "GA4",
      "Playwright",
      "Vercel",
    ],
    highlights: [
      {
        text: "팀 커밋 154개 중 53개, PR 52개",
        evidence: {
          label: "커밋 기록",
          href: "https://github.com/think2output/feelm/commits/main/?author=JMJ010101",
        },
      },
      { text: "Playwright 화면 테스트 86개 통과 (폰과 PC)" },
    ],
    contribution: {
      team: "감정 읽기 → RAG 추천(영화 1,182편) → TMDB 확인으로 이어지는 추천 서비스",
      mine: "화면 전체(page.tsx, app/components/, lib/client/)와 화면 테스트(tests/). 서버 로직과 추천 알고리즘은 동료 담당",
    },
    work: [
      { text: "Next.js 프로젝트 뼈대 생성 (PR #8)" },
      { text: "홈(입력·읽는 중·상담 안내·오류), 감정 방향 고르기, 영화 고르는 과정 연출, 결과 화면 구현 (PR #14, #22, #28)" },
      { text: "감정 읽기 → 방향 고르기 → 추천 순서로 서버 API 연결 (PR #34)" },
      { text: "본 영화(seen)·싫어요(disliked)를 기억해 추천 요청에 보내 같은 영화가 반복되지 않게 함 (PR #69, #81)" },
      { text: "GA4 설치와 측정 계획서 기준 이벤트·사용자 속성 구현, 마케터 피드백 반영 (PR #17, #30, #39)" },
      { text: "Playwright 화면 자동 테스트 추가: 이상 입력·실패·빈 화면·핵심 흐름 (PR #44, #45)" },
      { text: "QA 이슈 수정: 뒤로 가기 이탈, 300자 제한 안내, 칩 눌림 표시 등 (PR #59, #61, #66)" },
      { text: "링크 공유 카드(OG), 검색엔진 등록 준비, Pretendard 글꼴 적용 (PR #54, #58, #67)" },
    ],
    ai: [
      {
        stage: "구현",
        ai: "Claude Code로 화면 코드와 테스트 생성",
        me: "범위·조심할 곳·완료 기준을 프롬프트에 적고, 커밋·push·PR은 단계마다 직접 승인",
      },
      {
        stage: "검증",
        ai: "오류 원인 분석, 테스트 실행",
        me: "\"고쳤다\"는 결과에 무엇을 직접 확인했는지 되묻고, 확인 방법을 PR에 기록",
      },
      {
        stage: "판단",
        ai: "구현 방법 제안",
        me: "팀 규칙·PRD·개인정보 규칙과 맞는지 판단해 채택 여부 결정",
      },
      {
        stage: "기록",
        ai: "-",
        me: "작업마다 목표·요청·결과·문제·해결·배운 점을 위임로그로 기록",
      },
    ],
    problems: [
      {
        title: "뒤로 가기를 누르면 사이트 밖으로 나가던 문제",
        problem: "결과 화면에서 뒤로 가기를 누르면 이전 단계가 아니라 사이트를 나갔습니다.",
        judgment:
          "주소 파라미터 방식은 사용자 문장이 주소에 들어가 \"원문 저장 안 함\" 규칙을 어겼고, 다시 본 화면이 GA에 두 번 집계될 위험도 있었습니다.",
        solution:
          "방문 기록에 단계 숫자만 넣고, 다시 본 화면은 집계하지 않게 처리했습니다. 가짜 GA로 이벤트 개수를 확인하고 테스트 7개를 추가했습니다.",
        evidence: { label: "PR #59", href: "https://github.com/think2output/feelm/pull/59" },
      },
      {
        title: "Playwright 테스트 첫 실행에서 24개 실패",
        problem: "서버를 실제로 부르면 결과가 매번 달라지고 비용이 들었습니다.",
        solution:
          "서버 응답을 가짜로 끼우고 바깥 요청을 모두 막았습니다. 실패 원인이 화면이 아니라 테스트 쪽 실수임을 좁혀 찾아 폰과 PC에서 86개 통과로 마무리했습니다.",
        evidence: { label: "PR #44", href: "https://github.com/think2output/feelm/pull/44" },
      },
    ],
    results: [
      { text: "내 직군 지표(추천 요청 중 오류 없이 결과가 나온 비율, 목표 95% 이상)와 팀 개선 전후 비교는 3차 개선 때 측정해 추가할 예정입니다." },
    ],
    retro: {
      good: "완료 기준과 조심할 곳을 프롬프트에 적으면 AI가 그 부분을 테스트로 증명해 온다는 것을 배웠습니다. (위임로그 [33])",
      regret:
        "탭이 가려진 상태에서 나던 오류를 AI가 고쳤지만, 그 상황을 직접 재현해 확인하지 못한 채 넘어간 적이 있습니다. (위임로그 [10], PR #29)",
      next: "AI에게 \"무엇을 직접 확인했는지\"를 따로 묻고, 직접 확인하기 어려운 경우에는 확인 방법을 PR에 남겨 리뷰어가 검증할 수 있게 합니다.",
    },
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
