import { useEffect, useRef } from 'react'

// Vista 3D liviana de un STL, dibujada en un canvas 2D: gira sola de ida y vuelta
// y se puede arrastrar. Con modelos muy grandes dibuja una muestra de triángulos.
const MAX_TRIS = 40000

export default function StlViewer({ model }) {
  const ref = useRef(null)

  useEffect(() => {
    const cv = ref.current
    const ctx = cv.getContext('2d')
    const { tris, triangles, center, size } = model
    const step = Math.max(1, Math.ceil(triangles / MAX_TRIS))
    const count = Math.floor(triangles / step)
    // Vértices centrados y normalizados (STL usa Z hacia arriba)
    const scale = 1 / Math.max(...size, 1)
    const pts = new Float32Array(count * 9)
    for (let i = 0; i < count; i++) {
      const src = i * step * 9
      for (let k = 0; k < 9; k += 3) {
        pts[i * 9 + k] = (tris[src + k] - center[0]) * scale
        pts[i * 9 + k + 1] = (tris[src + k + 2] - center[2]) * scale // Z → arriba
        pts[i * 9 + k + 2] = (tris[src + k + 1] - center[1]) * scale
      }
    }
    const order = new Uint32Array(count)
    const depth = new Float32Array(count)
    const proj = new Float32Array(count * 6)
    const shade = new Float32Array(count)

    let yaw = 0.6
    let pitch = 0.45
    let dragging = false
    let lastX = 0
    let lastY = 0
    let auto = true
    let raf
    let t0 = performance.now()

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      cv.width = cv.clientWidth * dpr
      cv.height = cv.clientHeight * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const draw = (now) => {
      const W = cv.clientWidth
      const H = cv.clientHeight
      if (auto) yaw = 0.6 + Math.sin((now - t0) / 2200) * 0.9 // vaivén automático (bumerán)
      const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch)
      const s = Math.min(W, H) * 0.78
      for (let i = 0; i < count; i++) {
        let z = 0
        for (let k = 0; k < 3; k++) {
          const b = i * 9 + k * 3
          const x = pts[b], y = pts[b + 1], zz = pts[b + 2]
          const x1 = x * cy - zz * sy
          const z1 = x * sy + zz * cy
          const y2 = y * cp - z1 * sp
          const z2 = y * sp + z1 * cp
          proj[i * 6 + k * 2] = W / 2 + x1 * s
          proj[i * 6 + k * 2 + 1] = H / 2 - y2 * s
          z += z2
        }
        depth[i] = z
        // Normal en pantalla para la luz
        const ax = proj[i * 6 + 2] - proj[i * 6], ay = proj[i * 6 + 3] - proj[i * 6 + 1]
        const bx = proj[i * 6 + 4] - proj[i * 6], by = proj[i * 6 + 5] - proj[i * 6 + 1]
        const area = ax * by - ay * bx
        shade[i] = area
        order[i] = i
      }
      order.sort((a, b) => depth[a] - depth[b])
      ctx.clearRect(0, 0, W, H)
      for (let j = 0; j < count; j++) {
        const i = order[j]
        if (shade[i] > 0) continue // cara de atrás
        // Luz cálida según la orientación: champagne en caras de frente, vino en bordes
        const b = i * 9
        const ux = pts[b + 3] - pts[b], uy = pts[b + 4] - pts[b + 1], uz = pts[b + 5] - pts[b + 2]
        const vx = pts[b + 6] - pts[b], vy = pts[b + 7] - pts[b + 1], vz = pts[b + 8] - pts[b + 2]
        let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx
        const len = Math.hypot(nx, ny, nz) || 1
        nx /= len; ny /= len; nz /= len
        const lx = 0.4, ly = 0.75, lz = 0.5
        const l = Math.max(0, nx * lx + ny * ly + nz * lz) * 0.75 + 0.25
        const r = Math.round(60 + 156 * l), g = Math.round(22 + 158 * l), bl = Math.round(30 + 108 * l)
        ctx.fillStyle = `rgb(${r},${g},${bl})`
        ctx.beginPath()
        ctx.moveTo(proj[i * 6], proj[i * 6 + 1])
        ctx.lineTo(proj[i * 6 + 2], proj[i * 6 + 3])
        ctx.lineTo(proj[i * 6 + 4], proj[i * 6 + 5])
        ctx.closePath()
        ctx.fill()
        ctx.strokeStyle = ctx.fillStyle
        ctx.lineWidth = 0.5
        ctx.stroke()
      }
      raf = requestAnimationFrame(draw)
    }

    const down = (e) => {
      dragging = true
      auto = false
      lastX = e.clientX
      lastY = e.clientY
      cv.setPointerCapture(e.pointerId)
    }
    const move = (e) => {
      if (!dragging) return
      yaw += (e.clientX - lastX) * 0.01
      pitch = Math.max(-1.3, Math.min(1.3, pitch + (e.clientY - lastY) * 0.01))
      lastX = e.clientX
      lastY = e.clientY
    }
    const up = () => (dragging = false)

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(cv)
    cv.addEventListener('pointerdown', down)
    cv.addEventListener('pointermove', move)
    cv.addEventListener('pointerup', up)
    cv.addEventListener('pointercancel', up)
    raf = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      cv.removeEventListener('pointerdown', down)
      cv.removeEventListener('pointermove', move)
      cv.removeEventListener('pointerup', up)
      cv.removeEventListener('pointercancel', up)
    }
  }, [model])

  return <canvas ref={ref} className="w-full h-full touch-none cursor-grab active:cursor-grabbing" aria-label="Vista 3D de tu pieza. Arrastrá para girarla." role="img" />
}
