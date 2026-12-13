export { InlineBanner } from "./TossResultBanner";
import { graniteEvent, Storage } from "@apps-in-toss/web-framework";

export { Storage };
export const standalone = false;

export function listenBack(goBack: () => void) {
  try {
    return graniteEvent.addEventListener("backEvent", {
      onEvent: goBack,
      onError: (error) => console.warn("backEvent 처리 실패", error),
    });
  } catch {
    // 브리지가 없는 로컬 미리보기
    return undefined;
  }
}
