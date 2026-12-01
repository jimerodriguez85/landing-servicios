import { motion } from 'framer-motion'

// Aparición suave al entrar en pantalla. Respeta "reducir movimiento" vía MotionConfig.
export function Reveal({ children, delay = 0, className = '', as = 'div' }) {
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  )
}

// Encabezado estándar de sección
export function SectionHeader({ eyebrow, title, intro, align = 'left' }) {
  const centered = align === 'center'
  return (
    <div className={`mb-12 md:mb-16 ${centered ? 'text-center mx-auto' : ''} max-w-2xl`}>
      <Reveal>
        <p className="eyebrow mb-4">{eyebrow}</p>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="h-display text-4xl md:text-5xl text-ink">{title}</h2>
      </Reveal>
      {intro && (
        <Reveal delay={0.1}>
          <p className="mt-5 text-lg text-ink-2 leading-relaxed">{intro}</p>
        </Reveal>
      )}
    </div>
  )
}

export function Section({ id, children, className = '' }) {
  return (
    <section id={id} className={`px-5 sm:px-6 py-24 md:py-32 ${className}`}>
      <div className="max-w-6xl mx-auto">{children}</div>
    </section>
  )
}

// Logo del trébol, plano
export function TrebolMark({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <circle cx="16" cy="9.5" r="6.5" fill="var(--accent)" />
      <circle cx="9.5" cy="19.5" r="6.5" fill="var(--accent)" />
      <circle cx="22.5" cy="19.5" r="6.5" fill="var(--accent)" />
      <path d="M16 18 Q17 24 15 30" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" fill="none" />
    </svg>
  )
}

export function WhatsAppIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.492a.5.5 0 00.612.637l4.717-1.394A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-2.24 0-4.31-.726-5.993-1.957l-.418-.312-3.06.904.843-3.182-.327-.436A9.96 9.96 0 012 12C2 6.486 6.486 2 12 2s10 4.486 10 10-4.486 10-10 10z" />
    </svg>
  )
}
