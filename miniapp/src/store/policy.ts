import { FOCUS_OPTIONS, type FocusId } from "@data/focus";
import { localDateOf } from "@lib/period";
import { DAILY_TICKETS_BASE, SIGNED_IN_BONUS } from "@lib/tickets-policy";
export { emptyStore } from "./storage";
import type { MiniStore } from "./types";

/**
 * 하루에 받을 수 있는 횟수.
 *
 * 값을 새로 정하지 않고 웹 상수에서 파생한다. 지급량이 바뀌면 양쪽이 함께
 * 움직여야 하기 때문이다. 미니앱은 식별키로 사용자를 구분하므로 로그인
 * 보너스가 항상 붙은 것으로 본다.
 */
export const DAILY_LIMIT = DAILY_TICKETS_BASE + SIGNED_IN_BONUS;

export const FOCUS_IDS: FocusId[] = FOCUS_OPTIONS.map((o) => o.id);

/**
 * 그날 이미 쓴 주제들.
 *
 * 횟수가 아니라 주제의 가짓수를 센다 — 웹 `dailySlotsUsed`와 같은 의미다.
 * 같은 주제를 다시 뽑는 것은 새 리딩으로 세지 않는다.
 */
export function usedFocusesOn(store: MiniStore, date: Date): Set<FocusId> {
  const day = localDateOf(date);
  return new Set(
    store.readings.filter((r) => r.localDate === day).map((r) => r.focus),
  );
}

/** 남은 횟수. 저장하지 않고 기록에서 파생한다. */
export function remainingDraws(store: MiniStore, date: Date): number {
  return Math.max(0, DAILY_LIMIT - usedFocusesOn(store, date).size);
}

/** 이미 오늘 쓴 주제는 남은 횟수와 무관하게 다시 볼 수 있다. */
export function canDraw(store: MiniStore, date: Date, focus: FocusId): boolean {
  const used = usedFocusesOn(store, date);
  return used.has(focus) || used.size < DAILY_LIMIT;
}
