import app from '../src/server/app'

// Funzione serverless Vercel: POST /api/enquiries
export default (req: Request) => app.fetch(req)
