"use client";

import {
  Award,
  Briefcase,
  FolderKanban,
  GraduationCap,
  Hash,
  Languages,
  LayoutTemplate,
  ListOrdered,
  Plus,
  Sparkles,
  Trash2,
  UserCircle,
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useResumeStore } from "@/features/resume/store/resume-store";
import { createId, getSkillLevelsForResume } from "@/types/resume";
import type { SkillLevelItem } from "@/types/resume";
import { SectionSortableList } from "./section-sortable";
import { AccentPicker } from "./template-picker";
import { TEMPLATE_META } from "@/lib/template-meta";
import { GenerateSummaryButton } from "@/features/ai/components/generate-summary-button";
import { SuggestSkillsButton } from "@/features/ai/components/suggest-skills-button";
import { ImproveBulletButton } from "@/features/ai/components/improve-bullet-button";

export function ResumeEditor() {
  const data = useResumeStore((s) => s.data);
  const setData = useResumeStore((s) => s.setData);
  const templateId = useResumeStore((s) => s.templateId);

  return (
    <div className="space-y-6 pb-24">
      <Card className="overflow-hidden rounded-2xl border-zinc-200/90 shadow-md ring-1 ring-zinc-900/[0.04] dark:border-zinc-800 dark:ring-white/[0.06]">
        <div className="flex items-center gap-2.5 border-b border-zinc-100 bg-gradient-to-r from-sky-500/[0.08] via-white to-transparent px-5 py-3.5 dark:border-zinc-800 dark:from-sky-500/10 dark:via-zinc-950 dark:to-transparent">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-600 text-white shadow-sm">
            <LayoutTemplate className="h-4 w-4" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-medium uppercase tracking-wide text-sky-700 dark:text-sky-400">
              Look & feel
            </p>
            <p className="truncate text-sm font-semibold text-zinc-900 dark:text-zinc-50">
              {TEMPLATE_META[templateId].name} — {TEMPLATE_META[templateId].blurb}
            </p>
          </div>
        </div>
        <div className="space-y-4 p-5">
          <Link
            href="/layouts"
            className={cn(
              "inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-zinc-200 bg-white text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
            )}
          >
            Browse all 35 layouts
          </Link>
          <p className="text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
            Accent applies to the live preview and PDF. Your layout’s gallery
            thumbnail color is selected by default; adjust below anytime.
          </p>
          <AccentPicker />
        </div>
      </Card>

      <Card className="overflow-hidden rounded-2xl border-zinc-200/90 shadow-md ring-1 ring-zinc-900/[0.04] dark:border-zinc-800 dark:ring-white/[0.06]">
        <div className="flex items-center gap-2.5 border-b border-zinc-100 bg-gradient-to-r from-violet-500/[0.07] via-white to-transparent px-5 py-3.5 dark:border-zinc-800 dark:from-violet-500/10 dark:via-zinc-950 dark:to-transparent">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-600 text-white shadow-sm">
            <ListOrdered className="h-4 w-4" />
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-violet-700 dark:text-violet-400">
              Structure
            </p>
            <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
              Section order
            </p>
          </div>
        </div>
        <div className="p-5">
          <p className="mb-4 text-sm text-zinc-500 dark:text-zinc-400">
            Drag to reorder sections in the preview and exported PDF.
          </p>
          <SectionSortableList />
        </div>
      </Card>

      <Card className="space-y-4 overflow-hidden rounded-2xl border-zinc-200/90 p-5 shadow-md ring-1 ring-zinc-900/[0.04] dark:border-zinc-800 dark:ring-white/[0.06]">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-800 text-white shadow-sm dark:bg-zinc-700">
            <UserCircle className="h-4 w-4" />
          </div>
          <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
            Contact & headline
          </h3>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Label htmlFor="fullName">Full name</Label>
            <Input
              id="fullName"
              value={data.fullName}
              onChange={(e) => setData({ fullName: e.target.value })}
            />
          </div>
          <div className="sm:col-span-2">
            <Label htmlFor="headline">Headline</Label>
            <Input
              id="headline"
              value={data.headline}
              onChange={(e) => setData({ headline: e.target.value })}
            />
          </div>
          <div>
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={data.email}
              onChange={(e) => setData({ email: e.target.value })}
            />
          </div>
          <div>
            <Label htmlFor="phone">Phone</Label>
            <Input
              id="phone"
              value={data.phone}
              onChange={(e) => setData({ phone: e.target.value })}
            />
          </div>
          <div>
            <Label htmlFor="location">Location</Label>
            <Input
              id="location"
              value={data.location}
              onChange={(e) => setData({ location: e.target.value })}
            />
          </div>
          <div>
            <Label htmlFor="website">Website</Label>
            <Input
              id="website"
              value={data.website}
              onChange={(e) => setData({ website: e.target.value })}
            />
          </div>
          <div className="sm:col-span-2">
            <Label htmlFor="profileImageUrl">Profile photo URL (optional)</Label>
            <Input
              id="profileImageUrl"
              value={data.profileImageUrl ?? ""}
              onChange={(e) =>
                setData({
                  profileImageUrl: e.target.value.trim() || null,
                })
              }
              placeholder="https://…"
            />
            <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
              Shown on photo layouts; otherwise initials on a colored circle.
            </p>
          </div>
          <div className="sm:col-span-2">
            <Label htmlFor="targetRole">Target role (for AI)</Label>
            <Input
              id="targetRole"
              value={data.targetRole}
              onChange={(e) => setData({ targetRole: e.target.value })}
              placeholder="e.g. Staff Backend Engineer"
            />
          </div>
        </div>
      </Card>

      <Card className="space-y-3 overflow-hidden rounded-2xl border-zinc-200/90 p-5 shadow-md ring-1 ring-zinc-900/[0.04] dark:border-zinc-800 dark:ring-white/[0.06]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-amber-500" />
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
              Summary
            </h3>
          </div>
          <GenerateSummaryButton />
        </div>
        <Textarea
          value={data.summary}
          onChange={(e) => setData({ summary: e.target.value })}
          rows={5}
        />
      </Card>

      <Card className="space-y-4 overflow-hidden rounded-2xl border-zinc-200/90 p-5 shadow-md ring-1 ring-zinc-900/[0.04] dark:border-zinc-800 dark:ring-white/[0.06]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Briefcase className="h-4 w-4 text-sky-600" />
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
              Experience
            </h3>
          </div>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() =>
              setData({
                experience: [
                  ...data.experience,
                  {
                    id: createId("exp"),
                    company: "",
                    role: "",
                    location: "",
                    start: "",
                    end: "",
                    bullets: [""],
                  },
                ],
              })
            }
          >
            <Plus className="h-4 w-4" />
            Add role
          </Button>
        </div>
        <div className="space-y-6">
          {data.experience.map((exp, ei) => (
            <div
              key={exp.id}
              className="rounded-lg border border-zinc-200 p-3 dark:border-zinc-800"
            >
              <div className="mb-3 flex justify-end">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="text-red-600"
                  onClick={() =>
                    setData({
                      experience: data.experience.filter((x) => x.id !== exp.id),
                    })
                  }
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <Label>Role</Label>
                  <Input
                    value={exp.role}
                    onChange={(e) => {
                      const next = [...data.experience];
                      next[ei] = { ...exp, role: e.target.value };
                      setData({ experience: next });
                    }}
                  />
                </div>
                <div>
                  <Label>Company</Label>
                  <Input
                    value={exp.company}
                    onChange={(e) => {
                      const next = [...data.experience];
                      next[ei] = { ...exp, company: e.target.value };
                      setData({ experience: next });
                    }}
                  />
                </div>
                <div>
                  <Label>Location</Label>
                  <Input
                    value={exp.location}
                    onChange={(e) => {
                      const next = [...data.experience];
                      next[ei] = { ...exp, location: e.target.value };
                      setData({ experience: next });
                    }}
                  />
                </div>
                <div>
                  <Label>Start</Label>
                  <Input
                    value={exp.start}
                    onChange={(e) => {
                      const next = [...data.experience];
                      next[ei] = { ...exp, start: e.target.value };
                      setData({ experience: next });
                    }}
                  />
                </div>
                <div>
                  <Label>End</Label>
                  <Input
                    value={exp.end}
                    onChange={(e) => {
                      const next = [...data.experience];
                      next[ei] = { ...exp, end: e.target.value };
                      setData({ experience: next });
                    }}
                  />
                </div>
              </div>
              <div className="mt-3 space-y-2">
                <Label>Bullet points</Label>
                {exp.bullets.map((b, bi) => (
                  <div key={bi} className="flex gap-2">
                    <Textarea
                      className="min-h-[72px] flex-1"
                      value={b}
                      onChange={(e) => {
                        const next = [...data.experience];
                        const bullets = [...next[ei].bullets];
                        bullets[bi] = e.target.value;
                        next[ei] = { ...next[ei], bullets };
                        setData({ experience: next });
                      }}
                    />
                    <div className="flex shrink-0 flex-col gap-2">
                      <ImproveBulletButton
                        value={b}
                        onApplied={(text) => {
                          const next = [...data.experience];
                          const bullets = [...next[ei].bullets];
                          bullets[bi] = text;
                          next[ei] = { ...next[ei], bullets };
                          setData({ experience: next });
                        }}
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="h-7 text-xs"
                        onClick={() => {
                          const next = [...data.experience];
                          const bullets = next[ei].bullets.filter((_, i) => i !== bi);
                          next[ei] = { ...next[ei], bullets };
                          setData({ experience: next });
                        }}
                      >
                        Remove
                      </Button>
                    </div>
                  </div>
                ))}
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    const next = [...data.experience];
                    next[ei] = { ...next[ei], bullets: [...next[ei].bullets, ""] };
                    setData({ experience: next });
                  }}
                >
                  Add bullet
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card className="space-y-4 overflow-hidden rounded-2xl border-zinc-200/90 p-5 shadow-md ring-1 ring-zinc-900/[0.04] dark:border-zinc-800 dark:ring-white/[0.06]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-4 w-4 text-emerald-600" />
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
              Education
            </h3>
          </div>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() =>
              setData({
                education: [
                  ...data.education,
                  {
                    id: createId("edu"),
                    school: "",
                    degree: "",
                    year: "",
                  },
                ],
              })
            }
          >
            <Plus className="h-4 w-4" />
            Add
          </Button>
        </div>
        {data.education.map((ed, i) => (
          <div
            key={ed.id}
            className="grid gap-3 rounded-lg border border-zinc-200 p-3 sm:grid-cols-3 dark:border-zinc-800"
          >
            <div className="sm:col-span-3 flex justify-end">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="text-red-600"
                onClick={() =>
                  setData({
                    education: data.education.filter((x) => x.id !== ed.id),
                  })
                }
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
            <div className="sm:col-span-3">
              <Label>School</Label>
              <Input
                value={ed.school}
                onChange={(e) => {
                  const next = [...data.education];
                  next[i] = { ...ed, school: e.target.value };
                  setData({ education: next });
                }}
              />
            </div>
            <div className="sm:col-span-2">
              <Label>Degree</Label>
              <Input
                value={ed.degree}
                onChange={(e) => {
                  const next = [...data.education];
                  next[i] = { ...ed, degree: e.target.value };
                  setData({ education: next });
                }}
              />
            </div>
            <div>
              <Label>Year</Label>
              <Input
                value={ed.year}
                onChange={(e) => {
                  const next = [...data.education];
                  next[i] = { ...ed, year: e.target.value };
                  setData({ education: next });
                }}
              />
            </div>
          </div>
        ))}
      </Card>

      <Card className="space-y-4 overflow-hidden rounded-2xl border-zinc-200/90 p-5 shadow-md ring-1 ring-zinc-900/[0.04] dark:border-zinc-800 dark:ring-white/[0.06]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FolderKanban className="h-4 w-4 text-amber-600" />
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
              Projects
            </h3>
          </div>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() =>
              setData({
                projects: [
                  ...(data.projects ?? []),
                  {
                    id: createId("proj"),
                    name: "",
                    role: "",
                    url: "",
                    period: "",
                    bullets: [""],
                  },
                ],
              })
            }
          >
            <Plus className="h-4 w-4" />
            Add
          </Button>
        </div>
        <p className="text-xs text-zinc-500 dark:text-zinc-400">
          Shown when this section is included in order and at least one project
          exists. Empty projects are hidden on the résumé.
        </p>
        {(data.projects ?? []).map((proj, pi) => (
          <div
            key={proj.id}
            className="space-y-3 rounded-lg border border-zinc-200 p-3 dark:border-zinc-800"
          >
            <div className="flex justify-end">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="text-red-600"
                onClick={() =>
                  setData({
                    projects: (data.projects ?? []).filter(
                      (x) => x.id !== proj.id
                    ),
                  })
                }
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <Label>Project name</Label>
                <Input
                  value={proj.name}
                  onChange={(e) => {
                    const next = [...(data.projects ?? [])];
                    next[pi] = { ...proj, name: e.target.value };
                    setData({ projects: next });
                  }}
                />
              </div>
              <div>
                <Label>Your role / stack</Label>
                <Input
                  value={proj.role}
                  onChange={(e) => {
                    const next = [...(data.projects ?? [])];
                    next[pi] = { ...proj, role: e.target.value };
                    setData({ projects: next });
                  }}
                />
              </div>
              <div>
                <Label>Period</Label>
                <Input
                  value={proj.period}
                  onChange={(e) => {
                    const next = [...(data.projects ?? [])];
                    next[pi] = { ...proj, period: e.target.value };
                    setData({ projects: next });
                  }}
                  placeholder="2023"
                />
              </div>
              <div className="sm:col-span-2">
                <Label>Link (optional)</Label>
                <Input
                  value={proj.url}
                  onChange={(e) => {
                    const next = [...(data.projects ?? [])];
                    next[pi] = { ...proj, url: e.target.value };
                    setData({ projects: next });
                  }}
                  placeholder="https://…"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Highlights</Label>
              {proj.bullets.map((b, bi) => (
                <div key={bi} className="flex gap-2">
                  <Input
                    value={b}
                    onChange={(e) => {
                      const next = [...(data.projects ?? [])];
                      const bullets = [...next[pi].bullets];
                      bullets[bi] = e.target.value;
                      next[pi] = { ...next[pi], bullets };
                      setData({ projects: next });
                    }}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="shrink-0 text-red-600"
                    onClick={() => {
                      const next = [...(data.projects ?? [])];
                      next[pi] = {
                        ...next[pi],
                        bullets: next[pi].bullets.filter((_, i) => i !== bi),
                      };
                      setData({ projects: next });
                    }}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => {
                  const next = [...(data.projects ?? [])];
                  next[pi] = {
                    ...next[pi],
                    bullets: [...next[pi].bullets, ""],
                  };
                  setData({ projects: next });
                }}
              >
                Add bullet
              </Button>
            </div>
          </div>
        ))}
      </Card>

      <Card className="space-y-4 overflow-hidden rounded-2xl border-zinc-200/90 p-5 shadow-md ring-1 ring-zinc-900/[0.04] dark:border-zinc-800 dark:ring-white/[0.06]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Languages className="h-4 w-4 text-indigo-600" />
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
              Languages
            </h3>
          </div>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() =>
              setData({
                languages: [
                  ...(data.languages ?? []),
                  {
                    id: createId("lang"),
                    name: "",
                    proficiency: "",
                  },
                ],
              })
            }
          >
            <Plus className="h-4 w-4" />
            Add
          </Button>
        </div>
        {(data.languages ?? []).map((lang, i) => (
          <div
            key={lang.id}
            className="flex flex-wrap items-end gap-3 rounded-lg border border-zinc-200 p-3 dark:border-zinc-800"
          >
            <div className="min-w-0 flex-1">
              <Label>Language</Label>
              <Input
                value={lang.name}
                onChange={(e) => {
                  const next = [...(data.languages ?? [])];
                  next[i] = { ...lang, name: e.target.value };
                  setData({ languages: next });
                }}
              />
            </div>
            <div className="min-w-0 flex-1">
              <Label>Proficiency</Label>
              <Input
                value={lang.proficiency}
                onChange={(e) => {
                  const next = [...(data.languages ?? [])];
                  next[i] = { ...lang, proficiency: e.target.value };
                  setData({ languages: next });
                }}
                placeholder="e.g. Native, B2"
              />
            </div>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="text-red-600"
              onClick={() =>
                setData({
                  languages: (data.languages ?? []).filter(
                    (x) => x.id !== lang.id
                  ),
                })
              }
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        ))}
      </Card>

      <Card className="space-y-4 overflow-hidden rounded-2xl border-zinc-200/90 p-5 shadow-md ring-1 ring-zinc-900/[0.04] dark:border-zinc-800 dark:ring-white/[0.06]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Award className="h-4 w-4 text-rose-600" />
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
              Awards & honors
            </h3>
          </div>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() =>
              setData({
                awards: [
                  ...(data.awards ?? []),
                  {
                    id: createId("award"),
                    title: "",
                    issuer: "",
                    year: "",
                  },
                ],
              })
            }
          >
            <Plus className="h-4 w-4" />
            Add
          </Button>
        </div>
        {(data.awards ?? []).map((a, i) => (
          <div
            key={a.id}
            className="grid gap-3 rounded-lg border border-zinc-200 p-3 sm:grid-cols-3 dark:border-zinc-800"
          >
            <div className="sm:col-span-3 flex justify-end">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="text-red-600"
                onClick={() =>
                  setData({
                    awards: (data.awards ?? []).filter((x) => x.id !== a.id),
                  })
                }
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
            <div className="sm:col-span-3">
              <Label>Title</Label>
              <Input
                value={a.title}
                onChange={(e) => {
                  const next = [...(data.awards ?? [])];
                  next[i] = { ...a, title: e.target.value };
                  setData({ awards: next });
                }}
              />
            </div>
            <div className="sm:col-span-2">
              <Label>Issuer / organization</Label>
              <Input
                value={a.issuer}
                onChange={(e) => {
                  const next = [...(data.awards ?? [])];
                  next[i] = { ...a, issuer: e.target.value };
                  setData({ awards: next });
                }}
              />
            </div>
            <div>
              <Label>Year</Label>
              <Input
                value={a.year}
                onChange={(e) => {
                  const next = [...(data.awards ?? [])];
                  next[i] = { ...a, year: e.target.value };
                  setData({ awards: next });
                }}
              />
            </div>
          </div>
        ))}
      </Card>

      <Card className="space-y-4 overflow-hidden rounded-2xl border-zinc-200/90 p-5 shadow-md ring-1 ring-zinc-900/[0.04] dark:border-zinc-800 dark:ring-white/[0.06]">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
              Extra PDF pages
            </h3>
            <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
              Add continuation pages (cover letter, portfolio highlights, etc.).
              Each page becomes its own sheet in the downloaded PDF.
            </p>
          </div>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            className="shrink-0"
            onClick={() =>
              setData({
                additionalPages: [
                  ...(data.additionalPages ?? []),
                  {
                    id: createId("page"),
                    title: "Additional page",
                    content: "",
                  },
                ],
              })
            }
          >
            <Plus className="h-4 w-4" />
            Add page
          </Button>
        </div>
        {(data.additionalPages ?? []).map((pg, i) => (
          <div
            key={pg.id}
            className="space-y-3 rounded-lg border border-zinc-200 p-3 dark:border-zinc-800"
          >
            <div className="flex justify-end">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="text-red-600"
                onClick={() =>
                  setData({
                    additionalPages: (data.additionalPages ?? []).filter(
                      (_, idx) => idx !== i
                    ),
                  })
                }
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
            <div>
              <Label>Page title</Label>
              <Input
                value={pg.title}
                onChange={(e) => {
                  const next = [...(data.additionalPages ?? [])];
                  next[i] = { ...pg, title: e.target.value };
                  setData({ additionalPages: next });
                }}
              />
            </div>
            <div>
              <Label>Content</Label>
              <Textarea
                value={pg.content}
                onChange={(e) => {
                  const next = [...(data.additionalPages ?? [])];
                  next[i] = { ...pg, content: e.target.value };
                  setData({ additionalPages: next });
                }}
                rows={8}
                placeholder="Plain text; line breaks are preserved."
              />
            </div>
          </div>
        ))}
      </Card>

      <Card className="space-y-3 overflow-hidden rounded-2xl border-zinc-200/90 p-5 shadow-md ring-1 ring-zinc-900/[0.04] dark:border-zinc-800 dark:ring-white/[0.06]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Hash className="h-4 w-4 text-violet-500" />
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
              Skills
            </h3>
          </div>
          <SuggestSkillsButton />
        </div>
        <Textarea
          value={data.skills.join(", ")}
          onChange={(e) => {
            const skills = e.target.value
              .split(",")
              .map((s) => s.trim())
              .filter(Boolean);
            const prevMap = new Map(
              (data.skillLevels ?? []).map((s) => [
                s.name.toLowerCase(),
                s.level,
              ])
            );
            const skillLevels: SkillLevelItem[] = skills.map((name) => ({
              name,
              level: Math.min(
                5,
                Math.max(1, prevMap.get(name.toLowerCase()) ?? 4)
              ),
            }));
            setData({ skills, skillLevels });
          }}
          placeholder="Comma-separated"
          rows={3}
        />
        <p className="text-xs text-zinc-500 dark:text-zinc-400">
          Proficiency (1–5) appears on skill-rating layouts (stars, bars, lines,
          dots, chips).
        </p>
        <div className="space-y-2 rounded-lg border border-zinc-200 p-3 dark:border-zinc-800">
          {getSkillLevelsForResume(data).map(({ name, level }) => (
            <div
              key={name}
              className="flex flex-wrap items-center gap-2 sm:gap-3"
            >
              <span className="min-w-[8rem] flex-1 text-sm font-medium text-zinc-800 dark:text-zinc-200">
                {name}
              </span>
              <select
                className="h-9 rounded-md border border-zinc-200 bg-white px-2 text-sm dark:border-zinc-700 dark:bg-zinc-950"
                value={level}
                onChange={(e) => {
                  const v = Number(e.target.value);
                  const next = [...(data.skillLevels ?? [])];
                  const ix = next.findIndex(
                    (x) => x.name.toLowerCase() === name.toLowerCase()
                  );
                  if (ix >= 0) next[ix] = { ...next[ix], level: v };
                  else next.push({ name, level: v });
                  setData({ skillLevels: next });
                }}
              >
                {[1, 2, 3, 4, 5].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
