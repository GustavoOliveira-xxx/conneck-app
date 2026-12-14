import { defineConfig, type Connect } from 'vite'
import react from '@vitejs/plugin-react'

// A raiz mostra a página de apresentação estática (public/inicio), como no servidor da API (SpaController).
function apresentacaoNaRaiz() {
  const reescrever: Connect.NextHandleFunction = (req, _res, next) => {
    const u = req.url || ''
    if (req.method === 'GET' && (u === '/' || u.startsWith('/?'))) req.url = '/inicio/index.html' + u.slice(1)
    next()
  }
  return {
    name: 'conneck-apresentacao',
    configureServer(server: { middlewares: Connect.Server }) {
      server.middlewares.use(reescrever)
    },
    configurePreviewServer(server: { middlewares: Connect.Server }) {
      server.middlewares.use(reescrever)
    },
  }
}

export default defineConfig({
  plugins: [react(), apresentacaoNaRaiz()],
  server: {
    port: 5173,
    proxy: { '/api': 'http://localhost:8080' },
  },
})
