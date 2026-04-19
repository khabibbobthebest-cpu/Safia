"use client";

import Image from "next/image";
import { useLang } from "@/lib/LanguageProvider";

export function Promo() {
  const { t } = useLang();
  return (
    <section className="py-20 sm:py-28">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-3xl shadow-soft">
          <div className="absolute inset-0">
            <Image
              src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=2000&q=80"
              alt="Promo cakes"
              fill
              sizes="100vw"
              className="object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-chocolate/85 to-chocolate/40" />
          </div>
          <div className="relative p-10 sm:p-16 max-w-xl text-cream">
            <span className="uppercase tracking-widest text-xs text-cream/80">{t.promo.kicker}</span>
            <h2 className="font-serif text-3xl sm:text-4xl mt-3">{t.promo.title}</h2>
            <p className="mt-4 text-cream/90">{t.promo.text}</p>
            <a href="#contact" className="btn-primary mt-6 bg-cream text-chocolate hover:bg-white">
              {t.promo.cta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
