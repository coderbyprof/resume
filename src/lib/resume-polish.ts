import type { Plan, TemplateId } from "@/types/resume";

/**
 * Visual polish ladder by layout family (0 = classic column … 3 = executive).
 * Variants within a family share the same polish step; Pro adds +1 refinement.
 */
export const TEMPLATE_FAMILY: Record<TemplateId, 0 | 1 | 2 | 3> = {
  classic: 0,
  atlas: 0,
  meridian: 0,
  horizon: 0,
  metro: 0,
  slate: 0,
  quartz: 0,
  vault: 0,
  modern: 1,
  pacific: 1,
  forge: 1,
  rift: 1,
  lattice: 1,
  solstice: 1,
  split: 1,
  prism: 1,
  minimal: 2,
  nova: 2,
  echo: 2,
  nord: 2,
  zenith: 2,
  executive: 3,
  summit: 3,
  ember: 3,
  apex: 3,
  photoColumn: 0,
  photoSidebar: 1,
  photoHero: 2,
  photoSerif: 2,
  photoSplit: 1,
  rateStars: 0,
  rateBars: 0,
  rateLines: 0,
  rateDots: 0,
  rateCompact: 0,
};

/**
 * 0 = classic-family + free … 7 = executive-family + pro.
 * Even = free for that family, odd = pro.
 */
export function getResumePolishLevel(
  templateId: TemplateId,
  plan: Plan
): number {
  const family = TEMPLATE_FAMILY[templateId] ?? 0;
  return family * 2 + (plan === "pro" ? 1 : 0);
}

/** Pro half-step for the current template family (finer typography, spacing). */
export function isProPolishStep(polishLevel: number): boolean {
  return polishLevel % 2 === 1;
}
