"use client";

import Link from "next/link";
import { ArrowUpRight, Terminal, Sparkles, Compass, Globe } from "lucide-react";
import { AnimatedCounter } from "./animated-counter";
import { RoleSignature } from "./role-signature";
import { SocialLinks } from "./social-links";
import { useContactDrawer } from "@/components/contact/contact-drawer-context";
import { getDictionary, type Locale } from "@/lib/dictionaries";
import { projects } from "@/lib/projects";
import { landingEntries } from "@/lib/seo-landings";

/**
 * Reveals the headline word by word. The stagger is a CSS delay rather than an
 * animation-library timeline: the headline is the LCP element, and driving it
 * from JavaScript left it at opacity 0 until hydration finished — a blank hero
 * on a slow phone, right where the measurement is taken.
 */
function RevealWords({
  text,
  startDelay = 0,
  accent = false,
}: {
  text: string;
  startDelay?: number;
  accent?: boolean;
}) {
  const words = text.trim().split(" ");

  return (
    <>
      {words.map((word, idx) => {
        // The full stop that closes the headline carries the same accent as the
        // one in the wordmark.
        const isLast = idx === words.length - 1;
        const endsSentence = isLast && word.endsWith(".");
        const body = endsSentence ? word.slice(0, -1) : word;

        return (
          <span key={idx} className="mr-[0.28em] inline-block overflow-hidden align-bottom">
            <span
              className={`animate-hero-word ${accent ? "text-white/45" : ""}`}
              style={{ animationDelay: `${startDelay + idx * 0.055}s` }}
            >
              {body}
              {endsSentence && (
                <span className={accent ? "text-cyan-300/45" : "text-cyan-300"}>.</span>
              )}
            </span>
          </span>
        );
      })}
    </>
  );
}

