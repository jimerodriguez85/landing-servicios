import { ArrowUpRight } from 'lucide-react'
import { Reveal, Section, SectionHeader, TrebolMark } from './ui'

// Proyectos reales. Cuando tengas el screenshot, agregá `image: '/proyectos/x.png'`
// (poné el archivo en /public/proyectos/) y la tarjeta lo muestra sola.
const projects = [
  {
    title: 'Gestión de Alquileres',
    description:
      'Sistema completo para administrar propiedades, contratos, pagos, servicios, ajuste IPC automático, reclamos con fotos y notificaciones por WhatsApp.',
    tech: ['SvelteKit', 'Prisma', 'SQLite', 'Tailwind'],
    image: null,
    link: null,
  },
  {
    title: 'ClipWise',
    description:
      'Editor de video con IA: corte automático de silencios, generación de subtítulos y recorte inteligente. App de escritorio multiplataforma.',
    tech: ['React', 'Electron', 'Python', 'IA'],
    image: null,
    link: null,
  },
  {
    title: 'CuidarT · Control Salud',
    description: 'Plataforma de seguimiento de salud: turnos, medicamentos, estudios y recordatorios automáticos.',
    tech: ['React', 'Node.js', 'SQLite'],
    image: null,
    link: null,
  },
]

// Portada sobria mientras no haya captura real.
function Cover({ project }) {
  return (
    <div className="relative w-full h-full bg-subtle overflow-hidden">
      <TrebolMark className="absolute top-5 left-5 w-5 h-5" />
      <span className="absolute -bottom-8 -right-1 text-[9rem] font-bold leading-none tracking-tighter text-line select-none group-hover:text-accent/20 transition-colors duration-500">
        {project.title.charAt(0)}
      </span>
      <span className="absolute bottom-4 left-5 text-xs font-medium text-ink-3">Caso real</span>
    </div>
  )
}

export default function Portfolio() {
  return (
    <Section id="portfolio">
      <SectionHeader eyebrow="Portfolio" title="Proyectos reales." />

      <div className="grid md:grid-cols-3 gap-6">
        {projects.map((project, i) => {
          const Tag = project.link ? 'a' : 'article'
          const linkProps = project.link ? { href: project.link, target: '_blank', rel: 'noopener noreferrer' } : {}
          return (
            <Reveal key={project.title} delay={i * 0.08}>
              <Tag {...linkProps} className="group flex flex-col h-full">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-line">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={`Captura de ${project.title}`}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  ) : (
                    <Cover project={project} />
                  )}
                </div>

                <div className="pt-6 flex flex-col flex-1">
                  <h3 className="text-lg font-semibold tracking-tight text-ink flex items-center gap-1.5">
                    {project.title}
                    {project.link && <ArrowUpRight size={16} className="text-ink-3 group-hover:text-accent" />}
                  </h3>
                  <p className="mt-2 text-ink-2 text-[15px] leading-relaxed flex-1">{project.description}</p>
                  <p className="mt-4 text-sm text-ink-3">{project.tech.join(' · ')}</p>
                </div>
              </Tag>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
