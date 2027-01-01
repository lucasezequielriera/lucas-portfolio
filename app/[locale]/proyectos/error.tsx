"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { getDictionary, type Locale } from "@/lib/dictionaries";

function localeFromPathname(pathname: string): Locale {
  if (pathname.startsWith("/en")) return "en";
  if (pathname.startsWith("/fr")) return "fr";
  return "es";
}

export default function ProjectsError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const pathname = usePathname();
  const locale = localeFromPathname(pathname);
  const t = getDictionary(locale);

  useEffect(() => {
    console.error("Projects error:", error);
  }, [error]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-black px-6 text-white">
      <p className="text-sm font-medium uppercase tracking-[0.25em] text-red-400">
        {t.errorBoundary.label}
      </p>
      <h1 className="mt-3 text-3xl font-semibold md:text-4xl">
        {t.errorBoundary.title}
      </h1>
      <p className="mt-3 max-w-md text-center text-sm text-white/50">
        {t.errorBoundary.projectsDescription}
      </p>
      <div className="mt-8 flex gap-4">
        <button
          onClick={reset}
          className="inline-flex items-center justify-center rounded-lg border border-cyan-400/40 bg-cyan-400/10 px-5 py-2.5 text-sm font-medium text-cyan-200 transition hover:bg-cyan-400/20"
        >
          {t.errorBoundary.tryAgain}
        </button>
        <Link
          href={`/${locale}`}
          className="inline-flex items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-white/60 transition hover:border-white/30 hover:text-white"
        >
          {t.errorBoundary.goHome}
        </Link>
      </div>
    </main>
  );
}
