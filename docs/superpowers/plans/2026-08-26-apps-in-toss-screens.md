# 미니앱 리딩·도감·일지 화면 계획

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 미니앱에서 오늘의 카드 한 장을 뽑아 해석을 읽고, 만난 카드가 도감에 쌓이고, 그날의 한 줄을 남길 수 있게 한다.

**Architecture:** 해석문과 순수 로직은 웹과 공유하고(계획 1이 낸 통로), 상태 저장만 미니앱 전용으로 새로 만든다. 웹의 `store.ts`는 **동기 localStorage**인데 토스 `Storage`는 **비동기**라 그대로 쓸 수 없다. 서버는 없다 — 기록은 기기 안에만 남는다.

**Tech Stack:** React 18, `@apps-in-toss/web-framework@3.1.1` (`Storage`, `getAnonymousKey`), Vite, Vitest

## 상위 문서

- 설계: [`../specs/2026-08-25-apps-in-toss-miniapp-design.md`](../specs/2026-08-25-apps-in-toss-miniapp-design.md)
- 선행 계획: [`2026-08-25-apps-in-toss-foundation.md`](2026-08-25-apps-in-toss-foundation.md) (완료)
- 리포 규약: [`../../../AGENTS.md`](../../../AGENTS.md)

## Global Constraints

**모든 태스크의 요구사항에 암묵적으로 포함된다.**

- **`npx`는 이 환경에서 죽는다.** 항상 `./node_modules/.bin/<도구>`.
- **`localStorage`·`sessionStorage`를 쓰지 않는다** (T14). SDK 3.x는 접근하지 못한다. 저장은 `Storage` API로만 한다.
- **`src/` 아래 웹 코드를 고치지 않는다.** 미니앱은 `miniapp/` 안에서만 작업한다. 공유가 필요하면 기존 별칭(`@data/*`·`@lib/*`·`@/*`)으로 **읽기만** 한다.
- **`src/data/`의 해석문은 원전 감사를 통과한 정본이다.** 문장을 새로 쓰거나 고치지 않는다.
- **웹의 `src/lib/store.ts`를 import하지 않는다.** 값으로 끌어오면 React와 localStorage가 딸려 온다. 타입만 필요하면 `import type`을 쓴다.
- **미니앱은 "오늘의 카드"(`spread="one"`)만** 다룬다 (T7). 3카드는 없다.
- **하루 3회**는 `DAILY_TICKETS_BASE`(2) + `SIGNED_IN_BONUS`(1)에서 파생한다. 값을 새로 정하지 않는다 (T8).
- **덱 4종을 전부 연다** (T10). 소유 판정을 넣지 않는다.
- **React 컴포넌트는 유닛테스트하지 않는다.** 순수 로직만 `*.test.ts`, 화면은 브라우저로 확인한다.
- 커밋 메시지는 한국어 평서형 제목 한 줄 + 이유. 끝에 `Co-Authored-By: Claude Opus 5 <noreply@anthropic.com>`.

---

## 도메인 규칙 — 웹에서 그대로 가져오는 것

**하루 3회는 "서로 다른 주제 3개"라는 뜻이다.** 웹의 `dailySlotsUsed`가 그날 기록에서 `category`(주제)의 **중복 없는 개수**를 센다. 같은 주제를 다시 뽑는 것은 새 리딩으로 세지 않는다. 미니앱도 같은 의미를 쓴다.

**남은 횟수는 저장하지 않고 기록에서 파생한다.** 따로 저장하면 기록과 어긋날 수 있고 자정 리셋 타이머도 필요해진다. 파생값이면 둘 다 필요 없다.

**주제는 6개다** — `day`(오늘 하루)·`love`·`work`·`self`·`health`·`money`. `@data/focus`의 `FOCUS_OPTIONS`가 정본이다.

**역방향은 카드마다 독립 50%다.** `@lib/orientation`의 `pickOrientations`를 쓴다.

**역방향에는 역방향 정본이 따로 있다.** `src/data/reversed.ts`에 78장 전부,
`src/data/reversed-focus.ts`에 역방향 주제 해석이 있다. 둘 다 값 import가 없는
순수 데이터다.

**역방향일 때 정방향 본문을 그대로 깔면 안 된다.** 웹이 `ReadingResult.tsx`에
이유를 적어 두었다 — 정방향 텍스트는 "결실이 무르익는다"처럼 결과를 단언하는
경우가 많아, 역방향 해석 옆에 펼쳐 두면 정반대 톤이 한 화면에서 부딪힌다(78장
중 절반 이상이 그렇다). **역방향을 주연으로 올리고 정방향은 접는다.**

