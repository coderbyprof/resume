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
  section: "mb-10",
  heading:
    "border-b border-zinc-200 pb-2 text-[10px] font-semibold uppercase tracking-[0.35em] text-zinc-400",
  body: "mt-4 text-[15px] font-light leading-[1.75] text-zinc-800",
  expTitle: "text-[16px] font-medium text-zinc-950",
  expMeta: "text-[12px] font-light text-zinc-500",
  bullet:
    "flex gap-3 pl-0.5 text-[14px] font-light leading-[1.65] text-zinc-800",
  bulletIcon: "mt-2 shrink-0 text-[8px] leading-none opacity-50",
  bulletGlyph: "●",
  skillPill:
    "text-[12px] font-light text-zinc-600 after:content-['·'] after:px-1.5 last:after:content-none",
};

const proCn: SectionClassNames = {
  section: "mb-9",
  heading:
    "border-b border-slate-200 pb-2 text-[9px] font-bold uppercase tracking-[0.38em]",
  body: "mt-4 text-[13px] leading-[1.72] text-slate-800",
  expTitle: "text-[15px] font-semibold tracking-tight",
  expMeta: "text-[11px] text-slate-500",
  bullet:
    "flex gap-3 text-[13px] leading-[1.62] text-slate-800",
  bulletIcon: "mt-1.5 shrink-0 text-[7px] opacity-60",
  bulletGlyph: "●",
  skillPill:
    "text-[11px] font-medium after:content-['·'] after:px-1.5 last:after:content-none",
};

const MINIMAL_FAMILY = new Set<TemplateId>([
  "minimal",
  "nova",
  "echo",
  "nord",
  "zenith",
]);

export function TemplateMinimal({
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
  const variant = MINIMAL_FAMILY.has(templateId) ? templateId : "minimal";
  const pro = isProPolishStep(polishLevel);
  const cnBase = pro ? proCn : freeCn;
  const refined = polishLevel >= 5;

  const nova = variant === "nova";
  const echo = variant === "echo";
  const nord = variant === "nord";
  const zenith = variant === "zenith";

  const cn = {
    ...cnBase,
    section: echo
      ? pro
        ? "mb-12"
        : "mb-14"
      : cnBase.section,
  };

  const ruleW = zenith ? "w-36" : refined ? "w-24" : "w-20";

  const titleFont = nova
    ? pro
      ? "text-center font-sans text-[36px] font-bold leading-none tracking-tight"
      : "text-center font-sans text-[38px] font-semibold tracking-tight"
    : pro
      ? "text-center font-serif text-[36px] font-semibold italic leading-none tracking-tight"
      : "text-center font-serif text-[38px] font-light tracking-tight";

  return (
    <div
      className={`resume-sheet mx-auto max-w-full bg-white text-black print:shadow-none ${
        refined
          ? "px-16 py-14 shadow-md shadow-zinc-900/8"
          : "px-14 py-12 shadow-sm shadow-zinc-900/5"
      }`}
      style={{
        width: RESUME_SHEET_WIDTH_PX,
        minHeight: RESUME_SHEET_HEIGHT_PX,
        paddingBottom: RESUME_ROOT_PAD_BOTTOM_PX,
      }}
      data-resume-root
    >
      <header className={refined ? "mb-12" : "mb-11"}>
        {nord ? (
          <p
            className="mb-2 text-center text-[9px] font-bold uppercase tracking-[0.45em]"
            style={{ color: accent.muted }}
          >
            Curriculum vitae
          </p>
        ) : null}
        <h1 className={titleFont} style={{ color: accent.strong }}>
          {data.fullName}
        </h1>
        <div
          className={`mx-auto mt-4 h-px ${ruleW}`}
          style={{ backgroundColor: accent.primary }}
          aria-hidden
        />
        <p
          className={
            pro
              ? "mt-4 text-center text-[12px] font-semibold uppercase tracking-[0.2em]"
              : "mt-5 text-center text-sm font-light uppercase tracking-[0.18em]"
          }
          style={{ color: accent.primary }}
        >
          {data.headline}
        </p>
        <p
          className="mt-5 text-center text-[11px] font-medium tracking-wide"
          style={{ color: accent.muted }}
        >
          {[data.email, data.phone, data.location].filter(Boolean).join("  ·  ")}
        </p>
        {data.website ? (
          <p
            className="mt-1.5 text-center text-[11px] font-medium"
            style={{ color: accent.muted }}
          >
            {data.website}
          </p>
        ) : null}
      </header>
      <OrderedSections
        data={data}
        sectionOrder={sectionOrder}
        cn={cn}
        accent={accent}
        layout={{
          summaryCallout: false,
          experienceTimeline: true,
          educationSplit: true,
          experienceGap: refined ? "relaxed" : "normal",
        }}
      />
    </div>
  );
}
