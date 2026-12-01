import { Reveal } from './ui'

const techs = [
  'React',
  'Node.js',
  'TypeScript',
  'Python',
  'PostgreSQL',
  'SQLite',
  'Tailwind',
  'React Native',
  'Express',
  'Git',
  'Docker',
  'Linux',
]

export default function TechStack() {
  return (
    <section className="px-5 sm:px-6 py-14 border-y border-line">
      <Reveal className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-center gap-6 md:gap-12">
        <p className="eyebrow shrink-0">Herramientas que dominamos</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-3 text-ink-2 font-medium">
          {techs.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </Reveal>
    </section>
  )
}
