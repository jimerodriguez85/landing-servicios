import {
  motion,
  useInView,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  useMotionTemplate,
} from 'framer-motion'
import { useRef } from 'react'
import { Box, Gem, Wrench, Puzzle, Home, Camera, MessageCircle, Sparkles } from 'lucide-react'
import { RevealText } from './AnimatedText'

// Número de WhatsApp (mismo que WhatsAppButton.jsx)
const WHATSAPP = '542974734586'

// Link de WhatsApp con mensaje ya escrito según el diseño
function waLink(titulo) {
  const texto = `Hola Jime! Me interesa el servicio de diseño 3D: "${titulo}". ¿Me pasás un presupuesto? 🧩`
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`
}

// El color se pasa como CSS var y se tinta con color-mix inline.
// NO usar clases dinámicas tipo `bg-${color}/10`: Tailwind 4 no las genera.
const tint = (accent, pct) => `color-mix(in srgb, ${accent} ${pct}%, transparent)`

// Servicio a medida: el precio se cotiza por WhatsApp según el proyecto.
const disenos = [
  {
    icon: Box,
    title: 'Modelado 3D a medida',
    description: 'Convertimos tu idea, boceto o plano en un modelo 3D listo para imprimir.',
    price: 'A medida',
    accent: 'var(--color-neon-cyan)',
  },
  {
    icon: Gem,
    title: 'Llaveros & Merch',
    description: 'Llaveros, imanes y merchandising con tu logo, nombre o diseño propio.',
    price: 'A medida',
    accent: 'var(--color-neon-pink)',
  },
  {
    icon: Wrench,
    title: 'Prototipos & Piezas',
    description: 'Prototipado rápido de repuestos, encastres y piezas funcionales.',
    price: 'A medida',
    accent: 'var(--color-neon-green)',
  },
  {
    icon: Puzzle,
    title: 'Figuras & Coleccionables',
    description: 'Miniaturas, figuras y coleccionables personalizados a tu gusto.',
    price: 'A medida',
    accent: 'var(--color-neon-purple)',
  },
  {
    icon: Home,
    title: 'Decoración & Hogar',
    description: 'Macetas, lámparas, organizadores y objetos deco únicos para tu casa.',
    price: 'A medida',
    accent: 'var(--color-neon-cyan)',
  },
  {
    icon: Camera,
    title: 'Diseño según referencia',
    description: '¿Tenés una foto o un objeto? Lo replicamos en 3D para que lo imprimas.',
    price: 'A medida',
    accent: 'var(--color-neon-pink)',
  },
]

/* ─────────────────────────────────────────────────────────────
   Centerpiece: cubo 3D holográfico sobre grilla en perspectiva
   ───────────────────────────────────────────────────────────── */
function HoloCube() {
  const faceBase = {
    position: 'absolute',
    inset: 0,
    display: 'grid',
    placeItems: 'center',
    border: '1px solid color-mix(in srgb, var(--color-neon-cyan) 55%, transparent)',
    background:
      'linear-gradient(135deg, color-mix(in srgb, var(--color-neon-cyan) 14%, transparent), color-mix(in srgb, var(--color-neon-purple) 10%, transparent))',
    backdropFilter: 'blur(2px)',
    boxShadow: 'inset 0 0 30px color-mix(in srgb, var(--color-neon-cyan) 25%, transparent)',
  }
  const H = 80 // media arista
  const faces = [
    { t: `translateZ(${H}px)` },
    { t: `rotateY(180deg) translateZ(${H}px)` },
    { t: `rotateY(90deg) translateZ(${H}px)` },
    { t: `rotateY(-90deg) translateZ(${H}px)` },
    { t: `rotateX(90deg) translateZ(${H}px)` },
    { t: `rotateX(-90deg) translateZ(${H}px)` },
  ]

  return (
    <div className="relative flex items-center justify-center" style={{ perspective: '900px' }}>
      {/* Halo de fondo */}
      <motion.div
        className="absolute w-72 h-72 rounded-full blur-[90px]"
        style={{ background: tint('var(--color-neon-cyan)', 22) }}
        animate={{ opacity: [0.4, 0.75, 0.4], scale: [0.9, 1.05, 0.9] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Grilla / print bed en perspectiva */}
      <div
        className="absolute left-1/2 -translate-x-1/2 overflow-hidden"
        style={{
          top: '58%',
          width: 360,
          height: 200,
          transform: 'rotateX(66deg)',
          transformOrigin: 'center top',
          maskImage: 'radial-gradient(ellipse at 50% 0%, black 10%, transparent 72%)',
          WebkitMaskImage: 'radial-gradient(ellipse at 50% 0%, black 10%, transparent 72%)',
        }}
      >
        <motion.div
          className="absolute inset-[-50%]"
          style={{
            backgroundImage: `linear-gradient(${tint('var(--color-neon-cyan)', 30)} 1px, transparent 1px),
                              linear-gradient(90deg, ${tint('var(--color-neon-cyan)', 30)} 1px, transparent 1px)`,
            backgroundSize: '28px 28px',
          }}
          animate={{ backgroundPositionY: ['0px', '28px'] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }}
        />
      </div>

      {/* Cubo 3D rotando */}
      <motion.div
        className="relative"
        style={{ width: H * 2, height: H * 2, transformStyle: 'preserve-3d' }}
        animate={{ rotateX: [15, 375], rotateY: [0, 360] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
      >
        {faces.map((f, i) => (
          <div key={i} style={{ ...faceBase, transform: f.t }}>
            <Box size={30} style={{ color: 'var(--color-neon-cyan)', opacity: 0.7 }} />
          </div>
        ))}
      </motion.div>

      {/* Haz de escaneo horizontal (capa que "imprime") */}
      <motion.div
        className="absolute left-1/2 -translate-x-1/2 h-px w-56 rounded-full"
        style={{
          background: `linear-gradient(90deg, transparent, var(--color-neon-green), transparent)`,
          boxShadow: `0 0 14px var(--color-neon-green)`,
        }}
        animate={{ top: ['32%', '68%', '32%'], opacity: [0.3, 1, 0.3] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  )
}

/* ─────────────────────────────────────────────────────────────
   Tarjeta con tilt 3D reactivo al mouse + brillo holográfico
   ───────────────────────────────────────────────────────────── */
function DisenoCard({ diseno, index }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  // Posición del puntero (normalizada -0.5..0.5 para el tilt)
  const nx = useMotionValue(0)
  const ny = useMotionValue(0)
  // Posición en px para el brillo radial que sigue el cursor
  const px = useMotionValue(0)
  const py = useMotionValue(0)

  const rotateX = useSpring(useTransform(ny, [-0.5, 0.5], [10, -10]), { stiffness: 150, damping: 15 })
  const rotateY = useSpring(useTransform(nx, [-0.5, 0.5], [-10, 10]), { stiffness: 150, damping: 15 })

  const sheen = useMotionTemplate`radial-gradient(220px circle at ${px}px ${py}px, ${tint(
    diseno.accent,
    40,
  )}, transparent 60%)`

  function handleMove(e) {
    const r = e.currentTarget.getBoundingClientRect()
    const relX = e.clientX - r.left
    const relY = e.clientY - r.top
    px.set(relX)
    py.set(relY)
    nx.set(relX / r.width - 0.5)
    ny.set(relY / r.height - 0.5)
  }
  function handleLeave() {
    nx.set(0)
    ny.set(0)
  }

  const Icon = diseno.icon

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
      style={{ rotateX, rotateY, transformPerspective: 900, transformStyle: 'preserve-3d' }}
      className="group relative rounded-2xl p-[1px]"
    >
      {/* Borde holográfico iridiscente */}
      <div
        className="absolute inset-0 rounded-2xl opacity-40 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `conic-gradient(from 140deg, ${diseno.accent}, var(--color-neon-purple), var(--color-neon-cyan), ${diseno.accent})`,
        }}
      />

      <div className="relative h-full rounded-2xl bg-dark-card/95 p-7 overflow-hidden">
        {/* Brillo que sigue el cursor */}
        <motion.div
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ background: sheen }}
        />
        {/* Glow de esquina */}
        <div
          className="pointer-events-none absolute -top-16 -right-16 w-40 h-40 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"
          style={{ background: tint(diseno.accent, 22) }}
        />

        <div className="relative z-10 flex flex-col h-full" style={{ transform: 'translateZ(40px)' }}>
          {/* Chip de icono flotante */}
          <div
            className="inline-flex self-start p-4 rounded-xl mb-5"
            style={{
              background: tint(diseno.accent, 12),
              color: diseno.accent,
              boxShadow: `0 8px 24px ${tint(diseno.accent, 25)}`,
            }}
          >
            <Icon size={28} />
          </div>

          <h3 className="text-xl font-bold text-white mb-2">{diseno.title}</h3>
          <p className="text-gray-400 leading-relaxed">{diseno.description}</p>

          <div className="mt-6 pt-5 flex items-center justify-between gap-4 border-t border-dark-border">
            <span className="font-semibold" style={{ color: diseno.accent }}>
              {diseno.price}
            </span>

            <motion.a
              href={waLink(diseno.title)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Pedir presupuesto por WhatsApp: ${diseno.title}`}
              className="inline-flex items-center gap-2 min-h-11 px-4 rounded-full bg-green-500 text-white text-sm font-semibold shadow-lg shadow-green-500/20 hover:bg-green-600 transition-colors"
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
            >
              <MessageCircle size={18} />
              Pedir
            </motion.a>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function Disenos3D() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const bgY = useTransform(scrollYProgress, [0, 1], [60, -60])

  return (
    <section id="disenos-3d" ref={sectionRef} className="relative py-28 px-6 overflow-hidden">
      {/* Fondo parallax */}
      <motion.div
        className="absolute top-10 left-0 w-96 h-96 rounded-full blur-[150px]"
        style={{ y: bgY, background: tint('var(--color-neon-green)', 8) }}
      />
      <motion.div
        className="absolute bottom-0 right-0 w-96 h-96 rounded-full blur-[150px]"
        style={{ background: tint('var(--color-neon-purple)', 8) }}
      />

      {/* Línea decorativa superior */}
      <motion.div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-20 bg-gradient-to-b from-transparent via-neon-cyan/40 to-transparent"
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      />

      <div className="max-w-6xl mx-auto">
        {/* Encabezado + centerpiece */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="text-center lg:text-left">
            <RevealText className="inline-flex items-center gap-2 text-neon-cyan text-sm tracking-[0.3em] uppercase mb-4">
              <Sparkles size={16} /> Impresión & Diseño 3D
            </RevealText>
            <RevealText delay={0.15}>
              <h2 className="text-4xl md:text-6xl font-bold text-white leading-[1.05]">
                Del boceto
                <br />
                al <span className="text-neon-green">objeto real</span>
              </h2>
            </RevealText>
            <RevealText delay={0.3}>
              <p className="mt-6 max-w-xl mx-auto lg:mx-0 text-gray-400 text-lg">
                Diseñamos y modelamos en 3D lo que imaginás, listo para imprimir. Elegí un servicio
                y escribinos por WhatsApp para tu presupuesto — sin vueltas.
              </p>
            </RevealText>
          </div>

          <motion.div
            className="h-80 lg:h-96"
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <HoloCube />
          </motion.div>
        </div>

        {/* Catálogo */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {disenos.map((diseno, i) => (
            <DisenoCard key={diseno.title} diseno={diseno} index={i} />
          ))}
        </div>

        {/* CTA general */}
        <div className="mt-16 text-center">
          <motion.a
            href={waLink('un diseño personalizado')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 min-h-11 px-8 py-3 rounded-full bg-green-500 text-white font-semibold shadow-lg shadow-green-500/30 hover:bg-green-600 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <MessageCircle size={20} />
            ¿Tenés otra idea en la cabeza? Contanos
          </motion.a>
        </div>
      </div>
    </section>
  )
}
