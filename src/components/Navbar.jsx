import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, Sun, Moon } from 'lucide-react'
import { TrebolMark } from './ui'

const links = [
  { href: '#servicios', label: 'Servicios' },
  { href: '#catalogo', label: 'Diseño 3D' },
  { href: '#portfolio', label: 'Proyectos' },
  { href: '#sobre-mi', label: 'Sobre mí' },
  { href: '#faq', label: 'Preguntas' },
]

function useTheme() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    try {
      localStorage.setItem('theme', dark ? 'dark' : 'light')
    } catch {
      /* sin almacenamiento: no pasa nada */
    }
  }, [dark])
  return [dark, () => setDark((d) => !d)]
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [dark, toggleTheme] = useTheme()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? 'bg-bg/85 backdrop-blur-md border-b border-line' : 'border-b border-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto h-16 px-5 sm:px-6 flex items-center justify-between gap-6">
        <a href="#top" className="flex items-center gap-2.5 font-semibold tracking-tight text-ink" onClick={() => setOpen(false)}>
          <TrebolMark className="w-6 h-6" />
          El Trébol Rojo
        </a>

        <ul className="hidden md:flex items-center gap-8 text-sm text-ink-2">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="hover:text-ink transition-colors">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            className="w-10 h-10 grid place-items-center rounded-full text-ink-2 hover:text-ink hover:bg-subtle transition-colors"
            aria-label={dark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <a
            href="#contacto"
            className="hidden sm:inline-flex items-center h-10 px-5 rounded-full bg-ink text-on-ink text-sm font-medium hover:bg-accent hover:text-white transition-colors"
          >
            Contacto
          </a>
          <button
            onClick={() => setOpen((o) => !o)}
            className="md:hidden w-10 h-10 grid place-items-center rounded-full text-ink hover:bg-subtle"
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
            className="md:hidden px-5 pb-6 flex flex-col"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
          >
            {[...links, { href: '#contacto', label: 'Contacto' }].map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-lg text-ink border-b border-line"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  )
}
