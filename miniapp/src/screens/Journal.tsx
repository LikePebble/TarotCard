import { CaretLeft, CaretRight, Notebook } from "@phosphor-icons/react";
import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { koCards } from "@data/ko";
import { cardBySlug } from "@data/cards";
import { localDateOf } from "@lib/period";
import { Link, useNav } from "../Router";
import { CalendarMonth } from "../components/CalendarMonth";
import { MobileTopBar } from "../components/SiteNav";
import { TabBar } from "../components/TabBar";
import type { MiniReading, MiniStore } from "../store/types";
import { writtenDates } from "./My";

function formatJournalDate(date: string): string {
  const [y, m, d] = date.split("-");
  return `${y}년 ${Number(m)}월 ${Number(d)}일`;
}

function readingSummary(r: MiniReading): string {
  const name = koCards[r.slug]?.nameKo ?? cardBySlug.get(r.slug)?.nameEn ?? r.slug;
  return `오늘의 카드: ${name}`;
}

/** 웹 `src/app/my/journal/page.tsx` 원문(한국어). */
export default function Journal({ store, ready }: { store: MiniStore; ready: boolean }) {
  const reducedMotion = useReducedMotion();
  const { goBack } = useNav();
  const [todayIso] = useState(() => localDateOf(new Date()));

  const byDate = new Map<string, MiniReading[]>();
  for (const r of store.readings) {
    const list = byDate.get(r.localDate) ?? [];
    list.push(r);
    byDate.set(r.localDate, list);
  }
  const readingDates = new Set(byDate.keys());
  const journalDates = new Set(writtenDates(store.journal));
  const recent = Array.from(new Set([...readingDates, ...journalDates]))
    .sort((a, b) => b.localeCompare(a))
    .slice(0, 6);

  return (
    <div className="flex h-[100dvh] flex-col overflow-hidden lg:h-auto lg:min-h-[100dvh] lg:overflow-visible">
      <MobileTopBar />
      <nav className="flex h-12 flex-none items-center px-5 lg:hidden">
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            goBack();
          }}
          className="inline-flex min-h-11 items-center gap-1.5 text-sm text-muted hover:text-cream"
        >
          <CaretLeft size={16} aria-hidden />
          MY
        </a>
      </nav>

      <motion.main
        initial={reducedMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="mx-auto w-full min-h-0 flex-1 overflow-y-auto px-5 pb-8 pt-1 lg:max-w-[760px] lg:overflow-visible lg:px-12 lg:pb-[88px] lg:pt-6"
      >
        <h1 className="font-display text-[27px] font-semibold lg:text-[36px]">일별 기록</h1>
        <p className="mt-1 text-[13px] text-muted lg:text-[14px]">날짜를 골라 그날 뽑은 카드와 일기를 확인해 보세요.</p>

        {!ready ? (
          <div className="mt-6 h-[420px] animate-pulse rounded-2xl border border-line bg-ink-1 motion-reduce:animate-none lg:rounded-[18px]" aria-hidden />
        ) : (
          <div className="mt-6">
            <CalendarMonth readingDates={readingDates} journalDates={journalDates} todayIso={todayIso} />
            {recent.length === 0 ? (
              <div className="mt-6 flex flex-col items-center rounded-2xl border border-line bg-ink-1 px-6 py-10 text-center lg:rounded-[18px]">
                <Notebook size={28} className="text-gold-soft" aria-hidden />
                <p className="mt-3 font-display text-lg font-semibold lg:text-[21px]">아직 기록이 없어요</p>
                <p className="mt-1 max-w-[320px] text-[13.5px] text-muted lg:text-[15px]">
                  카드를 뽑은 날은 달력에 표시해요. 카드를 뽑지 않은 날에도 일기를 쓸 수 있어요.
                </p>
                <Link to={{ name: "reading" }} className="btn btn-gold mt-5">
                  리딩 시작하기
                </Link>
              </div>
            ) : (
              <section className="mt-7">
                <h2 className="text-[13px] font-medium text-gold-soft lg:text-[14px]">최근 기록</h2>
                <div className="mt-2.5 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-ink-1 lg:rounded-[14px]">
                  {recent.map((date) => {
                    const readings = byDate.get(date) ?? [];
                    const note = store.journal[date];
                    return (
                      <Link
                        key={date}
                        to={{ name: "journalDay", localDate: date }}
                        className="flex items-center justify-between gap-3 px-5 py-4 transition-colors hover:bg-ink-2"
                      >
                        <span className="min-w-0">
                          <span className="font-display text-[15px] font-semibold lg:text-[16px]">{formatJournalDate(date)}</span>
                          <span className="mt-0.5 block truncate text-[12.5px] text-muted lg:text-[13.5px]">
                            {readings.length > 0 ? readingSummary(readings[0]) : note}
                          </span>
                        </span>
                        <CaretRight size={16} className="flex-none text-muted" aria-hidden />
                      </Link>
                    );
                  })}
                </div>
              </section>
            )}
          </div>
        )}
      </motion.main>
      <TabBar />
    </div>
  );
}
