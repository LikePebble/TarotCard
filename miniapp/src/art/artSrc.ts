import { standalone } from "@platform";
import { deckArtSrc, deckById } from "@data/decks";
import type { Card } from "@data/cards";

/**
 * 번들에 넣는 덱.
 *
 * 넷을 다 넣으면 아트가 41.5MB다. 100MB 한도 안이지만 토스 문서가 "최소
 * 리소스만 번들, 대용량은 외부 스토리지"를 권한다(설계 T11). 클래식은 기본
 * 덱이라 첫 화면에서 바로 필요하고, 프리미엄은 고른 사람만 받으면 된다.
 */
export const BUNDLED_DECK_IDS = ["classic"] as const;

/** 번들에 없는 아트를 받아 오는 곳. 운영 사이트가 같은 자산을 그대로 서빙한다. */
export const REMOTE_ART_BASE = "https://arca.realm.ai.kr";

/**
 * 웹이 만든 경로를 미니앱에서 쓸 수 있는 주소로 바꾼다.
 *
 * `deckArtSrc`는 웹 `public/`을 기준으로 한 절대 경로를 준다. 번들된 덱이면
 * 미니앱 안에도 같은 경로가 있으므로 그대로 두고, 아니면 앞에 베이스만 붙인다.
 * **경로 규칙 자체는 여기서 만들지 않는다** — 덱이 늘 때 두 곳이 어긋난다.
 */
export function withBase(deckId: string, path: string): string {
  return standalone || isBundled(deckId) ? path : `${REMOTE_ART_BASE}${path}`;
}

function isBundled(deckId: string): boolean {
  return BUNDLED_DECK_IDS.some((bundled) => bundled === deckById(deckId).id);
}

/** 카드 앞면 주소. 모르는 덱이 오면 `deckById`가 기본 덱으로 물러선다. */
export function artUrl(deckId: string, card: Card): string {
  return withBase(deckId, deckArtSrc(deckId, card));
}

/** 카드 뒷면 주소. 뒷면 그림이 없는 덱은 `null`이고, 화면이 CSS 뒷면으로 떨어진다. */
export function cardBackUrl(deckId: string): string | null {
  const deck = deckById(deckId);
  if (standalone && deck.id === "classic") return "/decks/classic/card-back.webp";
  const back = deck.cardBack;
  return back == null ? null : withBase(deckId, back);
}
