import { describe, expect, it } from "vitest";
import { DAILY_TICKETS_BASE, SIGNED_IN_BONUS } from "@lib/tickets-policy";

describe("미니앱 하루 횟수", () => {
  it("로그인 전제이므로 하루 3회다", () => {
    expect(DAILY_TICKETS_BASE + SIGNED_IN_BONUS).toBe(3);
  });
});
