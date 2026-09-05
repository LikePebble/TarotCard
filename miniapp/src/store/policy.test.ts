import { describe, expect, it } from "vitest";
import { DAILY_LIMIT, canDraw, emptyStore, remainingDraws, usedFocusesOn } from "./policy";
import type { MiniReading, MiniStore } from "./types";

const AT = new Date("2026-08-26T09:00:00+09:00");

function reading(focus: MiniReading["focus"], localDate: string): MiniReading {
  return {
    id: `${focus}-${localDate}`,
    at: `${localDate}T09:00:00.000Z`,
    localDate,
    deckId: "classic",
    slug: "the-fool",
    orientation: "upright",
    focus,
  };
}

function storeWith(readings: MiniReading[]): MiniStore {
  return { ...emptyStore(), readings };
}

describe("하루 횟수", () => {
  it("공유 상수에서 파생해 3이다", () => {
    expect(DAILY_LIMIT).toBe(3);
  });

  it("빈 기록이면 3번 남는다", () => {
    expect(remainingDraws(emptyStore(), AT)).toBe(3);
  });

  it("같은 주제를 여러 번 뽑아도 한 번으로 센다", () => {
    const s = storeWith([reading("love", "2026-08-26"), reading("love", "2026-08-26")]);
    expect(usedFocusesOn(s, AT).size).toBe(1);
    expect(remainingDraws(s, AT)).toBe(2);
  });

  it("어제 기록은 오늘을 깎지 않는다", () => {
    const s = storeWith([reading("love", "2026-08-25")]);
    expect(remainingDraws(s, AT)).toBe(3);
  });

  it("세 주제를 쓰면 0이 되고 더 내려가지 않는다", () => {
    const s = storeWith([
      reading("love", "2026-08-26"),
      reading("work", "2026-08-26"),
      reading("self", "2026-08-26"),
      reading("money", "2026-08-26"),
    ]);
    expect(remainingDraws(s, AT)).toBe(0);
  });
});

describe("뽑기 가능 여부", () => {
  it("이미 오늘 뽑은 주제는 다시 뽑을 수 있다", () => {
    const s = storeWith([reading("love", "2026-08-26")]);
    expect(canDraw(s, AT, "love")).toBe(true);
  });

  it("남은 횟수가 없으면 새 주제는 막힌다", () => {
    const s = storeWith([
      reading("love", "2026-08-26"),
      reading("work", "2026-08-26"),
      reading("self", "2026-08-26"),
    ]);
    expect(canDraw(s, AT, "money")).toBe(false);
  });

  it("남은 횟수가 없어도 이미 쓴 주제는 열려 있다", () => {
    const s = storeWith([
      reading("love", "2026-08-26"),
      reading("work", "2026-08-26"),
      reading("self", "2026-08-26"),
    ]);
    expect(canDraw(s, AT, "work")).toBe(true);
  });
});
