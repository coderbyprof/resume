"use client";

import { forwardRef } from "react";
import { getAccentTokens } from "@/lib/resume-accent";
import { useResumeStore } from "@/features/resume/store/resume-store";
import { getResumePolishLevel } from "@/lib/resume-polish";
import { ResumeExtraPageView } from "./resume-extra-page-view";
import { ResumePaginatedTemplate } from "./resume-paginated-template";

export const ResumePreview = forwardRef<HTMLDivElement>(function ResumePreview(
  _,
  ref
) {
  const templateId = useResumeStore((s) => s.templateId);
  const data = useResumeStore((s) => s.data);
  const sectionOrder = useResumeStore((s) => s.sectionOrder);
  const plan = useResumeStore((s) => s.plan);
  const accentColorId = useResumeStore((s) => s.accentColorId);
  const accent = getAccentTokens(accentColorId);
  const polishLevel = getResumePolishLevel(templateId, plan);
  const extra = data.additionalPages ?? [];

  return (
    <div
      ref={ref}
      className="resume-preview-scale origin-top scale-[0.72] sm:scale-[0.78] md:scale-[0.85] lg:scale-90 xl:scale-95 2xl:scale-100"
      data-analytics-region="resume-preview"
      data-resume-export-wrap
    >
      <ResumePaginatedTemplate
        templateId={templateId}
        data={data}
        sectionOrder={sectionOrder}
        polishLevel={polishLevel}
        accentColorId={accentColorId}
      />
      {extra.map((page) => (
        <ResumeExtraPageView key={page.id} page={page} accent={accent} />
      ))}
    </div>
  );
});
