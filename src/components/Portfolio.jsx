import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { ExternalLink } from 'lucide-react'
import { RevealText } from './AnimatedText'

// Proyectos reales. Cuando tengas el screenshot, agregá `image: '/proyectos/x.png'`
// (poné el archivo en /public/proyectos/) y la tarjeta lo muestra sola.
const projects = [
  {
    title: 'Gestión de Alquileres',
    description: 'Sistema completo para administrar propiedades, contratos, pagos, servicios, ajuste IPC automático, reclamos con fotos y notificaciones por WhatsApp.',
    tech: ['SvelteKit', 'Prisma', 'SQLite', 'Tailwind'],
    gradient: 'from-neon-pink to-neon-purple',
    image: null,
    link: null,
  },
  {
    title: 'ClipWise',
    description: 'Editor de video con IA: corte automático de silencios, generación de subtítulos y recorte inteligente. App de escritorio multiplataforma.',
    tech: ['React', 'Electron', 'Python', 'IA'],
    gradient: 'from-neon-cyan to-neon-green',
    image: null,
    link: null,
  },
  {
    title: 'CuidarT · Control Salud',
    description: 'Plataforma de seguimiento de salud: turnos, medicamentos, estudios y recordatorios automáticos.',
    tech: ['React', 'Node.js', 'SQLite'],
    gradient: 'from-neon-purple to-neon-pink',
    image: null,
    link: null,
  },
]

// Cover de marca elegante para cuando todavía no hay screenshot.
function BrandedCover({ project }) {
  return (
    <div className={`relative w-full h-full bg-gradient-to-br ${project.gradient} overflow-hidden`}>
      {/* Capa oscura para legibilidad */}
      <div className="absolute inset-0 bg-dark-bg/70" />

      {/* Patrón de puntos sutil */}
      <div
        className="absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '18px 18px',
        }}
      />

      {/* Monograma gigante del proyecto */}
      <span
        className={`absolute -bottom-6 -right-2 text-[8rem] font-black leading-none bg-gradient-to-br ${project.gradient} bg-clip-text text-transparent opacity-40 select-none`}
      >
        {project.title.charAt(0)}
      </span>

      {/* Mini trébol de marca (cohesión) */}
      <svg viewBox="0 0 32 32" className="absolute top-4 left-4 w-6 h-6 opacity-80">
        <circle cx="16" cy="9" r="7" fill="#ff4466" />
        <circle cx="9" cy="20" r="7" fill="#ff4466" />
        <circle cx="23" cy="20" r="7" fill="#ff4466" />
        <rect x="14" y="19" width="4" height="10" rx="2" fill="#8b1a2b" />
      </svg>

      {/* Etiqueta */}
      <span className="absolute bottom-3 left-4 text-xs font-medium tracking-wide text-white/70">
        Caso real
      </span>
    </div>
  )
}

export default function Portfolio() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <section id="portfolio" ref={ref} className="relative py-24 px-6 overflow-hidden">
      <motion.div
        className="absolute bottom-0 right-0 w-96 h-96 bg-neon-purple/5 rounded-full blur-[150px]"
        animate={{ x: [0, -20, 0] }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <RevealText className="text-neon-cyan text-sm tracking-[0.3em] uppercase mb-4">
            Portfolio
          </RevealText>
          <RevealText delay={0.2}>
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Proyectos <span className="text-neon-purple">reales</span>
            </h2>
          </RevealText>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((project, i) => {
            const CardTag = project.link ? motion.a : motion.div
            return (
              <CardTag
                key={project.title}
                {...(project.link ? { href: project.link, target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="group flex flex-col bg-dark-card border border-dark-border rounded-2xl overflow-hidden hover:border-gray-600 transition-colors cursor-pointer"
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                whileHover={{ y: -6 }}
              >
                {/* Cover: imagen real si existe, si no el cover de marca */}
                <div className="aspect-video w-full overflow-hidden">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={`Captura de ${project.title}`}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <BrandedCover project={project} />
                  )}
                </div>

                <div className="flex flex-col flex-1 p-6">
                  <h3 className="text-white font-bold text-lg mb-2 group-hover:text-neon-cyan transition-colors flex items-center gap-2">
                    {project.title}
                    {project.link && (
                      <ExternalLink size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    )}
                  </h3>

                  <p className="text-gray-500 text-sm leading-relaxed mb-4 flex-1">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded-lg bg-dark-bg border border-dark-border text-gray-400 text-xs"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </CardTag>
            )
          })}
        </div>
      </div>
    </section>
  )
}
