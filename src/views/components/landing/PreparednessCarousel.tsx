import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const tips = [
  { title: 'Create an Emergency Kit', desc: 'Keep water, first aid supplies, flashlight, and important documents in an accessible go-bag.' },
  { title: 'Know Your Evacuation Routes', desc: 'Identify multiple exit paths from your home and workplace. Practice drills with your family.' },
  { title: 'Save Emergency Contacts', desc: 'Store local police, fire, hospital, and disaster hotline numbers in your phone and RapidAid app.' },
  { title: 'Enable Location Services', desc: 'Allow GPS access so responders can find you quickly when every second counts.' },
  { title: 'Stay Informed', desc: 'Enable disaster alerts and monitor official government channels during severe weather events.' },
]

export function PreparednessCarousel() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % tips.length), 5000)
    return () => clearInterval(id)
  }, [])

  const tip = tips[index]

  return (
    <section className="py-12 landing-section" aria-label="Emergency preparedness tips">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="landing-glass rounded-2xl p-6 sm:p-8 text-center">
          <p className="text-xs font-display font-bold tracking-[0.2em] uppercase text-emergency-red mb-4">
            Emergency Preparedness Tip
          </p>
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
            >
              <h3 className="font-display text-xl sm:text-2xl font-bold text-landing-text mb-2">{tip.title}</h3>
              <p className="text-landing-muted leading-relaxed">{tip.desc}</p>
            </motion.div>
          </AnimatePresence>
          <div className="flex justify-center gap-2 mt-6" role="tablist" aria-label="Tip navigation">
            {tips.map((_, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Tip ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`w-2 h-2 rounded-full transition-all ${
                  i === index ? 'bg-emergency-red w-6' : 'bg-landing-muted/40 hover:bg-landing-muted'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
