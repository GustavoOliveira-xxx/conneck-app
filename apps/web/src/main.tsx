import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { instalarInteracoes } from './components/efeitos'
import { aplicarPreferencias, lerPreferencias } from './lib/preferencias'
import './styles.css'

aplicarPreferencias(lerPreferencias())
instalarInteracoes()

if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => undefined))
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
