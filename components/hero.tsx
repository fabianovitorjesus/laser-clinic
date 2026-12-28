import { Mark } from "./brand";
import { WhatsAppLink } from "./whatsapp-link";

export function Hero() {
  return (
    <section className="overflow-hidden bg-wine text-cream">
      <div className="wrap grid gap-12 pb-14 pt-10 sm:pt-14 lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-16 lg:py-14">
        <div>
          <h1 className="text-khaki">
            <span className="mb-4 block text-lg leading-snug sm:mb-5">Depilação a laser e estética em Aracaju</span>{" "}
            <span className="block font-display text-hero">Menos lâmina. Mais liberdade para viver a sua pele.</span>
          </h1>
          <p className="mt-6 max-w-[34rem] text-lg leading-relaxed sm:mt-8">
            Depilação a laser, estética facial e terapias manuais na 13 de Julho, em Aracaju. Tudo começa com uma
            avaliação gratuita, feita para você.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-5 sm:mt-10">
            <WhatsAppLink origin="geral" tone="khaki">
              Agendar minha avaliação gratuita
            </WhatsAppLink>
            <a href="#procedimentos" className="py-2 underline underline-offset-8 hover:text-khaki">
              Ver procedimentos
            </a>
          </div>
        </div>

        {/* Moldura do kit. Quando houver foto real da clínica, ela entra aqui no lugar do símbolo. */}
        <div className="leaf-28 relative h-64 overflow-hidden bg-khaki sm:h-96 lg:h-[min(38rem,70svh)] lg:rounded-br-[10rem] lg:rounded-tl-[10rem]">
          <Mark
            animated
            className="absolute left-1/2 top-1/2 w-[125%] max-w-none -translate-x-[46%] -translate-y-1/2 text-mauve lg:w-[150%]"
          />
        </div>
      </div>
    </section>
  );
}
