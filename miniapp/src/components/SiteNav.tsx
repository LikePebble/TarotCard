import { Link } from "../Router";

/** 웹 `MobileTopBar` 원문. 데스크톱 내비는 미니앱에 닿지 않아 옮기지 않는다. */
export function MobileTopBar() {
  return (
    <header className="flex h-14 flex-none items-center px-5 lg:hidden">
      <Link to={{ name: "home" }} tab aria-label="아르카 홈" className="inline-flex min-h-11 items-center">
        <img src="/brand/arca-logo.webp" alt="아르카 타로" width={128} height={43} className="h-auto w-[124px]" />
      </Link>
    </header>
  );
}
