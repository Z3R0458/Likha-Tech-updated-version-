import { motion } from 'framer-motion'
import { SectionHeading } from './SectionHeading'
import {
  AIIcon,
  BellIcon,
  DispatchIcon,
  HistoryIcon,
  MapPinIcon,
  PhoneIcon,
  RadioIcon,
  ShieldIcon,
} from './icons'

const features = [
  { icon: ShieldIcon, title: 'Real-Time Emergency Reporting', desc: 'Submit incidents instantly with photos, descriptions, and severity levels from any device.' },
  { icon: MapPinIcon, title: 'GPS Location Tracking', desc: 'Automatic geolocation pinpoints your exact position for faster responder arrival.' },
  { icon: DispatchIcon, title: 'Instant Responder Dispatch', desc: 'AI-powered routing sends the nearest qualified units to your location immediately.' },
  { icon: RadioIcon, title: 'Live Incident Updates', desc: 'Track response progress in real-time with status updates from dispatch centers.' },
  { icon: PhoneIcon, title: 'Emergency Hotlines', desc: 'One-tap access to police, fire, medical, and disaster response hotlines.' },
  { icon: BellIcon, title: 'Disaster Alerts & Notifications', desc: 'Receive critical alerts for natural disasters, hazards, and public safety threats.' },
  { icon: HistoryIcon, title: 'Incident History Tracking', desc: 'Complete audit trail of all reported incidents with timestamps and resolution data.' },
  { icon: AIIcon, title: 'AI-Assisted Incident Prioritization', desc: 'Machine learning ranks emergencies by severity to optimize resource allocation.' },
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 sm:py-32 landing-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Platform Capabilities"
          title="Built for Critical Moments"
          subtitle="Enterprise-grade tools designed for government agencies, first responders, and citizens working together to save lives."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((feature, i) => (
            <motion.article
              key={feature.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
              whileHover={{ y: -6 }}
              className="landing-card group p-6 rounded-2xl"
            >
              <div className="w-12 h-12 rounded-xl bg-emergency-red/10 text-emergency-red flex items-center justify-center mb-5 group-hover:bg-emergency-red group-hover:text-white transition-colors duration-300">
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="font-display text-lg font-bold text-landing-text mb-2">{feature.title}</h3>
              <p className="text-sm text-landing-muted leading-relaxed">{feature.desc}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
