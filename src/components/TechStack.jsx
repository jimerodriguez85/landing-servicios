const techs = ['React', 'Node.js', 'TypeScript', 'Python', 'PostgreSQL', 'SQLite', 'Tailwind', 'React Native', 'Express', 'Git', 'Docker', 'Linux']

function Row({ reverse = false, energy = false }) {
  const items = [...techs, ...techs]
  return (
    <div className="flex w-max marquee-track" style={reverse ? { animationDirection: 'reverse', animationDuration: '38s' } : undefined}>
      {items.map((t, i) => (
        <span key={i} className="flex items-center gap-6 pr-6 text-3xl md:text-5xl font-semibold tracking-tight whitespace-nowrap">
          <span className={energy ? 'text-energy' : 'text-ink/80'}>{t}</span>
          <span className="w-2.5 h-2.5 rounded-full bg-accent shadow-[0_0_12px_#ff3355]" aria-hidden="true" />
        </span>
      ))}
    </div>
  )
}

// Marquesina inclinada en 3D con las tecnologías.
export default function TechStack() {
  return (
    <section aria-label="Herramientas que dominamos" className="relative py-20 overflow-hidden" style={{ perspective: 900 }}>
      <p className="eyebrow justify-center w-full mb-10">Herramientas que dominamos</p>
      <div
        aria-hidden="true"
        className="flex flex-col gap-5 [mask-image:linear-gradient(90deg,transparent,#000_15%,#000_85%,transparent)]"
        style={{ transform: 'rotateX(22deg) rotateZ(-4deg) scale(1.1)' }}
      >
        <Row />
        <Row reverse energy />
      </div>
      <ul className="sr-only">
        {techs.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </section>
  )
}
