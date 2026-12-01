import { useEffect, useState } from 'react'
import { Search, Check, Star, AlertTriangle } from 'lucide-react'
import ToolShell from './ToolShell'
import { ESTADOS, RESENAS } from '../config/negocio'
import { waLink } from '../components/lib'
import { WhatsAppIcon } from '../components/ui'

// El estado de cada pedido se carga en public/pedidos.json (ver README).
// Solo se publica código, pieza, estado y fecha: nunca nombres ni teléfonos.
const normalizar = (s) => s.toUpperCase().replace(/[^A-Z0-9]/g, '')

function Resenas({ codigo }) {
  const redes = [
    RESENAS.instagram && { n: 'Instagram', url: RESENAS.instagram },
    RESENAS.facebook && { n: 'Facebook', url: RESENAS.facebook },
  ].filter(Boolean)
  return (
    <div className="resena">
      <div className="flex gap-1 text-hi" aria-hidden="true">
        {Array.from({ length: 5 }, (_, i) => (
          <Star key={i} size={18} className="fill-current" />
        ))}
      </div>
      <p className="serif text-2xl text-ink mt-3">¿Te gustó tu pieza?</p>
      <p className="text-ink-2 mt-1">Tu opinión ayuda a que más gente nos conozca. Nos lleva un minuto.</p>
      <div className="flex flex-wrap gap-3 mt-5">
        {redes.map((r) => (
          <a key={r.n} className="btn-hi" href={r.url} target="_blank" rel="noopener noreferrer">
            Recomendanos en {r.n}
          </a>
        ))}
        <a
          className={redes.length ? 'btn-ghost' : 'btn-hi'}
          href={waLink(`Hola Jime! Ya recibí mi pedido ${codigo}. Les cuento qué me pareció: `)}
          target="_blank"
          rel="noopener noreferrer"
        >
          <WhatsAppIcon className="w-[18px] h-[18px]" /> Contanos por WhatsApp
        </a>
      </div>
    </div>
  )
}

export default function Pedido() {
  // Si el enlace trae el código (#/pedido?c=TR-1234), se busca directamente
  const [desdeEnlace] = useState(() => new URLSearchParams(window.location.hash.split('?')[1] || '').get('c') || '')
  const [codigo, setCodigo] = useState(desdeEnlace)
  const [pedidos, setPedidos] = useState(null)
  const [error, setError] = useState(false)
  const [buscado, setBuscado] = useState(desdeEnlace)

  useEffect(() => {
    fetch(`pedidos.json?t=${Date.now()}`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then(setPedidos)
      .catch(() => setError(true))
  }, [])

  const pedido = buscado && pedidos ? pedidos.find((p) => normalizar(p.codigo) === normalizar(buscado)) : null
  const idx = pedido ? ESTADOS.findIndex((e) => e.id === pedido.estado) : -1

  return (
    <ToolShell
      kicker="Seguimiento"
      title="¿Cómo va"
      accent="tu pedido?"
      intro="Ingresá el código que te pasamos por WhatsApp y mirá en qué etapa está tu pieza."
    >
      <form
        className="search"
        onSubmit={(e) => {
          e.preventDefault()
          setBuscado(codigo.trim())
        }}
      >
        <label htmlFor="codigo" className="sr-only">Código de pedido</label>
        <input id="codigo" value={codigo} onChange={(e) => setCodigo(e.target.value)} placeholder="Ej: TR-4F7K" autoComplete="off" autoCapitalize="characters" />
        <button type="submit" className="btn-hi">
          <Search size={18} /> Buscar
        </button>
      </form>

      {error && (
        <p className="tool-error mt-6" role="alert">
          <AlertTriangle size={16} /> No pudimos cargar los pedidos. Probá de nuevo en un rato o escribinos por WhatsApp.
        </p>
      )}

      {buscado && pedidos && !pedido && (
        <div className="tool-panel mt-8 max-w-xl">
          <p className="text-ink text-lg">No encontramos el pedido “{buscado}”.</p>
          <p className="text-ink-2 mt-2">Revisá que el código esté bien escrito. Si lo cargamos hace poco, puede tardar unos minutos en aparecer.</p>
          <a className="btn-ghost mt-5" href={waLink(`Hola Jime! Quiero saber cómo va mi pedido ${buscado}.`)} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon className="w-[18px] h-[18px]" /> Preguntar por WhatsApp
          </a>
        </div>
      )}

      {pedido && (
        <div className="tool-grid mt-8">
          <div className="tool-panel">
            <p className="kicker">Pedido {pedido.codigo}</p>
            <p className="serif text-3xl text-ink mt-2">{pedido.pieza}</p>
            {pedido.actualizado && <p className="text-ink-3 text-sm mt-1">Actualizado el {pedido.actualizado}</p>}
            {pedido.nota && <p className="text-ink-2 mt-4">{pedido.nota}</p>}
            {pedido.estado === 'entregado' && <Resenas codigo={pedido.codigo} />}
          </div>
          <ol className="timeline" aria-label="Etapas del pedido">
            {ESTADOS.map((e, i) => (
              <li key={e.id} className={i < idx ? 'done' : i === idx ? 'now' : ''} aria-current={i === idx ? 'step' : undefined}>
                <span className="dot">{i < idx ? <Check size={14} /> : i + 1}</span>
                <div>
                  <b>{e.nombre}</b>
                  {i === idx && <p>{e.detalle}</p>}
                </div>
              </li>
            ))}
          </ol>
        </div>
      )}
    </ToolShell>
  )
}
