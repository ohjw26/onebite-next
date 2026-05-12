# onebite-next-page-router

한입 코딩(이정환님)의 *한 입 크기로 잘라먹는 Next.js* 강의 중 **Page Router** 파트(section 02) 학습용 저장소입니다.

도서 검색 페이지를 예제로 Next.js 14의 Page Router(`pages/` 디렉토리) 기반 라우팅, 데이터 페칭, 레이아웃, API Routes 등을 다룹니다.

## 기술 스택

- **Next.js** 14.2.35 (Page Router)
- **React** 18
- **TypeScript** 5
- **CSS Modules**
- **ESLint** (`eslint-config-next`)

## 시작하기

```bash
npm install
npm run dev
```

브라우저에서 http://localhost:3000 접속.

### 스크립트

| 명령 | 설명 |
|---|---|
| `npm run dev` | 개발 서버 실행 |
| `npm run build` | 프로덕션 빌드 |
| `npm run start` | 빌드된 앱 실행 |
| `npm run lint` | ESLint 검사 |

## 디렉토리 구조

```
src/
├── pages/
│   ├── _app.tsx              # 전역 App 컴포넌트, 글로벌 레이아웃 주입
│   ├── _document.tsx         # 커스텀 Document
│   ├── 404.tsx               # 404 페이지
│   ├── index.tsx             # 메인 페이지 (도서 목록)
│   ├── index.module.css
│   ├── search.tsx            # 검색 페이지
│   ├── test.tsx              # 라우팅/기능 테스트용
│   ├── book/                 # 동적 라우팅 (도서 상세)
│   ├── api/                  # API Routes
│   └── fonts/
├── components/
│   ├── global-layout.tsx     # 모든 페이지 공통 레이아웃
│   ├── searchable-layout.tsx # 검색 가능 페이지 레이아웃 (중첩 레이아웃)
│   └── book-item.tsx         # 도서 아이템 카드
├── lib/                      # 유틸/데이터 페칭 헬퍼
├── mock/                     # 목 데이터
├── styles/                   # 전역 스타일
└── types.ts                  # 공용 타입 정의
```

## 학습 포인트

- `pages/` 기반 파일 시스템 라우팅
- 동적 라우팅 (`pages/book/[id].tsx` 등)
- `getStaticProps`, `getServerSideProps`, `getStaticPaths`를 통한 데이터 페칭
- `_app.tsx`, `_document.tsx` 커스터마이징
- Layout 패턴 (`Component.getLayout`을 이용한 중첩 레이아웃)
- API Routes (`pages/api/*`)
- CSS Modules와 `next/font`

## 관련 레포

- **App Router 파트**: [onebite-next-app-router](https://github.com/ohjw26/onebite-next-app-router) — 강의 후반 App Router로 마이그레이션한 버전
- **백엔드 API 서버**: [onebite-next-server](https://github.com/ohjw26/onebite-next-server) — 강의에서 제공한 NestJS + Prisma 기반 도서 API 서버 (Vercel 배포)
