import { useState } from "react";
import type { FocusId } from "@data/focus";
import { localDateOf } from "@lib/period";
import Home from "./screens/Home";
import Draw from "./screens/Draw";
import Result from "./screens/Result";
import { findReadingFor } from "./store/policy";
import { useStore } from "./store/useStore";
import type { MiniReading, Orientation } from "./store/types";

type View =
  | { name: "home" }
  | { name: "draw"; focus: FocusId }
  | { name: "result"; reading: MiniReading };

export default function App() {
  const { store, ready, update } = useStore();
  const [view, setView] = useState<View>({ name: "home" });

  function record(focus: FocusId, slug: string, orientation: Orientation) {
    const now = new Date();
    const reading: MiniReading = {
      id: `${now.getTime()}-${slug}`,
      at: now.toISOString(),
      localDate: localDateOf(now),
      deckId: store.deckId,
      slug,
      orientation,
      focus,
    };
    update((prev) => ({ ...prev, readings: [...prev.readings, reading] }));
    setView({ name: "result", reading });
  }

  function start(focus: FocusId) {
    const existing = findReadingFor(store, new Date(), focus);
    setView(existing ? { name: "result", reading: existing } : { name: "draw", focus });
  }

  if (view.name === "draw") {
    return <Draw onPick={(slug, orientation) => record(view.focus, slug, orientation)} />;
  }
  if (view.name === "result") {
    return (
      <Result
        slug={view.reading.slug}
        orientation={view.reading.orientation}
        focus={view.reading.focus}
        onHome={() => setView({ name: "home" })}
      />
    );
  }
  return (
    <Home
      store={store}
      ready={ready}
      onPickDeck={(deckId) => update((prev) => ({ ...prev, deckId }))}
      onStart={start}
    />
  );
}
