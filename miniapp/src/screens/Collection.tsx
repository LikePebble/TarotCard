import { Button, Top } from "@toss/tds-mobile";
import { cards } from "@data/cards";
import { koCards } from "@data/ko";
import CardArt from "../art/CardArt";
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
          gridTemplateColumns: "repeat(auto-fill, minmax(88px, 1fr))",
          gap: 12,
          listStyle: "none",
          padding: "16px 24px 0",
          margin: 0,
        }}
      >
        {cards.map((card) => {
          const seen = met.has(card.slug);
          return (
            <li key={card.slug} style={{ opacity: seen ? 1 : 0.45 }}>
              {/* 만나지 않은 카드도 그림이 보인다. 미니앱은 덱 4종을 전부
                  열어 두므로(T10) 웹의 catalogCardUnlocked가 늘 참인 자리다.
                  뒷면으로 가리면 78장 전면 공개라는 규칙이 깨진다(T9). */}
              <CardArt deckId={store.deckId} slug={card.slug} lazy />
              <span style={{ display: "block", marginTop: 4, fontSize: 12 }}>
                {koCards[card.slug]?.nameKo ?? card.slug}
                {seen ? " · 만남" : ""}
              </span>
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
