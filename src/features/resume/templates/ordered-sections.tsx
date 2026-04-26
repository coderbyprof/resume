import type { ReactNode } from "react";
import type { ResumeData, SectionId } from "@/types/resume";
import { getSkillLevelsForResume } from "@/types/resume";
import type { ResumeAccentTokens } from "@/lib/resume-accent";

export type SkillsVisualization =
  | "pills"
  | "stars"
  | "bars"
  | "lines"
  | "dots"
  | "compact";

export type SectionClassNames = {
  section: string;
  heading: string;
  body: string;
  expTitle: string;
  expMeta: string;
  bullet: string;
  bulletIcon: string;
  bulletGlyph: string;
  skillPill: string;
};

const defaultCn: SectionClassNames = {
  section: "mb-4",
  heading: "text-xs font-semibold uppercase tracking-wider text-zinc-500",
  body: "text-sm text-zinc-800 leading-relaxed",
  expTitle: "text-sm font-semibold text-zinc-900",
  expMeta: "text-xs text-zinc-500",
  bullet: "flex items-start gap-2 text-sm text-zinc-800",
  bulletIcon: "mt-0.5 shrink-0 select-none",
  bulletGlyph: "•",
  skillPill:
    "rounded-md bg-zinc-100 px-2 py-0.5 text-xs text-zinc-800 dark:bg-zinc-800 dark:text-zinc-100",
};

export type SectionLayoutOptions = {
  /** Summary in a soft callout panel (left accent + tinted fill). */
  summaryCallout?: boolean;
  /** Each role block with a vertical accent bar (timeline feel). */
  experienceTimeline?: boolean;
  /** School left, year right on one row. */
  educationSplit?: boolean;
  /** Slightly larger gap between jobs. */
  experienceGap?: "normal" | "relaxed";
  /** Section title treatment (Quartz / Vault layouts). */
  headingBand?: "soft" | "strong";
  /** When set and not pills, skills render with level indicators (1–5). */
  skillsVisualization?: SkillsVisualization;
};

