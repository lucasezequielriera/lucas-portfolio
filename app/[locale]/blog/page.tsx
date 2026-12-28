import type { Metadata } from "next";
import { type Locale } from "@/lib/dictionaries";
import { BlogView } from "@/components/blog/blog-view";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEs = locale === "es";
  const isFr = locale === "fr";
  return {
    title: isEs ? "Blog — Lucas Riera" : isFr ? "Blog — Lucas Riera" : "Blog — Lucas Riera",
    description: isEs
      ? "Notas sobre IA, seguridad y automatización, escritas por alguien que las construye."
      : isFr
        ? "Notes sur l'IA, la sécurité et l'automatisation, écrites par quelqu'un qui les construit."
        : "Notes on AI, security and automation, written by someone who builds them.",
    openGraph: {
      title: "Blog — Lucas Riera",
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
