import { WhatsAppLink } from "./whatsapp-link";

export function Gift() {
  return (
    <section aria-labelledby="presente-titulo" className="grid bg-wine text-cream lg:grid-cols-[1fr_2fr]">
      <div aria-hidden="true" className="h-36 border-khaki max-lg:border-b-8 lg:h-auto lg:border-r-8">
        <div className="estampa size-full bg-khaki" />
      </div>
      <div className="bleed-right py-16 lg:py-28">
        <h2 id="presente-titulo" className="max-w-3xl font-display text-title text-khaki">
          Tem presente que a pessoa usa. E tem presente que ela sente.
        </h2>
        <p className="mb-8 mt-6 max-w-[34rem] text-lg leading-relaxed">
          Dê um momento de spa para a sua mãe, para quem você ama ou para aquela amiga que nunca para. A gente ajuda você
          a montar.
        </p>
        <WhatsAppLink origin="presente" tone="khaki">
          Presentear alguém
        </WhatsAppLink>
      </div>
    </section>
  );
}
