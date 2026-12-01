import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useTransform } from 'framer-motion'
import { CalendarDays, Calculator, ImagePlus } from 'lucide-react'
import Crystal from './Crystal'
import { WhatsAppIcon } from './ui'
import { SCENES, waLink } from './lib'
import { onSceneChange, sceneMV } from './sceneScroll'

const LAST = SCENES.length - 1
const clamp01 = (v) => Math.min(Math.max(v, 0), 1)

/* ------------------------------------------------------------------
   Cada escena se muestra según `sceneMV` (posición continua del scroll):
   la escena i está entera entre i e i+0.8, y se funde con la siguiente
   entre i+0.8 e i+1. Todo depende del scroll: al subir, se rebobina.
------------------------------------------------------------------- */

// Valor que va de `from` a `to` mientras el scroll recorre [i+a, i+b]
function useRange(i, a, b, from, to) {
  return useTransform(sceneMV, [i + a, i + b], [from, to], { clamp: true })
}

function Scene({ i, className, children, active }) {
  const inS = i === 0 ? [0, 0.8, 1] : i === LAST ? [i - 0.2, i] : [i - 0.2, i, i + 0.8, i + 1]
  const opacity = useTransform(sceneMV, inS, i === 0 ? [1, 1, 0] : i === LAST ? [0, 1] : [0, 1, 1, 0])
  const scale = useTransform(sceneMV, inS, i === 0 ? [1, 1, 0.94] : i === LAST ? [1.06, 1] : [1.06, 1, 1, 0.94])
  // Las escenas lejanas se apagan del todo: no se dibujan ni consumen memoria (clave en celulares)
  const display = useTransform(sceneMV, (f) => (f > i - 0.25 && (i === LAST || f < i + 1.02) ? 'block' : 'none'))
  return (
    <motion.section
      className={`sc ${className}`}
      style={{ opacity, scale, display }}
      inert={!active}
      aria-hidden={!active}
      aria-label={SCENES[i]}
    >
      {children}
    </motion.section>
  )
}

// Título que sube y se enfoca al entrar la escena
function Title({ i, children, className = 'h', as = 'h2', delay = 0 }) {
  const y = useRange(i, -0.22 + delay, 0.05 + delay, 50, 0)
  const opacity = useRange(i, -0.22 + delay, 0.05 + delay, 0, 1)
  const Tag = motion[as]
  return (
    <Tag className={className} style={{ y, opacity }}>
      {children}
    </Tag>
  )
}

/* ---------------- 1 · Apertura ---------------- */
function Apertura({ active }) {
  const ease = [0.16, 1, 0.3, 1]
  return (
    <Scene i={0} className="s1" active={active}>
      <motion.div className="beam" initial={{ scaleX: 0, opacity: 0 }} animate={{ scaleX: [0, 1, 1], opacity: [0, 1, 0] }} transition={{ duration: 2.2, delay: 0.6, times: [0, 0.5, 1] }} />
      <motion.div className="vis" initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 2, delay: 1.1, ease }}>
        <div className="float w-full h-full">
          <Crystal />
        </div>
      </motion.div>
      <div className="word">
        <motion.h1 className="serif text-ink" style={{ fontSize: 'clamp(30px, 4vw, 60px)' }} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.6, delay: 1.6, ease }}>
          El Trébol Rojo
        </motion.h1>
        <motion.p className="kicker mt-4" initial={{ opacity: 0, letterSpacing: '1em' }} animate={{ opacity: 1, letterSpacing: '0.32em' }} transition={{ duration: 2.4, delay: 2, ease }}>
          Estudio digital · Patagonia
        </motion.p>
      </div>
      <motion.div className="hint" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.2, duration: 1 }}>
        <i />
        <span className="kicker">Deslizá</span>
      </motion.div>
    </Scene>
  )
}

