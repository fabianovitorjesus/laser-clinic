// Textos da página. Só entra aqui o que a clínica divulga hoje.
// Fora de propósito até a clínica confirmar: preços, equipamentos (HAKON, Cryotecar),
// protocolos corporais, harmonização, nutrição, número de sessões, cuidados depois do laser,
// contraindicações, nota do Google e depoimentos.
// Combos de spa mudam a cada campanha, por isso não aparecem com nome nem preço.

export type Service = { name: string; description: string };

export const servicesIntro =
  "A Laser Clinic é uma clínica de estética na 13 de Julho, em Aracaju. Aqui você faz depilação a laser, limpeza de pele, massagem relaxante, drenagem linfática e outros cuidados para o rosto e o corpo.";

export const laserPoints: Service[] = [
  {
    name: "Avaliação antes de tudo",
    description: "Olhamos pele, pelo e região do corpo para dizer se o laser é indicado e como seria o seu plano.",
  },
  {
    name: "Cuidado com cada tom de pele",
    description: "O fototipo muda a forma de aplicar o laser. Por isso ele entra na conversa desde o começo.",
  },
  {
    name: "Menos lâmina na rotina",
    description: "Lâmina pode cortar, irritar e encravar. A ideia do laser é você depender cada vez menos dela.",
  },
];

export const laserAreas = "Axilas, buço, pescoço, braços, abdômen, costas, virilha e pernas.";

export const facialServices: Service[] = [
  { name: "Limpeza de pele", description: "Remove cravos e impurezas e deixa a pele respirar." },
  { name: "Revitalização facial", description: "Para a pele que anda cansada e sem viço." },
  { name: "Peeling de diamante", description: "Esfoliação que renova a superfície e suaviza a textura." },
];

export const manualServices: Service[] = [
  { name: "Massagem relaxante", description: "Ritmo lento para desacelerar, com opção de pedras quentes." },
  { name: "Drenagem linfática", description: "Toque leve, para quem sente o corpo inchado." },
  { name: "Massagem modeladora", description: "Movimentos firmes, com foco no contorno do corpo." },
  { name: "Liberação miofascial", description: "Pressão direcionada para rigidez e tensão muscular." },
  { name: "Ventosaterapia", description: "Sucção com ventosas nas áreas mais tensas." },
  { name: "Spa dos pés", description: "Uma pausa para quem passa o dia em pé." },
];

export const firstVisit: Service[] = [
  { name: "Você chama no WhatsApp", description: "Conta o que procura e escolhe o melhor horário." },
  { name: "A gente escuta", description: "Sua rotina, seu objetivo e o que já tentou antes." },
  { name: "Avaliamos com calma", description: "Pele, pelo e região, com espaço para todas as perguntas." },
  { name: "Você decide", description: "Sai com uma indicação feita para você e começa quando quiser." },
];

export const faq: { question: string; answer: string }[] = [
  {
    question: "Depilação a laser dói?",
    answer:
      "Varia de pessoa para pessoa e de região para região. Muita gente descreve como um estalo de elástico ou um calorzinho rápido na pele. Se você tem receio, conta pra gente na avaliação.",
  },
  {
    question: "Quantas sessões eu vou precisar?",
    answer:
      "Depende da região, do tipo de pelo e da sua pele, e pode haver manutenção depois. Na avaliação você recebe uma estimativa para o seu caso.",
  },
  {
    question: "Minha pele é negra ou sensível. Posso fazer?",
    answer:
      "Existem opções de laser para diferentes tons de pele, mas a indicação e o ajuste precisam ser individuais. Avise sobre alergias, manchas, tratamentos e remédios em uso para a equipe avaliar com segurança.",
  },
  {
    question: "Como me preparo para a sessão de laser?",
    answer:
      "Evite sol direto e ácidos na região por pelo menos 7 dias e troque a cera e a pinça pela lâmina. Raspe no dia anterior ou no mesmo dia. Venha com a pele limpa, sem desodorante, maquiagem, óleo ou hidratante. Se usa ácido com receita, fale antes com quem receitou.",
  },
  {
    question: "Quanto custa?",
    answer:
      "O valor depende do procedimento e da região. A avaliação é gratuita, e pelo WhatsApp a equipe passa os valores e as condições do momento.",
  },
];
