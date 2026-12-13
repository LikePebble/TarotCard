# 미니앱 브랜드 스킨 계획

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 미니앱을 운영 중인 웹과 **같은 서비스로 보이게** 한다. 흐름·해석문·아트는 이미 들어갔고, 남은 것은 얼굴이다 — 지금은 TDS 기본 스킨이라 흰 바탕에 산세리프고, 웹은 촛불 켠 어두운 바탕에 명조다.

**Architecture:** 웹의 디자인 토큰을 미니앱으로 옮긴다. 값을 새로 정하지 않고 `src/app/globals.css`의 `@theme`에 있는 것을 그대로 쓴다. TDS는 걷어내지 않고 **어두운 색 스킴으로 돌려** 그 위에 브랜드 색과 서체를 얹는다.

**Tech Stack:** TDS 2.5.1(`ColorSchemeArea`), 자체 호스팅 woff2 2종, Vite

## 상위 문서

- 설계: [`../specs/2026-08-25-apps-in-toss-miniapp-design.md`](../specs/2026-08-25-apps-in-toss-miniapp-design.md)
- 선행 계획: [`2026-09-06-miniapp-deck-art.md`](2026-09-06-miniapp-deck-art.md)(완료)
- 리포 규약: [`../../../AGENTS.md`](../../../AGENTS.md)

## Global Constraints

- **문구를 바꾸지 않는다.** 이 계획은 색·서체·간격만 만진다. 웹에 더 나은 문장이 있어도 옮겨오지 않는다 — 미니앱 문구는 계획 2가 정했고, 카피 변경은 별도 승인 사항이다.
- **해석문 정본은 손대지 않는다.**
- **`src/` 아래 웹 코드를 고치지 않는다.** 토큰과 서체 파일은 **읽기만** 한다.
- **디자인 값을 새로 만들지 않는다.** 웹에서 실측한 값을 쓴다(아래 표).
- `npx`는 죽는다. `./node_modules/.bin/<도구>`.
- 진단 전에 `miniapp/node_modules/.vite`를 지운다. 콘솔은 새 탭에서 빈 버퍼로 본다. 지연 로딩은 창이 가려지면 시작하지 않는다(선행 계획의 Global Constraints).

---

## 웹에서 실측한 값 (2026-09-06, 375px)

**이것이 이 계획의 사양이다. 눈대중으로 바꾸지 않는다.**

| 자리 | 값 |
|---|---|
| 바탕 | `#14110d` (ink-0) |
| 본문 글자 | `#ece5d8` (cream) |
| 보조 글자 | `#9a8f7c` (muted) |
| 해석문 글자 | `#c8bfae` (body) |
| 강조 | `#c9a24b` (gold) / `#e0c078` (gold-soft) |
| 선 | `rgba(236, 229, 216, 0.1)` |
| 제목 서체 | HeirofLight 600 |
| UI 서체 | Chosun Centennial 400 |
| 해석문 서체 | Nanum Myeongjo 400 |
| 화면 여백 | `20px 24px 32px` |
| 홈 제목 | 34px / 1.3 |
| 화면 제목 | 27px |
| 주제 라벨 | 21px HeirofLight |
| 본문·설명 | 16px Chosun |
| 해석문 | 15px / 24px Nanum Myeongjo |
| 메타(횟수 등) | 13px muted |
| 주요 버튼 | gold 바탕, 글자 `#201808`, 반지름 999px, 높이 52, 15px |
| 목록 행 | 여백 `22px 4px`, 아래쪽 1px 선, 배경·반지름 없음 |
| 결과 카드 | 248 × 422 |
| 드로우 카드 | 112 × 190 |
| 도감 | 3열, 간격 `14px 12px`, 타일 104 × 176, 라벨 11px |

## 서체를 어떻게 넣나

`src/fonts/`의 woff2를 **그대로 쓴다**(`HeirofLight-Regular/Bold`, `Chosun-Regular`).
라이선스는 `src/fonts/README.md`에 있고 이 프로젝트의 임베딩 동의가 확보돼 있다.
합쳐 1.5MB이고 클래식 아트 3.5MB 옆에서 감당할 수 있다.

**해석문의 나눔명조는 번들하지 않는다.** 한글 전체를 넣으면 2.8MB다. 웹과 같이
구글 폰트에서 받고, 못 받으면 Chosun으로 떨어지게 둔다 — 서체가 늦어도 글은 읽힌다.

## File Structure

| 파일 | 책임 |
|---|---|
| `miniapp/src/theme.css` | 색·서체 토큰과 `@font-face`. 앱 전체의 바닥 |
| `miniapp/src/main.tsx` | `ColorSchemeArea theme="dark"` + CSS 불러오기 |
| `miniapp/src/ui/Screen.tsx` | 화면 껍데기(여백·제목). TDS `Top` 대신 쓴다 |
| `miniapp/src/screens/*.tsx` | 토큰 적용 |