**같은 주제를 다시 열면 새로 뽑지 않고 그날의 기존 결과를 보여 준다.** 웹의 `slotState`가 이미 뽑은 (유형, 주제)에 `completed`와 `readingId`를 돌려주는 것과 같다. 이렇게 하지 않으면 같은 날 같은 주제로 리딩이 무한히 쌓이고, 하루 한 장이라는 이 서비스의 리듬도 무너진다. `findReadingFor`가 그 기존 기록을 찾는다.

**저장값은 믿지 않는다.** 기기에 남은 JSON을 우리가 통제하지 못한다. 배열이기만 하면 통과시키면 원소가 `null`일 때 정책 계층이 `TypeError`로 죽고, 파싱에서 막으려던 빈 화면이 렌더에서 그대로 난다. **원소 단위로 검사해 걸러낸다.**

---

## File Structure

| 파일 | 책임 |
|---|---|
| `miniapp/src/store/types.ts` | 미니앱 저장 타입. 웹 `ReadingRecord`의 축소판 |
| `miniapp/src/store/policy.ts` | **순수 로직.** 오늘 쓴 주제 수, 남은 횟수, 주제별 뽑기 가능 여부 |
| `miniapp/src/store/policy.test.ts` | 위 순수 로직의 시험 |
| `miniapp/src/store/storage.ts` | 토스 `Storage` 어댑터. 직렬화·파싱·기본값 |
| `miniapp/src/store/storage.test.ts` | 파싱·이관의 시험(비동기 API는 가짜로 주입) |
| `miniapp/src/store/useStore.ts` | 화면이 쓰는 React 훅. 비동기 로드와 갱신 |
| `miniapp/src/screens/Home.tsx` | 덱 선택, 남은 횟수, 주제 고르기 |
| `miniapp/src/screens/Draw.tsx` | 카드 펼침 → 한 장 선택 |
| `miniapp/src/screens/Result.tsx` | 정/역방향 해석 + 주제 해석 |
| `miniapp/src/screens/Journal.tsx` | 그날의 한 줄 |
| `miniapp/src/screens/Collection.tsx` | 만난 카드와 78장 |
| `miniapp/src/App.tsx` | 화면 전환 (기존 파일 교체) |

`policy.ts`와 `storage.ts`를 나누는 이유는, 정책은 순수해서 시험할 수 있고 저장은 비동기 SDK에 묶여 있기 때문이다. 섞어 두면 하루 3회 규칙을 시험하려고 SDK를 흉내 내야 한다.

---

### Task 1: 스토어와 정책

화면이 없다. **이 태스크의 산출물은 시험 가능한 규칙**이고, 이후 모든 화면이 여기에 기댄다.

**Files:**
- Create: `miniapp/src/store/types.ts`
- Create: `miniapp/src/store/policy.ts`
- Test: `miniapp/src/store/policy.test.ts`
- Create: `miniapp/src/store/storage.ts`
- Test: `miniapp/src/store/storage.test.ts`

**Interfaces:**
- Consumes: `@lib/tickets-policy`의 `DAILY_TICKETS_BASE`·`SIGNED_IN_BONUS`, `@lib/period`의 `localDateOf`, `@data/focus`의 `FocusId`
- Produces:
  - `type MiniReading = { id: string; at: string; localDate: string; deckId: string; slug: string; orientation: Orientation; focus: FocusId }`
  - `type MiniStore = { readings: MiniReading[]; journal: Record<string, string>; deckId: string }`
  - `DAILY_LIMIT: number` (= 3)
  - `usedFocusesOn(store: MiniStore, date: Date): Set<FocusId>`
  - `remainingDraws(store: MiniStore, date: Date): number`
  - `canDraw(store: MiniStore, date: Date, focus: FocusId): boolean`
  - `findReadingFor(store: MiniStore, date: Date, focus: FocusId): MiniReading | null`
  - `emptyStore(): MiniStore` — **`types.ts`에 둔다**(순수). `policy`와 `storage`가 함께 쓴다
  - `FOCUS_IDS: readonly FocusId[]` — **`types.ts`의 리터럴**. `@data/focus`를 값으로 끌어오지 않는다
  - `parseStore(raw: string | null): MiniStore` — 원소 단위 검증 포함
  - `loadStore(): Promise<{ store: MiniStore; loaded: boolean }>`
  - `saveStore(s: MiniStore): Promise<boolean>` — 던지지 않고 성패를 돌려준다
  - `STORE_KEY: string`

- [ ] **Step 1: 타입을 쓴다**

`miniapp/src/store/types.ts`:

