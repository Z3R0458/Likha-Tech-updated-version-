import { motion } from 'framer-motion'
import { SectionHeading } from './SectionHeading'
import { PhoneIcon } from './icons'

const hotlines = [
  { name: 'Police Hotline', number: '911', desc: 'Law enforcement emergencies', icon: '🚔' },
  { name: 'Fire Department', number: '911', desc: 'Fire and rescue services', icon: '🚒' },
  { name: 'Ambulance Services', number: '911', desc: 'Medical emergencies', icon: '🚑' },
  { name: 'Disaster Response Team', number: '1-800-DISASTER', desc: 'Natural disaster coordination', icon: '🌪️' },
]

export function HotlineSection() {
  return (
    <section id="contact" className="py-24 sm:py-32 landing-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Emergency Contacts"
          title="One Tap to Get Help"
          subtitle="Direct access to emergency services. Tap any number to call immediately from your device."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {hotlines.map((hotline, i) => (
            <motion.a
              key={hotline.name}
              href={`tel:${hotline.number.replace(/[^0-9+]/g, '')}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className="landing-card rounded-2xl p-6 group block focus:outline-none focus-visible:ring-2 focus-visible:ring-emergency-red"
              aria-label={`Call ${hotline.name} at ${hotline.number}`}
            >
              <span className="text-3xl mb-4 block" aria-hidden>{hotline.icon}</span>
              <h3 className="font-display text-lg font-bold text-landing-text">{hotline.name}</h3>
              <p className="text-sm text-landing-muted mt-1 mb-4">{hotline.desc}</p>
              <div className="flex items-center gap-2 text-emergency-red font-display font-bold text-xl group-hover:gap-3 transition-all">
                <PhoneIcon className="w-5 h-5" />
                {hotline.number}
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
