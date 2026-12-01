import { useEffect, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { motion, useTransform } from 'framer-motion'
import Crystal from './Crystal'
import { WhatsAppIcon } from './ui'
import { SCENES, waLink } from './lib'
import { goToScene, onSceneChange, sceneMV } from './sceneScroll'

// Barra superior mínima, índice de escenas a la derecha y nombre de la escena con su avance.
export default function Chrome() {
  const [active, setActive] = useState(0)
  useEffect(() => onSceneChange(setActive), [])
  const progress = useTransform(sceneMV, (f) => Math.min(Math.max(f - Math.floor(f), 0), 1))
  const ease = [0.16, 1, 0.3, 1]

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-[5svh] z-50 px-5 sm:px-8 h-16 flex items-center justify-between"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.6, duration: 1.2, ease }}
      >
        <button onClick={() => goToScene(0)} className="flex items-center gap-2.5 text-ink tracking-tight" aria-label="Volver al inicio">
          <span className="w-6 h-7">
            <Crystal sheen={false} />
          </span>
          <span className="serif text-xl">El Trébol Rojo</span>
        </button>
        <div className="flex items-center gap-2">
        <a href="#/pedido" className="hidden md:inline-flex items-center h-10 px-4 rounded-full text-sm text-ink-2 hover:text-ink transition-colors">
          Seguí tu pedido
        </a>
        <a
          href={waLink('Hola Jime! Vengo de tu web y me interesa saber más 🍀')}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 h-10 px-5 rounded-full border border-[rgba(216,180,138,0.4)] text-sm text-ink bg-[rgba(11,7,8,0.7)] md:bg-[rgba(11,7,8,0.4)] md:backdrop-blur-md hover:border-hi transition-colors"
        >
          <WhatsAppIcon className="w-4 h-4" /> Hablemos
        </a>
        </div>
      </motion.header>

      <motion.nav
        aria-label="Escenas"
        className="hidden md:flex fixed right-8 top-1/2 -translate-y-1/2 z-50 flex-col items-end gap-3.5"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3, duration: 1 }}
      >
        {SCENES.map((c, i) => (
          <button key={c} onClick={() => goToScene(i)} aria-current={active === i ? 'step' : undefined} className="group flex items-center gap-3 min-h-6">
            <span
              className={`kicker !tracking-[0.2em] text-[11px] transition-all duration-500 ${
                active === i ? 'opacity-100 translate-x-0 !text-hi' : 'opacity-0 translate-x-2 group-hover:opacity-70 group-hover:translate-x-0'
              }`}
            >
              {c}
            </span>
            <span className={`h-px transition-all duration-500 ${active === i ? 'w-10 bg-hi' : 'w-4 bg-[rgba(239,231,225,0.3)] group-hover:w-6'}`} />
          </button>
        ))}
      </motion.nav>

      {/* Celular: avanzar a la siguiente escena con un toque */}
      {active < SCENES.length - 1 && (
        <button type="button" className="next-btn" onClick={() => goToScene(active + 1)} aria-label={`Siguiente escena: ${SCENES[active + 1]}`}>
          Siguiente <ChevronDown size={16} />
        </button>
      )}

      <motion.div
        className="hidden md:flex fixed left-8 bottom-[calc(5svh+18px)] z-50 items-center gap-3 kicker !text-[11px]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3, duration: 1 }}
        aria-hidden="true"
      >
        <span className="tabular-nums">
          <span className="text-ink">0{active + 1}</span> — {SCENES[active]}
        </span>
        <span className="relative block w-14 h-px bg-[rgba(239,231,225,0.2)] overflow-hidden">
          <motion.span className="absolute inset-0 bg-hi origin-left" style={{ scaleX: active === SCENES.length - 1 ? 1 : progress }} />
        </span>
      </motion.div>
    </>
  )
}
