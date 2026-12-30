# JT. Maker's Catalog

최종택의 개인 포트폴리오이자, 직접 만들고 출시한 제품을 모아 둔 카탈로그입니다.

- 출시 앱은 출시 상태와 지원 플랫폼을 표시하고 각 프로젝트 상세로 연결합니다. 가격이나 무료 이용 범위를 일괄적으로 표시하지 않습니다.
- 제작자 소개에는 협업 가능 시점을 명시합니다. 현재 안내는 2027년 3월부터이며 구체적인 일정은 이메일로 문의할 수 있습니다.
- 글과 기록에는 제품을 만들고 운영하며 배운 점과 일상에서 출발한 과학·수학 탐구를 쌓습니다.

## 문구 원칙

쇼핑몰 분위기는 카탈로그 구성과 시각 디자인으로 표현합니다. 앱 설명은 사용자가 할 수 있는 일을 중심으로 쓰고, 제작자를 상품에 빗댄 매진·품절 표현은 사용하지 않습니다.

## 글과 기록

글은 `src/posts/YYYY-MM-DD-slug.md`에 작성합니다. 글 주소는 `/profile/blog/<slug>/`이며, 파일명(슬러그)을 유지하면 변하지 않습니다. 기존 `#/blog/<slug>` 공유 링크도 브라우저에서 새 주소로 이동합니다.

- 필수: `title`, `date` (YYYY-MM-DD 문자열)
- 선택: `description`, `tags`, `category`, `series`, `featured`
- 대표 이미지: `cover` (public 기준 상대 경로), `coverAlt`, `coverCaption`
- 본문 이미지: Markdown 이미지의 선택적 title을 캡션으로 표시합니다.
- 수식: 인라인 `$...$`, 블록 `$$...$$` (KaTeX)
- 광학 실험: `pinhole-demo`, `bokeh-demo` 언어를 지정한 코드 블록을 사용합니다. 다른 글에는 기본 코드 블록이 그대로 표시됩니다.

과학 글은 일상의 질문에서 출발하되, 필요한 곳에 그림과 수식, 참고 자료를 덧붙입니다.

## 기술 구성

React · TypeScript · Vite · Tailwind CSS · React Router

## Local development

```bash
yarn install --frozen-lockfile
yarn dev
```

## Build

```bash
yarn build
```

GitHub Pages 배포를 위해 Vite base path는 `/profile/`로 설정되어 있습니다.

### 정적 HTML 생성 (SSG)

`yarn build`는 Vite 클라이언트 번들과 빌드 전용 SSR 번들을 생성한 후, React 페이지를 `dist/<path>/index.html`로 사전 렌더링합니다. Markdown 본문과 제목, canonical, 공유용 Open Graph 메타데이터 및 글별 BlogPosting JSON-LD는 초기 HTML에 포함됩니다. React hydration으로 시뮬레이션과 분류 버튼을 활성화합니다.

- 글 추가 시 기존 Markdown 파일 규칙을 따르면 정적 페이지와 `dist/sitemap.xml`에 자동 반영됩니다.
- 새로운 고정 페이지는 `src/App.tsx`에 라우트를 추가하고 `scripts/prerender.mjs`의 정적 라우트 목록에도 등록합니다.
- `scripts/verify-static.mjs`는 빌드 후 실제 HTML의 본문, canonical, 메타데이터, 내부 링크 및 글의 이미지 경로를 검사합니다.
- GitHub Pages만 사용하며 요청 시 실행되는 서버는 없습니다.
