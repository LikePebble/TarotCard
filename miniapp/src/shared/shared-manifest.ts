/**
 * 미니앱이 웹과 공유하는 `src/lib` 및 `src/data` 모듈.
 *
 * 목록을 명시하는 이유는 공유면이 조용히 넓어지는 것을 막기 위해서다. 미니앱이
 * 아무 모듈이나 집어 쓰기 시작하면, 누군가 그 모듈에 React를 import하는 순간
 * 미니앱이 깨지고 원인을 웹 쪽에서 찾게 된다. 여기 없는 모듈은 쓰지 않는다.
 *
 * 공유 모듈 내부의 `@/` import를 해석하도록 미니앱도 `@/*` 별칭을 열지만, 미니앱
 * 코드가 직접 import해도 되는 것은 아래 두 목록의 모듈뿐이다. `SHARED_LIB_MODULES`는
 * `src/lib`, `SHARED_DATA_MODULES`는 `src/data`를 가리키며, 여기 없는 모듈은
 * 미니앱에서 사용하지 않는다.
 *
 * 넓힐 때는 purity 테스트를 함께 통과시켜야 한다.
 */
export const SHARED_LIB_MODULES = [
  "period",
  "locale",
  "card-meta",
  "card-index",
  "orientation",
  "tickets-policy",
  "draw-fan",
  "day-readings",
] as const;

export const SHARED_DATA_MODULES = [
  "ko",
  "cards",
  "decks",
  "focus",
  "reversed",
  "reversed-focus",
  "lore",
  "legal",
] as const;
