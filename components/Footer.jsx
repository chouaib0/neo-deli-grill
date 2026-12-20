"use client";

import Link from "next/link";
import { Flame, Phone, MapPin } from "lucide-react";
import InstagramIcon from "./InstagramIcon";
import { useLang } from "@/lib/LanguageContext";
import { BIZ } from "@/lib/constants";
import WhatsAppIcon from "./WhatsAppIcon";

export default function Footer() {
  const { t } = useLang();
  const year = new Date().getFullYear();

  const navLinks = [
    { href: "/#menu", label: t.nav.menu },
    { href: "/#concept", label: t.nav.concept },
    { href: "/#avis", label: t.nav.reviews },
    { href: "/#contact", label: t.nav.contact },
  ];

  return (
    <footer className="border-t border-line bg-coal/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12 sm:py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="max-w-xs">
            <div className="flex items-center gap-2">
              <span className="grid place-items-center w-9 h-9 rounded-xl bg-gradient-to-br from-amber to-ember text-ink">
                <Flame className="w-5 h-5" strokeWidth={2.4} />
              </span>
              <span className="font-display font-bold tracking-tight text-lg leading-none">
                NEO&nbsp;DELI
                <span className="block text-[10px] font-semibold tracking-[0.28em] text-flame">
                  GRILL
                </span>
              </span>
            </div>
            <p className="mt-4 text-sm text-sand leading-relaxed">
              {t.footer.tagline}
            </p>
            <a
              href={BIZ.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-line bg-ink px-4 py-2 text-sm text-cream hover:border-flame/50 hover:text-flame transition"
            >
              <InstagramIcon className="w-4 h-4" />
              {BIZ.instagramHandle}
            </a>
          </div>

          {/* Nav */}
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-sand">
              {t.footer.navTitle}
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-cream/90 hover:text-flame transition">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-sand">
              {t.footer.contactTitle}
            </p>
            <ul className="mt-4 space-y-2.5 text-sm space-x-reverse">
              <li>
                <a
                  href={BIZ.phoneHref}
                  className="flex items-center gap-2 text-cream/90 hover:text-flame transition"
                >
                  <Phone className="w-4 h-4 text-flame shrink-0" />
                  {BIZ.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={BIZ.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-cream/90 hover:text-flame transition"
                >
                  <WhatsAppIcon className="w-4 h-4 text-wa shrink-0" />
                  WhatsApp
                </a>
              </li>
              <li className="flex items-start gap-2 text-cream/90">
                <MapPin className="w-4 h-4 text-flame shrink-0 mt-0.5" />
                <span>{BIZ.address}</span>
              </li>
            </ul>
          </div>

          {/* Hours / place */}
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-sand">
              {t.location.hoursLabel}
            </p>
            <p className="mt-4 text-sm text-cream/90">{t.location.hoursValue}</p>
            <p className="mt-1 text-xs text-sand/70">
              {t.location.hoursNote}
            </p>
            <p className="mt-3 text-sm text-cream/90">{BIZ.addressShort}, Maarif · Anfa</p>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-line flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-sand/70">
          <p>{t.footer.smallprint}</p>
          <p>
            © {year} Neo Deli Grill — {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
