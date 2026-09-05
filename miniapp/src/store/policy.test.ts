import { describe, expect, it } from "vitest";
import { DAILY_LIMIT, canDraw, findReadingFor, remainingDraws, usedFocusesOn } from "./policy";
import { emptyStore, type MiniReading, type MiniStore } from "./types";

const AT = new Date(2026, 7, 26, 9, 0, 0);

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

  it("자정을 지나면 하루 횟수가 다시 찬다", () => {
    const s = storeWith([reading("love", "2026-08-26")]);
    expect(remainingDraws(s, new Date(2026, 7, 26, 23, 59))).toBe(2);
    expect(remainingDraws(s, new Date(2026, 7, 27, 0, 1))).toBe(3);
  });
});

describe("뽑기 가능 여부", () => {
  it("이미 오늘 뽑은 주제는 새로 뽑지 않고 다시 볼 수 있다", () => {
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

describe("기존 리딩 찾기", () => {
  it("없으면 null이다", () => {
    expect(findReadingFor(emptyStore(), AT, "love")).toBeNull();
  });

  it("같은 날 같은 주제의 기록을 찾는다", () => {
    const love = reading("love", "2026-08-26");
    expect(findReadingFor(storeWith([love]), AT, "love")).toBe(love);
  });

  it("어제 기록은 찾지 않는다", () => {
    const s = storeWith([reading("love", "2026-08-25")]);
    expect(findReadingFor(s, AT, "love")).toBeNull();
  });

  it("같은 날 여러 기록 중 가장 최근 것을 찾는다", () => {
    const earlier = { ...reading("love", "2026-08-26"), at: "2026-08-26T09:00:00.000Z" };
    const latest = { ...reading("love", "2026-08-26"), at: "2026-08-26T10:00:00.000Z" };
    expect(findReadingFor(storeWith([latest, earlier]), AT, "love")).toBe(latest);
  });
});
