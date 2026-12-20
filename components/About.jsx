"use client";

import { Flame, Sprout, Clock } from "lucide-react";
import { useLang } from "@/lib/LanguageContext";

export default function About() {
  const { t } = useLang();
  const icons = [Flame, Sprout, Clock];

  return (
    <section id="concept" className="relative py-16 sm:py-24 scroll-mt-20 border-t border-line bg-coal/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Image */}
          <div className="relative">
            <div className="rounded-[2rem] overflow-hidden border border-line">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/interior.jpg"
                alt="Intérieur chaleureux du Neo Deli Grill"
                className="w-full h-[300px] sm:h-[420px] object-cover"
              />
            </div>
            <div className="absolute -bottom-5 -right-3 sm:-right-6 rounded-2xl bg-gradient-to-br from-flame to-ember px-5 py-4 text-ink shadow-xl shadow-flame/25">
              <p className="font-display text-2xl sm:text-3xl font-bold leading-none">
                215
              </p>
              <p className="mt-1 text-[11px] font-bold tracking-wide uppercase">
                Bd d'Anfa · Maarif
              </p>
            </div>
          </div>

          {/* Copy */}
          <div className="max-w-xl">
            <p className="text-sm font-semibold tracking-[0.2em] uppercase text-flame">
              {t.about.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight">
              {t.about.title}
            </h2>
            <p className="mt-5 text-sand leading-relaxed">{t.about.p1}</p>
            <p className="mt-4 text-sand leading-relaxed">{t.about.p2}</p>

            <ul className="mt-8 space-y-4">
              {t.about.bullets.map((b, i) => {
                const Icon = icons[i];
                return (
                  <li key={i} className="flex items-start gap-4">
                    <span className="mt-0.5 grid place-items-center w-10 h-10 shrink-0 rounded-xl bg-flame/12 border border-flame/25 text-flame">
                      <Icon className="w-5 h-5" />
                    </span>
                    <div>
                      <p className="font-semibold">{b.t}</p>
                      <p className="mt-0.5 text-sm text-sand">{b.d}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
