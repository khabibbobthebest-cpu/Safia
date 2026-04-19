"use client";

import Image from "next/image";
import { useLang } from "@/lib/LanguageProvider";

export function Hero() {
  const { t } = useLang();
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=2000&q=80"
          alt="Fresh pastries at Safia"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-chocolate/80 via-chocolate/50 to-transparent" />
      </div>

      <div className="relative container-x py-24 sm:py-32 lg:py-40 max-w-3xl">
        <span className="inline-block text-cream/90 tracking-widest uppercase text-xs mb-4">
          Safia · Tashkent
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-cream leading-tight">
          {t.hero.title}
        </h1>
        <p className="mt-5 text-cream/90 text-lg max-w-xl">{t.hero.subtitle}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#menu" className="btn-primary bg-cream text-chocolate hover:bg-white">
            {t.hero.ctaOrder}
          </a>
          <a
            href="#locations"
            className="btn-outline border-cream text-cream hover:bg-cream hover:text-chocolate"
          >
            {t.hero.ctaLocations}
          </a>
        </div>
      </div>
    </section>
  );
}
