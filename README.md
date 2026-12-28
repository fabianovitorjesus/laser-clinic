# Laser Clinic

Landing page da Laser Clinic, em Aracaju. Next.js, Tailwind CSS e agendamento pelo WhatsApp.

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run typecheck
npm run build
```

## Onde mexer

- `lib/site.ts`: telefone, endereço, horários e mensagens do WhatsApp
- `lib/content.ts`: serviços, passo a passo e perguntas
- `app/globals.css`: cores, tipografia e formas da marca
- `components/`: uma seção da página por arquivo

## Deploy

Importe o repositório na Vercel, sem configuração extra. Com domínio próprio, defina `NEXT_PUBLIC_SITE_URL` (ex.: `https://exemplo.com.br`).

O kit de marca fica só na máquina local, em `laser_clinic_marca/`, e é ignorado pelo Git.
