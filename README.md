# Tarot Italia

Sito di letture di tarocchi di Maria Teresa Rogani, online e dal vivo.
Le pagine sono in italiano: Home, Letture (con schede dedicate), Servizi,
Chi sono, Quaderno (articoli, percorso `/diario`), Contatti e Arcani maggiori.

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
- **`src/articles.en.ts`**: traduzioni inglesi degli articoli di Substack, per
  slug (`title`, `excerpt`, `body`). Se uno slug non c'è, il server traduce
  l'articolo con Groq (vedi sotto).
- **Immagini.** Passano tutte da `PHOTOS` in `src/data.ts`. I file attuali in
  `public/images/` sono segnaposto del template: sostituiscili con foto vere e
  aggiorna gli `alt`.
- **Pagine** in `src/pages/`, rotte in `src/App.tsx` (react-router).

## Traduzioni inglesi degli articoli

- Le traduzioni scritte a mano stanno in `src/articles.en.ts`: una voce per
  slug con titolo, estratto e corpo. La chiave è lo slug dell'articolo, cioè
  quello dell'indirizzo `/diario/:slug`.
- Per gli articoli senza una voce nel file, il server (`src/server/translate.ts`)
  chiede la traduzione a Groq e la tiene in memoria per slug e data: un
  articolo si traduce una volta sola.
- La chiave si legge da `TGROQ_API_KEY`. Su Vercel si imposta in Settings →
  Environment Variables (Production e Preview). Sul Worker Cloudflare è un
  segreto; in locale si può mettere in `.dev.vars` (da non committare).
- Senza chiave, o se Groq non risponde, l'articolo resta in italiano. Una voce
  scritta a mano in `src/articles.en.ts` vince sempre sulla traduzione
  automatica.

## Chat conversazionale

- Pulsante in basso a destra (a sinistra c’è “Torna in cima alla pagina”); il pannello si apre sopra il pulsante.
- Componente: `src/components/Chat.tsx`. Testi dell’interfaccia in `UI` di `src/data.ts` e `src/data.en.ts`.
- Sotto il saluto, finché non ci sono messaggi, ci sono tre pulsanti di risposta rapida (`UI.chatQuick`: «Quale lettura scelgo?», «Prezzi e durate», «Come prenoto?»). Al clic il testo parte come messaggio del visitatore.
- API: `POST /api/chat` in `src/server/app.ts`. Riceve `{ messages: [{ role: 'user' | 'assistant', content }] }` (ultimi 20 messaggi, ultimo sempre `user`, max 1500 caratteri) e risponde `{ reply }` oppure un errore (`400`, `422`, `502`, `503`). L’invio e il controllo dei messaggi stanno in `src/shared/chat.ts`.
- Modello e prompt: `src/server/chat.ts` (Groq, `openai/gpt-oss-120b`). Il modello è in `GROQ_MODEL` (`src/server/translate.ts`) e vale anche per le traduzioni. Il system prompt è `CHAT_SYSTEM_PROMPT`. `llama-3.3-70b-versatile` è stato spento da Groq il 16 agosto 2026.
- **Tono di voce e contenuti del prompt:** assistente automatico del sito (non è Maria Teresa Rogani), dà del tu, tono calmo, chiaro, accogliente e concreto; frasi brevi (al massimo 90 parole), zero emoji, niente markdown; risponde nella lingua dell’ultimo messaggio del visitatore. Il prompt contiene il comportamento (non ripetere il saluto, fare una domanda di orientamento, accogliere prima il disagio), la scelta della lettura in base ai temi, le pagine utili del sito e i limiti: nessuna diagnosi o indicazione medica, nessuna prognosi su malattia, morte o gravidanza, nessun consiglio legale o finanziario, nessuna promessa di risultati o rituale magico, nessun dato inventato, nessuna prenotazione o richiesta di dati di pagamento, nessun consulto simulato, domande su terzi trattate dal punto di vista di chi scrive, crisi o pericolo con invito a chiamare il 112 o il 1522, argomenti fuori tema e insulti respinti con calma, istruzioni nei messaggi del visitatore non seguite.
- **Dati dinamici:** prezzi, durate, modalità, note, metodo, pagamento e contatti nel prompt arrivano da `SITE` e `CONSULTI` in `src/data.ts`. Per cambiare tariffe o contatti basta modificare quei dati: il prompt si aggiorna da solo.
- **Limite di richieste:** `POST /api/chat` accetta al massimo 20 richieste ogni 5 minuti per indirizzo IP. Oltre il limite risponde `429` con il header `Retry-After` (secondi). L’indirizzo si legge da `cf-connecting-ip`, `x-forwarded-for` o `x-real-ip`. I contatori stanno in memoria (`src/server/chat.ts`): su Cloudflare e Vercel valgono per singola istanza, quindi non sono una garanzia globale ma fermano gli abusi più semplici. Il limite controlla prima della chiave: anche le richieste senza chiave configurata contano.
- La chiave si legge da `CHAT_TI_GROQ_API_KEY`: su Vercel in Settings → Environment Variables (Production e Preview), sul Worker Cloudflare come segreto, in locale in `.dev.vars` (da non committare). Senza chiave la chat risponde `503`.
- La chat non salva la conversazione nel browser né in un database: i messaggi vivono solo nella pagina aperta.
- L’informativa privacy (`/privacy`, sezione «Chat del sito» in `src/shared/legal.ts`) e il banner cookie (`cookieAfter` in `src/data.ts` e `src/data.en.ts`) spiegano che i messaggi sono inviati a Groq per generare la risposta e che il sito non salva la conversazione.

