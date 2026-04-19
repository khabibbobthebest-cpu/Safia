"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useLang } from "@/lib/LanguageProvider";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function Header() {
  const { t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#home", label: t.nav.home },
    { href: "#menu", label: t.nav.menu },
    { href: "#locations", label: t.nav.locations },
    { href: "#about", label: t.nav.about },
    { href: "#contact", label: t.nav.contact },
  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-all ${
        scrolled ? "bg-soft/90 backdrop-blur shadow-sm" : "bg-soft/60 backdrop-blur"
      }`}
    >
      <div className="container-x flex items-center justify-between h-16 sm:h-20">
        <Link href="#home" className="flex items-center gap-2" aria-label="Safia home">
          <span className="inline-block h-9 w-9 rounded-full bg-chocolate text-cream grid place-items-center font-serif text-lg">
            S
          </span>
          <span className="font-serif text-2xl text-chocolate">Safia</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8" aria-label="Primary">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-chocolate/80 hover:text-chocolate transition text-sm font-medium"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <LanguageSwitcher />
        </div>

        <button
          className="md:hidden text-chocolate"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-chocolate/10 bg-soft">
          <div className="container-x py-4 flex flex-col gap-3">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-chocolate/90 py-2 text-base font-medium"
              >
                {l.label}
              </a>
            ))}
            <LanguageSwitcher className="self-start" />
          </div>
        </div>
      )}
    </header>
  );
}
