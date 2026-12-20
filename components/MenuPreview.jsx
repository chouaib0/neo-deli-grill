"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useLang } from "@/lib/LanguageContext";
import { MENU } from "@/lib/menu";

export default function MenuPreview() {
  const { t } = useLang();
  const lang = t.code;

  return (
    <section id="menu" className="relative py-16 sm:py-24 scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold tracking-[0.2em] uppercase text-flame">
            {t.menuPreview.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight">
            {t.menuPreview.title}
          </h2>
          <p className="mt-4 text-sand leading-relaxed">{t.menuPreview.sub}</p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {MENU.map((cat) => (
            <Link
              key={cat.id}
              href={`/menu#${cat.id}`}
              className="card-hover group relative rounded-3xl overflow-hidden border border-line bg-panel"
            >
              <div className="relative h-48 sm:h-52 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={cat.image}
                  alt={cat.name[lang]}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-panel via-transparent to-transparent" />
              </div>
              <div className="relative -mt-6 px-5 pb-5">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-xl font-bold">
                    {cat.name[lang]}
                  </h3>
                  <span className="grid place-items-center w-8 h-8 rounded-full border border-line bg-ink/80 text-flame group-hover:bg-flame group-hover:text-ink transition">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-sand line-clamp-2">
                  {cat.tagline[lang]}
                </p>
                <p className="mt-3 text-xs text-sand/70">
                  {cat.items.length} {t.menuPreview.itemsCount}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber to-ember px-7 py-3.5 text-sm sm:text-base font-bold text-ink hover:brightness-110 transition"
          >
            {t.menuPreview.viewAll}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
