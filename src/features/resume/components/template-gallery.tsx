"use client";

import { UserButton, useAuth } from "@clerk/nextjs";
import Link from "next/link";
import { TemplatePicker } from "./template-picker";

export function TemplateGallery() {
  const { isSignedIn } = useAuth();

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-slate-100 via-white to-zinc-50 dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-950">
      <header className="flex items-center justify-between border-b border-zinc-200/80 bg-white/90 px-4 py-3 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/90">
        <Link
          href={isSignedIn ? "/layouts" : "/"}
          className="bg-gradient-to-r from-sky-700 to-violet-700 bg-clip-text text-sm font-bold tracking-tight text-transparent dark:from-sky-400 dark:to-violet-400"
        >
          ResumeFolio
        </Link>
        <UserButton />
      </header>
      <main className="flex flex-1 flex-col items-center px-4 py-10 sm:py-14">
        <div className="mb-8 max-w-2xl text-center">
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
            Choose your resume layout
          </h1>
          <p className="mt-3 text-balance text-zinc-600 dark:text-zinc-400">
            Live mini-previews use the same sample résumé you’ll edit next—names,
            roles, and bullets included. Pick a layout to unlock the editor; each
            preview’s accent becomes your default (change it anytime in the editor).
          </p>
        </div>
        <div className="w-full max-w-6xl rounded-3xl border border-zinc-200/80 bg-white/90 p-5 shadow-2xl shadow-zinc-900/10 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-950/90 sm:p-8">
          <TemplatePicker showContinue />
        </div>
      </main>
    </div>
  );
}
