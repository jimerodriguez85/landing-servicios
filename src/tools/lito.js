// Convierte una foto en la vista de una litofanía: "apagada" (plástico blanco con relieve)
// y "encendida" (luz cálida desde atrás). Todo se procesa en el dispositivo del cliente.

// Recorta la imagen al formato pedido, con zoom y desplazamiento (-1..1)
function recortar(img, W, H, zoom, ox, oy) {
  const cv = document.createElement('canvas')
  cv.width = W
  cv.height = H
  const ctx = cv.getContext('2d')
  // Sirve para <img> (naturalWidth) y para ImageBitmap (width)
  const iw = img.naturalWidth || img.width
  const ih = img.naturalHeight || img.height
  const scale = Math.max(W / iw, H / ih) * zoom
  const dw = iw * scale
  const dh = ih * scale
  const x = (W - dw) / 2 + ((dw - W) / 2) * ox
  const y = (H - dh) / 2 + ((dh - H) / 2) * oy
  ctx.drawImage(img, x, y, dw, dh)
  return ctx.getImageData(0, 0, W, H)
}

// Luminancia con auto-contraste (estira entre los percentiles 2 y 98)
function luminancia(data) {
  const n = data.width * data.height
  const L = new Float32Array(n)
  const hist = new Uint32Array(256)
  for (let i = 0; i < n; i++) {
    const v = 0.299 * data.data[i * 4] + 0.587 * data.data[i * 4 + 1] + 0.114 * data.data[i * 4 + 2]
    L[i] = v
    hist[v | 0]++
  }
  let acc = 0
  let lo = 0
  let hi = 255
  for (let v = 0; v < 256; v++) {
    acc += hist[v]
    if (acc < n * 0.02) lo = v
    if (acc < n * 0.98) hi = v
  }
  const span = Math.max(hi - lo, 1)
  for (let i = 0; i < n; i++) L[i] = Math.min(Math.max((L[i] - lo) / span, 0), 1)
  return L
}

function aURL(W, H, fill) {
  const cv = document.createElement('canvas')
  cv.width = W
  cv.height = H
  const ctx = cv.getContext('2d')
  const out = ctx.createImageData(W, H)
  fill(out.data)
  ctx.putImageData(out, 0, 0)
  return cv.toDataURL('image/jpeg', 0.88)
}

export function litofania(img, { W, H, zoom = 1, ox = 0, oy = 0 }) {
  const L = luminancia(recortar(img, W, H, zoom, ox, oy))

  // Encendida: de marrón profundo a blanco cálido
  const on = aURL(W, H, (d) => {
    for (let i = 0; i < W * H; i++) {
      const a = L[i]
      d[i * 4] = 40 + 230 * Math.pow(a, 0.8)
      d[i * 4 + 1] = 14 + 205 * Math.pow(a, 1.05)
      d[i * 4 + 2] = 6 + 150 * Math.pow(a, 1.6)
      d[i * 4 + 3] = 255
    }
  })

  // Apagada: plástico claro donde el relieve apenas se adivina (bordes en diagonal)
  const off = aURL(W, H, (d) => {
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const i = y * W + x
        const j = Math.min(y + 1, H - 1) * W + Math.min(x + 1, W - 1)
        const edge = (L[j] - L[i]) * 70
        const relieve = (0.5 - L[i]) * 10 // lo oscuro de la foto es más grueso: un poco más gris
        const capa = y % 4 === 0 ? -6 : 0 // líneas de impresión
        const v = 212 + edge + relieve + capa
        d[i * 4] = v + 3
        d[i * 4 + 1] = v
        d[i * 4 + 2] = v - 7
        d[i * 4 + 3] = 255
      }
    }
  })
  return { on, off }
}

export function cargarImagen(src) {
  return new Promise((res, rej) => {
    const img = new Image()
    img.onload = () => res(img)
    img.onerror = rej
    img.src = src
  })
}

// ---------- Lectura de la foto del cliente ----------
// Acepta cualquier foto del teléfono, aunque el navegador no informe su tipo,
// y convierte las HEIC (iPhone, algunos Samsung) a JPG cuando el navegador no las abre.

export const esHeic = (file) => /hei[cf]/i.test(file.type) || /\.hei[cf]$/i.test(file.name)

function comoDataURL(blob) {
  return new Promise((res, rej) => {
    const r = new FileReader()
    r.onload = () => res(r.result)
    r.onerror = () => rej(r.error)
    r.readAsDataURL(blob)
  })
}

async function decodificar(blob) {
  // 1) Lo más rápido: el navegador decodifica directo (respeta la rotación de la foto)
  if (typeof createImageBitmap === 'function') {
    try {
      return await createImageBitmap(blob, { imageOrientation: 'from-image' })
    } catch {
      try {
        return await createImageBitmap(blob)
      } catch {
        /* probamos el método siguiente */
      }
    }
  }
  // 2) Lo más compatible: como data URL dentro de una imagen
  return cargarImagen(await comoDataURL(blob))
}

export async function leerFoto(file) {
  try {
    return await decodificar(file)
  } catch (err) {
    if (!esHeic(file)) throw err
    // El navegador no abre HEIC: lo convertimos a JPG (el conversor se descarga solo en este caso)
    const { default: heic2any } = await import('heic2any')
    const out = await heic2any({ blob: file, toType: 'image/jpeg', quality: 0.9 })
    return decodificar(Array.isArray(out) ? out[0] : out)
  }
}
