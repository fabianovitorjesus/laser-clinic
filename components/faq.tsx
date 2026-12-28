import { faq } from "@/lib/content";
import { whatsappUrl } from "@/lib/site";

export function Faq() {
  return (
    <section id="duvidas" aria-labelledby="duvidas-titulo">
      <div className="wrap grid gap-10 py-20 lg:grid-cols-[1fr_1.6fr] lg:gap-16 lg:py-32">
        <div>
          <h2 id="duvidas-titulo" className="font-display text-title text-wine">
            O que todo mundo pergunta
          </h2>
          <p className="mt-5 leading-relaxed">
            Não achou a sua?{" "}
            <a
              href={whatsappUrl("duvida")}
              target="_blank"
              rel="noopener"
              className="font-normal text-wine underline underline-offset-4 hover:text-terracotta"
            >
              Pergunte no WhatsApp
            </a>
            .
          </p>
        </div>

        <div>
          {faq.map((item) => (
            <details key={item.question} className="group border-t border-wine/30 last:border-b">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-display text-2xl leading-tight text-wine [&::-webkit-details-marker]:hidden">
                {item.question}
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="size-6 shrink-0 fill-none stroke-current stroke-[1.5] transition-transform group-open:rotate-45"
                >
                  <path d="M12 4v16M4 12h16" />
                </svg>
              </summary>
              <p className="max-w-[40rem] pb-7 leading-relaxed">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
