import { useCallback, useEffect, useRef, useState } from "react";
import { loadStore, saveStore } from "./storage";
import { emptyStore, type MiniStore } from "./types";

export function useStore() {
  const [store, setStore] = useState<MiniStore>(emptyStore);
  const [ready, setReady] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const storeRef = useRef(store);

  useEffect(() => {
    let alive = true;
    loadStore().then((result) => {
      if (alive) {
        storeRef.current = result.store;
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
    async (next: (prev: MiniStore) => MiniStore): Promise<boolean> => {
      if (!loaded) return false;
      const value = next(storeRef.current);
      storeRef.current = value;
      setStore(value);
      return saveStore(value);
    },
    [loaded],
  );

  return { store, ready, loaded, update };
}
