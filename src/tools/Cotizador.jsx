import { useMemo, useRef, useState } from 'react'
import { Upload, FileBox, Shapes, AlertTriangle } from 'lucide-react'
import ToolShell, { Pills } from './ToolShell'
import StlViewer from './StlViewer'
import { parseSTL } from './stl'
import { COTIZADOR as C, pesos } from '../config/negocio'
import { waLink } from '../components/lib'
import { WhatsAppIcon } from '../components/ui'

const descuento = (n) => C.descuentoCantidad.reduce((d, r) => (n >= r.desde ? r.descuento : d), 0)

// Estimación a partir del volumen del modelo
function estimar({ volumeCm3, material, relleno, cantidad }) {
  const m = C.materiales.find((x) => x.id === material)
  const r = C.rellenos.find((x) => x.id === relleno)
  // Paredes y tapas (~30 %) más el relleno interno
  const gramos = volumeCm3 * m.densidad * (0.3 + 0.7 * r.valor)
  const horas = gramos / C.gramosPorHora + 0.25
  const unidad = gramos * m.precioGramo + horas * C.precioHoraMaquina
  const d = descuento(cantidad)
  const total = Math.max(C.minimo, C.costoPreparacion + unidad * cantidad * (1 - d))
  return { gramos, horas, unidad, total, descuento: d }
}

function ConArchivo() {
  const [model, setModel] = useState(null)
  const [nombre, setNombre] = useState('')
  const [error, setError] = useState('')
  const [material, setMaterial] = useState('pla')
  const [relleno, setRelleno] = useState('normal')
  const [cantidad, setCantidad] = useState(1)
  const [over, setOver] = useState(false)
  const input = useRef(null)

  const leer = async (file) => {
    setError('')
    if (!file) return
    if (!/\.stl$/i.test(file.name)) return setError('Por ahora aceptamos archivos .STL. Si tenés otro formato, mandanoslo por WhatsApp.')
    if (file.size > 80 * 1024 * 1024) return setError('El archivo es muy grande (más de 80 MB). Mandanoslo por WhatsApp.')
    try {
      const m = parseSTL(await file.arrayBuffer())
      setModel(m)
      setNombre(file.name)
    } catch {
      setError('No pudimos leer el archivo. ¿Es un STL válido?')
    }
  }

  const est = model ? estimar({ volumeCm3: model.volumeCm3, material, relleno, cantidad }) : null
  const [x, y, z] = model ? model.size : [0, 0, 0]
  const V = C.volumenMaximo
  const noEntra = model && [x, y, z].sort((a, b) => b - a).some((v, i) => v > [V.x, V.y, V.z].sort((a, b) => b - a)[i])
  const mat = C.materiales.find((m) => m.id === material)

  const mensaje = model
    ? [
        '🍀 Hola Jime! Coticé una pieza en la web:',
        '',
        `• Archivo: ${nombre}`,
        `• Medidas: ${x.toFixed(0)} × ${y.toFixed(0)} × ${z.toFixed(0)} mm`,
        `• Material: ${mat.nombre} · Relleno: ${C.rellenos.find((r) => r.id === relleno).nombre}`,
        `• Cantidad: ${cantidad}`,
        `• Estimado: ${pesos(est.total)} (≈ ${est.gramos.toFixed(0)} g, ${est.horas.toFixed(1)} h)`,
        '',
        'Te mando el archivo por acá. ¿Me confirmás el precio?',
      ].join('\n')
    : ''

  return (
    <div className="tool-grid">
      <div>
        {!model ? (
          <label
            className={`drop ${over ? 'is-over' : ''}`}
            onDragOver={(e) => {
              e.preventDefault()
              setOver(true)
            }}
            onDragLeave={() => setOver(false)}
            onDrop={(e) => {
              e.preventDefault()
              setOver(false)
              leer(e.dataTransfer.files[0])
            }}
          >
            <Upload size={32} strokeWidth={1.4} className="text-hi" />
            <span className="text-ink text-lg">Subí tu archivo .STL</span>
            <span className="text-ink-3 text-sm">Arrastralo acá o tocá para elegirlo. No sale de tu dispositivo.</span>
            <input ref={input} type="file" accept=".stl" className="sr-only" onChange={(e) => leer(e.target.files[0])} />
          </label>
        ) : (
          <div className="viewer">
            <StlViewer model={model} />
            <div className="viewer-info">
              <span className="truncate">{nombre}</span>
              <button type="button" className="link" onClick={() => setModel(null)}>
                Cambiar archivo
              </button>
            </div>
          </div>
        )}
        {error && (
          <p className="tool-error" role="alert">
            <AlertTriangle size={16} /> {error}
          </p>
        )}
      </div>

      <div className="tool-panel">
        <Pills label="Material" options={C.materiales} value={material} onChange={setMaterial} />
        <p className="hint">{mat.detalle}</p>
        <Pills label="Relleno" options={C.rellenos} value={relleno} onChange={setRelleno} />
        <div className="tool-field">
          <label htmlFor="cant">Cantidad</label>
          <input id="cant" type="number" min="1" inputMode="numeric" value={cantidad} onChange={(e) => setCantidad(Math.max(1, parseInt(e.target.value) || 1))} className="num" />
        </div>

        {model ? (
          <div className="result" aria-live="polite">
            <dl>
              <div><dt>Medidas</dt><dd>{x.toFixed(0)} × {y.toFixed(0)} × {z.toFixed(0)} mm</dd></div>
              <div><dt>Material</dt><dd>≈ {est.gramos.toFixed(0)} g por unidad</dd></div>
              <div><dt>Impresión</dt><dd>≈ {est.horas.toFixed(1)} h por unidad</dd></div>
              {est.descuento > 0 && <div><dt>Descuento</dt><dd>{Math.round(est.descuento * 100)} % por cantidad</dd></div>}
            </dl>
            <p className="total">
              <span>Precio estimado</span>
              {pesos(est.total)}
            </p>
            {noEntra && <p className="tool-error"><AlertTriangle size={16} /> La pieza es más grande que la impresora: la imprimimos en partes. Consultanos.</p>}
            <a className="btn-hi w-full" href={waLink(mensaje)} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon className="w-[18px] h-[18px]" /> Confirmar por WhatsApp
            </a>
            <p className="fineprint">Precio orientativo. Lo confirmamos al revisar el archivo.</p>
          </div>
        ) : (
          <p className="hint">Subí tu archivo para ver medidas, material, tiempo y precio.</p>
        )}
      </div>
    </div>
  )
}

