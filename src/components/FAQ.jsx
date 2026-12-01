import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { Plus } from 'lucide-react'
import { Reveal, Section, SectionHeader } from './ui'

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

function Item({ faq, id, isOpen, onToggle }) {
  return (
    <div className="border-b border-line">
      <h3>
        <button
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={`${id}-panel`}
          id={`${id}-btn`}
          className="w-full flex items-center justify-between gap-6 text-left py-6 text-lg font-medium tracking-tight text-ink hover:text-accent transition-colors"
        >
          {faq.q}
          <motion.span
            className="shrink-0 grid place-items-center w-8 h-8 rounded-full border border-line text-ink"
            animate={{ rotate: isOpen ? 45 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <Plus size={16} />
          </motion.span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={`${id}-panel`}
            role="region"
            aria-labelledby={`${id}-btn`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.4, 0, 0.2, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-6 pr-12 text-ink-2 leading-relaxed">{faq.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <Section id="faq">
      <div className="grid lg:grid-cols-[1fr_1.5fr] gap-8 lg:gap-16">
        <SectionHeader eyebrow="¿Dudas?" title="Preguntas frecuentes." />
        <Reveal className="border-t border-line">
          {faqs.map((faq, i) => (
            <Item
              key={faq.q}
              id={`faq-${i}`}
              faq={faq}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
            />
          ))}
        </Reveal>
      </div>
    </Section>
  )
}
