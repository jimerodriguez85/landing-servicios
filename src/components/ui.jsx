import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

// Aparición en 3D: el bloque "gira" desde atrás al entrar en pantalla.
export function Reveal({ children, delay = 0, className = '', as = 'div', style }) {
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      style={{ transformPerspective: 1000, ...style }}
      initial={{ opacity: 0, y: 40, rotateX: 18, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </Tag>
  )
}

const GLYPHS = '!<>-_\\/[]{}=+*^?#01ABCDEFXYZ'

// Texto que se "decodifica" carácter por carácter al aparecer.
export function ScrambleText({ text, className = '', delay = 0 }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const [out, setOut] = useState(text)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    if (reduce) return
    const el = ref.current
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setStarted(true)
          io.disconnect()
        }
      },
      { rootMargin: '-40px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [reduce])

  useEffect(() => {
    if (!started) return
    let raf
    const duration = 700 + text.length * 18 // ms, igual en cualquier equipo
    const startAt = performance.now() + delay * 1000
    const tick = (now) => {
      const progress = (now - startAt) / duration
      if (progress < 0) {
        raf = requestAnimationFrame(tick)
        return
      }
      if (progress >= 1) {
        setOut(text)
        return
      }
      setOut(
        text
          .split('')
          .map((ch, i) => {
            if (ch === ' ') return ' '
            if (i / text.length < progress) return ch
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
          })
          .join(''),
      )
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [started, text, delay])

  return (
    <span ref={ref} className={className} aria-label={text}>
      <span aria-hidden="true">{out}</span>
    </span>
  )
}

export function SectionHeader({ eyebrow, title, accent, intro, align = 'left' }) {
  const centered = align === 'center'
  return (
    <div className={`mb-14 md:mb-20 max-w-3xl ${centered ? 'text-center mx-auto' : ''}`}>
      <Reveal>
        <p className="eyebrow mb-5">
          <ScrambleText text={eyebrow} />
        </p>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="h-display text-4xl sm:text-5xl md:text-6xl text-ink">
          {title} {accent && <span className="text-energy">{accent}</span>}
        </h2>
      </Reveal>
      {intro && (
        <Reveal delay={0.16}>
          <p className={`mt-6 text-lg text-ink-2 leading-relaxed ${centered ? 'mx-auto' : ''} max-w-2xl`}>{intro}</p>
        </Reveal>
      )}
    </div>
  )
}

export function Section({ id, children, className = '' }) {
  return (
    <section id={id} className={`relative px-5 sm:px-6 py-28 md:py-36 ${className}`}>
      <div className="relative max-w-6xl mx-auto">{children}</div>
    </section>
  )
}

// Tarjeta que se inclina en 3D siguiendo al mouse, con luz que la recorre.
export function TiltCard({ children, className = '', max = 10, as = 'div', ...rest }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const srx = useSpring(rx, { stiffness: 200, damping: 18 })
  const sry = useSpring(ry, { stiffness: 200, damping: 18 })
  const Tag = motion[as]

  const onMove = (e) => {
    const el = ref.current
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    el.style.setProperty('--mx', `${px * 100}%`)
    el.style.setProperty('--my', `${py * 100}%`)
    if (reduce || e.pointerType !== 'mouse') return
    ry.set((px - 0.5) * max * 2)
    rx.set(-(py - 0.5) * max * 2)
  }
  const onLeave = () => {
    rx.set(0)
    ry.set(0)
  }

  return (
    <Tag
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ rotateX: srx, rotateY: sry, transformPerspective: 900, transformStyle: 'preserve-3d' }}
      className={`spotlight ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  )
}

// Botón/enlace que se "imanta" hacia el cursor.
export function Magnetic({ children, className = '', strength = 0.35, ...rest }) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 250, damping: 15 })
  const sy = useSpring(y, { stiffness: 250, damping: 15 })
  const tx = useTransform(sx, (v) => v * 0.4)
  const ty = useTransform(sy, (v) => v * 0.4)

  const onMove = (e) => {
    if (e.pointerType !== 'mouse') return
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - (r.left + r.width / 2)) * strength)
    y.set((e.clientY - (r.top + r.height / 2)) * strength)
  }
  const reset = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.a
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={reset}
      style={{ x: sx, y: sy }}
      className={className}
      {...rest}
    >
      <motion.span className="inline-flex items-center gap-2" style={{ x: tx, y: ty }}>
        {children}
      </motion.span>
    </motion.a>
  )
}

export function TrebolMark({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="tm" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff5a74" />
          <stop offset="1" stopColor="#d4143a" />
        </linearGradient>
      </defs>
      <circle cx="16" cy="9.5" r="6.5" fill="url(#tm)" />
      <circle cx="9.5" cy="19.5" r="6.5" fill="url(#tm)" />
      <circle cx="22.5" cy="19.5" r="6.5" fill="url(#tm)" />
      <path d="M16 18 Q17 24 15 30" stroke="#d4143a" strokeWidth="2.5" strokeLinecap="round" fill="none" />
    </svg>
  )
}

export function WhatsAppIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.492a.5.5 0 00.612.637l4.717-1.394A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-2.24 0-4.31-.726-5.993-1.957l-.418-.312-3.06.904.843-3.182-.327-.436A9.96 9.96 0 012 12C2 6.486 6.486 2 12 2s10 4.486 10 10-4.486 10-10 10z" />
    </svg>
  )
}
