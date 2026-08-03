import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Trophy, KeyRound, Lightbulb, Store, HeartHandshake, Sparkles, MessageCircle } from 'lucide-react'
import { RevealText } from './AnimatedText'

const WHATSAPP = '542974734586'
const waLink = (t) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Hola Jime! Me interesa el diseño 3D: "${t}". ¿Me pasás un presupuesto? 🧩`)}`

const tint = (accent, pct) => `color-mix(in srgb, ${accent} ${pct}%, transparent)`

const productos = [
  {
    icon: Trophy,
    title: 'Figuras deportivas & coleccionables',
    desc: 'Figuras de futbolistas, ídolos y personajes. Tu pasión o tu marca, hecha objeto.',
    accent: 'var(--color-neon-cyan)',
  },
  {
    icon: KeyRound,
    title: 'Llaveros & merch',
    desc: 'Llaveros, imanes y merchandising con tu logo, nombre o diseño propio.',
    accent: 'var(--color-neon-pink)',
  },
  {
    icon: Lightbulb,
    title: 'Lámparas & decoración',
    desc: 'Lámparas, macetas, organizadores y objetos deco únicos para tu casa.',
    accent: 'var(--color-neon-green)',
  },
  {
    icon: Store,
    title: 'Carteles & logos para empresa',
    desc: 'Carteles, logos y señalética 3D que hacen destacar tu negocio.',
    accent: 'var(--color-neon-purple)',
  },
  {
    icon: HeartHandshake,
    title: 'Prótesis & impacto social',
    desc: 'Prótesis y piezas de asistencia. Tecnología accesible con impacto real.',
    accent: 'var(--color-neon-cyan)',
  },
  {
    icon: Sparkles,
    title: 'Diseño innovador a medida',
    desc: '¿Tenés una idea que todavía no existe? La hacemos realidad en 3D.',
    accent: 'var(--color-neon-pink)',
  },
]

function ProductoCard({ p, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-70px' })
  const Icon = p.icon
  const delay = index * 0.14
  const buildDuration = 1.1

  return (
    <motion.div
      ref={ref}
      className="group relative rounded-2xl overflow-hidden"
      whileHover={{ y: -8 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    >
      {/* Borde que se enciende al hover */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ boxShadow: `inset 0 0 0 1px ${tint(p.accent, 55)}, 0 20px 40px -20px ${tint(p.accent, 45)}` }}
      />

      {/* Contenido que se "imprime" de abajo hacia arriba */}
      <motion.div
        className="relative min-h-[230px] bg-dark-card border border-dark-border rounded-2xl"
        initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
        animate={inView ? { clipPath: 'inset(0% 0% 0% 0%)' } : {}}
        transition={{ duration: buildDuration, delay, ease: [0.4, 0, 0.2, 1] }}
      >
        {/* Textura de capas de impresión */}
        <div
          className="absolute inset-0 rounded-2xl opacity-60 pointer-events-none"
          style={{
            backgroundImage:
              'repeating-linear-gradient(0deg, rgba(255,255,255,0.045) 0px, rgba(255,255,255,0.045) 1px, transparent 1px, transparent 5px)',
          }}
        />
        {/* Gradiente de luz que fluye */}
        <motion.div
          className="absolute inset-0 rounded-2xl pointer-events-none"
          style={{
            background: `linear-gradient(120deg, transparent 30%, ${tint(p.accent, 22)} 50%, transparent 70%)`,
            backgroundSize: '250% 250%',
          }}
          animate={{ backgroundPosition: ['0% 0%', '200% 200%'] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'linear' }}
        />
        {/* Glow de esquina al hover */}
        <div
          className="absolute -top-16 -right-16 w-40 h-40 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
          style={{ background: tint(p.accent, 20) }}
        />

        <div className="relative z-10 flex flex-col h-full p-7">
          <motion.div
            className="inline-flex self-start p-3.5 rounded-xl mb-5"
            style={{ background: tint(p.accent, 12), color: p.accent }}
            whileHover={{ rotate: [0, -10, 10, 0], scale: 1.15 }}
            transition={{ duration: 0.5 }}
          >
            <Icon size={26} />
          </motion.div>

          <h3 className="text-lg font-bold text-white mb-2 leading-snug">{p.title}</h3>
          <p className="text-gray-400 text-sm leading-relaxed flex-1">{p.desc}</p>

          <div className="mt-5 pt-4 flex items-center justify-between gap-3 border-t border-dark-border">
            <span className="text-sm font-semibold" style={{ color: p.accent }}>
              A medida
            </span>
            <motion.a
              href={waLink(p.title)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Pedir presupuesto por WhatsApp: ${p.title}`}
              className="inline-flex items-center gap-2 min-h-11 px-4 rounded-full bg-green-500 text-white text-sm font-semibold shadow-lg shadow-green-500/20 hover:bg-green-600 transition-colors"
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
            >
              <MessageCircle size={18} />
              Pedir
            </motion.a>
          </div>
        </div>
      </motion.div>

      {/* Cabeza de impresión: línea que sube mientras "imprime" */}
      <motion.div
        className="absolute left-2 right-2 h-[2px] z-20 rounded-full pointer-events-none"
        style={{ background: `linear-gradient(90deg, transparent, ${p.accent}, transparent)`, boxShadow: `0 0 14px ${p.accent}` }}
        initial={{ top: '100%', opacity: 0 }}
        animate={inView ? { top: ['100%', '0%'], opacity: [0, 1, 1, 0] } : {}}
        transition={{ duration: buildDuration, delay, ease: [0.4, 0, 0.2, 1] }}
      />
    </motion.div>
  )
}

export default function Catalogo() {
  const sectionRef = useRef(null)

  return (
    <section id="catalogo" ref={sectionRef} className="relative py-24 px-6 overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <RevealText className="text-neon-cyan text-sm tracking-[0.3em] uppercase mb-4">
            Diseño & impresión 3D
          </RevealText>
          <RevealText delay={0.2}>
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Lo que imprimimos <span className="text-neon-pink">para vos</span>
            </h2>
          </RevealText>
          <RevealText delay={0.3}>
            <p className="mt-4 max-w-2xl mx-auto text-gray-400">
              Mirá cómo cada pieza se imprime, capa por capa. Elegí lo tuyo y pedí tu presupuesto.
            </p>
          </RevealText>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {productos.map((p, i) => (
            <ProductoCard key={p.title} p={p} index={i} />
          ))}
        </div>

        <div className="mt-14 text-center">
          <motion.a
            href={waLink('un diseño personalizado')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 min-h-11 px-8 py-3 rounded-full bg-green-500 text-white font-semibold shadow-lg shadow-green-500/30 hover:bg-green-600 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <MessageCircle size={20} />
            ¿No ves lo tuyo? Contanos tu idea
          </motion.a>
        </div>
      </div>
    </section>
  )
}
