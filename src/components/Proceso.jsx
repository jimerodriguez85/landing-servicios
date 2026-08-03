import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { MessageCircle, PenTool, Printer, PackageCheck } from 'lucide-react'
import { RevealText } from './AnimatedText'

const tint = (accent, pct) => `color-mix(in srgb, ${accent} ${pct}%, transparent)`

const pasos = [
  {
    icon: MessageCircle,
    n: '01',
    title: 'Contanos tu idea',
    desc: 'Nos escribís por WhatsApp con tu idea, un boceto o una foto de referencia. Sin compromiso.',
    accent: 'var(--color-neon-cyan)',
  },
  {
    icon: PenTool,
    n: '02',
    title: 'La diseñamos en 3D',
    desc: 'Modelamos tu pieza a medida y te mostramos el diseño para aprobar antes de imprimir.',
    accent: 'var(--color-neon-pink)',
  },
  {
    icon: Printer,
    n: '03',
    title: 'La imprimimos',
    desc: 'Con los materiales y colores que elijas, y con acabado de calidad revisado pieza por pieza.',
    accent: 'var(--color-neon-green)',
  },
  {
    icon: PackageCheck,
    n: '04',
    title: 'La recibís',
    desc: 'Coordinamos la entrega en Las Heras y hacemos envíos a toda la Patagonia.',
    accent: 'var(--color-neon-purple)',
  },
]

function Paso({ paso, index }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })
  const Icon = paso.icon

  return (
    <motion.div
      ref={ref}
      className="relative flex flex-col p-7 rounded-2xl bg-dark-card border border-dark-border"
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.12, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{ y: -6 }}
    >
      {/* Número de paso */}
      <span
        className="absolute top-5 right-6 text-5xl font-black leading-none select-none"
        style={{ color: tint(paso.accent, 22) }}
      >
        {paso.n}
      </span>

      {/* Icono */}
      <div
        className="inline-flex self-start p-3.5 rounded-xl mb-5"
        style={{ background: tint(paso.accent, 12), color: paso.accent }}
      >
        <Icon size={26} />
      </div>

      <h3 className="text-lg font-bold text-white mb-2">{paso.title}</h3>
      <p className="text-gray-400 text-sm leading-relaxed">{paso.desc}</p>
    </motion.div>
  )
}

export default function Proceso() {
  const sectionRef = useRef(null)

  return (
    <section id="proceso" ref={sectionRef} className="relative py-24 px-6 overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <RevealText className="text-neon-cyan text-sm tracking-[0.3em] uppercase mb-4">
            Simple y sin vueltas
          </RevealText>
          <RevealText delay={0.2}>
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Cómo <span className="text-neon-pink">trabajamos</span>
            </h2>
          </RevealText>
          <RevealText delay={0.3}>
            <p className="mt-4 max-w-2xl mx-auto text-gray-400">
              De tu idea al objeto en la mano, en cuatro pasos claros. Vos dirigís, nosotros lo hacemos realidad.
            </p>
          </RevealText>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pasos.map((paso, i) => (
            <Paso key={paso.n} paso={paso} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
