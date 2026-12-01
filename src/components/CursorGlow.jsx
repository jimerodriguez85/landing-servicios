import { useEffect } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

// Halo de luz que sigue al cursor por toda la página (solo con mouse).
export default function CursorGlow() {
  const x = useMotionValue(-500)
  const y = useMotionValue(-500)
  const sx = useSpring(x, { stiffness: 80, damping: 20 })
  const sy = useSpring(y, { stiffness: 80, damping: 20 })

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    const move = (e) => {
      x.set(e.clientX)
      y.set(e.clientY)
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [x, y])

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[1] w-[600px] h-[600px] -ml-[300px] -mt-[300px] rounded-full mix-blend-screen"
      style={{
        x: sx,
        y: sy,
        background: 'radial-gradient(circle, rgba(255,51,85,0.09), rgba(124,92,255,0.05) 40%, transparent 65%)',
      }}
    />
  )
}