```ts
import type { FocusId } from "@data/focus";

/** 카드 방향. 웹 store.ts의 같은 이름 타입과 값이 같다. */
export type Orientation = "upright" | "reversed";

/**
 * 미니앱의 리딩 한 건.
 *
 * 웹 `ReadingRecord`의 축소판이다. 미니앱은 "오늘의 카드" 한 장만 다루므로
 * `spread`·`typeId`·`isoWeek`가 필요 없고, 카드도 배열이 아니라 한 장이다.
 */
export type MiniReading = {
  id: string;
  at: string; // ISO
  localDate: string; // YYYY-MM-DD (로컬)
  deckId: string;
  slug: string;
  orientation: Orientation;
  focus: FocusId;
};

export type MiniStore = {
  readings: MiniReading[];
  /** 날짜(YYYY-MM-DD) → 그날 남긴 한 줄. */
  journal: Record<string, string>;
  /** 마지막으로 고른 덱. */
  deckId: string;
};
```

- [ ] **Step 2: 실패하는 정책 테스트를 쓴다**

`miniapp/src/store/policy.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { DAILY_LIMIT, canDraw, emptyStore, remainingDraws, usedFocusesOn } from "./policy";
import type { MiniReading, MiniStore } from "./types";

const AT = new Date("2026-08-26T09:00:00+09:00");

function reading(focus: MiniReading["focus"], localDate: string): MiniReading {
  return {
    id: `${focus}-${localDate}`,
    at: `${localDate}T09:00:00.000Z`,
    localDate,
    deckId: "classic",
    slug: "the-fool",
    orientation: "upright",
    focus,
  };
}

function storeWith(readings: MiniReading[]): MiniStore {
  return { ...emptyStore(), readings };
}

describe("하루 횟수", () => {
  it("공유 상수에서 파생해 3이다", () => {
    expect(DAILY_LIMIT).toBe(3);
  });

  it("빈 기록이면 3번 남는다", () => {
    expect(remainingDraws(emptyStore(), AT)).toBe(3);
  });

  it("같은 주제를 여러 번 뽑아도 한 번으로 센다", () => {
    const s = storeWith([reading("love", "2026-08-26"), reading("love", "2026-08-26")]);
    expect(usedFocusesOn(s, AT).size).toBe(1);
    expect(remainingDraws(s, AT)).toBe(2);
  });

  it("어제 기록은 오늘을 깎지 않는다", () => {
    const s = storeWith([reading("love", "2026-08-25")]);
    expect(remainingDraws(s, AT)).toBe(3);
  });

  it("세 주제를 쓰면 0이 되고 더 내려가지 않는다", () => {
    const s = storeWith([
      reading("love", "2026-08-26"),
      reading("work", "2026-08-26"),
      reading("self", "2026-08-26"),
      reading("money", "2026-08-26"),
    ]);
    expect(remainingDraws(s, AT)).toBe(0);
  });
});

describe("뽑기 가능 여부", () => {
  it("이미 오늘 뽑은 주제는 다시 뽑을 수 있다", () => {
    const s = storeWith([reading("love", "2026-08-26")]);
    expect(canDraw(s, AT, "love")).toBe(true);
  });

  it("남은 횟수가 없으면 새 주제는 막힌다", () => {
    const s = storeWith([
      reading("love", "2026-08-26"),
      reading("work", "2026-08-26"),
      reading("self", "2026-08-26"),
    ]);
    expect(canDraw(s, AT, "money")).toBe(false);
  });

  it("남은 횟수가 없어도 이미 쓴 주제는 열려 있다", () => {
    const s = storeWith([
      reading("love", "2026-08-26"),
      reading("work", "2026-08-26"),
      reading("self", "2026-08-26"),
    ]);
    expect(canDraw(s, AT, "work")).toBe(true);
  });
});
```

- [ ] **Step 3: 실행해서 실패를 확인한다**

```bash
./node_modules/.bin/vitest run --root miniapp src/store/policy.test.ts
```

Expected: FAIL — `Cannot find module './policy'`

- [ ] **Step 4: 정책을 구현한다**

`miniapp/src/store/policy.ts`:

