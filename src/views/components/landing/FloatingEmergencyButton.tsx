import { motion } from 'framer-motion'
import { useAppState } from '../../../context/AppContext'

export function FloatingEmergencyButton() {
  const app = useAppState()

  return (
    <motion.button
      type="button"
      onClick={() => app.enterApp('report')}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: 'spring', stiffness: 200 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-emergency-red hover:bg-emergency-red-dark text-white font-display font-extrabold tracking-wider uppercase text-sm px-5 py-4 rounded-full shadow-2xl shadow-emergency-red/40 border-2 border-white/20 focus:outline-none focus-visible:ring-4 focus-visible:ring-emergency-red/50"
      aria-label="Report emergency - opens emergency report form"
    >
      <span className="relative flex h-3 w-3" aria-hidden>
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
        <span className="relative inline-flex rounded-full h-3 w-3 bg-white" />
      </span>
      <span className="hidden sm:inline">SOS</span>
      <svg className="w-5 h-5 sm:hidden" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
      </svg>
    </motion.button>
  )
}
