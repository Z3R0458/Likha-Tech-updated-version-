import { motion } from 'framer-motion'
import { safetyResources } from '../../../models/citizenData'
import { useAppController } from '../../../context/AppContext'
import { GlassCard } from '../../components/citizen/ui/GlassCard'

const typeLabels = {
  guide: { label: 'Guide', icon: '📖' },
  video: { label: 'Video', icon: '🎬' },
  infographic: { label: 'Infographic', icon: '📊' },
  download: { label: 'Download', icon: '⬇️' },
}

export function CitizenSafetyPage() {
  const controller = useAppController()

  return (
    <div className="max-w-[1100px] mx-auto space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold tracking-wide text-citizen-text">Safety Resources</h1>
        <p className="text-citizen-muted text-sm mt-1">Educational materials, guides, and preparedness resources.</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {safetyResources.map((resource, i) => {
          const meta = typeLabels[resource.type]
          return (
            <motion.div
              key={resource.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
            >
              <GlassCard className="p-5 h-full flex flex-col group">
                <div className="flex items-start justify-between mb-3">
                  <span className="text-3xl" aria-hidden="true">{resource.icon}</span>
                  <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full bg-citizen-surface text-citizen-muted border border-citizen-border">
                    {meta.icon} {meta.label}
                  </span>
                </div>
                <p className="text-[10px] uppercase tracking-widest text-emergency-red font-semibold mb-1">
                  {resource.category}
                </p>
                <h3 className="font-display font-bold text-base text-citizen-text mb-2">{resource.title}</h3>
                <p className="text-sm text-citizen-muted flex-1">{resource.description}</p>
                {resource.duration && (
                  <p className="text-xs text-citizen-muted mt-2">⏱ {resource.duration}</p>
                )}
                <button
                  type="button"
                  onClick={() =>
                    controller.showToast(
                      resource.title,
                      `${meta.label} resource opened. Content available in production deployment.`,
                    )
                  }
                  className="mt-4 w-full py-2.5 rounded-lg border border-citizen-border text-sm font-semibold text-citizen-text hover:border-emergency-red/30 hover:text-emergency-red transition-colors"
                >
                  {resource.type === 'download' ? '⬇️ Download' : resource.type === 'video' ? '▶ Watch Video' : '📖 Open Resource'}
                </button>
              </GlassCard>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
