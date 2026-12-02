import { useEffect, useRef, useState } from 'react'
import { animate, motion, useMotionValue, useTransform } from 'framer-motion'
import { AlertTriangle, ImagePlus, Lightbulb, LightbulbOff, Loader2, ShieldCheck } from 'lucide-react'
import ToolShell, { Pills } from './ToolShell'
import { cargarImagen, esHeic, leerFoto, litofania } from './lito'
import { LITOFANIAS as L, pesos } from '../config/negocio'
import { waLink } from '../components/lib'
import { WhatsAppIcon } from '../components/ui'

const LADOS = 28

function Vela({ on, off, luz }) {
  return (
    <div className="vela big">
      <div className="cyl-wrap">
        <motion.div className="flame-glow" style={{ opacity: luz }} />
        <div className="cyl">
          <div className="rim" />
          {Array.from({ length: LADOS }, (_, k) => {
            const pos = `${(100 / (LADOS - 1)) * k}% 0`
            const sz = `${LADOS * 100}% 100%`
            return (
              <div
                key={k}
                className="side"
                style={{ transform: `rotateY(${(360 / LADOS) * k}deg) translateZ(var(--r))`, backgroundImage: `url(${off})`, backgroundPosition: pos, backgroundSize: sz }}
              >
                <motion.span style={{ opacity: luz, backgroundImage: `url(${on})`, backgroundPosition: pos, backgroundSize: sz }} />
              </div>
            )
          })}
        </div>
        <div className="plate" />
      </div>
    </div>
  )
}

