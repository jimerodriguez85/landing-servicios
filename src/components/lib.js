export const WHATSAPP = '542974734586'
export const waLink = (text) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`

// Botones
const base =
  'inline-flex items-center justify-center gap-2 min-h-12 px-6 rounded-full text-[15px] font-medium transition-colors duration-200'
export const btnPrimary = `${base} bg-ink text-on-ink hover:bg-accent hover:text-white`
export const btnSecondary = `${base} border border-line text-ink hover:border-ink`
