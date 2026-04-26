export type Plan = "free" | "pro";

/** Core layouts + photo variants + skill-rating variants (35 total). */
export const ALL_TEMPLATES = [
  "classic",
  "atlas",
  "meridian",
  "horizon",
  "metro",
  "slate",
  "modern",
  "pacific",
  "forge",
  "rift",
  "lattice",
  "solstice",
  "minimal",
  "nova",
  "echo",
  "nord",
  "zenith",
  "executive",
  "summit",
  "ember",
  "apex",
  "split",
  "prism",
  "quartz",
  "vault",
  "photoColumn",
  "photoSidebar",
  "photoHero",
  "photoSerif",
  "photoSplit",
  "rateStars",
  "rateBars",
  "rateLines",
  "rateDots",
  "rateCompact",
] as const;

export type TemplateId = (typeof ALL_TEMPLATES)[number];

export function isTemplateId(s: string): s is TemplateId {
  return (ALL_TEMPLATES as readonly string[]).includes(s);
}

export function coerceTemplateId(s: string | undefined): TemplateId {
  if (s && isTemplateId(s)) return s;
  return "classic";
}

/** First 10: muted / professional. Next 10: bolder, more saturated accents. */
export const ACCENT_ORDER = [
  "charcoal",
  "taupe",
  "navy",
  "azure",
  "teal",
  "forest",
  "terracotta",
  "brick",
  "wine",
  "cadet",
  "cobalt",
  "sky",
  "cyan",
  "mint",
  "lime",
  "gold",
  "coral",
  "rose",
  "violet",
  "indigo",
] as const;

export const MUTED_ACCENT_COUNT = 10;

export type AccentId = (typeof ACCENT_ORDER)[number];

export const DEFAULT_ACCENT_ID: AccentId = "navy";

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  location: string;
  start: string;
  end: string;
  bullets: string[];
}

export interface EducationItem {
  id: string;
  school: string;
  degree: string;
  year: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  role: string;
  url: string;
  period: string;
  bullets: string[];
}

export interface LanguageItem {
  id: string;
  name: string;
  proficiency: string;
}

export interface AwardItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
}

/** Extra PDF pages after the main résumé (plain sections). */
export interface ResumeExtraPage {
  id: string;
  title: string;
  content: string;
}

export type SkillLevelItem = { name: string; level: number };

export interface ResumeData {
  fullName: string;
  headline: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  summary: string;
  targetRole: string;
  experience: ExperienceItem[];
  education: EducationItem[];
  skills: string[];
  projects: ProjectItem[];
  languages: LanguageItem[];
  awards: AwardItem[];
  additionalPages: ResumeExtraPage[];
  /** Optional headshot URL (https). Layouts with photo show initials if empty. */
  profileImageUrl?: string | null;
  /** Optional 1–5 proficiency per skill name; merged with skills for rating layouts. */
  skillLevels?: SkillLevelItem[];
}

/** Levels for rating UIs: uses skillLevels when names match, else default 4. */
export function getSkillLevelsForResume(data: ResumeData): SkillLevelItem[] {
  const map = new Map(
    (data.skillLevels ?? []).map((s) => [s.name.toLowerCase(), s.level])
  );
  return data.skills.map((name) => ({
    name,
    level: Math.min(5, Math.max(1, map.get(name.toLowerCase()) ?? 4)),
  }));
}

export type SectionId =
  | "summary"
  | "experience"
  | "education"
  | "skills"
  | "projects"
  | "languages"
  | "awards";

export const ALL_SECTION_IDS: SectionId[] = [
  "summary",
  "experience",
  "education",
  "projects",
  "languages",
  "awards",
  "skills",
];

export const DEFAULT_SECTION_ORDER: SectionId[] = [...ALL_SECTION_IDS];

/** Merge saved order with any new section ids (dedupe, preserve order). */
export function normalizeSectionOrder(order: unknown): SectionId[] {
  if (!Array.isArray(order)) return [...DEFAULT_SECTION_ORDER];
  const seen = new Set<SectionId>();
  const out: SectionId[] = [];
  for (const x of order) {
    if (
      typeof x === "string" &&
      (ALL_SECTION_IDS as readonly string[]).includes(x) &&
      !seen.has(x as SectionId)
    ) {
      seen.add(x as SectionId);
      out.push(x as SectionId);
    }
  }
  for (const id of ALL_SECTION_IDS) {
    if (!seen.has(id)) out.push(id);
  }
  return out;
}

