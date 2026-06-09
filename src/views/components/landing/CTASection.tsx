import { motion } from 'framer-motion'
import { useAppState } from '../../../context/AppContext'

export function CTASection() {
  const app = useAppState()

  return (
    <section className="py-24 sm:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-navy-dark" aria-hidden />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(220,38,38,0.2),transparent_60%)]" aria-hidden />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            Need Help? Report an Emergency Now.
          </h2>
          <p className="mt-5 text-lg text-white/70 max-w-2xl mx-auto leading-relaxed">
            Our response network is standing by 24/7. Your report is encrypted, securely transmitted,
            and routed to the nearest qualified responders within seconds.
          </p>

          <motion.button
            type="button"
            onClick={() => app.enterApp('report')}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="mt-10 inline-flex items-center gap-3 bg-emergency-red hover:bg-emergency-red-dark text-white font-display font-extrabold tracking-widest uppercase text-lg px-12 py-5 rounded-2xl shadow-2xl shadow-emergency-red/30 transition-colors"
          >
            <span className="w-3 h-3 rounded-full bg-white animate-pulse-dot" aria-hidden />
            Report Emergency
          </motion.button>

          <p className="mt-6 text-sm text-white/50 flex items-center justify-center gap-2">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
            </svg>
            End-to-end encrypted · Average response under 5 minutes
          </p>
        </motion.div>
      </div>
    </section>
  )
}
