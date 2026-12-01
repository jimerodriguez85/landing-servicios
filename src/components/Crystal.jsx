import { useId } from 'react'

const LEAVES = [
  [100, 62],
  [60, 122],
  [140, 122],
]
const STEM = 'M100 128 Q108 172 94 212'

// Trébol de cristal: hojas translúcidas con borde champagne, reflejos y un brillo que lo recorre.
export default function Crystal({ className = '', sheen = true }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 200 220" className={`crystal ${className}`} aria-hidden="true">
      <defs>
        <radialGradient id={`${id}f`} cx="35%" cy="30%" r="75%">
          <stop offset="0" stopColor="#d8b48a" stopOpacity="0.32" />
          <stop offset="0.45" stopColor="#7d1d2e" stopOpacity="0.28" />
          <stop offset="1" stopColor="#3a1219" stopOpacity="0.12" />
        </radialGradient>
        <linearGradient id={`${id}s`} x1="0" x2="1">
          <stop offset="0.3" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#fff4e6" stopOpacity="0.45" />
          <stop offset="0.7" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <clipPath id={`${id}c`}>
          {LEAVES.map(([x, y]) => (
            <circle key={x + '-' + y} cx={x} cy={y} r="42" />
          ))}
          <circle cx="100" cy="102" r="22" />
        </clipPath>
      </defs>

      <path d={STEM} fill="none" stroke="#d8b48a" strokeOpacity="0.55" strokeWidth="5" strokeLinecap="round" />
      <circle cx="100" cy="102" r="22" fill={`url(#${id}f)`} stroke="#d8b48a" strokeOpacity="0.5" strokeWidth="1" />
      {LEAVES.map(([x, y]) => (
        <g key={x + '-' + y}>
          <circle cx={x} cy={y} r="42" fill={`url(#${id}f)`} stroke="#d8b48a" strokeOpacity="0.7" strokeWidth="1.2" />
          <circle cx={x} cy={y} r="30" fill="none" stroke="#d8b48a" strokeOpacity="0.16" strokeWidth="1" />
          <ellipse cx={x - 14} cy={y - 16} rx="13" ry="7" fill="#fff" opacity="0.22" transform={`rotate(-30 ${x - 14} ${y - 16})`} />
        </g>
      ))}
      {sheen && (
        <g clipPath={`url(#${id}c)`}>
          <rect className="sheen" x="0" y="0" width="200" height="220" fill={`url(#${id}s)`} />
        </g>
      )}
    </svg>
  )
}
