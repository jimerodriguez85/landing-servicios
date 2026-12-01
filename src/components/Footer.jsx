import { TrebolMark } from './ui'

export default function Footer() {
  return (
    <footer className="px-5 sm:px-6 py-10">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-ink-3">
        <a href="#top" className="flex items-center gap-2 font-semibold text-ink">
          <TrebolMark className="w-5 h-5" /> El Trébol Rojo
        </a>
        <p>Desarrollo web, apps y diseño 3D · Las Heras, Santa Cruz</p>
        <p>&copy; {new Date().getFullYear()} El Trébol Rojo</p>
      </div>
    </footer>
  )
}
