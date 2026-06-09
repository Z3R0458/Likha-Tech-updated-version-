import { motion } from 'framer-motion'

export function EmergencyBanner() {
  return (
    <motion.div
      role="alert"
      aria-live="polite"
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.3 }}
      className="fixed top-[5.5rem] sm:top-[5.75rem] inset-x-4 sm:inset-x-6 lg:inset-x-auto lg:left-1/2 lg:-translate-x-1/2 lg:max-w-2xl z-40"
    >
      <div className="flex items-center gap-3 bg-emergency-red/95 backdrop-blur-md text-white px-4 py-2.5 rounded-xl shadow-lg shadow-emergency-red/20 border border-white/10">
        <span className="relative flex h-2.5 w-2.5" aria-hidden>
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white" />
        </span>
        <p className="text-xs sm:text-sm font-medium">
          <span className="font-bold">3 active emergencies</span> in your region — response teams deployed
        </p>
      </div>
    </motion.div>
  )
}
