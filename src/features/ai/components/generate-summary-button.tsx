"use client";

import { useState } from "react";
import { useAuth } from "@clerk/nextjs";
import { Wand2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { invokeResumeAi } from "@/services/ai/resume-ai";
import { useResumeStore } from "@/features/resume/store/resume-store";

export function GenerateSummaryButton() {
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
      setErr("Upgrade to Pro for AI summary.");
      return;
    }
    setLoading(true);
    try {
      const payload = JSON.stringify({
        headline: data.headline,
        experience: data.experience,
        education: data.education,
        skills: data.skills,
        targetRole: data.targetRole,
      });
      const res = await invokeResumeAi({
        type: "generate_summary",
        data: payload,
        role: data.targetRole,
      });
      if ("error" in res && res.error) setErr(res.error);
      else if ("text" in res) setData({ summary: res.text });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-1">
      <Button
        type="button"
        variant="secondary"
        size="sm"
        className="w-fit"
        onClick={onClick}
        disabled={loading}
      >
        <Wand2 className="h-3.5 w-3.5" />
        {loading ? "Generating…" : "Generate summary"}
      </Button>
      {err ? <p className="text-xs text-red-600">{err}</p> : null}
    </div>
  );
}
