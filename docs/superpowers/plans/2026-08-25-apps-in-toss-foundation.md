# 인앱토스 미니앱 기반 구축 계획

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 토스 미니앱 워크스페이스를 세우고, 해석문 정본과 순수 로직을 웹과 공유하는 통로를 만들고, 로컬 브라우저에서 첫 화면이 뜨는 것까지 확인한다.

**Architecture:** 루트 Next.js는 손대지 않는다. `miniapp/`을 npm 워크스페이스로 추가하고 `src/data`·`src/lib`를 **경로 별칭으로 참조**한다 — 파일을 옮기지 않으므로 기존 572개 테스트가 그대로 두 앱을 지킨다. 공유면의 순수성은 회귀 테스트로 고정한다.

**Tech Stack:** `@apps-in-toss/web-framework@3.1.1` (CLI 바이너리는 `ait`, 설정 파일은 `apps-in-toss.config.ts`), `@toss/tds-mobile`, `@emotion/react`, Vite, TypeScript, Vitest

## 상위 문서

- 설계: [`../specs/2026-08-25-apps-in-toss-miniapp-design.md`](../specs/2026-08-25-apps-in-toss-miniapp-design.md)
- 리포 규약: [`../../../AGENTS.md`](../../../AGENTS.md)

## Global Constraints

스펙에서 그대로 가져온다. **모든 태스크의 요구사항에 암묵적으로 포함된다.**

- **`npx`는 이 환경에서 죽는다.** 항상 `./node_modules/.bin/<도구>`를 직접 쓴다.
- **개발 서버가 떠 있는 동안 `npm run build`를 돌리지 않는다.** dev와 build가 같은 `.next`를 쓰는데 내용이 호환되지 않아 CSS가 통째로 비는 등 코드 버그처럼 보이는 증상이 생긴다. 빌드했다면 dev 서버를 띄우기 전에 `.next`를 지운다.
- **React 컴포넌트는 유닛테스트하지 않는다.** `tsc` + 순수 로직 테스트 + 실기기 확인.
- **`src/data/`의 해석문은 원전 감사를 통과한 정본이다. 전면 재작성 금지.** 이 계획은 해석문을 **읽기만** 한다.
- **루트 `src/` 아래 기존 파일을 옮기지 않는다** (T1). 유일한 예외는 `package.json`에 `workspaces` 필드를 더하는 것이다.
- 미니앱은 **오늘의 카드(`spread="one"`)만** 다룬다 (T7). `spread="three"`는 넣지 않는다.
- 하루 횟수는 **값을 새로 정하지 않고** `DAILY_TICKETS_BASE`(2) + `SIGNED_IN_BONUS`(1)을 재사용한다 (T8). 정의가 어느 파일에 있든 값의 출처는 하나여야 한다.
- 커밋 메시지는 한국어 평서형 제목 한 줄 + 이유를 적는 본문. 끝에 `Co-Authored-By: Claude Opus 5 <noreply@anthropic.com>`.

---

## File Structure

| 파일 | 책임 |
|---|---|
| `package.json` (수정) | `workspaces: ["miniapp"]` 한 줄만 추가 |
| `miniapp/package.json` | 미니앱 의존성. 웹과 분리된 React 버전을 갖는다 |
| `miniapp/tsconfig.json` | `@data/*`·`@lib/*` 경로 별칭 |
| `miniapp/vite.config.ts` | 별칭·dedupe·플러그인. **프로덕션 빌드도 읽으므로 devDependency를 import하지 않는다** |
| `miniapp/vitest.config.ts` | 테스트 설정만. `mergeConfig`로 vite 설정을 물려받는다 |
| `miniapp/index.html` | Vite 진입 문서 |
| `miniapp/src/main.tsx` | React 마운트 |
| `miniapp/apps-in-toss.config.ts` | 콘솔 등록값(`appName`·`displayName`·`icon`·`primaryColor`) |
| `miniapp/src/shared/shared-manifest.ts` | **미니앱이 공유하는 lib 모듈의 명시적 목록.** 공유면의 경계를 코드로 고정한다 |
| `miniapp/src/shared/purity.test.ts` | 공유 모듈이 react/next/supabase를 끌어오지 않음을 지킨다 |
| `miniapp/src/shared/tickets.test.ts` | 공유된 티켓 상수가 미니앱 쪽에서도 하루 3회로 읽힘을 고정한다 |
| `src/lib/tickets-policy.ts` (신규) | 티켓 **정책 상수**만. `store` 결합에서 떼어내 미니앱이 쓸 수 있게 한다 |
| `src/lib/tickets.ts` (수정) | 위 상수를 재노출한다. 웹에서 보이는 동작은 그대로 |
| `miniapp/src/App.tsx` | 첫 화면. 공유면이 실제로 살아 있음을 눈으로 확인하는 최소 화면 |

