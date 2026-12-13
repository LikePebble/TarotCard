import { standalone } from "@platform";
import { mobileLegal } from "../platform/mobileLegal";
import { CaretLeft } from "@phosphor-icons/react";
import { getLegalDocument } from "@data/legal";
import { useNav } from "../Router";
import { LegalDocumentView } from "../components/LegalDocumentView";
import { MobileTopBar } from "../components/SiteNav";
import { TabBar } from "../components/TabBar";

/** 웹 `src/app/terms/page.tsx`·`privacy/page.tsx` 원문. */
export default function Legal({ doc }: { doc: "terms" | "privacy" }) {
  const { goBack, replaceTop } = useNav();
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
      <main className="mx-auto w-full min-h-0 flex-1 overflow-y-auto px-5 pb-10 pt-1 lg:max-w-[760px] lg:overflow-visible lg:px-12 lg:pb-[88px] lg:pt-8">
        <LegalDocumentView doc={standalone ? mobileLegal(doc) : getLegalDocument(doc, "ko")} />
        <p className="mt-8 text-[13px] text-muted lg:text-[14px]">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              replaceTop({ name: "legal", doc: doc === "terms" ? "privacy" : "terms" });
            }}
            className="underline underline-offset-4 hover:text-cream"
          >
            {doc === "terms" ? "개인정보처리방침 보기" : "이용약관 보기"}
          </a>
        </p>
      </main>
      <TabBar />
    </div>
  );
}
