import { Globe, Smartphone, Bot, Server } from 'lucide-react'
import { Reveal, Section, SectionHeader } from './ui'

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
        title="Tecnología a la medida de tu negocio."
        intro="Un estudio integral: si es tecnología, lo hacemos. Desde tu primera página web hasta el sistema que ordena tu empresa."
      />

      <Reveal className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-line border border-line rounded-2xl overflow-hidden">
        {services.map((s, i) => {
          const Icon = s.icon
          return (
            <div key={s.title} className="group bg-bg p-7 md:p-8">
              <div className="flex items-center justify-between mb-10">
                <Icon size={24} strokeWidth={1.5} className="text-ink group-hover:text-accent transition-colors" />
                <span className="text-xs text-ink-3 tabular-nums">0{i + 1}</span>
              </div>
              <h3 className="text-xl font-semibold tracking-tight text-ink mb-3">{s.title}</h3>
              <p className="text-ink-2 leading-relaxed">{s.description}</p>
            </div>
          )
        })}
      </Reveal>
    </Section>
  )
}
