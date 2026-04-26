import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

type Body =
  | { type: "improve_bullet"; bullet: string; role: string }
  | { type: "generate_summary"; data: string; role: string }
  | { type: "suggest_skills"; role: string; existing: string[] };

async function chat(
  apiKey: string,
  model: string,
  system: string,
  user: string
): Promise<string> {
  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model,
      temperature: 0.4,
      messages: [
        { role: "system", content: system },
        { role: "user", content: user },
      ],
    }),
  });
  if (!res.ok) {
    const err = await res.text();
    throw new Error(err || res.statusText);
  }
  const json = (await res.json()) as {
    choices?: { message?: { content?: string } }[];
  };
  const text = json.choices?.[0]?.message?.content?.trim();
  if (!text) throw new Error("Empty completion");
  return text;
}

export async function POST(req: Request) {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "Server misconfigured" },
      { status: 500 }
    );
  }

  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const model = process.env.OPENAI_MODEL ?? "gpt-4o-mini";

  try {
    if (body.type === "improve_bullet") {
      const text = await chat(
        apiKey,
        model,
        `You rewrite resume bullets to be concise, metric-driven, and ATS-friendly. Target role: ${body.role}. Return only the improved bullet, no quotes.`,
        `Bullet: ${body.bullet}`
      );
      return NextResponse.json({ text });
    }

    if (body.type === "generate_summary") {
      const text = await chat(
        apiKey,
        model,
        `Write a 3-4 sentence professional summary for a resume. Role focus: ${body.role}. Use only facts implied by the JSON; do not invent employers or degrees.`,
        `Profile JSON: ${body.data}`
      );
      return NextResponse.json({ text });
    }

    if (body.type === "suggest_skills") {
      const raw = await chat(
        apiKey,
        model,
        `Suggest 8-12 concise skills for: ${body.role}. Avoid duplicates of: ${body.existing.join(", ")}. Return comma-separated list only.`,
        "skills"
      );
      const items = raw
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
        .slice(0, 12);
      return NextResponse.json({ items });
    }

    return NextResponse.json({ error: "Unknown action" }, { status: 400 });
  } catch (e) {
    const message = e instanceof Error ? e.message : "AI error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
