"use client";

import { useLang } from "@/lib/LanguageProvider";

const Icons = [
  (
    <svg key="1" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M12 2v6M5 9c0-3 3-5 7-5s7 2 7 5-2 4-7 4-7-1-7-4z" />
      <path d="M5 13c0 4 3 7 7 7s7-3 7-7" />
    </svg>
  ),
  (
    <svg key="2" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M12 2c2 4 6 6 6 11a6 6 0 11-12 0c0-5 4-7 6-11z" />
    </svg>
  ),
  (
    <svg key="3" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="6" width="18" height="14" rx="2" />
      <path d="M3 10h18M8 6V4M16 6V4" />
    </svg>
  ),
  (
    <svg key="4" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M3 21V10l9-6 9 6v11" />
      <path d="M9 21v-6h6v6" />
    </svg>
  ),
];

export function WhySafia() {
  const { t } = useLang();
  return (
    <section className="py-20 sm:py-28">
      <div className="container-x">
        <h2 className="section-title text-center">{t.why.title}</h2>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.why.items.map((it, i) => (
            <div key={it.title} className="bg-white rounded-2xl p-6 shadow-soft text-center">
              <div className="mx-auto h-12 w-12 grid place-items-center rounded-full bg-accent/15 text-accent">
                {Icons[i]}
              </div>
              <h3 className="mt-4 font-serif text-lg text-chocolate">{it.title}</h3>
              <p className="mt-2 text-sm text-chocolate/70">{it.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
