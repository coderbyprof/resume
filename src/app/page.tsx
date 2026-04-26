import Link from "next/link";
import type { Metadata } from "next";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { ArrowRight, Check, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "ResumeFolio — AI Resume Builder & Portfolio",
  description:
    "Sign in, pick from 35 premium layouts, edit with live preview, and export a print-ready A4 PDF.",
};

const perks = [
  "35 distinct resume shells—column, sidebar, editorial, photo, ratings, and more",
  "Live preview while you edit; swap layout without retyping",
  "A4 PDF export when you’re signed in",
  "Optional AI polish for bullets, summary, and skills",
];

export default async function LandingPage() {
  const { userId } = await auth();
  if (userId) redirect("/layouts");

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-zinc-950 text-zinc-50">
      <div
        className="pointer-events-none absolute inset-0 opacity-90"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(56, 189, 248, 0.35), transparent), radial-gradient(ellipse 60% 40% at 100% 0%, rgba(167, 139, 250, 0.25), transparent), radial-gradient(ellipse 50% 30% at 0% 100%, rgba(52, 211, 153, 0.12), transparent)",
        }}
        aria-hidden
      />
      <header className="relative z-10 border-b border-white/10 bg-zinc-950/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <span className="flex items-center gap-2 text-sm font-bold tracking-tight">
            <Sparkles className="h-4 w-4 text-sky-400" />
            ResumeFolio
          </span>
          <nav className="flex items-center gap-3 text-sm font-medium">
            <Link
              href="/sign-in"
              className="rounded-full px-4 py-2 text-zinc-300 transition hover:bg-white/10 hover:text-white"
            >
              Sign in
            </Link>
            <Link
              href="/sign-up"
              className="rounded-full bg-white px-4 py-2 font-semibold text-zinc-950 shadow-lg shadow-sky-500/20 transition hover:bg-sky-50"
            >
              Get started
            </Link>
          </nav>
        </div>
      </header>

      <main className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col gap-20 px-6 py-16 md:py-24">
        <section className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-8">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-sky-300">
              Built for serious job searches
            </p>
            <h1 className="text-balance text-4xl font-bold leading-[1.08] tracking-tight md:text-5xl lg:text-6xl">
              A calmer way to ship a{" "}
              <span className="bg-gradient-to-r from-sky-400 to-violet-400 bg-clip-text text-transparent">
                standout resume
              </span>
              .
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-zinc-400">
              Sign in, choose a layout from our gallery of thirty-five designs,
              tune your story in the editor, then download a print-ready A4 PDF when
              you&apos;re happy.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/sign-up"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-sky-500 px-6 text-sm font-semibold text-white shadow-lg shadow-sky-500/30 transition hover:bg-sky-400"
                data-analytics-event="cta_signup"
              >
                Start free
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/sign-in"
                className="inline-flex h-12 items-center rounded-full border border-white/20 px-6 text-sm font-semibold text-white/90 transition hover:border-white/40 hover:bg-white/5"
              >
                I already have an account
              </Link>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {perks.map((item) => (
                <li
                  key={item}
                  className="flex gap-2 text-sm leading-snug text-zinc-300"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-sky-500/20 via-violet-500/10 to-transparent blur-2xl" />
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-900/80 p-6 shadow-2xl backdrop-blur-md">
              <div className="mb-4 flex items-center justify-between text-xs text-zinc-500">
                <span>Layout gallery</span>
                <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 font-medium text-emerald-300">
                  35 designs
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {["Classic", "Modern", "Minimal", "Executive"].map((label, i) => (
                  <div
                    key={label}
                    className="rounded-2xl border border-white/10 bg-zinc-950/80 p-4"
                  >
                    <div
                      className="mb-3 h-2 rounded-full bg-gradient-to-r from-sky-500/60 to-violet-500/60"
                      style={{ width: `${68 + i * 8}%` }}
                    />
                    <div className="space-y-2">
                      <div className="h-2 w-3/4 rounded bg-zinc-700/80" />
                      <div className="h-2 w-full rounded bg-zinc-800/80" />
                      <div className="h-2 w-5/6 rounded bg-zinc-800/60" />
                    </div>
                    <p className="mt-3 text-[11px] font-medium text-zinc-400">
                      {label}
                    </p>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-center text-xs text-zinc-500">
                Plus atlas, split, prism, quartz, vault, and more—picked on a
                full-screen gallery after sign-in.
              </p>
            </div>
          </div>
        </section>

        <section className="grid gap-6 rounded-3xl border border-white/10 bg-white/[0.03] p-8 md:grid-cols-3 md:p-10">
          {[
            {
              title: "Sign in first",
              body: "Your work stays tied to your account—open the builder only after authentication.",
            },
            {
              title: "Centered layout pick",
              body: "Compare twenty-five shells in one view, then jump into the editor with your choice locked in.",
            },
            {
              title: "Export when ready",
              body: "Editing and preview are included. Sign in and download your PDF anytime.",
            },
          ].map((card) => (
            <article key={card.title} className="space-y-2">
              <h2 className="text-sm font-semibold text-white">{card.title}</h2>
              <p className="text-sm leading-relaxed text-zinc-400">{card.body}</p>
            </article>
          ))}
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/10 py-8 text-center text-xs text-zinc-500">
        © {new Date().getFullYear()} ResumeFolio — Next.js, Clerk.
      </footer>
    </div>
  );
}
