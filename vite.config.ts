import { cloudflare } from '@cloudflare/vite-plugin'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

// @ts-expect-error il progetto non include @types/node: qui servono solo per la pagina statica in sviluppo
import { readFileSync } from 'node:fs'
// @ts-expect-error idem
import { fileURLToPath } from 'node:url'

const arcaniPage = fileURLToPath(new URL('./arcani-maggiori.html', import.meta.url))

// In sviluppo Vite non mappa /arcani-maggiori su arcani-maggiori.html come fanno
// gli asset di Cloudflare in produzione: la pagina statica viene servita qui.
// /arcani-maggiori.html reindirizza a /arcani-maggiori come in produzione.
function staticArcaniPage(): Plugin {
  return {
    name: 'static-arcani-page',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const path = ((req as unknown as { url?: string }).url ?? '').split('?')[0]
        if (path !== '/arcani-maggiori') return next()
        res.setHeader('Content-Type', 'text/html; charset=utf-8')
        res.end(readFileSync(arcaniPage, 'utf8'))
      })
    },
  }
}

export default defineConfig({
  plugins: [staticArcaniPage(), react(), tailwindcss(), cloudflare()],
  environments: {
    client: {
      build: {
        rollupOptions: {
          // Sito React (index.html) e pagina statica degli Arcani Maggiori.
          input: ['index.html', 'arcani-maggiori.html'],
        },
      },
    },
  },
  server: { port: 5302, strictPort: false },
})
