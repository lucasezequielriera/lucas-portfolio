import Link from "next/link";
import { headers } from "next/headers";
import { getDictionary, type Locale } from "@/lib/dictionaries";

/**
 * Root-level boundary for a request that doesn't match any route at all (no
 * [locale] segment ever matched), e.g. a fully invalid path or a removed page
 * like the old /herramientas. The nested app/[locale]/not-found.tsx only
 * covers notFound() calls from inside an already-matched [locale] route.
 */
export default async function RootNotFound() {
  const headersList = await headers();
  const headerLocale = headersList.get("x-locale");
  const locale: Locale = headerLocale === "en" || headerLocale === "fr" ? headerLocale : "es";
  const t = getDictionary(locale);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-black px-6 text-white">
      <p className="text-sm font-medium uppercase tracking-[0.25em] text-cyan-300">
        404
      </p>
      <h1 className="mt-3 text-3xl font-semibold md:text-4xl">
        {t.notFound.title}
      </h1>
      <p className="mt-3 max-w-md text-center text-sm text-white/50">
        {t.notFound.description}
      </p>
      <Link
        href={`/${locale}`}
        className="mt-8 inline-flex items-center justify-center rounded-lg border border-cyan-400/40 bg-cyan-400/10 px-5 py-2.5 text-sm font-medium text-cyan-200 transition hover:bg-cyan-400/20"
      >
        {t.notFound.backHome}
      </Link>
    </main>
  );
}
