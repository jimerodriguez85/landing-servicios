import { Trophy, KeyRound, Lightbulb, Store, HeartHandshake, Sparkles, ArrowUpRight } from 'lucide-react'
import { Reveal, Section, SectionHeader, WhatsAppIcon } from './ui'
import { btnPrimary, waLink } from './lib'

const pedir = (t) => waLink(`Hola Jime! Me interesa el diseño 3D: "${t}". ¿Me pasás un presupuesto? 🧩`)

const productos = [
  {
    icon: Trophy,
    title: 'Figuras deportivas & coleccionables',
    desc: 'Figuras de futbolistas, ídolos y personajes. Tu pasión o tu marca, hecha objeto.',
  },
  {
    icon: KeyRound,
    title: 'Llaveros & merch',
    desc: 'Llaveros, imanes y merchandising con tu logo, nombre o diseño propio.',
  },
  {
    icon: Lightbulb,
    title: 'Lámparas & decoración',
    desc: 'Lámparas, macetas, organizadores y objetos deco únicos para tu casa.',
  },
  {
    icon: Store,
    title: 'Carteles & logos para empresa',
    desc: 'Carteles, logos y señalética 3D que hacen destacar tu negocio.',
  },
  {
    icon: HeartHandshake,
    title: 'Prótesis & impacto social',
    desc: 'Prótesis y piezas de asistencia. Tecnología accesible con impacto real.',
  },
  {
    icon: Sparkles,
    title: 'Diseño innovador a medida',
    desc: '¿Tenés una idea que todavía no existe? La hacemos realidad en 3D.',
  },
]

export default function Catalogo() {
  return (
    <Section id="catalogo" className="bg-subtle">
      <SectionHeader
        eyebrow="Diseño & impresión 3D"
        title="Lo que imprimimos para vos."
        intro="Cada pieza se diseña a medida y se imprime capa por capa. Elegí lo tuyo y pedí tu presupuesto sin cargo."
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {productos.map((p, i) => {
          const Icon = p.icon
          return (
            <Reveal key={p.title} delay={(i % 3) * 0.06}>
              <a
                href={pedir(p.title)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Pedir presupuesto por WhatsApp: ${p.title}`}
                className="group flex flex-col h-full p-7 rounded-2xl bg-surface border border-line hover:border-ink transition-colors"
              >
                <div className="flex items-start justify-between mb-8">
                  <span className="grid place-items-center w-11 h-11 rounded-xl bg-accent-soft text-accent">
                    <Icon size={22} strokeWidth={1.75} />
                  </span>
                  <ArrowUpRight
                    size={20}
                    className="text-ink-3 group-hover:text-ink group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all"
                  />
                </div>
                <h3 className="text-lg font-semibold tracking-tight text-ink mb-2 leading-snug">{p.title}</h3>
                <p className="text-ink-2 text-[15px] leading-relaxed flex-1">{p.desc}</p>
                <span className="mt-6 text-sm font-medium text-ink-3 group-hover:text-accent transition-colors">
                  Pedir presupuesto
                </span>
              </a>
            </Reveal>
          )
        })}
      </div>

      <Reveal className="mt-12 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:justify-between p-7 rounded-2xl border border-dashed border-line bg-surface">
        <p className="text-lg text-ink">
          ¿No ves lo tuyo? <span className="text-ink-2">Contanos tu idea y la diseñamos.</span>
        </p>
        <a href={pedir('un diseño personalizado')} target="_blank" rel="noopener noreferrer" className={btnPrimary}>
          <WhatsAppIcon className="w-[18px] h-[18px]" /> Contanos tu idea
        </a>
      </Reveal>
    </Section>
  )
}
