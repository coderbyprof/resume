/**
 * A4 portrait at 96 CSS px/in — matches jsPDF `format: "a4"` and browser print.
 * (210mm × 297mm)
 */
export const RESUME_SHEET_WIDTH_PX = Math.round((210 / 25.4) * 96);
export const RESUME_SHEET_HEIGHT_PX = Math.round((297 / 25.4) * 96);

/**
 * Printable band inside the physical A4 frame: pagination clips to this height
 * so page breaks keep clear top/bottom margins (works for all templates).
 */
export const RESUME_PAGE_MARGIN_TOP_PX = 18;
export const RESUME_PAGE_MARGIN_BOTTOM_PX = 56;

export const RESUME_PAGINATION_SLICE_PX =
  RESUME_SHEET_HEIGHT_PX -
  RESUME_PAGE_MARGIN_TOP_PX -
  RESUME_PAGE_MARGIN_BOTTOM_PX;

/**
 * Space below the last section inside `[data-resume-root]` so paginated / print
 * views never flush content to the sheet edge.
 */
export const RESUME_ROOT_PAD_BOTTOM_PX = 40;

/**
 * Trailing slice smaller than this is treated as one page (avoids empty page 2).
 * Also used when comparing content sentinel vs inflated scrollHeight.
 */
export const RESUME_PAGE_COUNT_EPSILON_PX = 80;

/** Extra `scrollHeight` beyond flow bottom treated as min-height / flex-stretch inflation (px). */
const RESUME_SCROLL_INFLATION_MAX_PX = 420;

/**
 * Inner column min-height for layouts with a thin top accent bar (legacy ratio
 * from US Letter templates, scaled to A4).
 */
export const RESUME_SHEET_INNER_MIN_H_PX = Math.round(
  RESUME_SHEET_HEIGHT_PX * (1040 / 1056)
);

/** Split / Prism inner card min-height (scaled from legacy letter layout). */
export const RESUME_SHEET_SPLIT_INNER_MIN_H_PX = Math.round(
  RESUME_SHEET_HEIGHT_PX * (1020 / 1056)
);

export function resumePageCountFromContentHeight(
  contentHeight: number
): number {
  const pageH = RESUME_PAGINATION_SLICE_PX;
  const eps = RESUME_PAGE_COUNT_EPSILON_PX;
  if (!Number.isFinite(contentHeight) || contentHeight <= 0) return 1;

  const rawPages = Math.max(1, Math.ceil(contentHeight / pageH));
  if (rawPages === 1) return 1;

  const lastSlice = contentHeight - (rawPages - 1) * pageH;
  if (lastSlice <= eps) return rawPages - 1;
  return rawPages;
}

/**
 * Height for pagination: `[data-resume-measure-end]` sits after the flowing
 * sections. `scrollHeight` is often inflated by `minHeight: A4` on the sheet and
 * inner flex rows; we use the sentinel plus any `<aside>` bottom (split/sidebar
 * layouts) as the real “flow” bottom and ignore modest tail inflation so a
 * second blank page is not created when content fits one page.
 */
export function measureResumeRootContentHeight(root: HTMLElement): number {
  const scrollH = Math.max(
    root.scrollHeight,
    root.getBoundingClientRect().height
  );
  const marks = root.querySelectorAll<HTMLElement>("[data-resume-measure-end]");
  const mark = marks.length ? marks[marks.length - 1] : null;
  if (!mark) return scrollH;

  const rootTop = root.getBoundingClientRect().top;
  let flowBottom = Math.ceil(mark.getBoundingClientRect().bottom - rootTop);

  root.querySelectorAll("aside").forEach((el) => {
    flowBottom = Math.max(
      flowBottom,
      Math.ceil((el as HTMLElement).getBoundingClientRect().bottom - rootTop)
    );
  });

  if (flowBottom <= 0) return scrollH;

  const inflatedTail = scrollH - flowBottom;
  const pad = RESUME_ROOT_PAD_BOTTOM_PX;
  const fullSheetApprox =
    scrollH >= RESUME_SHEET_HEIGHT_PX + pad - 80 &&
    scrollH <= RESUME_SHEET_HEIGHT_PX + pad + 120;

  const looksLikeMinHeightGhost =
    inflatedTail >= 16 &&
    (inflatedTail <= RESUME_SCROLL_INFLATION_MAX_PX ||
      (fullSheetApprox && flowBottom + 100 < scrollH));

  if (looksLikeMinHeightGhost) {
    return flowBottom;
  }

  return scrollH;
}