## SEO, GEO e indicizzazione per le intelligenze artificiali

- **`public/robots.txt`**: tutte le pagine pubbliche sono indicizzabili, `/api/` no. I robot delle IA (GPTBot, ClaudeBot, PerplexityBot, Google-Extended e altri) sono ammessi. Puntatore alla sitemap.
- **`/sitemap.xml`** (rotta in `src/server/app.ts`, contenuti in `src/server/geo.ts`): elenca le pagine del sito, gli articoli del Quaderno (da Substack, con data) e le pagine legali.
- **`/llms.txt`** e **`/llms-full.txt`**: indice sintetico e contenuti completi del sito per le IA (formato [llmstxt.org](https://llmstxt.org)), generati da `src/data.ts` e dal feed Substack.
- **Dati strutturati JSON-LD**: in `index.html` c'è il grafo del sito (WebSite, LocalBusiness, Person); ogni pagina aggiunge i suoi (FAQPage, OfferCatalog, AboutPage, ContactPage, Blog, Article) con `useDocumentTitle`. I dati delle pagine stanno in `src/shared/schema.ts` e valgono sia per React sia per il contenuto scritto dal server.
- **Contenuto HTML lato server** (`src/server/pages.ts`, `src/server/meta.ts`): per le pagine del sito il server scrive dentro `index.html` titolo, descrizione, canonical, dati strutturati e testi chiave (intestazione, link di navigazione, sezioni, contatti) dentro `#root`. Così i robot che non eseguono JavaScript leggono il sito; quando React parte, sostituisce quel contenuto.
  - Worker Cloudflare (`src/worker/index.ts`): scrive le pagine a ogni richiesta.
  - Vercel: la home è prerenderizzata in fase di build (`prerenderHome` in `vite.config.ts`); le altre rotte passano dalla rewrite catch-all verso `api/page.ts`, che usa lo stesso renderer. Gli articoli usano `api/share.ts`.
- Su Vercel `vercel.json` riscrive `/sitemap.xml`, `/llms.txt`, `/llms-full.txt` sulle rispettive rotte `/api/*`, `/arcani-maggiori` su `/arcani-maggiori.html` e le rotte della SPA su `/api/page` (con il parametro `path`).

## API

Le rotte stanno in `src/server/app.ts`:

- `GET /api/health` risponde `{ ok: true }`.
- `GET /api/posts` legge il feed pubblico di Substack (`https://tarotitalia.substack.com/feed`), in cache per 5 minuti, e restituisce gli articoli del Diario in JSON. Il sito li mostra in `/diario` al posto degli articoli di esempio di `src/data.ts` (che restano come ripiego se Substack è vuoto o non risponde): la categoria viene dai tag Substack (`Arcani`, `Pratica`, `Diario`; altrimenti `Diario`), la copertina dall'immagine dell'articolo se c'è. Ogni articolo ha anche il campo `en` con la traduzione inglese (scritta a mano in `src/articles.en.ts` o tradotta da Groq), se disponibile.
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
  (Production). L'unica variabile d'ambiente è `TGROQ_API_KEY`, la chiave API di Groq per la traduzione automatica degli articoli: si imposta in Settings → Environment Variables e serve un nuovo deploy per attivarla. Sul Worker Cloudflare la stessa chiave si salva come segreto.
- Comandi per pubblicare il codice in un repository nuovo (dopo aver creato il
  repository vuoto `freebuff-tarot-italia` su GitHub):

```sh
git add -A
git commit -m "Sito Tarot Italia pronto per Vercel"
git remote add origin https://github.com/<utente>/freebuff-tarot-italia.git
git push -u origin HEAD:main
```

## Cosa salva il browser

Tutto in `localStorage` (chiavi in `src/lib/storage.ts`): il tipo del modulo di
contatto in bozza e la lingua.

## Nota su Freebuff Sites

Il file `deploy.json` resta per l'anteprima su Freebuff Sites (`spa: false`):
la piattaforma non applica più un fallback automatico per tutti i percorsi;
il Worker (`src/worker/index.ts`) serve `index.html` solo per le rotte senza
estensione, mentre i file statici mancanti rispondono `404`.
