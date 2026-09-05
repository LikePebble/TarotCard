import { Storage } from "@apps-in-toss/web-framework";
import type { MiniStore } from "./types";

/** 저장 키. 버전을 붙여 두면 나중에 모양이 바뀔 때 이관 자리가 생긴다. */
export const STORE_KEY = "arca:store:v1";

export function emptyStore(): MiniStore {
  return { readings: [], journal: {}, deckId: "classic" };
}

/**
 * 저장값을 스토어로 되돌린다.
 *
 * 어떤 값이 와도 던지지 않는다. 기기에 남은 값은 우리가 통제하지 못하고,
 * 여기서 던지면 첫 화면이 통째로 비기 때문이다. 모양이 아니면 빈 스토어로
 * 물러서고, 사용자는 기록을 잃은 대신 앱을 쓸 수 있다.
 */
export function parseStore(raw: string | null): MiniStore {
  if (raw == null) return emptyStore();
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return emptyStore();
  }
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    return emptyStore();
  }
  const o = parsed as Record<string, unknown>;
  return {
    readings: Array.isArray(o.readings) ? (o.readings as MiniStore["readings"]) : [],
    journal:
      typeof o.journal === "object" && o.journal !== null && !Array.isArray(o.journal)
        ? (o.journal as Record<string, string>)
        : {},
    deckId: typeof o.deckId === "string" ? o.deckId : "classic",
  };
}

export function serializeStore(store: MiniStore): string {
  return JSON.stringify(store);
}

export async function loadStore(): Promise<MiniStore> {
  try {
    return parseStore(await Storage.getItem(STORE_KEY));
  } catch {
    return emptyStore();
  }
}

export async function saveStore(store: MiniStore): Promise<void> {
  await Storage.setItem(STORE_KEY, serializeStore(store));
}
