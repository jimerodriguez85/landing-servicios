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
      className="fixed bottom-5 right-5 z-40 grid place-items-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-lg shadow-black/15 hover:scale-105 transition-transform"
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1, type: 'spring', stiffness: 220, damping: 18 }}
    >
      <WhatsAppIcon className="w-7 h-7" />
    </motion.a>
  )
}
