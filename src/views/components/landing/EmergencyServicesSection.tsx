import { motion } from 'framer-motion'
import { SectionHeading } from './SectionHeading'
import { DisasterIcon, FireIcon, HazardIcon, MedicalIcon, PoliceIcon, RescueIcon } from './icons'

const services = [
  { icon: FireIcon, title: 'Fire Response', desc: 'Structure fires, wildfires, and rescue operations with specialized firefighting units.', color: 'from-orange-500/20 to-red-500/20', accent: 'text-orange-500' },
  { icon: MedicalIcon, title: 'Medical Emergency', desc: 'Ambulance dispatch, paramedic teams, and hospital coordination for critical care.', color: 'from-red-500/20 to-pink-500/20', accent: 'text-red-500' },
  { icon: PoliceIcon, title: 'Police Assistance', desc: 'Law enforcement response for crimes, threats, and public safety incidents.', color: 'from-blue-500/20 to-indigo-500/20', accent: 'text-blue-500' },
  { icon: RescueIcon, title: 'Rescue Operations', desc: 'Search and rescue, water rescue, and technical extraction teams.', color: 'from-amber-500/20 to-yellow-500/20', accent: 'text-amber-500' },
  { icon: DisasterIcon, title: 'Disaster Response', desc: 'Earthquake, flood, typhoon, and mass casualty incident management.', color: 'from-cyan-500/20 to-teal-500/20', accent: 'text-cyan-500' },
  { icon: HazardIcon, title: 'Hazardous Material Response', desc: 'Chemical spills, gas leaks, and biohazard containment by HAZMAT teams.', color: 'from-purple-500/20 to-violet-500/20', accent: 'text-purple-500' },
]

export function EmergencyServicesSection() {
  return (
    <section id="services" className="py-24 sm:py-32 landing-section-alt">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Emergency Services"
          title="Comprehensive Response Coverage"
          subtitle="Coordinated multi-agency response for every type of emergency, from individual incidents to large-scale disasters."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.article
              key={service.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              whileHover={{ scale: 1.02 }}
              className="landing-card rounded-2xl overflow-hidden group"
            >
              <div className={`h-2 bg-gradient-to-r ${service.color}`} />
              <div className="p-7">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} ${service.accent} flex items-center justify-center mb-5`}>
                  <service.icon className="w-7 h-7" />
                </div>
                <h3 className="font-display text-xl font-bold text-landing-text mb-2">{service.title}</h3>
                <p className="text-sm text-landing-muted leading-relaxed">{service.desc}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
