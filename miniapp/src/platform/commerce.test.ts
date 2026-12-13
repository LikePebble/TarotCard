import { describe, expect, it } from "vitest";
import { bannerEligible, canBuy } from "./commerce";

describe("독립 앱의 후원", () => {
  it("스토어에서 제공한 현지 가격이 있는 미구매 상태만 결제한다", () => {
    expect(canBuy({ status: "available", price: "₩1,500" })).toBe(true);
    expect(canBuy({ status: "available" })).toBe(false);
    for (const status of ["loading", "busy", "pending", "owned", "unavailable"] as const) {
      expect(canBuy({ status, price: "$0.99" })).toBe(false);
    }
  });
  it("결과를 열면 스크롤 없이 요청하고, 일기 입력과 화면 이탈 중에는 숨긴다", () => {
    expect(bannerEligible(false, false)).toBe(true);
    expect(bannerEligible(false, false, "BODY")).toBe(true);
    expect(bannerEligible(false, false, "TEXTAREA")).toBe(false);
    expect(bannerEligible(false, false, "INPUT")).toBe(false);
    expect(bannerEligible(false, true, "BUTTON")).toBe(false);
    expect(bannerEligible(true, false, "BODY")).toBe(false);
  });
});