export function HomeView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const { open: openContact } = useContactDrawer();
  const yearsOfExperience = new Date().getFullYear() - 2020;
  const wordCount = t.hero.h1.trim().split(" ").length;

  const webapps = landingEntries.find((e) => e.id === "webapps")!;
  const ai = landingEntries.find((e) => e.id === "ai")!;
  const consulting = landingEntries.find((e) => e.id === "consulting")!;
  const remote = landingEntries.find((e) => e.id === "remote")!;
  const remoteHourLabel =
    locale === "es" ? "Desde 30 USD/hora" : locale === "fr" ? "À partir de 30 $ USD/heure" : "From $30 USD/hour";

  const shortLabel = {
    webapps: "Web",
    ai: locale === "en" ? "AI" : "IA",
    consulting: locale === "es" ? "Consultoría" : locale === "fr" ? "Conseil" : "Consulting",
    remote: locale === "es" ? "Remoto" : "Remote",
  };

  const priceItems = [
    { entry: webapps, icon: Terminal, label: t.services.saasTitle, shortLabel: shortLabel.webapps, price: webapps.priceLabel[locale] },
    { entry: ai, icon: Sparkles, label: t.services.systemsTitle, shortLabel: shortLabel.ai, price: ai.priceLabel[locale] },
    { entry: consulting, icon: Compass, label: t.services.websTitle, shortLabel: shortLabel.consulting, price: consulting.priceLabel[locale] },
    {
      entry: remote,
      icon: Globe,
      label: locale === "es" ? "Freelance remoto" : locale === "fr" ? "Freelance remote" : "Remote freelance",
      shortLabel: shortLabel.remote,
      price: remoteHourLabel,
    },
  ];

  return (
    <div className="relative">
      <main
        id="main-content"
        className="relative z-10 flex min-h-screen-dvh flex-col items-center justify-center px-6 text-center"
      >
        <div className="mb-7">
          <RoleSignature delay={0.15} locale={locale} />
        </div>

        <h1 className="max-w-4xl font-[family-name:var(--font-display)] text-[2.5rem] font-bold leading-[1.04] tracking-[-0.03em] text-white sm:text-5xl lg:text-7xl">
          <RevealWords text={t.hero.h1} startDelay={0.1} />
          <RevealWords text={t.hero.h1Accent} startDelay={0.1 + wordCount * 0.055} accent />
        </h1>

        {/* Semantically the subheading of the page, so it carries the h2 even
            though it is styled as body copy. */}
        <h2
          className="animate-hero-rise mt-6 max-w-lg text-sm font-normal text-white/50 sm:text-base"
          style={{ animationDelay: "0.9s" }}
        >
          {t.hero.pitch(yearsOfExperience)}
        </h2>

        <div
          className="animate-hero-rise mt-9 flex flex-wrap items-center justify-center gap-5"
          style={{ animationDelay: "1.05s" }}
        >
          <Link
            href={`/${locale}/proyectos`}
            className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-white/90"
          >
            {t.hero.ctaPrimary}
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <button
            onClick={openContact}
            className="group inline-flex items-center font-[family-name:var(--font-geist-mono)] text-sm tracking-wide text-white/80 transition hover:text-white"
          >
            <span className="transition-transform group-hover:-translate-x-1">[</span>
            <span className="px-1.5">{t.hero.ctaSecondary}</span>
            <span className="transition-transform group-hover:translate-x-1">]</span>
          </button>
        </div>

        <div
          className="animate-hero-rise mt-6 grid w-full max-w-xs grid-cols-2 gap-1.5 sm:w-auto sm:max-w-none sm:flex sm:flex-wrap sm:justify-center"
          style={{ animationDelay: "1.2s" }}
        >
          {priceItems.map(({ entry, icon: Icon, label, shortLabel, price }) => (
            <Link
              key={entry.id}
              href={`/${locale}/services/${entry.slug[locale]}`}
              aria-label={`${label}: ${price}`}
              className="inline-flex min-h-[2rem] items-center justify-center gap-1 rounded-full border border-cyan-300/30 bg-cyan-300/10 px-2 py-1 text-center font-[family-name:var(--font-geist-mono)] text-[0.56rem] leading-tight text-cyan-200 transition hover:border-cyan-300/60 hover:bg-cyan-300/20 sm:min-h-0 sm:gap-1.5 sm:whitespace-nowrap sm:px-3 sm:py-1.5 sm:text-xs"
            >
              <Icon className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span className="text-white/55">{shortLabel}</span>
              <span className="text-cyan-300/30">·</span>
              {price}
            </Link>
          ))}
        </div>

        <div
          className="animate-hero-rise mt-5 grid w-full max-w-sm grid-cols-3 items-start gap-2 font-[family-name:var(--font-geist-mono)] text-[0.58rem] uppercase tracking-[0.12em] text-white/35 sm:mt-7 sm:flex sm:w-auto sm:max-w-none sm:items-center sm:gap-6 sm:text-xs sm:tracking-[0.15em]"
          style={{ animationDelay: "1.35s" }}
        >
          <span className="text-balance">
            <AnimatedCounter end={yearsOfExperience} />
            {t.hero.statYears} {t.hero.statCode}
          </span>
          <span className="hidden text-white/15 sm:inline">/</span>
          <span className="text-balance">
            <AnimatedCounter end={projects.length} />
            {t.hero.statCreated} {t.hero.statProducts}
          </span>
          <span className="hidden text-white/15 sm:inline">/</span>
          <span className="text-balance">
            <AnimatedCounter end={16} />
            {t.hero.statLived} {t.hero.statCountries}
          </span>
        </div>

        <div className="animate-hero-rise mt-5 sm:mt-6" style={{ animationDelay: "1.45s" }}>
          <SocialLinks />
        </div>
      </main>

      <section
        id="como-trabajo"
        className="relative z-10 mx-auto w-full max-w-2xl scroll-mt-24 px-6 pb-32 pt-8"
      >
        <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-[-0.02em] text-white sm:text-3xl">
          {t.homeIntro.title}
        </h2>
        <div className="mt-6 space-y-4 text-sm leading-relaxed text-white/60 sm:text-base">
          {t.homeIntro.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <ul className="mt-8 flex flex-col gap-2 text-sm">
          {priceItems.map(({ entry, label }) => (
            <li key={entry.id}>
              <Link
                href={`/${locale}/services/${entry.slug[locale]}`}
                className="text-cyan-200/80 underline decoration-cyan-300/30 underline-offset-4 transition hover:text-cyan-100 hover:decoration-cyan-300/70"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
