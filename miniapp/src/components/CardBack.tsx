import { cardBackUrl } from "../art/artSrc";

/**
 * 웹 `src/components/CardBack.tsx` 원문. 덱이 자기 뒷면 아트를 가지면 그 이미지를,
 * 없으면(클래식) 내장 CSS 뒷면을 쓴다. cardback 클래스는 두 경우 모두 유지한다 —
 * draw-fan의 hover/focus 테두리 전환이 이 클래스를 잡고 있다.
 */
export function CardBack({ deckId, className = "" }: { deckId?: string; className?: string }) {
  const art = cardBackUrl(deckId ?? "classic");
  return (
    <div aria-hidden className={`cardback ${art ? "cardback--art" : ""} ${className}`}>
      {art ? (
        <img src={art} alt="" className="absolute inset-0 h-full w-full rounded-[11px] object-cover" />
      ) : null}
    </div>
  );
}
