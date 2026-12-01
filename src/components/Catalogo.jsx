import { useEffect, useRef, useState } from 'react'
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from 'framer-motion'
import { Trophy, KeyRound, Lightbulb, Store, HeartHandshake, Sparkles, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { Reveal, Section, SectionHeader, TiltCard, WhatsAppIcon } from './ui'
import { btnPrimary, waLink } from './lib'

const pedir = (t) => waLink(`Hola Jime! Me interesa el diseño 3D: "${t}". ¿Me pasás un presupuesto? 🧩`)

const productos = [
  { icon: Trophy, title: 'Figuras deportivas & coleccionables', desc: 'Figuras de futbolistas, ídolos y personajes. Tu pasión o tu marca, hecha objeto.' },
  { icon: KeyRound, title: 'Llaveros & merch', desc: 'Llaveros, imanes y merchandising con tu logo, nombre o diseño propio.' },
  { icon: Lightbulb, title: 'Lámparas & decoración', desc: 'Lámparas, macetas, organizadores y objetos deco únicos para tu casa.' },
  { icon: Store, title: 'Carteles & logos para empresa', desc: 'Carteles, logos y señalética 3D que hacen destacar tu negocio.' },
  { icon: HeartHandshake, title: 'Prótesis & impacto social', desc: 'Prótesis y piezas de asistencia. Tecnología accesible con impacto real.' },
  { icon: Sparkles, title: 'Diseño innovador a medida', desc: '¿Tenés una idea que todavía no existe? La hacemos realidad en 3D.' },
]

function Card({ p, active = true }) {
  const Icon = p.icon
  return (
    <a
      href={pedir(p.title)}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={active ? 0 : -1}
      aria-label={`Pedir presupuesto por WhatsApp: ${p.title}`}
      className="group relative flex flex-col h-full p-7 rounded-3xl overflow-hidden border border-white/10 bg-[linear-gradient(160deg,rgba(40,14,24,0.95),rgba(12,10,20,0.95))]"
    >
      {/* Capas de impresión 3D */}
      <span
        className="absolute inset-0 opacity-40 pointer-events-none"
        style={{ backgroundImage: 'repeating-linear-gradient(0deg, rgba(255,255,255,0.05) 0 1px, transparent 1px 6px)' }}
      />
      <span className="absolute -top-20 -right-20 w-52 h-52 rounded-full bg-accent/25 blur-3xl pointer-events-none" />
      <div className="relative flex items-start justify-between mb-10">
        <span className="grid place-items-center w-12 h-12 rounded-2xl bg-gradient-to-br from-[#ff3355] to-[#7c5cff] text-white shadow-[0_8px_30px_-6px_rgba(255,51,85,0.9)]">
          <Icon size={22} strokeWidth={1.75} />
        </span>
        <ArrowUpRight size={20} className="text-ink-3 group-hover:text-white transition-colors" />
      </div>
      <h3 className="relative text-xl font-semibold tracking-tight text-ink mb-3 leading-snug">{p.title}</h3>
      <p className="relative text-ink-2 text-[15px] leading-relaxed flex-1">{p.desc}</p>
      <span className="relative mt-6 font-mono text-xs uppercase tracking-[0.15em] text-accent">Pedir presupuesto →</span>
    </a>
  )
}

// Carrusel en anillo 3D: las piezas giran alrededor de un eje. Se arrastra o se usa con flechas.
function Ring() {
  const n = productos.length
  const step = 360 / n
  const radius = 430
  const rot = useMotionValue(0)
  const reduce = useReducedMotion()
  const [index, setIndex] = useState(0)
  const dragging = useRef(false)
  const hovering = useRef(false)

  useEffect(() => rot.on('change', (v) => setIndex(((Math.round(-v / step) % n) + n) % n)), [rot, step, n])

  const go = (dir) => {
    const target = Math.round(rot.get() / step) * step - dir * step
    animate(rot, target, { type: 'spring', stiffness: 70, damping: 16 })
  }

  // Giro automático lento mientras no se interactúa
  useEffect(() => {
    if (reduce) return
    const id = setInterval(() => {
      if (!dragging.current && !hovering.current) go(1)
    }, 3500)
    return () => clearInterval(id)
  })

  const onPan = (_, info) => rot.set(rot.get() + info.delta.x * 0.25)
  const onPanEnd = (_, info) => {
    dragging.current = false
    const target = Math.round((rot.get() + info.velocity.x * 0.05) / step) * step
    animate(rot, target, { type: 'spring', stiffness: 70, damping: 16 })
  }

  const transform = useTransform(rot, (v) => `translateZ(-${radius}px) rotateY(${v}deg)`)

  return (
    <div
      className="relative h-[460px] select-none"
      style={{ perspective: 1400 }}
      onPointerEnter={() => (hovering.current = true)}
      onPointerLeave={() => (hovering.current = false)}
    >
      <motion.div
        className="absolute inset-0 cursor-grab active:cursor-grabbing touch-pan-y"
        onPanStart={() => (dragging.current = true)}
        onPan={onPan}
        onPanEnd={onPanEnd}
      >
        <motion.div
          className="absolute left-1/2 top-6 w-[320px] h-[360px] -ml-[160px]"
          style={{ transformStyle: 'preserve-3d', transform }}
        >
          {productos.map((p, i) => (
            <div
              key={p.title}
              className="absolute inset-0 transition-[filter,opacity] duration-500"
              style={{
                transform: `rotateY(${i * step}deg) translateZ(${radius}px)`,
                filter: i === index ? 'none' : 'brightness(0.45) saturate(0.6)',
                opacity: i === index ? 1 : 0.75,
              }}
            >
              <Card p={p} active={i === index} />
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Reflejo en el piso */}
      <div className="absolute left-1/2 -translate-x-1/2 bottom-6 w-[640px] h-16 rounded-[50%] bg-accent/20 blur-2xl pointer-events-none" />

      <div className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-4">
        <button onClick={() => go(-1)} aria-label="Anterior" className="grid place-items-center w-11 h-11 rounded-full glass text-ink hover:border-white/30">
          <ChevronLeft size={20} />
        </button>
        <span className="font-mono text-sm text-ink-2 tabular-nums w-14 text-center">
          0{index + 1} / 0{n}
        </span>
        <button onClick={() => go(1)} aria-label="Siguiente" className="grid place-items-center w-11 h-11 rounded-full glass text-ink hover:border-white/30">
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  )
}

export default function Catalogo() {
  return (
    <Section id="catalogo" className="overflow-hidden">
      <div className="absolute inset-0 -z-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(255,51,85,0.12),transparent_60%)]" />
      <SectionHeader
        eyebrow="Diseño & impresión 3D"
        title="Lo que imprimimos"
        accent="para vos."
        intro="Cada pieza se diseña a medida y se imprime capa por capa. Girá el carrusel, elegí lo tuyo y pedí tu presupuesto sin cargo."
        align="center"
      />

      {/* Escritorio: anillo 3D */}
      <Reveal className="hidden md:block">
        <Ring />
      </Reveal>

      {/* Celular: tarjetas con inclinación */}
      <div className="md:hidden grid gap-4">
        {productos.map((p, i) => (
          <Reveal key={p.title} delay={(i % 2) * 0.08}>
            <TiltCard className="rounded-3xl">
              <Card p={p} />
            </TiltCard>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-4 text-center">
        <p className="text-lg text-ink-2">¿No ves lo tuyo?</p>
        <a href={pedir('un diseño personalizado')} target="_blank" rel="noopener noreferrer" className={btnPrimary}>
          <WhatsAppIcon className="w-[18px] h-[18px]" /> Contanos tu idea
        </a>
      </Reveal>
    </Section>
  )
}
