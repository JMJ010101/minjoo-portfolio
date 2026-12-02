# 정민주 포트폴리오

프론트엔드 개발자 정민주의 포트폴리오 사이트입니다. Next.js(App Router) + TypeScript + Tailwind CSS v4로 만들었습니다.

## 실행

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # 배포용 빌드 확인
npm run lint
```

## 내용 고치기

화면에 나오는 문장은 모두 `src/data/portfolio.ts` 한 파일에 있습니다. 화면 코드는 건드리지 않고 이 파일만 고치면 됩니다.

- `profile`: 이름, 한 줄 소개, 연락처, 첫 화면의 근거 문장 3개, 기술 목록
- `projects`: 프로젝트별 요약, 내가 한 일, AI 사용 범위, 문제와 해결, 결과, 회고
- 문장에 `evidence`(근거 링크)를 넣으면 화면에서 형광펜 표시와 "근거:" 링크가 붙습니다. 근거가 없는 문장은 일반 글자로 나옵니다.
- 프로젝트를 추가하면 `/projects/<slug>` 페이지가 빌드할 때 자동으로 만들어집니다.

## 폴더

| 위치 | 역할 |
|---|---|
| `src/data/portfolio.ts` | 포트폴리오 내용과 타입 |
| `src/app/page.tsx` | 홈 (소개, 프로젝트, 기술) |
| `src/app/projects/[slug]/page.tsx` | 프로젝트 상세 (케이스 스터디) |
| `src/components/ClaimText.tsx` | 근거가 있는 문장에 형광펜과 출처 링크 표시 |

## 배포

GitHub에 올린 뒤 Vercel에서 레포를 연결하면 됩니다. 환경변수는 필요 없습니다.
