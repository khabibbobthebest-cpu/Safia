"use client";

import { useLang } from "@/lib/LanguageProvider";

export function Locations() {
  const { t } = useLang();
  return (
    <section id="locations" className="py-20 sm:py-28 bg-cream/40">
      <div className="container-x">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="section-title">{t.locations.title}</h2>
          <p className="mt-3 text-chocolate/70">{t.locations.subtitle}</p>
        </div>

        <div className="mt-12 grid lg:grid-cols-2 gap-10">
          <div className="grid sm:grid-cols-2 gap-5">
            {t.locations.items.map((b) => (
              <div key={b.name} className="bg-white rounded-2xl p-6 shadow-soft">
                <div className="flex items-start gap-3">
                  <div className="h-9 w-9 grid place-items-center rounded-full bg-accent/15 text-accent">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 21s-7-7.5-7-12a7 7 0 1114 0c0 4.5-7 12-7 12z" />
                      <circle cx="12" cy="9" r="2.5" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-serif text-lg text-chocolate">{b.name}</h3>
                    <p className="mt-1 text-sm text-chocolate/70">{b.address}</p>
                    <p className="mt-2 text-xs text-chocolate/60">
                      {t.locations.hours}: <span className="text-chocolate font-medium">{b.hours}</span>
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-2xl overflow-hidden shadow-soft min-h-[360px] bg-white">
            <iframe
              title="Safia map"
              src="https://www.google.com/maps?q=Tashkent&output=embed"
              className="w-full h-full min-h-[360px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
