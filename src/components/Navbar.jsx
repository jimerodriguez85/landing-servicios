import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { TrebolMark } from './ui'

const links = [
  { href: '#servicios', label: 'Servicios' },
  { href: '#catalogo', label: 'Diseño 3D' },
  { href: '#portfolio', label: 'Proyectos' },
  { href: '#sobre-mi', label: 'Sobre mí' },
  { href: '#faq', label: 'Preguntas' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 25 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 sm:px-4 pt-3">
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] origin-left z-[51] bg-gradient-to-r from-[#ff3355] via-[#ff2d9b] to-[#7c5cff]"
        style={{ scaleX: progress }}
      />
      <nav
        className={`max-w-6xl mx-auto h-14 pl-4 pr-2 flex items-center justify-between gap-6 rounded-full transition-all duration-500 ${
          scrolled || open ? 'glass shadow-[0_10px_40px_-10px_rgba(0,0,0,0.6)]' : 'border border-transparent'
        }`}
      >
        <a href="#top" className="flex items-center gap-2.5 font-semibold tracking-tight text-ink" onClick={() => setOpen(false)}>
          <TrebolMark className="w-6 h-6" />
          El Trébol Rojo
        </a>

        <ul className="hidden md:flex items-center gap-1 text-sm text-ink-2">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="px-3.5 py-2 rounded-full hover:text-ink hover:bg-white/5 transition-colors">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1">
          <a
            href="#contacto"
            className="hidden sm:inline-flex items-center h-10 px-5 rounded-full text-sm font-medium text-white bg-gradient-to-r from-[#ff3355] to-[#ff2d9b] shadow-[0_0_24px_-6px_rgba(255,51,85,0.8)] hover:shadow-[0_0_36px_-4px_rgba(255,51,85,1)] transition-shadow"
          >
            Contacto
          </a>
          <button
            onClick={() => setOpen((o) => !o)}
            className="md:hidden w-10 h-10 grid place-items-center rounded-full text-ink hover:bg-white/5"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={open}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            className="md:hidden mt-2 mx-auto max-w-6xl glass rounded-3xl p-3 flex flex-col"
            initial={{ opacity: 0, y: -10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            transition={{ duration: 0.2 }}
          >
            {[...links, { href: '#contacto', label: 'Contacto' }].map((l, i) => (
              <motion.li key={l.href} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}>
                <a href={l.href} onClick={() => setOpen(false)} className="block px-4 py-3 text-lg text-ink rounded-2xl hover:bg-white/5">
                  {l.label}
                </a>
              </motion.li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  )
}
