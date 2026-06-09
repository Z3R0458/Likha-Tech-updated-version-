import { motion } from 'framer-motion'

const markers = [
  { top: '30%', left: '25%', type: 'critical', label: 'Structure Fire', delay: 0 },
  { top: '45%', left: '55%', type: 'active', label: 'Traffic Accident', delay: 0.4 },
  { top: '60%', left: '35%', type: 'active', label: 'Medical Emergency', delay: 0.8 },
  { top: '25%', left: '70%', type: 'unit', label: 'Unit Alpha-1', delay: 1.2 },
  { top: '55%', left: '78%', type: 'unit', label: 'Unit Bravo-3', delay: 1.6 },
]

const legend = [
  { color: 'bg-emergency-red', label: 'Critical' },
  { color: 'bg-amber-500', label: 'Active' },
  { color: 'bg-blue-500', label: 'Response Unit' },
]

export function MapPreview() {
  return (
    <section className="py-16 landing-section-alt">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="landing-card rounded-3xl overflow-hidden"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-6 py-5 border-b border-landing-border">
            <div>
              <h3 className="font-display text-xl font-bold text-landing-text">Live Incident Map</h3>
              <p className="text-sm text-landing-muted mt-1">Real-time positions across the response network</p>
            </div>
            <div className="flex items-center gap-2 text-xs font-display font-bold tracking-widest text-green-500 uppercase">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse-dot" aria-hidden />
              Live Tracking
            </div>
          </div>

          <div className="relative h-72 sm:h-96 bg-navy-dark overflow-hidden">
            <div
              className="absolute inset-0 opacity-40"
              style={{
                backgroundImage:
                  'linear-gradient(rgba(148,163,184,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.15) 1px, transparent 1px)',
                backgroundSize: '40px 40px',
              }}
              aria-hidden
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-dark via-transparent to-navy-dark/50" aria-hidden />

            {markers.map((m) => (
              <motion.div
                key={m.label}
                className="absolute"
                style={{ top: m.top, left: m.left }}
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: m.delay }}
              >
                <div
                  className={`w-4 h-4 rounded-full border-2 ${
                    m.type === 'critical'
                      ? 'bg-emergency-red border-emergency-red'
                      : m.type === 'active'
                        ? 'bg-amber-500 border-amber-500'
                        : 'bg-blue-500 border-blue-500'
                  }`}
                  title={m.label}
                />
              </motion.div>
            ))}

            <div className="absolute bottom-4 left-4 flex flex-wrap gap-4">
              {legend.map((l) => (
                <span key={l.label} className="flex items-center gap-2 text-xs text-white/80 font-medium">
                  <span className={`w-2.5 h-2.5 rounded-full ${l.color}`} aria-hidden />
                  {l.label}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
