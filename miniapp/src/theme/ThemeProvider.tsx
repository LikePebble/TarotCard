import { createContext, useContext, type ReactNode } from "react";
import { useTheme, type Theme } from "./useTheme";

type ThemeContextValue = { theme: Theme; setTheme: (t: Theme) => void };
const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const value = useTheme();
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useThemeContext(): ThemeContextValue {
  const v = useContext(ThemeContext);
  if (!v) throw new Error("ThemeProvider 밖에서 useThemeContext를 불렀다");
  return v;
}
