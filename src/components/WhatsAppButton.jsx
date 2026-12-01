import { motion } from 'framer-motion'
import { WhatsAppIcon } from './ui'
import { waLink } from './lib'

export default function WhatsAppButton() {
  return (
    <motion.a
      href={waLink('Hola Jime! Vengo de tu web y me interesa saber más sobre sus servicios 🚀')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribinos por WhatsApp"
      className="fixed bottom-5 right-5 z-40 grid place-items-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-[0_6px_24px_-6px_rgba(37,211,102,0.7)]"
      initial={{ opacity: 0, scale: 0.4, rotate: -90 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.92 }}
      transition={{ delay: 1.6, type: 'spring', stiffness: 220, damping: 16 }}
    >
      <span className="absolute inset-0 rounded-full bg-[#25D366] motion-safe:animate-[ping-soft_2.4s_ease-out_infinite]" />
      <WhatsAppIcon className="relative w-7 h-7" />
    </motion.a>
  )
}
