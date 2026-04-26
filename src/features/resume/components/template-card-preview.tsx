"use client";

import { memo } from "react";
import type { AccentId, TemplateId } from "@/types/resume";
import { DEFAULT_RESUME_DATA, DEFAULT_SECTION_ORDER } from "@/types/resume";
import { accentIdForGalleryTemplate } from "@/lib/gallery-accent";
import { getAccentTokens } from "@/lib/resume-accent";
import { getResumePolishLevel } from "@/lib/resume-polish";
import { ResumeTemplateView } from "@/features/resume/templates/template-registry";
import {
  RESUME_SHEET_HEIGHT_PX,
  RESUME_SHEET_WIDTH_PX,
} from "@/features/resume/constants/resume-sheet";
import { cn } from "@/lib/utils";

/** Slightly zoomed out so ~one A4 page fits in the viewport (less bottom cut-off). */
const PREVIEW_SCALE = 0.265;
const SHEET_W = RESUME_SHEET_WIDTH_PX;
const SHEET_MIN_H = RESUME_SHEET_HEIGHT_PX;
const VIEWPORT_H = Math.ceil(SHEET_MIN_H * PREVIEW_SCALE) + 8;

/**
 * Scaled, real resume render (sample content). Uses top-left scaling inside a
 * fixed-width stage so headers are not clipped; viewport height tracks scale
 * so the first page is mostly visible.
 */
export const TemplateCardPreview = memo(function TemplateCardPreview({
  templateId,
  accentId,
  className,
}: {
  templateId: TemplateId;
  accentId?: AccentId;
  className?: string;
}) {
  const accent = getAccentTokens(
    accentId ?? accentIdForGalleryTemplate(templateId)
  );
  const polishLevel = getResumePolishLevel(templateId, "pro");
  const stageW = Math.round(SHEET_W * PREVIEW_SCALE);

  return (
    <div
      className={cn(
        "relative w-full overflow-hidden rounded-xl border border-zinc-200/90 bg-zinc-100/80 shadow-inner dark:border-zinc-700 dark:bg-zinc-900/60",
        className
      )}
      style={{ height: VIEWPORT_H }}
    >
      <div
        className="pointer-events-none mx-auto box-border select-none"
        style={{
          width: stageW,
          height: VIEWPORT_H,
          overflow: "hidden",
          paddingTop: 6,
        }}
      >
        <div
          style={{
            width: SHEET_W,
            transform: `scale(${PREVIEW_SCALE})`,
            transformOrigin: "top left",
          }}
        >
          <ResumeTemplateView
            templateId={templateId}
            data={DEFAULT_RESUME_DATA}
            sectionOrder={DEFAULT_SECTION_ORDER}
            polishLevel={polishLevel}
            accent={accent}
          />
        </div>
      </div>
    </div>
  );
});
