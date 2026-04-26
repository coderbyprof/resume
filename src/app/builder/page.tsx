import type { Metadata } from "next";
import { ResumeBuilderShell } from "@/features/resume/components/resume-builder-shell";

export const metadata: Metadata = {
  title: "Builder",
};

export default function BuilderPage() {
  return (
    <div className="flex h-dvh min-h-0 flex-col overflow-hidden">
      <ResumeBuilderShell />
    </div>
  );
}
