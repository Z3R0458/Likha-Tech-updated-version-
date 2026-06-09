import { motion } from 'framer-motion'

export function EmergencyHotlineBanner() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="login-hotline-banner"
      role="alert"
      aria-live="polite"
    >
      <div className="flex items-start sm:items-center gap-3 max-w-7xl mx-auto px-4 sm:px-6 py-3">
        <span className="text-lg flex-shrink-0" aria-hidden>
          🚨
        </span>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-white">
            Emergency Hotline Available 24/7
          </p>
          <p className="text-xs sm:text-sm text-red-100/90 mt-0.5">
            For life-threatening emergencies, call emergency services immediately.
          </p>
        </div>
      </div>
    </motion.div>
  )
}
