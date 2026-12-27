import app from '../src/server/app'

// Runtime Edge: supporta l'API Web standard (Request/Response) usata da Hono.
export const config = { runtime: 'edge' }

// Funzione serverless Vercel catch-all: gestisce tutte le rotte /api/*,
// delegando all'app Hono (che risponde 404 in JSON per gli sconosciuti).
export default (req: Request) => app.fetch(req)