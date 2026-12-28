"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getDictionary, type Locale } from "@/lib/dictionaries";
import type { Article, ArticleTextLocale } from "@/lib/articles";

export function ArticleView({ locale, article }: { locale: Locale; article: Article }) {
  const t = getDictionary(locale);
  const textLocale: ArticleTextLocale = locale === "es" ? "es" : "en";

  return (
    <div className="relative flex h-screen-dvh flex-col overflow-hidden text-white">
      <main
        id="main-content"
        className="relative z-10 mx-auto flex min-h-0 w-full max-w-3xl flex-1 flex-col gap-3 px-4 pb-24 pt-20 sm:px-6 sm:pt-24"
      >
        <div className="shrink-0">
          <Link
            href={`/${locale}/blog`}
            className="inline-flex items-center gap-1.5 text-xs text-white/35 transition hover:text-white/70"
          >
            {t.articleView.backToBlog}
          </Link>
        </div>

        <div className="shrink-0 space-y-2">
          <div className="flex flex-wrap items-center gap-2 font-[family-name:var(--font-geist-mono)] text-[0.65rem] uppercase tracking-wide text-white/35">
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
          <h1 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-[-0.02em] sm:text-3xl">
            {article.title[textLocale]}
          </h1>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl sm:p-7">
          <div className="space-y-4">
            {article.body[textLocale].map((paragraph, idx) => (
              <p key={idx} className="text-[0.95rem] leading-relaxed text-white/70">
                {paragraph}
              </p>
            ))}
          </div>

          {article.externalPosts.length > 0 && (
            <div className="mt-8 border-t border-white/10 pt-5">
              <p className="font-[family-name:var(--font-geist-mono)] text-[0.65rem] uppercase tracking-wide text-white/35">
                {t.articleView.alsoPublishedOn}
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {article.externalPosts.map((post) => (
                  <a
                    key={post.platform}
                    href={post.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.03] px-3.5 py-1.5 text-xs text-white/60 transition hover:border-white/40 hover:text-white"
                  >
                    {post.platform}
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
