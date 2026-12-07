# Sito Trialfa

Angular 22 con pagine prerenderizzate (output statico), pensato per Azure Static Web Apps.

## Avvio in locale

```bash
nvm use
npm install
npm start
```

Il sito si apre su http://localhost:4200 e si ricarica a ogni modifica.

## Versione di produzione

```bash
npm run build
npm run preview
```

`build` genera le pagine statiche in `dist/trialfa-web/browser`, `preview` le serve su http://localhost:4300 così come andranno online.

## Dove si cambiano le cose

- Testi della home: `src/app/content/it.ts`
- Dati dell'attività (P. IVA, sede, email, link al calendario): `src/app/content/site.config.ts`
- Colori e caratteri: `src/styles.css`
- Privacy e dichiarazione di accessibilità: `src/app/pages/`

Quello tra parentesi quadre è ancora da compilare.

## Controlli prima di pubblicare

- Nessuna violazione axe (WCAG 2.1 A e AA) su tutte le pagine, desktop e mobile.
- Lighthouse mobile: performance, accessibilità, best practice e SEO almeno 95.
