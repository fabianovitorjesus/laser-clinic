import { Faq } from "@/components/faq";
import { FirstVisit } from "@/components/first-visit";
import { Footer } from "@/components/footer";
import { Gift } from "@/components/gift";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Location } from "@/components/location";
import { Services } from "@/components/services";
import { StructuredData } from "@/components/structured-data";
import { FloatingWhatsApp } from "@/components/whatsapp-link";

export default function Home() {
  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-cream focus:px-4 focus:py-3 focus:text-wine"
      >
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero />
        <Services />
        <FirstVisit />
        <Gift />
        <Faq />
        <Location />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <StructuredData />
    </>
  );
}
