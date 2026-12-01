import { useState } from 'react'
import { Reveal, Section, SectionHeader, WhatsAppIcon } from './ui'
import { btnPrimary, waLink } from './lib'

const tipos = [
  'Figura / coleccionable',
  'Llavero / merch',
  'Lámpara / decoración',
  'Cartel / logo para empresa',
  'Prótesis / pieza de asistencia',
  'Otra idea',
]
const tamanos = ['Chico', 'Mediano', 'Grande']

function Pills({ label, opciones, valor, onChange }) {
  return (
    <fieldset>
      <legend className="text-sm font-medium text-ink mb-3">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {opciones.map((o) => {
          const activo = valor === o
          return (
            <button
              key={o}
              type="button"
              onClick={() => onChange(o)}
              aria-pressed={activo}
              className={`min-h-11 px-4 rounded-full text-sm border transition-colors ${
                activo
                  ? 'bg-ink border-ink text-on-ink'
                  : 'border-line text-ink-2 hover:border-ink hover:text-ink'
              }`}
            >
              {o}
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}

const field =
  'w-full rounded-xl bg-bg border border-line px-4 text-ink placeholder:text-ink-3 focus:border-ink focus:outline-none transition-colors'

export default function Cotizador() {
  const [tipo, setTipo] = useState(tipos[0])
  const [tamano, setTamano] = useState(tamanos[1])
  const [cantidad, setCantidad] = useState(1)
  const [detalle, setDetalle] = useState('')

  const pedir = () => {
    const lineas = [
      '🍀 Hola Jime! Quiero cotizar un trabajo 3D:',
      '',
      `• Tipo: ${tipo}`,
      `• Tamaño: ${tamano}`,
      `• Cantidad: ${cantidad}`,
      detalle.trim() ? `• Detalle: ${detalle.trim()}` : '',
      '',
      '¿Me pasás el presupuesto? ¡Gracias!',
    ].filter(Boolean)
    window.open(waLink(lineas.join('\n')), '_blank', 'noopener,noreferrer')
  }

  return (
    <Section id="cotizador">
      <div className="grid lg:grid-cols-[1fr_1.3fr] gap-12 lg:gap-16">
        <SectionHeader
          eyebrow="Cotizá tu pieza"
          title="Armá tu pedido."
          intro="Elegí las opciones y te llega todo a nuestro WhatsApp para pasarte el presupuesto sin cargo."
        />

        <Reveal className="rounded-3xl border border-line bg-surface p-6 sm:p-8 flex flex-col gap-8">
          <Pills label="¿Qué querés?" opciones={tipos} valor={tipo} onChange={setTipo} />

          <div className="grid sm:grid-cols-[1fr_auto] gap-8">
            <Pills label="Tamaño aproximado" opciones={tamanos} valor={tamano} onChange={setTamano} />
            <div className="flex flex-col">
              <label htmlFor="cant" className="text-sm font-medium text-ink mb-3">
                Cantidad
              </label>
              <input
                id="cant"
                type="number"
                min="1"
                inputMode="numeric"
                value={cantidad}
                onChange={(e) => setCantidad(Math.max(1, parseInt(e.target.value) || 1))}
                className={`${field} w-28 min-h-11 tabular-nums`}
              />
            </div>
          </div>

          <div className="flex flex-col">
            <label htmlFor="det" className="text-sm font-medium text-ink mb-3">
              Contanos tu idea <span className="text-ink-3 font-normal">(opcional)</span>
            </label>
            <textarea
              id="det"
              rows={3}
              value={detalle}
              onChange={(e) => setDetalle(e.target.value)}
              placeholder="Ej: un llavero con el escudo de mi club, en rojo y negro…"
              className={`${field} py-3 text-[15px] resize-none`}
            />
          </div>

          <button type="button" onClick={pedir} className={`${btnPrimary} w-full sm:w-auto sm:self-start`}>
            <WhatsAppIcon className="w-[18px] h-[18px]" />
            Pedir presupuesto por WhatsApp
          </button>
        </Reveal>
      </div>
    </Section>
  )
}