export default function Litofania() {
  const [img, setImg] = useState(null)
  const [propia, setPropia] = useState(false)
  const [formato, setFormato] = useState('c15')
  const [horizontal, setHorizontal] = useState(false)
  const [zoom, setZoom] = useState(1)
  const [ox, setOx] = useState(0)
  const [oy, setOy] = useState(0)
  const [extras, setExtras] = useState(['luz'])
  const [vista, setVista] = useState(null)
  const [encendida, setEncendida] = useState(true)
  const luz = useMotionValue(1)
  const glow = useTransform(luz, (v) => `0 0 ${20 + v * 90}px ${v * 12}px rgba(255, 170, 90, ${v * 0.45})`)
  const drag = useRef(null)

  const f = L.formatos.find((x) => x.id === formato)
  const esVela = f.tipo === 'vela'
  // Proporción del recorte (la vela es una tira que da la vuelta)
  const ratio = esVela ? f.ancho / f.alto : horizontal ? f.alto / f.ancho : f.ancho / f.alto

  // Foto de ejemplo al entrar
  useEffect(() => {
    cargarImagen('piezas/lito-on.webp').then(setImg)
  }, [])

  // Procesar cada vez que cambia la foto o el encuadre
  useEffect(() => {
    if (!img) return
    const H = esVela ? 360 : 640
    const W = Math.round(H * ratio)
    const id = setTimeout(() => setVista(litofania(img, { W, H, zoom, ox, oy })), 30)
    return () => clearTimeout(id)
  }, [img, ratio, zoom, ox, oy, esVela])

  const [estado, setEstado] = useState('') // '' | 'cargando' | mensaje de error

  const subir = async (e) => {
    const file = e.target.files && e.target.files[0]
    e.target.value = '' // permite volver a elegir la misma foto
    if (!file) return
    setEstado('cargando')
    try {
      const foto = await leerFoto(file)
      setImg(foto)
      setPropia(true)
      setZoom(1)
      setOx(0)
      setOy(0)
      setEstado('')
    } catch {
      setEstado(
        esHeic(file)
          ? 'No pudimos abrir esta foto (formato HEIC). Probá sacándole una captura de pantalla y subí la captura, o mandanos la foto por WhatsApp.'
          : 'No pudimos abrir esta foto. Probá con otra (JPG o PNG) o mandanosla por WhatsApp y te mostramos cómo queda.',
      )
    }
  }

  const prender = (v) => {
    setEncendida(v)
    animate(luz, v ? 1 : 0, { duration: 1.2, ease: [0.4, 0, 0.2, 1] })
  }

  // Arrastrar la vista para encuadrar
  const onDown = (e) => {
    drag.current = { x: e.clientX, y: e.clientY, ox, oy }
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const onMove = (e) => {
    if (!drag.current) return
    const r = e.currentTarget.getBoundingClientRect()
    setOx(Math.max(-1, Math.min(1, drag.current.ox - ((e.clientX - drag.current.x) / r.width) * 2 / zoom)))
    setOy(Math.max(-1, Math.min(1, drag.current.oy - ((e.clientY - drag.current.y) / r.height) * 2 / zoom)))
  }
  const onUp = () => (drag.current = null)

  const extrasDisp = L.extras.filter((x) => !(x.soloCuadro && esVela))
  const elegidos = extrasDisp.filter((x) => extras.includes(x.id))
  const total = f.precio + elegidos.reduce((s, x) => s + x.precio, 0)

  const mensaje = [
    '🕯️ Hola Jime! Quiero una litofanía:',
    '',
    `• Formato: ${f.nombre}${!esVela ? (horizontal ? ' (horizontal)' : ' (vertical)') : ''}`,
    elegidos.length ? `• Extras: ${elegidos.map((x) => x.nombre).join(', ')}` : null,
    `• Estimado web: ${pesos(total)}`,
    '',
    'Te mando la foto por acá. ¡Gracias!',
  ]
    .filter((l) => l !== null)
    .join('\n')

  return (
    <ToolShell
      kicker="Simulador de litofanías"
      title="Mirá tu foto"
      accent="hecha luz."
      intro="Subí una foto y mirá cómo queda tu litofanía, apagada y encendida. Elegí formato, encuadrala y pedila por WhatsApp."
    >
      <div className="tool-grid">
        <div className="lito-col">
          <div className="lito-stage">
            {vista &&
              (esVela ? (
                <Vela on={vista.on} off={vista.off} luz={luz} />
              ) : (
                <motion.div
                  className="frame"
                  style={{ boxShadow: glow, aspectRatio: ratio, width: ratio >= 1 ? 'min(100%, 460px)' : 'auto', height: ratio < 1 ? 'min(64svh, 480px)' : 'auto' }}
                  onPointerDown={onDown}
                  onPointerMove={onMove}
                  onPointerUp={onUp}
                  onPointerCancel={onUp}
                  title="Arrastrá para encuadrar"
                >
                  <img src={vista.off} alt="" draggable="false" />
                  <motion.img src={vista.on} alt="Vista previa de tu litofanía" style={{ opacity: luz }} draggable="false" />
                </motion.div>
              ))}
          </div>
          <div className="lito-controls">
            <button type="button" className={`switch ${encendida ? 'is-on' : ''}`} onClick={() => prender(!encendida)} aria-pressed={encendida}>
              {encendida ? <Lightbulb size={18} /> : <LightbulbOff size={18} />}
              {encendida ? 'Luz encendida' : 'Luz apagada'}
            </button>
            <label className={`btn-hi cursor-pointer ${estado === 'cargando' ? 'opacity-70 pointer-events-none' : ''}`}>
              {estado === 'cargando' ? <Loader2 size={18} className="animate-spin" /> : <ImagePlus size={18} />}
              {estado === 'cargando' ? 'Preparando tu foto…' : propia ? 'Cambiar foto' : 'Subir tu foto'}
              <input type="file" accept="image/*,.heic,.heif" className="sr-only" onChange={subir} />
            </label>
          </div>
          {estado && estado !== 'cargando' && (
            <p className="tool-error" role="alert">
              <AlertTriangle size={16} className="shrink-0 mt-0.5" /> {estado}
            </p>
          )}
          <p className="privacy">
            <ShieldCheck size={15} /> Tu foto no se sube a ningún lado: se procesa en tu dispositivo.
          </p>
        </div>

        <div className="tool-panel">
          <Pills label="Formato" options={L.formatos} value={formato} onChange={setFormato} />
          {!esVela && (
            <Pills
              label="Orientación"
              options={[
                { id: 'v', nombre: 'Vertical' },
                { id: 'h', nombre: 'Horizontal' },
              ]}
              value={horizontal ? 'h' : 'v'}
              onChange={(v) => setHorizontal(v === 'h')}
            />
          )}
          <div className="tool-field">
            <label htmlFor="zoom">Acercar</label>
            <input id="zoom" type="range" min="1" max="3" step="0.01" value={zoom} onChange={(e) => setZoom(+e.target.value)} className="range" />
            {!esVela && <p className="hint">Arrastrá la imagen para encuadrarla.</p>}
            {esVela && (
              <>
                <label htmlFor="posx" className="mt-3">Mover</label>
                <input id="posx" type="range" min="-1" max="1" step="0.01" value={ox} onChange={(e) => setOx(+e.target.value)} className="range" />
              </>
            )}
          </div>
          {extrasDisp.length > 0 && (
            <fieldset className="tool-field">
              <legend>Extras</legend>
              <div className="flex flex-wrap gap-2">
                {extrasDisp.map((x) => (
                  <button
                    key={x.id}
                    type="button"
                    className="pill"
                    aria-pressed={extras.includes(x.id)}
                    onClick={() => setExtras((e) => (e.includes(x.id) ? e.filter((y) => y !== x.id) : [...e, x.id]))}
                  >
                    {x.nombre} · {pesos(x.precio)}
                  </button>
                ))}
              </div>
            </fieldset>
          )}
          <div className="result" aria-live="polite">
            <p className="total">
              <span>Total estimado</span>
              {pesos(total)}
            </p>
            <a className="btn-hi w-full" href={waLink(mensaje)} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon className="w-[18px] h-[18px]" /> Pedir por WhatsApp
            </a>
            <p className="fineprint">Después de escribirnos, mandanos la foto por WhatsApp en la mejor calidad que tengas.</p>
          </div>
        </div>
      </div>
    </ToolShell>
  )
}
