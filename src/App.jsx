import { Component, lazy, Suspense, useEffect, useState } from 'react'
import { motion, MotionConfig } from 'framer-motion'
import Chrome from './components/Chrome'
import Intro from './components/scenes/Intro'
import Software from './components/scenes/Software'
import Galeria3D from './components/scenes/Galeria3D'
import Proyectos from './components/scenes/Proyectos'
import Contacto from './components/scenes/Contacto'
import { TrebolMark } from './components/ui'
import { startSceneScroll } from './components/sceneScroll'

const Experience = lazy(() => import('./components/Experience'))

function hasWebGL() {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

// Si el 3D no está disponible, un trébol con brillo sobre fondo oscuro.
function Fallback() {
  return (
    <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(ellipse_at_center,#1a0a10,#040407_70%)]">
      <TrebolMark className="w-40 h-40 md:w-64 md:h-64 opacity-80 drop-shadow-[0_0_50px_rgba(255,51,85,0.7)]" />
    </div>
  )
}

class Boundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? <Fallback /> : this.props.children
  }
}

export default function App() {
  const [webgl] = useState(hasWebGL)
  useEffect(() => startSceneScroll(), [])

  return (
    <MotionConfig reducedMotion="user">
      {/* Escenario 3D fijo detrás de todo */}
      <div className="fixed inset-0 z-0" aria-hidden="true">
        {webgl ? (
          <Boundary>
            <Suspense fallback={<Fallback />}>
              <Experience />
            </Suspense>
          </Boundary>
        ) : (
          <Fallback />
        )}
      </div>

      {/* Apertura: fundido desde negro */}
      <motion.div
        className="fixed inset-0 z-[70] bg-[#040407] pointer-events-none"
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ delay: 0.4, duration: 1.8, ease: 'easeInOut' }}
      />

      <div className="noise" aria-hidden="true" />
      <Chrome />

      <main className="relative z-10">
        <Intro />
        <Software />
        <Galeria3D />
        <Proyectos />
        <Contacto />
      </main>
    </MotionConfig>
  )
}