export function OrderedSections({
  data,
  sectionOrder,
  cn = defaultCn,
  accent,
  layout,
}: {
  data: ResumeData;
  sectionOrder: SectionId[];
  cn?: SectionClassNames;
  accent?: ResumeAccentTokens;
  layout?: SectionLayoutOptions;
}) {
  const headingStyle = accent
    ? {
        borderBottomColor: accent.primary,
        borderLeftColor: accent.primary,
        color: accent.strong,
      }
    : undefined;
  const pillStyle = accent
    ? {
        borderColor: accent.border,
        backgroundColor: accent.surface,
        color: accent.primary,
        fontWeight: 600,
      }
    : undefined;
  const expTitleStyle = accent ? { color: accent.primary } : undefined;
  const expMetaStyle = accent ? { color: accent.muted } : undefined;
  const bodyStyle = accent ? { color: "#334155" } : undefined;

  const expGap =
    layout?.experienceGap === "relaxed" ? "space-y-7" : "space-y-5";

  const skillViz = layout?.skillsVisualization ?? "pills";
  const skillLevels = getSkillLevelsForResume(data);
  const fillMuted = "#e4e4e7";
  const fillAccent = accent?.primary ?? "#18181b";

  const shouldRenderSection = (id: SectionId): boolean => {
    switch (id) {
      case "projects":
        return (data.projects ?? []).some(
          (p) =>
            p.name.trim() ||
            p.role.trim() ||
            p.bullets.some((b) => b.trim())
        );
      case "languages":
        return (data.languages ?? []).some((l) => l.name.trim());
      case "awards":
        return (data.awards ?? []).some(
          (a) => a.title.trim() || a.issuer.trim()
        );
      default:
        return true;
    }
  };

  const renderHeading = (title: string) => {
    const h = (
      <h2 className={cn.heading} style={headingStyle}>
        {title}
      </h2>
    );
    if (layout?.headingBand === "soft" && accent) {
      return (
        <div
          className="mb-2 rounded-md px-3 py-2"
          style={{
            backgroundColor: accent.surface,
            borderLeft: `4px solid ${accent.primary}`,
          }}
        >
          {h}
        </div>
      );
    }
    if (layout?.headingBand === "strong" && accent) {
      return (
        <div
          className="mb-2 rounded-md px-3 py-2"
          style={{ backgroundColor: accent.primary }}
        >
          <h2
            className={`${cn.heading} border-0 text-white`}
            style={{ color: "#ffffff" }}
          >
            {title}
          </h2>
        </div>
      );
    }
    return h;
  };

  const summaryBody = (
    <p className={cn.body} style={bodyStyle}>
      {data.summary}
    </p>
  );

  const blocks: Record<SectionId, ReactNode> = {
    summary: (
      <section key="summary" className={cn.section} data-section="summary">
        {renderHeading("Summary")}
        {layout?.summaryCallout && accent ? (
          <div
            className="mt-3 rounded-lg px-4 py-3.5"
            style={{
              backgroundColor: accent.surface,
              borderLeft: `4px solid ${accent.primary}`,
            }}
          >
            {summaryBody}
          </div>
        ) : (
          <div className="mt-2">{summaryBody}</div>
        )}
      </section>
    ),
    experience: (
      <section key="experience" className={cn.section} data-section="experience">
        {renderHeading("Experience")}
        <div className={expGap}>
          {data.experience.map((e) => {
            const expBullets = e.bullets.filter((b) => b.trim());
            const inner = (
              <>
                <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1">
                  <div className="min-w-0 flex-1">
                    <div
                      className={cn.expTitle}
                      style={expTitleStyle}
                    >
                      {e.role}
                    </div>
                    <div
                      className={`${cn.expMeta} mt-0.5 text-[10px] font-bold uppercase tracking-[0.14em]`}
                      style={expMetaStyle}
                    >
                      {e.company}
                      {e.location ? ` · ${e.location}` : ""}
                    </div>
                  </div>
                  <div
                    className={`${cn.expMeta} shrink-0 whitespace-nowrap font-medium tabular-nums`}
                    style={expMetaStyle}
                  >
                    {e.start} — {e.end}
                  </div>
                </div>
                {expBullets.length > 0 ? (
                  <ul className="mt-2.5 list-none space-y-1.5">
                    {expBullets.map((b, i) => (
                      <li
                        key={i}
                        className={cn.bullet}
                        style={
                          accent
                            ? { borderLeftColor: accent.primary }
                            : undefined
                        }
                      >
                        <span
                          className={cn.bulletIcon}
                          style={
                            accent && cn.bulletGlyph
                              ? { color: accent.primary }
                              : undefined
                          }
                          aria-hidden
                        >
                          {cn.bulletGlyph ? (
                            cn.bulletGlyph
                          ) : (
                            <span
                              className="mt-[0.4em] inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-900"
                              style={
                                accent
                                  ? { backgroundColor: accent.primary }
                                  : undefined
                              }
                            />
                          )}
                        </span>
                        <span className="min-w-0 flex-1 leading-relaxed">
                          {b}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </>
            );

            if (layout?.experienceTimeline && accent) {
              return (
                <div
                  key={e.id}
                  className="border-l-[3px] pl-4"
                  style={{ borderColor: accent.primary }}
                >
                  {inner}
                </div>
              );
            }
            return <div key={e.id}>{inner}</div>;
          })}
        </div>
      </section>
    ),
    education: (
      <section key="education" className={cn.section} data-section="education">
        {renderHeading("Education")}
        <div className="space-y-3">
          {data.education.map((ed) =>
            layout?.educationSplit ? (
              <div
                key={ed.id}
                className="flex flex-wrap items-baseline justify-between gap-2"
              >
                <div>
                  <div className={cn.expTitle} style={expTitleStyle}>
                    {ed.school}
                  </div>
                  <div className={cn.expMeta} style={expMetaStyle}>
                    {ed.degree}
                  </div>
                </div>
                <div
                  className={`${cn.expMeta} font-medium tabular-nums`}
                  style={expMetaStyle}
                >
                  {ed.year}
                </div>
              </div>
            ) : (
              <div key={ed.id}>
                <div className={cn.expTitle} style={expTitleStyle}>
                  {ed.school}
                </div>
                <div className={cn.expMeta} style={expMetaStyle}>
                  {ed.degree} · {ed.year}
                </div>
              </div>
            )
          )}
        </div>
      </section>
    ),
    projects: (
      <section key="projects" className={cn.section} data-section="projects">
        {renderHeading("Projects")}
        <div className={expGap}>
          {(data.projects ?? []).map((p) => {
            const projBullets = p.bullets.filter((b) => b.trim());
            return (
              <div key={p.id}>
                <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1">
                  <div className="min-w-0 flex-1">
                    <div className={cn.expTitle} style={expTitleStyle}>
                      {p.name}
                    </div>
                    <div
                      className={`${cn.expMeta} mt-0.5 text-[10px] font-bold uppercase tracking-[0.14em]`}
                      style={expMetaStyle}
                    >
                      {p.role}
                      {p.period ? ` · ${p.period}` : ""}
                    </div>
                    {p.url ? (
                      <div
                        className={`${cn.expMeta} mt-0.5`}
                        style={expMetaStyle}
                      >
                        {p.url.replace(/^https?:\/\//, "")}
                      </div>
                    ) : null}
                  </div>
                </div>
                {projBullets.length > 0 ? (
                  <ul className="mt-2.5 list-none space-y-1.5">
                    {projBullets.map((b, i) => (
                      <li
                        key={i}
                        className={cn.bullet}
                        style={
                          accent
                            ? { borderLeftColor: accent.primary }
                            : undefined
                        }
                      >
                        <span
                          className={cn.bulletIcon}
                          style={
                            accent && cn.bulletGlyph
                              ? { color: accent.primary }
                              : undefined
                          }
                          aria-hidden
                        >
                          {cn.bulletGlyph ? (
                            cn.bulletGlyph
                          ) : (
                            <span
                              className="mt-[0.4em] inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-900"
                              style={
                                accent
                                  ? { backgroundColor: accent.primary }
                                  : undefined
                              }
                            />
                          )}
                        </span>
                        <span className="min-w-0 flex-1 leading-relaxed">
                          {b}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            );
          })}
        </div>
      </section>
    ),
    languages: (
      <section key="languages" className={cn.section} data-section="languages">
        {renderHeading("Languages")}
        <div className="flex flex-wrap gap-2">
          {(data.languages ?? []).map((lang) => (
            <span
              key={lang.id}
              className={`inline-flex flex-wrap items-baseline gap-x-1 ${cn.skillPill}`}
              style={pillStyle}
            >
              <span className="font-semibold">{lang.name}</span>
              {lang.proficiency ? (
                <span className="font-normal text-zinc-600 dark:text-zinc-300">
                  · {lang.proficiency}
                </span>
              ) : null}
            </span>
          ))}
        </div>
      </section>
    ),
    awards: (
      <section key="awards" className={cn.section} data-section="awards">
        {renderHeading("Awards & honors")}
        <div className="space-y-3">
          {(data.awards ?? []).map((a) => (
            <div key={a.id}>
              <div className={cn.expTitle} style={expTitleStyle}>
                {a.title}
              </div>
              <div className={cn.expMeta} style={expMetaStyle}>
                {a.issuer}
                {a.year ? ` · ${a.year}` : ""}
              </div>
            </div>
          ))}
        </div>
      </section>
    ),
    skills: (
      <section key="skills" className={cn.section} data-section="skills">
        {renderHeading("Skills")}
        {skillViz === "pills" ? (
          <div className="flex flex-wrap gap-2">
            {data.skills.map((s) => (
              <span key={s} className={cn.skillPill} style={pillStyle}>
                {s}
              </span>
            ))}
          </div>
        ) : skillViz === "compact" ? (
          <div className="flex flex-wrap gap-2">
            {skillLevels.map(({ name, level }) => (
              <span
                key={name}
                className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 ${cn.skillPill}`}
                style={pillStyle}
              >
                <span className="font-semibold">{name}</span>
                <span className="inline-flex gap-0.5" aria-hidden>
                  {[1, 2, 3, 4, 5].map((i) => (
                    <span
                      key={i}
                      className="h-1 w-1 rounded-full"
                      style={{
                        backgroundColor: i <= level ? fillAccent : fillMuted,
                      }}
                    />
                  ))}
                </span>
              </span>
            ))}
          </div>
        ) : (
          <div className="space-y-2.5">
            {skillLevels.map(({ name, level }) => (
              <div key={name}>
                {skillViz === "stars" ? (
                  <div className="flex items-center justify-between gap-3 text-[12px]">
                    <span className="font-semibold text-zinc-900">{name}</span>
                    <span className="inline-flex gap-0.5" aria-hidden>
                      {[1, 2, 3, 4, 5].map((i) => (
                        <span
                          key={i}
                          className="text-[11px] leading-none"
                          style={{
                            color: i <= level ? fillAccent : fillMuted,
                          }}
                        >
                          ★
                        </span>
                      ))}
                    </span>
                  </div>
                ) : null}
                {skillViz === "bars" ? (
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px]">
                      <span className="font-semibold text-zinc-900">{name}</span>
                      <span
                        className="tabular-nums text-zinc-500"
                        style={accent ? { color: accent.muted } : undefined}
                      >
                        {level}/5
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-200">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${(level / 5) * 100}%`,
                          backgroundColor: fillAccent,
                        }}
                      />
                    </div>
                  </div>
                ) : null}
                {skillViz === "lines" ? (
                  <div className="space-y-1">
                    <div className="text-[11px] font-semibold text-zinc-900">
                      {name}
                    </div>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <div
                          key={i}
                          className="h-0.5 min-w-0 flex-1 rounded-full"
                          style={{
                            backgroundColor:
                              i <= level ? fillAccent : fillMuted,
                          }}
                        />
                      ))}
                    </div>
                  </div>
                ) : null}
                {skillViz === "dots" ? (
                  <div className="flex items-center justify-between gap-3 text-[12px]">
                    <span className="font-semibold text-zinc-900">{name}</span>
                    <span className="inline-flex gap-1" aria-hidden>
                      {[1, 2, 3, 4, 5].map((i) => (
                        <span
                          key={i}
                          className="inline-block h-2 w-2 rounded-full"
                          style={{
                            backgroundColor:
                              i <= level ? fillAccent : fillMuted,
                          }}
                        />
                      ))}
                    </span>
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        )}
      </section>
    ),
  };

  return (
    <div className="pb-10 print:pb-12">
      {sectionOrder.map((id) =>
        shouldRenderSection(id) ? blocks[id] : null
      )}
      <div
        data-resume-measure-end
        className="h-0 w-full shrink-0"
        aria-hidden
      />
    </div>
  );
}
