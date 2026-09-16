import { existsSync, readFileSync } from "node:fs";
import { dirname, join, normalize } from "node:path";
import { fileURLToPath, URL } from "node:url";
import { describe, expect, it } from "vitest";
import { SHARED_DATA_MODULES, SHARED_LIB_MODULES } from "./shared-manifest";

const srcDir = fileURLToPath(new URL("../../../src/", import.meta.url));

/** 값으로 끌어오면 미니앱 번들에 웹 런타임이 딸려 오는 것들. */
const FORBIDDEN = /^\s*(?:import(?!\s+type\b)(?:\s+[\s\S]*?\s+from)?\s*|export\s+[\s\S]*?\s+from\s+)["'](?:react|next|@supabase)(?:["']|\/)/m;

/** `import type`은 컴파일에서 지워지므로 런타임 그래프에 없다. 값 import만 따라간다. */
const VALUE_IMPORT = /^\s*(?:import(?!\s+type\b)(?:\s+(?:(?!;)[\s\S])*?\s+from)?\s*|export(?!\s+type\b)\s+(?:(?!;)[\s\S])*?\s+from\s+)["'](@\/(?:lib|data)\/[\w./-]+|\.{1,2}\/[\w./-]+)["']/gm;

function locateModule(rel: string): string {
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

  return path;
}

function readModule(rel: string): string {
  return readFileSync(locateModule(rel), "utf8");
}

/** 상대 경로는 실제 파일 위치 기준이다 — `data/lore`처럼 index.ts인 모듈은 자기 디렉터리가 기준. */
function resolveImport(from: string, specifier: string): string {
  if (specifier.startsWith("@/")) return specifier.slice(2);
  const fromFile = locateModule(from).slice(srcDir.length);
  return normalize(join(dirname(fromFile), specifier));
}

/** 값 import를 따라가며 모듈 그래프를 넓힌다. 전이적 오염이 이 계획이 막으려는 것이다. */
function graphOf(entry: string, seen = new Set<string>()): Set<string> {
  if (seen.has(entry)) return seen;
  seen.add(entry);
  const src = readModule(entry);
  for (const m of src.matchAll(VALUE_IMPORT)) {
    // JSON은 실행 가능한 모듈 그래프를 넓히지 않으므로 명시적으로 제외한다.
    if (m[1].endsWith(".json")) continue;
    graphOf(resolveImport(entry, m[1]), seen);
  }
  return seen;
}

const SHARED_ENTRY_MODULES = [
  ...SHARED_LIB_MODULES.map((name) => `lib/${name}`),
  ...SHARED_DATA_MODULES.map((name) => `data/${name}`),
];

describe("공유 모듈", () => {
  it("목록의 모든 모듈이 실제로 존재한다", () => {
    for (const name of SHARED_LIB_MODULES) {
      expect(() => readModule(`lib/${name}`)).not.toThrow();
    }
    for (const name of SHARED_DATA_MODULES) {
      expect(() => readModule(`data/${name}`)).not.toThrow();
    }
  });

  it("전이적으로도 react·next·supabase를 끌어오지 않는다", () => {
    const offenders: string[] = [];
    for (const entry of SHARED_ENTRY_MODULES) {
      for (const mod of graphOf(entry)) {
        if (FORBIDDEN.test(readModule(mod))) offenders.push(`${entry} -> ${mod}`);
      }
    }
    expect(offenders).toEqual([]);
  });

  it("data/focus의 상대 경로 의존성까지 추적한다", () => {
    expect(graphOf("data/focus").size).toBeGreaterThan(5);
  });
});
