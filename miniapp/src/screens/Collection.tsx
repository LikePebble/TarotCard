import { Button, Top } from "@toss/tds-mobile";
import { cards } from "@data/cards";
import { koCards } from "@data/ko";
import type { MiniStore } from "../store/types";

type Props = { store: MiniStore; onHome: () => void };

export default function Collection({ store, onHome }: Props) {
  const met = new Set(store.readings.map((reading) => reading.slug));

  return (
    <main>
      <Top
        title={<Top.TitleParagraph size={22}>도감</Top.TitleParagraph>}
        subtitleBottom={
          <Top.SubtitleParagraph size={15}>
            만난 카드 {met.size}장 · 전체 {cards.length}장
          </Top.SubtitleParagraph>
        }
      />
      <ul
        style={{
          display: "grid",
          gap: 4,
          listStyle: "none",
          padding: "16px 24px 0",
          margin: 0,
        }}
      >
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
      <div style={{ padding: "24px 24px 0" }}>
        <Button display="block" variant="weak" onClick={onHome}>
          처음으로
        </Button>
      </div>
    </main>
  );
}
