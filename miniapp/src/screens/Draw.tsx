import { CaretLeft } from "@phosphor-icons/react";
import { motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { cards, type Card } from "@data/cards";
import { focusLabelOf, type FocusId } from "@data/focus";
import { fanRotation, fanStackOrder } from "@lib/draw-fan";
import { pickOrientations, secureRand } from "@lib/orientation";
import { localDateOf } from "@lib/period";
import { useNav } from "../Router";
import { CardArt } from "../components/CardArt";
import { CardBack } from "../components/CardBack";
import { findReadingFor } from "../store/policy";
import type { MiniReading, MiniStore } from "../store/types";
import { OneCardResult } from "./Result";

/*
 * 웹 `src/app/reading/draw/page.tsx`의 **1카드 경로** 원문. 3카드 분기·계정 게이트·
 * 계측만 뺐다. 타이밍 상수·페이즈·워치독·클래스명은 그대로다.
 *
 * Choreography timelines. Every phase transition is setTimeout-driven; CSS
 * and Motion animations are decoration on top of timer-driven state (rAF
 * pauses in background tabs, so nothing may depend on a completion callback).
 */
const FAN_SIZE = 7;
/*
 * 셔플 타이머는 CSS 애니메이션(shuf-cycle 1.15s × var(--shuf-cycles), 카드별
 * 지연 85ms × 최대 6)이 전부 끝난 뒤에 걸려야 한다. 실행 중인 애니메이션이 있는
 * 속성은 is-shuffling을 떼도 CSS 전이가 발화하지 않아 부채꼴로 한 프레임에
 * 튄다. 끝난 뒤에 떼면 기본 rotate/translate 전이가 스택 → 부채꼴을 부드럽게 잇는다.
 */
const SHUFFLE_MS = 2900; // 2사이클: 510 + 2300 + 여유
const SHUFFLE_REPEAT_MS = 1750; // 다시 뽑기: 1사이클(510 + 1150) + 여유

const ONE_CHARGE_MS = 800; // gold light gathers on the chosen card
const ONE_FLIP_MS = 700;
const ONE_SETTLE_MS = 500; // pause on the revealed face before the panel
const ONE_REVEAL_MS = ONE_CHARGE_MS + ONE_FLIP_MS + ONE_SETTLE_MS; // 2000
const ONE_WATCHDOG_MS = ONE_REVEAL_MS + 700;

type Phase = "shuffling" | "picking" | "flipping" | "revealed";

function shuffle(list: Card[]): Card[] {
  const next = [...list];
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [next[i], next[j]] = [next[j], next[i]];
  }
  return next;
}

type Props = {
  focus: FocusId;
  store: MiniStore;
  ready: boolean;
  update: (next: (prev: MiniStore) => MiniStore) => Promise<boolean>;
  onJournal: (localDate: string, text: string) => Promise<boolean>;
};

