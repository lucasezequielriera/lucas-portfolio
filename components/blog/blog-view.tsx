"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getDictionary, type Locale } from "@/lib/dictionaries";
import { articles, type ArticleTextLocale } from "@/lib/articles";

export function BlogView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const textLocale: ArticleTextLocale = locale === "es" ? "es" : "en";

  return (
    <div className="relative flex h-screen-dvh flex-col overflow-hidden text-white">
      <main
        id="main-content"
        className="relative z-10 mx-auto flex min-h-0 w-full max-w-4xl flex-1 flex-col gap-4 px-4 pb-24 pt-20 sm:px-6 sm:pt-24"
      >
        <div className="shrink-0 space-y-1.5">
          <p className="font-[family-name:var(--font-geist-mono)] text-[0.65rem] uppercase tracking-[0.25em] text-cyan-300/80">
            {t.blogPage.count(articles.length)}
          </p>
          <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-[-0.02em] sm:text-4xl">
            {t.blogPage.title}
          </h1>
          <p className="max-w-2xl text-sm text-white/50">{t.blogPage.description}</p>
        </div>

        <div className="min-h-0 flex-1 space-y-3 overflow-y-auto">
          {articles.map((article) => (
            <Link
              key={article.slug}
              href={`/${locale}/blog/${article.slug}`}
              className="group block rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl transition hover:border-white/20 hover:bg-white/[0.05] sm:p-6"
            >
              <div className="flex flex-wrap items-center gap-2 font-[family-name:var(--font-geist-mono)] text-[0.65rem] uppercase tracking-wide text-white/50">
                <time dateTime={article.date}>
                  {new Date(article.date).toLocaleDateString(locale === "es" ? "es-ES" : locale === "fr" ? "fr-FR" : "en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </time>
                {article.tags.map((tag) => (
                  <span key={tag} className="rounded-full border border-white/10 px-2 py-0.5 text-white/50">
                    {tag}
                  </span>
                ))}
              </div>
              <h2 className="mt-2 flex items-center gap-2 font-[family-name:var(--font-display)] text-lg font-bold tracking-[-0.01em] text-white sm:text-xl">
                {article.title[textLocale]}
                <ArrowUpRight className="h-4 w-4 shrink-0 text-white/50 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white/70" />
              </h2>
              <p className="mt-1.5 text-sm text-white/50">{article.excerpt[textLocale]}</p>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
