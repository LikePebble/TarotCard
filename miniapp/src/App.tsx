import { connectWidget } from "./platform/widget";
import { listenBack, standalone } from "@platform";
import { useEffect } from "react";
import type { FocusId } from "@data/focus";
import { useNav } from "./Router";
import CardDetail from "./screens/CardDetail";
import Collection from "./screens/Collection";
import Deck from "./screens/Deck";
import Draw from "./screens/Draw";
import Focus from "./screens/Focus";
import Home from "./screens/Home";
import Journal from "./screens/Journal";
import JournalDay from "./screens/JournalDay";
import Legal from "./screens/Legal";
import My from "./screens/My";
import Reading from "./screens/Reading";
import ResultScreen from "./screens/Result";
import { useStore } from "./store/useStore";

export default function App() {
  const { store, ready, update } = useStore();
  const { route, depth, goBack, goTab, navigate } = useNav();

  useEffect(() => {
    if (!standalone || !ready) return;
    return connectWidget(store, (target) => {
      // 위젯을 여러 번 눌러도 뒤로 가면 리딩 선택 화면으로 돌아옵니다.
      goTab({ name: "home" });
      navigate({ name: "reading" });
      navigate(target);
    });
  }, [ready, store, goTab, navigate]);

  // 토스 내비바 뒤로가기와 안드로이드 백버튼. 리스너를 등록하면 기본 동작(종료)이
  // 막히므로 스택이 쌓였을 때만 등록해 하나 걷고, 루트에서는 등록하지 않아 종료되게 둔다.
  useEffect(() => {
    if (depth <= 1) return;
    return listenBack(goBack);
  }, [depth, goBack]);

  const onPickDeck = (deckId: string) => {
    void update((prev) => ({ ...prev, deckId }));
  };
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
    case "collection":
      return <Collection store={store} onPickDeck={onPickDeck} />;
    case "deck":
      return <Deck key={route.deckId} deckId={route.deckId} store={store} onPickDeck={onPickDeck} />;
    case "card":
      return <CardDetail key={`${route.deckId}/${route.slug}`} deckId={route.deckId} slug={route.slug} store={store} />;
    case "my":
      return <My store={store} />;
    case "journal":
      return <Journal store={store} ready={ready} />;
    case "journalDay":
      return <JournalDay key={route.localDate} date={route.localDate} store={store} ready={ready} onJournal={onJournal} />;
    case "legal":
      return <Legal key={route.doc} doc={route.doc} />;
    case "home":
    default:
      return <Home />;
  }
}
