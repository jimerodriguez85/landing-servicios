// Graba la página cuadro por cuadro con un reloj controlado (30 fps exactos).
// Uso: node scripts/video/grabar.cjs <carpeta-salida> <vertical|horizontal> [segundosDePrueba]
// Necesita la página corriendo en http://localhost:4173 (npm run build && npm run preview).
// Ver scripts/video/README.md
const { chromium } = require('playwright')
const fs = require('fs')

const OUT = process.argv[2]
const MODE = process.argv[3] || 'vertical'
const LIMIT = process.argv[4] ? Number(process.argv[4]) : Infinity
const FPS = 30
const DT = 1000 / FPS

// Reloj falso: requestAnimationFrame, performance.now y las animaciones CSS/WAAPI
// avanzan solo cuando llamamos a __step(dt).
const CLOCK = `
(() => {
  let t = 0, nextId = 1
  let q = new Map()
  window.requestAnimationFrame = (cb) => { const id = nextId++; q.set(id, cb); return id }
  window.cancelAnimationFrame = (id) => q.delete(id)
  performance.now = () => t
  const base = Date.now()
  Date.now = () => base + t
  window.__step = (dt) => {
    t += dt
    const run = q; q = new Map()
    run.forEach((cb) => { try { cb(t) } catch (e) { console.error(e) } })
    for (const a of document.getAnimations()) {
      if (a.__fs === undefined) { a.__fs = t - (a.currentTime || 0); a.pause() }
      a.currentTime = Math.max(0, t - a.__fs)
    }
  }
})()
`

const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2)

// Guion: tramos con duración (s) y posición en la película (escena continua f)
// tipo 'move' = viaja de una posición a otra; 'hold' = deriva lenta mientras se ve.
const SHOTS = [
  { type: 'hold', d: 4.8, from: 0, to: 0 }, // apertura (animación de entrada)
  { type: 'move', d: 1.6, from: 0, to: 1.45 },
  { type: 'hold', d: 2.0, from: 1.45, to: 1.6 }, // revelación
  { type: 'move', d: 1.8, from: 1.6, to: 2.45 },
  { type: 'hold', d: 1.8, from: 2.45, to: 2.58 }, // partículas
  { type: 'move', d: 1.4, from: 2.58, to: 3.45 },
  { type: 'hold', d: 1.6, from: 3.45, to: 3.6 }, // software
  { type: 'move', d: 2.0, from: 3.6, to: 4.6 },
  { type: 'hold', d: 1.6, from: 4.6, to: 4.72 }, // impresión 3D
  // galería: cada pieza se detiene a girar y la siguiente entra deslizándose
  { type: 'move', d: 1.4, from: 4.72, to: 5.05 },
  { type: 'hold', d: 1.5, from: 5.05, to: 5.07 },
  { type: 'move', d: 1.0, from: 5.07, to: 5.25 },
  { type: 'hold', d: 1.5, from: 5.25, to: 5.27 },
  { type: 'move', d: 1.0, from: 5.27, to: 5.45 },
  { type: 'hold', d: 1.5, from: 5.45, to: 5.47 },
  { type: 'move', d: 1.0, from: 5.47, to: 5.65 },
  { type: 'hold', d: 1.5, from: 5.65, to: 5.67 },
  // litofanías: se enciende el cuadro y después la vela
  { type: 'move', d: 1.6, from: 5.67, to: 6.02 },
  { type: 'move', d: 1.8, from: 6.02, to: 6.3 },
  { type: 'move', d: 1.6, from: 6.3, to: 6.55 },
  { type: 'hold', d: 2.0, from: 6.55, to: 6.62 },
  { type: 'move', d: 3.4, from: 6.62, to: 7.7 }, // proyectos volando
  { type: 'hold', d: 1.2, from: 7.7, to: 7.76 },
  { type: 'move', d: 1.6, from: 7.76, to: 8 },
  { type: 'hold', d: 2.4, from: 8, to: 8 }, // cierre
  { type: 'end', d: 3.6 }, // placa final
]

