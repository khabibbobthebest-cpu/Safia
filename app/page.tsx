import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Categories } from "@/components/Categories";
import { Featured } from "@/components/Featured";
import { Locations } from "@/components/Locations";
import { WhySafia } from "@/components/WhySafia";
import { Promo } from "@/components/Promo";
import { Testimonials } from "@/components/Testimonials";
import { Footer } from "@/components/Footer";

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Categories />
        <Featured />
        <Locations />
        <WhySafia />
        <Promo />
        <Testimonials />
      </main>
      <Footer />
    </>
  );
}
