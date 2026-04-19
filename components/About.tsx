"use client";

import Image from "next/image";
import { useLang } from "@/lib/LanguageProvider";

export function About() {
  const { t } = useLang();
  return (
    <section id="about" className="py-20 sm:py-28">
      <div className="container-x grid lg:grid-cols-2 gap-12 items-center">
        <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-soft">
          <Image
            src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1200&q=80"
            alt="Safia bakery interior"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
            loading="lazy"
          />
        </div>
        <div>
          <span className="text-accent uppercase tracking-widest text-sm">{t.about.kicker}</span>
          <h2 className="section-title mt-3">{t.about.title}</h2>
          <p className="mt-5 text-chocolate/80 leading-relaxed text-lg">{t.about.text}</p>
          <div className="mt-8 grid grid-cols-3 gap-6">
            {[
              { n: "15+", l: "yil / лет" },
              { n: "12", l: "filial / филиалов" },
              { n: "100+", l: "mahsulot / продуктов" },
            ].map((s) => (
              <div key={s.l} className="text-center">
                <div className="font-serif text-3xl text-chocolate">{s.n}</div>
                <div className="text-xs text-chocolate/60 uppercase tracking-wider">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
