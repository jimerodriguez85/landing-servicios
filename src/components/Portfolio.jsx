import { ArrowUpRight } from 'lucide-react'
import { Reveal, Section, SectionHeader, TiltCard, TrebolMark } from './ui'

// Proyectos reales. Cuando tengas el screenshot, agregá `image: '/proyectos/x.png'`
// (poné el archivo en /public/proyectos/) y la tarjeta lo muestra sola.
const projects = [
  {
    title: 'Gestión de Alquileres',
    description:
      'Sistema completo para administrar propiedades, contratos, pagos, servicios, ajuste IPC automático, reclamos con fotos y notificaciones por WhatsApp.',
    tech: ['SvelteKit', 'Prisma', 'SQLite', 'Tailwind'],
    hue: 'from-[#ff3355] to-[#7c5cff]',
    image: null,
    link: null,
  },
  {
    title: 'ClipWise',
    description:
      'Editor de video con IA: corte automático de silencios, generación de subtítulos y recorte inteligente. App de escritorio multiplataforma.',
    tech: ['React', 'Electron', 'Python', 'IA'],
    hue: 'from-[#7c5cff] to-[#22d3ee]',
    image: null,
    link: null,
  },
  {
    title: 'CuidarT · Control Salud',
    description: 'Plataforma de seguimiento de salud: turnos, medicamentos, estudios y recordatorios automáticos.',
    tech: ['React', 'Node.js', 'SQLite'],
    hue: 'from-[#ff2d9b] to-[#ff8a3d]',
    image: null,
    link: null,
  },
]

// Portada holográfica mientras no haya captura real.
function Cover({ project }) {
  return (
    <div className="relative w-full h-full bg-[#0b0a12] overflow-hidden">
      <div className={`absolute -inset-1/4 bg-gradient-to-br ${project.hue} opacity-30 blur-3xl group-hover:opacity-60 transition-opacity duration-700`} />
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.12) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          maskImage: 'radial-gradient(circle at 70% 60%, #000, transparent 75%)',
        }}
      />
      <span className={`absolute -bottom-10 right-2 text-[10rem] font-bold leading-none tracking-tighter bg-gradient-to-br ${project.hue} bg-clip-text text-transparent opacity-80 select-none`}>
        {project.title.charAt(0)}
      </span>
      <TrebolMark className="absolute top-5 left-5 w-5 h-5" />
      <span className="absolute bottom-4 left-5 font-mono text-[11px] uppercase tracking-[0.15em] text-ink-2">Caso real</span>
    </div>
  )
}

export default function Portfolio() {
  return (
    <Section id="portfolio">
      <SectionHeader eyebrow="Portfolio" title="Proyectos" accent="reales." />

      <div className="grid md:grid-cols-3 gap-6" style={{ perspective: 1200 }}>
        {projects.map((project, i) => {
          const linkProps = project.link
            ? { as: 'a', href: project.link, target: '_blank', rel: 'noopener noreferrer' }
            : { as: 'article' }
          return (
            <Reveal key={project.title} delay={i * 0.12}>
              <TiltCard {...linkProps} max={12} className="group flex flex-col h-full rounded-3xl glass overflow-hidden">
                <div className="aspect-[4/3] overflow-hidden">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={`Captura de ${project.title}`}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  ) : (
                    <Cover project={project} />
                  )}
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-xl font-semibold tracking-tight text-ink flex items-center gap-1.5">
                    {project.title}
                    {project.link && <ArrowUpRight size={16} className="text-ink-3 group-hover:text-accent" />}
                  </h3>
                  <p className="mt-2 text-ink-2 text-[15px] leading-relaxed flex-1">{project.description}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <li key={t} className="font-mono text-[11px] px-2.5 py-1 rounded-full border border-white/10 text-ink-2">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </TiltCard>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
