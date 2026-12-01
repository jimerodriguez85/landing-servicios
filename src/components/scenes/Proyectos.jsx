import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const proyectos = [
  {
    name: 'Gestión de Alquileres',
    line: 'Propiedades, contratos, pagos y avisos por WhatsApp. Todo en un lugar.',
    tech: 'SvelteKit · Prisma · SQLite',
    hue: 'from-[#ff3355] to-[#7c5cff]',
  },
  {
    name: 'ClipWise',
    line: 'Editor de video con IA: corta silencios y genera subtítulos solo.',
    tech: 'React · Electron · Python · IA',
    hue: 'from-[#7c5cff] to-[#22d3ee]',
  },
  {
    name: 'CuidarT',
    line: 'Turnos, medicamentos y recordatorios de salud, sin olvidos.',
    tech: 'React · Node.js · SQLite',
    hue: 'from-[#ff2d9b] to-[#ff8a3d]',
  },
]

// Cada proyecto se desliza desde abajo y se apila sobre el anterior,
// que se aleja (se achica, se inclina y se oscurece).
function Panel({ p, i, total, progress }) {
  const start = i / total
  const end = (i + 1) / total
  const isLast = i === total - 1
  const scale = useTransform(progress, [start, end], [1, isLast ? 1 : 0.88])
  const rotateX = useTransform(progress, [start, end], [0, isLast ? 0 : 10])
  const dim = useTransform(progress, [start, end], [0, isLast ? 0 : 0.75])

  return (
    <div className="sticky top-0 h-[100svh] px-5 sm:px-8 flex items-start" style={{ paddingTop: `calc(16svh + ${i * 22}px)` }}>
      <motion.article
        style={{ scale, rotateX, transformPerspective: 1400 }}
        className="relative w-full mx-auto max-w-5xl h-[66svh] rounded-[2rem] overflow-hidden border border-white/10 bg-[#0a0910] origin-top shadow-[0_-30px_80px_-20px_rgba(0,0,0,0.8)]"
      >
        <div className={`absolute -inset-1/3 bg-gradient-to-br ${p.hue} opacity-25 blur-[100px]`} />
        <span
          className={`absolute -bottom-[0.2em] right-4 text-[52vw] md:text-[22rem] leading-none font-light tracking-tighter bg-gradient-to-br ${p.hue} bg-clip-text text-transparent opacity-50 select-none`}
          aria-hidden="true"
        >
          {p.name.charAt(0)}
        </span>
        <div className="relative h-full p-8 md:p-14 flex flex-col justify-between">
          <p className="chapter">Caso real · 0{i + 1}</p>
          <div className="max-w-xl">
            <h3 className="text-5xl md:text-7xl font-light tracking-[-0.04em] text-ink">{p.name}</h3>
            <p className="mt-5 text-lg md:text-xl text-ink-2">{p.line}</p>
            <p className="mt-6 font-mono text-xs text-ink-3">{p.tech}</p>
          </div>
        </div>
        <motion.div style={{ opacity: dim }} className="absolute inset-0 bg-black pointer-events-none" />
      </motion.article>
    </div>
  )
}

// Escena 4 · Proyectos
export default function Proyectos() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  return (
    <section data-scene className="relative" aria-label="Proyectos">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 pt-[16svh] pb-[6svh]">
        <p className="chapter mb-4">04 — Proyectos</p>
        <h2 className="text-4xl md:text-6xl font-light tracking-[-0.04em] text-ink">
          Ideas que <span className="serif-accent text-energy">ya funcionan.</span>
        </h2>
      </div>
      <div ref={ref} className="relative">
        {proyectos.map((p, i) => (
          <Panel key={p.name} p={p} i={i} total={proyectos.length} progress={scrollYProgress} />
        ))}
      </div>
    </section>
  )
}