`shared-manifest.ts`를 두는 이유는, 공유면이 암묵적으로 넓어지는 것을 막기 위해서다. 미니앱이 `src/lib`의 아무 파일이나 집어 쓰기 시작하면, 어느 날 누군가 그 모듈에 React를 import하는 순간 미니앱이 깨지고 원인을 웹 쪽에서 찾게 된다.

**오염은 이미 한 겹 안쪽에 있다.** `tickets.ts`는 React를 직접 import하지 않지만
값 그래프가 9개 모듈로 번지고 그중 `store`·`collection-unseen` 둘이 `"use client"`
+ React다. `draw-policy.ts`는 11개로 번져 셋이 오염돼 있다. 그대로 공유하면 웹
전용 localStorage 스토어가 미니앱 번들에 딸려 온다. 직접 import만 보는 검사는
이걸 놓치므로 Task 2의 검사는 **값 import를 따라가며 전이적으로** 판정한다.

(2026-08-25 실측: `period`·`locale`·`card-meta`·`orientation`은 그래프 1개,
`card-index`는 3개로 모두 깨끗하다.)

전이적으로 깨끗한 것은 `period`·`locale`·`card-meta`·`card-index`·`orientation`
(타입 전용) 다섯이다. 티켓 상수는 Task 2에서 결합을 끊어 여섯 번째가 된다.

---

### Task 1: 워크스페이스 골격과 SDK — React 버전 판정

미해결 U1(React 18 고정 요구)을 **이 태스크가 실증으로 닫는다.** 문서는 `react@^18`을 명시하지만 최신 SDK의 실제 peer 요구를 확인해야 한다.

**Files:**
- Modify: `package.json` (루트, `workspaces` 필드 추가)
- Create: `miniapp/package.json`

**Interfaces:**
- Consumes: 없음 (첫 태스크)
- Produces: `miniapp/` 워크스페이스. 이후 모든 태스크가 이 디렉터리에서 작업한다. 확정된 React 버전은 Task 3의 `App.tsx`가 쓴다.

- [ ] **Step 1: SDK의 실제 peer 요구를 확인한다**

```bash
npm info @apps-in-toss/web-framework peerDependencies dependencies version
```

Expected: `react` 항목의 범위가 출력된다. `^18`이면 스펙 T2대로 React 18로 가고, `^18 || ^19`처럼 19를 포함하면 **19로 올린다** — 공유면이 넓어지고 웹과 버전이 맞는다.

판정 결과를 `docs/superpowers/specs/2026-08-25-apps-in-toss-miniapp-design.md`의 U1 행에 기록한다. 닫힌 결정은 지우지 않고 결과를 덧붙인다 (리포 규약).

- [ ] **Step 2: 루트에 워크스페이스를 선언한다**

`package.json`의 `"private": true,` 바로 다음 줄에 추가한다. **다른 필드는 건드리지 않는다.**

```json
  "workspaces": ["miniapp"],
```

- [ ] **Step 3: 미니앱 package.json을 만든다**

`<REACT_RANGE>`는 Step 1에서 확인한 값으로 채운다. 추측하지 않는다.

