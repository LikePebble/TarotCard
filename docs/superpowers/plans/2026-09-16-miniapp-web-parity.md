# 미니앱 웹 동형 계획

**Goal:** 미니앱을 **웹 모바일 화면과 1:1**로 만든다. 지금 미니앱은 홈 히어로·셔플·탭바·MY·컬렉션 계층이 없고 화면 껍데기도 따로 만든 것이라, 사용자가 실기기에서 보고 "원본과 다르다"고 했다(2026-09-16). 이전 계획들이 히어로·셔플을 "하지 않는 것"으로 뺀 것은 사용자 결정이 아니었다. **원본 규칙을 따른다.**

**Architecture:** 화면을 다시 그리지 않고 **웹의 코드와 CSS를 옮긴다.** 미니앱에 Tailwind v4를 붙이고 `src/app/globals.css`를 그대로 가져와 같은 클래스명이 같은 값을 갖게 한다. 화면 파일은 웹 원문을 복사한 뒤 Next 의존(`next/link`·`next/image`·`useRouter`)과 계정·동기화 훅만 미니앱 어댑터로 바꾼다. 라이트 모드는 그 토큰 위에 팔레트 한 벌을 덮는다 — 컴포넌트는 팔레트를 모른다.

**Tech Stack:** Vite + React 18, Tailwind v4(`@tailwindcss/vite`), `motion`(웹과 같은 플립), `@phosphor-icons/react`(웹과 같은 아이콘), 자체 스택 라우터(의존성 없음)

## 상위 문서

- 설계: [`../specs/2026-08-25-apps-in-toss-miniapp-design.md`](../specs/2026-08-25-apps-in-toss-miniapp-design.md)
- 대체하는 계획: [`2026-09-06-miniapp-brand-skin.md`](2026-09-06-miniapp-brand-skin.md) — 그 계획의 `Screen.tsx`·`theme.css`·인라인 스타일은 이 계획이 걷어낸다
- 출시: [`../../release/miniapp-release-checklist.md`](../../release/miniapp-release-checklist.md)

## 사용자가 정한 것 (2026-09-16)

| 결정 | 값 |
|---|---|
| 범위 | 웹 모바일 1:1. **3카드만 제외**(설계 T7). 로그인·결제·광고는 기존 결정대로 다음 |
| 테마 | **라이트 기본, 다크 전환**. 토스 비게임 가이드("라이트 모드로 구현")를 따른다. MY에서 전환, 선택은 `Storage`에 |
| 히어로 | 웹의 `concept_candles.jpg`(790KB) + CSS 촛불 글로우를 **번들에 넣는다**. **라이트에서는 촛불 사진을 쓰지 않는다** — 어두운 사진은 밝은 바탕에서 검은 덩어리가 된다. 그 "아침" 대응으로 **같은 급의 사진**(`miniapp/public/hero/concept_morning.jpg`, 896×1200: 같은 정면 구도, 중앙 THE SUN, 창가 햇살)을 쓰고, 촛불 깜빡임 자리에 햇살 광선 흐름·먼지 입자·빛 번짐 CSS 레이어를 얹는다. 사진은 Codex(gpt-5.6-sol) 이미지 생성으로 3장 뽑아 A안을 골랐고 원본은 `~/Documents/Image-Gen/hero-light/`에 있다. SVG 라인아트로 대신하려던 첫 시도는 사용자가 반려했다(2026-09-17) — 타로를 뽑고 싶게 만드는 그림이 아니었다 |

## Global Constraints

- **문구를 새로 쓰지 않는다.** 웹의 한국어 문구를 그대로 옮긴다. 영어 분기는 옮기지 않는다(미니앱은 한국어).
- **`src/` 아래 웹 코드를 고치지 않는다.** 공유는 `shared-manifest`에 등록한 순수 모듈만. 화면·컴포넌트는 **복사**한다(React·Next에 묶여 있어 import할 수 없다).
- **디자인 값을 새로 만들지 않는다.** 클래스명을 웹에서 그대로 가져오면 값은 따라온다. `lg:` 분기는 미니앱에서 닿지 않으므로 지워도 되고 두어도 된다 — 지우지 않는다(원문 비교가 쉽다).
- 라이트 팔레트는 **토큰만** 바꾼다. 컴포넌트에 `data-theme` 분기를 넣지 않는다. 카드 뒷면·금색·아트는 두 테마에서 같다.
- `npx`는 죽는다. `./node_modules/.bin/<도구>`. 진단 전 `miniapp/node_modules/.vite` 삭제.
- React 컴포넌트는 유닛테스트하지 않는다. 라우터·테마 저장·티켓 같은 순수 로직만 `*.test.ts`.
- 커밋은 태스크마다. 한국어 평서형 제목 + 이유.