---

### Task 1: 토큰과 서체

- [ ] **Step 1: `theme.css`를 만든다** — 웹 `@theme`의 값을 CSS 변수로 옮기고, `@font-face` 2종을 `../../src/fonts/*.woff2`로 건다. 구글 폰트의 나눔명조는 `@import`로 받는다.
- [ ] **Step 2: `main.tsx`에서 불러오고 `ColorSchemeArea theme="dark"`로 감싼다.**
- [ ] **Step 3: 바탕과 글자색이 실제로 바뀌었는지 브라우저에서 확인한다** — `body`의 계산된 배경이 `rgb(20, 17, 13)`이어야 한다.

### Task 2: 화면 껍데기

- [ ] **Step 1: `Screen.tsx`를 만든다** — `20px 24px 32px` 여백, 제목(27px HeirofLight), 보조 문구(13px muted).
- [ ] **Step 2: 네 화면의 `Top`을 `Screen`으로 바꾼다.** TDS `Top`은 흰 바탕 전제로 만들어져 어두운 바탕에서 대비가 어긋난다.

### Task 3: 화면별 적용

- [ ] **Step 1: 홈** — 주제 목록을 웹과 같은 편집형 행으로(여백 22/4, 아래 선). 덱 선택은 gold 테두리로 선택 상태를 드러낸다. 주요 버튼은 gold.
- [ ] **Step 2: 드로우** — 카드 112 × 190.
- [ ] **Step 3: 결과** — 카드 248 × 422 중앙, 제목 30px, 해석문 15/24 나눔명조.
- [ ] **Step 4: 도감** — 3열, 간격 14/12, 라벨 11px.

### Task 4: 확인과 빌드

- [ ] **Step 1: 브라우저에서 네 화면을 돈다.** 색·서체가 실제로 적용됐는지 계산된 스타일로 판정한다.
- [ ] **Step 2: 회귀** — 웹 572개, 미니앱 33개, 양쪽 `tsc`.
- [ ] **Step 3: `vite build`** — 서체가 `dist`에 실렸는지, 클래식 78장이 그대로인지 본다.

## 이 계획의 완료 기준

1. 웹 무회귀 + 미니앱 시험 통과 + 양쪽 `tsc` 무출력
2. 네 화면 모두 어두운 바탕·명조 서체로 그려진다
3. 실측 표의 값과 어긋나는 자리가 없다
4. `vite build`가 서체와 아트를 싣고 끝난다

## 실행하고 남긴 기록 (2026-09-06)

**TDS는 껍데기만 남았다.** 브랜드 스킨을 입히고 나니 화면에서 쓰는 TDS 컴포넌트가
하나도 없다 — `main.tsx`의 프로바이더와 `ColorSchemeArea`뿐이다. U2를 닫은 것이
헛일은 아니다. 그 결정이 없었으면 화면 작업 자체를 시작할 수 없었고, 프로바이더는
안전 영역과 AIT 연동을 위해 계속 필요하다. 다만 **다음 사람이 "TDS를 쓰기로
했는데 왜 안 쓰나"로 헷갈리지 않도록 여기 적어 둔다.** 웹과 같은 얼굴을 요구받는
이상 흰 바탕·산세리프를 전제한 컴포넌트는 자리가 없다.

**전역 스타일은 TDS가 런타임에 주입한다.** `body` 같은 선택자를 같은 구체성으로
쓰면 나중에 들어온 TDS가 이긴다. `theme.css`가 `html body`로 한 단계 올려 둔
이유이고, 이걸 모르면 "CSS가 안 먹는다"로 한참 헤맨다.

**역방향은 아트를 180도 돌린다.** 프레임과 카드명까지 함께 뒤집혀 어색해 보이지만
**웹이 그렇게 하고 있다**(`src/components/CardArt.tsx` — "별도 역방향 이미지는
없다"). 미니앱만 다르게 하면 두 앱이 갈린다. 바꾸려면 아트 파이프라인의 일이다.

**아트 보호 규칙(`art-guard`)을 함께 옮겼다.** 웹뷰에서는 길게 눌러 저장이 가장
손쉬운 유출 경로다. 완전히 막을 수는 없고, 손이 가장 덜 가는 경로만 막는다.

## 이 계획이 하지 않는 것

- 문구 변경 — 카피는 별도 승인 사항
- 웹의 촛불 히어로 이미지 이식 — 1.4MB이고 미니앱 첫 화면의 성격이 다르다
- 셔플 애니메이션 — 웹의 드로우 연출은 별도 계획
- 광고 — 계획 5
- 3카드·로그인·IAP — 설계가 범위 밖으로 둔 것들
