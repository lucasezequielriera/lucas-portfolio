"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { Home, Fingerprint, LayoutGrid, Newspaper, MessageCircle } from "lucide-react";
import { getDictionary, type Locale } from "@/lib/dictionaries";
import { getLandingBySlug } from "@/lib/seo-landings";
import { useContactDrawer } from "@/components/contact/contact-drawer-context";
import { Logo } from "@/components/brand/logo";

/**
 * Swapping locale used to always drop you on that locale's home page,
 * losing whatever you were reading. Every route keeps the same slug across
 * locales except /services/[slug] (its slugs are translated per locale), so
 * that's the one case that needs a lookup instead of a straight re-prefix.
 */
function localizedPath(pathname: string, currentLocale: Locale, targetLocale: Locale): string {
  const segments = pathname.split("/").filter(Boolean);
  const rest = segments.slice(1); // drop the current locale segment

  if (rest[0] === "services" && rest[1]) {
    const entry = getLandingBySlug(currentLocale, rest[1]);
    if (entry) {
      return `/${targetLocale}/services/${entry.slug[targetLocale]}`;
    }
  }

  return rest.length > 0 ? `/${targetLocale}/${rest.join("/")}` : `/${targetLocale}`;
}

export function DockNav({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const pathname = usePathname();
  const { open: openContact } = useContactDrawer();
  const [hovered, setHovered] = useState<string | null>(null);
  const prefersReduced = useReducedMotion();
  const currentLocaleLabel = locale.toUpperCase();

  const homeLabel = locale === "es" ? "Inicio" : locale === "fr" ? "Accueil" : "Home";

  const items = [
    { key: "home", href: `/${locale}`, label: homeLabel, icon: Home },
    { key: "about", href: `/${locale}/sobre-mi`, label: t.nav.sobreMi, icon: Fingerprint },
    { key: "work", href: `/${locale}/proyectos`, label: t.nav.proyectos, icon: LayoutGrid },
    { key: "blog", href: `/${locale}/blog`, label: t.nav.blog, icon: Newspaper },
  ];

  const isActive = (href: string) => pathname === href;

  return (
    <>
      <div className="fixed left-4 top-4 z-40 sm:left-6 sm:top-6">
        <Link
          href={`/${locale}`}
          aria-label="Lucas Riera"
          className="opacity-90 transition hover:opacity-100"
        >
          <Logo size="md" priority />
        </Link>
      </div>

      <div className="fixed right-4 top-4 z-40 flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] p-1 backdrop-blur-xl sm:right-6 sm:top-6">
        {(["es", "en", "fr"] as const).map((loc) => (
          <Link
            key={loc}
            href={localizedPath(pathname, locale, loc)}
            onClick={() => {
              document.cookie = `locale=${loc};path=/;max-age=31536000`;
            }}
            className={`inline-flex min-h-9 min-w-9 items-center justify-center rounded-full px-2.5 text-[0.65rem] font-medium tracking-wide transition ${
              currentLocaleLabel === loc.toUpperCase()
                ? "bg-white/10 text-white"
                : "text-white/50 hover:text-white/80"
            }`}
          >
            {loc.toUpperCase()}
          </Link>
        ))}
      </div>

      <nav
        aria-label={t.nav.mainNav}
        className="fixed bottom-4 left-1/2 z-40 -translate-x-1/2 sm:bottom-6"
      >
        <div className="flex items-center gap-0.5 rounded-full border border-white/10 bg-white/[0.04] p-1.5 shadow-[0_0_40px_-14px_rgba(255,255,255,0.25)] backdrop-blur-xl">
          {items.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <Link
                key={item.key}
                href={item.href}
                onMouseEnter={() => setHovered(item.key)}
                onMouseLeave={() => setHovered(null)}
                onFocus={() => setHovered(item.key)}
                onBlur={() => setHovered(null)}
                aria-current={active ? "page" : undefined}
                // El único contenido es un icono y un tooltip que sólo existe al
                // pasar el ratón: sin esto el enlace no tiene nombre accesible.
                aria-label={item.label}
                className="relative flex h-10 w-10 items-center justify-center rounded-full transition sm:h-11 sm:w-11"
              >
                {active && (
                  <motion.span
                    layoutId="dock-active"
                    transition={prefersReduced ? { duration: 0 } : { type: "spring", stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-white/10"
                  />
                )}
                <Icon
                  aria-hidden="true"
                  className={`relative z-10 h-4 w-4 transition ${
                    active ? "text-cyan-300" : "text-white/50 hover:text-white/90"
                  }`}
                />
                {hovered === item.key && (
                  <motion.span
                    aria-hidden="true"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={prefersReduced ? { duration: 0 } : undefined}
                    className="absolute -top-8 whitespace-nowrap rounded-md bg-black/80 px-2 py-1 font-[family-name:var(--font-geist-mono)] text-[0.62rem] uppercase tracking-wider text-white/80"
                  >
                    {item.label}
                  </motion.span>
                )}
              </Link>
            );
          })}
          <div className="mx-1 h-6 w-px bg-white/10" />
          <button
            type="button"
            onMouseEnter={() => setHovered("contact")}
            onMouseLeave={() => setHovered(null)}
            onFocus={() => setHovered("contact")}
            onBlur={() => setHovered(null)}
            onClick={openContact}
            aria-label={t.nav.contacto}
            className="relative flex h-10 w-10 items-center justify-center rounded-full bg-cyan-300/10 transition hover:bg-cyan-300/20 sm:h-11 sm:w-11"
          >
            <MessageCircle aria-hidden="true" className="h-4 w-4 text-cyan-300 transition hover:text-cyan-200" />
            {hovered === "contact" && (
              <motion.span
                aria-hidden="true"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={prefersReduced ? { duration: 0 } : undefined}
                className="absolute -top-8 whitespace-nowrap rounded-md bg-black/80 px-2 py-1 font-[family-name:var(--font-geist-mono)] text-[0.62rem] uppercase tracking-wider text-white/80"
              >
                {t.nav.contacto}
              </motion.span>
            )}
          </button>
        </div>
      </nav>
    </>
  );
}
