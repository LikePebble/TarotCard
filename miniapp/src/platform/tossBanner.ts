import type { TossAds, TossAdsAttachBannerResult } from "@apps-in-toss/web-framework";

type BannerSDK = Pick<typeof TossAds, "initialize" | "attachBanner">;

// 개발 및 콘솔 QR 확인용 번들에는 운영 광고를 요청하지 않는다.
export function bannerGroup(mode: string, group?: string) {
  if (mode !== "production") return "ait-ad-test-banner-id";
  const id = group?.trim();
  if (!id || id.startsWith("ait-ad-test-") || id.startsWith("ca-app-pub-")) return null;
  return id;
}

export function mountBanner(
  sdk: BannerSDK, group: string, container: HTMLElement, theme: "light" | "dark",
  onUnavailable: () => void,
) {
  let stopped = false;
  let slot: TossAdsAttachBannerResult | undefined;
  const timer = setTimeout(unavailable, 8000);
  function stop() {
    stopped = true;
    clearTimeout(timer);
    const current = slot;
    slot = undefined;
    current?.destroy();
  }
  function unavailable() {
    if (stopped) return;
    stop();
    onUnavailable();
  }
  function attach() {
    if (stopped || slot) return;
    try {
      slot = sdk.attachBanner(group, container, {
        variant: "expanded", theme,
        callbacks: {
          onAdRendered: () => clearTimeout(timer),
          onNoFill: unavailable,
          onAdFailedToRender: unavailable,
        },
      });
      // SDK가 핸들을 반환하기 전에 실패 콜백을 동기 호출할 수도 있다.
      if (stopped) stop();
    } catch {
      unavailable();
    }
  }
  try {
    if (!sdk.initialize.isSupported() || !sdk.attachBanner.isSupported()) unavailable();
    else sdk.initialize({ callbacks: { onInitialized: attach, onInitializationFailed: unavailable } });
  } catch {
    unavailable();
  }
  return stop;
}
