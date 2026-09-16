import type { Card } from "@data/cards";
import { koCards } from "@data/ko";
import type { Orientation } from "../store/types";
import { artUrl } from "../art/artSrc";

/**
 * 웹 `src/components/CardArt.tsx` 원문. `next/image`만 `<img>`로 바꿨고, 주소는
 * 미니앱의 `artUrl`(번들/원격 베이스)로 받는다.
 */
export function CardArt({
  card,
  deckId,
  className = "",
  orientation = "upright",
  lazy = false,
}: {
  card: Card;
  deckId: string;
  className?: string;
  orientation?: Orientation;
  lazy?: boolean;
}) {
  const nameKo = koCards[card.slug]?.nameKo ?? card.nameEn;

  return (
    <div className={`relative h-full w-full ${className}`}>
      <img
        src={artUrl(deckId, card)}
        alt={`${nameKo} ${card.nameEn}`}
        loading={lazy ? "lazy" : undefined}
        decoding="async"
        // 끌어놓기로 원본이 그대로 빠져나가는 가장 쉬운 경로를 막는다.
        draggable={false}
        className={`art-guard absolute inset-0 h-full w-full ${
          orientation === "reversed" ? "rotate-180 object-cover" : "object-cover"
        }`}
      />
      {/* 우클릭을 대신 받는 층. 자세한 이유는 styles.css의 art-guard 주석. */}
      <span className="art-guard-veil" aria-hidden />
    </div>
  );
}
