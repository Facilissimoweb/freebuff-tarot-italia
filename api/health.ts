import app from '../src/server/app'

// Funzione serverless Vercel: GET /api/health
export default (req: Request) => app.fetch(req)
