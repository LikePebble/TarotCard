import { InlineBanner, standalone } from "@platform";
import { ResultBanner } from "../components/Support";
import { CaretDown, CaretLeft } from "@phosphor-icons/react";
import { motion, useReducedMotion } from "motion/react";
import { useState, type ReactNode } from "react";
import { cardBySlug, type Card } from "@data/cards";
import { focusLabelOf, focusParagraphOf } from "@data/focus";
import { koCards } from "@data/ko";
import { reversedCards } from "@data/reversed";
import { reversedFocusParagraphOf } from "@data/reversed-focus";
import { Link, useNav } from "../Router";
import { CardArtViewer } from "../components/CardArtViewer";
import { JournalQuickNote } from "../components/JournalQuickNote";
import type { MiniStore, Orientation } from "../store/types";

/** 웹 `src/app/reading/ReadingResult.tsx`의 1카드 결과 원문(한국어 분기). */

const REVERSED_FALLBACK =
  "역방향은 본래 의미가 약해지거나 안으로 향하고, 때로 지나치게 드러난 상태로 읽습니다. 위 해석에서 어느 흐름이 늦어지거나 눌려 있는지 살펴볼 수 있습니다.";

function reversedParagraphs(card: Card): string[] {
  const text = reversedCards[card.slug]?.ko;
  return (text && text.length > 0 ? text : REVERSED_FALLBACK).split("\n\n");
}

function nameOf(card: Card): string {
  return koCards[card.slug]?.nameKo ?? card.nameEn;
}

function descriptionOf(card: Card): string[] {
  const ko = koCards[card.slug]?.description;
  return (ko && ko.length > 0 ? ko : card.en.description).split("\n\n");
}

/**
 * 역방향일 때 정방향 본문·테마를 접어 담는 토글. 정방향 텍스트는 결과를 단언하는
 * 경우가 많아 역방향 해석 옆에 그대로 펼쳐두면 정반대 톤이 한 화면에서 부딪힌다.
 */
function UprightDetails({ children }: { children: ReactNode }) {
  return (
    <details className="group mt-5 border-t border-line pt-3 lg:max-w-[520px]">
      <summary className="flex min-h-11 cursor-pointer list-none items-center gap-1.5 text-[12.5px] text-muted hover:text-cream lg:text-[13.5px]">
        정방향 해석 보기
        <CaretDown size={13} weight="bold" className="transition-transform group-open:rotate-180" aria-hidden />
      </summary>
      <div className="mt-1">{children}</div>
    </details>
  );
}

function ReversedBadge() {
  return (
    <span className="ml-2 inline-block rounded-full border border-gold px-2 py-[3px] align-middle text-[11px] font-medium leading-none text-gold lg:text-[12px]">
      역방향
    </span>
  );
}

/** 웹 `ResultActions` 중 미니앱에 있는 목적지만. 공유는 웹 링크 기능이라 옮기지 않는다. */
function ResultActions({
  deckId,
  slug,
  localDate,
  journalWritten,
}: {
  deckId: string;
  slug: string;
  localDate: string | null;
  journalWritten: boolean;
}) {
  return (
    <>
      <Link to={{ name: "card", deckId, slug }} className="btn btn-gold w-full lg:w-auto">
        카드 자세히 보기
      </Link>
      <Link to={{ name: "collection" }} tab className="btn btn-ghost w-full lg:w-auto">
        컬렉션 보기
      </Link>
      {localDate ? (
        <Link to={{ name: "journalDay", localDate }} className="btn btn-ghost w-full lg:w-auto">
          {journalWritten ? "이날의 일기 보기" : "이날의 일기 쓰기"}
        </Link>
      ) : null}
    </>
  );
}

