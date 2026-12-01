import { Globe, Smartphone, Bot, Server } from 'lucide-react'
import { Reveal, Section, SectionHeader, TiltCard } from './ui'

const services = [
  {
    icon: Globe,
    title: 'Desarrollo Web',
    description: 'Sitios web y plataformas modernas, rápidas y responsivas que destacan tu marca.',
  },
  {
    icon: Smartphone,
    title: 'Apps Móviles',
    description: 'Aplicaciones nativas y multiplataforma para iOS y Android que tus usuarios aman.',
  },
  {
    icon: Bot,
    title: 'Automatización',
    description: 'Automatizá procesos repetitivos y ahorrá tiempo con soluciones inteligentes.',
  },
  {
    icon: Server,
    title: 'Software a Medida',
    description: 'Sistemas personalizados que se adaptan exactamente a lo que tu negocio necesita.',
  },
]

export default function Services() {
  return (
    <Section id="servicios">
      <SectionHeader
        eyebrow="Lo que hacemos"
        title="Tecnología a la medida de"
        accent="tu negocio."
        intro="Un estudio integral: si es tecnología, lo hacemos. Desde tu primera página web hasta el sistema que ordena tu empresa."
      />

      <div className="grid sm:grid-cols-2 gap-5" style={{ perspective: 1200 }}>
        {services.map((s, i) => {
          const Icon = s.icon
          return (
            <Reveal key={s.title} delay={(i % 2) * 0.1}>
              <TiltCard className="group h-full rounded-3xl glass p-8 md:p-10 overflow-hidden">
                {/* Número gigante de fondo */}
                <span className="absolute -right-2 -bottom-10 font-mono text-[9rem] font-bold leading-none text-white/[0.03] select-none">
                  0{i + 1}
                </span>

                <div style={{ transform: 'translateZ(50px)' }} className="relative">
                  <span className="relative grid place-items-center w-14 h-14 rounded-2xl bg-gradient-to-br from-[#ff3355] to-[#7c5cff] text-white shadow-[0_10px_40px_-8px_rgba(255,51,85,0.8)] mb-10">
                    <Icon size={26} strokeWidth={1.75} />
                  </span>
                </div>
                <div style={{ transform: 'translateZ(30px)' }} className="relative">
                  <h3 className="text-2xl font-semibold tracking-tight text-ink mb-3">{s.title}</h3>
                  <p className="text-ink-2 leading-relaxed max-w-sm">{s.description}</p>
                </div>
              </TiltCard>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
