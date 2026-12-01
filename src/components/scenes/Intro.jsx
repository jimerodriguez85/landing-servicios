import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const ease = [0.16, 1, 0.3, 1]

// Escena 1 · Presentación
export default function Intro() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  // Al deslizar, el texto se aleja y se desenfoca (y vuelve al subir)
  const y = useTransform(scrollYProgress, [0, 1], [0, -160])
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])
  const blur = useTransform(scrollYProgress, [0, 0.6], ['blur(0px)', 'blur(10px)'])

  return (
    <section ref={ref} data-scene className="relative h-[100svh]">
      <div className="absolute inset-0 scrim-bottom md:hidden pointer-events-none" />
      <motion.div
        style={{ y, opacity, filter: blur }}
        className="relative h-full max-w-7xl mx-auto px-5 sm:px-8 flex flex-col justify-end pb-24 md:pb-28"
      >
        <motion.p
          className="chapter mb-6"
          initial={{ opacity: 0, letterSpacing: '0.6em' }}
          animate={{ opacity: 1, letterSpacing: '0.25em' }}
          transition={{ delay: 1.4, duration: 1.6, ease }}
        >
          Estudio digital · Patagonia
        </motion.p>

        <h1 className="text-[3.2rem] leading-[0.95] sm:text-7xl md:text-8xl lg:text-[8.5rem] font-light tracking-[-0.045em] text-ink">
          <span className="block overflow-hidden">
            <motion.span
              className="block"
              initial={{ y: '105%' }}
              animate={{ y: 0 }}
              transition={{ delay: 1.6, duration: 1.4, ease }}
            >
              Hacemos tu idea
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-2">
            <motion.span
              className="block serif-accent text-energy pr-2"
              initial={{ y: '105%' }}
              animate={{ y: 0 }}
              transition={{ delay: 1.8, duration: 1.4, ease }}
            >
              realidad.
            </motion.span>
          </span>
        </h1>

        <motion.div
          className="mt-12 flex items-center gap-4 text-ink-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.6, duration: 1 }}
        >
          <span className="relative block w-px h-12 bg-white/10 overflow-hidden">
            <span className="absolute inset-0 bg-ink motion-safe:animate-[scroll-line_2.2s_ease-in-out_infinite]" />
          </span>
          <span className="chapter">Deslizá</span>
        </motion.div>
      </motion.div>
    </section>
  )
}
