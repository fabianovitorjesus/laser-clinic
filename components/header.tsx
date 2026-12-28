"use client";

import { useEffect, useRef, useState } from "react";
import { whatsappUrl } from "@/lib/site";
import { Wordmark } from "./brand";

const links = [
  { href: "#procedimentos", label: "Procedimentos" },
  { href: "#primeira-visita", label: "Primeira visita" },
  { href: "#duvidas", label: "Dúvidas" },
  { href: "#onde-fica", label: "Onde fica" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-30 bg-wine text-cream">
      <div className="wrap flex h-18 items-center justify-between gap-6">
        <a href="#conteudo" className="py-2 text-khaki">
          <Wordmark className="h-7 w-auto sm:h-8" />
        </a>

        <nav aria-label="Principal" className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="py-2 underline-offset-8 hover:underline">
              {link.label}
            </a>
          ))}
          <a
            href={whatsappUrl("geral")}
            target="_blank"
            rel="noopener"
            className="leaf-4 border border-khaki px-5 py-2.5 text-khaki transition-colors hover:bg-khaki hover:text-wine"
          >
            Agendar avaliação
          </a>
        </nav>

        <button
          ref={buttonRef}
          type="button"
          aria-expanded={open}
          aria-controls="menu-mobile"
          onClick={() => setOpen(!open)}
          className="-mr-3 min-h-11 px-3 lg:hidden"
        >
          {open ? "Fechar" : "Menu"}
        </button>
      </div>

      <nav
        id="menu-mobile"
        aria-label="Principal"
        hidden={!open}
        className="absolute inset-x-0 top-full border-b-8 border-t border-b-khaki border-t-khaki/30 bg-wine pb-6 lg:hidden"
      >
        <ul className="wrap">
          {links.map((link) => (
            <li key={link.href} className="border-b border-khaki/30">
              <a href={link.href} onClick={() => setOpen(false)} className="block py-4 font-display text-2xl">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
