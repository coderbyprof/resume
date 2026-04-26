const key = () => `resumefolio-export-${new Date().toISOString().slice(0, 7)}`;

export function getLocalExportCount(): number {
  if (typeof window === "undefined") return 0;
  const raw = window.localStorage.getItem(key());
  return raw ? Math.max(0, parseInt(raw, 10) || 0) : 0;
}

export function bumpLocalExportCount(): number {
  if (typeof window === "undefined") return 0;
  const k = key();
  const next = getLocalExportCount() + 1;
  window.localStorage.setItem(k, String(next));
  return next;
}

export function canLocalExportFreeTier(max = 3): boolean {
  return getLocalExportCount() < max;
}
