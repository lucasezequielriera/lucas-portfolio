"use client";

import { getDictionary, type Locale } from "@/lib/dictionaries";

export function TestimonialsPanel({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <div className="flex h-full flex-col justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-4">
        <div className="space-y-2.5">
          <blockquote className="text-xs leading-relaxed text-white/70 sm:text-sm" lang="en">
            &ldquo;Lucas is a highly capable developer and analyst who consistently demonstrated
            strong leadership and deep technical insight regarding best practices. He excels at
            troubleshooting complex issues and effectively conveying clear timelines to business
            partners.&rdquo;
          </blockquote>
          <p className="text-[0.68rem] text-white/50">{t.testimonials.maryContext}</p>
        </div>
        <div className="flex items-center gap-3 border-t border-white/10 pt-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-xs font-semibold text-white/70">
            MS
          </div>
          <div>
            <p className="text-xs font-medium text-white">Mary Sanchez</p>
            <p className="text-[0.65rem] text-white/50">{t.testimonials.maryRole}</p>
          </div>
        </div>
      </div>
      <div className="flex h-full flex-col justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-4">
        <div className="space-y-2.5">
          <blockquote className="text-xs leading-relaxed text-white/70 sm:text-sm" lang="en">
            &ldquo;I strongly recommend Lucas based on our collaboration across multiple projects.
            His excellent communication skills, collaborative mindset, and meticulous attention to
            detail consistently lead to positive and successful outcomes.&rdquo;
          </blockquote>
        </div>
        <div className="flex items-center gap-3 border-t border-white/10 pt-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-cyan-400/10 text-xs font-semibold text-cyan-300">
            NS
          </div>
          <div>
            <p className="text-xs font-medium text-white">Nicolas Soroka</p>
            <p className="text-[0.65rem] text-white/50">{t.testimonials.nicolasRole}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
