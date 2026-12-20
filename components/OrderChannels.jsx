"use client";

import { Phone, MapPin, Bike } from "lucide-react";
import { useLang } from "@/lib/LanguageContext";
import { BIZ, waLink, DEFAULT_WA_MESSAGE } from "@/lib/constants";
import WhatsAppIcon from "./WhatsAppIcon";

export default function OrderChannels() {
  const { lang, t } = useLang();
  const waHref = waLink(DEFAULT_WA_MESSAGE[lang]);

  return (
    <section className="relative py-16 sm:py-24 border-t border-line bg-coal/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold tracking-[0.2em] uppercase text-flame">
            {t.order.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight">
            {t.order.title}
          </h2>
          <p className="mt-4 text-sand leading-relaxed">{t.order.sub}</p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {/* WhatsApp — emphasized */}
          <div className="card-hover relative rounded-3xl border border-wa/35 bg-gradient-to-b from-wa/12 to-panel p-6 sm:p-7">
            <span className="grid place-items-center w-12 h-12 rounded-2xl bg-wa text-ink">
              <WhatsAppIcon className="w-6 h-6" />
            </span>
            <h3 className="mt-5 font-display text-xl font-bold">
              {t.order.waTitle}
            </h3>
            <p className="mt-2 text-sm text-sand leading-relaxed">
              {t.order.waDesc}
            </p>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-wa px-5 py-2.5 text-sm font-bold text-ink hover:brightness-110 transition"
            >
              <WhatsAppIcon className="w-4 h-4" />
              {t.order.waCta}
            </a>
          </div>

          {/* Phone */}
          <div className="card-hover rounded-3xl border border-line bg-panel p-6 sm:p-7">
            <span className="grid place-items-center w-12 h-12 rounded-2xl bg-flame/12 border border-flame/25 text-flame">
              <Phone className="w-6 h-6" />
            </span>
            <h3 className="mt-5 font-display text-xl font-bold">
              {t.order.phoneTitle}
            </h3>
            <p className="mt-2 text-sm text-sand leading-relaxed">
              {t.order.phoneDesc}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={BIZ.phoneHref}
                className="inline-flex items-center gap-2 rounded-full border border-line bg-coal px-5 py-2.5 text-sm font-semibold hover:border-flame/50 hover:text-flame transition"
              >
                {t.order.phoneCta}
              </a>
              <span className="inline-flex items-center text-sm text-sand">
                {BIZ.phoneDisplay}
              </span>
            </div>
          </div>

          {/* On-site */}
          <div className="card-hover rounded-3xl border border-line bg-panel p-6 sm:p-7">
            <span className="grid place-items-center w-12 h-12 rounded-2xl bg-flame/12 border border-flame/25 text-flame">
              <MapPin className="w-6 h-6" />
            </span>
            <h3 className="mt-5 font-display text-xl font-bold">
              {t.order.onsiteTitle}
            </h3>
            <p className="mt-2 text-sm text-sand leading-relaxed">
              {t.order.onsiteDesc}
            </p>
            <a
              href={BIZ.mapsDirections}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-line bg-coal px-5 py-2.5 text-sm font-semibold hover:border-flame/50 hover:text-flame transition"
            >
              {t.order.onsiteCta}
            </a>
          </div>
        </div>

        <p className="mt-8 flex items-center justify-center gap-2 text-sm text-sand">
          <Bike className="w-4 h-4 text-flame" />
          {t.order.glovoNote}
        </p>
      </div>
    </section>
  );
}
