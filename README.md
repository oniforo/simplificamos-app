# simplificamos.app

A Next.js app that calculates a Brazilian company's *Simples Nacional* tax
liability: pick the applicable annex (tax bracket table), enter revenue and
payroll figures, and get the effective tax rate and the breakdown of taxes
owed (IRPJ, CSLL, COFINS, PIS, CPP, ICMS/ISS) for the period.

## Stack

- [Next.js 13](https://nextjs.org/) (App Router)
- [MUI](https://mui.com/) + [Emotion](https://emotion.sh/) for components/styling
- [Tailwind CSS](https://tailwindcss.com/) for utility classes
- [Jest](https://jestjs.io/) for tests
- [pnpm](https://pnpm.io/) as the package manager

## Getting started

Install dependencies and run the dev server:

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000/calculadora](http://localhost:3000/calculadora) to
use the calculator.

Other scripts:

```bash
pnpm build   # production build
pnpm start   # run the production build
pnpm lint    # run eslint
pnpm test    # run jest
```

## Project structure

- `src/app/calculadora/` — the calculator wizard (5 steps: Abertura, Mês de
  apuração, Receitas e anexo, Total devido, Resumo da apuração) and its
  supporting utils.
- `src/app/api/simplificamos/` — the `POST /api/simplificamos` route and the
  `Simplificamos` class that performs the effective-rate calculation.
- `src/app/data/` — CNAE codes and the Simples Nacional bracket tables
  (`anexo1`–`anexo5`) with their revenue-range lookups, used by the
  calculation engine.
- `src/app/components/` — shared UI, e.g. `TaxDistributionTable`.
- `src/components/` — a generic MUI app-shell (AppBar, Drawer, Stepper) used
  on the homepage (`/`); its step components are placeholder content, not the
  tax calculator.
- `src/app/page.js` — homepage, renders the MUI app shell.
- `src/app/layout.js` — root layout, fonts, and metadata.
