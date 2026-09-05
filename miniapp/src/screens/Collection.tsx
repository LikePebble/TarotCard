import { cards } from "@data/cards";
import { koCards } from "@data/ko";
import type { MiniStore } from "../store/types";

type Props = { store: MiniStore; onHome: () => void };

export default function Collection({ store, onHome }: Props) {
  const met = new Set(store.readings.map((reading) => reading.slug));

  return (
    <main style={{ padding: 20 }}>
      <h1 style={{ fontSize: 20 }}>도감</h1>
      <p style={{ opacity: 0.7 }}>
        만난 카드 {met.size}장 · 전체 {cards.length}장
      </p>
      <ul style={{ display: "grid", gap: 4, listStyle: "none", padding: 0, marginTop: 16 }}>
        {cards.map((card) => {
          const seen = met.has(card.slug);
          return (
            <li key={card.slug} style={{ opacity: seen ? 1 : 0.45 }}>
              {koCards[card.slug]?.nameKo ?? card.slug}
              {seen ? " · 만남" : ""}
            </li>
          );
        })}
      </ul>
      <button onClick={onHome} style={{ marginTop: 24, padding: 12 }}>
        처음으로
      </button>
    </main>
  );
}
