import { useState } from "react";
import { cardBySlug } from "@data/cards";
import { koCards } from "@data/ko";
import { artUrl, cardBackUrl } from "./artSrc";

/** 덱 규격. 프리미엄 상품 이미지와 같은 비율이다. */
const RATIO = "10 / 17";

const frame = {
  aspectRatio: RATIO,
  borderRadius: 8,
  overflow: "hidden",
  display: "block",
} as const;

type Props = {
  deckId: string;
  slug: string;
  /** 역방향이면 그림을 뒤집는다. 해석문은 이미 역방향 정본이 나가고 있다. */
  reversed?: boolean;
  /** 도감처럼 여러 장을 한 화면에 그릴 때 켠다. */
  lazy?: boolean;
  width?: number | string;
};

/**
 * 카드 한 장.
 *
 * 프리미엄 아트는 네트워크 너머에 있어 언제든 실패할 수 있다. 실패하면
 * 이름으로 후퇴한다 — 아트가 붙기 전의 화면이 그대로 후퇴 지점이다.
 */
export default function CardArt({ deckId, slug, reversed, lazy, width = "100%" }: Props) {
  const [failed, setFailed] = useState(false);
  const card = cardBySlug.get(slug);
  const name = koCards[slug]?.nameKo ?? slug;

  if (card == null || failed) {
    return (
      <span
        style={{
          ...frame,
          width,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 4,
          fontSize: 13,
          textAlign: "center",
          border: "1px solid rgba(0, 0, 0, 0.12)",
        }}
      >
        {name}
      </span>
    );
  }

  return (
    <img
      src={artUrl(deckId, card)}
      alt={name}
      className="art-guard"
      draggable={false}
      loading={lazy ? "lazy" : undefined}
      onError={() => setFailed(true)}
      style={{
        ...frame,
        width,
        objectFit: "cover",
        transform: reversed ? "rotate(180deg)" : undefined,
      }}
    />
  );
}

/**
 * 카드 뒷면.
 *
 * 어느 카드인지 드러내지 않는다 — 슬러그도 이름도 넘기지 않는다.
 * 뒷면 그림이 없는 덱(클래식)은 내장 CSS 뒷면으로 떨어진다.
 */
export function CardBack({ deckId, width = 56 }: { deckId: string; width?: number | string }) {
  const [failed, setFailed] = useState(false);
  const src = cardBackUrl(deckId);

  if (src == null || failed) {
    return (
      <span
        style={{
          ...frame,
          width,
          background: "linear-gradient(135deg, #2b2648 0%, #1b1735 100%)",
        }}
      />
    );
  }

  return (
    <img
      src={src}
      alt=""
      className="art-guard"
      draggable={false}
      onError={() => setFailed(true)}
      style={{ ...frame, width, objectFit: "cover" }}
    />
  );
}
