import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { TrebolMark, WhatsAppIcon } from './ui'
import { waLink } from './lib'
import { goToScene, onSceneChange } from './sceneScroll'

const CHAPTERS = ['Inicio', 'Software', 'Diseño 3D', 'Proyectos', 'Contacto']

// Barra superior mínima + índice de escenas a la derecha (en escritorio).
export default function Chrome() {
  const [active, setActive] = useState(0)
  useEffect(() => onSceneChange(setActive), [])

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50 px-5 sm:px-8 h-20 flex items-center justify-between"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 1 }}
      >
        <button onClick={() => goToScene(0)} className="flex items-center gap-2.5 text-ink font-medium tracking-tight">
          <TrebolMark className="w-6 h-6" />
          <span>El Trébol Rojo</span>
        </button>
        <a
          href={waLink('Hola Jime! Vengo de tu web y me interesa saber más 🚀')}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 h-10 px-5 rounded-full border border-white/15 text-sm text-ink bg-black/20 backdrop-blur-md hover:border-white/40 hover:bg-white/5 transition-colors"
        >
          <WhatsAppIcon className="w-4 h-4" /> Hablemos
        </a>
      </motion.header>

      {/* Índice de capítulos */}
      <motion.nav
        aria-label="Escenas"
        className="hidden md:flex fixed right-8 top-1/2 -translate-y-1/2 z-50 flex-col items-end gap-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
      >
        {CHAPTERS.map((c, i) => (
          <button
            key={c}
            onClick={() => goToScene(i)}
            aria-current={active === i ? 'step' : undefined}
            className="group flex items-center gap-3"
          >
            <span
              className={`chapter transition-all duration-500 ${
                active === i ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-2 group-hover:opacity-70 group-hover:translate-x-0'
              }`}
            >
              {c}
            </span>
            <span
              className={`h-px transition-all duration-500 ${active === i ? 'w-10 bg-accent shadow-[0_0_10px_#ff3355]' : 'w-4 bg-white/30 group-hover:w-6'}`}
            />
          </button>
        ))}
      </motion.nav>

      {/* Contador de escena abajo a la izquierda */}
      <div className="hidden md:block fixed left-8 bottom-8 z-50 font-mono text-xs text-ink-3 tabular-nums">
        <span className="text-ink">0{active + 1}</span> / 0{CHAPTERS.length}
      </div>
    </>
  )
}
