import { motion } from 'framer-motion'
import { useAppController } from '../../../../context/AppContext'

export function FloatingEmergencyBtn() {
  const controller = useAppController()

  return (
    <motion.button
      type="button"
      onClick={() => controller.setCitizenPage('report')}
      className="fixed bottom-6 right-6 z-40 flex items-center gap-2 px-5 py-3.5 rounded-full bg-gradient-to-r from-emergency-red to-emergency-red-dark text-white font-display font-bold text-sm tracking-wide shadow-2xl shadow-emergency-red/40 animate-emergency-pulse hover:scale-105 active:scale-95 transition-transform"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 0.5, type: 'spring', stiffness: 300 }}
      aria-label="Report emergency now"
    >
      <span className="text-lg" aria-hidden="true">🚨</span>
      <span className="hidden sm:inline">Emergency</span>
    </motion.button>
  )
}
