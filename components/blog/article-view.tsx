"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getDictionary, type Locale } from "@/lib/dictionaries";
import { getLandingById } from "@/lib/seo-landings";
import type { Article, ArticleTextLocale } from "@/lib/articles";

export function ArticleView({ locale, article }: { locale: Locale; article: Article }) {
  const t = getDictionary(locale);
  const textLocale: ArticleTextLocale = locale === "es" ? "es" : "en";
  const relatedService = getLandingById(article.relatedService);
  const relatedServiceTitle = relatedService.title[locale].replace(" | Lucas Riera", "");

  return (
    <div className="relative min-h-screen-dvh text-white">
      <main
        id="main-content"
        className="relative z-10 mx-auto flex w-full max-w-3xl flex-col gap-3 px-4 pb-24 pt-20 sm:px-6 sm:pt-24"
      >
        <div>
          <Link
            href={`/${locale}/blog`}
            className="inline-flex items-center gap-1.5 text-xs text-white/50 transition hover:text-white/70"
          >
            {t.articleView.backToBlog}
          </Link>
        </div>

        <div className="space-y-2">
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
          <h1 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-[-0.02em] sm:text-3xl">
            {article.title[textLocale]}
          </h1>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl sm:p-7">
          <div className="max-w-[68ch] space-y-5">
            {article.body[textLocale].map((paragraph, idx) => (
              <p key={idx} className="text-base leading-relaxed text-white/70 sm:text-[1.05rem]">
                {paragraph}
              </p>
            ))}
          </div>

          {article.externalPosts.length > 0 && (
            <div className="mt-8 max-w-[68ch] border-t border-white/10 pt-5">
              <p className="font-[family-name:var(--font-geist-mono)] text-[0.65rem] uppercase tracking-wide text-white/50">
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

        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-cyan-300/30 bg-cyan-300/[0.06] p-5 sm:p-7">
          <div>
            <p className="font-[family-name:var(--font-geist-mono)] text-[0.65rem] uppercase tracking-wide text-cyan-300/80">
              {t.articleView.relatedCtaLabel}
            </p>
            <p className="mt-1 font-[family-name:var(--font-display)] text-lg font-semibold text-white">
              {relatedServiceTitle}
            </p>
          </div>
          <Link
            href={`/${locale}/services/${relatedService.slug[locale]}`}
            className="group inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-white/90"
          >
            {t.articleView.relatedCtaAction}
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </main>
    </div>
  );
}
