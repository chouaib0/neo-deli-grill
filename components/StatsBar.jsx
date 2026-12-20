"use client";

import { useLang } from "@/lib/LanguageContext";

export default function StatsBar() {
  const { t } = useLang();

  return (
    <section className="border-y border-line bg-coal/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-line">
          {t.stats.map((s, i) => (
            <div
              key={i}
              className="px-4 sm:px-6 py-6 sm:py-8 text-center md:text-left"
            >
              <p className="font-display text-2xl sm:text-3xl font-bold text-gradient-flame">
                {s.value}
              </p>
              <p className="mt-1 text-xs sm:text-sm text-sand">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
