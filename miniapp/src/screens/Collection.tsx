import { CaretRight } from "@phosphor-icons/react";
import { cards } from "@data/cards";
import { decksByDefaultFirst } from "@data/decks";
import { Link } from "../Router";
import { DeckCard } from "../components/DeckCard";
import { MobileTopBar } from "../components/SiteNav";
import { TabBar } from "../components/TabBar";
import type { MiniStore } from "../store/types";

/**
 * 웹 `src/app/collection/page.tsx` 원문. 로그인 프로모션 안내·카드 의미 색인 링크·
 * 출시 테스트 도구는 웹 전용이라 옮기지 않는다. 미니앱은 덱 4종을 전부 연다(T10) —
 * 웹의 로그인+프로모션 회원과 같은 상태라 진행도는 78/78이다.
 */
export default function Collection({
  store,
  onPickDeck,
}: {
  store: MiniStore;
  onPickDeck: (deckId: string) => void;
}) {
  const list = decksByDefaultFirst(store.deckId);
  return (
    <div className="flex h-[100dvh] flex-col overflow-hidden lg:h-auto lg:min-h-[100dvh] lg:overflow-visible">
      <MobileTopBar />
      <main className="mx-auto w-full min-h-0 flex-1 overflow-y-auto px-5 pb-8 pt-2 lg:max-w-[1060px] lg:overflow-visible lg:px-12 lg:pb-[88px] lg:pt-[72px]">
        <h1 className="font-display text-[27px] font-semibold lg:text-[40px]">컬렉션</h1>
        <p className="mt-1 text-[13px] text-muted lg:text-[14px]">마음에 드는 덱을 고르고, 만난 카드 78장을 컬렉션에 모아 보세요.</p>
        <div className="mt-5 flex flex-col gap-2.5 lg:mt-8">
          {list.map((deck) => {
            const isDefault = deck.id === store.deckId;
            return (
              <div key={deck.id} className="rounded-2xl border border-line bg-ink-1 p-4 lg:rounded-[14px] lg:p-5">
                <Link to={{ name: "deck", deckId: deck.id }} className="flex items-center gap-3 transition-opacity hover:opacity-90">
                  <span className="min-w-0 flex-1">
                    <DeckCard deck={deck} collected={cards.length} isDefault={isDefault} />
                  </span>
                  <CaretRight size={18} className="text-muted" aria-hidden />
                </Link>
                {!isDefault ? (
                  <button
                    type="button"
                    onClick={() => onPickDeck(deck.id)}
                    className="mt-3 min-h-11 text-[13px] text-muted underline underline-offset-4 hover:text-cream"
                  >
                    기본 덱으로 설정
                  </button>
                ) : null}
              </div>
            );
          })}
        </div>
      </main>
      <TabBar />
    </div>
  );
}
