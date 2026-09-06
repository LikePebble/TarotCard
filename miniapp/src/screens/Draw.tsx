import { useState } from "react";
import { cards } from "@data/cards";
import { pickOrientations, secureRand } from "@lib/orientation";
import { CardBack } from "../art/CardArt";
import type { Orientation } from "../store/types";
import Screen, { QuietButton } from "../ui/Screen";

const SPREAD = 7;

type Props = {
  deckId: string;
  onPick: (slug: string, orientation: Orientation) => void;
  onBack: () => void;
};

export default function Draw({ deckId, onPick, onBack }: Props) {
  const pool = useShuffledSlugs();

  return (
    <Screen title="한 장을 고르세요">
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(96px, 1fr))",
          gap: 12,
          marginTop: 24,
        }}
      >
        {pool.map((slug, index) => (
          <button
            key={slug}
            type="button"
            aria-label={`카드 뒷면 ${index + 1}`}
            onClick={() => onPick(slug, pickOrientations(1, secureRand)[0])}
            style={{ padding: 0, border: "none", background: "none", cursor: "pointer" }}
          >
            <CardBack deckId={deckId} width="100%" />
          </button>
        ))}
      </div>
      <QuietButton onClick={onBack} style={{ marginTop: 32 }}>
        돌아가기
      </QuietButton>
    </Screen>
  );
}

function useShuffledSlugs(): string[] {
  const [pool] = useState(() => {
    const slugs = cards.map((card) => card.slug);
    for (let index = slugs.length - 1; index > 0; index--) {
      const randomIndex = Math.floor(secureRand() * (index + 1));
      [slugs[index], slugs[randomIndex]] = [slugs[randomIndex], slugs[index]];
    }
    return slugs.slice(0, SPREAD);
  });
  return pool;
}
