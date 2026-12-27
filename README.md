# Tarot Italia

Sito di letture di tarocchi di Maria Teresa Rogani, online e dal vivo.
Le pagine sono in italiano: Home, Letture (con schede dedicate), Servizi,
Chi sono, Diario (articoli), Contatti e una guida di stile su `/styleguide`.

## Sviluppo locale

```sh
bun install
bun run dev        # http://localhost:5302 (Vite + Worker in workerd)
bun run build      # dist/client (file statici) + dist/designer_portfolio/index.js (Worker)
bun run typecheck
```

## Dove stanno i contenuti

- **`src/data.ts` contiene tutti i testi, le letture, gli articoli e le foto.**
  - `SITE`: nome, introduzione, contatti reali (email, telefono, WhatsApp, studio a Macerata).
  - `PROJECTS`: le 6 letture. `featured: true` mette una lettura in evidenza in home.
  - `SERVICES`, `PROCESS`, `ENGAGEMENTS`, `ABOUT`, `POSTS`: le altre pagine.
  - `PROJECT_TYPES`, `BUDGETS`, `TIMELINES`: le scelte del modulo di contatto.
- **Immagini.** Passano tutte da `PHOTOS` in `src/data.ts`. I file attuali in
  `public/images/` sono segnaposto del template: sostituiscili con foto vere e
  aggiorna gli `alt`.
- **Pagine** in `src/pages/`, rotte in `src/App.tsx` (react-router).

## API

Le rotte stanno in `src/server/app.ts`:

- `GET /api/health` risponde `{ ok: true }`.
- `POST /api/enquiries` valida il modulo di richiesta e risponde `201` con un
  riferimento, `422` con `fieldErrors` o `400` se il corpo non è un oggetto JSON.
- `POST /api/subscribe` valida l'iscrizione alla newsletter (`201` o `422`).
- Qualsiasi altra `/api/*` risponde `404` in JSON.

Le stesse rotte girano in due modi:

- **Worker Cloudflare** (`src/worker/index.ts`): in locale con `bun run dev` e
  su Freebuff Sites. Serve anche i file statici.
- **Funzioni serverless Vercel** (`api/health.ts`, `api/enquiries.ts`,
  `api/subscribe.ts`): usano lo stesso `app` di Hono.

Al momento le richieste non vengono salvate né inviate via email: il modulo
restituisce solo il riferimento. Per collegare un servizio email o un database
basta modificare `src/server/app.ts`.

## GitHub e Vercel

- Repository GitHub: **`freebuff-tarot-italia`** (nuovo repository; il prefisso
  `freebuff` lo distingue dagli altri progetti).
- Hosting: **Vercel**, collegato al repository GitHub.
- `vercel.json` imposta installazione con Bun, build `bun run build`, cartella
  di output `dist/client` e rewrite SPA verso `/index.html`.
- Su Vercel gli ambienti sono automatici: ogni push su un ramo diverso da
  `main` crea un'anteprima (Preview), mentre `main` va in produzione
  (Production). Per ora non servono variabili d'ambiente né segreti.
- Comandi per pubblicare il codice in un repository nuovo (dopo aver creato il
  repository vuoto `freebuff-tarot-italia` su GitHub):

```sh
git add -A
git commit -m "Sito Tarot Italia pronto per Vercel"
git remote add origin https://github.com/<utente>/freebuff-tarot-italia.git
git push -u origin HEAD:main
```

## Cosa salva il browser

Tutto in `localStorage` (chiavi in `src/lib/storage.ts`): letture salvate, il
tipo di modulo di contatto in bozza e l'iscrizione alla newsletter.

## Nota su Freebuff Sites

Il file `deploy.json` resta per l'anteprima su Freebuff Sites. Non serve a
Vercel, che usa `vercel.json`.
