import { FOCUS_OPTIONS, type FocusId } from "@data/focus";
import { useNav } from "../Router";
import { FlowHeader } from "../components/FlowHeader";
import { findReadingFor, remainingDraws, ticketNoticeLinesOf, usedFocusesOn } from "../store/policy";
import type { MiniStore } from "../store/types";

const row =
  "group flex w-full items-baseline justify-between gap-3 border-b border-line px-1 py-[22px] text-left lg:px-2 lg:py-[30px]";
const labelClass = "font-display text-[21px] font-medium lg:text-[26px]";
const noteClass = "flex-none text-[13px] lg:text-[14.5px]";

/** 웹 `src/app/reading/focus/page.tsx` 원문(spread="one"). */
export default function Focus({ store, ready }: { store: MiniStore; ready: boolean }) {
  const { navigate } = useNav();
  const now = new Date();
  const remaining = remainingDraws(store, now);
  const used = usedFocusesOn(store, now);

  return (
    <div className="flex min-h-[100dvh] flex-col">
      <FlowHeader backLabel="리딩" step="2 / 3" contentClassName="max-w-[860px]" />
      <main className="mx-auto w-full max-w-[860px] px-6 pb-8 pt-3 lg:px-12 lg:pb-24 lg:pt-[88px]">
        <p className="min-h-[21px] text-[13px] text-muted lg:mb-3.5 lg:text-[14px]">
          <b className="font-medium text-gold">오늘의 카드</b>를 뽑아 보세요
        </p>
        <h1 className="mt-1 font-display text-[27px] font-semibold leading-[1.35] lg:mt-0 lg:text-[40px] lg:leading-[1.3]">
          무엇이 궁금한가요?
        </h1>
        <p className="mt-2.5 min-h-[19px] whitespace-pre-line text-[13px] text-muted lg:mt-3.5 lg:text-[14px]">
          {ready ? ticketNoticeLinesOf(remaining) : ""}
        </p>
        <div className="mt-[22px] min-h-[330px] border-t border-line lg:mt-10">
          {ready
            ? FOCUS_OPTIONS.map((option) => {
                const id = option.id as FocusId;
                const existing = findReadingFor(store, now, id);
                // 오늘 이미 뽑은 테마는 막지 않고 그때 받은 결과로 보낸다.
                if (existing) {
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => navigate({ name: "result", readingId: existing.id })}
                      aria-label={`${option.label}, 오늘 뽑은 카드 보기`}
                      className={row}
                    >
                      <span className={`${labelClass} group-hover:text-gold-soft`}>{option.label}</span>
                      <span className={`${noteClass} text-gold-soft`}>오늘 뽑은 카드 보기</span>
                    </button>
                  );
                }
                // 오늘 더 받을 수 없는 주제. 상태를 흐림(색)만으로 두지 않고
                // 문구로도 말하되, "소진"처럼 재화가 떨어진 말투는 쓰지 않는다.
                if (!used.has(id) && remaining === 0) {
                  return (
                    <button
                      key={option.id}
                      type="button"
                      disabled
                      aria-label={`${option.label}, 내일 다시 뽑을 수 있어요`}
                      className={`${row} cursor-not-allowed opacity-45`}
                    >
                      <span className={labelClass}>{option.label}</span>
                      <span className={`${noteClass} text-muted`}>내일 다시 뽑기</span>
                    </button>
                  );
                }
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => navigate({ name: "draw", focus: id })}
                    aria-label={option.label}
                    className={row}
                  >
                    <span className={`${labelClass} group-hover:text-gold-soft`}>{option.label}</span>
                    <span className={`${noteClass} text-muted`}>{option.desc}</span>
                  </button>
                );
              })
            : null}
        </div>
      </main>
    </div>
  );
}
