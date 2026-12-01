import { motion } from 'framer-motion'
import { Reveal, Section, SectionHeader } from './ui'

// Posiciones aproximadas (en %) sobre un plano de la zona norte de Santa Cruz.
const ciudades = [
  { nombre: 'Las Heras', desc: 'Base central', x: 52, y: 42, destacada: true },
  { nombre: 'Perito Moreno', desc: 'Zona oeste', x: 22, y: 50 },
  { nombre: 'Pico Truncado', desc: 'Zona norte', x: 70, y: 36 },
  { nombre: 'Los Antiguos', desc: 'Lago Buenos Aires', x: 10, y: 44 },
  { nombre: 'Gobernador Gregores', desc: 'Zona centro', x: 40, y: 80 },
  { nombre: 'Caleta Olivia', desc: 'Zona costera', x: 86, y: 22 },
]

function Radar() {
  const base = ciudades[0]
  return (
    <div className="relative" style={{ perspective: 1100 }}>
      <motion.div
        className="relative aspect-[16/10] rounded-3xl border border-white/10 overflow-hidden bg-[#0b0a12]"
        style={{ transformStyle: 'preserve-3d' }}
        initial={{ rotateX: 0 }}
        whileInView={{ rotateX: 38 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div
          className="absolute inset-0 opacity-50"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,51,85,0.18) 1px, transparent 1px), linear-gradient(90deg, rgba(255,51,85,0.18) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
        {/* Barrido de radar desde la base */}
        <div
          className="absolute w-[160%] aspect-square rounded-full motion-safe:animate-[spin_6s_linear_infinite]"
          style={{
            left: `${base.x}%`,
            top: `${base.y}%`,
            translate: '-50% -50%',
            background: 'conic-gradient(from 0deg, rgba(255,51,85,0.35), transparent 22%)',
          }}
        />
        {/* Líneas de conexión */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {ciudades.slice(1).map((c) => (
            <line key={c.nombre} x1={base.x} y1={base.y} x2={c.x} y2={c.y} stroke="rgba(255,45,155,0.45)" strokeWidth="0.25" strokeDasharray="1 1" vectorEffect="non-scaling-stroke" />
          ))}
        </svg>
        {ciudades.map((c, i) => (
          <div key={c.nombre} className="absolute" style={{ left: `${c.x}%`, top: `${c.y}%` }}>
            <span className="absolute -translate-x-1/2 -translate-y-1/2 block">
              <span
                className="absolute inset-0 rounded-full bg-accent motion-safe:animate-[ping-ring_2.4s_ease-out_infinite]"
                style={{ animationDelay: `${i * 0.35}s` }}
              />
              <span className={`relative block rounded-full ${c.destacada ? 'w-4 h-4 bg-white shadow-[0_0_20px_6px_#ff3355]' : 'w-2.5 h-2.5 bg-accent shadow-[0_0_12px_#ff3355]'}`} />
            </span>
            <span
              className={`absolute left-3 -top-7 whitespace-nowrap font-mono text-[10px] sm:text-xs ${c.destacada ? 'text-white' : 'text-ink-2'}`}
            >
              {c.nombre}
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  )
}

export default function Coverage() {
  return (
    <Section id="cobertura">
      <SectionHeader
        eyebrow="Cobertura"
        title="Toda la zona norte de"
        accent="Santa Cruz."
        intro="Trabajamos con emprendedores y PyMEs de toda la región. Presencial o remoto, estamos cerca."
      />

      <Reveal>
        <Radar />
      </Reveal>

      <Reveal>
        <ul className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-3">
          {ciudades.map((c) => (
            <li key={c.nombre} className={`rounded-2xl p-4 ${c.destacada ? 'bg-gradient-to-br from-[#ff3355]/25 to-[#7c5cff]/15 border border-accent/40' : 'glass'}`}>
              <p className={`font-semibold tracking-tight ${c.destacada ? 'text-white' : 'text-ink'}`}>{c.nombre}</p>
              <p className="text-sm text-ink-3 mt-0.5">{c.desc}</p>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-ink-2">También trabajamos de forma remota con clientes de todo el país.</p>
      </Reveal>
    </Section>
  )
}
