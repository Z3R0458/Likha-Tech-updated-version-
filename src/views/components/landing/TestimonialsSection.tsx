import { motion } from 'framer-motion'
import { SectionHeading } from './SectionHeading'

const testimonials = [
  {
    quote: 'RapidAid helped me report a fire in my neighborhood within seconds. Responders arrived in under five minutes and saved lives.',
    author: 'Maria Santos',
    role: 'Citizen',
    avatar: 'MS',
  },
  {
    quote: 'The real-time dispatch and GPS tracking have transformed how our fire department coordinates multi-unit responses.',
    author: 'Chief Robert Chen',
    role: 'Emergency Responder',
    avatar: 'RC',
  },
  {
    quote: 'Our municipality deployed RapidAid across all barangays. Incident response times dropped by 40% in the first quarter.',
    author: 'Mayor Elena Reyes',
    role: 'Local Government Unit',
    avatar: 'ER',
  },
  {
    quote: 'Hospital pre-alert notifications through RapidAid mean our trauma teams are ready before patients even arrive.',
    author: 'Dr. James Park',
    role: 'Healthcare Personnel',
    avatar: 'JP',
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-24 sm:py-32 landing-section-alt">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Trusted By Communities"
          title="What People Are Saying"
          subtitle="Hear from citizens, responders, government officials, and healthcare professionals who rely on RapidAid every day."
        />

        <div className="grid sm:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <motion.blockquote
              key={t.author}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="landing-card rounded-2xl p-7 sm:p-8"
            >
              <div className="flex gap-1 mb-4 text-amber-400" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, j) => (
                  <svg key={j} className="w-4 h-4 fill-current" viewBox="0 0 20 20" aria-hidden>
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-landing-text leading-relaxed mb-6">&ldquo;{t.quote}&rdquo;</p>
              <footer className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-full bg-emergency-red/10 text-emergency-red font-display font-bold flex items-center justify-center text-sm">
                  {t.avatar}
                </div>
                <div>
                  <cite className="not-italic font-display font-bold text-landing-text">{t.author}</cite>
                  <p className="text-sm text-landing-muted">{t.role}</p>
                </div>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
