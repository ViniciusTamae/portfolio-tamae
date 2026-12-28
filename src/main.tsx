import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/global.css'
import { LanguageProvider } from './i18n/LanguageContext.tsx'
import { portraitReady } from './features/portfolio/portrait.ts'
import App from './app/App.tsx'

// A abertura mede as letras e lê as cores da foto: espera as duas coisas, mas nunca mais que isto.
const MAX_WAIT_MS = 2500

const assetsReady = Promise.all([
  portraitReady,
  // O texto de amostra pede também os algarismos, que vêm de outro arquivo.
  document.fonts.load('600 1rem "Hubot Sans"', 'Aa0'),
  document.fonts.load('500 1rem "Geist Mono"', 'Aa0'),
]).catch(() => {})
const timeout = new Promise((resolve) => setTimeout(resolve, MAX_WAIT_MS))

// Ao recarregar ou voltar, o navegador tenta retomar a rolagem (ou o destino do link) antes de
// a página existir. A posição fica guardada na aba e é retomada depois da montagem.
const SCROLL_KEY = 'portfolio-scroll'

window.addEventListener('pagehide', () => {
  try {
    sessionStorage.setItem(SCROLL_KEY, String(window.scrollY))
  } catch {
    // Sem storage: a página só recomeça do topo.
  }
})

function savedPosition() {
  const [navigation] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[]
  if (navigation?.type !== 'reload' && navigation?.type !== 'back_forward') return 0
  try {
    return Number(sessionStorage.getItem(SCROLL_KEY))
  } catch {
    return 0
  }
}

function restorePosition() {
  if (window.scrollY > 0) return
  const top = savedPosition()
  if (top) window.scrollTo({ top, behavior: 'instant' })
  else document.getElementById(window.location.hash.slice(1))?.scrollIntoView()
}

Promise.race([assetsReady, timeout]).then(() => {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <LanguageProvider>
        <App />
      </LanguageProvider>
    </StrictMode>,
  )
  requestAnimationFrame(() => requestAnimationFrame(restorePosition))
})