export default function Draw({ focus, store, ready, update, onJournal }: Props) {
  const { goBack, replaceTop } = useNav();
  const reducedMotion = useReducedMotion();
  const deckId = store.deckId;
  const [deck, setDeck] = useState<Card[]>([]);
  const [fan, setFan] = useState<number[]>([]);
  const [pickedFanIds, setPickedFanIds] = useState<number[]>([]);
  const [phase, setPhase] = useState<Phase>("picking");
  const [flippingFanId, setFlippingFanId] = useState<number | null>(null);
  const [chargingFanId, setChargingFanId] = useState<number | null>(null);
  // 셔플 사이클 수. CSS(--shuf-cycles)와 타이머가 같은 값을 봐야 끊김이 없다.
  const [shuffleCycles, setShuffleCycles] = useState(2);
  const [readingRecord, setReadingRecord] = useState<MiniReading | null>(null);
  const [storageError, setStorageError] = useState(false);
  const [started, setStarted] = useState(false);
  const recordedRef = useRef(false);
  const initRef = useRef(false);
  const watchdogRef = useRef<number | null>(null);
  const timersRef = useRef<number[]>([]);
  const hasShuffledRef = useRef(false);
  const reducedRef = useRef(false);

  useEffect(() => {
    reducedRef.current = !!reducedMotion;
  }, [reducedMotion]);

  const clearTimers = useCallback(() => {
    for (const id of timersRef.current) window.clearTimeout(id);
    timersRef.current = [];
  }, []);

  const later = useCallback((ms: number, fn: () => void) => {
    timersRef.current.push(window.setTimeout(fn, ms));
  }, []);

  const beginPicking = useCallback(() => {
    setPhase((p) => (p === "shuffling" ? "picking" : p));
  }, []);

  const setup = useCallback(() => {
    clearTimers();
    if (watchdogRef.current !== null) {
      window.clearTimeout(watchdogRef.current);
      watchdogRef.current = null;
    }
    setDeck(shuffle(cards));
    setFan(Array.from({ length: FAN_SIZE }, (_, i) => i));
    setPickedFanIds([]);
    setFlippingFanId(null);
    setChargingFanId(null);
    setReadingRecord(null);
    recordedRef.current = false;
    if (reducedRef.current) {
      setPhase("picking");
      return;
    }
    setPhase("shuffling");
    const repeat = hasShuffledRef.current;
    setShuffleCycles(repeat ? 1 : 2);
    hasShuffledRef.current = true;
    later(repeat ? SHUFFLE_REPEAT_MS : SHUFFLE_MS, () => beginPicking());
  }, [beginPicking, clearTimers, later]);

  useEffect(
    () => () => {
      for (const id of timersRef.current) window.clearTimeout(id);
      if (watchdogRef.current !== null) window.clearTimeout(watchdogRef.current);
      // 개발 Strict Mode는 마운트 직후 effect를 정리한 뒤 다시 실행한다.
      initRef.current = false;
      hasShuffledRef.current = false;
    },
    [],
  );

  useEffect(() => {
    if (initRef.current || !ready) return;
    // 이미 오늘 뽑았으면(뒤로가기·직접 진입 등) 재기록을 막고 보낸다.
    const existing = findReadingFor(store, new Date(), focus);
    if (existing) {
      replaceTop({ name: "result", readingId: existing.id });
      return;
    }
    initRef.current = true;
    setup();
    setStarted(true);
  }, [ready, store, focus, setup, replaceTop]);

  const record = useCallback(
    (slug: string) => {
      if (recordedRef.current) return;
      recordedRef.current = true;
      const now = new Date();
      const reading: MiniReading = {
        id: `${now.getTime()}-${slug}`,
        at: now.toISOString(),
        localDate: localDateOf(now),
        deckId,
        slug,
        // 방향은 기록 시점에 뽑는다. 보안 난수를 쓴다.
        orientation: pickOrientations(1, secureRand)[0],
        focus,
      };
      setReadingRecord(reading);
      void update((prev) => ({ ...prev, readings: [...prev.readings, reading] })).then((persisted) => {
        // 결과 자체는 이 세션에서 보여 주되 저장 실패는 알린다.
        if (!persisted) setStorageError(true);
      });
    },
    [deckId, focus, update],
  );

  // Flow state must never depend solely on animation completion: rAF pauses
  // when the tab is backgrounded. The watchdog forces the reveal after the
  // choreography's expected duration.
  const armRevealWatchdog = useCallback(
    (slug: string, ms: number) => {
      if (watchdogRef.current !== null) window.clearTimeout(watchdogRef.current);
      watchdogRef.current = window.setTimeout(() => {
        watchdogRef.current = null;
        record(slug);
        setPhase((p) => (p === "flipping" ? "revealed" : p));
      }, ms);
    },
    [record],
  );

  const skipShuffle = () => {
    if (phase !== "shuffling") return;
    clearTimers();
    beginPicking();
  };

  const pick = (fanId: number) => {
    if (phase !== "picking" || chargingFanId !== null || pickedFanIds.length >= 1) return;
    const slug = deck[0].slug;
    setPickedFanIds([fanId]);
    if (reducedMotion) {
      record(slug);
      setPhase("revealed");
      return;
    }
    // Fable timeline: charge (lift + glow, flash baked into the keyframes)
    // -> flip -> settle -> reveal. Timer-driven; watchdog as backstop.
    setChargingFanId(fanId);
    armRevealWatchdog(slug, ONE_WATCHDOG_MS);
    later(ONE_CHARGE_MS, () => {
      // 뒤집기 전에 기록한다 — 방향이 여기서 정해지므로, 늦게 부르면 역방향
      // 카드가 정방향으로 뒤집힌 뒤 결과 화면에서 튄다.
      record(slug);
      setFlippingFanId(fanId);
      setPhase("flipping");
    });
    later(ONE_REVEAL_MS, () => {
      setPhase((p) => (p === "flipping" ? "revealed" : p));
    });
  };

  if (!started) {
    return <div className="min-h-[100dvh]" />;
  }

  const backLink = (label: string) => (
    <a
      href="#"
      onClick={(e) => {
        e.preventDefault();
        goBack();
      }}
      className="inline-flex min-h-11 items-center gap-1.5 text-sm text-muted hover:text-cream"
    >
      <CaretLeft size={16} aria-hidden />
      {label}
    </a>
  );

  return (
    <div className="flex min-h-[100dvh] flex-col">
      {storageError ? (
        <p
          role="alert"
          className="fixed inset-x-4 top-4 z-[60] mx-auto max-w-[520px] rounded-xl border border-line-gold bg-ink-1 px-4 py-3 text-center text-[13px] text-gold-soft shadow-xl"
        >
          이 기기에 결과를 저장하지 못했어요. 저장 공간을 확인한 뒤 다시 이용해 주세요.
        </p>
      ) : null}
      {phase === "revealed" ? (
        <nav className="flex h-14 flex-none items-center px-5 lg:hidden">{backLink("리딩")}</nav>
      ) : (
        <nav className="flex h-14 flex-none items-center justify-between px-5 lg:hidden">
          {backLink("질문")}
          <span className="text-[13px] text-muted">3 / 3</span>
        </nav>
      )}

      {phase !== "revealed" ? (
        <main className="flex flex-1 flex-col pb-6 pt-3 text-center lg:pt-14" onPointerDown={skipShuffle}>
          <p className="px-6 text-[13px] text-muted lg:text-[14px]">
            오늘의 카드
            <b className="mt-0.5 block font-medium text-gold">{focusLabelOf(focus)}</b>
          </p>
          <h1 className="mt-1.5 px-6 font-display text-[27px] font-semibold leading-[1.35] lg:text-[40px]">
            {phase === "shuffling"
              ? "카드를 섞고 있어요"
              : phase === "flipping" || chargingFanId !== null
                ? "카드를 펼쳐 볼게요"
                : "마음이 가는 카드를 고르세요"}
          </h1>

          <div
            className={`draw-fan mt-2.5 min-h-[380px] flex-1 overflow-hidden lg:h-[430px] lg:min-h-0 lg:flex-none lg:overflow-visible ${
              phase === "shuffling" ? "is-shuffling" : ""
            }`}
            style={{ "--shuf-cycles": shuffleCycles } as React.CSSProperties}
          >
            {fan.map((fanId, i) => {
              const offset = i - (FAN_SIZE - 1) / 2;
              const isFlipping = flippingFanId === fanId;
              const isCharging = chargingFanId === fanId;
              const dimmedOne = (chargingFanId !== null || phase === "flipping") && !isCharging && !isFlipping;
              return (
                <motion.button
                  key={fanId}
                  type="button"
                  onClick={() => pick(fanId)}
                  disabled={phase !== "picking" || chargingFanId !== null}
                  aria-label={`덮인 카드 ${i + 1}`}
                  className={`fan-card aspect-[2/3.4] w-28 lg:w-[170px] ${
                    isCharging || isFlipping ? "charging-lift" : ""
                  } ${dimmedOne ? "dimmed" : ""}`}
                  style={
                    {
                      "--fan-rotate": fanRotation(offset, "one"),
                      "--fan-rotate-desktop": fanRotation(offset, "one", true),
                      "--deal-delay": `${Math.abs(offset) * 55}ms`,
                      "--shuf-stack-y": `${i * -2.5}px`,
                      "--shuf-delay": `${i * 85}ms`,
                      "--shuf-out-x": `${i % 2 === 0 ? 86 : -86}%`,
                      "--shuf-out-rotate": `${i % 2 === 0 ? 13 : -13}deg`,
                      "--shuf-return-x": `${i % 2 === 0 ? -62 : 62}%`,
                      "--shuf-return-rotate": `${i % 2 === 0 ? -9 : 9}deg`,
                      "--fan-z": fanStackOrder(i, FAN_SIZE),
                    } as React.CSSProperties
                  }
                >
                  {!reducedMotion && (isCharging || isFlipping) ? (
                    <span aria-hidden>
                      <span className="gacha-rays" />
                      <span className="gacha-aura" />
                      <span className="gacha-flash" />
                    </span>
                  ) : null}
                  <div className="relative z-[1] h-full w-full [perspective:700px]">
                    <motion.div
                      className="relative h-full w-full [transform-style:preserve-3d]"
                      animate={{ rotateY: isFlipping ? 180 : 0 }}
                      transition={{ duration: ONE_FLIP_MS / 1000 }}
                    >
                      <CardBack deckId={deckId} className="absolute inset-0 [backface-visibility:hidden]" />
                      <div className="absolute inset-0 overflow-hidden rounded-xl bg-ink-2 [backface-visibility:hidden] [transform:rotateY(180deg)]">
                        {deck[0] ? (
                          <CardArt card={deck[0]} deckId={deckId} orientation={readingRecord?.orientation ?? "upright"} />
                        ) : null}
                      </div>
                    </motion.div>
                  </div>
                </motion.button>
              );
            })}
          </div>
          <p className="px-6 text-[13px] text-muted lg:hidden">
            {phase === "shuffling" ? "바로 펼치려면 화면을 눌러 주세요" : "마음이 가는 카드를 눌러 보세요"}
          </p>
        </main>
      ) : (
        <OneCardResult
          card={deck[0]}
          deckId={deckId}
          focus={focus}
          orientation={readingRecord?.orientation ?? "upright"}
          reducedMotion={!!reducedMotion}
          localDate={readingRecord?.localDate ?? null}
          store={store}
          onJournal={onJournal}
        />
      )}
    </div>
  );
}
