import { motion } from 'framer-motion'
import { useAppState } from '../../../context/AppContext'

const stats = [
  { label: '24/7 Monitoring', value: 'Always On', icon: '🛡️' },
  { label: 'Avg Response Time', value: '4.2 min', icon: '⏱️' },
  { label: 'Active Response Units', value: '127', icon: '🚒' },
  { label: 'Emergency Hotline', value: '911', icon: '📞' },
]

export function HeroSection() {
  const app = useAppState()

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden">
      <div className="absolute inset-0 z-0" aria-hidden>
        <img
          src="https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=1920&q=80"
          alt=""
          className="w-full h-full object-cover"
          loading="eager"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-navy-dark/95 via-navy-dark/85 to-navy-dark/70" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(220,38,38,0.15),transparent_50%)]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 landing-glass px-4 py-2 rounded-full mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse-dot" aria-hidden />
              <span className="text-xs font-display font-bold tracking-widest text-landing-text uppercase">
                System Operational — Live
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black text-white leading-[1.05] tracking-tight"
            >
              Every Second Matters.{' '}
              <span className="text-emergency-red">Report Emergencies Instantly.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 text-lg sm:text-xl text-white/75 leading-relaxed max-w-xl"
            >
              RapidAid connects citizens, emergency responders, hospitals, police, fire departments,
              and rescue teams through one intelligent emergency response platform.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-10 flex flex-col sm:flex-row gap-4"
            >
              <button
                type="button"
                onClick={() => app.enterApp('report')}
                className="group inline-flex items-center justify-center gap-2 bg-emergency-red hover:bg-emergency-red-dark text-white font-display font-extrabold tracking-widest uppercase px-8 py-4 rounded-xl transition-all hover:shadow-xl hover:shadow-emergency-red/30 active:scale-[0.98]"
              >
                Report Emergency
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => scrollTo('#features')}
                className="inline-flex items-center justify-center gap-2 landing-glass text-white font-display font-bold tracking-widest uppercase px-8 py-4 rounded-xl hover:bg-white/10 transition-all active:scale-[0.98]"
              >
                Learn More
              </button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="grid grid-cols-2 gap-4"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="landing-glass rounded-2xl p-5 sm:p-6 border border-white/10"
              >
                <span className="text-2xl mb-3 block" aria-hidden>{stat.icon}</span>
                <p className="font-display text-2xl sm:text-3xl font-black text-white">{stat.value}</p>
                <p className="text-xs sm:text-sm text-white/60 mt-1 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
