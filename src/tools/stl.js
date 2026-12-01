// Lectura de archivos STL (binario o de texto) en el navegador.
// Devuelve los triángulos, el volumen (cm³) y las medidas (mm). El archivo no se sube a ningún lado.

export function parseSTL(buffer) {
  const view = new DataView(buffer)
  const isBinary = (() => {
    if (buffer.byteLength < 84) return false
    const n = view.getUint32(80, true)
    if (84 + n * 50 === buffer.byteLength) return true
    // Algunos binarios empiezan con "solid": verificamos por tamaño y, si no, por texto
    const head = new TextDecoder().decode(new Uint8Array(buffer, 0, Math.min(256, buffer.byteLength)))
    return !/^\s*solid[\s\S]*facet/.test(head)
  })()
  return isBinary ? parseBinary(view) : parseAscii(new TextDecoder().decode(buffer))
}

function parseBinary(view) {
  const n = view.getUint32(80, true)
  const tris = new Float32Array(n * 9)
  for (let i = 0; i < n; i++) {
    const o = 84 + i * 50 + 12 // saltear la normal
    for (let k = 0; k < 9; k++) tris[i * 9 + k] = view.getFloat32(o + k * 4, true)
  }
  return analyze(tris)
}

function parseAscii(text) {
  const nums = []
  const re = /vertex\s+([-+\d.eE]+)\s+([-+\d.eE]+)\s+([-+\d.eE]+)/g
  let m
  while ((m = re.exec(text))) nums.push(+m[1], +m[2], +m[3])
  return analyze(new Float32Array(nums))
}

function analyze(tris) {
  const n = tris.length / 9
  if (!n) throw new Error('El archivo no tiene triángulos.')
  let vol = 0
  const min = [Infinity, Infinity, Infinity]
  const max = [-Infinity, -Infinity, -Infinity]
  for (let i = 0; i < n; i++) {
    const b = i * 9
    const ax = tris[b], ay = tris[b + 1], az = tris[b + 2]
    const bx = tris[b + 3], by = tris[b + 4], bz = tris[b + 5]
    const cx = tris[b + 6], cy = tris[b + 7], cz = tris[b + 8]
    // Volumen con signo del tetraedro (origen, a, b, c)
    vol += (ax * (by * cz - bz * cy) - ay * (bx * cz - bz * cx) + az * (bx * cy - by * cx)) / 6
    for (let k = 0; k < 9; k++) {
      const axis = k % 3
      const v = tris[b + k]
      if (v < min[axis]) min[axis] = v
      if (v > max[axis]) max[axis] = v
    }
  }
  const size = max.map((v, k) => v - min[k])
  return {
    tris,
    triangles: n,
    volumeCm3: Math.abs(vol) / 1000, // mm³ → cm³
    size, // mm
    center: min.map((v, k) => v + size[k] / 2),
  }
}
