import { CaretLeft, CaretRight } from "@phosphor-icons/react";
import { cardBySlug, romanNumeral } from "@data/cards";
import { deckName, decks } from "@data/decks";
import { koCards } from "@data/ko";
import { cardLore } from "@data/lore";
import { reversedCards } from "@data/reversed";
import { cardIndexLabel, suitNeighbors } from "@lib/card-index";
import { Link, useNav } from "../Router";
import { CardArtViewer } from "../components/CardArtViewer";
import type { MiniStore } from "../store/types";

const SUIT_KO = { cups: "컵", wands: "완드", swords: "소드", pentacles: "펜타클" } as const;

const SECTION_SUMMARY =
  "flex min-h-11 cursor-pointer list-none items-center justify-between py-3 font-display text-[15px] text-cream marker:content-none [&::-webkit-details-marker]:hidden";

function formatKoDate(iso: string): string {
  const d = new Date(iso);
  return `${d.getFullYear()}년 ${d.getMonth() + 1}월 ${d.getDate()}일`;
}

/** 웹 `src/components/LoreSections.tsx` 원문(한국어). */
function LoreSections({ slug, deckId }: { slug: string; deckId: string }) {
  const lore = cardLore(slug, "ko");
  if (!lore) return null;
  return (
    <section className="mt-7 lg:max-w-[560px]">
      {deckId !== "classic" && (
        <p className="mb-2 text-[12.5px] leading-relaxed text-muted">
          아래 이야기는 클래식 덱(라이더-웨이트)의 그림을 기준으로 합니다. 프리미엄 덱은 같은 카드를 저마다의 시선으로 새로 그린 것이라, 그림 속 표현은 다를 수 있습니다.
        </p>
      )}
      <details className="border-t border-line">
        <summary className={SECTION_SUMMARY}>
          카드 속 상징들 <span aria-hidden className="text-muted">＋</span>
        </summary>
        <ul className="space-y-3 pb-5">
          {lore.symbols.map((symbol) => (
            <li key={symbol.name} className="font-serif text-[14.5px] text-body">
              <span className="text-cream">{symbol.name}</span>: {symbol.meaning}
            </li>
          ))}
        </ul>
      </details>
      <details className="border-t border-line">
        <summary className={SECTION_SUMMARY}>
          카드 이야기 <span aria-hidden className="text-muted">＋</span>
        </summary>
        <div className="space-y-3 pb-5 font-serif text-[14.5px] text-body">
          {lore.story.split("\n\n").map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </div>
      </details>
      <details className="border-y border-line">
        <summary className={SECTION_SUMMARY}>
          전통 대응 <span aria-hidden className="text-muted">＋</span>
        </summary>
        <dl className="space-y-1.5 pb-5">
          {lore.correspondence.map((row) => (
            <div key={row.label} className="flex gap-3 text-[14px]">
              <dt className="w-14 flex-none text-muted">{row.label}</dt>
              <dd className="text-body">{row.value}</dd>
            </div>
          ))}
        </dl>
      </details>
    </section>
  );
}

/** 웹 `src/components/CollectHistory.tsx` 원문. 이력은 미니앱 기록(readings)에서 파생한다. */
function CollectHistory({ slug, deckId, store }: { slug: string; deckId: string; store: MiniStore }) {
  const hits = store.readings.filter((r) => r.deckId === deckId && r.slug === slug).sort((a, b) => (a.at < b.at ? -1 : 1));
  return (
    <div className="mt-7 border-t border-line pt-5 lg:mt-10 lg:pt-7">
      {hits.length > 0 ? (
        <div className="flex gap-10 lg:gap-14">
          <div>
            <p className="text-[12.5px] text-muted lg:text-[13px]">첫 수집</p>
            <p className="font-display text-[17px] lg:text-[19px]">{formatKoDate(hits[0].at)}</p>
          </div>
          <div>
            <p className="text-[12.5px] text-muted lg:text-[13px]">뽑은 횟수</p>
            <p className="font-display text-[17px] lg:text-[19px]">{hits.length}회</p>
          </div>
        </div>
      ) : (
        <div>
          <span className="inline-block rounded-full border border-line px-3 py-1 text-[12px] text-muted">미수집</span>
          <p className="mt-2.5 text-[14px] text-muted">아직 이 덱에서 만나지 않은 카드입니다.</p>
        </div>
      )}
    </div>
  );
}

/** 웹 `src/app/collection/[deckId]/[slug]/page.tsx` 원문(한국어). 메타데이터·크롤러용 링크는 뺐다. */
export default function CardDetail({ deckId, slug, store }: { deckId: string; slug: string; store: MiniStore }) {
  const { goBack, replaceTop } = useNav();
  const deck = decks.find((d) => d.id === deckId && d.active) ?? decks[0];
  const card = cardBySlug.get(slug);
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
        {deckName(deck, "ko")}
      </a>
    </nav>
  );
  if (!card) return <div className="flex min-h-[100dvh] flex-col">{backNav}</div>;

  const ko = koCards[card.slug];
  const nameKo = ko?.nameKo ?? card.nameEn;
  const description = ko?.description && ko.description.length > 0 ? ko.description : card.en.description;
  const paragraphs = description.split("\n\n");
  const enParagraphs = card.en.description.split("\n\n");
  const neighbors = suitNeighbors(card.slug);
  const reversed = reversedCards[card.slug];
  const reversedParagraphs = reversed ? reversed.ko.split("\n\n") : [];
  const reversedEnParagraphs = reversed ? reversed.en.split("\n\n") : [];
  const arcanaLabel =
    card.arcana === "major"
      ? `메이저 아르카나 ${romanNumeral(card.number)}`
      : `마이너 아르카나 · ${SUIT_KO[card.suit as keyof typeof SUIT_KO]}`;
  const goNeighbor = (s: string) => replaceTop({ name: "card", deckId: deck.id, slug: s });

  return (
    <div className="flex min-h-[100dvh] flex-col">
      {backNav}
      <main className="mx-auto w-full max-w-[1180px] flex-1 px-6 pb-10 pt-1 lg:px-[72px] lg:pb-[88px] lg:pt-14">
        <div className="lg:mt-10 lg:grid lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-[72px]">
          <div className="flex justify-center lg:block">
            <CardArtViewer card={card} deckOverride={deck.id} />
          </div>
          <div>
            <p className="mt-6 text-center text-[13px] text-muted lg:mt-0 lg:text-left lg:text-[14px]">{arcanaLabel}</p>
            <h1 className="mt-0.5 mb-[18px] text-center font-display text-[30px] font-semibold lg:mb-6 lg:text-left lg:text-[46px]">
              {nameKo}
              <span className="mt-1 block text-base font-normal text-muted lg:text-[22px]">{card.nameEn}</span>
            </h1>
            <div className="space-y-3 font-serif text-[15px] text-body lg:max-w-[560px] lg:text-base">
              {paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
            <details className="mt-3.5 lg:mt-5">
              <summary className="inline-block min-h-11 cursor-pointer pt-2.5 text-[13.5px] text-muted underline underline-offset-4 hover:text-cream">
                영어 원문 보기
              </summary>
              <div className="mt-2 space-y-3 font-serif text-[14px] text-body lg:max-w-[560px]">
                {enParagraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                ))}
              </div>
            </details>
            {reversed ? (
              <section className="mt-7 border-t border-line pt-6 lg:mt-9 lg:pt-7">
                <h2 className="font-display text-[19px] font-semibold text-gold-soft lg:text-[22px]">역방향으로 나왔다면</h2>
                <p className="mt-1 text-[12.5px] text-muted lg:text-[13px]">
                  역방향은 정방향과 정반대라는 뜻이 아닙니다. 같은 힘이 늦어지거나 안으로 향하거나, 지나치게 드러난 상태로 읽습니다.
                </p>
                <div className="mt-3 space-y-3 font-serif text-[15px] text-body lg:max-w-[560px] lg:text-base">
                  {reversedParagraphs.map((paragraph) => (
                    <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                  ))}
                </div>
                <details className="mt-3.5 lg:mt-5">
                  <summary className="inline-block min-h-11 cursor-pointer pt-2.5 text-[13.5px] text-muted underline underline-offset-4 hover:text-cream">
                    영어 원문 보기
                  </summary>
                  <div className="mt-2 space-y-3 font-serif text-[14px] text-body lg:max-w-[560px]">
                    {reversedEnParagraphs.map((paragraph) => (
                      <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                    ))}
                  </div>
                </details>
              </section>
            ) : null}
            <nav
              aria-label="같은 무리의 다른 카드"
              className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5 lg:mt-9 lg:pt-6"
            >
              {neighbors.prev ? (
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    goNeighbor(neighbors.prev!.slug);
                  }}
                  className="inline-flex min-h-11 items-center gap-1.5 text-[13.5px] text-muted hover:text-gold-soft lg:text-[14.5px]"
                >
                  <CaretLeft size={15} aria-hidden />
                  {cardIndexLabel(neighbors.prev).ko}
                </a>
              ) : (
                <span />
              )}
              <Link
                to={{ name: "deck", deckId: deck.id }}
                className="inline-flex min-h-11 items-center text-[13.5px] text-muted underline underline-offset-4 hover:text-cream lg:text-[14.5px]"
              >
                78장 전체 보기
              </Link>
              {neighbors.next ? (
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    goNeighbor(neighbors.next!.slug);
                  }}
                  className="inline-flex min-h-11 items-center gap-1.5 text-[13.5px] text-muted hover:text-gold-soft lg:text-[14.5px]"
                >
                  {cardIndexLabel(neighbors.next).ko}
                  <CaretRight size={15} aria-hidden />
                </a>
              ) : (
                <span />
              )}
            </nav>
            <LoreSections slug={card.slug} deckId={deck.id} />
            <CollectHistory slug={card.slug} deckId={deck.id} store={store} />
          </div>
        </div>
      </main>
    </div>
  );
}
