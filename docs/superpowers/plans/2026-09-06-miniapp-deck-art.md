# 미니앱 덱과 아트 계획

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 미니앱이 카드 그림과 토스 디자인 시스템으로 그려지게 한다. 지금은 흐름만 도는 와이어프레임이고, 해석문 정본은 이미 붙어 있다 — **없는 것은 아트와 겉모습뿐이다.**

**Architecture:** 아트 경로 규칙은 웹의 `deckArtSrc`를 그대로 쓰고 **베이스 주소만 미니앱이 정한다.** 클래식 78장은 번들에 넣고 프리미엄 3종은 운영 사이트에서 받는다(설계 T11). 겉모습은 TDS 2.5.1로 올린다 — U2가 닫혔다.

**Tech Stack:** `@toss/tds-mobile`·`@toss/tds-mobile-ait` 2.5.1, `@emotion/react@^11`, React 18, Vite, Vitest

## 상위 문서

- 설계: [`../specs/2026-08-25-apps-in-toss-miniapp-design.md`](../specs/2026-08-25-apps-in-toss-miniapp-design.md) — **§3.5(React 두 벌)·§3.7(TDS 버전)·T11(자산)을 먼저 읽는다**
- 선행 계획: [`2026-08-25-apps-in-toss-foundation.md`](2026-08-25-apps-in-toss-foundation.md)(완료), [`2026-08-26-apps-in-toss-screens.md`](2026-08-26-apps-in-toss-screens.md)(완료)
- 리포 규약: [`../../../AGENTS.md`](../../../AGENTS.md) — **카드 아트 절과 해석문 절**

**이 계획은 설계가 "계획 3(덱과 아트)"라고 부른 자리다.** TDS 도입을 여기에 함께
넣는다. 계획 2가 TDS를 미룬 이유는 U2(2.4.1 대 2.5.1)가 열려 있어서였고 그것이
2026-09-06에 닫혔다(§3.7). 인라인 스타일 위에 아트만 얹으면 겉모습을 두 번 만들게
된다.

## Global Constraints

**모든 태스크의 요구사항에 암묵적으로 포함된다.**

- **`npx`는 이 환경에서 죽는다.** 항상 `./node_modules/.bin/<도구>`.
- **`src/` 아래 웹 코드를 고치지 않는다.** 공유는 기존 별칭(`@data/*`·`@lib/*`)으로 **읽기만** 한다.
- **아트는 이 리포에서 고칠 수 없다.** 프레임·번호·카드명까지 구워져 나온 완성본이고 앱은 배치만 한다. 명패가 틀렸다면 그것은 `docs/deck-title-ko-fixes.md`의 일이지 이 계획의 일이 아니다.
- **`src/data/`의 해석문 정본을 건드리지 않는다.** 이 계획은 글을 한 줄도 새로 쓰지 않는다. 카피가 필요하면 이미 있는 문장을 쓴다.
- **React 컴포넌트는 유닛테스트하지 않는다.** 순수 로직만 `*.test.ts`, 화면은 브라우저로 확인한다.
- **진단 전에 `miniapp/node_modules/.vite`를 지운다.** Vite의 의존성 사전번들 캐시가 낡으면 이미 고친 "Invalid hook call"이 되살아난 것처럼 보인다(§3.5 각주). 캐시를 지우지 않고 훅 오류를 보고하지 않는다.
- **콘솔 오류는 세션 누적이다.** AIT Devtools 브라우저의 콘솔 버퍼는 새로고침해도 이전 것을 안고 간다. 오류를 판정할 때는 **현재 세대의 `?v=` 해시**가 붙은 항목만 본다. 확실히 하려면 **새 탭에서 열어** 빈 버퍼로 본다.
- **지연 로딩은 화면이 보이지 않으면 시작조차 하지 않는다.** `document.visibilityState`가 `hidden`이면 브라우저가 `loading="lazy"` 이미지를 미룬다. 창이 가려진 채로 도감을 열면 **78장 중 0장 로드**로 보이는데, 이것은 코드가 아니라 관측 환경이다. **스크롤을 한 번 준 뒤에 다시 센다** — 2026-09-06에 그렇게 하자 78장이 전부 들어왔다. `loading="lazy"`가 없는 이미지(결과 화면의 카드)는 같은 조건에서도 바로 받으므로, 둘을 비교하면 어느 쪽인지 갈린다.
- 커밋 메시지는 한국어 평서형 제목 한 줄 + 이유. 끝에 `Co-Authored-By: Claude Opus 5 <noreply@anthropic.com>`.

