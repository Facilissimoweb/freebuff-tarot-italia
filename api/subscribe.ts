import app from '../src/server/app'

// Funzione serverless Vercel: POST /api/subscribe
export default (req: Request) => app.fetch(req)