export function OneCardResult({
  card,
  deckId,
  focus,
  orientation,
  reducedMotion,
  localDate,
  store,
  onJournal,
}: {
  card: Card;
  deckId: string;
  focus: string;
  orientation: Orientation;
  reducedMotion: boolean;
  localDate: string | null;
  store: MiniStore;
  onJournal: (localDate: string, text: string) => Promise<boolean>;
}) {
  const [viewingArt, setViewingArt] = useState(false);
  const paragraphs = descriptionOf(card);
  const themeParagraph = focusParagraphOf(focus, card.slug);
  const reversed = orientation === "reversed";
  const reversedTheme = reversed ? reversedFocusParagraphOf(focus, card.slug) : null;
  const existing = localDate ? store.journal[localDate] : undefined;

  const uprightContent = (
    <>
      <div className="space-y-3 font-serif text-[15px] text-body lg:max-w-[520px] lg:text-base">
        {paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 24)}>{paragraph}</p>
        ))}
      </div>
      {themeParagraph ? (
        <div className="mt-5 border-t border-line pt-4 lg:max-w-[520px]">
          <p className="text-[12.5px] text-gold lg:text-[13.5px]">{focusLabelOf(focus)}</p>
          <p className="mt-1.5 font-serif text-[15px] text-body lg:text-base">{themeParagraph}</p>
        </div>
      ) : null}
    </>
  );

  return (
    <motion.main
      initial={reducedMotion ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="mx-auto w-full max-w-[1280px] flex-1 px-6 pb-8 pt-1 lg:grid lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-[72px] lg:px-[72px] lg:py-20"
    >
      {standalone && <ResultBanner viewingArt={viewingArt} />}
      <div className="flex justify-center lg:justify-end">
        <CardArtViewer
          card={card}
          deckOverride={deckId}
          onOpenChange={setViewingArt}
          orientation={orientation}
          triggerClassName="relative block aspect-[2/3.4] w-[248px] cursor-zoom-in overflow-hidden rounded-xl bg-ink-2 shadow-[0_24px_60px_rgba(8,5,0,0.65)] lg:w-full lg:max-w-[400px] lg:rounded-[14px]"
        />
      </div>
      <div>
        <p className="mt-[22px] text-center text-[13px] text-muted lg:mt-0 lg:text-left lg:text-[14px]">
          오늘의 카드
          <b className="mt-0.5 block font-medium text-gold">{focusLabelOf(focus)}</b>
        </p>
        <h1 className="mt-1 text-center font-display text-[30px] font-semibold lg:text-left lg:text-[44px]">
          {nameOf(card)}
          <span className="ml-1 text-base font-normal text-muted lg:text-[22px]">{card.nameEn}</span>
          {reversed ? <ReversedBadge /> : null}
        </h1>
        {!standalone && <InlineBanner viewingArt={viewingArt} />}
        <div className="mt-4 lg:mt-6">
          {reversed ? (
            <>
              <div className="space-y-3 font-serif text-[15px] text-body lg:max-w-[520px] lg:text-base">
                {reversedParagraphs(card).map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>
              {reversedTheme ? (
                <div className="mt-5 border-t border-line pt-4 lg:max-w-[520px]">
                  <p className="text-[12.5px] text-gold lg:text-[13.5px]">{focusLabelOf(focus)}</p>
                  <p className="mt-1.5 font-serif text-[15px] text-body lg:text-base">{reversedTheme}</p>
                </div>
              ) : null}
              <UprightDetails>{uprightContent}</UprightDetails>
            </>
          ) : (
            uprightContent
          )}
        </div>
        <div className="mt-5 flex flex-col gap-2.5 lg:mt-8 lg:flex-row lg:flex-wrap lg:justify-center lg:gap-3.5">
          <ResultActions deckId={deckId} slug={card.slug} localDate={localDate} journalWritten={!!existing} />
        </div>
        {localDate ? (
          <JournalQuickNote localDate={localDate} existing={existing} onSave={(t) => onJournal(localDate, t)} />
        ) : null}
      </div>
    </motion.main>
  );
}

/** 웹 `src/app/reading/[id]/page.tsx` 원문 — 저장된 리딩을 id로 재열람한다. */
export default function ResultScreen({
  readingId,
  store,
  ready,
  onJournal,
}: {
  readingId: string;
  store: MiniStore;
  ready: boolean;
  onJournal: (localDate: string, text: string) => Promise<boolean>;
}) {
  const { goBack } = useNav();
  const reducedMotion = !!useReducedMotion();
  const backNav = (
    <nav className="flex h-14 flex-none items-center px-5 lg:hidden">
      <a
        href="#"
        onClick={(e) => {
          e.preventDefault();
          goBack();
        }}
        className="inline-flex min-h-11 items-center gap-1.5 text-sm text-muted hover:text-cream"
      >
        <CaretLeft size={16} aria-hidden />
        리딩
      </a>
    </nav>
  );
  if (!ready) return <div className="flex min-h-[100dvh] flex-col">{backNav}</div>;

  const reading = store.readings.find((r) => r.id === readingId);
  const card = reading ? cardBySlug.get(reading.slug) : undefined;
  if (!reading || !card) {
    return (
      <div className="flex min-h-[100dvh] flex-col">
        {backNav}
        <main className="mx-auto flex w-full max-w-[520px] flex-1 flex-col items-center justify-center px-6 text-center">
          <p className="font-display text-[21px] font-semibold">리딩을 찾을 수 없습니다</p>
          <p className="mt-1.5 text-[14px] text-muted">이 결과는 이 기기에 저장되어 있지 않습니다.</p>
          <Link to={{ name: "reading" }} className="btn btn-gold mt-6">
            리딩 시작하기
          </Link>
        </main>
      </div>
    );
  }
  return (
    <div className="flex min-h-[100dvh] flex-col">
      {backNav}
      <OneCardResult
        card={card}
        deckId={reading.deckId}
        focus={reading.focus}
        orientation={reading.orientation}
        reducedMotion={reducedMotion}
        localDate={reading.localDate}
        store={store}
        onJournal={onJournal}
      />
    </div>
  );
}