/* ---------------- 2 · Revelación ---------------- */
function Revelacion({ active }) {
  // El trébol gira de un lado al otro con el scroll (y vuelve al subir)
  const rotateY = useRange(1, -0.2, 1, -50, 50)
  const rotateX = useRange(1, -0.2, 1, 10, -6)
  return (
    <Scene i={1} className="s2" active={active}>
      <div className="spot" />
      <div className="floor" />
      <div className="refl">
        <Crystal sheen={false} />
      </div>
      <motion.div className="vis" style={{ rotateY, rotateX }}>
        <Crystal />
      </motion.div>
      <div className="txt">
        <Title i={1}>
          Hacemos tu idea <em>realidad.</em>
        </Title>
        <Title i={1} as="p" className="sub" delay={0.08}>
          Estudio de desarrollo de software y diseño 3D en Las Heras, Santa Cruz.
        </Title>
      </div>
    </Scene>
  )
}

/* ---------------- 3 · Partículas que forman palabras ---------------- */
function Particulas({ active }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    const cv = ref.current
    const ctx = cv.getContext('2d')
    let parts = []
    let raf
    let W = 0
    let H = 0

    const build = () => {
      W = cv.clientWidth
      H = cv.clientHeight
      if (!W || !H) return // escena apagada: se arma cuando vuelva a verse
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      cv.width = W * dpr
      cv.height = H * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const off = document.createElement('canvas')
      off.width = W
      off.height = H
      const o = off.getContext('2d')
      o.fillStyle = '#fff'
      o.textAlign = 'center'
      o.textBaseline = 'middle'
      const size = Math.round(Math.min(W * (W < 768 ? 0.13 : 0.085), H * 0.17))
      o.font = `300 ${size}px Inter, sans-serif`
      if (W < 768) {
        o.fillText('Webs · Apps', W / 2, H * 0.36)
        o.fillText('· 3D ·', W / 2, H * 0.36 + size * 1.1)
      } else {
        o.fillText('Webs · Apps · 3D', W / 2, H * 0.42)
      }
      const d = o.getImageData(0, 0, W, H).data
      const gap = W < 768 ? 3 : 4
      let s = 99
      const r = () => (s = (s * 16807) % 2147483647) / 2147483647
      parts = []
      for (let y = 0; y < H; y += gap)
        for (let x = 0; x < W; x += gap)
          if (d[(y * W + x) * 4 + 3] > 128) parts.push({ tx: x, ty: y, x: r() * W, y: r() * H, sz: 1.4 + r() * 1.4, ph: r() * 6.28, gold: r() < 0.7 })
    }

    let wasNear = true
    const draw = (now) => {
      const f = sceneMV.get()
      const near = Math.abs(f - 2) < 1.1
      if (near && !wasNear && cv.clientWidth !== W) build()
      wasNear = near
      if (near) {
        // Se juntan mientras la escena entra y se mantienen armadas; al subir, se dispersan
        const p = clamp01((f - 1.6) / 0.75)
        const e = 1 - Math.pow(1 - p, 3)
        ctx.clearRect(0, 0, W, H)
        for (const q of parts) {
          const j = reduce ? 0 : Math.sin(now / 700 + q.ph) * 0.8
          ctx.globalAlpha = 0.4 + 0.6 * e
          ctx.fillStyle = q.gold ? '#d8b48a' : '#b0475a'
          ctx.fillRect(q.x + (q.tx - q.x) * e + j, q.y + (q.ty - q.y) * e + j * 0.5, q.sz, q.sz)
        }
        ctx.globalAlpha = 1
      }
      raf = requestAnimationFrame(draw)
    }

    build()
    raf = requestAnimationFrame(draw)
    const ro = new ResizeObserver(build)
    ro.observe(cv)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
    }
  }, [reduce])

  return (
    <Scene i={2} className="s3" active={active}>
      <canvas ref={ref} aria-hidden="true" />
      <h2 className="sr-only">Webs, apps y diseño 3D</h2>
      <div className="txt">
        <Title i={2} as="p" className="sub" delay={0.2}>
          Diseño web, apps móviles, automatización e impresión 3D. Todo en un mismo lugar.
        </Title>
      </div>
    </Scene>
  )
}

/* ---------------- 4 · Software ---------------- */
// Largos de las líneas de "código", calculados una sola vez
function codeLines(seed) {
  let s = seed
  return Array.from({ length: 34 }, () => {
    s = (s * 16807) % 2147483647
    return 30 + (s % 65)
  })
}
const CODE = [7, 20, 33].map(codeLines)

function CodeLines({ lines }) {
  return (
    <div className="code">
      {lines.map((w, k) => (
        <span key={k} style={{ width: `${w}%` }} />
      ))}
    </div>
  )
}

