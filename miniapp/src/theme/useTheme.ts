import { Storage } from "@apps-in-toss/web-framework";
import { useCallback, useEffect, useState } from "react";

export type Theme = "light" | "dark";
export const THEME_KEY = "arca:theme:v1";
/** 토스 비게임 가이드가 라이트를 요구한다. 다크는 사용자가 고른다. */
export const DEFAULT_THEME: Theme = "light";

export function parseTheme(raw: string | null): Theme {
  return raw === "dark" ? "dark" : DEFAULT_THEME;
}

function apply(theme: Theme) {
  document.documentElement.dataset.theme = theme;
}

export function useTheme() {
  const [theme, setThemeState] = useState<Theme>(DEFAULT_THEME);

  useEffect(() => {
    apply(DEFAULT_THEME);
    let alive = true;
    Storage.getItem(THEME_KEY)
      .then((raw) => {
        if (!alive) return;
        const t = parseTheme(raw);
        setThemeState(t);
        apply(t);
      })
      .catch(() => {
        // 브리지가 없는 로컬 브라우저. 기본 테마로 둔다.
      });
    return () => {
      alive = false;
    };
  }, []);

  const setTheme = useCallback((t: Theme) => {
    setThemeState(t);
    apply(t);
    Storage.setItem(THEME_KEY, t).catch(() => {});
  }, []);

  return { theme, setTheme };
}
