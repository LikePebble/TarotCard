import type { Metadata } from "next";
import { headers } from "next/headers";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CaretLeft, CaretRight } from "@phosphor-icons/react/dist/ssr";
import { CardArtViewer } from "@/components/CardArtViewer";
import { CollectHistory } from "@/components/CollectHistory";
import { CollectedCardNav } from "@/components/CollectedCardNav";
import { MarkCollectionCardSeen } from "@/components/MarkCollectionCardSeen";
import { DesktopNav } from "@/components/SiteNav";
import { LoreSections } from "@/components/LoreSections";
import { cardBySlug, cards, romanNumeral } from "@/data/cards";
import { deckArtSrc, deckName, decks } from "@/data/decks";
import { koCards } from "@/data/ko";
import { reversedCards } from "@/data/reversed";
import { cardIndexLabel, suitNeighbors } from "@/lib/card-index";
import { cardMetaDescription, cardMetaTitle } from "@/lib/card-meta";
import { validReadingId } from "@/lib/card-detail-nav";
import { catalogFilterOf, filterForCard } from "@/lib/catalog-filter";
import { localeFromHeaders } from "@/lib/locale";

const SUIT_KO = {
  cups: "컵",
  wands: "완드",
  swords: "소드",
  pentacles: "펜타클",
} as const;

/** 덱 × 카드 = 3 × 78 = 234장. 전부 빌드 타임 산출이라 런타임 비용은 없다. */
export function generateStaticParams() {
  return decks
    .filter((deck) => deck.active)
    .flatMap((deck) =>
      cards.map((card) => ({ deckId: deck.id, slug: card.slug })),
    );
}

