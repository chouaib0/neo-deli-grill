"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { DICT } from "./i18n";

const LangCtx = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState("fr");

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem("nd-lang");
      if (stored === "en" || stored === "fr") setLang(stored);
    } catch {}
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem("nd-lang", lang);
    } catch {}
    document.documentElement.lang = lang === "en" ? "en" : "fr";
  }, [lang]);

  const value = {
    lang,
    setLang,
    t: DICT[lang],
    toggle: () => setLang((l) => (l === "fr" ? "en" : "fr")),
  };

  return <LangCtx.Provider value={value}>{children}</LangCtx.Provider>;
}

export const useLang = () => useContext(LangCtx);
