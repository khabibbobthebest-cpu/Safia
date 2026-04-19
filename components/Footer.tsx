"use client";

import { useLang } from "@/lib/LanguageProvider";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function Footer() {
  const { t } = useLang();
  return (
    <footer id="contact" className="bg-chocolate text-cream">
      <div className="container-x py-16 grid md:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-block h-9 w-9 rounded-full bg-cream text-chocolate grid place-items-center font-serif text-lg">
              S
            </span>
            <span className="font-serif text-2xl">Safia</span>
          </div>
          <p className="mt-4 text-cream/80 text-sm leading-relaxed">{t.footer.tagline}</p>
          <div className="mt-5">
            <LanguageSwitcher />
          </div>
        </div>

        <div>
          <h4 className="font-serif text-lg mb-4">{t.footer.contacts}</h4>
          <ul className="space-y-2 text-cream/80 text-sm">
            <li>+998 71 200 00 00</li>
            <li>hello@safia.uz</li>
            <li>Tashkent, Uzbekistan</li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-lg mb-4">{t.footer.hours}</h4>
          <ul className="space-y-2 text-cream/80 text-sm">
            <li>Mon — Fri: 08:00 — 23:00</li>
            <li>Sat — Sun: 09:00 — 23:00</li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-lg mb-4">{t.footer.social}</h4>
          <div className="flex gap-3">
            {["Instagram", "Facebook", "Telegram"].map((s) => (
              <a
                key={s}
                href="#"
                aria-label={s}
                className="h-10 w-10 grid place-items-center rounded-full bg-cream/10 hover:bg-cream/20 transition"
              >
                <span className="text-xs">{s.charAt(0)}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-cream/10">
        <div className="container-x py-6 text-xs text-cream/60 flex flex-col sm:flex-row justify-between gap-2">
          <span>© {new Date().getFullYear()} Safia. {t.footer.rights}.</span>
          <span>Tashkent · Uzbekistan</span>
        </div>
      </div>
    </footer>
  );
}
