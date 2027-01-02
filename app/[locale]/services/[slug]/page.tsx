import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  landingEntries,
  getLandingBySlug,
  type LandingLocale,
  type LandingEntry,
} from "@/lib/seo-landings";
import { ServiceLandingView } from "@/components/services/service-landing-view";

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

const allowedLocales: LandingLocale[] = ["es", "en", "fr"];

const serviceType: Record<LandingEntry["id"], string> = {
  webapps: "Web Application Development",
  ai: "AI Consulting",
  consulting: "Software Consulting",
  remote: "Remote Software Development",
};

// Same four markets as the global ProfessionalService schema in
// app/[locale]/layout.tsx — kept in sync by hand since there are only four.
const areaServed = (isEs: boolean) => [
  { "@type": "Country", name: isEs ? "España" : "Spain" },
  { "@type": "Country", name: "Argentina" },
  { "@type": "Country", name: isEs ? "Estados Unidos" : "United States" },
  { "@type": "Country", name: isEs ? "Francia" : "France" },
];

export function generateStaticParams() {
  return allowedLocales.flatMap((locale) =>
    landingEntries.map((entry) => ({ locale, slug: entry.slug[locale] }))
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!allowedLocales.includes(locale as LandingLocale)) return {};

  const loc = locale as LandingLocale;
  const entry = getLandingBySlug(loc, slug);
  if (!entry) return {};

  const canonical = `/${loc}/services/${entry.slug[loc]}`;

  return {
    title: entry.title[loc],
    description: entry.description[loc],
    keywords: entry.keywords[loc],
    alternates: {
      canonical,
      languages: {
        es: `/es/services/${entry.slug.es}`,
        en: `/en/services/${entry.slug.en}`,
        fr: `/fr/services/${entry.slug.fr}`,
        "x-default": `/es/services/${entry.slug.es}`,
      },
    },
    openGraph: {
      type: "website",
      title: entry.title[loc],
      description: entry.description[loc],
      url: `https://www.lucasriera.com${canonical}`,
      siteName: "Lucas Riera",
      images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: entry.title[loc],
      description: entry.description[loc],
      images: ["/og-image.png"],
    },
  };
}

export default async function ServiceLandingPage({ params }: Props) {
  const { locale, slug } = await params;
  if (!allowedLocales.includes(locale as LandingLocale)) return notFound();

  const loc = locale as LandingLocale;
  const entry = getLandingBySlug(loc, slug);
  if (!entry) return notFound();

  const isEs = loc === "es";
  const canonicalUrl = `https://www.lucasriera.com/${loc}/services/${entry.slug[loc]}`;
  const name = entry.title[loc].replace(" | Lucas Riera", "");

  // The remote service quotes both an hourly and a full-time monthly rate;
  // every other service quotes a single project starting price.
  const offers =
    entry.priceUnit === "hour" && entry.priceEURMonthly
      ? [
          {
            "@type": "Offer",
            priceCurrency: "EUR",
            price: entry.priceEUR,
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              price: entry.priceEUR,
              priceCurrency: "EUR",
              unitCode: "HUR",
            },
          },
          {
            "@type": "Offer",
            priceCurrency: "EUR",
            price: entry.priceEURMonthly,
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              price: entry.priceEURMonthly,
              priceCurrency: "EUR",
              unitCode: "MON",
            },
          },
        ]
      : {
          "@type": "Offer",
          priceCurrency: "EUR",
          price: entry.priceEUR,
        };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            serviceType: serviceType[entry.id],
            name,
            description: entry.description[loc],
            url: canonicalUrl,
            inLanguage: loc,
            provider: {
              "@type": "Person",
              name: "Lucas Riera",
              url: "https://www.lucasriera.com",
            },
            areaServed: areaServed(isEs),
            offers,
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: entry.faq[loc].map((item) => ({
              "@type": "Question",
              name: item.q,
              acceptedAnswer: {
                "@type": "Answer",
                text: item.a,
              },
            })),
          }),
        }}
      />
      <ServiceLandingView locale={loc} entry={entry} />
    </>
  );
}
