import { describe, expect, it } from "vitest";
import { cardBySlug } from "@data/cards";
import { deckArtSrc, deckById } from "@data/decks";
import { artUrl, cardBackUrl, BUNDLED_DECK_IDS, REMOTE_ART_BASE } from "./artSrc";

const fool = cardBySlug.get("the-fool")!;
const PREMIUM = "chuchu-tarot-v1";

describe("artUrl", () => {
  it("번들된 덱은 경로를 그대로 둔다", () => {
    // 클래식은 미니앱 번들에 들어 있으므로 바깥에서 받아 올 이유가 없다.
    expect(artUrl("classic", fool)).toBe(deckArtSrc("classic", fool));
    expect(artUrl("classic", fool).startsWith("/")).toBe(true);
  });

  it("번들되지 않은 덱은 원격 베이스를 앞에 붙인다", () => {
    expect(artUrl(PREMIUM, fool)).toBe(`${REMOTE_ART_BASE}${deckArtSrc(PREMIUM, fool)}`);
  });

  it("경로 규칙을 새로 만들지 않는다 — 웹의 deckArtSrc가 정본이다", () => {
    for (const deckId of ["classic", PREMIUM, "wolha-biwon", "k-pop-museverse"]) {
      expect(artUrl(deckId, fool).endsWith(deckArtSrc(deckId, fool))).toBe(true);
    }
  });

  it("모르는 덱이 와도 던지지 않는다", () => {
    // 저장값은 믿지 않는다. deckById가 기본 덱으로 물러선다.
    expect(() => artUrl("없는-덱", fool)).not.toThrow();
    expect(artUrl("없는-덱", fool)).toBe(artUrl(deckById("없는-덱").id, fool));
  });
});

describe("cardBackUrl", () => {
  it("뒷면 그림이 있는 덱은 원격 주소를 준다", () => {
    const back = deckById(PREMIUM).cardBack!;
    expect(cardBackUrl(PREMIUM)).toBe(`${REMOTE_ART_BASE}${back}`);
  });

  it("뒷면 그림이 없는 덱은 null이다", () => {
    // 클래식은 cardBack이 없다. 내장 CSS 뒷면으로 떨어지는 자리다.
    expect(deckById("classic").cardBack).toBeUndefined();
    expect(cardBackUrl("classic")).toBeNull();
  });

  it("모르는 덱이 와도 던지지 않는다", () => {
    expect(() => cardBackUrl("없는-덱")).not.toThrow();
  });
});

describe("무엇이 번들에 들어 있나", () => {
  it("클래식만 번들한다", () => {
    // 넷을 다 넣으면 41.5MB다. 설계 T11이 클래식만 넣기로 했다.
    expect([...BUNDLED_DECK_IDS]).toEqual(["classic"]);
  });
});
