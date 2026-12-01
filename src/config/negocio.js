/* ==================================================================
   CONFIGURACIÓN DEL NEGOCIO — editá este archivo para cambiar precios.
   ------------------------------------------------------------------
   ⚠️ Los precios son DE EJEMPLO. Reemplazalos por los tuyos.
   Todos los importes en pesos argentinos (ARS).
   Para editar desde el celular: abrí este archivo en GitHub, tocá el
   lápiz, cambiá los números y guardá ("Commit changes"). La página
   se actualiza sola en un par de minutos.
================================================================== */

// ---------------- Cotizador 3D ----------------
export const COTIZADOR = {
  // Materiales: precio por gramo y densidad (g/cm³)
  materiales: [
    { id: 'pla', nombre: 'PLA', detalle: 'El más común. Rígido, muchos colores.', precioGramo: 45, densidad: 1.24 },
    { id: 'petg', nombre: 'PETG', detalle: 'Más resistente al calor y a golpes.', precioGramo: 55, densidad: 1.27 },
    { id: 'tpu', nombre: 'TPU (flexible)', detalle: 'Flexible, ideal para fundas.', precioGramo: 80, densidad: 1.21 },
  ],
  // Relleno interno: cuánto material lleva por dentro
  rellenos: [
    { id: 'liviano', nombre: 'Liviano (15 %)', valor: 0.15 },
    { id: 'normal', nombre: 'Normal (25 %)', valor: 0.25 },
    { id: 'resistente', nombre: 'Resistente (50 %)', valor: 0.5 },
    { id: 'macizo', nombre: 'Macizo (100 %)', valor: 1 },
  ],
  precioHoraMaquina: 1500, // costo por hora de impresión
  gramosPorHora: 14, // velocidad aproximada de tu impresora
  costoPreparacion: 2000, // por pedido (preparar archivo, calibrar)
  minimo: 5000, // precio mínimo por pedido
  descuentoCantidad: [
    { desde: 5, descuento: 0.1 }, // 10 % desde 5 unidades
    { desde: 20, descuento: 0.2 }, // 20 % desde 20 unidades
  ],
  // Volumen máximo de tu impresora (mm)
  volumenMaximo: { x: 220, y: 220, z: 250 },
  // Sin archivo: precio orientativo por tipo y tamaño
  sinArchivo: {
    tipos: [
      { id: 'figura', nombre: 'Figura / coleccionable', base: 12000 },
      { id: 'llavero', nombre: 'Llavero / merch', base: 3500 },
      { id: 'lampara', nombre: 'Lámpara / decoración', base: 15000 },
      { id: 'cartel', nombre: 'Cartel / logo para empresa', base: 18000 },
      { id: 'protesis', nombre: 'Prótesis / pieza de asistencia', base: 0 }, // 0 = se cotiza aparte
      { id: 'otra', nombre: 'Otra idea', base: 8000 },
    ],
    tamanos: [
      { id: 'chico', nombre: 'Chico (hasta 5 cm)', factor: 1 },
      { id: 'mediano', nombre: 'Mediano (5 a 12 cm)', factor: 1.8 },
      { id: 'grande', nombre: 'Grande (12 a 25 cm)', factor: 3.2 },
    ],
    costoDiseno: 8000, // si el cliente no tiene el diseño hecho
  },
}

// ---------------- Litofanías ----------------
export const LITOFANIAS = {
  formatos: [
    { id: 'c10', tipo: 'cuadro', nombre: 'Cuadro 10 × 15 cm', ancho: 10, alto: 15, precio: 18000 },
    { id: 'c15', tipo: 'cuadro', nombre: 'Cuadro 15 × 20 cm', ancho: 15, alto: 20, precio: 26000 },
    { id: 'c20', tipo: 'cuadro', nombre: 'Cuadro 20 × 25 cm', ancho: 20, alto: 25, precio: 36000 },
    { id: 'vela', tipo: 'vela', nombre: 'Vela con litofanía (8 × 10 cm)', ancho: 25, alto: 10, precio: 22000 },
  ],
  extras: [
    { id: 'luz', nombre: 'Base con luz LED', precio: 6000, soloCuadro: true },
    { id: 'marco', nombre: 'Marco de madera', precio: 5000, soloCuadro: true },
    { id: 'regalo', nombre: 'Caja de regalo', precio: 2500 },
  ],
}

// ---------------- Seguimiento de pedidos ----------------
export const ESTADOS = [
  { id: 'recibido', nombre: 'Recibido', detalle: 'Tenemos tu pedido y la seña.' },
  { id: 'diseno', nombre: 'En diseño', detalle: 'Estamos modelando tu pieza.' },
  { id: 'imprimiendo', nombre: 'Imprimiendo', detalle: 'Tu pieza se está imprimiendo capa por capa.' },
  { id: 'listo', nombre: 'Listo', detalle: 'Terminado y revisado. Coordinamos la entrega.' },
  { id: 'entregado', nombre: 'Entregado', detalle: '¡Gracias por confiar en nosotros!' },
]

// ---------------- Reseñas ----------------
// Pegá acá los enlaces de tus redes. Si quedan vacíos, el botón no aparece.
export const RESENAS = {
  instagram: '', // ej: 'https://www.instagram.com/eltrebolrojo'
  facebook: '', // ej: 'https://www.facebook.com/eltrebolrojo/reviews'
}

export const pesos = (n) => '$ ' + Math.round(n).toLocaleString('es-AR')
