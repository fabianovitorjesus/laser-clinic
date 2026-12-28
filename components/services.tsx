import { facialServices, laserAreas, laserPoints, manualServices, servicesIntro, type Service } from "@/lib/content";
import { WhatsAppLink } from "./whatsapp-link";

function ServiceList({ services, className = "" }: { services: Service[]; className?: string }) {
  return (
    <dl className={className}>
      {services.map((service) => (
        <div key={service.name} className="border-t border-current/30 py-5">
          <dt className="font-display text-2xl">{service.name}</dt>
          <dd className="mt-1 leading-relaxed">{service.description}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Services() {
  return (
    <section id="procedimentos" aria-labelledby="procedimentos-titulo">
      <div className="wrap py-16 lg:py-24">
        <h2 id="procedimentos-titulo" className="max-w-4xl font-display text-title text-wine">
          Do laser à massagem, o cuidado que o seu momento pede
        </h2>
        <p className="mt-6 max-w-[40rem] text-lg leading-relaxed">{servicesIntro}</p>
      </div>

      <article className="bg-terracotta text-paper">
        <div className="wrap grid gap-10 py-16 lg:grid-cols-2 lg:gap-16 lg:py-24">
          <div className="flex flex-col items-start">
            <h3 className="font-display text-title">Depilação a laser</h3>
            <p className="mt-5 max-w-[34rem] text-lg leading-relaxed">
              É daqui que vem o nosso nome. A primeira conversa é sempre para entender se o laser faz sentido para você.
            </p>
            <p className="mb-8 mt-4 max-w-[34rem] text-lg leading-relaxed">{laserAreas} Pensou em outra região? Pergunte pra gente.</p>
            <WhatsAppLink origin="laser" tone="cream">
              Avaliar para o laser
            </WhatsAppLink>
          </div>
          <ServiceList services={laserPoints} />
        </div>
      </article>

      <div className="grid lg:grid-cols-[2fr_3fr]">
        <article className="bg-olive text-cream">
          <div className="bleed-left flex h-full flex-col items-start py-16 lg:py-20">
            <h3 className="font-display text-4xl text-khaki">Estética facial</h3>
            <p className="mt-3 leading-relaxed">Para limpar, renovar e devolver luz ao rosto.</p>
            <ServiceList services={facialServices} className="mb-6 mt-8 w-full" />
            <div className="mt-auto">
              <WhatsAppLink origin="facial" tone="khaki">
                Cuidar do rosto
              </WhatsAppLink>
            </div>
          </div>
        </article>

        <article className="bg-sand text-wine">
          <div className="bleed-right flex h-full flex-col items-start py-16 lg:py-20">
            <h3 className="font-display text-4xl">Massagens e terapias manuais</h3>
            <p className="mt-3 leading-relaxed">Para aliviar a tensão, descansar ou só ter um tempo seu.</p>
            <ServiceList services={manualServices} className="mb-6 mt-8 grid w-full gap-x-10 sm:grid-cols-2" />
            <div className="mt-auto">
              <WhatsAppLink origin="terapias" tone="wine">
                Escolher minha massagem
              </WhatsAppLink>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
