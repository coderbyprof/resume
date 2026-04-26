import type { ResumeData, SectionId, TemplateId } from "@/types/resume";
import type { ResumeAccentTokens } from "@/lib/resume-accent";
import { isProPolishStep } from "@/lib/resume-polish";
import {
  OrderedSections,
  type SectionClassNames,
} from "./ordered-sections";
import {
  RESUME_ROOT_PAD_BOTTOM_PX,
  RESUME_SHEET_HEIGHT_PX,
  RESUME_SHEET_WIDTH_PX,
} from "@/features/resume/constants/resume-sheet";

const freeCn: SectionClassNames = {
  section: "mb-6",
  heading:
    "border-b-2 pb-2 text-[10px] font-extrabold uppercase tracking-[0.22em]",
  body: "text-[13px] leading-[1.65] text-slate-800",
  expTitle: "text-[14px] font-bold text-slate-950",
  expMeta: "text-[11px] text-slate-500",
  bullet:
    "flex gap-3 border-l-[3px] pl-3.5 text-[13px] leading-[1.55] text-slate-800",
  bulletIcon: "hidden w-0 overflow-hidden p-0",
  bulletGlyph: "",
  skillPill:
    "rounded-lg border px-3 py-1 text-[11px] font-semibold",
};

const proCn: SectionClassNames = {
  section: "mb-6",
  heading:
    "border-b-2 pb-1.5 text-[10px] font-extrabold uppercase tracking-[0.26em]",
  body: "text-[12.5px] leading-[1.6] text-slate-800",
  expTitle: "text-[13.5px] font-extrabold text-slate-950",
  expMeta: "text-[10px] font-bold uppercase tracking-[0.12em] text-slate-500",
  bullet:
    "flex gap-3 border-l-[4px] pl-3.5 text-[12.5px] leading-[1.52] text-slate-800",
  bulletIcon: "hidden w-0 overflow-hidden p-0",
  bulletGlyph: "",
  skillPill:
    "rounded-md border px-2.5 py-1 text-[10px] font-bold",
};

const MODERN_FAMILY = new Set<TemplateId>([
  "modern",
  "pacific",
  "forge",
  "rift",
  "lattice",
  "solstice",
]);

export function TemplateModern({
  data,
  sectionOrder,
  polishLevel,
  accent,
  templateId,
}: {
  data: ResumeData;
  sectionOrder: SectionId[];
  polishLevel: number;
  accent: ResumeAccentTokens;
  templateId: TemplateId;
}) {
  const variant = MODERN_FAMILY.has(templateId) ? templateId : "modern";
  const pro = isProPolishStep(polishLevel);
  const cn = pro ? proCn : freeCn;
  const refined = polishLevel >= 3;

  const pacific = variant === "pacific";
  const forge = variant === "forge";
  const rift = variant === "rift";
  const lattice = variant === "lattice";
  const solstice = variant === "solstice";

  const asideW = pacific
    ? refined
      ? "w-[240px] p-7"
      : "w-[228px] p-6"
    : refined
      ? "w-[220px] p-7"
      : "w-[200px] p-6";

  const overlayOpacity = forge
    ? refined
      ? "opacity-45"
      : "opacity-38"
    : solstice
      ? refined
        ? "opacity-40"
        : "opacity-32"
      : refined
        ? "opacity-35"
        : "opacity-25";

  const cardRound = rift ? "rounded-3xl" : "rounded-2xl";
  const cardBorder = lattice
    ? "border-2 border-slate-300/90 ring-1 ring-slate-200/80"
    : "border border-slate-200/90";

  const gradientOverlay = forge
    ? "linear-gradient(180deg, rgba(255,255,255,0.12) 0%, transparent 40%, rgba(0,0,0,0.24) 100%)"
    : solstice
      ? "linear-gradient(135deg, rgba(255,255,255,0.35) 0%, transparent 50%, rgba(0,0,0,0.1) 100%)"
      : "linear-gradient(180deg, rgba(255,255,255,0.22) 0%, transparent 45%, rgba(0,0,0,0.12) 100%)";

  return (
    <div
      className={`resume-sheet mx-auto max-w-full bg-gradient-to-br from-slate-50 to-white text-black print:bg-white print:shadow-none ${
        refined ? "p-9" : "p-8"
      }`}
      style={{
        width: RESUME_SHEET_WIDTH_PX,
        minHeight: RESUME_SHEET_HEIGHT_PX,
        paddingBottom: RESUME_ROOT_PAD_BOTTOM_PX,
      }}
      data-resume-root
    >
      <div
        className={`flex gap-0 overflow-hidden ${cardRound} ${cardBorder} bg-white print:shadow-none ${
          refined
            ? "shadow-xl shadow-slate-900/12"
            : "shadow-lg shadow-slate-900/8"
        }`}
      >
        <aside
          className={`relative shrink-0 overflow-hidden text-white print:w-[200px] ${asideW}`}
          style={{ backgroundColor: accent.sidebar }}
        >
          <div
            className={`pointer-events-none absolute inset-0 ${overlayOpacity}`}
            style={{
              background: gradientOverlay,
            }}
            aria-hidden
          />
          <div className="relative">
            <h1
              className={
                pro
                  ? "text-[22px] font-extrabold leading-[1.1] tracking-tight"
                  : "text-xl font-extrabold leading-tight"
              }
            >
              {data.fullName}
            </h1>
            <p
              className={
                pro
                  ? "mt-2 border-b border-white/25 pb-3 text-[11px] font-semibold leading-snug text-white/95"
                  : "mt-2 text-[11px] font-semibold text-white/90"
              }
            >
              {data.headline}
            </p>
            <p className="mb-2 mt-6 text-[9px] font-bold uppercase tracking-[0.2em] text-white/55">
              Contact
            </p>
            <div className="space-y-2.5 text-[10px] font-medium leading-relaxed text-white/85">
              <div className="break-words">{data.email}</div>
              <div>{data.phone}</div>
              <div>{data.location}</div>
              <div className="break-all opacity-90">{data.website}</div>
            </div>
          </div>
        </aside>
        <div
          className={`min-w-0 flex-1 ${refined ? "px-8 py-7" : "px-7 py-6"}`}
        >
          <OrderedSections
            data={data}
            sectionOrder={sectionOrder}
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
