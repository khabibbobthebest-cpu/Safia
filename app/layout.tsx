import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/lib/LanguageProvider";

const inter = Inter({ subsets: ["latin", "cyrillic"], variable: "--font-sans", display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin", "cyrillic"], variable: "--font-serif", display: "swap" });

export const metadata: Metadata = {
  title: "Safia — Toshkentdagi nonvoyxona | Пекарня в Ташкенте",
  description:
    "Safia — har kuni yangi pishiriqlar, tortlar, desertlar va qahva. Свежая выпечка, торты, десерты и кофе каждый день в Ташкенте.",
  keywords: ["Safia", "bakery Tashkent", "пекарня Ташкент", "tortlar", "торты", "выпечка"],
  openGraph: {
    title: "Safia Bakery",
    description: "Har kuni yangi pishiriqlar / Свежая выпечка каждый день",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uz" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