```ts
import { FOCUS_OPTIONS, type FocusId } from "@data/focus";
import { localDateOf } from "@lib/period";
import { DAILY_TICKETS_BASE, SIGNED_IN_BONUS } from "@lib/tickets-policy";
import type { MiniStore } from "./types";

/**
 * 하루에 받을 수 있는 횟수.
 *
 * 값을 새로 정하지 않고 웹 상수에서 파생한다. 지급량이 바뀌면 양쪽이 함께
 * 움직여야 하기 때문이다. 미니앱은 식별키로 사용자를 구분하므로 로그인
 * 보너스가 항상 붙은 것으로 본다.
 */
export const DAILY_LIMIT = DAILY_TICKETS_BASE + SIGNED_IN_BONUS;

export const FOCUS_IDS: FocusId[] = FOCUS_OPTIONS.map((o) => o.id);

/**
 * 그날 이미 쓴 주제들.
 *
 * 횟수가 아니라 주제의 가짓수를 센다 — 웹 `dailySlotsUsed`와 같은 의미다.
 * 같은 주제를 다시 뽑는 것은 새 리딩으로 세지 않는다.
 */
export function usedFocusesOn(store: MiniStore, date: Date): Set<FocusId> {
  const day = localDateOf(date);
  return new Set(
    store.readings.filter((r) => r.localDate === day).map((r) => r.focus),
  );
}

/** 남은 횟수. 저장하지 않고 기록에서 파생한다. */
export function remainingDraws(store: MiniStore, date: Date): number {
  return Math.max(0, DAILY_LIMIT - usedFocusesOn(store, date).size);
}

/** 이미 오늘 쓴 주제는 남은 횟수와 무관하게 다시 볼 수 있다. */
export function canDraw(store: MiniStore, date: Date, focus: FocusId): boolean {
  const used = usedFocusesOn(store, date);
  return used.has(focus) || used.size < DAILY_LIMIT;
}
```

- [ ] **Step 5: 통과를 확인한다**

```bash
./node_modules/.bin/vitest run --root miniapp src/store/policy.test.ts
```

Expected: PASS, 8개

- [ ] **Step 6: 실패하는 저장 테스트를 쓴다**

`miniapp/src/store/storage.test.ts`. **비동기 SDK를 흉내 내지 않는다** — 파싱은 순수 함수라 그것만 시험한다.

```ts
import { describe, expect, it } from "vitest";
import { emptyStore, parseStore, serializeStore } from "./storage";

describe("저장값 파싱", () => {
  it("null이면 빈 스토어다", () => {
    expect(parseStore(null)).toEqual(emptyStore());
  });

  it("깨진 JSON이면 빈 스토어로 물러선다", () => {
    expect(parseStore("{not json")).toEqual(emptyStore());
  });

  it("모양이 아닌 값이면 빈 스토어로 물러선다", () => {
    expect(parseStore('"문자열"')).toEqual(emptyStore());
    expect(parseStore("42")).toEqual(emptyStore());
  });

  it("빠진 필드를 기본값으로 채운다", () => {
    const s = parseStore('{"readings":[]}');
    expect(s.journal).toEqual({});
    expect(s.deckId).toBe("classic");
  });

  it("리딩이 배열이 아니면 버린다", () => {
    expect(parseStore('{"readings":"nope"}').readings).toEqual([]);
  });

  it("직렬화한 값을 되읽으면 같다", () => {
    const s = emptyStore();
    s.journal["2026-08-26"] = "오늘은 조용했다";
    s.deckId = "wolha-biwon";
    expect(parseStore(serializeStore(s))).toEqual(s);
  });
});
```

- [ ] **Step 7: 실행해서 실패를 확인한다**

```bash
./node_modules/.bin/vitest run --root miniapp src/store/storage.test.ts
```

Expected: FAIL — `Cannot find module './storage'`

- [ ] **Step 8: 저장 어댑터를 구현한다**

`miniapp/src/store/storage.ts`. `Storage`는 **비동기**이고 값이 없으면 `null`을 준다.

```ts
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
```

- [ ] **Step 9: 전부 통과하는지 확인한다**

```bash
./node_modules/.bin/vitest run --root miniapp
cd miniapp && ../node_modules/.bin/tsc --noEmit
```

Expected: 테스트 전부 통과(기존 3개 + 새 14개), `tsc` 무출력

- [ ] **Step 10: 웹 무회귀를 확인한다**

```bash
./node_modules/.bin/tsc --noEmit && ./node_modules/.bin/vitest run
```

Expected: `Tests 572 passed`

- [ ] **Step 11: 커밋**

```bash
git add miniapp/src/store/
git commit -m "$(cat <<'EOF'
미니앱 저장과 하루 횟수 규칙을 만든다

토스 Storage는 비동기고 웹 store.ts는 동기 localStorage다. 그대로 쓸 수
없어 미니앱 전용으로 따로 만든다. 다만 하루 횟수의 의미는 웹과 같게
가져간다 — 서로 다른 주제의 가짓수를 세고, 남은 횟수는 저장하지 않고
기록에서 파생한다.

파싱은 어떤 값이 와도 던지지 않는다. 기기에 남은 값을 우리가 통제하지
못하는데 여기서 던지면 첫 화면이 통째로 빈다.

Co-Authored-By: Claude Opus 5 <noreply@anthropic.com>
EOF
)"
```

---

### Task 2: 뽑기 흐름 — 홈에서 결과까지

