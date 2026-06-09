const items = [
  '🔴 CRITICAL: Structure fire at Sayre Highway — Units dispatched',
  '🟡 ACTIVE: Multi-vehicle accident, Bagontaas Area',
  '🟢 RESOLVED: Medical emergency at Laviña General Hospital — Patient stabilized',
  '🔴 CRITICAL: Flooding reported at Pulangi River banks',
  '🟡 ACTIVE: Power outage affecting 3 barangays in Poblacion',
  '📡 SYSTEM: All 12 units operational — Response network online',
]

export function Ticker() {
  const doubled = [...items, ...items]
  return (
    <div className="bg-red-aid overflow-hidden h-9 flex items-center">
      <div className="font-display font-extrabold text-[13px] tracking-[0.12em] px-5 bg-[#8B0000] h-full flex items-center whitespace-nowrap shrink-0">
        ⚠ LIVE FEED
      </div>
      <div className="overflow-hidden flex-1">
        <div className="flex animate-ticker whitespace-nowrap">
          {doubled.map((text, i) => (
            <span key={i} className="text-xs font-semibold tracking-wider px-8">
              {text}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