```json
{
  "name": "arcana-miniapp",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite --port 3000",
    "build": "vite build && ait build",
    "test": "vitest run",
    "typecheck": "tsc --noEmit"
  },
  "dependencies": {
    "@apps-in-toss/web-framework": "latest",
    "@toss/tds-mobile": "latest",
    "@toss/tds-mobile-ait": "latest",
    "@emotion/react": "^11",
    "react": "<REACT_RANGE>",
    "react-dom": "<REACT_RANGE>"
  },
  "devDependencies": {
    "@types/react": "^18",
    "@types/react-dom": "^18",
    "typescript": "^5.8.3",
    "vite": "^6",
    "vitest": "^2.1.9"
  }
}
```

- [ ] **Step 4: 설치하고 웹이 멀쩡한지 확인한다**

워크스페이스 선언은 npm의 호이스팅 방식을 바꾼다. **웹이 그대로 도는지가 이 태스크의 합격 조건이다.**

```bash
npm install
```

그다음 회귀 확인:

```bash
./node_modules/.bin/tsc --noEmit && ./node_modules/.bin/vitest run
```

Expected: `tsc` 무출력, `Test Files 56 passed / Tests 572 passed`. 숫자가 줄었으면 멈추고 원인을 찾는다.

- [ ] **Step 5: 커밋**

```bash
git add package.json package-lock.json miniapp/package.json
git commit -m "$(cat <<'EOF'
미니앱 워크스페이스를 연다

토스 미니앱은 React 버전과 디자인 시스템이 웹과 다르다. 워크스페이스를
나눠 node_modules가 그 차이를 흡수하게 한다. 루트 Next.js는 건드리지
않는다 — 해석문 정본과 기존 테스트가 있는 자리다.

Co-Authored-By: Claude Opus 5 <noreply@anthropic.com>
EOF
)"
```

---

### Task 2: 공유면 — 별칭과 순수성 회귀 테스트

**Files:**
- Create: `src/lib/tickets-policy.ts`
- Modify: `src/lib/tickets.ts:17-20` (상수 정의 → 재노출)
- Create: `miniapp/tsconfig.json`
- Create: `miniapp/vite.config.ts`
- Create: `miniapp/src/shared/shared-manifest.ts`
- Test: `miniapp/src/shared/purity.test.ts`
- Test: `miniapp/src/shared/tickets.test.ts`

**Interfaces:**
- Consumes: Task 1의 `miniapp/` 워크스페이스
- Produces:
  - `SHARED_LIB_MODULES: readonly string[]` — 공유하는 `src/lib` 모듈 이름(확장자 없음)
  - 경로 별칭 `@data/*` → `../src/data/*`, `@lib/*` → `../src/lib/*`. Task 3 이후 모든 화면이 이 별칭으로 정본을 읽는다

- [ ] **Step 0: 티켓 상수를 store 결합에서 떼어낸다**

`tickets.ts`의 상수 자체는 순수하지만 같은 파일이 `store.ts`를 값으로 끌어온다.
상수만 옮기고 원래 자리에서 재노출하면 **웹에서 보이는 것은 아무것도 바뀌지
않으면서** 미니앱이 쓸 수 있게 된다.

`src/lib/tickets-policy.ts`를 만든다:

```ts
/**
 * 티켓 정책 상수.
 *
 * `tickets.ts`에서 떼어낸 이유는 그 파일이 `store`를 값으로 끌어오고, `store`가
 * `"use client"` + React 훅이기 때문이다. 미니앱이 상수 하나를 읽으려고 웹 전용
 * localStorage 스토어를 통째로 번들에 넣을 수는 없다.
 *
 * 값의 출처는 여전히 하나다 — `tickets.ts`가 여기서 다시 내보낸다.
 */

/** 비로그인 사용자의 하루 티켓. */
export const DAILY_TICKETS_BASE = 2;

/** 로그인하면 하루에 이만큼 더 받는다. */
export const SIGNED_IN_BONUS = 1;
```

