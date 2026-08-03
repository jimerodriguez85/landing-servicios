import { motion } from 'framer-motion'

// Motivo de marca: el Trébol Rojo como protagonista visual del Hero.
// Trébol de 3 hojas (mismo layout que el favicon) elevado con glow neón,
// respiración, y partículas de la paleta orbitando alrededor.

// Partículas que orbitan: cada una en su anillo, a distinta velocidad.
const orbits = [
  { size: 300, duration: 22, reverse: false, dots: [{ at: 0, color: 'var(--color-neon-cyan)' }, { at: 180, color: 'var(--color-neon-green)' }] },
  { size: 380, duration: 30, reverse: true, dots: [{ at: 90, color: 'var(--color-neon-purple)' }, { at: 250, color: 'var(--color-neon-pink)' }] },
  { size: 460, duration: 40, reverse: false, dots: [{ at: 45, color: 'var(--color-neon-cyan)' }] },
]

function Orbit({ size, duration, reverse, dots }) {
  return (
    <motion.div
      className="absolute rounded-full border border-white/5"
      style={{ width: size, height: size, top: '50%', left: '50%', x: '-50%', y: '-50%' }}
      animate={{ rotate: reverse ? -360 : 360 }}
      transition={{ duration, repeat: Infinity, ease: 'linear' }}
    >
      {dots.map((d, i) => (
        <span
          key={i}
          className="absolute w-2.5 h-2.5 rounded-full"
          style={{
            top: '50%',
            left: '50%',
            transform: `rotate(${d.at}deg) translateX(${size / 2}px)`,
            background: d.color,
            boxShadow: `0 0 12px ${d.color}, 0 0 24px ${d.color}`,
          }}
        />
      ))}
    </motion.div>
  )
}

export default function Trebol3D() {
  return (
    <div className="relative grid place-items-center w-72 h-72 md:w-96 md:h-96 select-none">
      {/* Resplandor de fondo pulsante */}
      <motion.div
        className="absolute w-64 h-64 md:w-80 md:h-80 rounded-full blur-[70px]"
        style={{ background: 'color-mix(in srgb, #ff4466 30%, transparent)' }}
        animate={{ opacity: [0.4, 0.7, 0.4], scale: [0.9, 1.08, 0.9] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Anillos con partículas de la paleta */}
      {orbits.map((o, i) => (
        <Orbit key={i} {...o} />
      ))}

      {/* Trébol protagonista: respira y flota */}
      <motion.div
        className="relative z-10"
        style={{ filter: 'drop-shadow(0 0 28px rgba(255,68,102,0.55)) drop-shadow(0 0 60px rgba(255,68,102,0.25))' }}
        animate={{ y: [0, -10, 0], scale: [1, 1.03, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <svg viewBox="0 0 200 200" className="w-52 h-52 md:w-64 md:h-64">
          <defs>
            <radialGradient id="leafGrad" cx="38%" cy="32%" r="75%">
              <stop offset="0%" stopColor="#ff7088" />
              <stop offset="45%" stopColor="#ff4466" />
              <stop offset="100%" stopColor="#cc1133" />
            </radialGradient>
            <linearGradient id="stemGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#a01f33" />
              <stop offset="100%" stopColor="#6e1424" />
            </linearGradient>
          </defs>

          {/* Tallo */}
          <path
            d="M100 116 Q104 150 96 182"
            fill="none"
            stroke="url(#stemGrad)"
            strokeWidth="10"
            strokeLinecap="round"
          />

          {/* 3 hojas (layout del favicon, escalado) */}
          {[
            { cx: 100, cy: 62 },
            { cx: 62, cy: 122 },
            { cx: 138, cy: 122 },
          ].map((leaf, i) => (
            <g key={i}>
              <circle cx={leaf.cx} cy={leaf.cy} r="40" fill="url(#leafGrad)" />
              {/* Brillo especular */}
              <ellipse
                cx={leaf.cx - 12}
                cy={leaf.cy - 14}
                rx="14"
                ry="10"
                fill="#ffffff"
                opacity="0.25"
              />
            </g>
          ))}

          {/* Corazón central que une las hojas */}
          <circle cx="100" cy="102" r="20" fill="url(#leafGrad)" />
        </svg>
      </motion.div>

      {/* Destello de "suerte" que aparece y desaparece */}
      <motion.span
        className="absolute z-20 text-2xl"
        style={{ top: '18%', right: '22%' }}
        animate={{ opacity: [0, 1, 0], scale: [0.6, 1, 0.6] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      >
        ✦
      </motion.span>
    </div>
  )
}
