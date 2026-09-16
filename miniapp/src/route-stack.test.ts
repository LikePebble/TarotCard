import { describe, expect, it } from "vitest";
import { back, current, push, replace, replaceRoot, type Stack } from "./route-stack";

const home: Stack = [{ name: "home" }];

describe("스택 라우터", () => {
  it("push는 쌓고 back은 하나 걷는다", () => {
    const s = push(push(home, { name: "reading" }), { name: "focus" });
    expect(current(s).name).toBe("focus");
    expect(current(back(s)).name).toBe("reading");
  });

  it("루트에서 back은 아무것도 하지 않는다 — 종료는 호출자 몫", () => {
    expect(back(home)).toBe(home);
  });

  it("replace는 맨 위만 바꾼다", () => {
    const s = replace(push(home, { name: "reading" }), { name: "collection" });
    expect(s).toHaveLength(2);
    expect(current(s).name).toBe("collection");
  });

  it("탭 이동은 스택을 통째로 갈아 끼운다", () => {
    const deep = push(push(home, { name: "reading" }), { name: "focus" });
    expect(replaceRoot({ name: "my" })).toEqual([{ name: "my" }]);
    expect(deep).toHaveLength(3);
  });
});
