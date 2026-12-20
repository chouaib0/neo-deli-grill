"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Flame, Menu as MenuIcon, X, Phone } from "lucide-react";
import { useLang } from "@/lib/LanguageContext";
import { BIZ, waLink, DEFAULT_WA_MESSAGE } from "@/lib/constants";
import WhatsAppIcon from "./WhatsAppIcon";

export default function Navbar() {
  const { lang, setLang, t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "/#concept", label: t.nav.concept },
    { href: "/menu", label: t.nav.menu },
    { href: "/#avis", label: t.nav.reviews },
    { href: "/#contact", label: t.nav.contact },
  ];

  const waHref = waLink(DEFAULT_WA_MESSAGE[lang]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-[background-color,border-color,box-shadow] duration-300 ${
        scrolled || open
          ? "bg-ink border-b border-line shadow-lg shadow-black/30"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex h-16 items-center justify-between gap-3">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <span className="grid place-items-center w-9 h-9 rounded-xl bg-gradient-to-br from-amber to-ember text-ink shadow-lg shadow-flame/20">
              <Flame className="w-5 h-5" strokeWidth={2.4} />
            </span>
            <span className="font-display font-bold tracking-tight text-lg leading-none">
              NEO&nbsp;DELI
              <span className="block text-[10px] font-semibold tracking-[0.28em] text-flame">
                GRILL
              </span>
            </span>
          </Link>

          {/* Desktop links */}
          <nav className="hidden md:flex items-center gap-7 text-sm text-sand">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="hover:text-cream transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          {/* Right cluster */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Lang toggle */}
            <div className="hidden sm:flex items-center rounded-full border border-line bg-coal/70 p-0.5 text-xs font-bold">
              <button
                onClick={() => setLang("fr")}
                className={`px-2.5 py-1 rounded-full transition-colors ${
                  lang === "fr"
                    ? "bg-flame text-ink"
                    : "text-cream/80 hover:text-cream"
                }`}
              >
                FR
              </button>
              <button
                onClick={() => setLang("en")}
                className={`px-2.5 py-1 rounded-full transition-colors ${
                  lang === "en"
                    ? "bg-flame text-ink"
                    : "text-cream/80 hover:text-cream"
                }`}
              >
                EN
              </button>
            </div>

            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-wa px-4 py-2 text-sm font-bold text-ink hover:brightness-110 transition"
            >
              <WhatsAppIcon className="w-4 h-4" />
              {t.nav.order}
            </a>

            {/* Mobile burger */}
            <button
              className="md:hidden grid place-items-center w-10 h-10 rounded-xl border border-line bg-coal/70"
              onClick={() => setOpen((o) => !o)}
              aria-label={t.nav.openMenu}
              aria-expanded={open}
            >
              {open ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile panel */}
      {open && (
        <div className="md:hidden border-t border-line bg-ink">
          <div className="px-4 py-4 space-y-1">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-3 py-3 text-base text-cream hover:bg-coal"
              >
                {l.label}
              </Link>
            ))}
            <div className="flex items-center gap-3 pt-3">
              <div className="flex items-center rounded-full border border-line bg-coal p-0.5 text-xs font-semibold">
                <button
                  onClick={() => setLang("fr")}
                  className={`px-3 py-1.5 rounded-full ${
                    lang === "fr" ? "bg-flame text-ink" : "text-sand"
                  }`}
                >
                  FR
                </button>
                <button
                  onClick={() => setLang("en")}
                  className={`px-3 py-1.5 rounded-full ${
                    lang === "en" ? "bg-flame text-ink" : "text-sand"
                  }`}
                >
                  EN
                </button>
              </div>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-wa px-4 py-2.5 text-sm font-bold text-ink"
              >
                <WhatsAppIcon className="w-4 h-4" />
                {t.nav.order}
              </a>
            </div>
            <a
              href={BIZ.phoneHref}
              className="flex items-center gap-2 px-3 pt-3 text-sm text-sand"
            >
              <Phone className="w-4 h-4" /> {BIZ.phoneDisplay}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
