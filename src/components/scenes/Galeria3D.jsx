import { useLayoutEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Trophy, KeyRound, Lightbulb, Store, HeartHandshake, Sparkles, ArrowUpRight } from 'lucide-react'
import { WhatsAppIcon } from '../ui'
import { waLink } from '../lib'

const pedir = (t) => waLink(`Hola Jime! Me interesa el diseño 3D: "${t}". ¿Me pasás un presupuesto? 🧩`)

const piezas = [
  { icon: Trophy, title: 'Figuras & coleccionables', line: 'Tu ídolo, tu pasión, hecha objeto.' },
  { icon: KeyRound, title: 'Llaveros & merch', line: 'Con tu logo, nombre o diseño.' },
  { icon: Lightbulb, title: 'Lámparas & deco', line: 'Objetos únicos para tu casa.' },
  { icon: Store, title: 'Carteles & logos', line: 'Señalética 3D para tu negocio.' },
  { icon: HeartHandshake, title: 'Prótesis', line: 'Tecnología con impacto real.' },
  { icon: Sparkles, title: 'Lo que imagines', line: 'Si todavía no existe, lo creamos.' },
]

// Cada tarjeta gira en 3D según su distancia al centro de la pantalla.
function Card({ p, i, x, cardW, gap, vw }) {
  const Icon = p.icon
  const center = i * (cardW + gap) + cardW / 2
  // posición del centro de la tarjeta relativa al centro de la pantalla
  const rel = useTransform(x, (v) => (center + v + 96 - vw / 2) / vw)
  const rotateY = useTransform(rel, [-1, 0, 1], [38, 0, -38])
  const scale = useTransform(rel, [-1, 0, 1], [0.86, 1, 0.86])
  const opacity = useTransform(rel, [-1.1, 0, 1.1], [0.25, 1, 0.25])

  return (
    <motion.a
      href={pedir(p.title)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Pedir presupuesto por WhatsApp: ${p.title}`}
      style={{ rotateY, scale, opacity, width: cardW, transformPerspective: 1200 }}
      className="group relative shrink-0 h-[58svh] max-h-[560px] rounded-[2rem] overflow-hidden border border-white/10 bg-[linear-gradient(170deg,rgba(30,10,18,0.85),rgba(8,7,12,0.9))] backdrop-blur-md p-8 flex flex-col"
    >
      <span className="absolute -top-24 -right-16 w-72 h-72 rounded-full bg-accent/25 blur-[80px] group-hover:bg-accent/40 transition-colors duration-700" />
      <span
        className="absolute inset-0 opacity-40 pointer-events-none"
        style={{ backgroundImage: 'repeating-linear-gradient(0deg, rgba(255,255,255,0.045) 0 1px, transparent 1px 7px)' }}
      />
      <div className="relative flex items-start justify-between">
        <span className="serif-accent text-6xl text-ink/25">0{i + 1}</span>
        <ArrowUpRight className="text-ink-3 group-hover:text-white transition-colors" />
      </div>
      <div className="relative flex-1 grid place-items-center">
        <Icon size={84} strokeWidth={0.9} className="text-accent drop-shadow-[0_0_24px_rgba(255,51,85,0.8)] motion-safe:group-hover:scale-110 transition-transform duration-700" />
      </div>
      <div className="relative">
        <h3 className="text-2xl md:text-3xl font-light tracking-tight text-ink">{p.title}</h3>
        <p className="mt-2 text-ink-2">{p.line}</p>
        <span className="mt-6 inline-flex items-center gap-2 chapter !text-accent">
          <WhatsAppIcon className="w-3.5 h-3.5" /> Pedir presupuesto
        </span>
      </div>
    </motion.a>
  )
}

// Escena 3 · Diseño 3D: la galería se desliza en horizontal mientras bajás.
export default function Galeria3D() {
  const ref = useRef(null)
  const [dims, setDims] = useState({ vw: 1200, cardW: 380, gap: 32 })

  useLayoutEffect(() => {
    const calc = () => {
      const vw = window.innerWidth
      setDims({ vw, cardW: vw < 768 ? Math.round(vw * 0.78) : Math.min(420, Math.round(vw * 0.3)), gap: vw < 768 ? 20 : 36 })
    }
    calc()
    window.addEventListener('resize', calc)
    return () => window.removeEventListener('resize', calc)
  }, [])

  const { vw, cardW, gap } = dims
  const trackW = piezas.length * cardW + (piezas.length - 1) * gap
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  // Arranca con la primera tarjeta centrada y termina con la última centrada
  const startX = vw / 2 - cardW / 2 - 96
  const endX = vw / 2 - cardW / 2 - 96 - (trackW - cardW)
  const x = useTransform(scrollYProgress, [0.05, 0.95], [startX, endX], { clamp: true })

  return (
    <section ref={ref} data-scene className="relative h-[420vh]" aria-label="Diseño e impresión 3D">
      <div className="sticky top-0 h-[100svh] overflow-hidden flex flex-col justify-center">
        <div className="max-w-7xl w-full mx-auto px-5 sm:px-8 mb-8 md:mb-10">
          <p className="chapter mb-4">03 — Diseño & impresión 3D</p>
          <h2 className="text-4xl md:text-6xl font-light tracking-[-0.04em] text-ink">
            Objetos que <span className="serif-accent text-energy">no existían.</span>
          </h2>
        </div>
        <motion.div style={{ x, gap }} className="flex pl-24 will-change-transform">
          {piezas.map((p, i) => (
            <Card key={p.title} p={p} i={i} x={x} cardW={cardW} gap={gap} vw={vw} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
