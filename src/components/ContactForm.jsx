import { useState } from 'react'
import { ArrowUpRight, CalendarDays, Check, Send } from 'lucide-react'
import { Reveal, WhatsAppIcon } from './ui'
import { btnPrimary, waLink } from './lib'

const field =
  'w-full px-4 py-3 rounded-xl bg-surface border border-line text-ink placeholder:text-ink-3 focus:border-ink focus:outline-none transition-colors'

const GITHUB_PATH =
  'M12 2A10 10 0 002 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0012 2z'

function ContactLink({ href, icon, title, desc }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center gap-4 py-5 border-b border-line"
    >
      <span className="grid place-items-center w-11 h-11 rounded-full bg-subtle text-ink group-hover:bg-accent group-hover:text-white transition-colors">
        {icon}
      </span>
      <span className="flex-1">
        <span className="block font-medium text-ink">{title}</span>
        <span className="block text-sm text-ink-3">{desc}</span>
      </span>
      <ArrowUpRight size={18} className="text-ink-3 group-hover:text-ink transition-colors" />
    </a>
  )
}

export default function ContactForm() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    // Abre WhatsApp con el mensaje del cliente ya escrito (sin backend).
    const partes = [
      `Hola Jime! Soy ${form.name || 'un cliente de la web'}.`,
      form.email ? `Mi email: ${form.email}` : '',
      '',
      form.message,
    ].filter(Boolean)
    window.open(waLink(partes.join('\n')), '_blank', 'noopener,noreferrer')
    setSent(true)
    setForm({ name: '', email: '', message: '' })
    setTimeout(() => setSent(false), 4000)
  }

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  return (
    <section id="contacto" className="px-5 sm:px-6 py-24 md:py-32 bg-ink text-on-ink">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-14 lg:gap-20">
        <div>
          <Reveal>
            <p className="eyebrow mb-4 !text-on-ink/60">Contacto</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="h-display text-5xl md:text-6xl">¿Tenés un proyecto en mente?</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 text-lg opacity-70">Contanos tu idea y te respondemos en menos de 24hs.</p>
          </Reveal>
        </div>

        {/* Tarjeta clara sobre el bloque oscuro (se invierte en modo oscuro) */}
        <Reveal delay={0.1} className="rounded-3xl bg-bg text-ink p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="c-name" className="text-sm text-ink-2 mb-1.5 block">Nombre</label>
                <input id="c-name" type="text" name="name" value={form.name} onChange={handleChange} required autoComplete="name" className={field} placeholder="Tu nombre" />
              </div>
              <div>
                <label htmlFor="c-email" className="text-sm text-ink-2 mb-1.5 block">Email</label>
                <input id="c-email" type="email" name="email" value={form.email} onChange={handleChange} required autoComplete="email" className={field} placeholder="tu@email.com" />
              </div>
            </div>
            <div>
              <label htmlFor="c-msg" className="text-sm text-ink-2 mb-1.5 block">Mensaje</label>
              <textarea id="c-msg" name="message" value={form.message} onChange={handleChange} required rows={4} className={`${field} resize-none`} placeholder="Contanos sobre tu proyecto..." />
            </div>
            <button type="submit" disabled={sent} className={`${btnPrimary} w-full`}>
              {sent ? (
                <>
                  <Check size={18} /> ¡Listo! Seguimos por WhatsApp
                </>
              ) : (
                <>
                  <Send size={18} /> Enviar mensaje
                </>
              )}
            </button>
          </form>

          <div className="mt-6 border-t border-line">
            <ContactLink
              href={waLink('Hola Jime! Vengo de tu web y me interesa saber más sobre sus servicios 🚀')}
              icon={<WhatsAppIcon className="w-5 h-5" />}
              title="WhatsApp"
              desc="Respuesta inmediata"
            />
            <ContactLink
              href="https://cal.com/jimena-rodriguez-ikdtyd"
              icon={<CalendarDays size={20} />}
              title="Agendar reunión"
              desc="Elegí día y horario"
            />
            <ContactLink
              href="https://github.com/jimerodriguez85"
              icon={
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden="true">
                  <path d={GITHUB_PATH} />
                </svg>
              }
              title="GitHub"
              desc="Mirá nuestro código"
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
