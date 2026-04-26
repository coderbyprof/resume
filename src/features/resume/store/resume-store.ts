"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type {
  AccentId,
  Plan,
  ResumeData,
  SectionId,
  TemplateId,
} from "@/types/resume";
import {
  DEFAULT_ACCENT_ID,
  DEFAULT_RESUME_DATA,
  DEFAULT_SECTION_ORDER,
  cloneDefaultResumeData,
  coerceTemplateId,
  isTemplateId,
  mergeResumeDataFromCloud,
  normalizeSectionOrder,
} from "@/types/resume";
import { coerceAccentId } from "@/lib/resume-accent";
import { accentIdForGalleryTemplate } from "@/lib/gallery-accent";

const STORAGE_KEY = "resumefolio-state-v1";

export type BuilderPhase = "choose-template" | "edit";

export interface ResumeStoreState {
  templateId: TemplateId;
  accentColorId: AccentId;
  /** After first successful trip to the editor; gallery "Continue" stays available when re-opening layouts. */
  editorVisited: boolean;
  /** Session-only: user chose a layout on the gallery (not persisted). */
  galleryLayoutTouched: boolean;
  sectionOrder: SectionId[];
  data: ResumeData;
  plan: Plan;
  builderPhase: BuilderPhase;
  resumeSlug: string | null;
  portfolioSlug: string | null;
  resumePublic: boolean;
  portfolioPublic: boolean;
  cloudSyncedAt: string | null;
  setTemplateId: (id: TemplateId) => void;
  /** Gallery card: sets template, matching preview accent, and enables Continue for first-time users. */
  pickLayoutFromGallery: (id: TemplateId) => void;
  setAccentColorId: (id: AccentId) => void;
  setSectionOrder: (order: SectionId[]) => void;
  setData: (data: Partial<ResumeData>) => void;
  replaceData: (data: ResumeData) => void;
  setPlan: (plan: Plan) => void;
  setBuilderPhase: (phase: BuilderPhase) => void;
  completeGalleryAndEnterEditor: () => void;
  setSlugs: (resume: string | null, portfolio: string | null) => void;
  setShareFlags: (resumePublic: boolean, portfolioPublic: boolean) => void;
  setCloudSyncedAt: (iso: string | null) => void;
  reorderSections: (activeId: SectionId, overId: SectionId) => void;
  resetToSample: () => void;
}

function reorder<T>(list: T[], from: number, to: number): T[] {
  const next = [...list];
  const [removed] = next.splice(from, 1);
  next.splice(to, 0, removed);
  return next;
}

