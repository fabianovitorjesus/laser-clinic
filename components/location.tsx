import { site } from "@/lib/site";
import { WhatsAppLink } from "./whatsapp-link";

export function Location() {
  const { address, hours, phone } = site;

  return (
    <section id="onde-fica" aria-labelledby="onde-fica-titulo" className="bg-khaki text-wine">
      <div className="wrap grid gap-12 py-20 lg:grid-cols-[1.5fr_1fr] lg:gap-16 lg:py-28">
        <div>
          <h2 id="onde-fica-titulo" className="font-display text-title">
            Seu momento pode começar com uma conversa
          </h2>
          <p className="mb-8 mt-6 max-w-[34rem] text-lg leading-relaxed">
            Mande uma mensagem, escolha um horário e venha conhecer a clínica na 13 de Julho.
          </p>
          <WhatsAppLink origin="geral" tone="wine">
            Agendar minha avaliação gratuita
          </WhatsAppLink>
        </div>

        <div className="space-y-8">
          <address className="not-italic leading-relaxed">
            <h3 className="mb-2 font-display text-2xl">Onde fica</h3>
            {address.street}
            <br />
            {address.district}, {address.city}/{address.state}
            <br />
            CEP {address.zip}
            <p className="mt-2">{address.references}</p>
            <a
              href={address.mapsUrl}
              target="_blank"
              rel="noopener"
              className="mt-2 inline-block py-2 font-normal underline underline-offset-4 hover:text-olive"
            >
              Como chegar
              <span className="sr-only"> (abre o Google Maps)</span>
            </a>
          </address>

          <div>
            <h3 className="mb-2 font-display text-2xl">Horários</h3>
            <dl>
              {hours.map((slot) => (
                <div key={slot.label} className="flex justify-between gap-6 border-t border-wine/30 py-3">
                  <dt>{slot.label}</dt>
                  <dd className="font-normal">{slot.value}</dd>
                </div>
              ))}
              <div className="flex justify-between gap-6 border-y border-wine/30 py-3">
                <dt>WhatsApp</dt>
                <dd className="font-normal">{phone.label}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
