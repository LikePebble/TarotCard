import { cards } from "@data/cards";
import { koCards } from "@data/ko";
import CardArt from "../art/CardArt";
import type { MiniStore } from "../store/types";
import Screen, { QuietButton } from "../ui/Screen";

type Props = { store: MiniStore; onHome: () => void };

export default function Collection({ store, onHome }: Props) {
  const met = new Set(store.readings.map((reading) => reading.slug));

  return (
    <Screen title="도감">
      <p style={{ margin: "8px 0 0", fontSize: 13, color: "var(--muted)" }}>
        만난 카드 {met.size}장 · 전체 {cards.length}장
      </p>
      <ul
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          columnGap: 12,
          rowGap: 14,
          listStyle: "none",
          padding: 0,
          margin: "20px 0 0",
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
              <p
                style={{
                  margin: "7px 0 0",
                  fontSize: 11,
                  lineHeight: 1.4,
                  textAlign: "center",
                  color: seen ? "var(--cream)" : "var(--muted)",
                }}
              >
                {koCards[card.slug]?.nameKo ?? card.slug}
                {seen ? " · 만남" : ""}
              </p>
            </li>
          );
        })}
      </ul>
      <QuietButton onClick={onHome} style={{ marginTop: 32 }}>
        처음으로
      </QuietButton>
    </Screen>
  );
}
