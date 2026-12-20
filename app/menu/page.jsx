"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Minus, Phone, Plus } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { useLang } from "@/lib/LanguageContext";
import { MENU, TAGS } from "@/lib/menu";
import { BIZ, waLink } from "@/lib/constants";

function CategoryNav({ lang }) {
  const [active, setActive] = useState(null);

  return (
    <div className="sticky top-16 z-30 bg-ink border-b border-line">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="no-scrollbar flex gap-2.5 overflow-x-auto py-3.5">
          {MENU.map((cat) => (
            <a
              key={cat.id}
              href={`#${cat.id}`}
              onClick={() => setActive(cat.id)}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold whitespace-nowrap border transition ${
                active === cat.id
                  ? "bg-flame text-ink border-flame"
                  : "border-line bg-coal text-sand hover:text-cream hover:border-flame/40"
              }`}
            >
              {cat.name[lang]}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

function ItemCard({ item, lang, t }) {
  const [qty, setQty] = useState(1);
  const tag = item.tag ? TAGS[item.tag] : null;
  const total = item.price * qty;
  const href = waLink(
    t.menuPage.waItem(item.name[lang], item.price, qty, total)
  );

  return (
    <div className="card-hover rounded-2xl border border-line bg-panel p-4 sm:p-5 flex flex-col">
      <div className="flex flex-wrap items-center gap-2">
        <h3 className="font-semibold text-base sm:text-lg">
          {item.name[lang]}
        </h3>
        {tag && (
          <span className="rounded-full bg-flame/12 border border-flame/30 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-flame">
            {tag[lang]}
          </span>
        )}
      </div>
      <p className="mt-1.5 text-sm text-sand leading-relaxed flex-1">
        {item.desc[lang]}
      </p>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-display font-bold text-lg text-gradient-flame">
            {item.price}
            <span className="text-xs text-sand font-sans font-semibold"> DH</span>
          </p>
          {qty > 1 && (
            <p className="text-xs font-semibold text-sand">
              {t.menuPage.totalLabel(total)}
            </p>
          )}
        </div>

        <div className="flex items-center gap-2.5 ml-auto">
          {/* Quantity stepper */}
          <div
            className="flex items-center rounded-full border border-line bg-coal p-1"
            role="group"
            aria-label={t.menuPage.qtyLabel}
          >
            <button
              type="button"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              disabled={qty <= 1}
              aria-label={t.menuPage.decrease}
              className="grid place-items-center w-7 h-7 rounded-full text-sand hover:text-flame disabled:opacity-40 disabled:hover:text-sand transition-colors"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span
              className="w-7 text-center text-sm font-bold tabular-nums text-cream"
              aria-live="polite"
            >
              {qty}
            </span>
            <button
              type="button"
              onClick={() => setQty((q) => Math.min(20, q + 1))}
              aria-label={t.menuPage.increase}
              className="grid place-items-center w-7 h-7 rounded-full text-sand hover:text-flame transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-wa px-4 py-2 text-sm font-bold text-ink hover:brightness-110 transition"
          >
            <WhatsAppIcon className="w-4 h-4" />
            {t.menuPage.order}
          </a>
        </div>
      </div>
    </div>
  );
}

export default function MenuPage() {
  const { lang, t } = useLang();

  return (
    <>
      <Navbar />
      <main className="pt-16">
        {/* Header */}
        <div className="ember-bg">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10 sm:py-14">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-sm text-sand hover:text-flame transition"
            >
              <ArrowLeft className="w-4 h-4" />
              {t.menuPage.back}
            </Link>
            <p className="mt-6 text-sm font-semibold tracking-[0.2em] uppercase text-flame">
              {t.menuPage.eyebrow}
            </p>
            <h1 className="mt-3 font-display text-4xl sm:text-5xl font-bold tracking-tight">
              {t.menuPage.title}
            </h1>
            <p className="mt-4 max-w-xl text-sand leading-relaxed">
              {t.menuPage.sub}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={BIZ.phoneHref}
                className="inline-flex items-center gap-2 rounded-full border border-line bg-coal px-4 py-2 text-sm text-sand hover:text-flame transition"
              >
                <Phone className="w-4 h-4" />
                {BIZ.phoneDisplay}
              </a>
            </div>
          </div>
        </div>

        <CategoryNav lang={lang} />

        {/* Categories */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 pb-24">
          {MENU.map((cat) => (
            <section key={cat.id} id={cat.id} className="scroll-mt-36 pt-12 sm:pt-16">
              <div className="flex items-end justify-between gap-4 flex-wrap">
                <div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                    {cat.name[lang]}
                  </h2>
                  <p className="mt-1.5 text-sm text-sand">{cat.tagline[lang]}</p>
                </div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={cat.image}
                  alt={cat.name[lang]}
                  className="hidden sm:block w-28 h-20 object-cover rounded-2xl border border-line"
                />
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {cat.items.map((item) => (
                  <ItemCard key={item.id} item={item} lang={lang} t={t} />
                ))}
              </div>
            </section>
          ))}

          <p className="mt-14 text-center text-xs text-sand/60">
            {t.menuPage.note}
          </p>

          {/* Drinks & desserts — ask for the day's selection */}
          <div className="mt-8 grid gap-5 sm:grid-cols-3 rounded-3xl border border-line bg-panel overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/desserts.jpg"
              alt={t.menuPage.dayTitle}
              className="h-40 sm:h-full w-full object-cover sm:col-span-1"
            />
            <div className="sm:col-span-2 p-6 sm:p-8 flex flex-col justify-center gap-3">
              <h2 className="font-display text-xl sm:text-2xl font-bold">
                {t.menuPage.dayTitle}
              </h2>
              <p className="text-sm text-sand leading-relaxed">
                {t.menuPage.dayText}
              </p>
              <a
                href={waLink(t.menuPage.waDay)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex w-fit items-center gap-2 rounded-full bg-wa px-5 py-2.5 text-sm font-bold text-ink hover:brightness-110 transition"
              >
                <WhatsAppIcon className="w-4 h-4" />
                {t.menuPage.dayCta}
              </a>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
