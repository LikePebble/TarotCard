import { expect, it } from "vitest";
import { cards } from "@data/cards";
import type { MiniReading } from "../store/types";
import { todayReading, widgetData } from "./today";

const now = new Date(2026, 11, 19, 23, 59);
const first: MiniReading = { id: "1", at: now.toISOString(), localDate: "2026-12-19",
  deckId: "classic", slug: "the-fool", orientation: "upright", focus: "day" };

it("빈 날과 자정 이후에는 어제의 해석을 보여 주지 않아요", () => {
  expect(widgetData([], now)).toBeNull();
  expect(widgetData([first], new Date(2026, 11, 20))).toBeNull();
  expect(widgetData([{ ...first, slug: "missing" }], now)).toBeNull();
});

it("저장 순서와 무관하게 오늘 마지막으로 뽑은 카드를 열어요", () => {
  const last: MiniReading = { ...first, id: "2", at: new Date(+now + 5000).toISOString(),
    deckId: "wolha-biwon", focus: "love", orientation: "reversed" };
  expect(todayReading([last, first], now)?.id).toBe("2");
  const data = widgetData([first, last], now)!;
  expect(data).toMatchObject({ name: "바보", reversed: true, focus: "사랑", art: "/decks/wolha-biwon/art/the-fool.webp" });
  expect(Object.keys(data).sort()).toEqual(["art", "day", "focus", "name", "note", "reversed"]);
});

it("78장 모두 방향에 맞는 한 문장과 원본 그림을 써요", () => {
  expect(cards).toHaveLength(78);
  for (const card of cards) {
    const r = { ...first, slug: card.slug };
    const a = widgetData([r], now)!;
    const b = widgetData([{ ...r, orientation: "reversed" }], now)!;
    expect(a.note).not.toBe(b.note);
    expect(a.art).toBe(card.image);
    for (const item of [a,b]) expect(item.note).toMatch(/^.{8,34}[.?]$/);
  }
});
