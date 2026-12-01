import { TrebolMark } from './ui'

export default function Footer() {
  return (
    <footer className="relative px-5 sm:px-6 pt-16 pb-10 overflow-hidden border-t border-white/5">
      <p
        aria-hidden="true"
        className="h-display text-center text-[17vw] leading-none text-transparent select-none pointer-events-none bg-gradient-to-b from-white/10 to-transparent bg-clip-text"
      >
        TRÉBOL ROJO
      </p>
      <div className="relative max-w-6xl mx-auto mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-ink-3">
        <a href="#top" className="flex items-center gap-2 font-semibold text-ink">
          <TrebolMark className="w-5 h-5" /> El Trébol Rojo
        </a>
        <p>Desarrollo web, apps y diseño 3D · Las Heras, Santa Cruz</p>
        <p className="font-mono">&copy; {new Date().getFullYear()}</p>
      </div>
    </footer>
  )
}
