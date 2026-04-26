import type { CSSProperties } from "react";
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
    "inline-block rounded-sm px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.2em]",
  body: "mt-3 text-[13px] leading-[1.58] text-zinc-800",
  expTitle: "text-[14px] font-extrabold text-zinc-950",
  expMeta: "text-[11px] text-zinc-600",
  bullet: "flex gap-2.5 text-[13px] leading-[1.48] text-zinc-900",
  bulletIcon: "shrink-0 font-sans text-sm font-bold",
  bulletGlyph: "›",
  skillPill:
    "rounded border px-2 py-0.5 text-[11px] font-semibold",
};

const proCn: SectionClassNames = {
  section: "mb-7",
  heading:
    "border-b-2 border-slate-200 pb-2 text-[10px] font-extrabold uppercase tracking-[0.24em]",
  body: "mt-3 text-[12.5px] leading-[1.58] text-slate-800",
  expTitle: "text-[13.5px] font-extrabold text-slate-950",
  expMeta: "text-[10px] font-bold uppercase tracking-[0.1em] text-slate-500",
  bullet: "flex gap-2.5 text-[12.5px] leading-[1.48] text-slate-900",
  bulletIcon: "shrink-0 font-sans text-sm font-bold",
  bulletGlyph: "›",
  skillPill:
    "rounded-md border px-2 py-0.5 text-[10px] font-bold",
};

const EXEC_FAMILY = new Set<TemplateId>([
  "executive",
  "summit",
  "ember",
  "apex",
]);

export function TemplateExecutive({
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
  const variant = EXEC_FAMILY.has(templateId) ? templateId : "executive";
  const pro = isProPolishStep(polishLevel);
  const cn = pro ? proCn : freeCn;
  const hero = polishLevel >= 7;

  const summit = variant === "summit";
  const ember = variant === "ember";
  const apex = variant === "apex";

  const headingWithFill = `${cn.heading} bg-[color:var(--exec-h)] text-[color:var(--exec-fg)]`;

  const heroGradient = ember
    ? `linear-gradient(135deg, ${accent.primary} 0%, #b45309 50%, ${accent.sidebar} 100%)`
    : `linear-gradient(135deg, ${accent.primary} 0%, ${accent.sidebar} 100%)`;

  const heroTitle = apex
    ? "text-[36px] font-extrabold uppercase tracking-[0.05em]"
    : summit
      ? "text-[26px] font-extrabold uppercase tracking-[0.07em]"
      : "text-[30px] font-extrabold uppercase tracking-[0.06em]";

  const splitTitle = apex
    ? "text-[32px] font-extrabold uppercase tracking-[0.04em]"
    : summit
      ? "text-[24px] font-extrabold uppercase tracking-[0.04em]"
      : "text-[28px] font-extrabold uppercase tracking-[0.04em]";

  return (
    <div
      className={`resume-sheet mx-auto max-w-full overflow-hidden border border-slate-200 bg-white text-black print:shadow-none ${
        hero
          ? "shadow-2xl shadow-slate-900/18"
          : "shadow-xl shadow-slate-900/14"
      }`}
      style={
        {
          width: RESUME_SHEET_WIDTH_PX,
          minHeight: RESUME_SHEET_HEIGHT_PX,
          paddingBottom: RESUME_ROOT_PAD_BOTTOM_PX,
          "--exec-h": accent.surface,
          "--exec-fg": accent.strong,
        } as CSSProperties
      }
      data-resume-root
    >
      {hero ? (
        <>
          <div
            className={`px-12 text-white ${summit ? "pb-6 pt-7" : "pb-8 pt-10"}`}
            style={{
              backgroundColor: accent.primary,
              backgroundImage: heroGradient,
            }}
          >
            <h1 className={heroTitle}>{data.fullName}</h1>
            <p
              className={
                summit
                  ? "mt-1.5 text-[13px] font-semibold text-white/95"
                  : "mt-2 text-[14px] font-semibold text-white/95"
              }
            >
              {data.headline}
            </p>
            <div
              className={`flex flex-wrap gap-x-6 gap-y-1 text-[11px] font-medium text-white/85 ${
                summit ? "mt-4" : "mt-6"
              }`}
            >
              <span>{data.email}</span>
              <span>{data.phone}</span>
              <span>{data.location}</span>
              <span className="break-all">{data.website}</span>
            </div>
          </div>
          <div className="px-12 pb-12 pt-9">
            <OrderedSections
              data={data}
              sectionOrder={sectionOrder}
              cn={cn}
              accent={accent}
              layout={{
                summaryCallout: true,
                experienceTimeline: true,
                educationSplit: true,
                experienceGap: "relaxed",
              }}
            />
          </div>
        </>
      ) : (
        <>
          <div
            className={`border-b-[5px] px-12 ${summit ? "pb-5 pt-7" : "pb-7 pt-9"}`}
            style={{
              borderColor: accent.primary,
              background: `linear-gradient(180deg, ${accent.surface} 0%, #ffffff 72%)`,
            }}
          >
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <h1 className={splitTitle} style={{ color: accent.strong }}>
                  {data.fullName}
                </h1>
                <p
                  className="mt-2 text-[13px] font-bold"
                  style={{ color: accent.primary }}
                >
                  {data.headline}
                </p>
              </div>
              <div
                className="text-right text-[11px] font-medium"
                style={{ color: accent.muted }}
              >
                <div>{data.email}</div>
                <div>{data.phone}</div>
                <div>{data.location}</div>
                <div className="break-all">{data.website}</div>
              </div>
            </div>
          </div>
          <div className="px-12 pb-12 pt-8">
            <OrderedSections
              data={data}
              sectionOrder={sectionOrder}
              cn={{
                ...freeCn,
                heading: headingWithFill,
              }}
              accent={accent}
              layout={{
                summaryCallout: true,
                experienceTimeline: true,
                educationSplit: true,
                experienceGap: "relaxed",
              }}
            />
          </div>
        </>
      )}
    </div>
  );
}
