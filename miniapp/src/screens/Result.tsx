import { Button, Top } from "@toss/tds-mobile";
import { koCards } from "@data/ko";
import { focusParagraphOf, FOCUS_OPTIONS } from "@data/focus";
import { reversedCards } from "@data/reversed";
import { reversedFocusParagraphOf } from "@data/reversed-focus";
import type { FocusId } from "@data/focus";
import type { Orientation } from "../store/types";
import CardArt from "../art/CardArt";
import Journal from "./Journal";

const REVERSED_NOTE =
  "역방향은 본래 의미가 약해지거나 안으로 향하고, 때로 지나치게 드러난 상태로 읽습니다. 위 해석에서 어느 흐름이 늦어지거나 눌려 있는지 살펴볼 수 있습니다.";

type Props = {
  deckId: string;
  slug: string;
  orientation: Orientation;
  focus: FocusId;
  journal: string;
  onJournal: (text: string) => Promise<boolean>;
  onHome: () => void;
};

export default function Result({
  deckId,
  slug,
  orientation,
  focus,
  journal,
  onJournal,
  onHome,
}: Props) {
  const card = koCards[slug];
  const label = FOCUS_OPTIONS.find((option) => option.id === focus)?.label ?? "";
  if (!card) {
    return (
      <main>
        <Top title={<Top.TitleParagraph size={22}>{slug}</Top.TitleParagraph>} />
        <div style={{ padding: "0 24px", lineHeight: 1.8 }}>
          <p>이 카드를 찾을 수 없습니다.</p>
          <Button display="block" variant="weak" onClick={onHome} style={{ marginTop: 24 }}>
            처음으로
          </Button>
        </div>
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
    <main>
      <div style={{ display: "flex", justifyContent: "center", padding: "16px 24px 0" }}>
        <CardArt
          deckId={deckId}
          slug={slug}
          reversed={orientation === "reversed"}
          width={180}
        />
      </div>
      <Top
        subtitleTop={
          <Top.SubtitleParagraph size={13}>
            {label} · {orientation === "reversed" ? "역방향" : "정방향"}
          </Top.SubtitleParagraph>
        }
        title={<Top.TitleParagraph size={22}>{card.nameKo}</Top.TitleParagraph>}
      />
      <div style={{ padding: "0 24px", lineHeight: 1.8 }}>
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
        <Button display="block" variant="weak" onClick={onHome} style={{ marginTop: 24 }}>
          처음으로
        </Button>
      </div>
    </main>
  );
}
