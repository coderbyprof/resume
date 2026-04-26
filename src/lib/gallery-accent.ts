import {
  ACCENT_ORDER,
  ALL_TEMPLATES,
  type AccentId,
  type TemplateId,
} from "@/types/resume";

/** Same accent as the layout card preview when no global accent is forced. */
export function accentIdForGalleryTemplate(templateId: TemplateId): AccentId {
  const idx = ALL_TEMPLATES.indexOf(templateId);
  return ACCENT_ORDER[Math.max(0, idx) % ACCENT_ORDER.length];
}
