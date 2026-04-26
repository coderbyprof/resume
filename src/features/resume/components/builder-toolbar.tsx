"use client";

import { type RefObject, useState } from "react";
import { useAuth } from "@clerk/nextjs";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useResumeStore } from "@/features/resume/store/resume-store";
import { exportResumePdf } from "@/features/resume/utils/export-pdf";

export function BuilderToolbar({
  previewRef,
}: {
  previewRef: RefObject<HTMLDivElement | null>;
}) {
  const { isSignedIn } = useAuth();
  const data = useResumeStore((s) => s.data);
  const [message, setMessage] = useState<string | null>(null);
  const [pdfLoading, setPdfLoading] = useState(false);

  const onPdf = async () => {
    setMessage(null);
    if (!isSignedIn) {
      setMessage("Sign in to download your PDF.");
      return;
    }

    const wrap = previewRef.current;
    if (!wrap?.querySelector("[data-resume-root]")) {
      setMessage("Preview not ready yet.");
      return;
    }

    setPdfLoading(true);
    try {
      const safeName = (data.fullName || "resume").replace(/[^\w\d-]+/g, "-");
      const result = await exportResumePdf(wrap, `${safeName}-resume.pdf`);
      if (!result.ok) {
        setMessage(result.error);
      }
    } finally {
      setPdfLoading(false);
    }
  };

  return (
    <>
      <div className="flex flex-wrap items-center gap-2 border-b border-zinc-200/80 bg-white/95 px-4 py-3 shadow-sm backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-950/95">
        <Button
          type="button"
          size="sm"
          onClick={onPdf}
          disabled={pdfLoading}
          data-analytics-event="export_pdf"
        >
          <Download className="h-4 w-4" />
          {pdfLoading ? "PDF…" : "Download PDF"}
        </Button>
      </div>
      {message ? (
        <div className="border-b border-amber-200 bg-amber-50 px-4 py-2 text-xs text-amber-900 dark:border-amber-900/40 dark:bg-amber-950/40 dark:text-amber-100">
          {message}
        </div>
      ) : null}
    </>
  );
}
