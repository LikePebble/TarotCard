import { decks } from "@data/decks";
import { FOCUS_OPTIONS } from "@data/focus";
import type { FocusId } from "@data/focus";
import { canDraw, remainingDraws, usedFocusesOn } from "../store/policy";
import type { MiniStore } from "../store/types";

type Props = {
  store: MiniStore;
  ready: boolean;
  onPickDeck: (deckId: string) => void;
  onStart: (focus: FocusId) => void;
  onCollection: () => void;
};

export default function Home({ store, ready, onPickDeck, onStart, onCollection }: Props) {
  const now = new Date();
  const remaining = remainingDraws(store, now);
  const used = usedFocusesOn(store, now);

  return (
    <main style={{ padding: 20, lineHeight: 1.7 }}>
      <h1 style={{ fontSize: 22 }}>아르카 타로</h1>
      <p>{ready ? `오늘 ${remaining}번 더 받을 수 있습니다` : " "}</p>

      <h2 style={{ fontSize: 16, marginTop: 24 }}>덱</h2>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {decks
          .filter((deck) => deck.active)
          .map((deck) => (
            <button
              key={deck.id}
              disabled={!ready}
              onClick={() => onPickDeck(deck.id)}
              aria-pressed={store.deckId === deck.id}
              style={{ padding: "8px 12px" }}
            >
              {deck.nameKo}
            </button>
          ))}
      </div>

      <h2 style={{ fontSize: 16, marginTop: 24 }}>무엇을 볼까요</h2>
      <div style={{ display: "grid", gap: 8 }}>
        {FOCUS_OPTIONS.map((focus) => {
          const open = canDraw(store, now, focus.id);
          return (
            <button
              key={focus.id}
              disabled={!ready || !open}
              onClick={() => onStart(focus.id)}
              style={{ padding: 12, textAlign: "left" }}
            >
              <strong>{focus.label}</strong>
              <span style={{ display: "block", fontSize: 13, opacity: 0.7 }}>
                {used.has(focus.id) ? "오늘 이미 보셨습니다 · 다시 보기" : focus.desc}
              </span>
            </button>
          );
        })}
      </div>
      {ready && remaining === 0 ? <p>자정이 지나면 다시 열립니다</p> : null}
      <button onClick={onCollection} style={{ marginTop: 24, padding: 12 }}>
        도감 보기
      </button>
    </main>
  );
}
