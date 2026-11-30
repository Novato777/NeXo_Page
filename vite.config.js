import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { projects } from './src/data/projects.js'

// Publica el portafolio como /portfolio.json (lo lee NeXo Control para importar sistemas).
// Se genera solo desde src/data/projects.js en cada build: no hay que mantenerlo a mano.
function portfolioFeed() {
  const build = () =>
    JSON.stringify(
      {
        updatedAt: new Date().toISOString(),
        projects: projects
          .filter((p) => p.link) // solo sistemas reales (sin el "Tu negocio aquí")
          .map((p) => ({
            id: p.id,
            title: p.title,
            category: p.category || '',
            sector: p.sector || '',
            description: p.description || '',
            problem: p.problem || '',
            highlights: p.highlights || [],
            tags: p.tags || [],
            link: p.link,
            domain: p.domain || '',
            images: p.images || null, // rutas relativas a este sitio
            glow: p.glow || '',
          })),
      },
      null,
      2
    )
  return {
    name: 'nexo-portfolio-feed',
    configureServer(server) {
      server.middlewares.use('/portfolio.json', (_req, res) => {
        res.setHeader('Content-Type', 'application/json; charset=utf-8')
        res.setHeader('Access-Control-Allow-Origin', '*')
        res.end(build())
      })
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'portfolio.json', source: build() })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), portfolioFeed()],
  build: {
    rollupOptions: {
      output: {
        // Separa librerías en chunks propios (mejor caché entre despliegues)
        manualChunks: {
          vendor: ["react", "react-dom", "react-router-dom"],
        },
      },
    },
  },
})