`src/lib/tickets.ts`에서 두 상수의 **정의를 지우고** 재노출로 바꾼다. 위쪽
주석(`/** 비로그인 사용자의 하루 티켓. */` 등)도 함께 옮겨진 것이므로 지운다.

```ts
export { DAILY_TICKETS_BASE, SIGNED_IN_BONUS } from "@/lib/tickets-policy";
```

- [ ] **Step 0b: 웹이 무회귀인지 확인한다**

재노출은 동작을 바꾸지 않아야 한다. 기존 티켓 테스트가 그 증인이다.

```bash
./node_modules/.bin/tsc --noEmit && ./node_modules/.bin/vitest run
```

Expected: `tsc` 무출력, `Tests 572 passed`. 하나라도 깨지면 재노출이 아니라 이동이
된 것이다 — 되돌리고 원인을 찾는다.

```bash
git add src/lib/tickets-policy.ts src/lib/tickets.ts
git commit -m "$(cat <<'EOF'
티켓 상수를 store 결합에서 떼어낸다

tickets.ts는 React를 직접 쓰지 않지만 store를 값으로 끌어오고, store는
"use client" + React 훅이다. 그래서 미니앱이 상수 하나를 읽으려 하면 웹
전용 localStorage 스토어가 통째로 번들에 딸려 온다.

상수만 옮기고 원래 자리에서 재노출한다. 값의 출처는 하나로 남고 웹에서
보이는 동작은 바뀌지 않는다.

Co-Authored-By: Claude Opus 5 <noreply@anthropic.com>
EOF
)"
```

- [ ] **Step 1: 별칭을 tsconfig에 선언한다**

`miniapp/tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "moduleResolution": "bundler",
    "jsx": "react-jsx",
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "types": ["vitest/globals"],
    "paths": {
      "@data/*": ["../src/data/*"],
      "@lib/*": ["../src/lib/*"]
    }
  },
  "include": ["src", "vite.config.ts", "apps-in-toss.config.ts"]
}
```

`include`에 `../src/data`·`../src/lib`를 넣지 않는다. 넣으면 웹 테스트 파일까지
검사 대상이 되는데, 그것들은 웹 별칭 `@/*`를 쓰므로 미니앱 tsconfig에서 풀리지
않아 `tsc`가 깨진다. 공유 모듈은 별칭 import를 따라 **전이적으로** 검사되므로
`include`에 적을 필요가 없다.

- [ ] **Step 2: 같은 별칭을 번들러에 선언한다**

`miniapp/vite.config.ts`:

```ts
import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";

export default defineConfig({
  resolve: {
    alias: {
      "@data": fileURLToPath(new URL("../src/data", import.meta.url)),
      "@lib": fileURLToPath(new URL("../src/lib", import.meta.url)),
    },
    // @emotion/react는 peer가 >=16.8.0이라 루트의 React 19로도 충족돼 호이스팅된다.
    // 그대로 두면 미니앱 코드는 18을, emotion은 19를 집어 훅 dispatcher가 갈린다.
    dedupe: ["react", "react-dom", "@emotion/react"],
  },
  test: { globals: true, environment: "node" },
});
```

- [ ] **Step 3: 공유면 목록을 만든다**

`miniapp/src/shared/shared-manifest.ts`:

```ts
/**
 * 미니앱이 웹과 공유하는 `src/lib` 모듈.
 *
 * 목록을 명시하는 이유는 공유면이 조용히 넓어지는 것을 막기 위해서다. 미니앱이
 * 아무 모듈이나 집어 쓰기 시작하면, 누군가 그 모듈에 React를 import하는 순간
 * 미니앱이 깨지고 원인을 웹 쪽에서 찾게 된다. 여기 없는 모듈은 쓰지 않는다.
 *
 * 넓힐 때는 purity 테스트를 함께 통과시켜야 한다.
 */
export const SHARED_LIB_MODULES = [
  "period",
  "locale",
  "card-meta",
  "card-index",
  "orientation",
  "tickets-policy",
] as const;
```

- [ ] **Step 4: 실패하는 순수성 테스트를 쓴다**

`miniapp/src/shared/purity.test.ts`:

```ts
import { readFileSync } from "node:fs";
import { fileURLToPath, URL } from "node:url";
import { describe, expect, it } from "vitest";
import { SHARED_LIB_MODULES } from "./shared-manifest";

const srcDir = fileURLToPath(new URL("../../../src/", import.meta.url));

/** 값으로 끌어오면 미니앱 번들에 웹 런타임이 딸려 오는 것들. */
const FORBIDDEN = /^\s*import\s+(?!type\s)[^;]*?from\s+"(react|next|@supabase)/m;

/** `import type`은 컴파일에서 지워지므로 런타임 그래프에 없다. 값 import만 따라간다. */
const VALUE_IMPORT = /^\s*import\s+(?!type\s)[^;]*?from\s+"@\/((?:lib|data)\/[\w.-]+)"/gm;

function readModule(rel: string): string {
  return readFileSync(`${srcDir}${rel}.ts`, "utf8");
}

/** 값 import를 따라가며 모듈 그래프를 넓힌다. 전이적 오염이 이 계획이 막으려는 것이다. */
function graphOf(entry: string, seen = new Set<string>()): Set<string> {
  if (seen.has(entry)) return seen;
  seen.add(entry);
  const src = readModule(entry);
  for (const m of src.matchAll(VALUE_IMPORT)) graphOf(m[1], seen);
  return seen;
}

describe("공유 lib 모듈", () => {
  it("목록의 모든 모듈이 실제로 존재한다", () => {
    for (const name of SHARED_LIB_MODULES) {
      expect(() => readModule(`lib/${name}`)).not.toThrow();
    }
  });

  it("전이적으로도 react·next·supabase를 끌어오지 않는다", () => {
    const offenders: string[] = [];
    for (const name of SHARED_LIB_MODULES) {
      for (const mod of graphOf(`lib/${name}`)) {
        if (FORBIDDEN.test(readModule(mod))) offenders.push(`${name} -> ${mod}`);
      }
    }
    expect(offenders).toEqual([]);
  });
});
```

- [ ] **Step 5: 실행해서 실패를 확인한다**

```bash
cd miniapp && ./node_modules/.bin/vitest run src/shared/purity.test.ts
```

Expected: `Cannot find module './shared-manifest'`가 아니라 **PASS 또는 구체적 실패**. 만약 `offenders`가 비어 있지 않다면 그 모듈을 `SHARED_LIB_MODULES`에서 빼고 이유를 주석으로 남긴다 — 테스트를 느슨하게 고치지 않는다.

> 참고: 워크스페이스에서는 devDependency가 루트로 호이스팅될 수 있다. `miniapp/node_modules/.bin/vitest`가 없으면 루트의 `./node_modules/.bin/vitest run miniapp/src/...`를 쓴다.

- [ ] **Step 6: 티켓 로직이 미니앱에서 하루 3회로 도는지 고정한다**

`miniapp/src/shared/tickets.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { DAILY_TICKETS_BASE, SIGNED_IN_BONUS } from "@lib/tickets-policy";

describe("미니앱 하루 횟수", () => {
  it("로그인 전제이므로 하루 3회다", () => {
    expect(DAILY_TICKETS_BASE + SIGNED_IN_BONUS).toBe(3);
  });
});
```

이 테스트는 별칭이 실제로 동작하는지도 함께 증명한다 — `@lib/tickets-policy`가 풀리지 않으면 실패한다.

- [ ] **Step 7: 두 테스트를 함께 돌린다**

```bash
cd miniapp && ../node_modules/.bin/vitest run
```

Expected: `Test Files 2 passed / Tests 3 passed` — purity 2건 + 티켓 1건

- [ ] **Step 8: 웹 회귀를 확인하고 커밋한다**

```bash
./node_modules/.bin/tsc --noEmit && ./node_modules/.bin/vitest run
```

Expected: `Tests 572 passed` — 미니앱 추가가 웹을 건드리지 않았음을 확인한다.

