import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath, URL } from "node:url";
import { describe, expect, it } from "vitest";
import { SHARED_LIB_MODULES } from "./shared-manifest";

const srcDir = fileURLToPath(new URL("../../../src/", import.meta.url));

/** 값으로 끌어오면 미니앱 번들에 웹 런타임이 딸려 오는 것들. */
const FORBIDDEN = /^\s*(?:import(?!\s+type\b)(?:\s+[\s\S]*?\s+from)?\s*|export\s+[\s\S]*?\s+from\s+)["'](?:react|next|@supabase)(?:["']|\/)/m;

/** `import type`은 컴파일에서 지워지므로 런타임 그래프에 없다. 값 import만 따라간다. */
const VALUE_IMPORT = /^\s*(?:import(?!\s+type\b)(?:\s+[\s\S]*?\s+from)?\s*|export\s+[\s\S]*?\s+from\s+)["']@\/((?:lib|data)\/[\w./-]+)["']/gm;

function readModule(rel: string): string {
  const candidates = [
    `${rel}.ts`,
    `${rel}.tsx`,
    `${rel}/index.ts`,
    `${rel}/index.tsx`,
  ];
  const path = candidates.map((candidate) => join(srcDir, candidate)).find(existsSync);

  if (!path) {
    throw new Error(`Module ${rel} was not found. Tried: ${candidates.join(", ")}`);
  }

  return readFileSync(path, "utf8");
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