---

## 아트에 대해 이미 정해져 있는 것

**새로 정하지 말 것. 아래는 웹과 설계에 이미 있다.**

**경로 규칙은 `@data/decks`의 `deckArtSrc(deckId, card)` 하나뿐이다.** 클래식은
`card.image`(`/tarotdeck/thefool.jpeg` 같은 레거시 파일명), 나머지는
`/decks/<deckId>/art/<slug>.webp`를 돌려준다. **미니앱은 이 함수를 다시 만들지
않는다.** 파일명 규칙을 복제하면 덱이 추가될 때 두 곳이 어긋난다.

**돌려주는 값은 `/`로 시작하는 절대 경로다.** 웹의 `public/`을 기준으로 한 것이라
미니앱에서는 그대로 쓸 수 없다. **베이스를 앞에 붙이는 일만 미니앱이 한다.**

**클래식만 번들에 넣는다(T11).** 클래식 78장이 3.5MB, 프리미엄 3종이 38MB다.
넷 다 넣으면 41.5MB — 100MB 한도 안이지만 토스 문서가 "최소 리소스만 번들,
대용량은 외부 스토리지"를 권한다. 클래식은 기본 덱이라 첫 화면에서 바로 필요하고,
프리미엄은 고른 사람만 받으면 된다.

**프리미엄의 외부 주소는 운영 사이트다.** `https://arca.realm.ai.kr`가 이미 같은
자산을 서빙한다(2026-09-06 확인: `/tarotdeck/thefool.jpeg` 200 image/jpeg,
`/decks/chuchu-tarot-v1/art/ace-of-cups.webp` 200 image/webp). 자산을 새로 올리거나
별도 버킷을 만들지 않는다. `<img>`는 CORS 대상이 아니라 헤더 작업도 없다.

**덱마다 뒷면 그림이 있다.** `@data/decks`의 `cardBack`이 프리미엄 3종에 있고
클래식에는 없다 — 없는 덱은 CSS 뒷면으로 떨어진다. 이것도 웹의 현행 규칙이다.

**카드 아트는 전부 정지 이미지다**(2026-09-06 확인, ANMF 없음). 히어로 이미지의
애니메이션 함정은 이 계획에 없다.

## File Structure

| 파일 | 책임 |
|---|---|
| `miniapp/src/art/artSrc.ts` | **순수 로직.** `deckArtSrc` 결과에 베이스를 붙여 최종 URL을 만든다 |
| `miniapp/src/art/artSrc.test.ts` | 위 순수 로직의 시험 |
| `miniapp/src/art/CardArt.tsx` | 카드 한 장을 그리는 공통 컴포넌트. 실패하면 이름으로 후퇴 |
| `miniapp/public/tarotdeck/` | 클래식 78장 번들 자리 |
| `miniapp/src/main.tsx` | TDS 프로바이더 마운트 (기존 파일 수정) |
| `miniapp/src/screens/*.tsx` | 아트와 TDS 적용 (기존 파일 수정) |

`artSrc.ts`를 따로 두는 이유는 **베이스 선택이 시험 가능한 규칙**이기 때문이다.
컴포넌트 안에 삼항으로 묻으면 클래식/프리미엄 분기를 브라우저로만 확인하게 된다.

---

### Task 1: TDS를 올린다

아트보다 먼저다. 겉모습의 바닥이 정해져야 카드가 어디에 놓일지 정해진다.

**Files:**
- Modify: `miniapp/src/main.tsx`
- Modify: `miniapp/package.json` (필요하면 `@toss/tds-colors` 추가)

