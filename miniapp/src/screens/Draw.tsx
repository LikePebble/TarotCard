import { useState } from "react";
import { cards } from "@data/cards";
import { pickOrientations, secureRand } from "@lib/orientation";
import type { Orientation } from "../store/types";

const SPREAD = 7;

type Props = {
  onPick: (slug: string, orientation: Orientation) => void;
  onBack: () => void;
};

export default function Draw({ onPick, onBack }: Props) {
  const pool = useShuffledSlugs();

  return (
    <main style={{ padding: 20 }}>
      <h1 style={{ fontSize: 18 }}>한 장을 고르세요</h1>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 16 }}>
        {pool.map((slug, index) => (
          <button
            key={slug}
            aria-label={`카드 뒷면 ${index + 1}`}
            onClick={() => onPick(slug, pickOrientations(1, secureRand)[0])}
            style={{ width: 56, height: 92, borderRadius: 6 }}
          />
        ))}
      </div>
      <button onClick={onBack} style={{ marginTop: 24, padding: 12 }}>
        돌아가기
      </button>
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
