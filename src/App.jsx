import { lazy, Suspense, useEffect, useState } from 'react'
import { motion, MotionConfig } from 'framer-motion'
import Chrome from './components/Chrome'
import Film from './components/Film'
import { SCENES } from './components/lib'
import { startSceneScroll } from './components/sceneScroll'

// Herramientas: se cargan solo cuando alguien las abre
const TOOLS = {
  '#/cotizar': lazy(() => import('./tools/Cotizador')),
  '#/litofania': lazy(() => import('./tools/Litofania')),
  '#/pedido': lazy(() => import('./tools/Pedido')),
}

const routeOf = (hash) => Object.keys(TOOLS).find((r) => hash === r || hash.startsWith(r + '?')) || ''

function useRoute() {
  const [route, setRoute] = useState(() => routeOf(window.location.hash))
  useEffect(() => {
    const on = () => setRoute(routeOf(window.location.hash))
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return route
}

function Landing() {
  useEffect(() => startSceneScroll(), [])
  return (
    <>
      {/* El escenario queda fijo; las escenas cambian con el scroll */}
      <Film />

      {/* Apertura: fundido desde negro */}
      <motion.div
        className="fixed inset-0 z-[70] bg-black pointer-events-none"
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ delay: 0.3, duration: 1.6, ease: 'easeInOut' }}
      />

      <div className="letterbox t" aria-hidden="true" />
      <div className="letterbox b" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      <Chrome />

      {/* Recorrido de scroll: un tramo por escena (la última es la más corta) */}
      <main className="relative z-0" aria-hidden="true">
        {SCENES.map((name, i) => (
          <div key={name} data-scene style={{ height: i === SCENES.length - 1 ? '100svh' : name === 'Galería' ? '300svh' : name === 'Litofanías' ? '220svh' : '170svh' }} />
        ))}
      </main>
    </>
  )
}

export default function App() {
  const route = useRoute()
  const Tool = TOOLS[route]
  return (
    <MotionConfig reducedMotion="user">
      {Tool ? (
        <Suspense fallback={<div className="min-h-[100svh]" />}>
          <Tool />
        </Suspense>
      ) : (
        <Landing />
      )}
    </MotionConfig>
  )
}
