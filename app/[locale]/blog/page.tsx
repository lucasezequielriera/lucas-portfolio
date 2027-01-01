import type { Metadata } from "next";
import { getDictionary, type Locale } from "@/lib/dictionaries";
import { BlogView } from "@/components/blog/blog-view";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = getDictionary(locale as Locale);
  const title = `${t.blogPage.title} — Lucas Riera`;
  return {
    title,
    description: t.blogPage.description,
    openGraph: {
      title,
      description: t.blogPage.description,
      url: `https://www.lucasriera.com/${locale}/blog`,
    },
    alternates: {
      canonical: `/${locale}/blog`,
      languages: {
        es: "/es/blog",
        en: "/en/blog",
        fr: "/fr/blog",
        "x-default": "/es/blog",
      },
    },
  };
}

export default async function BlogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return <BlogView locale={locale as Locale} />;
}