```bash
git add miniapp/
git commit -m "$(cat <<'EOF'
해석문 정본을 미니앱과 공유하는 통로를 낸다

파일을 옮기지 않고 경로 별칭으로만 잇는다. 정본이 한 벌로 남고 기존
572개 테스트가 그대로 두 앱을 지킨다.

공유하는 모듈은 목록으로 명시하고 순수성을 테스트로 고정한다. 목록이
없으면 공유면이 조용히 넓어지고, 언젠가 누가 tickets.ts에 React를
넣는 순간 미니앱이 깨진 채 원인을 웹에서 찾게 된다.

Co-Authored-By: Claude Opus 5 <noreply@anthropic.com>
EOF
)"
```

---

### Task 3: 미니앱 셸 — Devtools 브라우저에서 첫 화면

**Files:**
- Create: `miniapp/apps-in-toss.config.ts`
- Create: `miniapp/index.html`
- Create: `miniapp/src/main.tsx`
- Create: `miniapp/src/App.tsx`
- Modify: `miniapp/package.json` (devtools·react 플러그인 추가)
- Modify: `miniapp/vite.config.ts` (플러그인 등록)

**Interfaces:**
- Consumes: Task 2의 `@data/*`·`@lib/*`·`@/*` 별칭
- Produces: 로컬 브라우저에서 뜨는 최소 화면. 이후 화면 계획이 이 셸 위에 올라간다

- [ ] **Step 1: 의존성을 더한다**

`miniapp/package.json`의 `devDependencies`에 추가한다(알파벳 순):

```json
"@apps-in-toss/devtools": "latest",
"@vitejs/plugin-react": "^4",
```

설치는 컨트롤러가 한다(샌드박스에서 레지스트리가 막혀 있다).

- [ ] **Step 2: apps-in-toss.config.ts를 쓴다**

`appName`은 콘솔 등록값과 정확히 같아야 한다. 값은 확인됐다 — **`arcatarot`**.
이 문자열은 딥링크 `intoss://arcatarot`의 키이기도 하므로 바꾸지 않는다.

```ts
import { defineConfig } from "@apps-in-toss/web-framework/config";

export default defineConfig({
  appName: "arcatarot",
  brand: { primaryColor: "#1B1735" },
  webView: {},
  permissions: [],
  webBundleDir: "dist",
});
```

`brand`에 `displayName`이나 `icon`을 넣지 않는다 — SDK 3.x에서 빠진 필드다.

- [ ] **Step 3: vite.config.ts에 플러그인을 등록한다**

기존 `resolve` 블록은 그대로 두고 `plugins`만 더한다.

```ts
import aitDevtools from "@apps-in-toss/devtools/unplugin";
import react from "@vitejs/plugin-react";

// defineConfig({ ... }) 안에, resolve와 나란히:
  plugins: [aitDevtools.vite(), react()],
```

- [ ] **Step 4: 진입 파일을 만든다**

`miniapp/index.html`:

```html
<!doctype html>
<html lang="ko">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
    <title>아르카 타로</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

`miniapp/src/main.tsx`:

```tsx
import { createRoot } from "react-dom/client";
import App from "./App";

const container = document.getElementById("root");
if (container) {
  createRoot(container).render(<App />);
}
```

- [ ] **Step 5: 공유면이 살아 있음을 보여 주는 최소 화면을 쓴다**

`miniapp/src/App.tsx`. 카드 한 장을 정본에서 읽어 그린다 — 별칭·데이터·타입이
실제로 통하는지 화면으로 확인하는 것이 목적이다.

```tsx
import { koCards } from "@data/ko";
import { DAILY_TICKETS_BASE, SIGNED_IN_BONUS } from "@lib/tickets-policy";

const DAILY = DAILY_TICKETS_BASE + SIGNED_IN_BONUS;

