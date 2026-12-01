// Seguimiento del scroll compartido entre la escena 3D y la interfaz.
// `state.scene` es un número continuo: 0 = primera escena, 1.5 = a mitad de camino
// entre la segunda y la tercera, etc. Como depende solo del scroll, al volver hacia
// arriba todo se "rebobina" (efecto bumerán).

import { motionValue } from 'framer-motion'

export const sceneState = { scene: 0, count: 1 }
// Mismo valor como MotionValue, para animar la interfaz sin re-renderizar
export const sceneMV = motionValue(0)

const listeners = new Set()
let tops = []
let lastIndex = -1

function measure() {
  const els = [...document.querySelectorAll('[data-scene]')]
  tops = els.map((el) => el.getBoundingClientRect().top + window.scrollY)
  sceneState.count = els.length
}

function update() {
  if (!tops.length) measure()
  const y = window.scrollY
  let f = 0
  for (let i = 0; i < tops.length; i++) {
    const start = tops[i]
    const end = i < tops.length - 1 ? tops[i + 1] : start + 1
    if (y >= start) f = i + Math.min((y - start) / Math.max(end - start, 1), 1)
  }
  if (tops.length && y >= tops[tops.length - 1]) f = tops.length - 1
  sceneState.scene = f
  sceneMV.set(f)
  // La escena activa cambia cuando empieza el fundido hacia la siguiente (80 %)
  const idx = Math.min(Math.floor(f + 0.2), tops.length - 1)
  if (idx !== lastIndex) {
    lastIndex = idx
    listeners.forEach((fn) => fn(idx))
  }
}

let started = false
export function startSceneScroll() {
  if (started) return
  started = true
  const remeasure = () => {
    measure()
    update()
  }
  window.addEventListener('scroll', update, { passive: true })
  window.addEventListener('resize', remeasure)
  // Las fuentes y el layout pueden cambiar las alturas después de la carga
  window.addEventListener('load', remeasure)
  new ResizeObserver(remeasure).observe(document.body)
  remeasure()
}

export function onSceneChange(fn) {
  listeners.add(fn)
  if (lastIndex >= 0) fn(lastIndex)
  return () => listeners.delete(fn)
}

// Punto de cada escena en el que ya terminó de armarse (fracción de su tramo):
// así las partículas, la impresión 3D, los proyectos y los textos se ven completos.
const STOPS = [0, 0.45, 0.45, 0.45, 0.6, 0.05, 0.6, 0.72, 0]

export function goToScene(i) {
  const els = document.querySelectorAll('[data-scene]')
  const el = els[i]
  if (!el) return
  const top = el.getBoundingClientRect().top + window.scrollY
  const next = els[i + 1]
  const span = next ? next.getBoundingClientRect().top + window.scrollY - top : 0
  window.scrollTo({ top: top + span * (STOPS[i] ?? 0.45), behavior: 'smooth' })
}
