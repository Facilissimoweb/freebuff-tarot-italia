import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { lazy, Suspense, useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router'

import { Chat } from './components/Chat'
import { CookieBanner } from './components/CookieBanner'
import { Footer } from './components/Footer'
import { ReturnTop } from './components/ReturnTop'
import { Nav } from './components/Nav'
import { ToastProvider } from './components/Toast'
import { useContent } from './lib/i18n'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'

// Le altre pagine si caricano solo quando servono: il primo caricamento è più leggero.
const About = lazy(() => import('./pages/About').then((m) => ({ default: m.About })))
const Article = lazy(() => import('./pages/Article').then((m) => ({ default: m.Article })))
const Contact = lazy(() => import('./pages/Contact').then((m) => ({ default: m.Contact })))
const Disclaimer = lazy(() => import('./pages/Disclaimer').then((m) => ({ default: m.Disclaimer })))
const Faq = lazy(() => import('./pages/Faq').then((m) => ({ default: m.Faq })))
const Journal = lazy(() => import('./pages/Journal').then((m) => ({ default: m.Journal })))
const Privacy = lazy(() => import('./pages/Privacy').then((m) => ({ default: m.Privacy })))
const Terms = lazy(() => import('./pages/Terms').then((m) => ({ default: m.Terms })))
const Trasparenza = lazy(() => import('./pages/Trasparenza').then((m) => ({ default: m.Trasparenza })))
const Works = lazy(() => import('./pages/Works').then((m) => ({ default: m.Works })))

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
      return
    }
    // The target appears after the old page has left, so retry for about one second.
    let frame = 0
    let tries = 0
    const seek = () => {
      const target = document.getElementById(hash.slice(1))
      if (target) target.scrollIntoView({ behavior: 'instant' as ScrollBehavior, block: 'start' })
      else if (++tries < 60) frame = requestAnimationFrame(seek)
    }
    seek()
    return () => cancelAnimationFrame(frame)
  }, [pathname, hash])
  return null
}

function Pages() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.main
        id="main"
        key={location.pathname}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="flex-1"
        tabIndex={-1}
      >
        <Suspense fallback={null}>
          <Routes location={location}>
            <Route index element={<Home />} />
            <Route path="letture" element={<Works />} />
            <Route path="chi-sono" element={<About />} />
            <Route path="diario" element={<Journal />} />
            <Route path="diario/:slug" element={<Article />} />
            <Route path="contatti" element={<Contact />} />
            <Route path="privacy" element={<Privacy />} />
            <Route path="termini-di-servizio" element={<Terms />} />
            <Route path="disclaimer" element={<Disclaimer />} />
            <Route path="trasparenza" element={<Trasparenza />} />
            <Route path="faq" element={<Faq />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </motion.main>
    </AnimatePresence>
  )
}

export function App() {
  const { UI } = useContent()
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ToastProvider>
          <ScrollToTop />
          <a href="#main" className="sr-only z-[100] rounded-full bg-ink px-4 py-2 text-paper focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
            {UI.skip}
          </a>
          <div className="flex min-h-svh flex-col">
            <Nav />
            <Pages />
            <Footer />
            <ReturnTop />
            <Chat />
            <CookieBanner />
          </div>
        </ToastProvider>
      </BrowserRouter>
    </MotionConfig>
  )
}