function Software({ active }) {
  const rotateY = useTransform(sceneMV, [2.75, 3.3, 4], [-62, -28, -16], { clamp: true })
  const rotateX = useTransform(sceneMV, [2.75, 4], [14, 4], { clamp: true })
  const x = useTransform(sceneMV, [2.75, 3.3], ['25%', '0%'], { clamp: true })
  return (
    <Scene i={3} className="s4" active={active}>
      <motion.div className="wall" style={{ rotateY, rotateX, x }}>
        {CODE.map((lines, k) => (
          <div className="win" key={k}>
            <CodeLines lines={lines} />
          </div>
        ))}
      </motion.div>
      <div className="txt">
        <Title i={3}>
          Software <em>a tu medida.</em>
        </Title>
        <Title i={3} as="p" className="sub" delay={0.08}>
          Sistemas, automatizaciones y apps pensados exactamente para tu negocio.
        </Title>
      </div>
    </Scene>
  )
}

/* ---------------- 5 · Impresión 3D ---------------- */
const PIEZAS = ['Figuras', 'Llaveros', 'Lámparas', 'Litofanías', 'Carteles', 'Prótesis', 'Lo que imagines']

function Impresion({ active }) {
  // Capa por capa: el avance se divide en 30 escalones
  const q = useTransform(sceneMV, (f) => Math.round(clamp01((f - 3.85) / 0.65) * 30) / 30)
  const clipPath = useTransform(q, (v) => `inset(${(1 - v) * 100}% 0 0 0)`)
  const top = useTransform(q, (v) => `${(1 - v) * 100}%`)
  const nozzleOpacity = useTransform(q, [0, 0.02, 0.97, 1], [0, 1, 1, 0])
  return (
    <Scene i={4} className="s5" active={active}>
      <div className="vis">
        <motion.div className="absolute inset-0" style={{ clipPath }}>
          <Crystal />
          <div className="layers" />
        </motion.div>
        <motion.div className="nozzle" style={{ top, opacity: nozzleOpacity }}>
          <span className="head" />
        </motion.div>
      </div>
      <div className="txt">
        <Title i={4}>
          Objetos que <em>no existían.</em>
        </Title>
        <Title i={4} as="div" className="chips" delay={0.08}>
          {PIEZAS.map((p) => (
            <span key={p}>{p}</span>
          ))}
        </Title>
        <Title i={4} as="div" className="mt-8 flex flex-wrap gap-3" delay={0.14}>
          <a className="btn-hi" href="#/cotizar">
            <Calculator size={18} /> Cotizá al instante
          </a>
          <a
            className="btn-ghost"
            href={waLink('Hola Jime! Quiero cotizar una pieza 3D 🍀')}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon className="w-[18px] h-[18px]" /> Consultar
          </a>
        </Title>
      </div>
    </Scene>
  )
}

/* ---------------- 6 · Galería de piezas reales ---------------- */
// Fotos de piezas impresas por el estudio (recortadas, en /public/piezas).
// `w` limita el tamaño en pantalla según la resolución de cada foto.
const PIEZAS_REALES = [
  { src: 'piezas/abaco.webp', n: 'Ábaco arcoíris', l: 'Para aprender a contar con colores que no se olvidan.', w: 1 },
  { src: 'piezas/funda.webp', n: 'Funda de celular', l: 'Textura facetada, hecha a la medida de tu modelo.', w: 1 },
  { src: 'piezas/clasificador.webp', n: 'Clasificador de colores', l: 'Juego didáctico para ordenar, encajar y aprender.', w: 0.62 },
  { src: 'piezas/pesas.webp', n: 'Encastre de cilindros', l: 'Material didáctico de precisión, pieza por pieza.', w: 0.72 },
]
const G0 = 5.05 // posición del primer objeto en la película
const GSTEP = 0.2 // distancia entre objetos

