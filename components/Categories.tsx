"use client";

import Image from "next/image";
import { useLang } from "@/lib/LanguageProvider";

const images = {
  bread: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80",
  cakes: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80",
  desserts: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=900&q=80",
  pastries: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=80",
  coffee: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80",
  seasonal: "https://images.unsplash.com/photo-1517433670267-08bbd4be890f?auto=format&fit=crop&w=900&q=80",
};

export function Categories() {
  const { t } = useLang();
  const keys = ["bread", "cakes", "desserts", "pastries", "coffee", "seasonal"] as const;
  return (
    <section id="menu" className="py-20 sm:py-28 bg-cream/40">
      <div className="container-x">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="section-title">{t.categories.title}</h2>
          <p className="mt-3 text-chocolate/70">{t.categories.subtitle}</p>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {keys.map((k) => {
            const item = t.categories.items[k];
            return (
              <article
                key={k}
                className="group bg-white rounded-2xl overflow-hidden shadow-soft hover:-translate-y-1 transition-transform"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={images[k]}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-xl text-chocolate">{item.title}</h3>
                  <p className="mt-2 text-chocolate/70 text-sm">{item.desc}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
