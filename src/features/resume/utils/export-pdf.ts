"use client";

/**
 * Raster PDF via modern-screenshot (Tailwind v4 color OK).
 * - One PDF page per `[data-resume-page]` frame (A4-sized clip in preview), or legacy
 *   single `[data-resume-root]`, plus each `[data-resume-extra-page]`.
 * - Transparent capture so only the sheet’s own `bg-white` shows (no extra flat canvas fill).
 */
function collectPdfPageNodes(rootOrWrap: HTMLElement): HTMLElement[] {
  const wrap = rootOrWrap.closest("[data-resume-export-wrap]") ?? rootOrWrap;
  const framed = [
    ...wrap.querySelectorAll("[data-resume-page]"),
  ] as HTMLElement[];
  const extras = [
    ...wrap.querySelectorAll("[data-resume-extra-page]"),
  ] as HTMLElement[];
  if (framed.length > 0) {
    return [...framed, ...extras];
  }
  const main = wrap.querySelector("[data-resume-root]") as HTMLElement | null;
  const pages: HTMLElement[] = [];
  if (main) pages.push(main);
  pages.push(...extras);
  return pages;
}

export async function exportResumePdf(
  element: HTMLElement,
  fileName: string
): Promise<{ ok: true } | { ok: false; error: string }> {
  try {
    const { domToCanvas } = await import("modern-screenshot");
    const { jsPDF } = await import("jspdf");

    const pages = collectPdfPageNodes(element);
    if (pages.length === 0) {
      return {
        ok: false,
        error:
          "Resume preview is not visible. Scroll to the preview and try again.",
      };
    }

    const disconnected = pages.some(
      (el) => !el.isConnected || el.getClientRects().length === 0
    );
    if (disconnected) {
      return {
        ok: false,
        error:
          "Resume preview is not visible. Scroll to the preview and try again.",
      };
    }

    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "pt",
      format: "a4",
    });

    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const margin = 28;
    const maxW = pageWidth - margin * 2;
    const maxH = pageHeight - margin * 2;

    for (let i = 0; i < pages.length; i++) {
      const canvas = await domToCanvas(pages[i], {
        scale: 2,
        backgroundColor: null,
        timeout: 45_000,
      });

      let imgData: string;
      try {
        imgData = canvas.toDataURL("image/png");
      } catch {
        return {
          ok: false,
          error:
            "Could not read the preview image (often a browser security / tainted canvas issue). Try another browser or disable extensions.",
        };
      }

      const imgW = canvas.width;
      const imgH = canvas.height;
      if (imgW === 0 || imgH === 0) {
        return {
          ok: false,
          error:
            "Captured image is empty. Try resizing the window or switching template.",
        };
      }

      if (i > 0) pdf.addPage("a4");

      const ratio = Math.min(maxW / imgW, maxH / imgH);
      const renderW = imgW * ratio;
      const renderH = imgH * ratio;
      const x = (pageWidth - renderW) / 2;
      const y = margin;

      pdf.addImage(imgData, "PNG", x, y, renderW, renderH, undefined, "FAST");
    }

    pdf.save(fileName);
    return { ok: true };
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    return {
      ok: false,
      error: msg || "PDF export failed. Check the browser console for details.",
    };
  }
}
