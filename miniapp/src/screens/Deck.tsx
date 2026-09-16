import { CaretLeft, Info } from "@phosphor-icons/react";
import { useState } from "react";
import { cards } from "@data/cards";
import { deckName, decks } from "@data/decks";
import { koCards } from "@data/ko";
import { useNav } from "../Router";
import { CardArt } from "../components/CardArt";
import { DeckInfoModal } from "../components/DeckInfoModal";
import { MobileTopBar } from "../components/SiteNav";
import { TabBar } from "../components/TabBar";
import type { MiniStore } from "../store/types";

const FILTERS = [
  { id: "major", label: "메이저" },
  { id: "cups", label: "컵" },
  { id: "wands", label: "완드" },
  { id: "swords", label: "소드" },
  { id: "pentacles", label: "펜타클" },
] as const;
type Filter = (typeof FILTERS)[number]["id"];

/** 웹 `lib/catalog-filter.ts`의 `visibleCards` — 그 모듈은 순수하지만 목록에 없어 한 줄만 복사. */
function visibleCards(filter: Filter) {
  return filter === "major" ? cards.filter((c) => c.arcana === "major") : cards.filter((c) => c.suit === filter);
}

/**
 * 웹 `src/app/collection/[deckId]/page.tsx` 원문. 덱 4종을 전부 열어 두므로(T10)
 * 78장이 모두 앞면이고 진행도는 78/78이다. 필터는 URL 대신 화면 상태.
 */
export default function Deck({
  deckId,
  store,
  onPickDeck,
}: {
  deckId: string;
  store: MiniStore;
  onPickDeck: (deckId: string) => void;
}) {
  const { navigate, goBack } = useNav();
  const [filter, setFilter] = useState<Filter>("major");
  const [infoOpen, setInfoOpen] = useState(false);
  const deck = decks.find((d) => d.id === deckId && d.active) ?? decks[0];
  const isDefault = store.deckId === deck.id;
  const isPremium = deck.id !== "classic";
  const total = cards.length;
  const visible = visibleCards(filter);
  const startReading = () => {
    onPickDeck(deck.id);
    navigate({ name: "reading" });
  };

  return (
    <div className="flex h-[100dvh] flex-col overflow-hidden lg:h-auto lg:min-h-[100dvh] lg:overflow-visible">
      <MobileTopBar />
      <main className="mx-auto w-full min-h-0 flex-1 overflow-y-auto px-5 pb-8 pt-2 lg:max-w-[1280px] lg:overflow-visible lg:px-12 lg:pb-[88px] lg:pt-[72px]">
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            goBack();
          }}
          className="inline-flex min-h-11 items-center gap-1.5 text-sm text-muted hover:text-cream"
        >
          <CaretLeft size={16} aria-hidden />
          컬렉션
        </a>

        <div className="lg:flex lg:items-end lg:justify-between">
          <div>
            <div className="flex items-end justify-between lg:block">
              <div className="flex items-center gap-1">
                <h1 className="font-display text-[27px] font-semibold lg:text-[40px]">{deckName(deck, "ko")}</h1>
                <button
                  type="button"
                  onClick={() => setInfoOpen(true)}
                  className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full text-muted transition-colors hover:text-gold-soft"
                  aria-label={`${deckName(deck, "ko")} 덱 정보 보기`}
                  title="덱 정보 보기"
                >
                  <Info size={19} aria-hidden />
                </button>
              </div>
              <p className="font-display text-2xl font-semibold text-gold-soft lg:hidden">
                {total} <span className="text-sm font-normal text-muted">/ 78</span>
              </p>
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              {isDefault ? (
                <span className="rounded-full border border-line-gold px-2.5 py-1 text-[12px] text-gold-soft">기본 덱</span>
              ) : null}
              {isPremium ? (
                <span className="rounded-full border border-line px-2.5 py-1 text-[12px] text-muted">소장 중</span>
              ) : null}
            </div>
          </div>
        </div>
        <div className="mt-3 h-0.5 bg-line lg:hidden">
          <div className="h-full bg-gold transition-[width] duration-500" style={{ width: `${(total / 78) * 100}%` }} />
        </div>

        <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:flex-wrap lg:mt-8">
          <button type="button" onClick={startReading} className="btn btn-gold w-full sm:w-auto">
            {isDefault ? "지금 리딩받기" : "기본 덱 설정하고 리딩받기"}
          </button>
        </div>

        <div className="-mx-5 mt-[18px] flex gap-2 overflow-x-auto px-5 pb-1 lg:mx-0 lg:mt-8 lg:flex-wrap lg:overflow-visible lg:px-0">
          <div className="contents" role="tablist" aria-label="아르카나 필터">
            {FILTERS.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={filter === item.id}
                onClick={() => setFilter(item.id)}
                className={`inline-flex min-h-11 flex-none items-center justify-center whitespace-nowrap rounded-full border px-4 text-[13px] lg:px-5 lg:text-[14px] ${
                  filter === item.id ? "border-gold text-gold-soft" : "border-line text-muted hover:text-cream"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-y-3.5 gap-x-3 lg:mt-8 lg:grid-cols-6 lg:gap-[22px]">
          {visible.map((card) => {
            const nameKo = koCards[card.slug]?.nameKo ?? card.nameEn;
            return (
              <a
                key={card.slug}
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  navigate({ name: "card", deckId: deck.id, slug: card.slug });
                }}
                className="group block"
                aria-label={nameKo}
              >
                <div className="relative aspect-[2/3.4] overflow-hidden rounded-xl bg-ink-2 transition-transform duration-300 group-hover:scale-[1.03]">
                  <CardArt card={card} deckId={deck.id} lazy />
                </div>
                <p className="mt-[7px] text-center text-[11px] leading-[1.4] lg:mt-2.5 lg:text-[13px]">
                  <span className="relative inline-block">{nameKo}</span>
                  <br />
                  <span className="text-muted">{card.nameEn}</span>
                </p>
              </a>
            );
          })}
        </div>
      </main>
      {infoOpen ? <DeckInfoModal deck={deck} onClose={() => setInfoOpen(false)} /> : null}
      <TabBar />
    </div>
  );
}
