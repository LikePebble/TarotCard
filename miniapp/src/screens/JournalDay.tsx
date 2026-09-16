import { CaretLeft, CaretRight } from "@phosphor-icons/react";
import { motion, useReducedMotion } from "motion/react";
import { Fragment, useRef, useState } from "react";
import { cardBySlug } from "@data/cards";
import { koCards } from "@data/ko";
import { orderedDayReadings, readingTabLabels, readingTypeLabel } from "@lib/day-readings";
import { localDateOf } from "@lib/period";
import { useNav } from "../Router";
import { CardArt } from "../components/CardArt";
import { MobileTopBar } from "../components/SiteNav";
import type { MiniReading, MiniStore } from "../store/types";

const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];

function addDays(iso: string, delta: number): string {
  const [y, m, d] = iso.split("-").map(Number);
  return localDateOf(new Date(y, m - 1, d + delta));
}
function weekdayOf(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return WEEKDAYS[new Date(y, m - 1, d).getDay()];
}

/** 웹 `src/components/DayReadingTabs.tsx` 원문. 미니앱 기록은 1카드뿐이라 spread="one" 고정. */
function DayReadingTabs({ readings }: { readings: MiniReading[] }) {
  const { navigate } = useNav();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const ordered = orderedDayReadings(readings.map((r) => ({ ...r, spread: "one" as const, category: r.focus })));
  const index = Math.max(0, ordered.readings.findIndex((r) => r.id === selectedId));
  const active = ordered.readings[index];
  if (!active) return null;

  const tabbed = ordered.readings.length > 1;
  const labels = readingTabLabels(ordered.readings, "ko");
  const panelId = "journal-reading-panel";
  const card = cardBySlug.get(active.slug);

  const moveTab = (next: number) => {
    const i = (next + ordered.readings.length) % ordered.readings.length;
    setSelectedId(ordered.readings[i].id);
    tabRefs.current[i]?.focus();
  };
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      moveTab(index + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      moveTab(index - 1);
    } else if (e.key === "Home") {
      e.preventDefault();
      moveTab(0);
    } else if (e.key === "End") {
      e.preventDefault();
      moveTab(ordered.readings.length - 1);
    }
  };

  return (
    <div className="mt-6">
      {tabbed ? (
        <div role="tablist" aria-label="이날의 리딩" onKeyDown={onKeyDown} className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0">
          {ordered.readings.map((r, i) => (
            <Fragment key={r.id}>
              <button
                type="button"
                role="tab"
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                id={`journal-reading-tab-${r.id}`}
                aria-selected={i === index}
                aria-controls={panelId}
                tabIndex={i === index ? 0 : -1}
                onClick={() => setSelectedId(r.id)}
                className={`inline-flex min-h-11 flex-none items-center justify-center whitespace-nowrap rounded-full border px-4 text-[13px] transition-colors lg:text-[14px] ${
                  i === index ? "border-gold bg-ink-2 font-medium text-gold-soft" : "border-line text-muted hover:text-cream"
                }`}
              >
                {labels[i]}
              </button>
            </Fragment>
          ))}
        </div>
      ) : null}
      <div role={tabbed ? "tabpanel" : undefined} id={tabbed ? panelId : undefined} aria-labelledby={tabbed ? `journal-reading-tab-${active.id}` : undefined} className={tabbed ? "mt-2.5" : undefined}>
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            navigate({ name: "result", readingId: active.id });
          }}
          className="flex items-center gap-4 rounded-2xl border border-line bg-ink-1 p-4 transition-colors hover:border-line-gold lg:rounded-[14px]"
        >
          <span className="flex flex-none gap-1.5">
            {card ? (
              <span className="relative aspect-[2/3.4] w-9 overflow-hidden rounded-md bg-ink-2 lg:w-11">
                <CardArt card={card} deckId={active.deckId} />
              </span>
            ) : null}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[12px] text-gold-soft lg:text-[13px]">{readingTypeLabel("one", "ko")}</span>
            <span className="mt-0.5 block truncate text-[13.5px] text-body lg:text-[15px]">{koCards[active.slug]?.nameKo ?? active.slug}</span>
          </span>
          <CaretRight size={16} className="flex-none text-muted" aria-hidden />
        </a>
      </div>
    </div>
  );
}

