"use client";

import { useState } from "react";
import { useAuth } from "@clerk/nextjs";
import { Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";
import { invokeResumeAi } from "@/services/ai/resume-ai";
import { useResumeStore } from "@/features/resume/store/resume-store";
import type { SkillLevelItem } from "@/types/resume";

export function SuggestSkillsButton() {
  const { isSignedIn } = useAuth();
  const data = useResumeStore((s) => s.data);
  const setData = useResumeStore((s) => s.setData);
  const plan = useResumeStore((s) => s.plan);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const onClick = async () => {
    setErr(null);
    if (!isSignedIn) {
      setErr("Sign in to use AI.");
      return;
    }
    if (plan !== "pro") {
      setErr("Upgrade for role-based suggestions.");
      return;
    }
    setLoading(true);
    try {
      const res = await invokeResumeAi({
        type: "suggest_skills",
        role: data.targetRole,
        existing: data.skills,
      });
      if ("error" in res && res.error) setErr(res.error);
      else if ("items" in res && res.items?.length) {
        const merged = [...new Set([...data.skills, ...res.items])];
        const skills = merged.slice(0, 24);
        const prevMap = new Map(
          (data.skillLevels ?? []).map((s) => [s.name.toLowerCase(), s.level])
        );
        const skillLevels: SkillLevelItem[] = skills.map((name) => ({
          name,
          level: Math.min(
            5,
            Math.max(1, prevMap.get(name.toLowerCase()) ?? 4)
          ),
        }));
        setData({ skills, skillLevels });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-1">
      <Button
        type="button"
        variant="ghost"
        size="sm"
        className="w-fit"
        onClick={onClick}
        disabled={loading}
      >
        <Lightbulb className="h-3.5 w-3.5" />
        {loading ? "Suggesting…" : `Suggest for ${data.targetRole || "role"}`}
      </Button>
      {err ? <p className="text-xs text-red-600">{err}</p> : null}
    </div>
  );
}
