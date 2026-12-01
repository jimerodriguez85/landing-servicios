import { CalendarDays } from 'lucide-react'
import { Magnetic, Reveal, WhatsAppIcon } from '../ui'
import { waLink } from '../lib'

// Escena 5 · Contacto: el final de la película.
export default function Contacto() {
  return (
    <section data-scene className="relative min-h-[100svh] flex flex-col" aria-label="Contacto">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(4,4,7,0.75),transparent_70%)] pointer-events-none" />
      <div className="relative flex-1 grid place-items-center px-5 sm:px-8 pt-28 pb-16 md:py-32 text-center">
        <div>
          <Reveal>
            <p className="chapter mb-6 md:mb-8">05 — Contacto</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-[2.6rem] leading-[0.95] sm:text-7xl md:text-8xl lg:text-9xl font-light tracking-[-0.045em] text-ink">
              ¿Tenés una idea?
              <br />
              <span className="serif-accent text-energy">Hagámosla realidad.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-10 md:mt-14 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Magnetic
                href={waLink('Hola Jime! Vengo de tu web y tengo una idea 🍀')}
                target="_blank"
                rel="noopener noreferrer"
                className="relative inline-flex items-center justify-center h-14 px-9 rounded-full text-white font-medium bg-gradient-to-r from-[#ff3355] to-[#ff2d9b] shadow-[0_0_40px_-6px_rgba(255,51,85,0.9)] hover:shadow-[0_0_70px_-4px_rgba(255,51,85,1)] transition-shadow"
              >
                <WhatsAppIcon className="w-5 h-5" /> Escribinos por WhatsApp
              </Magnetic>
              <Magnetic
                href="https://cal.com/jimena-rodriguez-ikdtyd"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center h-14 px-8 rounded-full border border-white/15 text-ink bg-black/30 backdrop-blur-md hover:border-white/40 transition-colors"
              >
                <CalendarDays size={18} /> Agendar una reunión
              </Magnetic>
            </div>
          </Reveal>
          <Reveal delay={0.3}>
            <p className="mt-10 text-ink-3">Respondemos en menos de 24 hs · Las Heras, Santa Cruz · Envíos a toda la Patagonia</p>
          </Reveal>
        </div>
      </div>
      <footer className="relative px-5 sm:px-8 pb-8 flex flex-col sm:flex-row justify-between gap-2 font-mono text-[11px] tracking-wider text-ink-3">
        <span>© {new Date().getFullYear()} El Trébol Rojo</span>
        <a href="https://github.com/jimerodriguez85" target="_blank" rel="noopener noreferrer" className="hover:text-ink">
          GitHub
        </a>
      </footer>
    </section>
  )
}