export const useResumeStore = create<ResumeStoreState>()(
  persist(
    (set, get) => ({
      templateId: "classic",
      accentColorId: DEFAULT_ACCENT_ID,
      editorVisited: false,
      galleryLayoutTouched: false,
      sectionOrder: [...DEFAULT_SECTION_ORDER],
      data: DEFAULT_RESUME_DATA,
      plan: "free",
      builderPhase: "edit",
      resumeSlug: null,
      portfolioSlug: null,
      resumePublic: false,
      portfolioPublic: false,
      cloudSyncedAt: null,
      setTemplateId: (id) => {
        if (!isTemplateId(id)) return;
        set({ templateId: id });
      },
      pickLayoutFromGallery: (id) => {
        if (!isTemplateId(id)) return;
        set({
          templateId: id,
          accentColorId: accentIdForGalleryTemplate(id),
          galleryLayoutTouched: true,
          data: cloneDefaultResumeData(),
          sectionOrder: [...DEFAULT_SECTION_ORDER],
        });
      },
      setAccentColorId: (accentColorId) => set({ accentColorId }),
      setSectionOrder: (order) => set({ sectionOrder: order }),
      setData: (partial) =>
        set((s) => ({ data: { ...s.data, ...partial } })),
      replaceData: (data) => set({ data }),
      setPlan: (plan) => set({ plan }),
      setBuilderPhase: (builderPhase) => set({ builderPhase }),
      completeGalleryAndEnterEditor: () =>
        set((s) => ({
          builderPhase: "edit",
          editorVisited: true,
          galleryLayoutTouched: false,
          accentColorId: accentIdForGalleryTemplate(s.templateId),
        })),
      setSlugs: (resumeSlug, portfolioSlug) =>
        set({ resumeSlug, portfolioSlug }),
      setShareFlags: (resumePublic, portfolioPublic) =>
        set({ resumePublic, portfolioPublic }),
      setCloudSyncedAt: (cloudSyncedAt) => set({ cloudSyncedAt }),
      reorderSections: (activeId, overId) => {
        const { sectionOrder } = get();
        const from = sectionOrder.indexOf(activeId);
        const to = sectionOrder.indexOf(overId);
        if (from < 0 || to < 0 || from === to) return;
        set({ sectionOrder: reorder(sectionOrder, from, to) });
      },
      /** Reset résumé text/sections to sample data; keeps layout; accent → gallery default for that layout. */
      resetToSample: () =>
        set((s) => ({
          data: cloneDefaultResumeData(),
          sectionOrder: [...DEFAULT_SECTION_ORDER],
          accentColorId: accentIdForGalleryTemplate(s.templateId),
          builderPhase: "edit",
          editorVisited: true,
          galleryLayoutTouched: false,
        })),
    }),
    {
      name: STORAGE_KEY,
      version: 10,
      migrate: (persisted, fromVersion) => {
        const p = persisted as Partial<ResumeStoreState>;
        let base: Record<string, unknown> = {
          ...p,
          accentColorId: coerceAccentId(p.accentColorId),
          templateId: coerceTemplateId(p.templateId),
          builderPhase:
            p.builderPhase === "choose-template" || p.builderPhase === "edit"
              ? p.builderPhase
              : "edit",
        };
        if (fromVersion < 5 && base.data && typeof base.data === "object") {
          const d = base.data as ResumeData;
          if (!d.skillLevels?.length) {
            const skills = d.skills ?? [];
            base.data = {
              ...d,
              skillLevels: skills.map((name) => ({ name, level: 4 })),
            };
          }
        }
        if (fromVersion < 6) {
          base = {
            ...base,
            editorVisited:
              typeof p.editorVisited === "boolean"
                ? p.editorVisited
                : base.builderPhase === "edit",
            galleryLayoutTouched: false,
          };
        }
        if (fromVersion < 7) {
          base = {
            ...base,
            data: base.data
              ? mergeResumeDataFromCloud(base.data as Partial<ResumeData>)
              : DEFAULT_RESUME_DATA,
            sectionOrder: normalizeSectionOrder(
              base.sectionOrder as SectionId[] | undefined
            ),
          };
        }
        if (fromVersion < 8 && base.data && typeof base.data === "object") {
          const d = { ...(base.data as Record<string, unknown>) };
          delete d.certifications;
          base.data = mergeResumeDataFromCloud(d as Partial<ResumeData>);
          base.sectionOrder = normalizeSectionOrder(
            base.sectionOrder as SectionId[] | undefined
          );
        }
        if (fromVersion < 9) {
          base = {
            ...base,
            builderPhase:
              base.builderPhase === "choose-template" ? "edit" : base.builderPhase,
          };
        }
        if (fromVersion < 10) {
          const { plan: _planFromStorage, ...rest } = base;
          base = rest;
        }
        return base as Partial<ResumeStoreState>;
      },
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
      partialize: (s) => ({
        templateId: s.templateId,
        accentColorId: s.accentColorId,
        editorVisited: s.editorVisited,
        sectionOrder: s.sectionOrder,
        data: s.data,
        builderPhase: s.builderPhase,
        resumeSlug: s.resumeSlug,
        portfolioSlug: s.portfolioSlug,
        resumePublic: s.resumePublic,
        portfolioPublic: s.portfolioPublic,
        cloudSyncedAt: s.cloudSyncedAt,
      }),
    }
  )
);
