import { Cards, MoonStars, User } from "@phosphor-icons/react";
import { Link, useNav } from "../Router";

/** 웹 `src/components/TabBar.tsx` 원문. 활성 판정만 경로 문자열 대신 라우트 이름. */
export function TabBar() {
  const { route } = useNav();
  const myActive = ["my", "journal", "journalDay", "legal"].includes(route.name);
  const collectionActive = ["collection", "deck", "card"].includes(route.name);
  const readingActive = !myActive && !collectionActive;
  const item = "flex flex-1 flex-col items-center justify-center gap-[3px] text-[11px]";
  return (
    <nav
      aria-label="하단 탭"
      className="flex h-[76px] flex-none border-t border-line bg-ink-0 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden"
    >
      <Link to={{ name: "home" }} tab className={`${item} ${readingActive ? "text-gold-soft" : "text-muted"}`}>
        <MoonStars size={22} aria-hidden />
        리딩
      </Link>
      <Link to={{ name: "collection" }} tab className={`${item} ${collectionActive ? "text-gold-soft" : "text-muted"}`}>
        <Cards size={22} aria-hidden />
        컬렉션
      </Link>
      <Link to={{ name: "my" }} tab className={`${item} ${myActive ? "text-gold-soft" : "text-muted"}`}>
        <User size={22} aria-hidden />
        MY
      </Link>
    </nav>
  );
}
