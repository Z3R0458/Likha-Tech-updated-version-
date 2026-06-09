import { motion } from 'framer-motion'
import { AnimatedCounter } from './AnimatedCounter'

const stats = [
  { value: 10000, suffix: '+', label: 'Emergencies Managed', icon: '🚨' },
  { value: 500, suffix: '+', label: 'Response Units', icon: '🚑' },
  { value: 98, suffix: '%', label: 'Response Accuracy', icon: '🎯' },
  { value: 24, suffix: '/7', label: 'Emergency Coverage', icon: '🌐' },
]

export function StatisticsSection() {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-emergency-red" aria-hidden />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.2),transparent_70%)]" aria-hidden />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center text-white"
            >
              <span className="text-3xl mb-3 block" aria-hidden>{stat.icon}</span>
              <p className="font-display text-4xl sm:text-5xl font-black tracking-tight">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-2 text-sm sm:text-base text-white/80 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
