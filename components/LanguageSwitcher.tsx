"use client";

import { useLang } from "@/lib/LanguageProvider";
import { Locale } from "@/lib/i18n";

export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const { locale, setLocale } = useLang();
  const langs: Locale[] = ["uz", "ru"];
  return (
    <div className={`inline-flex items-center rounded-full border border-chocolate/20 bg-white/60 backdrop-blur p-1 ${className}`}>
      {langs.map((l) => (
        <button
          key={l}
          onClick={() => setLocale(l)}
          aria-label={`Switch to ${l.toUpperCase()}`}
          className={`px-3 py-1 text-sm rounded-full transition ${
            locale === l ? "bg-chocolate text-cream" : "text-chocolate hover:bg-chocolate/10"
          }`}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
