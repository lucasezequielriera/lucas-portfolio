import type { Metadata } from "next";
import { getDictionary, type Locale } from "@/lib/dictionaries";
import { AboutView } from "@/components/about/about-view";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = getDictionary(locale as Locale);
  const title = `${t.about.badge} — Lucas Riera`;
  const description =
    locale === "es"
      ? "Trayectoria de Lucas Riera: seis empresas, el stack con el que construyo software y las referencias de quienes trabajaron conmigo."
      : locale === "fr"
        ? "Parcours de Lucas Riera : six entreprises (United Airlines, YPF, Synapsis, Scalian), la stack avec laquelle je construis et les avis de mes collaborateurs."
        : "Lucas Riera's track record: six companies (United Airlines, YPF, Synapsis, Scalian), the stack I build software with, and what people I've worked with say.";

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `https://www.lucasriera.com/${locale}/sobre-mi`,
      images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og-image.png"],
    },
    alternates: {
      canonical: `/${locale}/sobre-mi`,
      languages: {
        es: "/es/sobre-mi",
        en: "/en/sobre-mi",
        fr: "/fr/sobre-mi",
        "x-default": "/es/sobre-mi",
      },
    },
  };
}

export default async function SobreMiPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return <AboutView locale={locale as Locale} />;
}
