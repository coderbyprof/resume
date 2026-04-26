import type { ResumeExtraPage } from "@/types/resume";
import type { ResumeAccentTokens } from "@/lib/resume-accent";
import {
  RESUME_ROOT_PAD_BOTTOM_PX,
  RESUME_SHEET_HEIGHT_PX,
  RESUME_SHEET_WIDTH_PX,
} from "@/features/resume/constants/resume-sheet";

export function ResumeExtraPageView({
  page,
  accent,
}: {
  page: ResumeExtraPage;
  accent: ResumeAccentTokens;
}) {
  return (
    <div
      data-resume-extra-page
      className="resume-sheet relative mx-auto mt-8 max-w-full overflow-hidden bg-white text-black shadow-sm shadow-zinc-900/10 print:mt-0 print:shadow-none"
      style={{
        width: RESUME_SHEET_WIDTH_PX,
        minHeight: RESUME_SHEET_HEIGHT_PX,
        paddingBottom: RESUME_ROOT_PAD_BOTTOM_PX,
        pageBreakBefore: "always",
      }}
    >
      <div
        className="h-1.5 w-full print:h-1"
        style={{ backgroundColor: accent.primary }}
        aria-hidden
      />
      <div className="px-11 pb-12 pt-10 print:px-9 print:pb-10 print:pt-8">
        <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-zinc-500">
          Additional page
        </p>
        <h2
          className="mt-2 text-[28px] font-extrabold leading-tight tracking-tight text-zinc-950"
          style={{ color: accent.primary }}
        >
          {page.title}
        </h2>
        <div className="mt-5 whitespace-pre-wrap text-[13px] leading-[1.65] text-zinc-800">
          {page.content}
        </div>
      </div>
    </div>
  );
}
