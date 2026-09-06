import { Button, Top } from "@toss/tds-mobile";
import { useState } from "react";
import { cards } from "@data/cards";
import { CardBack } from "../art/CardArt";
import { pickOrientations, secureRand } from "@lib/orientation";
import type { Orientation } from "../store/types";

const SPREAD = 7;

type Props = {
  deckId: string;
  onPick: (slug: string, orientation: Orientation) => void;
  onBack: () => void;
};

export default function Draw({ deckId, onPick, onBack }: Props) {
  const pool = useShuffledSlugs();

  return (
    <main>
      <Top title={<Top.TitleParagraph size={22}>한 장을 고르세요</Top.TitleParagraph>} />
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", padding: "16px 24px 0" }}>
        {pool.map((slug, index) => (
          <button
            key={slug}
            aria-label={`카드 뒷면 ${index + 1}`}
            onClick={() => onPick(slug, pickOrientations(1, secureRand)[0])}
            style={{ padding: 0, border: "none", background: "none", cursor: "pointer" }}
          >
            <CardBack deckId={deckId} width={56} />
          </button>
        ))}
      </div>
      <div style={{ padding: "24px 24px 0" }}>
        <Button display="block" variant="weak" onClick={onBack}>
          돌아가기
        </Button>
      </div>
    </main>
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
