import type { ReactNode } from "react";
import type { ResumeData, SectionId, TemplateId } from "@/types/resume";
import type { ResumeAccentTokens } from "@/lib/resume-accent";
import { isProPolishStep } from "@/lib/resume-polish";
import { ProfileAvatar } from "@/features/resume/components/profile-avatar";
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

export function TemplatePhoto({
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
  const pro = isProPolishStep(polishLevel);
  const cn = pro ? proCn : freeCn;
  const contacts = [
    data.email,
    data.phone,
    data.location,
    data.website,
  ].filter(Boolean);

  const nameSize = pro
    ? "text-[34px] font-extrabold leading-[1.05] tracking-[-0.02em]"
    : "text-[30px] font-extrabold leading-tight tracking-tight";

  const photo = (cls: string) => (
    <ProfileAvatar
      fullName={data.fullName}
      photoUrl={data.profileImageUrl}
      accent={accent}
      className={cls}
    />
  );

  const contactPills = (centered: boolean) => (
    <div
      className={`mt-4 flex flex-wrap gap-2 ${centered ? "justify-center" : ""} ${pro ? "mt-5" : "mt-4"}`}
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
  );

  const headline = (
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
  );

  let header: ReactNode;
  switch (templateId) {
    case "photoSidebar":
      header = (
        <div className="flex gap-8">
          <div className="flex w-28 shrink-0 flex-col items-center border-r border-zinc-200 pr-6 print:w-24">
            {photo(pro ? "h-28 w-28" : "h-24 w-24")}
            <p className="mt-3 text-center text-[9px] font-bold uppercase tracking-widest text-zinc-500">
              Profile
            </p>
          </div>
          <div className="min-w-0 flex-1">
            <h1 className={nameSize} style={{ color: accent.primary }}>
              {data.fullName}
            </h1>
            {headline}
            {contactPills(false)}
          </div>
        </div>
      );
      break;
    case "photoHero":
      header = (
        <header className="text-center">
          <div className="mb-5 flex justify-center">
            {photo(pro ? "h-32 w-32" : "h-28 w-28")}
          </div>
          <h1 className={nameSize} style={{ color: accent.primary }}>
            {data.fullName}
          </h1>
          {headline}
          {contactPills(true)}
        </header>
      );
      break;
    case "photoSerif":
      header = (
        <header className="text-center">
          <div className="mb-4 flex justify-center">
            {photo(pro ? "h-20 w-20" : "h-[4.5rem] w-[4.5rem]")}
          </div>
          <h1
            className={`${nameSize} font-serif tracking-tight`}
            style={{ color: accent.primary }}
          >
            {data.fullName}
          </h1>
          <p
            className={
              pro
                ? "mt-2 font-serif text-[13px] font-semibold italic text-zinc-600"
                : "mt-2 font-serif text-sm font-semibold italic text-zinc-600"
            }
          >
            {data.headline}
          </p>
          {contactPills(true)}
        </header>
      );
      break;
    case "photoSplit":
      header = (
        <header>
          <div className="flex gap-8">
            <div className="flex w-[32%] shrink-0 items-center justify-center print:w-[30%]">
              {photo(pro ? "h-36 w-36" : "h-32 w-32")}
            </div>
            <div className="min-w-0 flex-1 border-l border-zinc-200 pl-8">
              <h1 className={nameSize} style={{ color: accent.primary }}>
                {data.fullName}
              </h1>
              {headline}
              {contactPills(false)}
            </div>
          </div>
        </header>
      );
      break;
    case "photoColumn":
    default:
      header = (
        <header>
          <div className="flex flex-wrap items-center gap-6">
            {photo(pro ? "h-24 w-24" : "h-20 w-20")}
            <div className="min-w-0 flex-1">
              <h1 className={nameSize} style={{ color: accent.primary }}>
                {data.fullName}
              </h1>
              {headline}
            </div>
          </div>
          {contactPills(false)}
        </header>
      );
  }

  const sectionLayout = {
    summaryCallout: polishLevel >= 1,
    experienceTimeline: polishLevel >= 1,
    educationSplit: true,
    experienceGap: polishLevel >= 1 ? ("relaxed" as const) : ("normal" as const),
  };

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
      <div
        className={pro ? "h-2 w-full print:h-1.5" : "h-1.5 w-full print:h-1"}
        style={{ backgroundColor: accent.primary }}
        aria-hidden
      />
      <div className="flex" style={{ minHeight: RESUME_SHEET_INNER_MIN_H_PX }}>
        <div
          className={`min-w-0 flex-1 pb-12 pt-10 print:pb-10 print:pt-8 ${
            pro ? "px-12 print:px-10" : "px-11 print:px-9"
          }`}
        >
          <div className={pro ? "mb-8" : "mb-7"}>{header}</div>
          <OrderedSections
            data={data}
            sectionOrder={sectionOrder}
            cn={cn}
            accent={accent}
            layout={sectionLayout}
          />
        </div>
      </div>
    </div>
  );
}