function Pieza({ p, k }) {
  const c = G0 + k * GSTEP
  // `o` = cuánto se alejó este objeto del centro (0 = en el centro, ±1 = un lugar al costado)
  const o = useTransform(sceneMV, (f) => Math.max(-2, Math.min(2, (f - c) / GSTEP)))
  const x = useTransform(o, (v) => `${-v * 62}vw`)
  const z = useTransform(o, (v) => -Math.abs(v) * 260)
  const rotateY = useTransform(o, (v) => v * -38)
  const opacity = useTransform(o, (v) => Math.max(0, 1 - Math.abs(v) * 0.85))
  const capOpacity = useTransform(o, (v) => Math.max(0, 1 - Math.abs(v) * 3))
  const capY = useTransform(o, (v) => v * -30)
  return (
    <>
      <motion.div className="pieza" style={{ x, z, rotateY, opacity }}>
        <div className="glow" />
        <div className="sombra" />
        <div className="giro">
          <img src={p.src} alt={p.n} style={{ maxWidth: `${p.w * 100}%`, maxHeight: `${p.w * 100}%` }} loading="lazy" decoding="async" />
        </div>
      </motion.div>
      <motion.div className="cap" style={{ opacity: capOpacity, y: capY }}>
        <p className="serif">{p.n}</p>
        <span>{p.l}</span>
      </motion.div>
    </>
  )
}

function Galeria({ active }) {
  return (
    <Scene i={5} className="s-gal" active={active}>
      <div className="head-gal">
        <Title i={5} as="p" className="kicker">
          Galería
        </Title>
        <Title i={5} className="h">
          Piezas reales, <em>impresas por nosotros.</em>
        </Title>
      </div>
      <div className="stagegal">
        {PIEZAS_REALES.map((p, k) => (
          <Pieza key={p.src} p={p} k={k} />
        ))}
      </div>
    </Scene>
  )
}

/* ---------------- 7 · Litofanías ---------------- */
// Imágenes de ejemplo (paisaje patagónico generado). Reemplazar por fotos reales de litofanías.
const VELA_LADOS = 28

function Litofanias({ active }) {
  // La luz del cuadro y la de la vela se encienden con el scroll (y se apagan al subir)
  const panelOn = useRange(6, 0.02, 0.3, 0, 1)
  const velaOn = useRange(6, 0.25, 0.5, 0, 1)
  const panelGlow = useTransform(panelOn, (v) => `0 0 ${20 + v * 90}px ${v * 12}px rgba(255, 170, 90, ${v * 0.45})`)
  return (
    <Scene i={6} className="s-lito" active={active}>
      <div className="txt">
        <Title i={6} as="p" className="kicker">
          Litofanías
        </Title>
        <Title i={6} className="h mt-3">
          Tu foto, <em>hecha luz.</em>
        </Title>
        <Title i={6} as="p" className="sub" delay={0.06}>
          Fotos personales impresas en 3D que se revelan al encender la luz. En cuadros o en velas, para regalar o
          para tener siempre cerca.
        </Title>
        <Title i={6} as="div" className="mt-8" delay={0.12}>
          <a className="btn-hi" href="#/litofania">
            <ImagePlus size={18} /> Probá con tu foto
          </a>
        </Title>
      </div>

      <div className="lito-vis">
        {/* Cuadro con luz */}
        <figure className="panel">
          <motion.div className="frame" style={{ boxShadow: panelGlow }}>
            <img src="piezas/lito-off.webp" alt="" />
            <motion.img src="piezas/lito-on.webp" alt="Litofanía de ejemplo: paisaje patagónico iluminado" style={{ opacity: panelOn }} />
          </motion.div>
          <figcaption>Cuadro con luz</figcaption>
        </figure>

        {/* Vela: cilindro de litofanía que gira, con luz titilando adentro */}
        <figure className="vela">
          <div className="cyl-wrap">
            <motion.div className="flame-glow" style={{ opacity: velaOn }} />
            <div className="cyl">
              <div className="rim" />
              {Array.from({ length: VELA_LADOS }, (_, k) => (
                <div
                  key={k}
                  className="side"
                  style={{
                    transform: `rotateY(${(360 / VELA_LADOS) * k}deg) translateZ(var(--r))`,
                    backgroundImage: 'url(piezas/vela-off.webp)',
                    backgroundPosition: `${(100 / (VELA_LADOS - 1)) * k}% 0`,
                    backgroundSize: `${VELA_LADOS * 100}% 100%`,
                  }}
                >
                  <motion.span style={{ opacity: velaOn, backgroundImage: 'url(piezas/vela-on.webp)', backgroundPosition: `${(100 / (VELA_LADOS - 1)) * k}% 0`, backgroundSize: `${VELA_LADOS * 100}% 100%` }} />
                </div>
              ))}
            </div>
            <div className="plate" />
          </div>
          <figcaption>Vela con litofanía</figcaption>
        </figure>
      </div>
      <p className="lito-note">Imagen de ejemplo · Hacemos la tuya con la foto que elijas</p>
    </Scene>
  )
}