**Interfaces:**
- Consumes: `@toss/tds-mobile-ait`의 `TDSMobileAITProvider`, `apps-in-toss.config.ts`의 `brand.primaryColor`
- Produces: 모든 화면이 TDS 컨텍스트 안에서 렌더된다

- [ ] **Step 1: 프로바이더를 붙인다**

`miniapp/src/main.tsx`. 공식 스캐폴드(`create-ait-app`의 `react-ts-tds`)와 같은 모양으로 둔다 — 색은 설정 파일에서 가져오고 따로 적지 않는다.

```tsx
import { TDSMobileAITProvider } from "@toss/tds-mobile-ait";
import { createRoot } from "react-dom/client";
import App from "./App";
import config from "../apps-in-toss.config";

const container = document.getElementById("root");
if (container) {
  createRoot(container).render(
    <TDSMobileAITProvider brandPrimaryColor={config.brand?.primaryColor}>
      <App />
    </TDSMobileAITProvider>,
  );
}
```

`StrictMode`는 넣지 않는다 — 계획 2가 그렇게 두었고 이 계획이 바꿀 이유가 없다.

- [ ] **Step 2: 마운트를 확인한다**

```bash
rm -rf miniapp/node_modules/.vite
```

개발 서버를 띄우고 브라우저에서 확인한다.

- 화면이 그대로 뜬다
- **Invalid hook call이 없다** — 현재 세대 `?v=` 해시 기준
- `SafeAreaInsets를 가져오는 중 에러`는 **나올 수 있다.** 설계 §6 U6에 적힌 알려진 항목이고 렌더를 막지 않는다. 실기기 확인 전까지 이것으로 롤백하지 않는다

훅 오류가 실제로 난다면 `resolve.dedupe`가 듣지 않는 것이다. §3.5로 돌아가고, **TDS 버전을 먼저 의심하지 않는다** — 2.4.1과 2.5.1은 peer가 같다(§3.7).

- [ ] **Step 3: 화면을 TDS로 옮긴다**

**전면 리디자인이 아니다.** 손으로 만든 것 중 TDS에 같은 것이 있는 자리만 바꾼다.

| 지금 | TDS |
|---|---|
| `<h1 style={{fontSize:22}}>` + 설명 문단 | `Top` + `Top.TitleParagraph` / `Top.SubtitleParagraph` |
| `<button style={{padding:12}}>` | `Button` (`variant`는 위계에 맞게) |
| 인라인 `style` 색·간격 | TDS 토큰 |

**바꾸지 않는 것:** 문구, 화면 전환 구조, 상태 로직. 이 태스크는 겉모습만 만진다.

- [ ] **Step 4: 타입과 회귀를 확인하고 커밋한다**

```bash
./node_modules/.bin/tsc --noEmit -p miniapp/tsconfig.json
./node_modules/.bin/vitest run --root miniapp
```

Expected: 무출력, 미니앱 시험 전부 통과

```bash
git add miniapp/
git commit -m "$(cat <<'EOF'
미니앱을 토스 디자인 시스템 위에 올린다

인라인 스타일로 둔 이유였던 TDS 버전 미결(U2)이 2.5.1로 닫혔다. 아트를
얹기 전에 겉모습의 바닥을 먼저 정한다.

Co-Authored-By: Claude Opus 5 <noreply@anthropic.com>
EOF
)"
```

---

### Task 2: 아트 주소를 정하는 규칙

화면이 없다. **산출물은 시험 가능한 URL 규칙**이다.

**Files:**
- Create: `miniapp/src/art/artSrc.ts`
- Test: `miniapp/src/art/artSrc.test.ts`

**Interfaces:**
- Consumes: `@data/decks`의 `deckArtSrc`·`deckById`, `@data/cards`의 `Card`
- Produces:
  - `BUNDLED_DECK_IDS: readonly string[]` (= `["classic"]`)
  - `REMOTE_ART_BASE: string` (= `"https://arca.realm.ai.kr"`)
  - `artUrl(deckId: string, card: Card): string`
  - `cardBackUrl(deckId: string): string | null`

- [ ] **Step 1: 실패하는 시험을 쓴다**

`miniapp/src/art/artSrc.test.ts`. 확인할 것:

