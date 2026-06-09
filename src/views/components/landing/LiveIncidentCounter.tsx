import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export function LiveIncidentCounter() {
  const [count, setCount] = useState(1247)

  useEffect(() => {
    const id = setInterval(() => {
      setCount((c) => c + Math.floor(Math.random() * 3))
    }, 8000)
    return () => clearInterval(id)
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.8 }}
      className="fixed bottom-6 left-6 z-50 landing-glass rounded-xl px-4 py-3 hidden sm:block"
      aria-live="polite"
      aria-label={`${count} incidents managed today`}
    >
      <p className="text-[10px] font-display font-bold tracking-[0.15em] uppercase text-landing-muted">Incidents Today</p>
      <p className="font-display text-2xl font-black text-landing-text tabular-nums">{count.toLocaleString()}</p>
    </motion.div>
  )
}