export default function App() {
  const fool = koCards["the-fool"];
  return (
    <main style={{ padding: 24, lineHeight: 1.7 }}>
      <h1>아르카 타로</h1>
      <p>오늘 {DAILY}번까지 받을 수 있습니다</p>
      <h2>{fool.nameKo}</h2>
      <p>{fool.description.split("\n\n")[0]}</p>
    </main>
  );
}
```

- [ ] **Step 6: 타입을 확인한다**

```bash
cd miniapp && ../node_modules/.bin/tsc --noEmit
```

Expected: 무출력. 별칭을 못 찾으면 Task 2의 `paths`와 vite `alias`를 다시 본다.

- [ ] **Step 7: 개발 서버를 띄우고 브라우저에서 확인한다**

```bash
cd miniapp && npm run dev
```

**SDK 3.x부터 샌드박스 앱 설치·로그인이 필요 없다.** 출력된 localhost 주소를
브라우저로 열고 다음 넷을 확인한다.

- 우측 하단에 **AIT Devtools**가 보인다 (플러그인이 붙었다는 증거)
- "아르카 타로" 제목이 뜬다
- "오늘 3번까지 받을 수 있습니다" — 공유된 상수가 도달했다는 증거
- "바보" 카드 이름과 해석문 첫 문단 — 정본 데이터가 도달했다는 증거

**콘솔 에러가 없어야 한다.** 특히 `Invalid hook call`이 보이면 React가 두 벌
섞인 것이므로 Task 2의 `dedupe`를 다시 본다.

넷이 다 보이면 공유면이 실제로 살아 있는 것이다. 하나라도 안 보이면 멈춘다.

- [ ] **Step 8: 커밋**

```bash
git add miniapp/
git commit -m "$(cat <<'EOF'
미니앱 셸을 세우고 브라우저에서 확인한다

첫 화면이 해석문 정본과 티켓 상수를 함께 읽는다. 별칭이 통하는지, 정본이
실제로 도달하는지를 화면으로 확인하기 위해서다. 타입만 통과하고 화면에서
비어 보이는 상태로 다음 단계에 들어가지 않는다.

Co-Authored-By: Claude Opus 5 <noreply@anthropic.com>
EOF
)"
```

---

## 이 계획의 완료 기준

셋 다 만족해야 다음 계획으로 넘어간다.

1. `./node_modules/.bin/tsc --noEmit` 무출력 + `./node_modules/.bin/vitest run` **572개 그대로 통과** (웹 무회귀)
2. `miniapp`에서 `vitest run` 통과 (공유면 순수성 + 별칭 동작)
3. **로컬 브라우저**(AIT Devtools 표시)에서 카드 이름·해석문·하루 3회가 모두 보이고 콘솔 에러가 없음

## 후속 계획

**2026-08-26 재편** — 수익화가 광고 모델로 바뀌면서 순서가 달라졌다. 사업자
등록이 1차를 막지 않으므로 서버 작업이 통째로 뒤로 갔다.

| # | 계획 | 목표 | 선행 조건 |
|---|---|---|---|
| 2 | 리딩·도감·일지 화면 | 오늘의 카드 1장을 뽑고, 도감에 쌓이고, 한 줄을 남긴다. 기록은 `Storage` API로 기기에 남긴다 | 계획 1 |
| 3 | 덱과 아트 | 4종 전부 개방(T10). 클래식만 번들, 프리미엄 3종은 CDN | 계획 2 |
| 4 | 인앱 광고 | 배너 + 전면형·보상형. 개발은 테스트 ID로 | 계획 2, 콘솔 광고 그룹 |
| 5 | 출시 | 비게임 체크리스트 8개 카테고리, 번들 100MB 확인, 콘솔 업로드·검수 | 계획 2~4 |
| 6 | **(2차)** 토스 로그인과 계정 동기화 | 파트너 서버 + mTLS, 식별키로 쌓인 기록을 계정으로 이전 | **사업자 등록 완료**, mTLS 인증서 |

계획 6은 출시 이후다. 1차 출시에 필요한 것은 계획 2~5뿐이고, 셋 다 서버 없이
클라이언트만으로 닫힌다.

빠진 것 — **IAP는 계획에서 사라졌다.** 유료화를 넣지 않기로 했다(T12).
