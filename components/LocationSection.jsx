"use client";

import { MapPin, Clock, Phone, Navigation } from "lucide-react";
import { useLang } from "@/lib/LanguageContext";
import { BIZ } from "@/lib/constants";

export default function LocationSection() {
  const { t } = useLang();

  return (
    <section id="contact" className="relative py-16 sm:py-24 scroll-mt-20 border-t border-line">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold tracking-[0.2em] uppercase text-flame">
            {t.location.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight">
            {t.location.title}
          </h2>
        </div>

        <div className="mt-10 grid lg:grid-cols-5 gap-6">
          {/* Map */}
          <div className="lg:col-span-3 rounded-[2rem] overflow-hidden border border-line">
            <iframe
              title="Neo Deli Grill — 215 Bd d'Anfa, Casablanca"
              src={BIZ.osm}
              className="map-frame w-full h-[320px] sm:h-[420px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* Info cards */}
          <div className="lg:col-span-2 space-y-4">
            <div className="rounded-3xl border border-line bg-panel p-5 sm:p-6">
              <div className="flex items-start gap-4">
                <span className="grid place-items-center w-10 h-10 shrink-0 rounded-xl bg-flame/12 border border-flame/25 text-flame">
                  <MapPin className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-wide text-sand">
                    {t.location.addressLabel}
                  </p>
                  <p className="mt-1 font-semibold">{BIZ.address}</p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-line bg-panel p-5 sm:p-6">
              <div className="flex items-start gap-4">
                <span className="grid place-items-center w-10 h-10 shrink-0 rounded-xl bg-flame/12 border border-flame/25 text-flame">
                  <Clock className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-wide text-sand">
                    {t.location.hoursLabel}
                  </p>
                  <p className="mt-1 font-semibold">{t.location.hoursValue}</p>
                  <p className="mt-1 text-xs text-sand/70">
                    {t.location.hoursNote}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-line bg-panel p-5 sm:p-6">
              <div className="flex items-start gap-4">
                <span className="grid place-items-center w-10 h-10 shrink-0 rounded-xl bg-flame/12 border border-flame/25 text-flame">
                  <Phone className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-wide text-sand">
                    {t.location.phoneLabel}
                  </p>
                  <a
                    href={BIZ.phoneHref}
                    className="mt-1 block font-semibold hover:text-flame transition"
                  >
                    {BIZ.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>

            <a
              href={BIZ.mapsDirections}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber to-ember px-6 py-4 text-sm font-bold text-ink hover:brightness-110 transition"
            >
              <Navigation className="w-4 h-4" />
              {t.location.directions}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
