import { useEffect, useState } from 'react'
import { useAppState } from '../../../context/AppContext'

export function Header() {
  const app = useAppState()
  const [time, setTime] = useState('')

  useEffect(() => {
    const tick = () => {
      setTime(
        new Date().toLocaleTimeString('en-PH', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        }),
      )
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  const connected = app.supabase.isConnected()

  return (
    <header className="bg-surface-2 border-b border-border-aid px-8 h-16 flex items-center justify-between sticky top-0 z-50">
      <button
        type="button"
        onClick={() => app.showLanding()}
        className="font-display text-[28px] font-black tracking-wide text-text-aid hover:opacity-90 transition-opacity cursor-pointer bg-transparent border-none"
        aria-label="Return to RapidAid home"
      >
        RAPID<span className="text-red-aid">AID</span>{' '}
        <span className="text-[13px] text-muted-aid font-normal tracking-wider">EMERGENCY RESPONSE</span>
      </button>
      <div className="flex items-center gap-6">
        <div
          className={`font-display text-xs tracking-widest ${connected ? 'text-green-aid' : 'text-muted-aid'}`}
        >
          {connected ? '🟢 SUPABASE CONNECTED' : '● DEMO MODE'}
        </div>
        <div className="flex items-center gap-2 text-xs font-semibold tracking-widest text-green-aid font-display">
          <div className="w-2 h-2 rounded-full bg-green-aid animate-pulse-dot" />
          SYSTEM OPERATIONAL
        </div>
        <div className="text-xs font-display tracking-widest text-muted-aid">{time}</div>
      </div>
    </header>
  )
}
