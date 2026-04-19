"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { defaultLocale, getDictionary, Locale, Dictionary } from "@/lib/i18n";

type Ctx = {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: Dictionary;
};

const LangContext = createContext<Ctx | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(defaultLocale);

  useEffect(() => {
    const saved = (typeof window !== "undefined" && localStorage.getItem("safia_locale")) as Locale | null;
    if (saved === "uz" || saved === "ru") setLocaleState(saved);
  }, []);

  const setLocale = (l: Locale) => {
    setLocaleState(l);
    if (typeof window !== "undefined") localStorage.setItem("safia_locale", l);
    document.documentElement.lang = l;
  };

  return (
    <LangContext.Provider value={{ locale, setLocale, t: getDictionary(locale) }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used inside LanguageProvider");
  return ctx;
}
