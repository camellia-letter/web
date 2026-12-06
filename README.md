# 카멜리아레터 web

비상업 청첩장 플랫폼 카멜리아레터의 웹 프론트엔드입니다. 하객이 보는 청첩장 페이지와 로그인을 맡습니다.

## 프로젝트 소개

카멜리아레터는 비상업 청첩장 플랫폼입니다. 실제 결혼식에서 하객 약 500명이 사용한 개인 청첩장 [your-wedding](https://github.com/rebi13/your-wedding)(Next.js, Supabase)을 바탕으로, 한 사람만을 위한 청첩장을 여러 사람이 각자 만들 수 있는 플랫폼으로 넓혔습니다. 웹, 관리자, API를 레포로 나누고 공유 타입 패키지를 버전으로 관리해서, 여러 앱이 같은 타입을 쓰게 했습니다.

## 레포 구성

모노레포가 아닌 멀티레포입니다. 네 레포는 각각 따로 빌드하고 배포합니다.

| 레포 | 역할 | 스택 | 배포 |
| --- | --- | --- | --- |
| **[web](https://github.com/camellia-letter/web)** | 하객이 보는 청첩장 페이지, 소셜 로그인, 내 청첩장 목록 | Next.js 15, NextAuth | Vercel |
| [admin](https://github.com/camellia-letter/admin) | 청첩장 블록 편집기와 관리자 화면(사용자 승인 등) | React, Vite, React Query | Vercel |
| api (비공개) | 청첩장, 방명록, RSVP, 사진 업로드, 사용자 승인 API | NestJS, Prisma, PostgreSQL | Cloudtype |
| [shared-types](https://github.com/camellia-letter/shared-types) | 세 앱이 함께 쓰는 타입과 Zod 스키마 패키지 | TypeScript, Zod | GitHub Packages |

업로드한 이미지는 Cloudflare R2에 저장합니다.

## 타입 공유 흐름

```mermaid
flowchart LR
    T["shared-types<br/>@camellia-letter/shared-types"] -->|"npm version, npm publish"| R[("GitHub Packages")]
    R -->|"npm install"| W["web"]
    R -->|"npm install"| A["admin"]
    R -->|"npm install"| P["api"]
```

타입을 바꿀 때는 shared-types에서 버전을 올려 배포하고, web, admin, api가 각자 `package.json`의 버전을 올려서 받습니다. 지금은 세 레포 모두 1.3.1을 씁니다.

---

## 이 레포가 하는 일

- **청첩장 페이지** (`/invitation/[id]`): 청첩장에 담긴 블록을 순서대로 그립니다.
- **소셜 로그인과 대시보드** (`/dashboard`): NextAuth로 로그인하고 내 청첩장 목록을 봅니다. 승인 대기나 거부 상태인 계정에는 그에 맞는 안내 화면을 보여 줍니다.
- **RSVP 목록** (`/rsvp-list/[id]`): 비밀번호를 확인한 뒤 참석 응답을 모아 봅니다.
- **공유와 지도**: 카카오톡 공유, 카카오맵과 네이버 지도 길 안내
- **스냅 업로드**: 하객이 청첩장에서 바로 결혼식 사진을 올립니다.

청첩장 편집은 admin에서 합니다. 대시보드에서 편집 버튼을 누르면 API에서 받은 JWT를 붙여 admin 편집기로 넘어갑니다.

## 폴더 구조

```
src/
├── app/                  # App Router 페이지 (invitation, dashboard, rsvp-list, auth)
├── auth.ts               # NextAuth 설정 (Google, Kakao, Naver)
├── components/
│   ├── BlockRenderer.tsx # 블록 타입에 맞는 컴포넌트를 고르는 곳
│   ├── blocks/           # 블록 컴포넌트 (HEADER, HERO, MAP, GALLERY, SNAP_UPLOAD 등)
│   └── auth/             # 승인 대기, 거부 안내 화면
├── lib/api.ts            # API 호출
└── hooks/, contexts/, utils/
```

## 블록 구조

청첩장 본문은 `blocks` 배열입니다. 블록 하나는 `type`(HEADER, HERO, MAP 등 13종)과 그 타입의 `data`를 가집니다. `BlockRenderer`가 `type`을 보고 `components/blocks/`의 컴포넌트를 고릅니다.

- 블록 타입과 데이터 모양(`BlockType`, `InvitationBlock`)은 shared-types에서 가져옵니다. admin 편집기가 저장한 블록을 web이 같은 정의로 읽습니다.
- 헤더나 인사말처럼 가벼운 블록은 바로 불러오고, 지도, 갤러리, 방명록처럼 무거운 블록은 `next/dynamic`으로 나중에 불러옵니다.

## 주요 결정

- **공유 타입은 소스가 아니라 패키지로 받습니다.** 블록 타입 같은 공용 정의는 이 레포에서 고치지 않고, shared-types에서 버전을 올린 뒤 이 레포의 의존성 버전을 올립니다.
- **변경 뒤에는 `typecheck`, `lint`, `test`를 모두 돌립니다.** 자세한 작업 규칙은 [AGENTS.md](./AGENTS.md)와 [docs/WORK_RULES.md](./docs/WORK_RULES.md)에 있습니다.

## 실행 방법

shared-types가 GitHub Packages에 있어서, 설치할 때 `read:packages` 권한이 있는 GitHub 토큰이 필요합니다.

```bash
export NPM_TOKEN=<GitHub 토큰>   # .npmrc가 이 값을 읽습니다
npm install
cp .env.example .env              # 값 채우기
npm run dev                       # http://localhost:4000
```

| 환경 변수 | 용도 |
| --- | --- |
| `NPM_TOKEN` | shared-types 설치 |
| `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_BASE_URL`, `NEXT_PUBLIC_ADMIN_URL` | API, 웹, 관리자 주소 |
| `DATABASE_URL`, `NEXTAUTH_URL`, `NEXTAUTH_SECRET` | NextAuth |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `KAKAO_CLIENT_ID`, `KAKAO_CLIENT_SECRET`, `NAVER_CLIENT_ID`, `NAVER_CLIENT_SECRET` | 소셜 로그인 (쓰는 것만) |
| `NEXT_PUBLIC_KAKAO_JS_KEY`, `NEXT_PUBLIC_KAKAO_TEMPLATE_ID`, `NEXT_PUBLIC_NAVER_MAP_CLIENT_ID` | 카카오 공유, 지도 |

검사 명령: `npm run typecheck`, `npm run lint`, `npm run test`

## 배포

Vercel에 배포합니다. `main`에 푸시하면 자동으로 배포됩니다. `vercel.json`의 설치 단계에서 `setup-npmrc.sh`가 `NPM_TOKEN`으로 `.npmrc`를 만든 뒤 `npm install`을 실행합니다.

## 관련 레포

- [admin](https://github.com/camellia-letter/admin): 청첩장 편집기와 관리자 화면
- api (비공개): API 서버
- [shared-types](https://github.com/camellia-letter/shared-types): 공유 타입 패키지
