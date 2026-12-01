import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { WhatsAppIcon } from './ui'
import { btnPrimary, btnSecondary, waLink } from './lib'

const stats = [
  { value: '50+', label: 'Proyectos entregados' },
  { value: '30+', label: 'Clientes satisfechos' },
  { value: '3 años', label: 'De experiencia' },
  { value: '99%', label: 'Satisfacción' },
]

const ease = [0.22, 1, 0.36, 1]
const fade = (delay) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease },
})

// Trébol grande, plano y sereno: la marca como único elemento gráfico.
function TrebolHero() {
  const leaves = [
    { cx: 100, cy: 64 },
    { cx: 62, cy: 122 },
    { cx: 138, cy: 122 },
  ]
  return (
    <svg viewBox="0 0 200 210" className="w-full h-full" aria-hidden="true">
      <motion.path
        d="M100 110 Q106 150 94 196"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="9"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1, delay: 0.9, ease }}
      />
      <motion.circle
        cx="100"
        cy="104"
        r="26"
        fill="var(--accent)"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.5 }}
      />
      {leaves.map((l, i) => (
        <motion.circle
          key={i}
          cx={l.cx}
          cy={l.cy}
          r="40"
          fill="var(--accent)"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          style={{ transformOrigin: `${l.cx}px ${l.cy}px` }}
          transition={{ duration: 0.9, delay: 0.3 + i * 0.12, ease }}
        />
      ))}
    </svg>
  )
}

export default function Hero() {
  return (
    <section id="top" className="relative px-5 sm:px-6 pt-32 md:pt-40 pb-16 md:pb-24">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-[1.4fr_1fr] gap-12 lg:gap-16 items-center">
          <div>
            <motion.p className="eyebrow mb-6" {...fade(0)}>
              Desarrollo de software &amp; diseño 3D · Patagonia Argentina
            </motion.p>

            <motion.h1
              className="h-display text-5xl sm:text-6xl lg:text-7xl text-ink"
              {...fade(0.08)}
            >
              Hacemos tu <span className="text-accent">idea</span> realidad digital.
            </motion.h1>

            <motion.p className="mt-7 text-lg md:text-xl text-ink-2 leading-relaxed max-w-xl" {...fade(0.16)}>
              Desarrollo web, apps móviles, automatización y software personalizado para
              impulsar tu negocio al siguiente nivel.
            </motion.p>

            <motion.div className="mt-10 flex flex-col sm:flex-row gap-3" {...fade(0.24)}>
              <a href="#servicios" className={btnPrimary}>
                Ver servicios <ArrowRight size={18} />
              </a>
              <a
                href={waLink('Hola Jime! Vengo de tu web y me interesa saber más sobre sus servicios 🚀')}
                target="_blank"
                rel="noopener noreferrer"
                className={btnSecondary}
              >
                <WhatsAppIcon className="w-[18px] h-[18px]" /> Escribinos
              </a>
            </motion.div>
          </div>

          <div className="hidden lg:block w-full max-w-sm justify-self-end aspect-square p-6">
            <TrebolHero />
          </div>
        </div>

        <motion.dl
          className="mt-20 md:mt-28 grid grid-cols-2 md:grid-cols-4 border-t border-line"
          {...fade(0.35)}
        >
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`pt-6 pb-2 md:pr-6 ${i % 2 === 1 ? 'pl-6 md:pl-0' : ''} ${i > 1 ? 'border-t md:border-t-0 border-line mt-6 md:mt-0' : ''}`}
            >
              <dt className="sr-only">{s.label}</dt>
              <dd className="text-3xl md:text-4xl font-semibold tracking-tight text-ink tabular-nums">{s.value}</dd>
              <dd className="mt-1 text-sm text-ink-3">{s.label}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  )
}
