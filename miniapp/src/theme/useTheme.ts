import { send } from "../platform/native";
import { standalone, Storage } from "@platform";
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
  if (standalone) send(`theme:${theme}`);
}

export function useTheme() {
  const [theme, setThemeState] = useState<Theme>(DEFAULT_THEME);

  useEffect(() => {
    apply(DEFAULT_THEME);
    let alive = true;
    // 브리지가 없는 환경(로컬 브라우저·vite preview)에서는 Storage가 **동기적으로**
    // 던진다. promise catch만으로는 못 잡고 effect 예외가 트리 전체를 비운다.
    try {
      Storage.getItem(THEME_KEY)
        .then((raw) => {
          if (!alive) return;
          const t = parseTheme(raw);
          setThemeState(t);
          apply(t);
        })
        .catch(() => {});
    } catch {
      // 기본 테마로 둔다.
    }
    return () => {
      alive = false;
    };
  }, []);

  const setTheme = useCallback((t: Theme) => {
    setThemeState(t);
    apply(t);
    try {
      Storage.setItem(THEME_KEY, t).catch(() => {});
    } catch {
      // 브리지 없음. 이번 세션에서만 유지된다.
    }
  }, []);

  return { theme, setTheme };
}
