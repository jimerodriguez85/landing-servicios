import { motion, AnimatePresence, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Plus } from 'lucide-react'
import { RevealText } from './AnimatedText'

const faqs = [
  {
    q: '¿Cuánto tardan en hacer un trabajo?',
    a: 'Depende de la pieza. Un diseño simple puede estar en pocos días; algo más complejo lo coordinamos al pasarte el presupuesto. Siempre te damos un plazo claro antes de arrancar.',
  },
  {
    q: '¿Hacen envíos?',
    a: 'Sí. Entregamos en Las Heras y hacemos envíos a toda la Patagonia. Coordinamos el envío cuando cerramos el pedido.',
  },
  {
    q: '¿Puedo mandar mi propia idea o boceto?',
    a: '¡Claro! Con una foto, un dibujo o una referencia nos alcanza. Nosotros la convertimos en un modelo 3D y te lo mostramos para aprobar antes de imprimir.',
  },
  {
    q: '¿Qué materiales y colores usan?',
    a: 'Trabajamos con distintos filamentos y una amplia gama de colores. Te asesoramos según el uso de la pieza para que dure y quede como la imaginás.',
  },
  {
    q: '¿Cuánto sale?',
    a: 'Cada pieza es a medida, así que el precio depende del tamaño, el material y la complejidad. Escribinos con tu idea por WhatsApp y te pasamos el presupuesto sin cargo.',
  },
  {
    q: '¿Solo hacen impresión 3D?',
    a: 'No. También desarrollamos páginas web, apps y software a medida. El Trébol Rojo es un estudio integral: si es tecnología, lo hacemos.',
  },
]

function Item({ faq, isOpen, onToggle }) {
  return (
    <div className="border border-dark-border rounded-2xl bg-dark-card overflow-hidden">
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full flex items-center justify-between gap-4 text-left p-5 min-h-11"
      >
        <span className="text-white font-medium">{faq.q}</span>
        <motion.span
          className="shrink-0 text-neon-cyan"
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <Plus size={20} />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.4, 0, 0.2, 1] }}
            className="overflow-hidden"
          >
            <p className="px-5 pb-5 text-gray-400 leading-relaxed">{faq.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FAQ() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" ref={ref} className="relative py-24 px-6 overflow-hidden">
      <motion.div
        className="absolute top-1/4 right-0 w-80 h-80 rounded-full blur-[130px]"
        style={{ background: 'color-mix(in srgb, var(--color-neon-purple) 6%, transparent)' }}
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      <div className="relative max-w-3xl mx-auto">
        <div className="text-center mb-14">
          <RevealText className="text-neon-cyan text-sm tracking-[0.3em] uppercase mb-4">
            ¿Dudas?
          </RevealText>
          <RevealText delay={0.2}>
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Preguntas <span className="text-neon-cyan">frecuentes</span>
            </h2>
          </RevealText>
        </div>

        <motion.div
          className="flex flex-col gap-3"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {faqs.map((faq, i) => (
            <Item
              key={faq.q}
              faq={faq}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
            />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
