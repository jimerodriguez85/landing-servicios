import { Component, lazy, Suspense, useEffect, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { Magnetic, ScrambleText, TrebolMark, WhatsAppIcon } from './ui'
import { btnPrimary, btnSecondary, waLink } from './lib'

const Scene3D = lazy(() => import('./Scene3D'))

const stats = [
  { value: 50, suffix: '+', label: 'Proyectos entregados' },
  { value: 30, suffix: '+', label: 'Clientes satisfechos' },
  { value: 3, suffix: ' años', label: 'De experiencia' },
  { value: 99, suffix: '%', label: 'Satisfacción' },
]

const ease = [0.16, 1, 0.3, 1]

function hasWebGL() {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

// Si el 3D falla, mostramos el trébol plano con brillo en su lugar.
class SceneBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

function FallbackClover() {
  return (
    <div className="absolute inset-0 flex items-center justify-center md:justify-end pt-10 md:pt-0 md:pr-[10%] pointer-events-none">
      <div className="relative w-48 h-48 md:w-80 md:h-80">
        <div className="absolute inset-0 rounded-full bg-accent/30 blur-[80px]" />
        <TrebolMark className="relative w-full h-full drop-shadow-[0_0_40px_rgba(255,51,85,0.6)]" />
      </div>
    </div>
  )
}

function Counter({ to, suffix }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    let raf
    const start = performance.now() + 900
    const tick = (now) => {
      const p = Math.min(Math.max((now - start) / 1600, 0), 1)
      setN(Math.round((1 - Math.pow(1 - p, 4)) * to))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [to])
  return (
    <>
      {n}
      {suffix}
    </>
  )
}

export default function Hero() {
  const [webgl] = useState(hasWebGL)
  const { scrollY } = useScroll()
  const textY = useTransform(scrollY, [0, 600], [0, -120])
  const textOpacity = useTransform(scrollY, [0, 450], [1, 0])

  return (
    <section id="top" className="relative min-h-[100svh] overflow-hidden flex flex-col">
      {/* Fondo: brillo + grilla en perspectiva */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 right-[-10%] w-[70vw] h-[70vw] max-w-[900px] max-h-[900px] rounded-full bg-[radial-gradient(circle,rgba(255,51,85,0.18),transparent_60%)]" />
        <div className="absolute bottom-0 left-[-20%] w-[60vw] h-[60vw] rounded-full bg-[radial-gradient(circle,rgba(124,92,255,0.12),transparent_60%)]" />
        <div className="grid-floor opacity-60" />
      </div>

      {/* Escena 3D: arriba en celular, a pantalla completa en escritorio */}
      <div className="absolute inset-x-0 top-0 h-[54svh] md:h-auto md:bottom-0 [mask-image:linear-gradient(#000_70%,transparent)] md:[mask-image:none]">
        {webgl ? (
          <SceneBoundary fallback={<FallbackClover />}>
            <Suspense fallback={<FallbackClover />}>
              <Scene3D />
            </Suspense>
          </SceneBoundary>
        ) : (
          <FallbackClover />
        )}
      </div>

      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-10 flex-1 flex items-end md:items-center px-5 sm:px-6 pt-[50svh] md:pt-24 pb-10 pointer-events-none"
      >
        <div className="max-w-6xl mx-auto w-full">
          <div className="max-w-2xl pointer-events-auto">
            <motion.p
              className="eyebrow mb-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <ScrambleText text="Software & diseño 3D · Patagonia" />
            </motion.p>

            <h1 className="h-display text-[2.9rem] leading-[0.98] sm:text-7xl lg:text-[5.5rem] text-ink">
              {['Hacemos tu', 'idea realidad', 'digital.'].map((line, i) => (
                <span key={line} className="block overflow-hidden pb-1">
                  <motion.span
                    className="block"
                    style={{ transformPerspective: 800, transformOrigin: 'bottom' }}
                    initial={{ y: '110%', rotateX: -70, opacity: 0 }}
                    animate={{ y: 0, rotateX: 0, opacity: 1 }}
                    transition={{ duration: 1.1, delay: 0.3 + i * 0.12, ease }}
                  >
                    {i === 1 ? (
                      <>
                        <span className="text-energy">idea</span> realidad
                      </>
                    ) : (
                      line
                    )}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              className="mt-7 text-lg md:text-xl text-ink-2 leading-relaxed max-w-xl"
              initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 1, delay: 0.75, ease }}
            >
              Desarrollo web, apps móviles, automatización, software a medida e impresión 3D para
              llevar tu negocio al siguiente nivel.
            </motion.p>

            <motion.div
              className="mt-10 flex flex-col sm:flex-row gap-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9, ease }}
            >
              <Magnetic href="#servicios" className={btnPrimary}>
                Ver servicios <ArrowRight size={18} />
              </Magnetic>
              <Magnetic
                href={waLink('Hola Jime! Vengo de tu web y me interesa saber más sobre sus servicios 🚀')}
                target="_blank"
                rel="noopener noreferrer"
                className={btnSecondary}
              >
                <WhatsAppIcon className="w-[18px] h-[18px]" /> Escribinos
              </Magnetic>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Números */}
      <motion.div
        className="relative z-10 px-5 sm:px-6 pb-10"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1.1, ease }}
      >
        <dl className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-px rounded-2xl overflow-hidden glass">
          {stats.map((s) => (
            <div key={s.label} className="px-5 py-5 bg-bg/40">
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-mono text-2xl md:text-3xl font-semibold tracking-tight text-ink tabular-nums">
                <Counter to={s.value} suffix={s.suffix} />
              </dd>
              <dd className="mt-1 text-xs md:text-sm text-ink-3">{s.label}</dd>
            </div>
          ))}
        </dl>
        <a
          href="#servicios"
          aria-label="Bajar a servicios"
          className="hidden md:flex mx-auto mt-6 w-fit flex-col items-center text-ink-3 hover:text-ink transition-colors"
        >
          <ChevronDown className="animate-bounce" size={22} />
        </a>
      </motion.div>
    </section>
  )
}
