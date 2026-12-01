import { MapPin, Heart, Rocket } from 'lucide-react'
import { Reveal, Section } from './ui'

const datos = [
  { icon: MapPin, text: 'Patagonia, Argentina' },
  { icon: Heart, text: 'Apasionada por el código' },
  { icon: Rocket, text: '+50 proyectos entregados' },
]

export default function AboutMe() {
  return (
    <Section id="sobre-mi" className="bg-subtle">
      <div className="grid lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-20 items-start">
        <div>
          <Reveal>
            <p className="eyebrow mb-4">Sobre mí</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="h-display text-4xl md:text-5xl text-ink">
              La persona detrás del código.
            </h2>
          </Reveal>
        </div>

        <div>
          <Reveal>
            <p className="text-xl md:text-2xl leading-snug tracking-tight text-ink">
              Soy <span className="text-accent font-semibold">Jime</span>, desarrolladora de software desde la
              Patagonia Argentina. Me apasiona crear soluciones digitales que resuelvan problemas reales y
              ayuden a negocios a crecer.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-6 text-lg text-ink-2 leading-relaxed">
              Creo que la tecnología tiene que ser accesible para todos. Por eso trabajo de cerca con cada
              cliente, entendiendo su negocio para crear exactamente lo que necesitan — ni más, ni menos.
            </p>
          </Reveal>
          <Reveal delay={0.12}>
            <ul className="mt-10 flex flex-wrap gap-3">
              {datos.map(({ icon: Icon, text }) => (
                <li
                  key={text}
                  className="inline-flex items-center gap-2 h-10 px-4 rounded-full bg-surface border border-line text-sm text-ink-2"
                >
                  <Icon size={16} className="text-accent" />
                  {text}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </Section>
  )
}
