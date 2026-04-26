"use client";

import { useEffect, useState } from "react";
import { TemplateGallery } from "@/features/resume/components/template-gallery";
import { useResumeStore } from "@/features/resume/store/resume-store";

export default function LayoutsPage() {
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let cancelled = false;
    void Promise.resolve(useResumeStore.persist.rehydrate()).finally(() => {
      if (!cancelled) setHydrated(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  if (!hydrated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-100 dark:bg-zinc-950">
        <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
          Loading layouts…
        </p>
      </div>
    );
  }

  return <TemplateGallery />;
}
