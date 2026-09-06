import { Button, ListRow, Top } from "@toss/tds-mobile";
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
    <main>
      <Top
        title={<Top.TitleParagraph size={22}>아르카 타로</Top.TitleParagraph>}
        subtitleBottom={
          <Top.SubtitleParagraph size={15}>
            {ready ? `오늘 ${remaining}번 더 받을 수 있습니다` : " "}
          </Top.SubtitleParagraph>
        }
      />

      <section style={{ padding: "0 24px", marginTop: 24 }}>
        <h2 style={{ fontSize: 16 }}>덱</h2>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {decks
            .filter((deck) => deck.active)
            .map((deck) => (
              <Button
                key={deck.id}
                size="small"
                variant={store.deckId === deck.id ? "fill" : "weak"}
                disabled={!ready}
                onClick={() => onPickDeck(deck.id)}
                aria-pressed={store.deckId === deck.id}
              >
                {deck.nameKo}
              </Button>
            ))}
        </div>
      </section>

      <section style={{ marginTop: 24 }}>
        <h2 style={{ fontSize: 16, padding: "0 24px" }}>무엇을 볼까요</h2>
        <div>
          {FOCUS_OPTIONS.map((focus) => {
            const blocked = !ready || !canDraw(store, now, focus.id);
            return (
              <ListRow
                // ListRow의 disabled는 스타일만 바꾼다. 실제 버튼에는 닿지 않아
                // 막힌 주제도 눌리므로, 막혔으면 버튼으로 만들지 않는다.
                as={blocked ? "div" : "button"}
                key={focus.id}
                disabled={blocked}
                aria-disabled={blocked || undefined}
                onClick={blocked ? undefined : () => onStart(focus.id)}
                withTouchEffect={!blocked}
                arrowType={blocked ? undefined : "right"}
                style={{ width: "100%", textAlign: "left" }}
                contents={
                  <ListRow.Texts
                    type="2RowTypeA"
                    top={focus.label}
                    bottom={
                      used.has(focus.id) ? "오늘 이미 보셨습니다 · 다시 보기" : focus.desc
                    }
                  />
                }
              />
            );
          })}
        </div>
      </section>

      <div style={{ padding: "0 24px", marginTop: 24 }}>
        {ready && remaining === 0 ? <p>자정이 지나면 다시 열립니다</p> : null}
        <Button display="block" variant="weak" onClick={onCollection}>
          도감 보기
        </Button>
      </div>
    </main>
  );
}
