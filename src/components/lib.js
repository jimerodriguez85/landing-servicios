export const WHATSAPP = '542974734586'
export const waLink = (text) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`

// Botones
const base =
  'relative inline-flex items-center justify-center gap-2 min-h-12 px-7 rounded-full text-[15px] font-medium transition-[box-shadow,background-color,border-color] duration-300'
export const btnPrimary = `${base} text-white bg-gradient-to-r from-[#ff3355] to-[#ff2d9b] shadow-[0_0_30px_-6px_rgba(255,51,85,0.7)] hover:shadow-[0_0_50px_-4px_rgba(255,51,85,0.95)]`
export const btnSecondary = `${base} glass text-ink hover:border-white/30`
