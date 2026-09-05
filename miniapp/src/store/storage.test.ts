import { describe, expect, it } from "vitest";
import { emptyStore, parseStore, serializeStore } from "./storage";

describe("저장값 파싱", () => {
  it("null이면 빈 스토어다", () => {
    expect(parseStore(null)).toEqual(emptyStore());
  });

  it("깨진 JSON이면 빈 스토어로 물러선다", () => {
    expect(parseStore("{not json")).toEqual(emptyStore());
  });

  it("모양이 아닌 값이면 빈 스토어로 물러선다", () => {
    expect(parseStore('"문자열"')).toEqual(emptyStore());
    expect(parseStore("42")).toEqual(emptyStore());
  });

  it("빠진 필드를 기본값으로 채운다", () => {
    const s = parseStore('{"readings":[]}');
    expect(s.journal).toEqual({});
    expect(s.deckId).toBe("classic");
  });

  it("리딩이 배열이 아니면 버린다", () => {
    expect(parseStore('{"readings":"nope"}').readings).toEqual([]);
  });

  it("직렬화한 값을 되읽으면 같다", () => {
    const s = emptyStore();
    s.journal["2026-08-26"] = "오늘은 조용했다";
    s.deckId = "wolha-biwon";
    expect(parseStore(serializeStore(s))).toEqual(s);
  });
});
