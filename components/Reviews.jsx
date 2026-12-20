"use client";

import { ExternalLink, BadgeCheck, Star } from "lucide-react";
import InstagramIcon from "./InstagramIcon";
import { useLang } from "@/lib/LanguageContext";
import { BIZ } from "@/lib/constants";
import Stars from "./Stars";

export default function Reviews() {
  const { lang, t } = useLang();

  return (
    <section id="avis" className="relative py-16 sm:py-24 scroll-mt-20 border-t border-line overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 h-72 w-72 sm:h-96 sm:w-96 rounded-full bg-flame/8 blur-3xl"
      />
      <div className="relative mx-auto max-w-3xl px-4 sm:px-6 text-center">
        <p className="text-sm font-semibold tracking-[0.2em] uppercase text-flame">
          {t.reviews.eyebrow}
        </p>
        <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight">
          {t.reviews.title}
        </h2>

        <div className="mt-10 rounded-[2rem] border border-line bg-panel px-6 py-10 sm:px-12">
          <p className="font-display text-6xl sm:text-7xl font-bold text-gradient-flame leading-none">
            {String(BIZ.rating).replace(".", lang === "fr" ? "," : ".")}
          </p>
          <div className="mt-4 flex justify-center">
            <Stars rating={BIZ.rating} size={26} />
          </div>
          <p className="mt-4 text-sand">
            {BIZ.reviews.toLocaleString(lang === "fr" ? "fr-FR" : "en-US")}{" "}
            {t.reviews.basedOn}
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-2.5">
            {t.reviews.themes.map((theme) => (
              <span
                key={theme}
                className="inline-flex items-center gap-1.5 rounded-full border border-line bg-coal px-3.5 py-1.5 text-xs sm:text-sm text-cream"
              >
                <BadgeCheck className="w-3.5 h-3.5 text-leaf" />
                {theme}
              </span>
            ))}
          </div>

          <div className="mt-9 flex flex-col sm:flex-row justify-center gap-3">
            <a
              href={BIZ.reviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber to-ember px-6 py-3 text-sm font-bold text-ink hover:brightness-110 transition"
            >
              <Star className="w-4 h-4 fill-ink" />
              {t.reviews.writeReview}
            </a>
            <a
              href={BIZ.maps}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-cream px-6 py-3 text-sm font-bold text-ink hover:bg-white transition"
            >
              <ExternalLink className="w-4 h-4" />
              {t.reviews.viewGoogle}
            </a>
            <a
              href={BIZ.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-line bg-coal px-6 py-3 text-sm font-semibold text-cream hover:border-flame/50 hover:text-flame transition"
            >
              <InstagramIcon className="w-4 h-4" />
              {BIZ.instagramHandle}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
