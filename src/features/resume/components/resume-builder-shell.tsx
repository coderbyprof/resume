"use client";

import { useEffect, useRef, useState } from "react";
import { UserButton, useAuth } from "@clerk/nextjs";
import Link from "next/link";
import { RotateCcw } from "lucide-react";
import { ResumeEditor } from "./resume-editor";
import { ResumePreview } from "./resume-preview";
import { BuilderToolbar } from "./builder-toolbar";
import { useResumeStore } from "@/features/resume/store/resume-store";
import { Button } from "@/components/ui/button";

export function ResumeBuilderShell() {
  const previewRef = useRef<HTMLDivElement>(null);
  const { isSignedIn } = useAuth();
  const setPlan = useResumeStore((s) => s.setPlan);
  const resetToSample = useResumeStore((s) => s.resetToSample);
  const [clerkReady, setClerkReady] = useState(false);
  const [persistHydrated, setPersistHydrated] = useState(false);
  const [resetConfirmOpen, setResetConfirmOpen] = useState(false);

  useEffect(() => {
    setPlan(isSignedIn ? "pro" : "free");
  }, [isSignedIn, setPlan]);

  useEffect(() => {
    let cancelled = false;
    void Promise.resolve(useResumeStore.persist.rehydrate()).finally(() => {
      if (!cancelled) {
        setPersistHydrated(true);
        setClerkReady(true);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  if (!persistHydrated) {
    return (
      <div className="flex min-h-screen flex-1 items-center justify-center bg-zinc-100 dark:bg-zinc-950">
        <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
          Loading your workspace…
        </p>
      </div>
    );
  }

  return (
    <div className="flex h-full min-h-0 flex-1 flex-col bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-sky-100/40 via-zinc-100 to-zinc-100 dark:from-sky-950/30 dark:via-zinc-950 dark:to-zinc-950">
      {resetConfirmOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-dialog-title"
        >
          <div className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xl dark:border-zinc-700 dark:bg-zinc-900">
            <h2
              id="reset-dialog-title"
              className="text-lg font-semibold text-zinc-900 dark:text-white"
            >
              Reset resume content?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              All edits to your text, jobs, education, and section order will be
              lost. Your layout stays the same; accent color resets to the default
              from the layout gallery, and content returns to the built-in sample.
            </p>
            <div className="mt-6 flex flex-wrap justify-end gap-2">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setResetConfirmOpen(false)}
              >
                Cancel
              </Button>
              <Button
                type="button"
                variant="danger"
                size="sm"
                onClick={() => {
                  resetToSample();
                  setResetConfirmOpen(false);
                }}
              >
                Reset content
              </Button>
            </div>
          </div>
        </div>
      ) : null}
      <header className="flex items-center gap-3 border-b border-zinc-200/80 bg-white/90 px-4 py-2.5 shadow-sm backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-950/90">
        <Link
          href={isSignedIn ? "/layouts" : "/"}
          className="bg-gradient-to-r from-sky-700 to-violet-700 bg-clip-text text-sm font-bold tracking-tight text-transparent dark:from-sky-400 dark:to-violet-400"
        >
          ResumeFolio
        </Link>
        <span
          className={
            isSignedIn
              ? "w-fit rounded-full bg-gradient-to-r from-emerald-600 to-teal-600 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white shadow-sm"
              : "w-fit rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-zinc-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-400"
          }
        >
          {isSignedIn ? "PDF export enabled" : "Sign in to export"}
        </span>
        <div className="ml-auto flex items-center gap-2">
          <Button
            type="button"
            variant="secondary"
            size="sm"
            className="gap-1.5 border-dashed text-zinc-700 dark:border-zinc-600 dark:text-zinc-200"
            onClick={() => setResetConfirmOpen(true)}
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden />
            Reset content
          </Button>
          {clerkReady ? (
            <UserButton />
          ) : (
            <span
              className="inline-block h-8 w-8 shrink-0 rounded-full bg-zinc-200 dark:bg-zinc-700"
              aria-hidden
            />
          )}
        </div>
      </header>
      <BuilderToolbar previewRef={previewRef} />
      <div className="flex min-h-0 flex-1 flex-col gap-0 lg:grid lg:grid-cols-[minmax(0,420px)_1fr] lg:grid-rows-[minmax(0,1fr)]">
        <aside
          className="min-h-0 max-h-[48vh] shrink-0 overflow-y-auto overflow-x-hidden border-b border-zinc-200/80 bg-white/95 backdrop-blur-sm [scrollbar-gutter:stable] lg:h-full lg:max-h-full lg:border-b-0 lg:border-r dark:border-zinc-800 dark:bg-zinc-950/95"
          aria-label="Resume editor"
        >
          <div className="p-4 lg:p-5">
            <ResumeEditor />
          </div>
        </aside>
        <main className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden p-4 lg:h-full lg:p-6">
          <div className="mx-auto max-w-[880px] rounded-2xl border border-zinc-200/60 bg-white/80 p-4 shadow-lg shadow-zinc-900/5 ring-1 ring-zinc-900/[0.03] backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-950/70 dark:ring-white/[0.04]">
            <ResumePreview ref={previewRef} />
          </div>
        </main>
      </div>
    </div>
  );
}
