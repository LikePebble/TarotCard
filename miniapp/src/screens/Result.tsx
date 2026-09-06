import { koCards } from "@data/ko";
import { focusParagraphOf, FOCUS_OPTIONS } from "@data/focus";
import { reversedCards } from "@data/reversed";
import { reversedFocusParagraphOf } from "@data/reversed-focus";
import type { FocusId } from "@data/focus";
import CardArt from "../art/CardArt";
import type { Orientation } from "../store/types";
import Screen, { QuietButton } from "../ui/Screen";
import Journal from "./Journal";

const REVERSED_NOTE =
  "역방향은 본래 의미가 약해지거나 안으로 향하고, 때로 지나치게 드러난 상태로 읽습니다. 위 해석에서 어느 흐름이 늦어지거나 눌려 있는지 살펴볼 수 있습니다.";

/** 해석문 조판. 웹과 같은 15/24 나눔명조. */
const readingStyle = {
  margin: "0 0 12px",
  fontFamily: "var(--font-reading)",
  fontSize: 15,
  lineHeight: "24px",
  color: "var(--body)",
} as const;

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
      <Screen title={slug}>
        <p style={readingStyle}>이 카드를 찾을 수 없습니다.</p>
        <QuietButton onClick={onHome} style={{ marginTop: 24 }}>
          처음으로
        </QuietButton>
      </Screen>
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
    <Screen>
      <div style={{ display: "flex", justifyContent: "center", marginBottom: 20 }}>
        <CardArt
          deckId={deckId}
          slug={slug}
          reversed={orientation === "reversed"}
          width={248}
        />
      </div>
      <p style={{ margin: 0, fontSize: 13, color: "var(--muted)" }}>
        {label} · {orientation === "reversed" ? "역방향" : "정방향"}
      </p>
      <h1 style={{ fontSize: 30, lineHeight: 1.3, margin: "4px 0 16px" }}>{card.nameKo}</h1>

      {paragraphs.map((description, index) => (
        <p key={`${slug}-desc-${index}`} style={readingStyle}>
          {description}
        </p>
      ))}

      {orientation === "reversed" ? (
        <details style={{ marginTop: 8, borderTop: "1px solid var(--line)", paddingTop: 12 }}>
          <summary style={{ fontSize: 14, color: "var(--gold-soft)", cursor: "pointer" }}>
            정방향 해석 보기
          </summary>
          <div style={{ marginTop: 12 }}>
            {uprightParagraphs.map((description, index) => (
              <p key={`${slug}-upright-${index}`} style={readingStyle}>
                {description}
              </p>
            ))}
          </div>
        </details>
      ) : null}

      {paragraph ? (
        <>
          <h2 style={{ fontSize: 21, marginTop: 28, marginBottom: 10 }}>{label}</h2>
          <p style={readingStyle}>{paragraph}</p>
        </>
      ) : null}

      <Journal initial={journal} onSave={onJournal} />
      <QuietButton onClick={onHome} style={{ marginTop: 28 }}>
        처음으로
      </QuietButton>
    </Screen>
  );
}
