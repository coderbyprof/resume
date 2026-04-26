import type { AccentId } from "@/types/resume";
import { ACCENT_ORDER, DEFAULT_ACCENT_ID } from "@/types/resume";

export type ResumeAccentTokens = {
  primary: string;
  strong: string;
  muted: string;
  border: string;
  surface: string;
  sidebar: string;
};

const PALETTE: Record<AccentId, ResumeAccentTokens> = {
  charcoal: {
    primary: "#2c2f36",
    strong: "#1a1d22",
    muted: "#6b7078",
    border: "#d8d9dc",
    surface: "#f2f3f4",
    sidebar: "#23262b",
  },
  taupe: {
    primary: "#6b5f52",
    strong: "#4a423a",
    muted: "#8a7f74",
    border: "#ddd8d2",
    surface: "#f5f2ef",
    sidebar: "#52483f",
  },
  navy: {
    primary: "#1e3348",
    strong: "#152738",
    muted: "#5a6b7d",
    border: "#c9d2dc",
    surface: "#f0f3f7",
    sidebar: "#182a3c",
  },
  azure: {
    primary: "#3d5a80",
    strong: "#2c4666",
    muted: "#5f7390",
    border: "#c5d2e3",
    surface: "#f0f4fa",
    sidebar: "#324d6e",
  },
  teal: {
    primary: "#2a5f5d",
    strong: "#1f4846",
    muted: "#558582",
    border: "#c2d9d7",
    surface: "#f0f6f5",
    sidebar: "#23504e",
  },
  forest: {
    primary: "#2a4a3c",
    strong: "#1f362c",
    muted: "#5a7568",
    border: "#c5d4cc",
    surface: "#f1f5f3",
    sidebar: "#243d32",
  },
  terracotta: {
    primary: "#8f5640",
    strong: "#6d4232",
    muted: "#a17868",
    border: "#e5cfc4",
    surface: "#faf6f3",
    sidebar: "#744536",
  },
  brick: {
    primary: "#8a3f3f",
    strong: "#6a3030",
    muted: "#9e6a6a",
    border: "#e4c9c9",
    surface: "#faf4f4",
    sidebar: "#6f3434",
  },
  wine: {
    primary: "#5c3848",
    strong: "#3d2630",
    muted: "#856f78",
    border: "#dccfd4",
    surface: "#f8f4f6",
    sidebar: "#4a2e3a",
  },
  cadet: {
    primary: "#4f5f78",
    strong: "#3a475c",
    muted: "#6f7d94",
    border: "#cdd4df",
    surface: "#f2f4f8",
    sidebar: "#425266",
  },
  cobalt: {
    primary: "#2563eb",
    strong: "#1d4ed8",
    muted: "#3b82f6",
    border: "#bfdbfe",
    surface: "#eff6ff",
    sidebar: "#1e40af",
  },
  sky: {
    primary: "#0284c7",
    strong: "#0369a1",
    muted: "#0ea5e9",
    border: "#7dd3fc",
    surface: "#f0f9ff",
    sidebar: "#075985",
  },
  cyan: {
    primary: "#0891b2",
    strong: "#0e7490",
    muted: "#06b6d4",
    border: "#a5f3fc",
    surface: "#ecfeff",
    sidebar: "#155e75",
  },
  mint: {
    primary: "#059669",
    strong: "#047857",
    muted: "#10b981",
    border: "#a7f3d0",
    surface: "#ecfdf5",
    sidebar: "#065f46",
  },
  lime: {
    primary: "#65a30d",
    strong: "#4d7c0f",
    muted: "#84cc16",
    border: "#d9f99d",
    surface: "#f7fee7",
    sidebar: "#3f6212",
  },
  gold: {
    primary: "#ca8a04",
    strong: "#a16207",
    muted: "#eab308",
    border: "#fde68a",
    surface: "#fffbeb",
    sidebar: "#92400e",
  },
  coral: {
    primary: "#ea580c",
    strong: "#c2410c",
    muted: "#f97316",
    border: "#fed7aa",
    surface: "#fff7ed",
    sidebar: "#9a3412",
  },
  rose: {
    primary: "#e11d48",
    strong: "#be123c",
    muted: "#f43f5e",
    border: "#fecdd3",
    surface: "#fff1f2",
    sidebar: "#9f1239",
  },
  violet: {
    primary: "#7c3aed",
    strong: "#6d28d9",
    muted: "#8b5cf6",
    border: "#ddd6fe",
    surface: "#f5f3ff",
    sidebar: "#5b21b6",
  },
  indigo: {
    primary: "#4f46e5",
    strong: "#4338ca",
    muted: "#6366f1",
    border: "#c7d2fe",
    surface: "#eef2ff",
    sidebar: "#3730a3",
  },
};

/** Map legacy / removed ids so saved payloads still resolve. */
const LEGACY_ACCENT: Record<string, AccentId> = {
  ink: "charcoal",
  blue: "azure",
  cyan: "teal",
  green: "forest",
  lime: "forest",
  amber: "gold",
  orange: "coral",
  pine: "teal",
  steel: "cadet",
  slate: "cadet",
  cocoa: "taupe",
  aubergine: "wine",
  olive: "forest",
};

export function isAccentId(v: string): v is AccentId {
  return (ACCENT_ORDER as readonly string[]).includes(v);
}

export function coerceAccentId(id: string | undefined): AccentId {
  if (!id) return DEFAULT_ACCENT_ID;
  if (isAccentId(id)) return id;
  const migrated = LEGACY_ACCENT[id];
  if (migrated) return migrated;
  return DEFAULT_ACCENT_ID;
}

export function getAccentTokens(id: string | undefined): ResumeAccentTokens {
  return PALETTE[coerceAccentId(id)];
}
