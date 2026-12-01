import { useState } from 'react'
import { ArrowUpRight, CalendarDays, Check, Send } from 'lucide-react'
import { Reveal, ScrambleText, TiltCard, WhatsAppIcon } from './ui'
import { btnPrimary, waLink } from './lib'

const field =
  'w-full px-4 py-3 rounded-2xl bg-black/30 border border-white/10 text-ink placeholder:text-ink-3 focus:border-accent focus:shadow-[0_0_0_4px_rgba(255,51,85,0.15)] focus:outline-none transition'

const GITHUB_PATH =
  'M12 2A10 10 0 002 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0012 2z'

function ContactLink({ href, icon, title, desc }) {
  return (
    <TiltCard
      as="a"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      max={6}
      className="group flex items-center gap-4 p-4 rounded-2xl glass"
    >
      <span className="grid place-items-center w-11 h-11 rounded-xl bg-white/5 text-ink group-hover:bg-gradient-to-br group-hover:from-[#ff3355] group-hover:to-[#7c5cff] group-hover:text-white transition-colors">
        {icon}
      </span>
      <span className="flex-1">
        <span className="block font-medium text-ink">{title}</span>
        <span className="block text-sm text-ink-3">{desc}</span>
      </span>
      <ArrowUpRight size={18} className="text-ink-3 group-hover:text-white group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition" />
    </TiltCard>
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
    <section id="contacto" className="relative px-5 sm:px-6 py-28 md:py-36 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/2 top-1/3 -translate-x-1/2 w-[900px] h-[600px] rounded-full bg-[radial-gradient(circle,rgba(255,51,85,0.2),transparent_60%)]" />
        <div className="grid-floor opacity-40" />
      </div>

      <div className="relative max-w-6xl mx-auto grid lg:grid-cols-2 gap-14 lg:gap-20">
        <div>
          <Reveal>
            <p className="eyebrow mb-5">
              <ScrambleText text="Contacto" />
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="h-display text-5xl md:text-7xl text-ink">
              ¿Tenés un <span className="text-energy">proyecto</span> en mente?
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 text-lg text-ink-2">Contanos tu idea y te respondemos en menos de 24hs.</p>
          </Reveal>

          <Reveal delay={0.24} className="mt-10 grid gap-3 max-w-md">
            <ContactLink
              href={waLink('Hola Jime! Vengo de tu web y me interesa saber más sobre sus servicios 🚀')}
              icon={<WhatsAppIcon className="w-5 h-5" />}
              title="WhatsApp"
              desc="Respuesta inmediata"
            />
            <ContactLink href="https://cal.com/jimena-rodriguez-ikdtyd" icon={<CalendarDays size={20} />} title="Agendar reunión" desc="Elegí día y horario" />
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
          </Reveal>
        </div>

        <Reveal delay={0.1} className="relative self-start">
          <div className="absolute -inset-px rounded-[2rem] bg-gradient-to-br from-[#ff3355]/70 via-transparent to-[#7c5cff]/70 blur-[2px]" />
          <form onSubmit={handleSubmit} className="relative rounded-[2rem] bg-[#0b0a12]/95 p-6 sm:p-9 space-y-5">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="c-name" className="font-mono text-xs uppercase tracking-[0.15em] text-ink-3 mb-2 block">Nombre</label>
                <input id="c-name" type="text" name="name" value={form.name} onChange={handleChange} required autoComplete="name" className={field} placeholder="Tu nombre" />
              </div>
              <div>
                <label htmlFor="c-email" className="font-mono text-xs uppercase tracking-[0.15em] text-ink-3 mb-2 block">Email</label>
                <input id="c-email" type="email" name="email" value={form.email} onChange={handleChange} required autoComplete="email" className={field} placeholder="tu@email.com" />
              </div>
            </div>
            <div>
              <label htmlFor="c-msg" className="font-mono text-xs uppercase tracking-[0.15em] text-ink-3 mb-2 block">Mensaje</label>
              <textarea id="c-msg" name="message" value={form.message} onChange={handleChange} required rows={5} className={`${field} resize-none`} placeholder="Contanos sobre tu proyecto..." />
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
        </Reveal>
      </div>
    </section>
  )
}
