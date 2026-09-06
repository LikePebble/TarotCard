import { decks } from "@data/decks";
import { FOCUS_OPTIONS } from "@data/focus";
import type { FocusId } from "@data/focus";
import { canDraw, remainingDraws, usedFocusesOn } from "../store/policy";
import type { MiniStore } from "../store/types";
import Screen, { QuietButton } from "../ui/Screen";

type Props = {
  store: MiniStore;
  ready: boolean;
  onPickDeck: (deckId: string) => void;
  onStart: (focus: FocusId) => void;
  onCollection: () => void;
};

/** 웹의 주제 목록 행. 여백 22/4, 아래쪽 선 한 줄. */
const rowStyle = {
  display: "block",
  padding: "22px 4px",
  border: "none",
  borderBottom: "1px solid var(--line)",
  color: "var(--cream)",
  fontFamily: "var(--font-ui)",
} as const;

export default function Home({ store, ready, onPickDeck, onStart, onCollection }: Props) {
  const now = new Date();
  const remaining = remainingDraws(store, now);
  const used = usedFocusesOn(store, now);

  return (
    <Screen title="아르카 타로" titleSize={34}>
      <p style={{ margin: "8px 0 0", fontSize: 13, color: "var(--muted)" }}>
        {ready ? `오늘 ${remaining}번 더 받을 수 있습니다` : " "}
      </p>

      <h2 style={{ fontSize: 15, marginTop: 28 }}>덱</h2>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 10 }}>
        {decks
          .filter((deck) => deck.active)
          .map((deck) => {
            const picked = store.deckId === deck.id;
            return (
              <button
                key={deck.id}
                type="button"
                disabled={!ready}
                onClick={() => onPickDeck(deck.id)}
                aria-pressed={picked}
                style={{
                  padding: "8px 14px",
                  borderRadius: 999,
                  fontFamily: "var(--font-ui)",
                  fontSize: 14,
                  cursor: ready ? "pointer" : "default",
                  border: `1px solid ${picked ? "var(--gold)" : "var(--line)"}`,
                  background: picked ? "rgba(201, 162, 75, 0.12)" : "transparent",
                  color: picked ? "var(--gold-soft)" : "var(--cream)",
                }}
              >
                {deck.nameKo}
              </button>
            );
          })}
      </div>

      <h2 style={{ fontSize: 15, marginTop: 32 }}>무엇을 볼까요</h2>
      <div style={{ marginTop: 4 }}>
        {FOCUS_OPTIONS.map((focus) => {
          const blocked = !ready || !canDraw(store, now, focus.id);
          const seen = used.has(focus.id);
          const row = (
            <>
              <span
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 600,
                  fontSize: 21,
                  color: blocked ? "var(--muted)" : "var(--cream)",
                }}
              >
                {focus.label}
              </span>
              <span style={{ display: "block", marginTop: 2, fontSize: 15, color: "var(--muted)" }}>
                {seen ? "오늘 이미 보셨습니다 · 다시 보기" : focus.desc}
              </span>
            </>
          );

          // 막힌 주제는 버튼으로 만들지 않는다. 누를 수 없는 것을 누를 수 있게
          // 두면 하루 3회 규칙이 화면에서만 지켜진다.
          return blocked ? (
            <div key={focus.id} aria-disabled style={rowStyle}>
              {row}
            </div>
          ) : (
            <button
              key={focus.id}
              type="button"
              onClick={() => onStart(focus.id)}
              style={{
                ...rowStyle,
                width: "100%",
                textAlign: "left",
                background: "transparent",
                cursor: "pointer",
              }}
            >
              {row}
            </button>
          );
        })}
      </div>

      {ready && remaining === 0 ? (
        <p style={{ fontSize: 13, color: "var(--muted)" }}>자정이 지나면 다시 열립니다</p>
      ) : null}
      <QuietButton onClick={onCollection} style={{ marginTop: 24 }}>
        도감 보기
      </QuietButton>
    </Screen>
  );
}
