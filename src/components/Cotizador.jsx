import { useState } from 'react'
import { motion } from 'framer-motion'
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

function Pills({ label, opciones, valor, onChange, group }) {
  return (
    <fieldset>
      <legend className="font-mono text-xs uppercase tracking-[0.15em] text-ink-3 mb-4">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {opciones.map((o) => {
          const activo = valor === o
          return (
            <button
              key={o}
              type="button"
              onClick={() => onChange(o)}
              aria-pressed={activo}
              className={`relative min-h-11 px-4 rounded-full text-sm border transition-colors ${
                activo ? 'border-transparent text-white' : 'border-white/10 text-ink-2 hover:border-white/30 hover:text-ink'
              }`}
            >
              {activo && (
                <motion.span
                  layoutId={`pill-${group}`}
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-[#ff3355] to-[#ff2d9b] shadow-[0_0_24px_-4px_rgba(255,51,85,0.9)]"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative">{o}</span>
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}

const field =
  'w-full rounded-2xl bg-black/30 border border-white/10 px-4 text-ink placeholder:text-ink-3 focus:border-accent focus:shadow-[0_0_0_4px_rgba(255,51,85,0.15)] focus:outline-none transition'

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
      <div className="grid lg:grid-cols-[1fr_1.3fr] gap-12 lg:gap-16 items-start">
        <SectionHeader
          eyebrow="Cotizá tu pieza"
          title="Armá tu"
          accent="pedido."
          intro="Elegí las opciones y te llega todo a nuestro WhatsApp para pasarte el presupuesto sin cargo."
        />

        <Reveal className="relative">
          <div className="absolute -inset-px rounded-[2rem] bg-gradient-to-br from-[#ff3355]/60 via-transparent to-[#7c5cff]/60 blur-[2px]" />
          <div className="relative rounded-[2rem] bg-[#0b0a12]/95 p-6 sm:p-9 flex flex-col gap-9">
            <div className="flex items-center gap-2 font-mono text-xs text-ink-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
              <span className="ml-3">cotizador.3d</span>
            </div>

            <Pills group="tipo" label="¿Qué querés?" opciones={tipos} valor={tipo} onChange={setTipo} />

            <div className="grid sm:grid-cols-[1fr_auto] gap-9">
              <Pills group="tam" label="Tamaño aproximado" opciones={tamanos} valor={tamano} onChange={setTamano} />
              <div className="flex flex-col">
                <label htmlFor="cant" className="font-mono text-xs uppercase tracking-[0.15em] text-ink-3 mb-4">
                  Cantidad
                </label>
                <input
                  id="cant"
                  type="number"
                  min="1"
                  inputMode="numeric"
                  value={cantidad}
                  onChange={(e) => setCantidad(Math.max(1, parseInt(e.target.value) || 1))}
                  className={`${field} w-28 min-h-11 font-mono tabular-nums`}
                />
              </div>
            </div>

            <div className="flex flex-col">
              <label htmlFor="det" className="font-mono text-xs uppercase tracking-[0.15em] text-ink-3 mb-4">
                Contanos tu idea <span className="normal-case tracking-normal">(opcional)</span>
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

            <button type="button" onClick={pedir} className={`${btnPrimary} w-full`}>
              <WhatsAppIcon className="w-[18px] h-[18px]" />
              Pedir presupuesto por WhatsApp
            </button>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
