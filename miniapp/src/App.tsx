import { graniteEvent } from "@apps-in-toss/web-framework";
import { useEffect } from "react";
import type { FocusId } from "@data/focus";
import { useNav } from "./Router";
import Draw from "./screens/Draw";
import Focus from "./screens/Focus";
import Home from "./screens/Home";
import Reading from "./screens/Reading";
import ResultScreen from "./screens/Result";
import { useStore } from "./store/useStore";

export default function App() {
  const { store, ready, loaded, update } = useStore();
  const { route, depth, goBack } = useNav();

  // 토스 내비바 뒤로가기와 안드로이드 백버튼. 리스너를 등록하면 기본 동작(종료)이
  // 막히므로 스택이 쌓였을 때만 등록해 하나 걷고, 루트에서는 등록하지 않아 종료되게 둔다.
  useEffect(() => {
    if (depth <= 1) return;
    try {
      return graniteEvent.addEventListener("backEvent", {
        onEvent: goBack,
        onError: (error) => console.warn("backEvent 처리 실패", error),
      });
    } catch {
      // 브리지가 없는 로컬 브라우저. 뒤로가기는 실기기에서만 확인한다.
      return;
    }
  }, [depth, goBack]);

  void loaded;
  const onJournal = (localDate: string, text: string) =>
    update((prev) => ({ ...prev, journal: { ...prev.journal, [localDate]: text } }));

  switch (route.name) {
    case "reading":
      return <Reading store={store} ready={ready} />;
    case "focus":
      return <Focus store={store} ready={ready} />;
    case "draw":
      return (
        <Draw
          key={route.focus}
          focus={route.focus as FocusId}
          store={store}
          ready={ready}
          update={update}
          onJournal={onJournal}
        />
      );
    case "result":
      return (
        <ResultScreen
          key={route.readingId}
          readingId={route.readingId}
          store={store}
          ready={ready}
          onJournal={onJournal}
        />
      );
    case "home":
      return <Home />;
    default:
      return <div className="min-h-[100dvh]" />;
  }
}
