import { Reveal, Section, SectionHeader } from './ui'

const ciudades = [
  { nombre: 'Las Heras', desc: 'Base central', destacada: true },
  { nombre: 'Perito Moreno', desc: 'Zona oeste' },
  { nombre: 'Pico Truncado', desc: 'Zona norte' },
  { nombre: 'Los Antiguos', desc: 'Lago Buenos Aires' },
  { nombre: 'Gobernador Gregores', desc: 'Zona centro' },
  { nombre: 'Caleta Olivia', desc: 'Zona costera' },
]

export default function Coverage() {
  return (
    <Section id="cobertura" className="bg-subtle !pt-0">
      <div className="border-t border-line pt-24 md:pt-32">
        <SectionHeader
          eyebrow="Cobertura"
          title="Toda la zona norte de Santa Cruz."
          intro="Trabajamos con emprendedores y PyMEs de toda la región. Presencial o remoto, estamos cerca."
        />

        <Reveal>
          <ul className="grid grid-cols-2 md:grid-cols-3 border-t border-line">
            {ciudades.map((c) => (
              <li key={c.nombre} className="py-6 border-b border-line flex items-baseline justify-between gap-4 pr-4">
                <div>
                  <p className={`text-lg font-semibold tracking-tight ${c.destacada ? 'text-accent' : 'text-ink'}`}>
                    {c.nombre}
                  </p>
                  <p className="text-sm text-ink-3 mt-0.5">{c.desc}</p>
                </div>
                {c.destacada && (
                  <span className="hidden sm:inline text-xs font-medium text-accent bg-accent-soft px-2.5 py-1 rounded-full">
                    Base
                  </span>
                )}
              </li>
            ))}
          </ul>
          <p className="mt-8 text-ink-2">También trabajamos de forma remota con clientes de todo el país.</p>
        </Reveal>
      </div>
    </Section>
  )
}
