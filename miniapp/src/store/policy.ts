import type { FocusId } from "@data/focus";
import { localDateOf } from "@lib/period";
import { DAILY_TICKETS_BASE, SIGNED_IN_BONUS } from "@lib/tickets-policy";
import type { MiniReading, MiniStore } from "./types";

/**
 * 하루에 받을 수 있는 횟수.
 *
 * 값을 새로 정하지 않고 웹 상수에서 파생한다. 지급량이 바뀌면 양쪽이 함께
 * 움직여야 하기 때문이다. 미니앱은 식별키로 사용자를 구분하므로 로그인
 * 보너스가 항상 붙은 것으로 본다.
 */
export const DAILY_LIMIT = DAILY_TICKETS_BASE + SIGNED_IN_BONUS;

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

export function findReadingFor(
  store: MiniStore,
  date: Date,
  focus: FocusId,
): MiniReading | null {
  const day = localDateOf(date);
  return store.readings.reduce<MiniReading | null>((latest, reading) => {
    if (reading.localDate !== day || reading.focus !== focus) return latest;
    return latest === null || reading.at > latest.at ? reading : latest;
  }, null);
}

/** 이미 오늘 쓴 주제는 다시 볼 수 있다(새로 뽑지 않고 findReadingFor로 기존 기록을 연다). */
export function canDraw(store: MiniStore, date: Date, focus: FocusId): boolean {
  const used = usedFocusesOn(store, date);
  return used.has(focus) || used.size < DAILY_LIMIT;
}

/** 웹 `lib/tickets.ts`의 안내 문구 원문. 그 모듈은 React 스토어에 묶여 있어 복사한다. */
export const TICKET_RESET_NOTE = "자정부터 다시 뽑을 수 있어요";

export function ticketNoticeOf(remaining: number): string {
  if (remaining === DAILY_LIMIT) return `오늘은 주제별로 한 장씩, 총 ${DAILY_LIMIT}장을 뽑을 수 있어요`;
  return remaining > 0
    ? `다른 주제로 ${remaining}장 더 뽑을 수 있어요`
    : "오늘은 카드를 모두 뽑았어요";
}

/** 소진일 때만 회복 시점을 덧붙이고 줄을 나눈다. 보여 주는 쪽에 whitespace-pre-line. */
export function ticketNoticeLinesOf(remaining: number): string {
  const notice = ticketNoticeOf(remaining);
  return remaining > 0 ? notice : `${notice}.\n${TICKET_RESET_NOTE}`;
}
