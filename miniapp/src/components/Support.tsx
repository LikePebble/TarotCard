import { Heart } from "@phosphor-icons/react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { bannerEligible, canBuy, type Offer } from "../platform/commerce";
import { send } from "../platform/native";

export function Support() {
  const [offer, setOffer] = useState<Offer>({ status: "loading" });
  function request(action: "status" | "buy" | "restore" | "privacy") {
    setOffer((prev) => ({ ...prev, status: "busy", message: "" }));
    if (!send(action)) setOffer({ status: "unavailable" });
  }
  useEffect(() => {
    const update = (event: Event) => setOffer((event as CustomEvent<Offer>).detail);
    window.addEventListener("arca-store", update);
    request("status");
    return () => window.removeEventListener("arca-store", update);
  }, []);
  const busy = offer.status === "busy" || offer.status === "loading";
  const owned = offer.status === "owned";
  return (
    <section aria-label="광고 제거" className="rounded-2xl border border-line-gold bg-ink-1 px-5 pt-5 pb-2">
      <h2 className="flex items-center gap-3 font-display text-[17px] font-semibold">
        <Heart size={22} weight={owned ? "fill" : "regular"} className="text-gold-soft" aria-hidden />
        {owned ? "광고 제거 적용 중" : "광고 영구 제거"}
      </h2>
      <p className="mt-2 text-[13px] text-body">
        {owned ? "이제 리딩 결과에 광고가 나오지 않아요. 후원해 주셔서 고마워요." : "한 번만 결제하면 리딩 결과를 광고 없이 볼 수 있어요. 자동으로 갱신되지 않아요."}
      </p>
      {canBuy(offer) && <button type="button" onClick={() => request("buy")} className="btn btn-gold mt-4 w-full">
        {offer.price} · 광고 제거하기
      </button>}
      <p role="status" className="mt-2 text-[13px] text-muted empty:mt-0">
        {busy ? "구매 내역을 확인하고 있어요." : offer.message ||
          (offer.status === "pending" ? "결제 승인을 기다리고 있어요." :
            offer.status === "unavailable" ? "상품을 불러오지 못했어요. 잠시 후 다시 시도해 주세요." : "")}
      </p>
      <div className="flex flex-wrap gap-x-5 text-[13px] text-gold-soft">
        {!owned && <button type="button" disabled={busy} className="min-h-11" onClick={() => request("restore")}>구매 복원</button>}
        {offer.status === "unavailable" && <button type="button" className="min-h-11" onClick={() => request("status")}>다시 시도</button>}
        {offer.privacy && <button type="button" disabled={busy} className="min-h-11" onClick={() => request("privacy")}>광고 개인정보 설정</button>}
      </div>
    </section>
  );
}

/** 네이티브 배너는 WebView 바깥에 둔다. 일기나 리딩 내용은 전달하지 않는다. */
export function ResultBanner({ viewingArt }: { viewingArt: boolean }) {
  const visible = useRef(true);
  useLayoutEffect(() => {
    send("banner:on");
    visible.current = true;
    return () => { send("banner:off"); };
  }, []);

  // 같은 결과에서 확대와 입력을 반복해도 배너를 다시 요청하지 않는다.
  useLayoutEffect(() => {
    const refresh = () => {
      const next = bannerEligible(document.hidden, viewingArt, document.activeElement?.tagName);
      if (next !== visible.current) send(next ? "banner:resume" : "banner:pause");
      visible.current = next;
    };
    const events = ["focusin", "focusout", "visibilitychange"];
    events.forEach((event) => document.addEventListener(event, refresh));
    refresh();
    return () => events.forEach((event) => document.removeEventListener(event, refresh));
  }, [viewingArt]);
  return null;
}
