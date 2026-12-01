import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const items = [
  { word: 'Webs', accent: 'que venden.', line: 'Sitios rápidos y modernos que destacan tu marca.' },
  { word: 'Apps', accent: 'que se usan.', line: 'Para iOS y Android, pensadas para tus clientes.' },
  { word: 'Procesos', accent: 'que se hacen solos.', line: 'Automatizamos lo repetitivo. Vos ganás tiempo.' },
  { word: 'Software', accent: 'a tu medida.', line: 'Sistemas hechos exactamente para tu negocio.' },
]

// Cada palabra entra desde abajo enfocándose y sale hacia arriba desenfocada.
function Word({ item, i, n, progress }) {
  const a = i / n
  const b = (i + 1) / n
  const fade = 0.06
  const first = i === 0
  const last = i === n - 1
  // Rangos siempre dentro de 0–1 y crecientes
  const inStart = Math.max(0, a - fade)
  const outEnd = Math.min(1, b + fade)
  const opacity = useTransform(progress, [inStart, a + fade, b - fade, outEnd], [first ? 1 : 0, 1, 1, last ? 1 : 0])
  const y = useTransform(progress, [inStart, a + fade, b - fade, outEnd], [first ? 0 : 80, 0, 0, last ? 0 : -80])
  const blur = useTransform(progress, [inStart, a + fade, b - fade, outEnd], [first ? 0 : 14, 0, 0, last ? 0 : 14])
  const filter = useTransform(blur, (v) => `blur(${v}px)`)

  return (
    <motion.div style={{ opacity, y, filter }} className="absolute inset-x-0 bottom-0">
      <h3 className="text-[3.4rem] leading-[0.95] sm:text-7xl md:text-8xl lg:text-9xl font-light tracking-[-0.045em] text-ink">
        {item.word}
        <br />
        <span className="serif-accent text-energy">{item.accent}</span>
      </h3>
      <p className="mt-8 text-lg md:text-xl text-ink-2 max-w-md">{item.line}</p>
    </motion.div>
  )
}

// Escena 2 · Software: sección fija mientras las palabras se reemplazan con el scroll.
export default function Software() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const bar = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section ref={ref} data-scene className="relative h-[340vh]" aria-label="Software">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div className="absolute inset-0 scrim-left hidden md:block pointer-events-none" />
        <div className="absolute inset-0 scrim-bottom md:hidden pointer-events-none" />
        <div className="relative h-full max-w-7xl mx-auto px-5 sm:px-8 flex flex-col justify-end pb-24 md:pb-28">
          <p className="chapter mb-8">02 — Software</p>
          <div className="relative h-[52svh] md:h-[56svh]">
            {items.map((it, i) => (
              <Word key={it.word} item={it} i={i} n={items.length} progress={scrollYProgress} />
            ))}
          </div>
          <div className="mt-10 h-px w-full max-w-xs bg-white/10 overflow-hidden">
            <motion.div className="h-full origin-left bg-gradient-to-r from-[#ff3355] to-[#7c5cff]" style={{ scaleX: bar }} />
          </div>
        </div>
      </div>
      {/* Texto completo para lectores de pantalla */}
      <ul className="sr-only">
        {items.map((it) => (
          <li key={it.word}>
            {it.word} {it.accent} {it.line}
          </li>
        ))}
      </ul>
    </section>
  )
}
