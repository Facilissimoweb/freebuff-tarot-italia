import app from '../src/server/app'

// Funzione serverless Vercel di catch-all: gestisce i percorsi /api/* non
// coperti da health.ts, enquiries.ts e subscribe.ts, delegando all'app Hono
// (che risponde 404 in JSON per qualsiasi /api/* sconosciuto).
export default (req: Request) => app.fetch(req)