**Files:**
- Create: `miniapp/src/store/useStore.ts`
- Create: `miniapp/src/screens/Home.tsx`
- Create: `miniapp/src/screens/Draw.tsx`
- Create: `miniapp/src/screens/Result.tsx`
- Modify: `miniapp/src/App.tsx` (화면 전환으로 교체)

**Interfaces:**
- Consumes: Task 1의 `MiniStore`·`policy`·`loadStore`/`saveStore`, `@lib/orientation`의 `pickOrientations`·`secureRand`, `@data/decks`의 `decks`·`DEFAULT_DECK_ID`, `@data/focus`의 `FOCUS_OPTIONS`, `@data/ko`의 `koCards`, `@data/focus`의 주제별 해석
- Produces: `useStore()` 훅 — `{ store, ready, update }`. Task 3·4가 같은 훅을 쓴다

- [ ] **Step 1: 스토어 훅을 만든다**

`miniapp/src/store/useStore.ts`. 로드가 비동기라 **준비 전 상태를 명시적으로 드러낸다** — 준비 중을 "기록 없음"으로 그리면 남은 횟수가 잠깐 3으로 보였다가 줄어든다.

```tsx
import { useCallback, useEffect, useState } from "react";
import { emptyStore, loadStore, saveStore } from "./storage";
import type { MiniStore } from "./types";

export function useStore() {
  const [store, setStore] = useState<MiniStore>(emptyStore);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let alive = true;
    loadStore().then((s) => {
      if (alive) {
        setStore(s);
        setReady(true);
      }
    });
    return () => {
      alive = false;
    };
  }, []);

  /** 다음 스토어를 만들어 넘기면 화면과 저장을 함께 갱신한다. */
  const update = useCallback((next: (prev: MiniStore) => MiniStore) => {
    setStore((prev) => {
      const value = next(prev);
      void saveStore(value);
      return value;
    });
  }, []);

  return { store, ready, update };
}
```

- [ ] **Step 2: 홈 화면을 만든다**

`miniapp/src/screens/Home.tsx`. 덱을 고르고, 남은 횟수를 보여 주고, 주제를 고른다.

```tsx
import { decks } from "@data/decks";
import { FOCUS_OPTIONS } from "@data/focus";
import type { FocusId } from "@data/focus";
import { canDraw, remainingDraws, usedFocusesOn } from "../store/policy";
import type { MiniStore } from "../store/types";

type Props = {
  store: MiniStore;
  ready: boolean;
  onPickDeck: (deckId: string) => void;
  onStart: (focus: FocusId) => void;
};

export default function Home({ store, ready, onPickDeck, onStart }: Props) {
  const now = new Date();
  const remaining = remainingDraws(store, now);
  const used = usedFocusesOn(store, now);

  return (
    <main style={{ padding: 20, lineHeight: 1.7 }}>
      <h1 style={{ fontSize: 22 }}>아르카 타로</h1>
      <p>{ready ? `오늘 ${remaining}번 더 받을 수 있습니다` : " "}</p>

      <h2 style={{ fontSize: 16, marginTop: 24 }}>덱</h2>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {decks
          .filter((d) => d.active)
          .map((d) => (
            <button
              key={d.id}
              onClick={() => onPickDeck(d.id)}
              aria-pressed={store.deckId === d.id}
              style={{ padding: "8px 12px" }}
            >
              {d.nameKo}
            </button>
          ))}
      </div>

      <h2 style={{ fontSize: 16, marginTop: 24 }}>무엇을 볼까요</h2>
      <div style={{ display: "grid", gap: 8 }}>
        {FOCUS_OPTIONS.map((f) => {
          const open = canDraw(store, now, f.id);
          return (
            <button
              key={f.id}
              disabled={!ready || !open}
              onClick={() => onStart(f.id)}
              style={{ padding: 12, textAlign: "left" }}
            >
              <strong>{f.label}</strong>
              <span style={{ display: "block", fontSize: 13, opacity: 0.7 }}>
                {used.has(f.id) ? "오늘 이미 보셨습니다 · 다시 보기" : f.desc}
              </span>
            </button>
          );
        })}
      </div>
      {ready && remaining === 0 ? <p>자정이 지나면 다시 열립니다</p> : null}
    </main>
  );
}
```

문구는 웹 정본을 따른다 — `자정이 지나면 다시 열립니다`는 `@lib/tickets`의 `TICKET_RESET_NOTE`와 같은 문장이다. **`@lib/tickets`를 import하지 말 것**(store가 딸려 온다). 문자열을 그대로 쓴다.

- [ ] **Step 3: 드로우 화면을 만든다**

`miniapp/src/screens/Draw.tsx`. 카드를 펼치고 한 장을 고른다. 뒷면만 보이고, 고르는 순간 방향이 정해진다.

