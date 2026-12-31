# Tarot Italia

Sito di letture di tarocchi di Maria Teresa Rogani, online e dal vivo.
Le pagine sono in italiano: Home, Letture (con schede dedicate), Servizi,
Chi sono, Quaderno (articoli, percorso `/diario`), Contatti e una guida di stile su `/styleguide`.

## Sviluppo locale

```sh
bun install
bun run dev        # http://localhost:5302 (Vite + Worker in workerd)
bun run build      # dist/client (file statici) + dist/tarot_italia/index.js (Worker)
bun run typecheck
```

## Dove stanno i contenuti

- **`src/data.ts` contiene tutti i testi, le letture, gli articoli e le foto.**
  - `SITE`: nome, introduzione, contatti reali (email, telefono, WhatsApp, studio a Macerata).
  - `SERVICES`, `PROCESS`, `ENGAGEMENTS`, `ABOUT`, `POSTS`: le altre pagine.
  - `PROJECT_TYPES`, `BUDGETS`, `TIMELINES`: le scelte del modulo di contatto.
- **Immagini.** Passano tutte da `PHOTOS` in `src/data.ts`. I file attuali in
  `public/images/` sono segnaposto del template: sostituiscili con foto vere e
  aggiorna gli `alt`.
- **Pagine** in `src/pages/`, rotte in `src/App.tsx` (react-router).

## API

Le rotte stanno in `src/server/app.ts`:

- `GET /api/health` risponde `{ ok: true }`.
- `GET /api/posts` legge il feed pubblico di Substack (`https://tarotitalia.substack.com/feed`), in cache per 5 minuti, e restituisce gli articoli del Diario in JSON. Il sito li mostra in `/diario` al posto degli articoli di esempio di `src/data.ts` (che restano come ripiego se Substack è vuoto o non risponde): la categoria viene dai tag Substack (`Arcani`, `Pratica`, `Diario`; altrimenti `Diario`), la copertina dall'immagine dell'articolo se c'è.
- `POST /api/enquiries` valida il modulo di richiesta e risponde `201` con un
  riferimento, `422` con `fieldErrors` o `400` se il corpo non è un oggetto JSON.
- `POST /api/subscribe` valida un'iscrizione (`201` o `422`); il sito ora non lo usa: la newsletter si gestisce su Substack (`SITE.substackSubscribe`).
- `GET /api/share?slug=…` restituisce l'HTML di un articolo con titolo, descrizione e copertina per l'anteprima dei link. Su Vercel la rotta `/diario/:slug` viene riscritta su `/api/share` (file `api/share.ts`; Vercel aggiunge `slug` come parametro); nel Worker la stessa cosa avviene in `src/worker/index.ts`.
- Qualsiasi altra `/api/*` risponde `404` in JSON.

Le stesse rotte girano in due modi:

- **Worker Cloudflare** (`src/worker/index.ts`): in locale con `bun run dev` e
  su Freebuff Sites. Serve anche i file statici. Gli asset mancanti (percorsi
  con estensione) rispondono `404`; le rotte senza estensione ricadono su
  `index.html` per il routing lato client.
- **Funzione serverless Vercel** (`api/[...path].ts`): unica funzione catch-all che
  usa lo stesso `app` di Hono per tutte le rotte `/api/*`.

Al momento le richieste non passano dal server: il modulo di contatto apre WhatsApp con il messaggio già scritto e un riferimento (es. `TI-ABC123`). Nel piè di pagina l'iscrizione rimanda alla newsletter di Substack. Per collegare un servizio email o un database basta modificare `src/server/app.ts`.

## GitHub e Vercel

- Repository GitHub: **`freebuff-tarot-italia`** (nuovo repository; il prefisso
  `freebuff` lo distingue dagli altri progetti).
- Hosting: **Vercel**, collegato al repository GitHub.
- `vercel.json` imposta installazione con Bun, build `bun run build`, cartella
  di output `dist/client` e rewrite SPA verso `/index.html` solo per i percorsi
  senza estensione. I file statici mancanti (immagini, CSS, JS, ecc.) restano
  `404`, così i link rotti sono rilevabili.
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
tipo di modulo di contatto in bozza e la lingua.

## Nota su Freebuff Sites

Il file `deploy.json` resta per l'anteprima su Freebuff Sites (`spa: false`):
la piattaforma non applica più un fallback automatico per tutti i percorsi;
il Worker (`src/worker/index.ts`) serve `index.html` solo per le rotte senza
estensione, mentre i file statici mancanti rispondono `404`.
