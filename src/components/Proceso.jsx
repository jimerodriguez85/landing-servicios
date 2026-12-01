import { Reveal, Section, SectionHeader } from './ui'

const pasos = [
  {
    title: 'Contanos tu idea',
    desc: 'Nos escribís por WhatsApp con tu idea, un boceto o una foto de referencia. Sin compromiso.',
  },
  {
    title: 'La diseñamos en 3D',
    desc: 'Modelamos tu pieza a medida y te mostramos el diseño para aprobar antes de imprimir.',
  },
  {
    title: 'La imprimimos',
    desc: 'Con los materiales y colores que elijas, y con acabado de calidad revisado pieza por pieza.',
  },
  {
    title: 'La recibís',
    desc: 'Coordinamos la entrega en Las Heras y hacemos envíos a toda la Patagonia.',
  },
]

export default function Proceso() {
  return (
    <Section id="proceso" className="bg-subtle !pt-0">
      <SectionHeader
        eyebrow="Simple y sin vueltas"
        title="Cómo trabajamos."
        intro="De tu idea al objeto en la mano, en cuatro pasos claros. Vos dirigís, nosotros lo hacemos realidad."
      />

      <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
        {pasos.map((p, i) => (
          <Reveal as="li" key={p.title} delay={i * 0.08} className="relative">
            <div className="flex items-center gap-4 mb-6">
              <span className="grid place-items-center w-10 h-10 rounded-full border border-ink text-sm font-semibold text-ink tabular-nums">
                {i + 1}
              </span>
              {i < pasos.length - 1 && <span className="hidden lg:block flex-1 h-px bg-line" />}
            </div>
            <h3 className="text-lg font-semibold tracking-tight text-ink mb-2">{p.title}</h3>
            <p className="text-ink-2 text-[15px] leading-relaxed">{p.desc}</p>
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}
