import type { Metadata } from "next";
import { type Locale } from "@/lib/dictionaries";
import { ProjectsView } from "@/components/projects/projects-view";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEs = locale === "es";
  const isFr = locale === "fr";
  const title = isEs
    ? "Proyectos — Lucas Riera"
    : isFr
      ? "Projets — Lucas Riera"
      : "Projects — Lucas Riera";
  const description = isEs
    ? "Siete productos en producción de principio a fin: plataformas SaaS, sistemas web y apps con IA. Problema, solución y stack de cada uno."
    : isFr
      ? "Sept produits en production construits de bout en bout : plateformes SaaS, systèmes web et applications IA. Problème, solution et stack technique de chacun."
      : "Seven products in production, built end to end: SaaS platforms, web systems and AI applications. The problem, the solution and the stack behind each one.";
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `https://www.lucasriera.com/${locale}/proyectos`,
      images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og-image.png"],
    },
    alternates: {
      canonical: `/${locale}/proyectos`,
      languages: {
        es: "/es/proyectos",
        en: "/en/proyectos",
        fr: "/fr/proyectos",
        "x-default": "/es/proyectos",
      },
    },
  };
}

export default async function ProyectosPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return <ProjectsView locale={locale as Locale} />;
}
