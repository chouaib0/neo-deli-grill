"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useLang } from "@/lib/LanguageContext";
import { waLink, DEFAULT_WA_MESSAGE } from "@/lib/constants";
import WhatsAppIcon from "./WhatsAppIcon";

export default function FloatingWhatsApp() {
  const pathname = usePathname();
  const { lang } = useLang();
  const [show, setShow] = useState(false);

  // The menu page has its own cart bar with a WhatsApp CTA.
  const isMenuPage = pathname === "/menu";

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (isMenuPage) return null;

  return (
    <a
      href={waLink(DEFAULT_WA_MESSAGE[lang])}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp"
      className={`fixed bottom-5 right-5 z-40 grid place-items-center w-14 h-14 rounded-full bg-wa text-ink shadow-xl shadow-black/40 hover:scale-105 hover:brightness-110 transition-all duration-300 ${
        show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
      }`}
    >
      <WhatsAppIcon className="w-7 h-7" />
    </a>
  );
}
