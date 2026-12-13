export type StoreStatus = "loading" | "available" | "busy" | "pending" | "owned" | "unavailable";
export type Offer = { status: StoreStatus; price?: string; privacy?: boolean; message?: string };

// 네이티브가 확인한 상품과 표시 가격이 모두 있어야 구매 버튼을 연다.
export function canBuy(offer: Offer) {
  return offer.status === "available" && !!offer.price?.trim();
}

/** 리딩 결과 진입 즉시 요청하고, 일기를 쓰거나 화면이 가려지면 숨긴다. */
export function bannerEligible(hidden: boolean, viewingArt: boolean, focusedTag?: string) {
  return !hidden && !viewingArt && focusedTag !== "TEXTAREA" && focusedTag !== "INPUT";
}
