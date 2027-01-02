import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { articles, getArticleBySlug, type ArticleTextLocale } from "@/lib/articles";
import { getDictionary, locales, type Locale } from "@/lib/dictionaries";
import { ArticleView } from "@/components/blog/article-view";

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    articles.map((a) => ({ locale, slug: a.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};

  const textLocale: ArticleTextLocale = locale === "es" ? "es" : "en";
  return {
    title: `${article.title[textLocale]} — Lucas Riera`,
    description: article.excerpt[textLocale],
    openGraph: {
      title: article.title[textLocale],
      description: article.excerpt[textLocale],
      url: `https://www.lucasriera.com/${locale}/blog/${slug}`,
      type: "article",
      publishedTime: article.date,
      images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title[textLocale],
      description: article.excerpt[textLocale],
      images: ["/og-image.png"],
    },
    alternates: {
      // article.title/excerpt/body don't have real French copy (ArticleTextLocale
      // excludes "fr") — /fr serves the English text under French chrome, so its
      // canonical points at the English URL instead of asserting itself as a
      // distinct version.
      canonical: locale === "fr" ? `/en/blog/${slug}` : `/${locale}/blog/${slug}`,
      languages: {
        es: `/es/blog/${slug}`,
        en: `/en/blog/${slug}`,
        "x-default": `/es/blog/${slug}`,
      },
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const loc = locale as Locale;
  const textLocale: ArticleTextLocale = locale === "es" ? "es" : "en";

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: article.title[textLocale],
            description: article.excerpt[textLocale],
            datePublished: article.date,
            dateModified: article.date,
            inLanguage: locale,
            keywords: article.tags.join(", "),
            mainEntityOfPage: `https://www.lucasriera.com/${locale}/blog/${slug}`,
            author: {
              "@type": "Person",
              name: "Lucas Riera",
              url: "https://www.lucasriera.com",
            },
            publisher: {
              "@type": "Person",
              name: "Lucas Riera",
              url: "https://www.lucasriera.com",
            },
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Lucas Riera", item: `https://www.lucasriera.com/${locale}` },
              { "@type": "ListItem", position: 2, name: getDictionary(loc).nav.blog, item: `https://www.lucasriera.com/${locale}/blog` },
              { "@type": "ListItem", position: 3, name: article.title[textLocale], item: `https://www.lucasriera.com/${locale}/blog/${slug}` },
            ],
          }),
        }}
      />
      <ArticleView locale={loc} article={article} />
    </>
  );
}
