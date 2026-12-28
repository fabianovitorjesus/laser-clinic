import type { ReactNode } from "react";
import { whatsappUrl, type WhatsAppOrigin } from "@/lib/site";
import { WhatsAppIcon } from "./brand";

const tones = {
  khaki: "bg-khaki text-wine hover:bg-cream",
  cream: "bg-cream text-wine hover:bg-khaki",
  wine: "bg-wine text-cream hover:bg-olive",
};

type WhatsAppLinkProps = {
  origin: WhatsAppOrigin;
  tone: keyof typeof tones;
  children: ReactNode;
};

export function WhatsAppLink({ origin, tone, children }: WhatsAppLinkProps) {
  return (
    <a
      href={whatsappUrl(origin)}
      target="_blank"
      rel="noopener"
      className={`leaf-5 inline-flex min-h-14 items-center gap-3 px-6 py-3 font-normal transition-colors ${tones[tone]}`}
    >
      <WhatsAppIcon className="size-5 shrink-0" />
      {children}
      <span className="sr-only">(abre o WhatsApp)</span>
    </a>
  );
}

export function FloatingWhatsApp() {
  return (
    <aside aria-label="Contato rápido" className="fixed bottom-5 right-5 z-20">
      <a
        href={whatsappUrl("geral")}
        target="_blank"
        rel="noopener"
        aria-label="Agendar avaliação gratuita no WhatsApp"
        className="leaf-5 grid size-14 place-items-center border border-wine bg-khaki text-wine transition-colors hover:bg-cream"
      >
        <WhatsAppIcon className="size-7" />
      </a>
    </aside>
  );
}
