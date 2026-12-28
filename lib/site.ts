// Dados da clínica. WhatsApp, Instagram e endereço conferidos com o cartão de visitas do kit.

export const site = {
  name: "Laser Clinic",
  title: "Depilação a laser e estética em Aracaju | Laser Clinic",
  description:
    "Depilação a laser, limpeza de pele, massagem relaxante e drenagem linfática na 13 de Julho, em Aracaju. Agende sua avaliação gratuita pelo WhatsApp.",
  // Troque por NEXT_PUBLIC_SITE_URL na Vercel quando o domínio próprio existir.
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
  phone: { e164: "+5579999585980", label: "(79) 99958-5980" },
  instagram: { url: "https://www.instagram.com/laserclinicaju", label: "@laserclinicaju" },
  address: {
    street: "Av. Anísio Azevedo, 331, loja 2",
    district: "13 de Julho",
    city: "Aracaju",
    state: "SE",
    zip: "49020-243",
    references: "Perto do Batistão, em frente ao canal.",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=" +
      encodeURIComponent("Laser Clinic, Av. Anísio Azevedo, 331, 13 de Julho, Aracaju - SE, 49020-243"),
  },
  // CONFIRMAR com a clínica: horário veio de ficha pública, não do kit.
  hours: [
    { label: "Segunda a sexta", value: "8h às 19h", days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "19:00" },
    { label: "Sábado", value: "8h às 15h", days: ["Saturday"], opens: "08:00", closes: "15:00" },
  ],
};

/** Mensagem pronta por origem, para a clínica saber de qual parte da página veio o contato. */
const messages = {
  geral: "Olá! Vim pelo site e quero agendar minha avaliação gratuita.",
  laser: "Olá! Vim pelo site e quero agendar uma avaliação gratuita para depilação a laser.",
  facial: "Olá! Vim pelo site e quero saber mais sobre os cuidados faciais.",
  terapias: "Olá! Vim pelo site e quero saber mais sobre as massagens e terapias manuais.",
  presente: "Olá! Vim pelo site e quero dar um momento de spa de presente.",
  duvida: "Olá! Vim pelo site e fiquei com uma dúvida.",
} as const;

export type WhatsAppOrigin = keyof typeof messages;

export function whatsappUrl(origin: WhatsAppOrigin) {
  return `https://wa.me/${site.phone.e164.slice(1)}?text=${encodeURIComponent(messages[origin])}`;
}