;(async () => {
  fs.mkdirSync(OUT, { recursive: true })
  const b = await chromium.launch()
  const vertical = MODE === 'vertical'
  const ctx = await b.newContext(
    vertical
      ? { viewport: { width: 540, height: 960 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }
      : { viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1.5 },
  )
  await ctx.addInitScript(CLOCK)
  const p = await ctx.newPage()
  p.on('pageerror', (e) => console.log('ERROR', e.message))
  await p.goto('http://localhost:4173', { waitUntil: 'load' })
  await p.evaluate(() => document.fonts.ready)
  // Fotos de la galería listas antes de filmar
  await p.evaluate(() => Promise.all([...document.images].map((im) => { im.loading = 'eager'; return im.decode().catch(() => {}) })))
  // Video limpio: sin botones que no se pueden tocar en un video
  await p.addStyleTag({
    content: `.next-btn, header a[href*="wa.me"] { display: none !important; }
      .endcard { position: fixed; inset: 0; z-index: 90; display: grid; place-items: center; text-align: center; background: radial-gradient(ellipse at 50% 40%, #1b0c10, #0b0708 70%); opacity: 0; }
      .endcard .n { font-family: 'Instrument Serif', Georgia, serif; font-size: ${vertical ? 56 : 72}px; color: #efe7e1; line-height: 1; }
      .endcard .k { margin-top: 14px; font: 400 ${vertical ? 13 : 14}px Inter, sans-serif; letter-spacing: .32em; text-transform: uppercase; color: rgba(239,231,225,.64); }
      .endcard .l { margin: 34px auto 30px; width: 60px; height: 1px; background: #d8b48a; }
      .endcard .w { font: 300 ${vertical ? 26 : 30}px Inter, sans-serif; letter-spacing: -.02em; color: #d8b48a; }
      .endcard .p { margin-top: 12px; font: 300 ${vertical ? 18 : 20}px Inter, sans-serif; color: #efe7e1; }
      .endcard .c { width: ${vertical ? 120 : 130}px; margin: 0 auto 34px; }`,
  })
  // Placa final: logo, web y WhatsApp
  await p.evaluate(() => {
    const crystal = document.querySelector('.s1 .vis svg').outerHTML
    const d = document.createElement('div')
    d.className = 'endcard'
    d.innerHTML = `<div><div class="c">${crystal}</div><div class="n">El Trébol Rojo</div><div class="k">Software · Diseño 3D · Patagonia</div><div class="l"></div><div class="w">eltrebolrojo.com.ar</div><div class="p">WhatsApp +54 297 473-4586</div></div>`
    document.body.appendChild(d)
  })

  // Posición de scroll para una escena continua f
  const tops = await p.evaluate(() => [...document.querySelectorAll('[data-scene]')].map((e) => e.getBoundingClientRect().top + scrollY))
  const yAt = (f) => {
    const i = Math.min(Math.floor(f), tops.length - 1)
    const span = i < tops.length - 1 ? tops[i + 1] - tops[i] : 0
    return tops[i] + (f - i) * span
  }

  let frame = 0
  let endStart = null
  const total = SHOTS.reduce((s, x) => s + x.d, 0)
  for (const shot of SHOTS) {
    const n = Math.round(shot.d * FPS)
    for (let k = 0; k < n; k++) {
      if (frame / FPS >= LIMIT) break
      const u = n > 1 ? k / (n - 1) : 1
      if (shot.type === 'end') {
        if (endStart === null) endStart = frame
        const o = Math.min((frame - endStart) / (0.9 * FPS), 1)
        await p.evaluate((o) => (document.querySelector('.endcard').style.opacity = String(o)), ease(o))
      } else {
        const f = shot.from + (shot.to - shot.from) * (shot.type === 'move' ? ease(u) : u)
        await p.evaluate((y) => {
          window.scrollTo(0, y)
          window.dispatchEvent(new Event('scroll'))
        }, yAt(f))
      }
      await p.evaluate((dt) => window.__step(dt), DT)
      const shotImg = await p.screenshot({ type: 'jpeg', quality: 92 })
      fs.writeFileSync(`${OUT}/f${String(frame).padStart(4, '0')}.jpg`, shotImg)
      frame++
    }
  }
  console.log(`${MODE}: ${frame} cuadros (${(frame / FPS).toFixed(1)} s de ${total.toFixed(1)} s)`)
  await b.close()
})()
