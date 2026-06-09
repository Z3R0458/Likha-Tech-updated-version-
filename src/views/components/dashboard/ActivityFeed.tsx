import { Panel } from '../ui/Panel'

const activities = [
  {
    icon: '🔥',
    iconClass: 'bg-red-aid/15',
    text: 'Structure fire reported at Sayre Highway. Units Alpha-1 and Bravo-2 dispatched.',
    time: '2 MIN AGO',
  },
  {
    icon: '🚑',
    iconClass: 'bg-green-aid/15',
    text: 'Medical emergency — cardiac arrest at Laviña General Hospital, Inc. EMS en route.',
    time: '8 MIN AGO',
  },
  {
    icon: '🚔',
    iconClass: 'bg-blue-aid/15',
    text: 'Multi-vehicle collision on Sayre Highway, Bagontaas. Traffic management deployed.',
    time: '15 MIN AGO',
  },
  {
    icon: '✅',
    iconClass: 'bg-green-aid/10',
    text: 'Incident #INC-2847 resolved. Chemical spill contained at Mailag Area.',
    time: '32 MIN AGO',
  },
  {
    icon: '🌊',
    iconClass: 'bg-red-aid/15',
    text: 'Flash flood warning issued for Pulangi River basin. Evacuation in progress.',
    time: '45 MIN AGO',
  },
]

export function ActivityFeed() {
  return (
    <Panel title="⚡ Activity Log">
      {activities.map((item) => (
        <div
          key={item.time + item.text.slice(0, 20)}
          className="px-6 py-3.5 border-b border-border-aid last:border-b-0 flex gap-3 items-start"
        >
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center text-sm shrink-0 ${item.iconClass}`}
          >
            {item.icon}
          </div>
          <div>
            <div className="text-[13px] leading-relaxed">{item.text}</div>
            <div className="text-[11px] text-muted-aid mt-1 font-display font-semibold tracking-wide">
              {item.time}
            </div>
          </div>
        </div>
      ))}
    </Panel>
  )
}
