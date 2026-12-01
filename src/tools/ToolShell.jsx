import { useEffect } from 'react'
import { ArrowLeft } from 'lucide-react'
import Crystal from '../components/Crystal'

// Marco común de las herramientas: barra superior, título y contenido con scroll normal.
export default function ToolShell({ kicker, title, accent, intro, children }) {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])
  return (
    <div className="tool min-h-[100svh]">
      <header className="tool-bar">
        <a href="#" className="flex items-center gap-2 text-ink" aria-label="Volver a la página principal">
          <ArrowLeft size={18} />
          <span className="w-5 h-6">
            <Crystal sheen={false} />
          </span>
          <span className="serif text-lg">El Trébol Rojo</span>
        </a>
        <nav className="hidden sm:flex items-center gap-1 text-sm">
          <a href="#/cotizar" className="tool-tab">Cotizador 3D</a>
          <a href="#/litofania" className="tool-tab">Litofanías</a>
          <a href="#/pedido" className="tool-tab">Mi pedido</a>
        </nav>
      </header>
      <main className="tool-main">
        <p className="kicker">{kicker}</p>
        <h1 className="h tool-title">
          {title} {accent && <em>{accent}</em>}
        </h1>
        {intro && <p className="sub">{intro}</p>}
        <div className="mt-10">{children}</div>
      </main>
    </div>
  )
}

// Botones de opción (una sola elegida)
export function Pills({ label, options, value, onChange, render = (o) => o.nombre }) {
  return (
    <fieldset className="tool-field">
      <legend>{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button
            key={o.id}
            type="button"
            aria-pressed={value === o.id}
            onClick={() => onChange(o.id)}
            className="pill"
          >
            {render(o)}
          </button>
        ))}
      </div>
    </fieldset>
  )
}
