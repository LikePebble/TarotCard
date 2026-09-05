import { koCards } from "@data/ko";
import { focusParagraphOf, FOCUS_OPTIONS } from "@data/focus";
import type { FocusId } from "@data/focus";
import type { Orientation } from "../store/types";
import Journal from "./Journal";

const REVERSED_NOTE =
  "역방향은 본래 의미가 약해지거나 안으로 향하고, 때로 지나치게 드러난 상태로 읽습니다.";

type Props = {
  slug: string;
  orientation: Orientation;
  focus: FocusId;
  journal: string;
  onJournal: (text: string) => void;
  onHome: () => void;
};

export default function Result({ slug, orientation, focus, journal, onJournal, onHome }: Props) {
  const card = koCards[slug];
  const label = FOCUS_OPTIONS.find((option) => option.id === focus)?.label ?? "";
  const paragraph = focusParagraphOf(focus, slug);

  return (
    <main style={{ padding: 20, lineHeight: 1.8 }}>
      <p style={{ opacity: 0.7 }}>
        {label} · {orientation === "reversed" ? "역방향" : "정방향"}
      </p>
      <h1 style={{ fontSize: 22 }}>{card.nameKo}</h1>
      {card.description.split("\n\n").map((description, index) => (
        <p key={`${slug}-desc-${index}`}>{description}</p>
      ))}
      {orientation === "reversed" ? <p>{REVERSED_NOTE}</p> : null}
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
