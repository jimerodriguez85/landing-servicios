import { Star } from 'lucide-react'
import { Reveal, Section, SectionHeader, TiltCard } from './ui'

const testimonials = [
  {
    name: 'Martín López',
    role: 'Dueño de Pizzería Don Martín',
    text: 'Nos armaron un sistema de pedidos online que nos cambió el negocio. Ahora recibimos el triple de pedidos y todo automatizado.',
  },
  {
    name: 'Carolina Ruiz',
    role: 'Directora en Estudio Contable CR',
    text: 'La app para gestionar turnos de nuestros clientes fue exactamente lo que necesitábamos. Rápidos, profesionales y siempre disponibles.',
  },
  {
    name: 'Diego Fernández',
    role: 'CEO de Logística Sur',
    text: 'Automatizaron nuestros reportes de flota y nos ahorraron 20 horas semanales de trabajo manual. Una inversión que se pagó sola.',
  },
  {
    name: 'Lucía Martínez',
    role: 'Fundadora de Tienda Lulú',
    text: 'Mi tienda online quedó hermosa y vende sola. El soporte post-lanzamiento es increíble, siempre están ahí.',
  },
]

export default function Testimonials() {
  return (
    <Section id="testimonios">
      <SectionHeader eyebrow="Testimonios" title="Lo que dicen nuestros" accent="clientes." />

      <div className="grid md:grid-cols-2 gap-5" style={{ perspective: 1200 }}>
        {testimonials.map((t, i) => (
          <Reveal key={t.name} delay={(i % 2) * 0.1} className={i % 2 === 1 ? 'md:translate-y-12' : ''}>
            <TiltCard as="figure" max={8} className="h-full rounded-3xl glass p-8 md:p-10">
              <div className="flex gap-1 mb-6 text-accent" aria-label="5 de 5 estrellas">
                {Array.from({ length: 5 }).map((_, k) => (
                  <Star key={k} size={16} className="fill-current drop-shadow-[0_0_6px_#ff3355]" />
                ))}
              </div>
              <blockquote className="text-xl md:text-2xl leading-snug tracking-tight text-ink">“{t.text}”</blockquote>
              <figcaption className="mt-8 flex items-center gap-3">
                <span className="grid place-items-center w-11 h-11 rounded-full bg-gradient-to-br from-[#ff3355] to-[#7c5cff] font-semibold text-white">
                  {t.name.charAt(0)}
                </span>
                <span className="text-sm">
                  <span className="block font-semibold text-ink">{t.name}</span>
                  <span className="block text-ink-3">{t.role}</span>
                </span>
              </figcaption>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
