"use client";

import { useLang } from "@/lib/LanguageProvider";

export function Testimonials() {
  const { t } = useLang();
  return (
    <section className="py-20 sm:py-28 bg-cream/40">
      <div className="container-x">
        <h2 className="section-title text-center">{t.testimonials.title}</h2>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.testimonials.items.map((it) => (
            <figure key={it.name} className="bg-white rounded-2xl p-6 shadow-soft">
              <div className="text-accent text-2xl leading-none">“</div>
              <blockquote className="mt-2 text-chocolate/80 text-sm leading-relaxed">{it.text}</blockquote>
              <figcaption className="mt-4 flex items-center gap-3">
                <div className="h-9 w-9 rounded-full bg-chocolate text-cream grid place-items-center font-serif">
                  {it.name.charAt(0)}
                </div>
                <span className="text-sm font-medium text-chocolate">{it.name}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
