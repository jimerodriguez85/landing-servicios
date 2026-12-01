import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { MapPin, Heart, Rocket } from 'lucide-react'
import { Reveal, Section, ScrambleText } from './ui'

const datos = [
  { icon: MapPin, text: 'Patagonia, Argentina' },
  { icon: Heart, text: 'Apasionada por el código' },
  { icon: Rocket, text: '+50 proyectos entregados' },
]

const frase =
  'Soy Jime, desarrolladora de software desde la Patagonia Argentina. Me apasiona crear soluciones digitales que resuelvan problemas reales y ayuden a negocios a crecer.'

// Cada palabra se "enciende" a medida que hacés scroll.
function Word({ children, progress, range, highlight }) {
  const opacity = useTransform(progress, range, [0.12, 1])
  return (
    <motion.span style={{ opacity }} className={`inline-block mr-[0.28em] ${highlight ? 'text-energy font-semibold' : ''}`}>
      {children}
    </motion.span>
  )
}

export default function AboutMe() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] })
  const words = frase.split(' ')

  return (
    <Section id="sobre-mi">
      <Reveal>
        <p className="eyebrow mb-8">
          <ScrambleText text="Sobre mí · La persona detrás del código" />
        </p>
      </Reveal>

      <p ref={ref} className="h-display text-3xl sm:text-4xl md:text-6xl text-ink max-w-5xl" aria-label={frase}>
        {words.map((w, i) => (
          <Word
            key={i}
            progress={scrollYProgress}
            range={[i / words.length, (i + 1) / words.length]}
            highlight={w.startsWith('Jime')}
          >
            {w}
          </Word>
        ))}
      </p>

      <div className="mt-14 grid md:grid-cols-[1.4fr_1fr] gap-10 items-end">
        <Reveal>
          <p className="text-lg text-ink-2 leading-relaxed max-w-xl">
            Creo que la tecnología tiene que ser accesible para todos. Por eso trabajo de cerca con cada cliente,
            entendiendo su negocio para crear exactamente lo que necesitan — ni más, ni menos.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <ul className="flex flex-wrap gap-3 md:justify-end">
            {datos.map((d) => (
              <li key={d.text} className="inline-flex items-center gap-2 h-10 px-4 rounded-full glass text-sm text-ink-2">
                <d.icon size={16} className="text-accent" />
                {d.text}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  )
}
