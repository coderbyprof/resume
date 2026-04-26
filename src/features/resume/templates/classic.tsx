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
  RESUME_SHEET_INNER_MIN_H_PX,
  RESUME_SHEET_WIDTH_PX,
} from "@/features/resume/constants/resume-sheet";

const freeCn: SectionClassNames = {
  section: "mb-6",
  heading:
    "border-b-2 pb-2 text-[10px] font-bold uppercase tracking-[0.28em]",
  body: "text-[13px] leading-[1.65] text-zinc-800",
  expTitle: "text-[14px] font-bold tracking-tight text-zinc-950",
  expMeta: "text-[11px] text-zinc-600",
  bullet: "flex gap-3 text-[13px] leading-[1.55] text-zinc-800",
  bulletIcon: "inline-flex shrink-0",
  bulletGlyph: "",
  skillPill:
    "rounded-md border px-2.5 py-1 text-[11px] font-semibold",
};

const proCn: SectionClassNames = {
  section: "mb-7",
  heading:
    "border-b-2 pb-2.5 text-[10px] font-extrabold uppercase tracking-[0.32em]",
  body: "text-[12.5px] leading-[1.62] text-slate-800",
  expTitle: "text-[14px] font-extrabold tracking-tight",
  expMeta: "text-[11px] text-slate-600",
  bullet: "flex gap-3 text-[12.5px] leading-[1.55] text-slate-800",
  bulletIcon: "inline-flex shrink-0",
  bulletGlyph: "",
  skillPill:
    "rounded-md border-2 px-2.5 py-1 text-[10.5px] font-bold",
};

const CLASSIC_FAMILY = new Set<TemplateId>([
  "classic",
  "atlas",
  "meridian",
  "horizon",
  "metro",
  "slate",
]);

export function TemplateClassic({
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
  const variant = CLASSIC_FAMILY.has(templateId) ? templateId : "classic";
  const pro = isProPolishStep(polishLevel);
  const cn = pro ? proCn : freeCn;
  const contacts = [
    data.email,
    data.phone,
    data.location,
    data.website,
  ].filter(Boolean);

  const atlas = variant === "atlas";
  const meridian = variant === "meridian";
  const horizon = variant === "horizon";
  const metro = variant === "metro";
  const slate = variant === "slate";

  const nameSize = metro
    ? pro
      ? "text-[28px] font-extrabold leading-[1.05]"
      : "text-[24px] font-extrabold leading-tight"
    : pro
      ? "text-[34px] font-extrabold leading-[1.05] tracking-[-0.02em]"
      : "text-[30px] font-extrabold leading-tight tracking-tight";

  const bodyScale = metro ? "text-[12px] leading-[1.6]" : cn.body;

  const cnMetro = metro ? { ...cn, body: bodyScale } : cn;

  const inner = (
    <>
      <header
        className={`${pro ? "mb-8" : "mb-7"} ${meridian ? "text-center" : ""}`}
      >
        {slate ? (
          <div
            className="-mx-6 mb-6 px-6 py-5 print:mx-0"
            style={{ backgroundColor: accent.surface }}
          >
            <h1 className={nameSize} style={{ color: accent.primary }}>
              {data.fullName}
            </h1>
            <p
              className={
                pro
                  ? "mt-2 text-[13px] font-bold uppercase tracking-[0.18em]"
                  : "mt-2 text-sm font-bold uppercase tracking-[0.14em]"
              }
              style={{ color: accent.strong }}
            >
              {data.headline}
            </p>
          </div>
        ) : (
          <>
            <h1 className={nameSize} style={{ color: accent.primary }}>
              {data.fullName}
            </h1>
            <p
              className={
                pro
                  ? "mt-2 text-[13px] font-bold uppercase tracking-[0.18em]"
                  : "mt-2 text-sm font-bold uppercase tracking-[0.14em]"
              }
              style={{ color: accent.strong }}
            >
              {data.headline}
            </p>
          </>
        )}
        {horizon ? (
          <div
            className="mx-auto mt-4 max-w-md border-b-4 border-double print:max-w-none"
            style={{ borderColor: accent.primary }}
            aria-hidden
          />
        ) : null}
        <div
          className={`mt-4 flex flex-wrap gap-2 ${meridian ? "justify-center" : ""} ${pro ? "mt-5" : "mt-4"}`}
        >
          {contacts.map((line) => (
            <span
              key={line}
              className={`rounded-md font-semibold tracking-wide ${
                pro ? "px-2.5 py-1 text-[10px]" : "px-2 py-0.5 text-[10px]"
              }`}
              style={{
                backgroundColor: accent.surface,
                color: accent.strong,
                border: `1px solid ${accent.border}`,
              }}
            >
              {line}
            </span>
          ))}
        </div>
      </header>

      <OrderedSections
        data={data}
        sectionOrder={sectionOrder}
        cn={cnMetro}
        accent={accent}
        layout={{
          summaryCallout: polishLevel >= 1,
          experienceTimeline: polishLevel >= 1,
          educationSplit: true,
          experienceGap: polishLevel >= 1 ? "relaxed" : "normal",
        }}
      />
    </>
  );

  return (
    <div
      className={`resume-sheet relative mx-auto max-w-full overflow-hidden bg-white text-black print:shadow-none print:w-full print:min-h-0 ${
        pro ? "shadow-md shadow-zinc-900/10" : "shadow-sm shadow-zinc-900/5"
      }`}
      style={{
        width: RESUME_SHEET_WIDTH_PX,
        minHeight: RESUME_SHEET_HEIGHT_PX,
        paddingBottom: RESUME_ROOT_PAD_BOTTOM_PX,
      }}
      data-resume-root
    >
      {!atlas ? (
        <div
          className={pro ? "h-2 w-full print:h-1.5" : "h-1.5 w-full print:h-1"}
          style={{ backgroundColor: accent.primary }}
          aria-hidden
        />
      ) : null}
      <div
        className={`flex ${atlas ? "" : ""}`}
        style={{
          minHeight: RESUME_SHEET_INNER_MIN_H_PX,
          ...(atlas ? { borderLeft: `10px solid ${accent.primary}` } : {}),
        }}
      >
        <div
          className={`min-w-0 flex-1 pb-12 pt-10 print:pb-10 print:pt-8 ${meridian ? "mx-auto max-w-3xl" : ""} ${
            metro
              ? "px-9 py-8 print:px-8"
              : atlas
                ? `pl-10 pr-12 print:pl-8 ${pro ? "print:pr-10" : ""}`
                : pro
                  ? "px-12 print:px-10"
                  : "px-11 print:px-9"
          }`}
        >
          {inner}
        </div>
      </div>
    </div>
  );
}
