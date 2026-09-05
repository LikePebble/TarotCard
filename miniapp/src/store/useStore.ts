import { useCallback, useEffect, useState } from "react";
import { loadStore, saveStore } from "./storage";
import { emptyStore, type MiniStore } from "./types";

export function useStore() {
  const [store, setStore] = useState<MiniStore>(emptyStore);
  const [ready, setReady] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let alive = true;
    loadStore().then((result) => {
      if (alive) {
        setStore(result.store);
        setLoaded(result.loaded);
        setReady(true);
      }
    });
    return () => {
      alive = false;
    };
  }, []);

  /** 다음 스토어를 만들어 넘기면 화면과 저장을 함께 갱신한다. */
  const update = useCallback(
    (next: (prev: MiniStore) => MiniStore) => {
      setStore((prev) => {
        const value = next(prev);
        if (loaded) void saveStore(value);
        return value;
      });
    },
    [loaded],
  );

  return { store, ready, loaded, update };
}
