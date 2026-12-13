import { describe, expect, it } from "vitest";
import { parseTheme } from "./useTheme";

describe("테마 저장값", () => {
  it("dark만 다크, 나머지는 기본(라이트)", () => {
    expect(parseTheme("dark")).toBe("dark");
    expect(parseTheme("light")).toBe("light");
    expect(parseTheme(null)).toBe("light");
    expect(parseTheme("blue")).toBe("light");
  });
});
