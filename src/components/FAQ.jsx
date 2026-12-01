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
    <div className={`rounded-2xl transition-colors duration-300 ${isOpen ? 'glass border-accent/30' : 'border border-transparent'}`}>
      <h3>
        <button
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={`${id}-panel`}
          id={`${id}-btn`}
          className="w-full flex items-center justify-between gap-6 text-left px-5 py-5 text-lg font-medium tracking-tight text-ink hover:text-white"
        >
          {faq.q}
          <motion.span
            className={`shrink-0 grid place-items-center w-9 h-9 rounded-full border transition-colors ${
              isOpen ? 'bg-accent border-accent text-white shadow-[0_0_20px_-2px_#ff3355]' : 'border-white/15 text-ink'
            }`}
            animate={{ rotate: isOpen ? 135 : 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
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
            initial={{ height: 0, opacity: 0, filter: 'blur(6px)' }}
            animate={{ height: 'auto', opacity: 1, filter: 'blur(0px)' }}
            exit={{ height: 0, opacity: 0, filter: 'blur(6px)' }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <p className="px-5 pb-6 pr-16 text-ink-2 leading-relaxed">{faq.a}</p>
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
        <SectionHeader eyebrow="¿Dudas?" title="Preguntas" accent="frecuentes." />
        <Reveal className="flex flex-col gap-2">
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
