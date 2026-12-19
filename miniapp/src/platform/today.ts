import { cardBySlug } from "@data/cards";
import { deckArtSrc } from "@data/decks";
import { focusLabelOf } from "@data/focus";
import { koCards } from "@data/ko";
import { localDateOf } from "@lib/period";
import type { MiniReading } from "../store/types";
import { cardNotes } from "./cardNotes";

export function todayReading(readings: MiniReading[], now: Date) {
  const date = localDateOf(now);
  let last: MiniReading | undefined;
  for (const r of readings) {
    if (r.localDate !== date || !cardBySlug.has(r.slug) || !r.id) continue;
    if (!last || Date.parse(r.at) >= Date.parse(last.at)) last = r;
  }
  return last;
}

export function widgetData(readings: MiniReading[], now: Date) {
  const r = todayReading(readings, now);
  if (!r) return null;
  const card = cardBySlug.get(r.slug)!;
  const reversed = r.orientation === "reversed";
  return {
    day: r.localDate, name: koCards[r.slug].nameKo, focus: focusLabelOf(r.focus),
    reversed, note: cardNotes[r.slug][reversed ? 1 : 0],
    art: deckArtSrc(r.deckId, card),
  };
}
