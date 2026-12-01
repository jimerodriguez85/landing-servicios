import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { MessageCircle, PenTool, Printer, PackageCheck } from 'lucide-react'
import { Reveal, Section, SectionHeader } from './ui'

const pasos = [
  { icon: MessageCircle, title: 'Contanos tu idea', desc: 'Nos escribís por WhatsApp con tu idea, un boceto o una foto de referencia. Sin compromiso.' },
  { icon: PenTool, title: 'La diseñamos en 3D', desc: 'Modelamos tu pieza a medida y te mostramos el diseño para aprobar antes de imprimir.' },
  { icon: Printer, title: 'La imprimimos', desc: 'Con los materiales y colores que elijas, y con acabado de calidad revisado pieza por pieza.' },
  { icon: PackageCheck, title: 'La recibís', desc: 'Coordinamos la entrega en Las Heras y hacemos envíos a toda la Patagonia.' },
]

export default function Proceso() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] })
  const fill = useSpring(scrollYProgress, { stiffness: 90, damping: 22 })

  return (
    <Section id="proceso">
      <SectionHeader
        eyebrow="Simple y sin vueltas"
        title="Cómo"
        accent="trabajamos."
        intro="De tu idea al objeto en la mano, en cuatro pasos claros. Vos dirigís, nosotros lo hacemos realidad."
      />

      <div ref={ref} className="relative pl-14 md:pl-0">
        {/* Línea de energía: vertical en celular, horizontal en escritorio */}
        <div className="absolute left-5 top-2 bottom-2 w-px bg-line md:hidden">
          <motion.div className="absolute inset-0 origin-top bg-gradient-to-b from-[#ff3355] to-[#7c5cff] shadow-[0_0_12px_#ff3355]" style={{ scaleY: fill }} />
        </div>
        <div className="hidden md:block absolute left-0 right-0 top-7 h-px bg-line">
          <motion.div className="absolute inset-0 origin-left bg-gradient-to-r from-[#ff3355] via-[#ff2d9b] to-[#7c5cff] shadow-[0_0_14px_#ff3355]" style={{ scaleX: fill }} />
        </div>

        <ol className="grid md:grid-cols-4 gap-12 md:gap-8">
          {pasos.map((p, i) => {
            const Icon = p.icon
            return (
              <Reveal as="li" key={p.title} delay={i * 0.12} className="relative">
                <span className="absolute -left-14 md:static grid place-items-center w-14 h-14 md:mb-8 rounded-2xl bg-bg border border-white/15 text-ink shadow-[0_0_0_6px_var(--bg),0_0_30px_-5px_rgba(255,51,85,0.6)] -translate-x-[7px] md:translate-x-0">
                  <Icon size={22} strokeWidth={1.75} />
                </span>
                <p className="font-mono text-xs text-accent tracking-[0.15em] mb-2">PASO 0{i + 1}</p>
                <h3 className="text-xl font-semibold tracking-tight text-ink mb-2">{p.title}</h3>
                <p className="text-ink-2 text-[15px] leading-relaxed">{p.desc}</p>
              </Reveal>
            )
          })}
        </ol>
      </div>
    </Section>
  )
}
