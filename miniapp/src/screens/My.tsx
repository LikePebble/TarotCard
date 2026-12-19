import { standalone } from "@platform";
import { Support } from "../components/Support";
import { CaretRight, Moon, Notebook, Sparkle, Sun } from "@phosphor-icons/react";
import { motion, useReducedMotion } from "motion/react";
import { Link } from "../Router";
import { MobileTopBar } from "../components/SiteNav";
import { TabBar } from "../components/TabBar";
import type { MiniStore } from "../store/types";
import { useThemeContext } from "../theme/ThemeProvider";

/** 지운 날은 빈 문자열이다 — 세지 않는다. */
export function writtenDates(journal: Record<string, string>): string[] {
  return Object.keys(journal).filter((d) => journal[d].trim() !== "");
}

/**
 * 웹 `src/app/my/page.tsx` 원문. 계정 카드·문의 모달은 웹 기능이라 옮기지 않고,
 * 그 자리에 미니앱 전용 테마 전환을 둔다(라이트 기본 — 토스 비게임 가이드).
 */
export default function My({ store }: { store: MiniStore }) {
  const reducedMotion = useReducedMotion();
  const { theme, setTheme } = useThemeContext();
  const readings = store.readings.length;
  const together = new Set(store.readings.map((r) => r.localDate)).size;
  const days = writtenDates(store.journal).length;

  const stats = [
    { label: "함께한 날", value: together, unit: "" },
    { label: "리딩", value: readings, unit: "회" },
    { label: "기록", value: days, unit: "일" },
  ];

  return (
    <div className="flex h-[100dvh] flex-col overflow-hidden lg:h-auto lg:min-h-[100dvh] lg:overflow-visible">
      <MobileTopBar />
      <motion.main
        initial={reducedMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="mx-auto w-full min-h-0 flex-1 overflow-y-auto px-5 pb-8 pt-2 lg:max-w-[760px] lg:overflow-visible lg:px-12 lg:pb-[88px] lg:pt-[72px]"
      >
        <h1 className="font-display text-[27px] font-semibold lg:text-[40px]">MY</h1>
        <p className="mt-1 text-[13px] text-muted lg:text-[14px]">지금까지 뽑은 카드와 일기를 돌아보세요.</p>

        <div className="mt-5 grid grid-cols-3 divide-x divide-line rounded-2xl border border-line bg-ink-1 lg:mt-8 lg:rounded-[16px]">
          {stats.map((s) => (
            <div key={s.label} className="px-4 py-5 text-center lg:py-7">
              <p className="text-[12px] text-muted lg:text-[13px]">{s.label}</p>
              <p className="mt-1 font-display text-[26px] font-semibold text-gold-soft lg:text-[34px]">
                {s.value}
                <span className="ml-1 text-[13px] font-normal text-muted">{s.unit}</span>
              </p>
            </div>
          ))}
        </div>

        <div className="mt-4 flex flex-col gap-2.5 lg:mt-6">
          {standalone && <Support />}
          <Link
            to={{ name: "journal" }}
            className="flex items-center justify-between rounded-2xl border border-line bg-ink-1 p-5 transition-colors hover:border-line-gold active:scale-[0.99] lg:rounded-[14px] lg:p-6"
          >
            <span className="flex items-center gap-3.5">
              <Notebook size={22} className="text-gold-soft" aria-hidden />
              <span>
                <span className="block font-display text-[17px] font-semibold lg:text-[19px]">일별 기록</span>
                <span className="text-[13px] text-muted lg:text-[14px]">
                  {days > 0 ? `일기를 쓴 날은 모두 ${days}일이에요` : "날짜를 골라 카드를 다시 보거나 일기를 써 보세요"}
                </span>
              </span>
            </span>
            <CaretRight size={18} className="text-muted" aria-hidden />
          </Link>

          {!standalone && (
            <div className="rounded-2xl border border-line bg-ink-1 p-5 opacity-60 lg:rounded-[14px] lg:p-6">
              <span className="flex items-center gap-3.5">
                <Sparkle size={22} className="text-muted" aria-hidden />
                <span>
                  <span className="block font-display text-[17px] font-semibold lg:text-[19px]">사주 프로필</span>
                  <span className="text-[13px] text-muted lg:text-[14px]">생년월일시를 반영한 개인화 · 준비 중</span>
                </span>
              </span>
            </div>
          )}

          {!standalone && <button
            type="button"
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            aria-pressed={theme === "dark"}
            className="flex w-full items-center justify-between rounded-2xl border border-line bg-ink-1 p-5 text-left transition-colors hover:border-line-gold active:scale-[0.99] lg:rounded-[14px] lg:p-6"
          >
            <span className="flex items-center gap-3.5">
              {theme === "dark" ? (
                <Moon size={22} className="text-gold-soft" aria-hidden />
              ) : (
                <Sun size={22} className="text-gold-soft" aria-hidden />
              )}
              <span>
                <span className="block font-display text-[17px] font-semibold lg:text-[19px]">화면 테마</span>
                <span className="text-[13px] text-muted lg:text-[14px]">
                  {theme === "dark" ? "어두운 화면 · 눌러서 밝은 화면으로" : "밝은 화면 · 눌러서 어두운 화면으로"}
                </span>
              </span>
            </span>
            <CaretRight size={18} className="text-muted" aria-hidden />
          </button>}
        </div>

        <nav aria-label="약관 및 정책" className="mt-4 flex items-center justify-center gap-1 text-[12.5px] text-muted lg:mt-6 lg:text-[13.5px]">
          <Link to={{ name: "legal", doc: "terms" }} className="inline-flex min-h-11 items-center px-2 transition-colors hover:text-cream">
            이용약관
          </Link>
          <span aria-hidden className="text-line">·</span>
          <Link to={{ name: "legal", doc: "privacy" }} className="inline-flex min-h-11 items-center px-2 transition-colors hover:text-cream">
            개인정보처리방침
          </Link>
        </nav>
      </motion.main>
      <TabBar />
    </div>
  );
}
