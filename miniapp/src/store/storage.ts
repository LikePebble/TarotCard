import { Storage } from "@apps-in-toss/web-framework";
import { FOCUS_IDS, emptyStore, type MiniReading, type MiniStore } from "./types";

/** 저장 키. 버전을 붙여 두면 나중에 모양이 바뀔 때 이관 자리가 생긴다. */
export const STORE_KEY = "arca:store:v1";

function isMiniReading(reading: unknown): reading is MiniReading {
  if (typeof reading !== "object" || reading === null || Array.isArray(reading)) {
    return false;
  }
  const r = reading as Record<string, unknown>;
  return (
    typeof r.id === "string" &&
    typeof r.at === "string" &&
    typeof r.localDate === "string" &&
    typeof r.deckId === "string" &&
    typeof r.slug === "string" &&
    (r.orientation === "upright" || r.orientation === "reversed") &&
    typeof r.focus === "string" &&
    FOCUS_IDS.includes(r.focus as (typeof FOCUS_IDS)[number])
  );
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
    readings: Array.isArray(o.readings) ? o.readings.filter(isMiniReading) : [],
    journal:
      typeof o.journal === "object" && o.journal !== null && !Array.isArray(o.journal)
        ? Object.fromEntries(
            Object.entries(o.journal).filter(([, value]) => typeof value === "string"),
          )
        : {},
    deckId: typeof o.deckId === "string" ? o.deckId : "classic",
  };
}

export function serializeStore(store: MiniStore): string {
  return JSON.stringify(store);
}

export async function loadStore(): Promise<{ store: MiniStore; loaded: boolean }> {
  try {
    return { store: parseStore(await Storage.getItem(STORE_KEY)), loaded: true };
  } catch {
    return { store: emptyStore(), loaded: false };
  }
}

export async function saveStore(store: MiniStore): Promise<boolean> {
  try {
    await Storage.setItem(STORE_KEY, serializeStore(store));
    return true;
  } catch {
    return false;
  }
}
