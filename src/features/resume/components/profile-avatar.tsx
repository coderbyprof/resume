import type { ResumeAccentTokens } from "@/lib/resume-accent";

function initials(fullName: string): string {
  return fullName
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase() || "?";
}

export function ProfileAvatar({
  fullName,
  photoUrl,
  className,
  accent,
}: {
  fullName: string;
  photoUrl?: string | null;
  className: string;
  accent: ResumeAccentTokens;
}) {
  if (photoUrl?.trim()) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={photoUrl.trim()}
        alt=""
        className={`${className} shrink-0 rounded-full object-cover`}
      />
    );
  }
  return (
    <div
      className={`${className} flex shrink-0 items-center justify-center rounded-full border-2 font-bold text-white shadow-sm`}
      style={{
        borderColor: accent.border,
        backgroundColor: accent.primary,
      }}
      aria-hidden
    >
      <span className="select-none">{initials(fullName)}</span>
    </div>
  );
}