- 클래식 카드는 **베이스 없이** `/tarotdeck/...`로 남는다 (번들에 있으므로)
- 프리미엄 카드는 `https://arca.realm.ai.kr/decks/<deckId>/art/<slug>.webp`가 된다
- 프리미엄 뒷면은 `https://arca.realm.ai.kr/decks/<deckId>/card-back.webp`가 된다
- 클래식 뒷면은 `null`이다 (`cardBack`이 없다 — CSS 뒷면으로 떨어진다)
- 모르는 `deckId`가 와도 던지지 않는다 — 저장값은 믿지 않는다(계획 2의 규칙). `deckById`의 후퇴 동작을 따른다
- **경로를 문자열로 재조립하지 않는다.** 시험도 `deckArtSrc`의 결과를 기준으로 쓴다

- [ ] **Step 2: 실행해서 실패를 확인한다**

```bash
./node_modules/.bin/vitest run --root miniapp
```

Expected: `artSrc.test.ts` 실패

- [ ] **Step 3: 규칙을 구현한다**

`miniapp/src/art/artSrc.ts`. 핵심은 한 줄이다 — **번들된 덱이면 그대로, 아니면 앞에 베이스를 붙인다.** 왜 이렇게 나뉘는지(T11)를 주석으로 남긴다.

- [ ] **Step 4: 통과를 확인한다**

```bash
./node_modules/.bin/vitest run --root miniapp
```

Expected: 전부 통과

---

### Task 3: 클래식 78장을 번들에 넣는다

**Files:**
- Create: `miniapp/public/tarotdeck/` (78장)
- Modify: 필요하면 `miniapp/vite.config.ts`

- [ ] **Step 1: 자산이 미니앱에서 보이게 한다**

**같은 파일을 리포에 두 벌 두지 않는다.** 심볼릭 링크를 먼저 시도한다.

```bash
mkdir -p miniapp/public
ln -s ../../public/tarotdeck miniapp/public/tarotdeck
```

- [ ] **Step 2: 개발 서버에서 실제 이미지가 오는지 확인한다**

```bash
curl -s -D- -o /dev/null http://localhost:3000/tarotdeck/thefool.jpeg | head -3
```

Expected: `200` + **`Content-Type: image/jpeg`**

> **`200`만 보고 통과시키지 않는다.** Vite는 없는 경로에 `index.html`을 200으로
> 돌려준다. 2026-09-06에 확인한 실패 모양이 정확히 그것이었다 — `200`이지만
> `Content-Type: text/html`. **Content-Type을 봐야 판정이 된다.**

- [ ] **Step 3: 빌드 결과에도 들어가는지 확인한다**

```bash
cd miniapp && ../node_modules/.bin/vite build && ls dist/tarotdeck | wc -l && du -sh dist
```

Expected: 78, 그리고 `dist` 크기가 3.5MB 남짓 늘어난다

**심볼릭 링크가 빌드에서 따라가지지 않으면** 링크를 지우고 복사로 바꾼다 —
`vite.config.ts`에 빌드 훅을 두어 `../public/tarotdeck`을 `dist/tarotdeck`으로
복사하고, `miniapp/public/tarotdeck`은 `.gitignore`에 넣는다. **웹의 `public/`이
정본이고 미니앱은 사본을 받는 쪽**이라는 방향만 지키면 어느 쪽이든 된다.

- [ ] **Step 4: 커밋**

---

### Task 4: 화면에 카드를 그린다

**Files:**
- Create: `miniapp/src/art/CardArt.tsx`
- Modify: `miniapp/src/screens/Draw.tsx`, `Result.tsx`, `Collection.tsx`, `Home.tsx`

**Interfaces:**
- Consumes: Task 2의 `artUrl`·`cardBackUrl`, `@data/cards`의 `cardBySlug`, `@data/ko`의 `koCards`
- Produces: `<CardArt deckId slug />` — 실패해도 화면이 비지 않는다

- [ ] **Step 1: 카드 컴포넌트를 만든다**

`miniapp/src/art/CardArt.tsx`.

