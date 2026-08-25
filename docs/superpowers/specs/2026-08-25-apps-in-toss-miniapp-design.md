# 인앱토스 미니앱 출시 설계

- 작성일: 2026-08-25
- 브랜치: `main`
- 상위 문서: [`2026-07-19-arcana-ia-design.md`](2026-07-19-arcana-ia-design.md) (D1 게스트 우선, §10 카피 가이드), [`2026-07-24-entitlement-collection-foundation-design.md`](2026-07-24-entitlement-collection-foundation-design.md)
- 외부 근거: [앱인토스 개발자센터](https://developers-apps-in-toss.toss.im/llms.txt) (2026-08-25 열람)
- 범위: 아르카를 토스 앱 안의 미니앱으로 출시한다. **웹 기능 전부에서 "과거·현재·미래"(3카드) 리딩만 제외**한다.

## 1. 배경

아르카는 Next.js 15 App Router **SSR** 앱이고 Vercel에서 돈다. 인앱토스 미니앱은
`.ait` **번들을 콘솔에 업로드**하는 방식이다(압축 해제 100MB 이하). 서버가 매
요청을 렌더하는 구조를 그대로 옮길 수 없다.

옮길 수 없는 것과 옮길 수 있는 것이 이미 갈라져 있다는 점이 이 설계의 출발점이다.

| | 현황 | 미니앱에서 |
|---|---|---|
| `src/data/` | 해석문 정본, 1.0MB, 전부 순수 데이터 | **그대로 공유** |
| `src/lib/` | 34개 중 25개가 react/next 무의존 | **순수 25개 공유** |
| `src/app/` | SSR 페이지·메타데이터·SEO | **재작성** |
| 카드 아트 | 클래식 3.5MB + 프리미엄 38MB | 클래식만 번들, 나머지 CDN |

즉 **공유하는 것은 UI가 아니라 데이터와 순수 로직**이다. React 버전이 갈려도
(웹 19 / 미니앱 18) 공유면에는 영향이 없다.

SEO는 미니앱에서 의미를 잃는다. 카드 상세 78쪽 색인은 **웹 쪽 자산으로 남고**
이 설계의 범위 밖이다.

## 2. 확정된 설계 결정 (Decision Log)

| # | 결정 | 값 |
|---|---|---|
| T1 | 코드 배치 | **무이동 워크스페이스.** 루트 Next.js는 그대로 두고 `miniapp/`만 추가한다. `src/data`·`src/lib`는 별칭으로 참조하고 **파일을 옮기지 않는다.** 해석문 정본이 한 벌로 남고 기존 572개 테스트가 이동 없이 두 앱을 지킨다 |
| T2 | 프레임워크 | `@apps-in-toss/web-framework` + `@toss/tds-mobile`·`@toss/tds-mobile-ait`, `@emotion/react@^11`, **React 18**. 설정은 `granite.config.ts`(`appName`·`displayName`·`icon`·`primaryColor`)가 콘솔 값과 일치해야 한다 |
| T3 | 인증 | **토스 로그인.** 클라이언트는 `appLogin()`으로 인가 코드만 받는다. 토큰 교환·사용자 정보 조회·복호화는 **반드시 서버**에서 한다 |
| T4 | 수집 정보 | **`userKey`만 쓴다.** `ci`·`name`·`phone`·`birthday`·`gender`는 **받지 않는다.** 타로 해석에 쓰이지 않는 정보이고, 받는 순간 복호화 키 관리·처리방침·심사 부담이 모두 늘어난다 |
| T5 | 계정 매핑 | Supabase에 **`(app_id, user_key)` 복합키**로 매핑한다. `userKey`는 앱 단위 식별자라 앱이 다르면 같은 사람도 값이 다르다 — 단독 primary key로 쓰지 않는다 |
| T6 | 파트너 서버 | 기존 Next.js의 **`/api/toss/*` 라우트**가 맡는다. 토스 로그인과 IAP 검증이 **같은 mTLS 인증서**를 쓰므로 서버를 나눌 이유가 없다. **Node.js 런타임 고정**(Edge는 클라이언트 인증서 불가) |
| T7 | 리딩 범위 | **"오늘의 카드"(`spread="one"`)만.** "과거·현재·미래"(`spread="three"`)는 미니앱에 넣지 않는다. `tickets.ts`가 이미 `"one"`만 다루므로 티켓 로직에 변경이 없다 |
| T8 | 하루 횟수 | **하루 3회.** 상수를 새로 만들지 않고 `DAILY_TICKETS_BASE`(2) + `SIGNED_IN_BONUS`(1)를 재사용한다. 미니앱은 토스 로그인을 전제하므로 항상 3회다 |
| T9 | 클래식 덱 | **78장 전부 공개.** 뽑지 않아도 도감에서 볼 수 있다. 현행 `collectionVisibility`가 이미 이렇게 동작하므로 변경 없음 |
| T10 | 프리미엄 덱 수집 | **구매해도 도감은 뽑은 카드만 채워진다.** ⚠️ **웹의 현행 정책·정본 카피와 어긋난다 — §6 미해결 결정 참조** |
| T11 | 자산 | 클래식 78장(3.5MB)만 번들에 넣는다. 프리미엄 덱 3개(각 11~15MB)는 **구매 후 CDN 다운로드**. 토스 문서가 "최소 리소스만 번들, 대용량은 외부 스토리지" 를 권한다 |
| T12 | 결제 | **일회성 구매(`createOneTimePurchaseOrder`)**. 구독은 쓰지 않는다. 디지털 상품이므로 IAP만 허용되고 외부 결제는 불가 |
| T13 | SEO | **범위 밖.** 메타데이터·구조화 데이터·사이트맵은 미니앱에 넣지 않는다 |

## 3. 구조

```
TarotCard/
  src/                    ← 웹 (현행 유지: Next 15 / React 19 / Tailwind 4)
    data/                 ← 해석문 정본            [양쪽 공유]
    lib/                  ← 순수 로직 25개         [양쪽 공유]
    app/api/toss/         ← 파트너 서버 (신규)
      login/route.ts      ← 인가 코드 → 토큰 교환 → userKey
      order/route.ts      ← 주문 상태 검증
  miniapp/                ← 미니앱 워크스페이스 (신규)
    granite.config.ts
    src/
      screens/            ← 홈 · 드로우 · 결과 · 도감 · 일지 · 상점 · 마이
      shared/             ← src/data·src/lib 별칭 재노출
```

공유는 tsconfig `paths` + 번들러 alias로 한다. 워크스페이스별 `node_modules`가
React 18/19 충돌을 흡수한다.

### 3.1 화면

웹 기능에서 3카드만 뺀 구성이다.

| 화면 | 내용 |
|---|---|
| 홈 | 덱 선택, 오늘 남은 횟수, 뽑기 시작 |
| 드로우 | 카드 펼침 → 한 장 선택 |
| 결과 | 정/역방향 해석 + 주제별(사랑·일·나 자신·건강·금전) |
| 일지 | 그날의 한 줄 기록 |
| 도감 | 클래식 78장 전면 공개 / 프리미엄은 만난 카드 |
| 상점 | 프리미엄 덱 IAP |
| 마이 | 로그인 상태, 남은 횟수, 약관·처리방침 |

### 3.2 로그인 흐름

```
미니앱                    파트너 서버(/api/toss)            토스 API
  │
  ├─ appLogin() ─→ [사용자 동의]
  │
  └─ authorizationCode ──→ POST /api/toss/login
                             ├─→ /oauth2/generate-token   (mTLS)
                             ├─→ /oauth2/login-me         (mTLS)
                             └─→ Supabase upsert (app_id, user_key)
                                  ↓
                             세션 반환
```

인가 코드는 **유효 10분·일회성**이고 클라이언트에 저장하지 않는다.
AccessToken(1시간)·RefreshToken(14일)은 **서버에만** 둔다.

`scope`는 값이 늘어날 수 있다 — 2026년 1월 2일에 `user_key`가 추가된 전례가
있다. **알 수 없는 scope 값에 예외를 던지지 않도록** 관대하게 파싱한다.

### 3.3 결제 흐름

```
getProductItemList()          → 상품 목록 표시
createOneTimePurchaseOrder()  → 결제창
  └─ processProductGrant({orderId})   ← 30초 안에 true를 반환해야 한다
       └─ POST /api/toss/order  (mTLS로 주문 상태 검증) → 덱 소유 기록
앱 재실행 시
  getPendingOrders() → 지급 → completeProductGrant({orderId})
```

**30초가 이 설계에서 가장 좁은 문이다.** 콜백이 시간 안에 `true`를 돌려주지
못하면 사용자에게 환불 페이지가 뜬다. 지급 처리는 낙관적으로 로컬에 먼저
반영하고 서버 기록은 뒤따르게 한다.

기기를 바꿔도 소유가 유지되어야 하므로 **소유 상태의 권위는 서버**다.
`(app_id, user_key)`에 매단다.

## 4. 검증 방법

착수 전에 확인한 것 — 아래는 모두 이 환경에서 실제로 실행 가능하다.

| 대상 | 방법 |
|---|---|
| 공유 코어 | `./node_modules/.bin/tsc --noEmit` + `./node_modules/.bin/vitest run` (기존 572개가 두 앱을 함께 지킨다) |
| 미니앱 로직 | 순수 로직만 `*.test.ts`. **React 컴포넌트는 유닛테스트하지 않는다**(리포 규약) |
| 미니앱 화면 | **토스 샌드박스 테스트앱에서 실기기 확인.** 브라우저나 정적 HTML로 판정하지 않는다 |
| IAP | 샌드박스 3종 필수 — ①결제 성공 ②결제 성공 + 서버 지급 실패 ③30초 초과 |
| 출시 게이트 | [비게임 출시 가이드](https://developers-apps-in-toss.toss.im/checklist/app-nongame.md) 8개 카테고리 대조 + `docs/release/pre-deployment-checklist.md` |

번들 크기는 빌드마다 확인한다. 100MB는 압축 해제 기준이다.

## 5. 하지 않는 것

- 3카드 리딩 (T7)
- 구독 결제 (T12)
- SEO·메타데이터·사이트맵 (T13)
- 개인정보 수집 — 이름·전화·생년월일·CI·성별 (T4)
- 웹 코드의 이동이나 재배치 (T1)
- 인앱 광고 — 첫 출시 범위 밖
- 웹과 미니앱 간 기록 통합 — 계정 체계가 다르다(웹은 카카오/구글, 미니앱은 토스). 같은 사람이 양쪽을 써도 기록은 따로 쌓인다

## 6. 미해결 결정 · 확인이 필요한 것

**착수 전에 닫혀야 한다. 어느 하나가 막혀도 설계가 바뀐다.**

| # | 항목 | 왜 막히나 |
|---|---|---|
| U1 | **T10 프리미엄 덱 수집 정책** | 현행 `decks.ts`의 정본 카피가 세 덱 모두 "받는 순간 전체 아트와 도감 이용"(`Full card art and collection access from the moment you receive it`)을 약속한다. "뽑아야 수집"은 이와 반대다. **(a)** 미니앱 전용 정책 + 전용 카피로 갈라놓거나, **(b)** 웹까지 통일하고 정본 카피를 고친다. 카피는 정본이라 임의 수정 금지 — 사용자 결정 필요 |
| U2 | **타로 카테고리 심사 가부** | [오픈 정책](https://developers-apps-in-toss.toss.im/intro/guide.md)의 금지 목록에 타로·운세는 **없다.** 그러나 명시적 허용도 없다. 채널톡 선확인이 가장 싼 리스크 제거다 |
| U3 | **Vercel에서 mTLS 클라이언트 인증서** | 토스 로그인과 IAP 검증 모두 mTLS를 요구한다. Node.js 런타임이 필요하고 Edge에서는 불가하다. 안 되면 파트너 서버를 따로 세워야 해 인프라가 하나 늘어난다 |
| U4 | **React 18 고정 요구** | [연동 가이드](https://developers-apps-in-toss.toss.im/ai-vibe-coding/tutorials/webview.md)가 `react@^18`을 명시한다. 최신 SDK에서도 유효한지 확인이 필요하다. 19가 되면 공유면을 더 넓힐 수 있다 |
| U5 | 사업자 업종 일치 | 등록 진행 중. 업종이 미니앱 카테고리와 맞아야 출시된다. 부가가치세 면세 사업자는 등록 불가 |

## 7. 리드타임

코드보다 앞에 있는 것들이다.

- **사업자 등록** — 인앱 광고·인앱 결제·토스페이·프로모션·비즈 월렛·**토스 로그인**을 쓰려면 필수. 검토 영업일 1~2일. IAP는 토스 로그인이 선행 조건이라 셋이 한 덩어리다
- **검수** — 영업일 최대 3일, 카테고리에 따라 7일 이상. 한 번에 한 버전만 제출
- **번들** — `.ait`, 압축 해제 100MB 이하