function SinArchivo() {
  const S = C.sinArchivo
  const [tipo, setTipo] = useState('figura')
  const [tamano, setTamano] = useState('mediano')
  const [diseno, setDiseno] = useState(true)
  const [cantidad, setCantidad] = useState(1)
  const [detalle, setDetalle] = useState('')

  const t = S.tipos.find((x) => x.id === tipo)
  const tm = S.tamanos.find((x) => x.id === tamano)
  const aparte = t.base === 0
  const d = descuento(cantidad)
  const total = aparte ? 0 : Math.max(C.minimo, t.base * tm.factor * cantidad * (1 - d) + (diseno ? S.costoDiseno : 0))

  const mensaje = [
    '🍀 Hola Jime! Quiero cotizar un trabajo 3D:',
    '',
    `• Tipo: ${t.nombre}`,
    `• Tamaño: ${tm.nombre}`,
    `• Cantidad: ${cantidad}`,
    `• Diseño: ${diseno ? 'necesito que lo diseñen' : 'ya tengo el diseño'}`,
    detalle.trim() ? `• Idea: ${detalle.trim()}` : null,
    aparte ? null : `• Estimado web: desde ${pesos(total)}`,
    '',
    '¿Me pasás el presupuesto? ¡Gracias!',
  ]
    .filter((l) => l !== null)
    .join('\n')

  return (
    <div className="tool-grid">
      <div className="tool-panel">
        <Pills label="¿Qué querés?" options={S.tipos} value={tipo} onChange={setTipo} />
        <Pills label="Tamaño aproximado" options={S.tamanos} value={tamano} onChange={setTamano} />
        <Pills
          label="¿Tenés el diseño?"
          options={[
            { id: 'si', nombre: 'Necesito que lo diseñen' },
            { id: 'no', nombre: 'Ya tengo el diseño' },
          ]}
          value={diseno ? 'si' : 'no'}
          onChange={(v) => setDiseno(v === 'si')}
        />
      </div>
      <div className="tool-panel">
        <div className="tool-field">
          <label htmlFor="cant2">Cantidad</label>
          <input id="cant2" type="number" min="1" inputMode="numeric" value={cantidad} onChange={(e) => setCantidad(Math.max(1, parseInt(e.target.value) || 1))} className="num" />
        </div>
        <div className="tool-field">
          <label htmlFor="idea">Contanos tu idea <span className="text-ink-3">(opcional)</span></label>
          <textarea id="idea" rows={3} value={detalle} onChange={(e) => setDetalle(e.target.value)} placeholder="Ej: un llavero con el escudo de mi club, en rojo y negro…" className="area" />
        </div>
        <div className="result" aria-live="polite">
          <p className="total">
            <span>{aparte ? 'Precio' : 'Desde'}</span>
            {aparte ? 'Lo cotizamos según el caso' : pesos(total)}
          </p>
          <a className="btn-hi w-full" href={waLink(mensaje)} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon className="w-[18px] h-[18px]" /> Pedir presupuesto
          </a>
          <p className="fineprint">Precio orientativo. Te pasamos el final sin cargo.</p>
        </div>
      </div>
    </div>
  )
}

export default function Cotizador() {
  const [modo, setModo] = useState('archivo')
  const tabs = useMemo(
    () => [
      { id: 'archivo', nombre: 'Tengo un archivo 3D', icon: FileBox },
      { id: 'idea', nombre: 'Tengo una idea', icon: Shapes },
    ],
    [],
  )
  return (
    <ToolShell
      kicker="Cotizador 3D"
      title="Tu precio,"
      accent="al instante."
      intro="Subí tu archivo y calculamos material, tiempo y precio. ¿No tenés archivo? Contanos tu idea y te damos un precio orientativo."
    >
      <div className="seg" role="tablist" aria-label="Cómo querés cotizar">
        {tabs.map((t) => (
          <button key={t.id} type="button" role="tab" aria-selected={modo === t.id} onClick={() => setModo(t.id)}>
            <t.icon size={16} /> {t.nombre}
          </button>
        ))}
      </div>
      <div className="mt-8">{modo === 'archivo' ? <ConArchivo /> : <SinArchivo />}</div>
    </ToolShell>
  )
}
