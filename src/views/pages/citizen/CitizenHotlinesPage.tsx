import { useState } from 'react'
import { motion } from 'framer-motion'
import { hotlineContacts } from '../../../models/citizenData'
import { useAppController } from '../../../context/AppContext'
import { GlassCard } from '../../components/citizen/ui/GlassCard'

export function CitizenHotlinesPage() {
  const controller = useAppController()
  const [copiedId, setCopiedId] = useState<number | null>(null)

  const copyNumber = async (id: number, number: string) => {
    try {
      await navigator.clipboard.writeText(number)
      setCopiedId(id)
      controller.showToast('Copied!', `${number} copied to clipboard.`)
      setTimeout(() => setCopiedId(null), 2000)
    } catch {
      controller.showToast('Copy failed', 'Unable to copy number.', true)
    }
  }

  return (
    <div className="max-w-[1100px] mx-auto space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold tracking-wide text-citizen-text">Emergency Hotlines</h1>
        <p className="text-citizen-muted text-sm mt-1">One-click access to emergency services and government contacts.</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {hotlineContacts.map((contact, i) => (
          <motion.div
            key={contact.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
          >
            <GlassCard className="p-5 h-full flex flex-col">
              <div className="flex items-start gap-3 mb-4">
                <span className="text-3xl" aria-hidden="true">{contact.icon}</span>
                <div>
                  <h3 className="font-display font-bold text-base text-citizen-text">{contact.name}</h3>
                  <p className="text-xs text-citizen-muted mt-0.5">{contact.description}</p>
                </div>
              </div>

              <p className="font-display text-2xl font-extrabold text-emergency-red tracking-wide mb-2">
                {contact.number}
              </p>

              <div className="text-xs text-citizen-muted space-y-1 mb-4 flex-1">
                <p>📍 {contact.location}</p>
                <p>🕐 {contact.available}</p>
              </div>

              <div className="flex gap-2">
                <a
                  href={`tel:${contact.number.replace(/[^+\d]/g, '')}`}
                  className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg bg-emergency-red text-white text-sm font-semibold hover:bg-emergency-red-dark transition-colors"
                >
                  📞 Call Now
                </a>
                <button
                  type="button"
                  onClick={() => void copyNumber(contact.id, contact.number)}
                  className="px-4 py-2.5 rounded-lg citizen-card text-sm font-semibold text-citizen-text hover:border-emergency-red/30 transition-colors"
                >
                  {copiedId === contact.id ? '✓' : '📋'}
                </button>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
