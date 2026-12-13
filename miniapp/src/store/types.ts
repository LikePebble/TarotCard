import type { FocusId } from "@data/focus";

export const FOCUS_IDS = ["day", "love", "work", "self", "health", "money"] as const;
const _check: readonly FocusId[] = FOCUS_IDS;

/** 카드 방향. 웹 store.ts의 같은 이름 타입과 값이 같다. */
export type Orientation = "upright" | "reversed";

/**
 * 미니앱의 리딩 한 건.
 *
 * 웹 `ReadingRecord`의 축소판이다. 미니앱은 "오늘의 카드" 한 장만 다루므로
 * `spread`·`typeId`·`isoWeek`가 필요 없고, 카드도 배열이 아니라 한 장이다.
 */
export type MiniReading = {
  id: string;
  at: string; // ISO
  localDate: string; // YYYY-MM-DD (로컬)
  deckId: string;
  slug: string;
  orientation: Orientation;
  focus: FocusId;
};

export type MiniStore = {
  readings: MiniReading[];
  /** 날짜(YYYY-MM-DD) → 그날 남긴 한 줄. */
  journal: Record<string, string>;
  /** 마지막으로 고른 덱. */
  deckId: string;
};

export function emptyStore(): MiniStore {
  return { readings: [], journal: {}, deckId: "classic" };
}
