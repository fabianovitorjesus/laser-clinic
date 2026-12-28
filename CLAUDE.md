@AGENTS.md

# Laser Clinic

Landing page de página única. Ação principal: agendar avaliação gratuita no WhatsApp. O tráfego vem do Instagram, então o celular vem primeiro.

## Comandos

`npm run dev`, `npm run lint`, `npm run typecheck`, `npm run build`. Rode os três últimos antes de commitar.

## Convenções

- Textos em português, em `lib/content.ts`. Dados da clínica e links do WhatsApp em `lib/site.ts`. Não repetir esses dados nos componentes.
- Server Components por padrão. Só `components/header.tsx` é client, por causa do menu.
- Cores só pelos tokens de `app/globals.css` (`wine`, `olive`, `terracotta`, `moss`, `mauve`, `sand`, `khaki`, `cream`, `paper`). As cores padrão do Tailwind estão desligadas.
- Texto sobre `terracotta` usa `paper` ou `cream`: `khaki` não tem contraste suficiente.
- Forma da marca: `leaf-*`, com dois cantos arredondados e dois retos. Não usar `rounded-*` genérico em botão ou moldura.
- `components/brand.tsx` e `public/estampa.svg` saíram dos vetores oficiais. Não redesenhar.

## Conteúdo

- Tom acolhedor, em "você" e "a gente". Sem emoji e sem travessão.
- Não inventar serviço, preço, depoimento, nota ou resultado. Não prometer "zero dor" ou "definitivo".
- Depoimento, antes e depois e foto de pessoa só entram com autorização.

## Limites

- O repositório é público: nada de kit de marca, briefing, dado pessoal ou credencial.
