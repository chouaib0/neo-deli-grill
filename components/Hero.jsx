"use client";

import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { useLang } from "@/lib/LanguageContext";
import { BIZ, waLink, DEFAULT_WA_MESSAGE } from "@/lib/constants";
import WhatsAppIcon from "./WhatsAppIcon";
import Stars from "./Stars";

export default function Hero() {
  const { lang, t } = useLang();
  const waHref = waLink(DEFAULT_WA_MESSAGE[lang]);

  return (
    <section className="ember-bg relative overflow-hidden pt-16">
      {/* decorative glow blob */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] h-[34rem] w-[34rem] rounded-full bg-flame/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center py-14 sm:py-20 lg:py-24">
          {/* Copy */}
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-line bg-coal/70 px-3.5 py-1.5 text-xs sm:text-sm text-sand">
              <MapPin className="w-3.5 h-3.5 text-flame" />
              {t.hero.eyebrow}
            </div>

            <h1 className="mt-5 font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-bold leading-[1.06] tracking-tight">
              {t.hero.titleA}
              <br />
              <span className="text-gradient-flame">{t.hero.titleB}</span>
            </h1>

            <p className="mt-5 text-base sm:text-lg text-sand leading-relaxed">
              {t.hero.sub}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full bg-wa px-6 py-3.5 text-sm sm:text-base font-bold text-ink hover:brightness-110 hover:shadow-lg hover:shadow-wa/25 transition"
              >
                <WhatsAppIcon className="w-5 h-5" />
                {t.hero.ctaOrder}
              </a>
              <Link
                href="/menu"
                className="inline-flex items-center gap-2 rounded-full border border-line bg-coal/70 px-6 py-3.5 text-sm sm:text-base font-semibold text-cream hover:border-flame/50 hover:text-flame transition"
              >
                {t.hero.ctaMenu}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Rating strip */}
            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-sand">
              <div className="flex items-center gap-2">
                <Stars rating={BIZ.rating} size={17} />
                <span className="font-semibold text-cream">
                  {String(BIZ.rating).replace(".", lang === "fr" ? "," : ".")}
                </span>
              </div>
              <span className="text-line">|</span>
              <span>
                {BIZ.reviews.toLocaleString(lang === "fr" ? "fr-FR" : "en-US")}{" "}
                {t.hero.reviewsOn}
              </span>
            </div>
          </div>

          {/* Visual */}
          <div className="relative">
            <div className="relative rounded-[2rem] overflow-hidden border border-line glow-flame">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/hero.jpg"
                alt="Tacos, sandwich deli, frites et salade — Neo Deli Grill"
                className="w-full h-[300px] sm:h-[400px] lg:h-[480px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />

              {/* floating rating card */}
              <div className="absolute bottom-4 left-4 right-4 sm:left-6 sm:right-auto rounded-2xl bg-ink/80 backdrop-blur-md border border-line px-5 py-4">
                <Stars rating={BIZ.rating} size={15} />
                <p className="mt-1.5 text-sm font-semibold text-cream">
                  {String(BIZ.rating).replace(".", lang === "fr" ? "," : ".")}{" "}
                  <span className="font-normal text-sand">
                    ·{" "}
                    {BIZ.reviews.toLocaleString(
                      lang === "fr" ? "fr-FR" : "en-US"
                    )}{" "}
                    {t.hero.reviewsOn}
                  </span>
                </p>
              </div>
            </div>

            {/* open badge */}
            <div className="absolute top-4 right-4 rounded-full bg-ink/70 backdrop-blur-md border border-leaf/30 px-3.5 py-1.5 text-xs font-semibold text-leaf flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-leaf animate-pulse" />
              {t.hero.openNow}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
