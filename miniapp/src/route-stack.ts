/**
 * 의존성 없는 스택 라우터의 순수 부분.
 *
 * 경로는 문자열이 아니라 판별 유니온이다 — 화면이 필요한 값을 타입으로 받는다.
 * 탭(홈·컬렉션·MY)은 `replaceRoot`로 스택을 통째로 갈아 끼운다. 미니앱은
 * 뒤로가기가 종료와 맞닿아 있어, 탭 이동이 스택에 쌓이면 사용자가 앱을
 * 나가려고 여러 번 눌러야 한다.
 */
export type Route =
  | { name: "home" }
  | { name: "reading" }
  | { name: "focus" }
  | { name: "draw"; focus: string }
  | { name: "result"; readingId: string }
  | { name: "collection" }
  | { name: "deck"; deckId: string }
  | { name: "card"; deckId: string; slug: string }
  | { name: "my" }
  | { name: "journal" }
  | { name: "journalDay"; localDate: string }
  | { name: "legal"; doc: "terms" | "privacy" };

export type Stack = readonly Route[];

export function push(stack: Stack, route: Route): Stack {
  return [...stack, route];
}

export function replace(stack: Stack, route: Route): Stack {
  return [...stack.slice(0, -1), route];
}

export function replaceRoot(route: Route): Stack {
  return [route];
}

/** 뒤로 갈 곳이 없으면 그대로 돌려준다 — 종료는 호출자(backEvent 기본 동작)의 몫. */
export function back(stack: Stack): Stack {
  return stack.length > 1 ? stack.slice(0, -1) : stack;
}

export function current(stack: Stack): Route {
  return stack[stack.length - 1];
}
