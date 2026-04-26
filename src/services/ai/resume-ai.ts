"use client";

export type AiAction =
  | { type: "improve_bullet"; bullet: string; role: string }
  | { type: "generate_summary"; data: string; role: string }
  | { type: "suggest_skills"; role: string; existing: string[] };

export type AiResult =
  | { text: string }
  | { items: string[] }
  | { error: string };

export async function invokeResumeAi(action: AiAction): Promise<AiResult> {
  const res = await fetch("/api/resume-ai", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(action),
  });

  const data = (await res.json().catch(() => ({}))) as Record<
    string,
    unknown
  >;

  if (!res.ok) {
    return { error: String(data.error ?? res.statusText) };
  }
  if (data.error) return { error: String(data.error) };
  if (typeof data.text === "string") return { text: data.text };
  if (Array.isArray(data.items))
    return { items: data.items.map((x: unknown) => String(x)) };
  return { error: "Unexpected AI response" };
}