```tsx
import { cards } from "@data/cards";
import { pickOrientations, secureRand } from "@lib/orientation";
import type { Orientation } from "../store/types";

const SPREAD = 7;

type Props = { onPick: (slug: string, orientation: Orientation) => void };

export default function Draw({ onPick }: Props) {
  // 매 렌더마다 섞이면 고르는 동안 카드가 바뀐다. 한 번만 정한다.
  const pool = useShuffledSlugs();

  return (
    <main style={{ padding: 20 }}>
      <h1 style={{ fontSize: 18 }}>한 장을 고르세요</h1>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 16 }}>
        {pool.map((slug) => (
          <button
            key={slug}
            aria-label="카드 뒷면"
            onClick={() => onPick(slug, pickOrientations(1, secureRand)[0])}
            style={{ width: 56, height: 92, borderRadius: 6 }}
          />
        ))}
      </div>
    </main>
  );
}

function useShuffledSlugs(): string[] {
  const [pool] = useState(() => {
    const slugs = cards.map((c) => c.slug);
    for (let i = slugs.length - 1; i > 0; i--) {
      const j = Math.floor(secureRand() * (i + 1));
      [slugs[i], slugs[j]] = [slugs[j], slugs[i]];
    }
    return slugs.slice(0, SPREAD);
  });
  return pool;
}
```

`useState`를 import해야 한다: `import { useState } from "react";`

`@data/cards`의 `Card`는 `{ slug, nameEn, arcana, suit, number, image, en }`이다 — 확인됐다. 식별자는 `slug`가 맞다.

- [ ] **Step 4: 결과 화면을 만든다**

`miniapp/src/screens/Result.tsx`. 정본 해석을 그대로 보여 준다.

```tsx
import { koCards } from "@data/ko";
import { focusParagraphOf, FOCUS_OPTIONS } from "@data/focus";
import type { FocusId } from "@data/focus";
import type { Orientation } from "../store/types";

const REVERSED_NOTE =
  "역방향은 본래 의미가 약해지거나 안으로 향하고, 때로 지나치게 드러난 상태로 읽습니다.";

type Props = {
  slug: string;
  orientation: Orientation;
  focus: FocusId;
  onHome: () => void;
};

export default function Result({ slug, orientation, focus, onHome }: Props) {
  const card = koCards[slug];
  const label = FOCUS_OPTIONS.find((f) => f.id === focus)?.label ?? "";
  // "오늘 하루"(day)는 카드별 주제 해석이 없다 — KO_FOCUS에 day 키가 없어
  // null이 온다. 그때는 카드 자체의 해석이 곧 그날의 읽을거리다.
  const para = focusParagraphOf(focus, slug);

  return (
    <main style={{ padding: 20, lineHeight: 1.8 }}>
      <p style={{ opacity: 0.7 }}>
        {label} · {orientation === "reversed" ? "역방향" : "정방향"}
      </p>
      <h1 style={{ fontSize: 22 }}>{card.nameKo}</h1>
      {card.description.split("\n\n").map((p, i) => (
        <p key={`${slug}-desc-${i}`}>{p}</p>
      ))}
      {orientation === "reversed" ? <p>{REVERSED_NOTE}</p> : null}
      {para ? (
        <>
          <h2 style={{ fontSize: 16, marginTop: 24 }}>{label}</h2>
          <p>{para}</p>
        </>
      ) : null}
      <button onClick={onHome} style={{ marginTop: 24, padding: 12 }}>
        처음으로
      </button>
    </main>
  );
}
```

시그니처는 확인됐다 — `focusParagraphOf(focusId: string, slug: string, locale?: Locale): string | null`.

**`day`(오늘 하루)는 `null`을 돌려준다.** `KO_FOCUS`에 `love`·`work`·`self`·`health`·`money` 다섯만 있고 `day` 키가 없기 때문이다. 실측으로 확인했다. 그래서 위 코드가 `para`를 먼저 받아 두고 있을 때만 그린다 — `null`을 그대로 렌더하면 빈 제목만 남는다.

- [ ] **Step 5: App.tsx를 화면 전환으로 바꾼다**

`miniapp/src/App.tsx`를 통째로 교체한다.

```tsx
import { useState } from "react";
import type { FocusId } from "@data/focus";
import { localDateOf } from "@lib/period";
import Home from "./screens/Home";
import Draw from "./screens/Draw";
import Result from "./screens/Result";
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

  if (view.name === "draw") {
    return <Draw onPick={(slug, o) => record(view.focus, slug, o)} />;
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
      onStart={(focus) => setView({ name: "draw", focus })}
    />
  );
}
```

- [ ] **Step 6: 타입을 확인한다**

```bash
cd miniapp && ../node_modules/.bin/tsc --noEmit
```

