/**
 * 미니앱이 웹과 공유하는 `src/lib` 모듈.
 *
 * 목록을 명시하는 이유는 공유면이 조용히 넓어지는 것을 막기 위해서다. 미니앱이
 * 아무 모듈이나 집어 쓰기 시작하면, 누군가 그 모듈에 React를 import하는 순간
 * 미니앱이 깨지고 원인을 웹 쪽에서 찾게 된다. 여기 없는 모듈은 쓰지 않는다.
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
] as const;
