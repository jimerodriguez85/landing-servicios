import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Calculator, MessageCircle } from 'lucide-react'
import { RevealText } from './AnimatedText'

const WHATSAPP = '542974734586'

const tipos = [
  'Figura / coleccionable',
  'Llavero / merch',
  'Lámpara / decoración',
  'Cartel / logo para empresa',
  'Prótesis / pieza de asistencia',
  'Otra idea',
]
const tamanos = ['Chico', 'Mediano', 'Grande']

function Pills({ opciones, valor, onChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      {opciones.map((o) => {
        const activo = valor === o
        return (
          <button
            key={o}
            type="button"
            onClick={() => onChange(o)}
            aria-pressed={activo}
            className="min-h-11 px-4 rounded-full text-sm font-medium border transition-colors"
            style={
              activo
                ? { background: 'var(--color-neon-cyan)', borderColor: 'var(--color-neon-cyan)', color: '#04222a' }
                : { borderColor: 'var(--color-dark-border)', color: '#9ca3af' }
            }
          >
            {o}
          </button>
        )
      })}
    </div>
  )
}

export default function Cotizador() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-70px' })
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
    const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(lineas.join('\n'))}`
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <section id="cotizador" ref={ref} className="relative py-24 px-6 overflow-hidden">
      <motion.div
        className="absolute bottom-0 left-1/4 w-96 h-96 rounded-full blur-[150px]"
        style={{ background: 'color-mix(in srgb, var(--color-neon-cyan) 7%, transparent)' }}
        animate={{ x: [0, 25, 0] }}
        transition={{ duration: 11, repeat: Infinity }}
      />

      <div className="relative max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <RevealText className="inline-flex items-center gap-2 text-neon-cyan text-sm tracking-[0.3em] uppercase mb-4">
            <Calculator size={16} /> Cotizá tu pieza
          </RevealText>
          <RevealText delay={0.2}>
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Armá tu <span className="text-neon-cyan">pedido</span>
            </h2>
          </RevealText>
          <RevealText delay={0.3}>
            <p className="mt-4 text-gray-400">
              Elegí las opciones y te llega todo a nuestro WhatsApp para pasarte el presupuesto sin cargo.
            </p>
          </RevealText>
        </div>

        <motion.div
          className="bg-dark-card border border-dark-border rounded-3xl p-6 sm:p-8 flex flex-col gap-7"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="flex flex-col gap-3">
            <span className="text-sm font-medium text-white">¿Qué querés?</span>
            <Pills opciones={tipos} valor={tipo} onChange={setTipo} />
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            <div className="flex flex-col gap-3">
              <span className="text-sm font-medium text-white">Tamaño aproximado</span>
              <Pills opciones={tamanos} valor={tamano} onChange={setTamano} />
            </div>
            <div className="flex flex-col gap-3">
              <label htmlFor="cant" className="text-sm font-medium text-white">Cantidad</label>
              <input
                id="cant"
                type="number"
                min="1"
                value={cantidad}
                onChange={(e) => setCantidad(Math.max(1, parseInt(e.target.value) || 1))}
                className="w-28 min-h-11 rounded-xl bg-dark-bg border border-dark-border px-4 text-white tabular-nums focus:border-neon-cyan focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="det" className="text-sm font-medium text-white">
              Contanos tu idea <span className="text-gray-600 font-normal">(opcional)</span>
            </label>
            <textarea
              id="det"
              rows={3}
              value={detalle}
              onChange={(e) => setDetalle(e.target.value)}
              placeholder="Ej: un llavero con el escudo de mi club, en rojo y negro…"
              className="w-full rounded-xl bg-dark-bg border border-dark-border px-4 py-3 text-white text-sm placeholder-gray-600 focus:border-neon-cyan focus:outline-none resize-none"
            />
          </div>

          <motion.button
            type="button"
            onClick={pedir}
            className="inline-flex items-center justify-center gap-2 min-h-12 px-6 py-3 rounded-full bg-green-500 text-white font-semibold shadow-lg shadow-green-500/30 hover:bg-green-600 transition-colors"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <MessageCircle size={20} />
            Pedir presupuesto por WhatsApp
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
