import { motion } from 'framer-motion'
import { BellIcon, DispatchIcon, RadioIcon, ShieldIcon } from '../landing/icons'
import { LoginIllustration } from './LoginIllustration'

const stats = [
  { icon: BellIcon, label: '24/7 Monitoring' },
  { icon: DispatchIcon, label: 'Real-Time Dispatch' },
  { icon: RadioIcon, label: 'Secure Communication' },
  { icon: ShieldIcon, label: 'Fast Response Coordination' },
]

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.15 },
  },
}

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
}

export function LoginBrandingPanel() {
  return (
    <div className="relative flex flex-col justify-center h-full px-8 py-12 lg:px-12 xl:px-16 overflow-hidden">
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background:
            'radial-gradient(ellipse at 20% 50%, rgba(220,38,38,0.15) 0%, transparent 50%), radial-gradient(ellipse at 80% 20%, rgba(59,130,246,0.1) 0%, transparent 40%)',
        }}
        aria-hidden
      />

      <motion.div variants={container} initial="hidden" animate="show" className="relative z-10">
        <motion.div variants={item}>
          <p className="font-display text-3xl sm:text-4xl font-black tracking-wide text-white">
            RAPID<span className="text-emergency-red">AID</span>
          </p>
        </motion.div>

        <motion.h1
          variants={item}
          className="mt-8 font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-tight text-white max-w-md"
        >
          Emergency Response Starts with Connection
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-lg"
        >
          Securely access the RapidAid Emergency Response Management System to manage
          incidents, coordinate responders, and save lives.
        </motion.p>

        <motion.div variants={item} className="mt-10 hidden md:block">
          <LoginIllustration />
        </motion.div>

        <motion.div
          variants={item}
          className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 max-w-lg"
        >
          {stats.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="login-stat-card flex items-center gap-3 rounded-xl px-4 py-3.5"
            >
              <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-emergency-red/15 flex items-center justify-center text-emergency-red">
                <Icon className="w-4 h-4" />
              </div>
              <span className="text-xs sm:text-sm font-medium text-slate-200 leading-tight">
                {label}
              </span>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  )
}