- 비율은 **10:17**(덱 규격, `@data/decks`의 `productImageAspectRatio` 기본값과 같다)
- `alt`는 **한국어 카드 이름**. `koCards[slug].nameKo`
- **`onError`로 후퇴한다.** 프리미엄 아트는 네트워크 너머에 있다. 실패하면 지금과 같은 이름 텍스트를 그린다 — 계획 2가 만든 화면이 그대로 후퇴 지점이 된다
- 도감처럼 여러 장을 그리는 자리에는 `loading="lazy"`

- [ ] **Step 2: 드로우 화면 — 뒷면을 그린다**

7장의 빈 버튼을 덱 뒷면으로 바꾼다. `cardBackUrl(deckId)`가 `null`이면(클래식) 지금의 CSS 뒷면을 유지한다. **뒷면은 어느 카드인지 드러내지 않는다** — `alt`에 슬러그를 넣지 않는다.

- [ ] **Step 3: 결과 화면 — 앞면을 그린다**

제목 위에 카드 한 장. **역방향이면 180도 돌려 그린다**(`transform: rotate(180deg)`). 아트가 뒤집혀도 해석문 본문은 역방향 정본 그대로다 — 계획 2가 정한 규칙을 건드리지 않는다.

- [ ] **Step 4: 도감 — 78장을 그린다**

이름 목록을 그리드로 바꾼다. 만난 카드는 아트, 아직 아닌 카드는 뒷면 또는 흐린 처리 — **현행 웹의 `collectionVisibility` 규칙(클래식 78장 전면 공개)을 바꾸지 않는다.** 표시를 바꿀 뿐이다.

프리미엄 덱이 선택돼 있으면 78장을 전부 원격에서 받는다. **한 화면에서 78장을 동시에 요청하지 않도록** `loading="lazy"`를 반드시 넣는다.

- [ ] **Step 5: 브라우저에서 확인한다**

**네 덱을 모두 돌아본다.** 클래식은 번들, 나머지 셋은 원격이라 실패 모양이 다르다.

- 드로우: 덱을 바꾸면 뒷면이 바뀐다
- 결과: 정방향과 역방향의 그림 방향이 다르다
- 도감: 78장이 뜨고 스크롤이 끊기지 않는다
- **네트워크 탭**: 프리미엄 아트가 `arca.realm.ai.kr`에서 200으로 온다
- **오프라인**: AIT Devtools의 Network를 `OFFLINE`으로 두고 프리미엄 덱을 열었을 때 **빈 화면이 아니라 이름으로 후퇴**한다
- 콘솔 오류 없음 (U6의 SafeAreaInsets 제외)

- [ ] **Step 6: 전체 회귀를 확인하고 커밋한다**

```bash
./node_modules/.bin/tsc --noEmit && ./node_modules/.bin/vitest run
./node_modules/.bin/tsc --noEmit -p miniapp/tsconfig.json
./node_modules/.bin/vitest run --root miniapp
```

Expected: 웹 572개 그대로, 미니앱 전부 통과

---

## 이 계획의 완료 기준

다섯 다 만족해야 다음 계획으로 넘어간다.

1. 웹 무회귀 — `tsc --noEmit` 무출력 + `vitest run` **572개 그대로**
2. 미니앱 — `tsc`(미니앱 설정) 무출력 + `vitest run --root miniapp` 통과
3. **네 덱 모두** 드로우·결과·도감에서 그림이 나온다
4. **원격 자산이 죽어도 화면이 살아 있다** — 오프라인에서 이름으로 후퇴
5. `vite build`의 `dist`에 클래식 78장이 들어 있고, 프리미엄 아트는 **들어 있지 않다**(T11)

## 이 계획이 하지 않는 것

- 광고 — 계획 4
- 토스 로그인·계정 동기화 — 출시 이후
- 카드 아트 자체의 수정 — 별도 파이프라인의 일이다(AGENTS.md)
- 해석문·문구 변경 — 정본이다
- 프리미엄 소유 판정 — 미니앱은 덱 4종을 전부 연다(T10)
- U6(SafeAreaInsets) 해소 — 실기기 QR 테스트에서 확인할 항목이지 이 계획의 산출물이 아니다
