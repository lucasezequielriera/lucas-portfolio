import type { Metadata } from "next";
import { getDictionary, type Locale } from "@/lib/dictionaries";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = getDictionary(locale as Locale);
  return {
    title: `${t.fitTravel.title} — Lucas Riera`,
    description: t.fitTravel.description,
    // Todavía es una página de relleno: indexarla sólo aporta contenido pobre
    // al dominio. Quitar el noindex cuando tenga contenido real.
    robots: { index: false, follow: true },
    alternates: {
      canonical: `/${locale}/proyectos/fit-travel`,
      languages: {
        es: "/es/proyectos/fit-travel",
        en: "/en/proyectos/fit-travel",
        fr: "/fr/proyectos/fit-travel",
        "x-default": "/es/proyectos/fit-travel",
      },
    },
  };
}

export default async function FitTravelPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = locale as Locale;
  const t = getDictionary(loc);

  return (
    <div className="relative flex h-screen-dvh flex-col overflow-hidden text-white">

      <main
        id="main-content"
        className="relative z-10 mx-auto flex min-h-0 w-full max-w-4xl flex-1 flex-col justify-center gap-4 px-4 py-4 sm:px-6"
      >
        <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-[-0.02em] sm:text-4xl">
          {t.fitTravel.title}
        </h1>
        <p className="max-w-2xl text-sm text-white/50">{t.fitTravel.description}</p>
      </main>
    </div>
  );
}