## 웹 모바일 화면 목록 (원본)

| 웹 경로 | 미니앱 화면 | 비고 |
|---|---|---|
| `/` | 홈 | 상단 워드마크 · 제목 "하루 한 장, 나를 비추는 카드" · 설명 · `리딩 시작하기` · 히어로 · 탭바 |
| `/reading` | 리딩 | FlowHeader(홈, 1/3) · 덱 패널(뒷면·이름·덱 바꾸기) · 오늘의 카드 패널(TypeCard) · ~~3카드 패널~~ |
| `/reading/focus` | 주제 | FlowHeader(리딩, 2/3) · 티켓 안내 · 6행(완료→결과, 소진→비활성) |
| `/reading/draw` | 드로우 | FlowHeader(질문, 3/3) · 셔플(`is-shuffling`, 화면 누르면 건너뜀) · 부채꼴 7장 · 가챠 리프트·글로우·플립 · 리빌 후 결과 |
| `/reading/[id]` | 결과 | `OneCardResult`: 아트 248px · 오늘의 카드/주제 · 카드명+영문+역방향 배지 · 해석문(역방향이면 정방향 토글) · 액션 · 일지 퀵노트 |
| `/collection` | 컬렉션 | 덱 4종 카드 목록(DeckCard) |
| `/collection/[deckId]` | 덱 상세 | 78장 그리드 · 만난 카드 표시 |
| `/collection/[deckId]/[slug]` | 카드 상세 | 아트 · 해석문 · 이전/다음 |
| `/my` | MY | 남은 횟수 · 일지 목록 진입 · **테마 전환(미니앱 전용)** · 약관·처리방침 |
| `/my/journal` | 일지 목록 | 날짜별 · 그날의 카드 |
| `/my/journal/[date]` | 일지 상세 | 그날의 리딩 · 본문 편집 |

로그인·동기화·계정 카드·프리미엄 잠금·광고 슬롯·분석(`track`)은 옮기지 않는다. 미니앱은 덱 4종을 전부 연다(T10).

## 라우터

의존성 없이 스택 하나. `navigate(route)`·`replace(route)`·`back()`·`useRoute()`. 경로는 문자열이 아니라 판별 유니온(지금 `App.tsx`의 `View`를 넓힌다). `backEvent`(토스 내비바·안드로이드 백)는 스택이 2 이상이면 `back()`, 1이면 리스너를 두지 않아 기본 동작(종료). 탭바는 `replace`로 루트를 갈아 끼운다(탭 간 이동이 스택에 쌓이지 않게 — 웹의 탭 이동도 히스토리를 쌓지만 미니앱은 뒤로가기가 종료와 맞닿아 있어 다르게 둔다).

## 테마

`styles.css`: `@import "tailwindcss"` + 웹 `globals.css` 원문. `@theme`의 `--color-*`가 CSS 변수로 나오므로 `html[data-theme="light"]`에서 그 변수를 덮는다. 폰트는 `@font-face`로 `../../src/fonts/*.woff2`. 나눔명조는 구글 폰트 `@import`(웹과 같이 못 받으면 조선으로 후퇴).

라이트 팔레트(이 계획이 정하는 유일한 새 값 — 금색은 그대로):