Expected: 무출력. `@data/focus`나 `@data/cards`의 실제 export 이름이 달라 오류가 나면 **그 파일을 읽고 이름을 맞춘다.**

- [ ] **Step 7: 브라우저에서 흐름을 확인한다**

```bash
cd miniapp && npm run dev
```

로컬 주소를 열고 확인한다:

- 남은 횟수가 **3**으로 뜬다
- 주제 하나를 고르면 카드 뒷면 7장이 나온다
- 한 장을 고르면 결과에 카드 이름과 해석문이 뜬다
- 주제가 **`오늘 하루`가 아니면** 주제 해석 문단이 함께 뜬다
- 주제가 **`오늘 하루`이면** 주제 제목 없이 카드 해석만 뜬다(빈 제목이 남지 않는다)
- "처음으로"를 누르면 남은 횟수가 **2**로 줄어 있다
- **새로고침해도 2가 유지된다** — `Storage`에 실제로 저장됐다는 증거
- 같은 주제를 다시 고르면 열려 있고, 다른 주제 둘을 더 쓰면 나머지가 잠긴다
- 콘솔 에러 없음

- [ ] **Step 8: 커밋**

```bash
git add miniapp/src/
git commit -m "$(cat <<'EOF'
카드를 뽑고 해석을 읽는 흐름을 만든다

홈에서 주제를 고르고, 뒷면 중 한 장을 고르면 방향이 정해지고, 결과에서
정본 해석과 주제 해석을 읽는다. 기록은 Storage에 남아 새로고침해도
남은 횟수가 유지된다.

준비 전 상태를 화면에 드러낸다. 로드가 비동기라 준비 중을 "기록 없음"으로
그리면 남은 횟수가 잠깐 3으로 보였다가 줄어든다.

Co-Authored-By: Claude Opus 5 <noreply@anthropic.com>
EOF
)"
```

---

### Task 3: 일지

**Files:**
- Create: `miniapp/src/screens/Journal.tsx`
- Modify: `miniapp/src/screens/Result.tsx` (일지 입력 붙이기)

**Interfaces:**
- Consumes: Task 2의 `useStore`의 `update`, `@lib/period`의 `localDateOf`
- Produces: 없음 (화면만)

- [ ] **Step 1: 일지 입력을 만든다**

`miniapp/src/screens/Journal.tsx`. 그날의 한 줄을 쓰고 저장한다.

```tsx
import { useState } from "react";

type Props = {
  initial: string;
  onSave: (text: string) => void;
};

export default function Journal({ initial, onSave }: Props) {
  const [text, setText] = useState(initial);
  const [saved, setSaved] = useState(false);

  return (
    <section style={{ marginTop: 32 }}>
      <h2 style={{ fontSize: 16 }}>오늘 마음에 남은 것을 한 줄 적어 보세요</h2>
      <textarea
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          setSaved(false);
        }}
        rows={3}
        style={{ width: "100%", padding: 8, fontSize: 15 }}
      />
      <button
        onClick={() => {
          onSave(text.trim());
          setSaved(true);
        }}
        style={{ marginTop: 8, padding: "8px 16px" }}
      >
        저장
      </button>
      {saved ? <span style={{ marginLeft: 8, opacity: 0.7 }}>저장했습니다</span> : null}
      <p style={{ fontSize: 13, opacity: 0.7 }}>
        나중에 이 카드를 다시 만나면, 오늘 적은 마음도 함께 돌아볼 수 있습니다.
      </p>
    </section>
  );
}
```

- [ ] **Step 2: 결과 화면에 붙인다**

`Result.tsx`의 props에 두 개를 더하고, "처음으로" 버튼 **위에** `<Journal>`을 넣는다.

```tsx
  journal: string;
  onJournal: (text: string) => void;
```

```tsx
      <Journal initial={journal} onSave={onJournal} />
```

`App.tsx`에서 넘긴다:

```tsx
        journal={store.journal[view.reading.localDate] ?? ""}
        onJournal={(text) =>
          update((prev) => ({
            ...prev,
            journal: { ...prev.journal, [view.reading.localDate]: text },
          }))
        }
```

- [ ] **Step 3: 타입과 흐름을 확인한다**

```bash
cd miniapp && ../node_modules/.bin/tsc --noEmit
```

Expected: 무출력

- [ ] **Step 4: 브라우저에서 확인한다**

개발 서버에서:

- 결과 화면 아래에 입력칸이 보인다
- 한 줄 쓰고 저장하면 "저장했습니다"가 뜬다
- **새로고침 후 같은 날 다시 뽑으면 그 글이 입력칸에 그대로 있다**
- 콘솔 에러 없음

- [ ] **Step 5: 커밋**

