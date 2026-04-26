"use client";

import { useState } from "react";
import { useAuth } from "@clerk/nextjs";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { invokeResumeAi } from "@/services/ai/resume-ai";
import { useResumeStore } from "@/features/resume/store/resume-store";

export function ImproveBulletButton({
  value,
  onApplied,
}: {
  value: string;
  onApplied: (next: string) => void;
}) {
  const { isSignedIn } = useAuth();
  const targetRole = useResumeStore((s) => s.data.targetRole);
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
      setErr("Upgrade to Pro for AI rewrites.");
      return;
    }
    if (!value.trim()) return;
    setLoading(true);
    try {
      const res = await invokeResumeAi({
        type: "improve_bullet",
        bullet: value,
        role: targetRole,
      });
      if ("error" in res && res.error) setErr(res.error);
      else if ("text" in res) onApplied(res.text);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-end gap-1">
      <Button
        type="button"
        variant="ghost"
        size="sm"
        className="h-7 text-xs"
        onClick={onClick}
        disabled={loading}
      >
        <Sparkles className="h-3.5 w-3.5" />
        {loading ? "Improving…" : "Improve"}
      </Button>
      {err ? <p className="text-xs text-red-600">{err}</p> : null}
    </div>
  );
}
