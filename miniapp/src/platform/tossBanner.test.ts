import { afterEach, describe, expect, it, vi } from "vitest";
import type { TossAds, TossAdsInitializeOptions } from "@apps-in-toss/web-framework";
import { bannerGroup, mountBanner } from "./tossBanner";

function fixture() {
  const destroy = vi.fn();
  const unavailable = vi.fn();
  const supported = { isSupported: () => true };
  const sdk = {
    initialize: Object.assign(vi.fn((options: TossAdsInitializeOptions) => {
      options.callbacks?.onInitialized?.();
    }), supported),
    attachBanner: Object.assign(vi.fn((..._args: Parameters<typeof TossAds.attachBanner>) => ({ destroy })), supported),
  };
  const mount = () => mountBanner(sdk, "group", {} as HTMLElement, "light", unavailable);
  return { sdk, mount, destroy, unavailable };
}

describe("앱인토스 결과 배너", () => {
  afterEach(() => { vi.useRealTimers(); });
  it("개발·QR에는 테스트 ID, 운영에는 토스 그룹만 사용한다", () => {
    for (const mode of ["development", "ad-test"]) {
      expect(bannerGroup(mode, "live")).toBe("ait-ad-test-banner-id");
    }
    for (const id of [undefined, " ", "ait-ad-test-banner-id", "ca-app-pub-123/456"]) {
      expect(bannerGroup("production", id)).toBeNull();
    }
    expect(bannerGroup("production", " live ")).toBe("live");
  });
  it("미지원 환경은 공간을 회수하고 요청하지 않는다", () => {
    const { sdk, mount, unavailable } = fixture();
    sdk.initialize.isSupported = () => false;
    mount();
    expect(unavailable).toHaveBeenCalledOnce();
    expect(sdk.attachBanner).not.toHaveBeenCalled();
  });
  it("렌더 성공 후에는 타임아웃 없이 이탈 시 한 번만 제거한다", () => {
    vi.useFakeTimers();
    const { sdk, mount, destroy, unavailable } = fixture();
    const stop = mount();
    const callbacks = sdk.attachBanner.mock.calls[0][2]?.callbacks;
    callbacks?.onAdRendered?.({ slotId: "a", adGroupId: "group", adMetadata: { creativeId: "c", requestId: "r" } });
    vi.advanceTimersByTime(9000);
    expect(destroy).not.toHaveBeenCalled();
    stop();
    stop();
    expect(destroy).toHaveBeenCalledOnce();
    expect(unavailable).not.toHaveBeenCalled();
  });
  it("동기 광고 없음도 반환된 슬롯을 해제한다", () => {
    const { sdk, mount, destroy, unavailable } = fixture();
    sdk.attachBanner.mockImplementation((_id, _target, opts) => {
      opts?.callbacks?.onNoFill?.({ slotId: "a", adGroupId: "group", adMetadata: {} });
      return { destroy };
    });
    mount()();
    expect(destroy).toHaveBeenCalledOnce();
    expect(unavailable).toHaveBeenCalledOnce();
  });
  it("시간 초과 또는 이탈 후 초기화가 끝나도 배너를 붙이지 않는다", () => {
    vi.useFakeTimers();
    for (const timeout of [true, false]) {
      const { sdk, mount, unavailable } = fixture();
      sdk.initialize.mockImplementation(() => {});
      const stop = mount();
      if (timeout) vi.advanceTimersByTime(8000);
      stop();
      sdk.initialize.mock.calls[0][0].callbacks?.onInitialized?.();
      expect(sdk.attachBanner).not.toHaveBeenCalled();
      expect(unavailable).toHaveBeenCalledTimes(timeout ? 1 : 0);
    }
  });
});
