import { motion } from 'framer-motion'
import { SectionHeading } from './SectionHeading'

const steps = [
  { num: '01', title: 'Report Incident', desc: 'Citizens submit emergency details, location, and severity through the RapidAid platform or hotline.' },
  { num: '02', title: 'Location Verification', desc: 'GPS coordinates are validated and cross-referenced with dispatch zone boundaries automatically.' },
  { num: '03', title: 'Dispatch Response Team', desc: 'The nearest qualified units are assigned based on incident type, priority, and availability.' },
  { num: '04', title: 'Real-Time Tracking', desc: 'Monitor responder ETA, unit positions, and incident status updates on the live dashboard.' },
  { num: '05', title: 'Incident Resolution', desc: 'Case is documented, closed, and archived with full audit trail for accountability.' },
]

export function HowItWorksSection() {
  return (
    <section id="about" className="py-24 sm:py-32 landing-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="How It Works"
          title="From Report to Resolution in Minutes"
          subtitle="A streamlined five-step process designed to minimize response time and maximize lives saved."
        />

        <div className="relative">
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-landing-border -translate-y-1/2" aria-hidden />

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-4">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="relative text-center lg:text-left"
              >
                <div className="landing-card rounded-2xl p-6 h-full">
                  <div className="w-12 h-12 rounded-full bg-emergency-red text-white font-display font-black text-lg flex items-center justify-center mx-auto lg:mx-0 mb-4 relative z-10">
                    {step.num}
                  </div>
                  <h3 className="font-display text-lg font-bold text-landing-text mb-2">{step.title}</h3>
                  <p className="text-sm text-landing-muted leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