```bash
git add miniapp/src/
git commit -m "$(cat <<'EOF'
결과 화면에서 하루 한 줄을 남긴다

카드를 읽은 자리에서 바로 적게 둔다. 화면을 옮기면 적을 마음이 식는다.
같은 날 다시 열면 쓴 글이 그대로 있다.

Co-Authored-By: Claude Opus 5 <noreply@anthropic.com>
EOF
)"
```

---

### Task 4: 도감

**Files:**
- Create: `miniapp/src/screens/Collection.tsx`
- Modify: `miniapp/src/App.tsx` (도감 진입 추가)
- Modify: `miniapp/src/screens/Home.tsx` (도감 버튼)

**Interfaces:**
- Consumes: Task 2의 `useStore`, `@data/cards`, `@data/ko`
- Produces: 없음 (화면만)

- [ ] **Step 1: 도감을 만든다**

`miniapp/src/screens/Collection.tsx`. 클래식은 78장 전부 열려 있고(T9), 만난 카드는 표시한다.

```tsx
import { cards } from "@data/cards";
import { koCards } from "@data/ko";
import type { MiniStore } from "../store/types";

type Props = { store: MiniStore; onHome: () => void };

export default function Collection({ store, onHome }: Props) {
  const met = new Set(store.readings.map((r) => r.slug));

  return (
    <main style={{ padding: 20 }}>
      <h1 style={{ fontSize: 20 }}>도감</h1>
      <p style={{ opacity: 0.7 }}>
        만난 카드 {met.size}장 · 전체 {cards.length}장
      </p>
      <ul style={{ display: "grid", gap: 4, listStyle: "none", padding: 0, marginTop: 16 }}>
        {cards.map((c) => {
          const seen = met.has(c.slug);
          return (
            <li key={c.slug} style={{ opacity: seen ? 1 : 0.45 }}>
              {koCards[c.slug]?.nameKo ?? c.slug}
              {seen ? " · 만남" : ""}
            </li>
          );
        })}
      </ul>
      <button onClick={onHome} style={{ marginTop: 24, padding: 12 }}>
        처음으로
      </button>
    </main>
  );
}
```

- [ ] **Step 2: 홈에 진입 버튼을 더한다**

`Home.tsx`의 props에 `onCollection: () => void`를 더하고, 주제 목록 아래에 버튼을 둔다.

```tsx
      <button onClick={onCollection} style={{ marginTop: 24, padding: 12 }}>
        도감 보기
      </button>
```

`App.tsx`의 `View`에 `| { name: "collection" }`을 더하고 분기를 붙인다.

- [ ] **Step 3: 타입을 확인한다**

```bash
cd miniapp && ../node_modules/.bin/tsc --noEmit
```

Expected: 무출력

- [ ] **Step 4: 브라우저에서 확인한다**

- "도감 보기"를 누르면 78장이 나온다
- 뽑은 카드에 "만남" 표시가 있고 나머지보다 진하다
- 상단 숫자가 실제 만난 장수와 맞는다
- 콘솔 에러 없음

- [ ] **Step 5: 전체 회귀를 확인하고 커밋한다**

```bash
./node_modules/.bin/tsc --noEmit && ./node_modules/.bin/vitest run
./node_modules/.bin/vitest run --root miniapp
```

Expected: 웹 572개, 미니앱 전부 통과

```bash
git add miniapp/src/
git commit -m "$(cat <<'EOF'
도감에 만난 카드를 쌓는다

클래식 78장은 뽑지 않아도 볼 수 있고, 만난 카드만 표시로 구분한다.
웹의 현행 규칙과 같다.

Co-Authored-By: Claude Opus 5 <noreply@anthropic.com>
EOF
)"
```

---

## 이 계획의 완료 기준

넷 다 만족해야 다음 계획으로 넘어간다.

1. `./node_modules/.bin/tsc --noEmit` 무출력 + `vitest run` **572개 그대로** (웹 무회귀)
2. `vitest run --root miniapp` 통과 — 정책·파싱 순수 로직
3. **브라우저에서 한 바퀴**: 주제 고르기 → 카드 뽑기 → 해석 읽기 → 한 줄 남기기 → 도감에서 확인
4. **새로고침 후에도 남은 횟수·일지·도감이 유지됨** — `Storage`가 실제로 동작한다는 증거

## 이 계획이 하지 않는 것

- 카드 아트 — 지금은 이름과 글자만. 아트는 계획 3(덱과 아트)
- 광고 — 계획 4
- 토스 로그인·계정 동기화 — 계획 6(출시 이후)
- TDS 컴포넌트 — 스펙 U2(TDS 2.4.1 대 2.5.1)가 닫히기 전에는 붙이지 않는다. 지금은 인라인 스타일로 둔다
