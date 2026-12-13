import { cardBySlug } from "@data/cards";
import { deckById } from "@data/decks";
import { focusLabelOf } from "@data/focus";
import { localDateOf } from "@lib/period";
import { Link, useNav } from "../Router";
import { CardArt } from "../components/CardArt";
import { CardBack } from "../components/CardBack";
import { FlowHeader } from "../components/FlowHeader";
import { remainingDraws, ticketNoticeLinesOf } from "../store/policy";
import type { MiniStore } from "../store/types";

const panel =
  "flex w-full flex-col items-start gap-[18px] rounded-2xl border border-line bg-ink-1 p-6 text-left hover:border-line-gold lg:min-h-[330px] lg:justify-between lg:rounded-[14px] lg:p-10";

/**
 * 웹 `src/app/reading/page.tsx` + `ReadingChoice.tsx`의 "오늘의 카드" 패널 원문.
 * 과거·현재·미래 패널은 설계 T7로 옮기지 않는다. 미니앱은 덱 4종을 전부 연다(T10).
 */
export default function Reading({ store, ready }: { store: MiniStore; ready: boolean }) {
  const { navigate } = useNav();
  const deck = deckById(store.deckId);
  const now = new Date();
  const today = localDateOf(now);
  const remaining = remainingDraws(store, now);
  const oneExhausted = ready && remaining === 0;
  const todayOnes = ready
    ? [...store.readings].filter((r) => r.localDate === today).sort((a, b) => (a.at < b.at ? -1 : 1))
    : [];

  const faceEls = todayOnes.map((r) => {
    const card = cardBySlug.get(r.slug);
    if (!card) return null;
    return (
      <div key={r.id} className="flex flex-none flex-col items-center gap-1.5">
        <div className="relative overflow-hidden rounded-[12px] border border-line-gold aspect-[2/3.4] w-[52px] lg:w-24">
          <CardArt card={card} deckId={r.deckId} />
        </div>
        <span className="text-center text-[11px] text-muted lg:text-[12.5px]">{focusLabelOf(r.focus)}</span>
      </div>
    );
  });
  const backCount = todayOnes.length > 0 ? (oneExhausted ? 0 : 1) : 1;
  const cardEls = [
    ...faceEls,
    ...Array.from({ length: backCount }, (_, i) => (
      <CardBack key={`back-${i}`} deckId={deck.id} className="aspect-[2/3.4] w-[52px] lg:w-24" />
    )),
  ];

  const inner = (
    <>
      <div>
        <div className="flex items-center gap-2.5">
          <h2 className="font-display text-[21px] font-semibold lg:text-[27px]">오늘의 카드</h2>
          <span className="flex-none rounded-full border border-line-gold px-2.5 py-1 text-[11px] text-gold-soft">매일</span>
        </div>
        <p className={`mt-1 text-[13.5px] lg:text-[15px] ${oneExhausted ? "text-gold-soft" : "text-muted lg:max-w-[300px]"}`}>
          {oneExhausted
            ? "오늘의 흐름은 이미 받으셨습니다 · 다시 보기"
            : "한 장을 뽑아 오늘의 흐름을 가만히 들여다봅니다."}
        </p>
        {ready ? (
          <p className="mt-1.5 min-h-[17px] whitespace-pre-line text-[12.5px] text-muted lg:min-h-[19px] lg:text-[13.5px]">
            {ticketNoticeLinesOf(remaining)}
          </p>
        ) : (
          <p aria-hidden className="mt-1.5 min-h-[17px] lg:min-h-[19px]" />
        )}
      </div>
      <div className="flex items-start gap-1.5 lg:mt-7 lg:gap-2.5">{cardEls}</div>
    </>
  );

  const aria = oneExhausted
    ? `오늘의 카드, 오늘 받으신 ${todayOnes.length}장 다시 보기`
    : todayOnes.length > 0
      ? `오늘의 카드, 오늘 ${todayOnes.length}장 받으셨습니다 · 새로 뽑기`
      : "오늘의 카드";

  return (
    <div className="flex min-h-[100dvh] flex-col">
      <FlowHeader backLabel="홈" step="1 / 3" contentClassName="max-w-[1060px]" />
      <main className="mx-auto w-full max-w-[1060px] px-6 pb-8 pt-3 lg:px-12 lg:pb-24 lg:pt-[88px]">
        <h1 className="font-display text-[27px] font-semibold leading-[1.35] lg:text-[40px] lg:leading-[1.3]">
          어떤 리딩을 <br className="lg:hidden" />
          할까요
        </h1>
        {ready ? (
          <section className="mt-5 flex items-center gap-3 rounded-2xl border border-line bg-ink-1 p-3.5 lg:mt-7 lg:rounded-[14px] lg:p-4">
            <div className="relative h-16 w-11 flex-none overflow-hidden rounded-md bg-ink-2 lg:h-[76px] lg:w-[50px]">
              <CardBack deckId={deck.id} className="absolute inset-0" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[12px] text-muted">이번 리딩에 사용할 덱</p>
              <p className="mt-0.5 font-display text-[17px] font-semibold text-cream lg:text-[19px]">{deck.nameKo}</p>
            </div>
            <div className="flex flex-none flex-col items-end gap-1.5">
              <p className="whitespace-nowrap text-[11px] text-gold-soft">모든 프리미엄 덱 이용 가능</p>
              <Link
                to={{ name: "collection" }}
                className="inline-flex min-h-11 items-center rounded-lg border border-line-gold px-3 text-[13px] text-gold-soft hover:text-cream"
              >
                덱 바꾸기
              </Link>
            </div>
          </section>
        ) : null}
        <div className="mt-[18px] flex flex-col gap-[18px] lg:mt-12 lg:grid lg:grid-cols-[1.25fr_1fr] lg:gap-5">
          <button type="button" onClick={() => navigate({ name: "focus" })} aria-label={aria} className={panel}>
            {inner}
          </button>
        </div>
      </main>
    </div>
  );
}
