import { describe, expect, it } from "vitest";
import { parseStore, serializeStore } from "./storage";
import { usedFocusesOn } from "./policy";
import { emptyStore } from "./types";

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

  it("손상된 리딩 원소만 버리고 정책 계산은 계속한다", () => {
    const onlyInvalid = parseStore('{"readings":[null,{}, {"focus":"love"}]}');
    expect(() => usedFocusesOn(onlyInvalid, new Date(2026, 7, 26))).not.toThrow();

    const s = parseStore(
      '{"readings":[null,{}, {"focus":"love"},{"id":"reading-1","at":"2026-08-26T09:00:00.000Z","localDate":"2026-08-26","deckId":"classic","slug":"the-fool","orientation":"upright","focus":"love"}]}',
    );
    expect(s.readings).toEqual([
      {
        id: "reading-1",
        at: "2026-08-26T09:00:00.000Z",
        localDate: "2026-08-26",
        deckId: "classic",
        slug: "the-fool",
        orientation: "upright",
        focus: "love",
      },
    ]);
    expect(() => usedFocusesOn(s, new Date(2026, 7, 26))).not.toThrow();
    expect(usedFocusesOn(s, new Date(2026, 7, 26))).toEqual(new Set(["love"]));
  });

  it("journal에서 문자열이 아닌 값만 버린다", () => {
    const s = parseStore('{"journal":{"2026-08-26":"남긴 글","2026-08-27":42}}');
    expect(s.journal).toEqual({ "2026-08-26": "남긴 글" });
  });

  it("직렬화한 값을 되읽으면 같다", () => {
    const s = emptyStore();
    s.journal["2026-08-26"] = "오늘은 조용했다";
    s.deckId = "wolha-biwon";
    expect(parseStore(serializeStore(s))).toEqual(s);
  });
});