| 토큰 | 다크(웹) | 라이트 |
|---|---|---|
| ink-0 | `#14110d` | `#f7f2e8` |
| ink-1 | `#1a1611` | `#fbf8f1` |
| ink-2 | `#221d16` | `#f0e9db` |
| cream | `#ece5d8` | `#1d1812` |
| body | `#c8bfae` | `#3d3427` |
| muted | `#9a8f7c` | `#7a6f5c` |
| line | `rgba(236,229,216,.1)` | `rgba(29,24,18,.1)` |
| line-gold | `rgba(201,162,75,.35)` | `rgba(201,162,75,.45)` |
| gold / gold-soft | 그대로 | `#b8902f` / `#c9a24b` (밝은 바탕 대비) |

히어로의 가장자리 페더(`home-hero-edge-feather`)·그라데이션은 `ink-0`를 하드코딩(`rgba(20,17,13,…)`)하고 있어 라이트에서 변수로 바꾼 사본을 쓴다. 이것이 `globals.css` 원문에서 손대는 유일한 자리다.

## Tasks

### Task 1: 기반 — Tailwind·토큰·라우터·테마 저장
- `@tailwindcss/vite`, `motion`, `@phosphor-icons/react` 설치(미니앱 워크스페이스)
- `src/styles.css` (위), `src/theme/useTheme.ts`(Storage `arca:theme:v1`, 기본 `light`, `<html data-theme>`)
- `src/router.tsx` + `router.test.ts`
- `main.tsx`: `ColorSchemeArea` 제거, `TDSMobileAITProvider`만
- 확인: 빈 홈에서 `body` 배경이 라이트 `#f7f2e8`, 전환 시 `#14110d`

### Task 2: 공통 — TabBar·MobileTopBar·FlowHeader·CardBack·CardArt·HomeHero·JournalQuickNote
- 웹 원문 복사, `Link`→라우터, `Image`→`<img>`(아트 경로는 기존 `artSrc`)
- `shared-manifest`에 `draw-fan` 추가

### Task 3: 홈·리딩·주제
- 홈: 웹 `page.tsx` + `HomeHero` (팝업은 옮기지 않는다 — 웹 공지용)
- 리딩: 덱 패널 + 오늘의 카드 `TypeCard`(받은 카드 앞면 + 남은 뒷면, 티켓 안내). 3카드 패널 없음
- 주제: 6행, 완료→결과, 소진→비활성. 티켓은 `@lib/tickets-policy`(이미 공유)

### Task 4: 드로우·결과
- 드로우: 웹 `draw/page.tsx`의 **one 경로만** 복사. 셔플(2사이클/재뽑기 1사이클)·건너뛰기·가챠·플립·워치독 그대로. 기록은 `useStore.update`
- 결과: `OneCardResult` 복사(역방향 토글·배지·테마 문단), `ResultActions`는 웹의 액션 중 미니앱에 있는 것만(`다시 리딩`·`컬렉션에서 보기`), `JournalQuickNote`
- 재열람 경로(`/reading/[id]`)는 같은 컴포넌트

### Task 5: 컬렉션 3단
- 덱 목록(DeckCard) → 덱 상세 78장(만난 카드 표시, 기존 Collection 로직) → 카드 상세(아트·해석문·이전/다음)

### Task 6: MY·일지
- MY: 남은 횟수 · 일지 목록 · 테마 전환 · 약관·처리방침(웹 문서를 `LegalDocumentView`로 — 문구 원문)
- 일지 목록·상세: 웹 원문. 편집은 `useStore.update`

### Task 7: 정리·검증·빌드
- `screens/*` 옛 파일·`ui/Screen.tsx`·`theme.css` 삭제
- 양 테마에서 11화면 브라우저 확인(계산된 스타일로 색·서체 판정), `tsc`·`vitest` 양쪽, `vite build`(히어로·서체·78장 포함, 번들 크기)
- 출시 체크리스트 §1 갱신

## 완료 기준

1. 웹 무회귀 + 미니앱 시험 통과 + 양쪽 `tsc` 무출력
2. 표의 11화면이 모두 있고, 각 화면이 웹 모바일과 같은 클래스·문구·순서로 그려진다
3. 셔플 → 가챠 → 플립 → 결과가 웹과 같은 타이밍으로 돈다
4. 라이트 기본, MY에서 다크로 바꾸면 재접속 후에도 유지
5. `vite build`가 히어로·서체·클래식 78장을 싣고 끝난다
