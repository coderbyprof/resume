import type { ResumeData, SectionId } from "@/types/resume";
import type { ResumeAccentTokens } from "@/lib/resume-accent";
import { isProPolishStep } from "@/lib/resume-polish";
import {
  OrderedSections,
  type SectionClassNames,
} from "./ordered-sections";
import {
  RESUME_ROOT_PAD_BOTTOM_PX,
  RESUME_SHEET_HEIGHT_PX,
  RESUME_SHEET_SPLIT_INNER_MIN_H_PX,
  RESUME_SHEET_WIDTH_PX,
} from "@/features/resume/constants/resume-sheet";

const freeCn: SectionClassNames = {
  section: "mb-5",
  heading:
    "border-b-2 pb-2 text-[10px] font-extrabold uppercase tracking-[0.2em]",
  body: "text-[13px] leading-[1.62] text-slate-800",
  expTitle: "text-[14px] font-bold text-slate-950",
  expMeta: "text-[11px] text-slate-500",
  bullet:
    "flex gap-3 border-l-[3px] pl-3 text-[13px] leading-[1.52] text-slate-800",
  bulletIcon: "hidden w-0 overflow-hidden p-0",
  bulletGlyph: "",
  skillPill:
    "rounded-md border px-2.5 py-1 text-[10px] font-semibold",
};

const proCn: SectionClassNames = {
  section: "mb-5",
  heading:
    "border-b-2 pb-1.5 text-[10px] font-extrabold uppercase tracking-[0.24em]",
  body: "text-[12.5px] leading-[1.58] text-slate-800",
  expTitle: "text-[13.5px] font-extrabold text-slate-950",
  expMeta: "text-[10px] font-bold uppercase tracking-[0.1em] text-slate-500",
  bullet:
    "flex gap-3 border-l-[4px] pl-3 text-[12.5px] leading-[1.5] text-slate-800",
  bulletIcon: "hidden w-0 overflow-hidden p-0",
  bulletGlyph: "",
  skillPill:
    "rounded-md border px-2 py-1 text-[10px] font-bold",
};

export function TemplateSplit({
  data,
  sectionOrder,
  polishLevel,
  accent,
  prism,
}: {
  data: ResumeData;
  sectionOrder: SectionId[];
  polishLevel: number;
  accent: ResumeAccentTokens;
  prism?: boolean;
}) {
  const pro = isProPolishStep(polishLevel);
  const cn = pro ? proCn : freeCn;
  const refined = polishLevel >= 3;
  const mainOrder = sectionOrder.filter((s) => s !== "skills");

  return (
    <div
      className={`resume-sheet mx-auto max-w-full overflow-hidden bg-gradient-to-br from-slate-50 to-white text-black print:bg-white print:shadow-none ${
        prism ? "rounded-3xl shadow-2xl shadow-slate-900/15" : "shadow-lg shadow-slate-900/10"
      } ${refined ? "p-7" : "p-6"}`}
      style={{
        width: RESUME_SHEET_WIDTH_PX,
        minHeight: RESUME_SHEET_HEIGHT_PX,
        paddingBottom: RESUME_ROOT_PAD_BOTTOM_PX,
      }}
      data-resume-root
    >
      <div
        className="flex gap-0 overflow-hidden rounded-2xl border border-slate-200/90 bg-white print:rounded-none"
        style={{ minHeight: RESUME_SHEET_SPLIT_INNER_MIN_H_PX }}
      >
        <aside
          className="relative w-[200px] shrink-0 overflow-hidden p-6 text-white print:w-[180px]"
          style={{ backgroundColor: accent.sidebar }}
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-25"
            style={{
              background:
                "linear-gradient(180deg, rgba(255,255,255,0.2) 0%, transparent 55%)",
            }}
            aria-hidden
          />
          <div className="relative">
            <h1
              className={
                pro
                  ? "text-lg font-extrabold leading-tight"
                  : "text-base font-extrabold leading-tight"
              }
            >
              {data.fullName}
            </h1>
            <p className="mt-2 text-[10px] font-semibold leading-snug text-white/90">
              {data.headline}
            </p>
            <p className="mb-1.5 mt-5 text-[8px] font-bold uppercase tracking-[0.18em] text-white/55">
              Contact
            </p>
            <div className="space-y-1.5 text-[9px] leading-relaxed text-white/85">
              <div className="break-words">{data.email}</div>
              <div>{data.phone}</div>
              <div>{data.location}</div>
              <div className="break-all opacity-90">{data.website}</div>
            </div>
            <p className="mb-1.5 mt-5 text-[8px] font-bold uppercase tracking-[0.18em] text-white/55">
              Skills
            </p>
            <div className="flex flex-wrap gap-1.5">
              {data.skills.map((s) => (
                <span
                  key={s}
                  className="rounded border border-white/30 bg-white/10 px-2 py-0.5 text-[9px] font-medium text-white/95"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </aside>
        <div className={`min-w-0 flex-1 ${refined ? "px-7 py-6" : "px-6 py-5"}`}>
          <OrderedSections
            data={data}
            sectionOrder={
              mainOrder.length > 0 ? mainOrder : (["summary", "experience", "education"] as SectionId[])
            }
            cn={cn}
            accent={accent}
            layout={{
              summaryCallout: refined,
              experienceTimeline: refined,
              educationSplit: true,
              experienceGap: refined ? "relaxed" : "normal",
            }}
          />
        </div>
      </div>
    </div>
  );
}