/** All layouts available after sign-in (export is subscription-gated separately). */
export const FREE_TEMPLATES: TemplateId[] = [...ALL_TEMPLATES];

export const DEFAULT_RESUME_DATA: ResumeData = {
  fullName: "Alex Rivera",
  headline: "Senior Full-Stack Engineer",
  email: "alex@example.com",
  phone: "+1 555 0100",
  location: "San Francisco, CA",
  website: "https://alex.dev",
  summary:
    "Product-minded engineer shipping reliable systems. 8+ years building SaaS, APIs, and design systems.",
  targetRole: "Senior Software Engineer",
  experience: [
    {
      id: "exp-1",
      company: "Northwind Labs",
      role: "Staff Engineer",
      location: "Remote",
      start: "2021",
      end: "Present",
      bullets: [
        "Led migration to edge-first architecture; cut p95 latency by 38%.",
        "Mentored 6 engineers across platform and product squads.",
      ],
    },
    {
      id: "exp-2",
      company: "Acme SaaS",
      role: "Senior Engineer",
      location: "Austin, TX",
      start: "2017",
      end: "2021",
      bullets: [
        "Owned billing and subscriptions stack; revenue-impacting uptime 99.99%.",
        "Introduced feature flags and progressive rollout for enterprise releases.",
      ],
    },
  ],
  education: [
    {
      id: "edu-1",
      school: "State University",
      degree: "B.S. Computer Science",
      year: "2015",
    },
  ],
  skills: [
    "TypeScript",
    "React",
    "Next.js",
    "PostgreSQL",
    "System design",
    "Leadership",
  ],
  profileImageUrl: null,
  skillLevels: [
    { name: "TypeScript", level: 5 },
    { name: "React", level: 5 },
    { name: "Next.js", level: 4 },
    { name: "PostgreSQL", level: 4 },
    { name: "System design", level: 5 },
    { name: "Leadership", level: 4 },
  ],
  projects: [
    {
      id: "proj-1",
      name: "OpenTelemetry Dashboard",
      role: "Creator · MIT License",
      url: "https://github.com/example/otel-dash",
      period: "2023",
      bullets: [
        "Real-time service map and trace explorer used by 2k+ weekly developers.",
      ],
    },
  ],
  languages: [
    { id: "lang-1", name: "English", proficiency: "Native" },
    { id: "lang-2", name: "Spanish", proficiency: "Professional working" },
  ],
  awards: [
    {
      id: "aw-1",
      title: "Engineering Excellence",
      issuer: "Northwind Labs",
      year: "2023",
    },
  ],
  additionalPages: [],
};

/** Deep copy of built-in sample résumé (picking a layout in the gallery starts fresh). */
export function cloneDefaultResumeData(): ResumeData {
  if (typeof structuredClone === "function") {
    return structuredClone(DEFAULT_RESUME_DATA);
  }
  return JSON.parse(JSON.stringify(DEFAULT_RESUME_DATA)) as ResumeData;
}

/** Fill new fields when loading older cloud/local payloads. */
export function mergeResumeDataFromCloud(
  partial: Partial<ResumeData> | Record<string, unknown> | undefined | null
): ResumeData {
  if (!partial || typeof partial !== "object") {
    return { ...DEFAULT_RESUME_DATA };
  }
  const raw = partial as Record<string, unknown>;
  const { certifications: _removed, ...p } = raw;
  const rest = p as Partial<ResumeData>;
  return {
    ...DEFAULT_RESUME_DATA,
    ...rest,
    projects: rest.projects ?? [],
    languages: rest.languages ?? [],
    awards: rest.awards ?? [],
    additionalPages: rest.additionalPages ?? [],
  };
}

export function createId(prefix: string): string {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return `${prefix}-${crypto.randomUUID().slice(0, 8)}`;
  }
  return `${prefix}-${Math.random().toString(36).slice(2, 10)}`;
}