const SITE_URL = "https://arca.realm.ai.kr";
// 루트 layout의 openGraph.siteName과 같은 값이어야 한다. 여기만 "아르카"로 두면
// 같은 사이트가 공유 카드마다 다른 이름으로 보인다.
const SITE_NAME = "아르카 타로";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ deckId: string; slug: string }>;
}): Promise<Metadata> {
  const english = localeFromHeaders(await headers()) === "en";
  const { deckId, slug } = await params;
  const card = cardBySlug.get(slug);
  const deck = decks.find((d) => d.id === deckId && d.active);
  // title은 absolute로 둔다. 루트 layout에 title.template이 생기더라도
  // 여기서 만든 완성형 제목 뒤에 접미사가 한 번 더 붙지 않게 하려는 것이다.
  if (!card || !deck) return { title: { absolute: "Arca Tarot" } };
  const nameKo = koCards[card.slug]?.nameKo ?? card.nameEn;
  const description = english
    ? card.en.description.split("\n\n")[0]
    : cardMetaDescription(
    nameKo,
    card.nameEn,
    koCards[card.slug]?.description || card.en.description,
  );
  // 3개 덱은 아트만 다르고 해석 본문이 같다. 클래식을 정본으로 삼아
  // 프리미엄 덱 156장과 ?filter=/?readingId= 변종을 한 URL로 모은다.
  const canonical = `${SITE_URL}/collection/classic/${card.slug}`;
  const title = english
    ? `${card.nameEn} Tarot Card Meaning | Arca Tarot`
    : cardMetaTitle(nameKo, card.nameEn, deck.nameKo);
  const image = {
    url: `${SITE_URL}${deckArtSrc(deck.id, card)}`,
    alt: english ? `${card.nameEn} tarot card art` : `${deck.nameKo} ${nameKo} ${card.nameEn} 카드 아트`,
  };

  return {
    title: { absolute: title },
    description,
    // 페이지는 색인하되 아트는 이미지 검색에 싣지 않는다. 이 쪽 78장을
    // 검색에 올리는 것과 아트를 지키는 것은 서로 부딪히지 않는다.
    robots: { index: true, follow: true, noimageindex: true },
    alternates: { canonical },
    openGraph: {
      type: "article",
      siteName: english ? "Arca Tarot" : SITE_NAME,
      title,
      description,
      url: canonical,
      images: [image],
    },
    // twitter를 빼면 루트 layout의 트위터 태그를 그대로 상속한다. og는 이 카드인데
    // 트위터 카드만 홈 제목·홈 이미지로 뜨는 어긋남이 생기므로 여기서 덮어쓴다.
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export default async function CardDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ deckId: string; slug: string }>;
  searchParams: Promise<{ readingId?: string | string[]; filter?: string | string[] }>;
}) {
  const english = localeFromHeaders(await headers()) === "en";
  const [{ deckId, slug }, query] = await Promise.all([params, searchParams]);
  const deck = decks.find((d) => d.id === deckId && d.active);
  const card = cardBySlug.get(slug);
  if (!deck || !card) notFound();

  const ko = koCards[card.slug];
  const nameKo = ko?.nameKo ?? card.nameEn;
  const displayName = english ? card.nameEn : nameKo;
  const description =
    english
      ? card.en.description
      : ko?.description && ko.description.length > 0
      ? ko.description
      : card.en.description;
  const paragraphs = description.split("\n\n");
  const enParagraphs = card.en.description.split("\n\n");
  /*
   * 역방향 해석. 리딩 결과 화면에만 있어서 검색 엔진이 볼 수 없던 글이다.
   * 새로 쓰는 것이 아니라 이미 원전 감사를 통과한 정본을 그대로 꺼내 온다.
   */
  /*
   * 같은 무리의 앞뒤 카드. 도감의 CollectedCardNav와 달리 수집과 무관하게
   * 항상 같은 이웃을 가리키는 **서버 렌더 링크**다. 카드 상세 78쪽이 서로
   * 이어져 있어야 크롤러가 목록을 거치지 않고도 옆으로 걸어갈 수 있다.
   */
  const neighbors = suitNeighbors(card.slug);
  const reversed = reversedCards[card.slug];
  const reversedParagraphs = reversed ? (english ? reversed.en : reversed.ko).split("\n\n") : [];
  const reversedEnParagraphs = reversed ? reversed.en.split("\n\n") : [];
  const canonical = `${SITE_URL}/collection/classic/${card.slug}`;

  const arcanaLabel =
    card.arcana === "major"
      ? english ? `Major Arcana ${romanNumeral(card.number)}` : `메이저 아르카나 ${romanNumeral(card.number)}`
      : english
        ? `Minor Arcana · ${card.suit === "cups" ? "Cups" : card.suit === "wands" ? "Wands" : card.suit === "swords" ? "Swords" : "Pentacles"}`
        : `마이너 아르카나 · ${SUIT_KO[card.suit as keyof typeof SUIT_KO]}`;

  const readingId = validReadingId(query.readingId);
  const filter = catalogFilterOf(query.filter) ?? filterForCard(card);
  const backHref = readingId
    ? `/reading/${encodeURIComponent(readingId)}`
    : `/collection/${deck.id}?filter=${filter}`;
  const backLabel = readingId ? (english ? "Back to reading" : "리딩으로 돌아가기") : deckName(deck, english ? "en" : "ko");

  return (
    <div className="flex min-h-[100dvh] flex-col">
      <DesktopNav active="collection" />
      <nav className="flex h-14 flex-none items-center px-5 lg:hidden">
        <Link
          href={backHref}
          className="inline-flex min-h-11 items-center gap-1.5 text-sm text-muted hover:text-cream"
        >
          <CaretLeft size={16} aria-hidden />
          {backLabel}
        </Link>
      </nav>
      <main className="mx-auto w-full max-w-[1180px] flex-1 px-6 pb-10 pt-1 lg:px-[72px] lg:pb-[88px] lg:pt-14">
        <MarkCollectionCardSeen deckId={deck.id} slug={card.slug} />
        <Link
          href={backHref}
          className="hidden items-center gap-1.5 text-sm text-muted hover:text-cream lg:inline-flex"
        >
          <CaretLeft size={16} aria-hidden />
          {backLabel}
        </Link>
        <div className="lg:mt-10 lg:grid lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-[72px]">
          <div className="flex justify-center lg:block">
            <CardArtViewer card={card} deckOverride={deck.id} />
          </div>
          <div>
            <p className="mt-6 text-center text-[13px] text-muted lg:mt-0 lg:text-left lg:text-[14px]">
              {arcanaLabel}
            </p>
            <h1 className="mt-0.5 mb-[18px] text-center font-display text-[30px] font-semibold lg:mb-6 lg:text-left lg:text-[46px]">
              {displayName}
              {!english ? <span className="mt-1 block text-base font-normal text-muted lg:text-[22px]">{card.nameEn}</span> : null}
            </h1>
            <section aria-labelledby="upright-meaning-title">
              <h2
                id="upright-meaning-title"
                className="mb-3 font-display text-[19px] font-semibold text-gold-soft lg:text-[22px]"
              >
                {english ? `${displayName} upright meaning` : `${displayName} 정방향 의미`}
              </h2>
              <div className="space-y-3 font-serif text-[15px] text-body lg:max-w-[560px] lg:text-base">
                {paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                ))}
              </div>
            </section>
            {!english ? <details className="mt-3.5 lg:mt-5">
              <summary className="inline-block min-h-11 cursor-pointer pt-2.5 text-[13.5px] text-muted underline underline-offset-4 hover:text-cream">
                영어 원문 보기
              </summary>
              <div className="mt-2 space-y-3 font-serif text-[14px] text-body lg:max-w-[560px]">
                {enParagraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                ))}
              </div>
            </details> : null}
            {reversed ? (
              <section className="mt-7 border-t border-line pt-6 lg:mt-9 lg:pt-7">
                <h2 className="font-display text-[19px] font-semibold text-gold-soft lg:text-[22px]">
                  {english ? "If it appears reversed" : "역방향으로 나왔다면"}
                </h2>
                <p className="mt-1 text-[12.5px] text-muted lg:text-[13px]">
                  {english ? "A reversed card is not simply the opposite. It can show the same energy delayed, turned inward, or overextended." : "카드가 거꾸로 나와도 뜻이 꼭 반대가 되지는 않아요. 같은 성향이 겉으로 드러나지 않거나 지나치게 강해질 수도 있어요."}
                </p>
                <div className="mt-3 space-y-3 font-serif text-[15px] text-body lg:max-w-[560px] lg:text-base">
                  {reversedParagraphs.map((paragraph) => (
                    <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                  ))}
                </div>
                {!english ? <details className="mt-3.5 lg:mt-5">
                  <summary className="inline-block min-h-11 cursor-pointer pt-2.5 text-[13.5px] text-muted underline underline-offset-4 hover:text-cream">
                    영어 원문 보기
                  </summary>
                  <div className="mt-2 space-y-3 font-serif text-[14px] text-body lg:max-w-[560px]">
                    {reversedEnParagraphs.map((paragraph) => (
                      <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                    ))}
                  </div>
                </details> : null}
              </section>
            ) : null}
            <nav
              aria-label={english ? "Other cards in this group" : "같은 무리의 다른 카드"}
              className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5 lg:mt-9 lg:pt-6"
            >
              {neighbors.prev ? (
                <Link
                  href={`/collection/classic/${neighbors.prev.slug}`}
                  className="inline-flex min-h-11 items-center gap-1.5 text-[13.5px] text-muted hover:text-gold-soft lg:text-[14.5px]"
                >
                  <CaretLeft size={15} aria-hidden />
                  {english ? neighbors.prev.nameEn : cardIndexLabel(neighbors.prev).ko}
                </Link>
              ) : (
                <span />
              )}
              <Link
                href="/card-meanings"
                className="inline-flex min-h-11 items-center text-[13.5px] text-muted underline underline-offset-4 hover:text-cream lg:text-[14.5px]"
              >
                {english ? "View all 78 cards" : "78장 전체 보기"}
              </Link>
              {neighbors.next ? (
                <Link
                  href={`/collection/classic/${neighbors.next.slug}`}
                  className="inline-flex min-h-11 items-center gap-1.5 text-[13.5px] text-muted hover:text-gold-soft lg:text-[14.5px]"
                >
                  {english ? neighbors.next.nameEn : cardIndexLabel(neighbors.next).ko}
                  <CaretRight size={15} aria-hidden />
                </Link>
              ) : (
                <span />
              )}
            </nav>
            <LoreSections slug={card.slug} deckId={deck.id} />
            <CollectHistory slug={card.slug} deckId={deck.id} />
            <CollectedCardNav
              deckId={deck.id}
              slug={card.slug}
              readingId={readingId}
              filter={filter}
            />
          </div>
        </div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "WebPage",
                name: english
                  ? `${card.nameEn} Tarot Card Meaning`
                  : `${nameKo} ${card.nameEn} 타로 카드 의미`,
                description,
                inLanguage: english ? "en" : "ko",
                url: canonical,
                about: {
                  "@type": "Thing",
                  name: english ? card.nameEn : `${nameKo} (${card.nameEn})`,
                },
                isPartOf: {
                  "@type": "WebSite",
                  name: english ? "Arca Tarot" : SITE_NAME,
                  url: SITE_URL,
                },
              },
              {
                "@context": "https://schema.org",
                "@type": "BreadcrumbList",
                itemListElement: [
                  {
                    "@type": "ListItem",
                    position: 1,
                    name: english ? "Home" : "홈",
                    item: `${SITE_URL}/`,
                  },
                  {
                    "@type": "ListItem",
                    position: 2,
                    name: english ? "Tarot Card Meanings" : "타로 카드 78장 의미",
                    item: `${SITE_URL}/card-meanings`,
                  },
                  {
                    "@type": "ListItem",
                    position: 3,
                    name: displayName,
                    item: canonical,
                  },
                ],
              },
            ]),
          }}
        />
      </main>
    </div>
  );
}
