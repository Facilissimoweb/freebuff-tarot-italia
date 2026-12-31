import { sharePage } from '../src/server/share'

// Runtime Edge: supporta l'API Web standard (Request/Response) usata da Hono.
export const config = { runtime: 'edge' }

// Pagina HTML di un articolo con i metadati per la condivisione dei link.
// Su Vercel la rotta /diario/:slug viene riscritta su /api/share?slug=:slug
// (vedi vercel.json). Il file deve esistere con questo nome, perché Vercel
// aggiunge da solo i parametri del percorso come query.
export default (req: Request) => sharePage(req)