/** 웹 `src/app/my/journal/[date]/page.tsx` 원문(한국어). 저장·취소는 스택을 하나 걷어 떠난다. */
export default function JournalDay({
  date,
  store,
  ready,
  onJournal,
}: {
  date: string;
  store: MiniStore;
  ready: boolean;
  onJournal: (localDate: string, text: string) => Promise<boolean>;
}) {
  const reducedMotion = useReducedMotion();
  const { goBack, replaceTop } = useNav();
  const [todayIso] = useState(() => localDateOf(new Date()));
  const savedBody = store.journal[date] ?? "";
  const [body, setBody] = useState(savedBody);
  const [confirmingCancel, setConfirmingCancel] = useState(false);

  const readings = store.readings.filter((r) => r.localDate === date);
  const isToday = date === todayIso;
  const canGoNext = date < todayIso;
  const dirty = ready && body !== savedBody;

  const leave = () => {
    setConfirmingCancel(false);
    goBack();
  };
  const save = async () => {
    await onJournal(date, body);
    leave();
  };
  const cancel = () => {
    if (dirty) {
      setConfirmingCancel(true);
      return;
    }
    leave();
  };
  const goDay = (iso: string) => replaceTop({ name: "journalDay", localDate: iso });

  const dayNav =
    "flex h-11 w-11 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-line-gold hover:text-cream active:scale-95 motion-reduce:transform-none";

  return (
    <div className="flex min-h-[100dvh] flex-col">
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
          일별 기록
        </a>
      </nav>

      <motion.main
        key={date}
        initial={reducedMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="mx-auto w-full max-w-[680px] flex-1 px-5 pb-10 pt-1 lg:px-12 lg:pb-[88px] lg:pt-6"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-2.5">
            <h1 className="font-display text-[24px] font-semibold lg:text-[32px]">
              {`${Number(date.split("-")[1])}월 ${Number(date.split("-")[2])}일`}
            </h1>
            <span className="text-[15px] text-muted lg:text-[17px]">{weekdayOf(date)}요일</span>
            {isToday ? <span className="rounded-full border border-line-gold px-2 py-0.5 text-[11px] text-gold-soft">오늘</span> : null}
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={() => goDay(addDays(date, -1))} aria-label="이전 날" className={dayNav}>
              <CaretLeft size={16} aria-hidden />
            </button>
            {canGoNext ? (
              <button type="button" onClick={() => goDay(addDays(date, 1))} aria-label="다음 날" className={dayNav}>
                <CaretRight size={16} aria-hidden />
              </button>
            ) : (
              <span className={`${dayNav} opacity-30`} aria-hidden>
                <CaretRight size={16} />
              </span>
            )}
          </div>
        </div>

        {readings.length > 0 ? (
          <DayReadingTabs key={date} readings={readings} />
        ) : (
          <p className="mt-6 rounded-2xl border border-dashed border-line px-5 py-6 text-center text-[13.5px] text-muted lg:rounded-[14px]">
            이날의 리딩은 없어요. 그날의 마음만 남겨도 좋아요.
          </p>
        )}

        <div className="mt-7 lg:mt-9">
          <div className="flex items-baseline justify-between">
            <label htmlFor="journal-body" className="text-[13px] text-gold-soft lg:text-[14px]">그날의 일기</label>
          </div>
          <textarea
            id="journal-body"
            value={body}
            onChange={(e) => {
              setBody(e.target.value);
              setConfirmingCancel(false);
            }}
            placeholder="오늘 마음에 남은 것을 적어 보세요."
            rows={8}
            className="mt-2 w-full resize-y rounded-2xl border border-line bg-ink-1 p-4 font-serif text-[16px] leading-[1.75] text-body transition-colors focus-visible:border-line-gold lg:rounded-[14px]"
          />
          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
            {confirmingCancel ? (
              <motion.div initial={reducedMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-wrap items-center gap-x-3 gap-y-2" role="alertdialog" aria-label="취소 확인">
                <span className="text-[13px] text-body">쓴 내용을 저장하지 않고 나갈까요?</span>
                <button type="button" onClick={leave} autoFocus className="min-h-11 px-1 text-[13px] font-medium text-notice underline underline-offset-4">
                  버리고 나가기
                </button>
                <button type="button" onClick={() => setConfirmingCancel(false)} className="min-h-11 px-1 text-[13px] text-muted underline underline-offset-4 transition-colors hover:text-cream">
                  계속 쓰기
                </button>
              </motion.div>
            ) : (
              <>
                <button type="button" onClick={save} disabled={!ready} className="btn btn-gold active:scale-[0.98] disabled:opacity-50">
                  저장
                </button>
                <button type="button" onClick={cancel} className="min-h-11 px-1 text-[13px] text-muted underline underline-offset-4 transition-colors hover:text-cream">
                  취소
                </button>
              </>
            )}
          </div>
        </div>
      </motion.main>
    </div>
  );
}
