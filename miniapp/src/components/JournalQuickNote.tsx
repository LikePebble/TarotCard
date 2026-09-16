import { useEffect, useState } from "react";
import { Link } from "../Router";

/**
 * 웹 `src/components/JournalQuickNote.tsx` 원문. 저장은 스토어 훅 대신 부모가
 * 넘긴 `onSave`로 한다.
 *
 * 왜 별도 화면으로 보내지 않는가: 결과를 본 순간이 쓸 말이 가장 많은 순간인데,
 * 그때 화면을 옮기게 하면 대부분 옮기지 않는다. 이미 쓴 날에는 입력란을 펴지
 * 않는다 — 그때는 쓴 글을 보여 주고 고치러 갈 길만 준다.
 */
export function JournalQuickNote({
  localDate,
  existing,
  onSave,
}: {
  localDate: string;
  existing: string | undefined;
  onSave: (text: string) => Promise<boolean>;
}) {
  const [draft, setDraft] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!saved) return;
    const t = setTimeout(() => setSaved(false), 2400);
    return () => clearTimeout(t);
  }, [saved]);

  if (existing) {
    return (
      <section className="mt-5 rounded-2xl border border-line bg-ink-1 p-5 lg:rounded-[14px]">
        <h2 className="font-display text-[15px] font-semibold lg:text-[16px]">이날의 일기</h2>
        <p className="mt-2 whitespace-pre-wrap font-serif text-[14.5px] leading-[1.8] text-body lg:text-[15px]">{existing}</p>
        <Link
          to={{ name: "journalDay", localDate }}
          className="mt-3 inline-flex min-h-11 items-center text-[13.5px] text-muted underline underline-offset-4 hover:text-cream"
        >
          이어서 고치기
        </Link>
      </section>
    );
  }

  const save = async () => {
    if (draft.trim() === "") return;
    if (await onSave(draft)) setSaved(true);
  };

  return (
    <section className="mt-5 rounded-2xl border border-line bg-ink-1 p-5 lg:rounded-[14px]">
      <h2 className="font-display text-[15px] font-semibold lg:text-[16px]">오늘 마음에 남은 것을 한 줄 적어 보세요</h2>
      <p className="mt-1 text-[12.5px] text-muted lg:text-[13px]">
        나중에 이 카드를 다시 만나면, 오늘 적은 마음도 함께 돌아볼 수 있습니다.
      </p>
      <textarea
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        rows={3}
        placeholder="한 줄이어도 좋습니다"
        aria-label="이날의 일기"
        className="mt-3 w-full resize-y rounded-xl border border-line bg-ink-0 p-3.5 font-serif text-[16px] leading-[1.8] text-body outline-none placeholder:text-muted focus-visible:border-line-gold lg:text-[15px]"
      />
      <div className="mt-2.5 flex items-center gap-3">
        <button
          type="button"
          onClick={save}
          disabled={draft.trim() === ""}
          className="btn btn-ghost disabled:cursor-not-allowed disabled:opacity-40"
        >
          저장하기
        </button>
        <span aria-live="polite" className="text-[12.5px] text-muted">
          {saved ? "저장되었습니다" : ""}
        </span>
      </div>
    </section>
  );
}
