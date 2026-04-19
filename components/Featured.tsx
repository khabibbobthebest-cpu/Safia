"use client";

import Image from "next/image";
import { useLang } from "@/lib/LanguageProvider";

const imgs = [
  "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1608198093002-ad4e005484ec?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1558636508-e0db3814bd1d?auto=format&fit=crop&w=900&q=80",
];

export function Featured() {
  const { t } = useLang();
  return (
    <section className="py-20 sm:py-28">
      <div className="container-x">
        <div className="flex items-end justify-between gap-6 mb-10">
          <h2 className="section-title">{t.featured.title}</h2>
        </div>

        <div className="-mx-4 sm:mx-0 overflow-x-auto scroll-smooth snap-x snap-mandatory">
          <div className="flex gap-6 px-4 sm:px-0 pb-4">
            {t.featured.items.map((p, i) => (
              <article
                key={p.name}
                className="snap-start shrink-0 w-72 bg-white rounded-2xl overflow-hidden shadow-soft"
              >
                <div className="relative aspect-square">
                  <Image
                    src={imgs[i % imgs.length]}
                    alt={p.name}
                    fill
                    sizes="288px"
                    className="object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-serif text-lg text-chocolate">{p.name}</h3>
                  <div className="mt-1 text-accent font-medium">{p.price}</div>
                  <button className="mt-4 w-full btn-outline py-2 text-sm">{t.featured.cta}</button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
