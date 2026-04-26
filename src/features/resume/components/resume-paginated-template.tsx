"use client";

import { useLayoutEffect, useRef, useState } from "react";
import type { AccentId, ResumeData, SectionId, TemplateId } from "@/types/resume";
import { getAccentTokens } from "@/lib/resume-accent";
import { ResumeTemplateView } from "@/features/resume/templates/template-registry";
import {
  RESUME_PAGE_MARGIN_BOTTOM_PX,
  RESUME_PAGE_MARGIN_TOP_PX,
  RESUME_PAGINATION_SLICE_PX,
  RESUME_SHEET_HEIGHT_PX,
  RESUME_SHEET_WIDTH_PX,
  measureResumeRootContentHeight,
  resumePageCountFromContentHeight,
} from "@/features/resume/constants/resume-sheet";

type Props = {
  templateId: TemplateId;
  data: ResumeData;
  sectionOrder: SectionId[];
  polishLevel: number;
  accentColorId: AccentId;
};

/**
 * Stacked A4 frames for preview/PDF. Content is clipped to a band inside the
 * sheet (top/bottom margins) so multi-page resumes don’t end page 1 flush on
 * the fold; page count uses the same slice height.
 */
export function ResumePaginatedTemplate({
  templateId,
  data,
  sectionOrder,
  polishLevel,
  accentColorId,
}: Props) {
  const accent = getAccentTokens(accentColorId);
  const [pageCount, setPageCount] = useState(1);
  const firstInnerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const inner = firstInnerRef.current;
    if (!inner) return;
    const root = inner.querySelector("[data-resume-root]") as HTMLElement | null;
    if (!root) return;

    const update = () => {
      const h = measureResumeRootContentHeight(root);
      setPageCount(resumePageCountFromContentHeight(h));
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(root);
    return () => ro.disconnect();
  }, [templateId, sectionOrder, polishLevel, accentColorId, data]);

  const viewProps = {
    templateId,
    data,
    sectionOrder,
    polishLevel,
    accent,
  };

  return (
    <>
      {Array.from({ length: pageCount }, (_, i) => (
        <div
          key={`${templateId}-p${i}`}
          data-resume-page
          className="relative mx-auto mb-8 max-w-full overflow-hidden bg-white shadow-md shadow-zinc-900/10 ring-1 ring-zinc-900/5 print:mb-0 print:bg-transparent print:shadow-none print:ring-0 dark:ring-white/10"
          style={{
            width: RESUME_SHEET_WIDTH_PX,
            height: RESUME_SHEET_HEIGHT_PX,
            pageBreakAfter: "always",
          }}
        >
          <div
            className="absolute left-0 overflow-hidden bg-white"
            style={{
              top: RESUME_PAGE_MARGIN_TOP_PX,
              width: RESUME_SHEET_WIDTH_PX,
              height: RESUME_PAGINATION_SLICE_PX,
            }}
          >
            <div
              ref={i === 0 ? firstInnerRef : undefined}
              className="max-w-full"
              style={{
                width: RESUME_SHEET_WIDTH_PX,
                marginTop: -i * RESUME_PAGINATION_SLICE_PX,
              }}
            >
              <ResumeTemplateView {...viewProps} />
            </div>
          </div>
          <div
            className="pointer-events-none absolute bottom-0 left-0 bg-white"
            style={{
              width: RESUME_SHEET_WIDTH_PX,
              height: RESUME_PAGE_MARGIN_BOTTOM_PX,
            }}
            aria-hidden
          />
        </div>
      ))}
    </>
  );
}
