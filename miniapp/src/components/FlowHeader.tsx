import { CaretLeft } from "@phosphor-icons/react";
import { useNav } from "../Router";

/** 웹 `src/components/FlowHeader.tsx` 원문. 뒤로가기는 스택을 하나 걷는다. */
export function FlowHeader({
  backLabel,
  step,
  contentClassName = "max-w-[1060px]",
}: {
  backLabel: string;
  step?: string;
  contentClassName?: string;
}) {
  const { goBack } = useNav();
  return (
    <nav className="flex h-14 flex-none items-center lg:h-16">
      <div className={`mx-auto flex w-full items-center justify-between px-5 lg:px-12 ${contentClassName}`}>
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            goBack();
          }}
          className="inline-flex min-h-11 items-center gap-1.5 text-sm text-muted hover:text-cream"
        >
          <CaretLeft size={16} aria-hidden />
          {backLabel}
        </a>
        {step ? <span className="text-[13px] text-muted">{step}</span> : null}
      </div>
    </nav>
  );
}
