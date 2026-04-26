"use client";

import { usePathname, useRouter } from "next/navigation";
import { Check, Sparkles } from "lucide-react";
import {
  ACCENT_ORDER,
  ALL_TEMPLATES,
  MUTED_ACCENT_COUNT,
  type AccentId,
  type TemplateId,
} from "@/types/resume";
import { TEMPLATE_META } from "@/lib/template-meta";
import { useResumeStore } from "@/features/resume/store/resume-store";
import { getAccentTokens } from "@/lib/resume-accent";
import { cn } from "@/lib/utils";
import { TemplateCardPreview } from "./template-card-preview";
import { Button } from "@/components/ui/button";

export function AccentPicker({
  centered,
}: {
  centered?: boolean;
}) {
  const accentColorId = useResumeStore((s) => s.accentColorId);
  const setAccentColorId = useResumeStore((s) => s.setAccentColorId);

  return (
    <div>
      <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-zinc-500">
        Accent color
      </p>
      {(
        [
          {
            label: "Muted · professional",
            ids: ACCENT_ORDER.slice(0, MUTED_ACCENT_COUNT),
          },
          {
            label: "Vibrant · bold",
            ids: ACCENT_ORDER.slice(MUTED_ACCENT_COUNT),
          },
        ] as const
      ).map((group) => (
        <div key={group.label} className="mb-3 last:mb-0">
          <p className="mb-1.5 text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
            {group.label}
          </p>
          <div
            className={cn(
              "flex flex-wrap gap-2",
              centered && "justify-center sm:justify-start"
            )}
          >
            {group.ids.map((id: AccentId) => {
              const selected = accentColorId === id;
              const t = getAccentTokens(id);
              const swatchLabel = id.charAt(0).toUpperCase() + id.slice(1);
              return (
                <button
                  key={id}
                  type="button"
                  title={swatchLabel}
                  onClick={() => setAccentColorId(id)}
                  className={cn(
                    "relative flex h-9 w-9 items-center justify-center rounded-full border-2 shadow-sm transition-transform hover:scale-105",
                    selected
                      ? "border-zinc-900 ring-2 ring-zinc-900/20 dark:border-white dark:ring-white/20"
                      : "border-white dark:border-zinc-700"
                  )}
                  style={{ backgroundColor: t.primary }}
                >
                  {selected ? (
                    <Check
                      className="h-4 w-4 text-white drop-shadow"
                      strokeWidth={3}
                    />
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

export function TemplatePicker({
  showContinue,
}: {
  showContinue?: boolean;
}) {
  const templateId = useResumeStore((s) => s.templateId);
  const accentColorId = useResumeStore((s) => s.accentColorId);
  const editorVisited = useResumeStore((s) => s.editorVisited);
  const galleryLayoutTouched = useResumeStore((s) => s.galleryLayoutTouched);
  const pickLayoutFromGallery = useResumeStore((s) => s.pickLayoutFromGallery);
  const setTemplateId = useResumeStore((s) => s.setTemplateId);
  const completeGalleryAndEnterEditor = useResumeStore(
    (s) => s.completeGalleryAndEnterEditor
  );
  const pathname = usePathname();
  const router = useRouter();

  const handleContinueToEditor = () => {
    completeGalleryAndEnterEditor();
    if (pathname === "/layouts") {
      router.push("/builder");
    }
  };

  return (
    <div className="space-y-6">
      {showContinue ? (
        <>
          <p className="text-center text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            Each preview uses sample text—what you see is the same structure you
            get in the editor and in your PDF.{" "}
            <strong className="font-medium text-zinc-800 dark:text-zinc-200">
              The accent in each thumbnail becomes your default
            </strong>{" "}
            in the editor; you can change it anytime.
          </p>
        </>
      ) : (
        <>
          <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            Pick accent colors below. Layouts use live previews with sample
            content.
          </p>
          <AccentPicker />
        </>
      )}

      <div>
        <p className="mb-2 text-center text-xs font-semibold uppercase tracking-wider text-zinc-500 sm:text-left">
          Layout ({ALL_TEMPLATES.length} designs)
        </p>
      </div>

      <div className="grid max-h-[min(72vh,720px)] gap-4 overflow-y-auto pr-1 sm:grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
        {ALL_TEMPLATES.map((id) => {
          const active =
            templateId === id && (editorVisited || galleryLayoutTouched);
          const meta = TEMPLATE_META[id];
          return (
            <div
              key={id}
              className={cn(
                "group relative flex flex-col overflow-hidden rounded-2xl border bg-white transition-shadow dark:bg-zinc-950",
                active
                  ? "border-zinc-900 shadow-lg shadow-zinc-900/10 ring-2 ring-zinc-900/10 dark:border-zinc-100 dark:ring-white/10"
                  : "border-zinc-200/90 hover:border-zinc-300 hover:shadow-md dark:border-zinc-800 dark:hover:border-zinc-600"
              )}
            >
              <div className="p-2">
                <TemplateCardPreview
                  templateId={id}
                  accentId={showContinue ? undefined : accentColorId}
                />
              </div>
              <div className="flex flex-1 flex-col p-3 pt-1">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                      {meta.name}
                    </h4>
                    <p className="mt-0.5 line-clamp-2 text-[11px] text-zinc-500 dark:text-zinc-400">
                      {meta.blurb}
                    </p>
                  </div>
                  {active ? (
                    <Sparkles className="h-4 w-4 shrink-0 text-amber-500" />
                  ) : null}
                </div>
                <button
                  type="button"
                  onClick={() =>
                    showContinue ? pickLayoutFromGallery(id) : setTemplateId(id)
                  }
                  className={cn(
                    "mt-3 w-full rounded-xl py-2 text-xs font-semibold transition-colors",
                    active
                      ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900"
                      : "bg-sky-600 text-white hover:bg-sky-700"
                  )}
                >
                  {active ? "Selected" : "Use this layout"}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {showContinue ? (
        <div className="space-y-2">
          <Button
            type="button"
            className="h-12 w-full text-base font-semibold shadow-lg shadow-sky-900/20"
            disabled={!editorVisited && !galleryLayoutTouched}
            onClick={handleContinueToEditor}
          >
            Continue to editor
          </Button>
          {!editorVisited && !galleryLayoutTouched ? (
            <p className="text-center text-xs text-zinc-500 dark:text-zinc-400">
              Select a layout above to continue.
            </p>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