/* ---------------- 8 · Proyectos que vuelan ---------------- */
const PROYECTOS = [
  { n: 'Gestión de Alquileres', l: 'Propiedades, contratos, pagos y avisos por WhatsApp.', t: 'SvelteKit · Prisma · SQLite' },
  { n: 'ClipWise', l: 'Editor de video con IA: corta silencios y genera subtítulos.', t: 'React · Electron · Python' },
  { n: 'CuidarT', l: 'Turnos, medicamentos y recordatorios de salud.', t: 'React · Node.js · SQLite' },
]

function Fly({ p, k }) {
  const last = k === PROYECTOS.length - 1
  const a = 6.8 + k * 0.28
  const m = a + 0.25
  const b = m + 0.22
  const z = useTransform(sceneMV, last ? [a, m] : [a, m, b], last ? [-900, 0] : [-900, -30, 600], { clamp: true })
  const rotateY = useTransform(sceneMV, last ? [a, m] : [a, m, b], last ? [22, 0] : [22, 0, -12], { clamp: true })
  const opacity = useTransform(sceneMV, last ? [a, a + 0.08] : [a, a + 0.08, b - 0.06, b], last ? [0, 1] : [0, 1, 1, 0], { clamp: true })
  return (
    <motion.article className="fly" style={{ z, rotateY, opacity }}>
      <span className="big" aria-hidden="true">
        {p.n.charAt(0)}
      </span>
      <b>{p.n}</b>
      <small>{p.l}</small>
      <small className="tech">{p.t}</small>
    </motion.article>
  )
}

function Proyectos({ active }) {
  return (
    <Scene i={7} className="s6" active={active}>
      <div className="head6">
        <Title i={7}>
          Ideas que <em>ya funcionan.</em>
        </Title>
      </div>
      {PROYECTOS.map((p, k) => (
        <Fly key={p.n} p={p} k={k} />
      ))}
    </Scene>
  )
}

/* ---------------- 9 · Cierre ---------------- */
function Cierre({ active }) {
  return (
    <Scene i={8} className="s7" active={active}>
      <div className="ring" />
      <div className="ring" />
      <div className="ring" />
      <div className="vis">
        <Crystal />
      </div>
      <div className="txt">
        <Title i={8}>
          ¿Tenés una idea? <em>Hagámosla realidad.</em>
        </Title>
        <Title i={8} as="div" className="actions" delay={0.06}>
          <a className="btn-hi" href={waLink('Hola Jime! Vengo de tu web y tengo una idea 🍀')} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon className="w-[18px] h-[18px]" /> Escribinos por WhatsApp
          </a>
          <a className="btn-ghost" href="https://cal.com/jimena-rodriguez-ikdtyd" target="_blank" rel="noopener noreferrer">
            <CalendarDays size={18} /> Agendar una reunión
          </a>
        </Title>
        <Title i={8} as="p" className="fine" delay={0.1}>
          Respondemos en menos de 24 hs · Las Heras, Santa Cruz · Envíos a toda la Patagonia
        </Title>
        <Title i={8} as="nav" className="tools-links" delay={0.12}>
          <a href="#/cotizar">Cotizador 3D</a>
          <a href="#/litofania">Simulador de litofanías</a>
          <a href="#/pedido">Seguí tu pedido</a>
        </Title>
      </div>
    </Scene>
  )
}

/* ---------------- Escenario ---------------- */
export default function Film() {
  const [active, setActive] = useState(0)
  useEffect(() => onSceneChange(setActive), [])
  const list = [Apertura, Revelacion, Particulas, Software, Impresion, Galeria, Litofanias, Proyectos, Cierre]
  return (
    <div className="film">
      {list.map((S, i) => (
        <S key={i} active={active === i} />
      ))}
    </div>
  )
}
