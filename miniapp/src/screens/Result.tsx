import { koCards } from "@data/ko";
import { focusParagraphOf, FOCUS_OPTIONS } from "@data/focus";
import { reversedCards } from "@data/reversed";
import { reversedFocusParagraphOf } from "@data/reversed-focus";
import type { FocusId } from "@data/focus";
import type { Orientation } from "../store/types";
import Journal from "./Journal";

const REVERSED_NOTE =
  "역방향은 본래 의미가 약해지거나 안으로 향하고, 때로 지나치게 드러난 상태로 읽습니다. 위 해석에서 어느 흐름이 늦어지거나 눌려 있는지 살펴볼 수 있습니다.";

type Props = {
  slug: string;
  orientation: Orientation;
  focus: FocusId;
  journal: string;
  onJournal: (text: string) => Promise<boolean>;
  onHome: () => void;
};

export default function Result({ slug, orientation, focus, journal, onJournal, onHome }: Props) {
  const card = koCards[slug];
  const label = FOCUS_OPTIONS.find((option) => option.id === focus)?.label ?? "";
  if (!card) {
    return (
      <main style={{ padding: 20, lineHeight: 1.8 }}>
        <h1 style={{ fontSize: 22 }}>{slug}</h1>
        <p>이 카드를 찾을 수 없습니다.</p>
        <button onClick={onHome} style={{ marginTop: 24, padding: 12 }}>
          처음으로
        </button>
      </main>
    );
  }

  const uprightParagraphs = card.description.split("\n\n");
  const reversedText = reversedCards[slug]?.ko || REVERSED_NOTE;
  const paragraphs = orientation === "reversed" ? reversedText.split("\n\n") : uprightParagraphs;
  const paragraph =
    orientation === "reversed"
      ? reversedFocusParagraphOf(focus, slug)
      : focusParagraphOf(focus, slug);

  return (
    <main style={{ padding: 20, lineHeight: 1.8 }}>
      <p style={{ opacity: 0.7 }}>
        {label} · {orientation === "reversed" ? "역방향" : "정방향"}
      </p>
      <h1 style={{ fontSize: 22 }}>{card.nameKo}</h1>
      {paragraphs.map((description, index) => (
        <p key={`${slug}-desc-${index}`}>{description}</p>
      ))}
      {orientation === "reversed" ? (
        <details>
          <summary>정방향 해석 보기</summary>
          {uprightParagraphs.map((description, index) => (
            <p key={`${slug}-upright-${index}`}>{description}</p>
          ))}
        </details>
      ) : null}
      {paragraph ? (
        <>
          <h2 style={{ fontSize: 16, marginTop: 24 }}>{label}</h2>
          <p>{paragraph}</p>
        </>
      ) : null}
      <Journal initial={journal} onSave={onJournal} />
      <button onClick={onHome} style={{ marginTop: 24, padding: 12 }}>
        처음으로
      </button>
    </main>
  );
}
