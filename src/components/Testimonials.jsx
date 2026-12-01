import { Reveal, Section, SectionHeader } from './ui'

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
      <SectionHeader eyebrow="Testimonios" title="Lo que dicen nuestros clientes." />

      <div className="grid md:grid-cols-2 gap-x-12 gap-y-14">
        {testimonials.map((t, i) => (
          <Reveal as="figure" key={t.name} delay={(i % 2) * 0.08} className="border-l-2 border-accent pl-6 md:pl-8">
            <blockquote className="text-xl md:text-2xl leading-snug tracking-tight text-ink">“{t.text}”</blockquote>
            <figcaption className="mt-6 text-sm">
              <span className="font-semibold text-ink">{t.name}</span>
              <span className="text-ink-3"> — {t.role}</span>
            </figcaption>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
