import { firstVisit } from "@/lib/content";

export function FirstVisit() {
  return (
    <section id="primeira-visita" aria-labelledby="primeira-visita-titulo">
      <div className="wrap grid gap-12 py-20 lg:grid-cols-2 lg:gap-16 lg:py-32">
        <div>
          <h2 id="primeira-visita-titulo" className="font-display text-title text-wine">
            Antes do procedimento, uma boa conversa
          </h2>
          <p className="mt-6 max-w-[34rem] text-lg leading-relaxed">
            Tem café, cobertor aquecido na maca e gente que escuta. A avaliação é gratuita e serve para você entender o
            que faz sentido para o seu corpo, sem pressa.
          </p>
        </div>

        <ol>
          {firstVisit.map((step, index) => (
            <li key={step.name} className="flex gap-6 border-t border-wine/30 py-6 last:border-b">
              <span aria-hidden="true" className="w-8 shrink-0 font-display text-4xl leading-none text-terracotta">
                {index + 1}
              </span>
              <div>
                <h3 className="font-display text-2xl leading-tight text-wine">{step.name}</h3>
                <p className="mt-1 leading-relaxed">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
