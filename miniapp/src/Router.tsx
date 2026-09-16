import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { back, current, push, replace, replaceRoot, type Route, type Stack } from "./route-stack";

type Nav = {
  route: Route;
  depth: number;
  navigate: (route: Route) => void;
  replaceTop: (route: Route) => void;
  goTab: (route: Route) => void;
  goBack: () => void;
};

const NavContext = createContext<Nav | null>(null);

export function RouterProvider({ children }: { children: ReactNode }) {
  const [stack, setStack] = useState<Stack>(() => replaceRoot({ name: "home" }));
  const navigate = useCallback((route: Route) => setStack((s) => push(s, route)), []);
  const replaceTop = useCallback((route: Route) => setStack((s) => replace(s, route)), []);
  const goTab = useCallback((route: Route) => setStack(replaceRoot(route)), []);
  const goBack = useCallback(() => setStack((s) => back(s)), []);
  const value = useMemo<Nav>(
    () => ({ route: current(stack), depth: stack.length, navigate, replaceTop, goTab, goBack }),
    [stack, navigate, replaceTop, goTab, goBack],
  );
  return <NavContext.Provider value={value}>{children}</NavContext.Provider>;
}

export function useNav(): Nav {
  const nav = useContext(NavContext);
  if (!nav) throw new Error("RouterProvider 밖에서 useNav를 불렀다");
  return nav;
}

/**
 * 웹의 `<Link href>` 자리. 같은 클래스명을 그대로 받아 `<a>`로 그린다 — 원문
 * 비교가 쉽고, 포커스·접근성 이름도 링크 그대로다.
 */
export function Link({
  to,
  tab = false,
  className,
  children,
  ...rest
}: {
  to: Route;
  /** 탭바처럼 스택을 갈아 끼우는 이동. */
  tab?: boolean;
  className?: string;
  children: ReactNode;
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "onClick">) {
  const { navigate, goTab } = useNav();
  return (
    <a
      href="#"
      className={className}
      onClick={(e) => {
        e.preventDefault();
        (tab ? goTab : navigate)(to);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
