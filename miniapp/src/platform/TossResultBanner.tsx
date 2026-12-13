import { TossAds } from "@apps-in-toss/web-framework";
import { useLayoutEffect, useRef, useState } from "react";
import { useThemeContext } from "../theme/ThemeProvider";
import { bannerGroup, mountBanner } from "./tossBanner";

const group = bannerGroup(import.meta.env.MODE, import.meta.env.VITE_TOSS_BANNER_GROUP_ID);

/** 토스 내비게이션과 겹치지 않게 본문 안에 화면 너비로 배치한다. */
export function InlineBanner({ viewingArt }: { viewingArt: boolean }) {
  const { theme } = useThemeContext();
  const container = useRef<HTMLDivElement>(null);
  const [unavailable, setUnavailable] = useState(false);
  useLayoutEffect(() => {
    if (!group || !container.current || !container.current.clientWidth || unavailable) return;
    return mountBanner(TossAds, group, container.current, theme, () => setUnavailable(true));
  }, [theme, unavailable]);

  if (!group || unavailable) return null;
  return (
    <aside aria-label="광고" className={`-mx-6 mt-5 lg:hidden [main:has(textarea:focus)_&]:invisible ${viewingArt ? "invisible" : ""}`}>
      <div ref={container} className="min-h-[102px] w-full" />
    </aside>
  );
}
