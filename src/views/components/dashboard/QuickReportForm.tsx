import { useState } from 'react'
import { useAppController } from '../../../context/AppContext'
import { Button } from '../ui/Button'
import { FormField, inputClass } from '../ui/FormField'
import { Panel } from '../ui/Panel'

export function QuickReportForm() {
  const app = useAppController()
  const [type, setType] = useState('Fire')
  const [priority, setPriority] = useState('Critical')
  const [location, setLocation] = useState('')
  const [latitude, setLatitude] = useState('')
  const [longitude, setLongitude] = useState('')

  const handleSubmit = async () => {
    const latNum = latitude ? Number(latitude) : undefined
    const lngNum = longitude ? Number(longitude) : undefined
    const ok = await app.quickReport(type, priority, location, latNum, lngNum)
    if (ok) {
      setLocation('')
      setLatitude('')
      setLongitude('')
    }
  }

  return (
    <Panel title="⚡ Quick Report">
      <div className="p-5">
        <FormField label="Incident Type">
          <select className={inputClass} value={type} onChange={(e) => setType(e.target.value)}>
            <option value="Fire">🔥 Fire</option>
            <option value="Medical">🚑 Medical</option>
            <option value="Accident">🚗 Traffic Accident</option>
            <option value="Flood">🌊 Flood</option>
            <option value="Other">⚠ Other</option>
          </select>
        </FormField>
        <FormField label="Location">
          <input
            className={inputClass}
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Street address or landmark…"
          />
        </FormField>

        {/* Coordinates Location Row */}
        <div className="grid grid-cols-2 gap-4">
          <FormField label="Latitude">
            <input
              className={inputClass}
              type="number"
              step="any"
              value={latitude}
              onChange={(e) => setLatitude(e.target.value)}
              placeholder="e.g. 7.90789"
            />
          </FormField>
          <FormField label="Longitude">
            <input
              className={inputClass}
              type="number"
              step="any"
              value={longitude}
              onChange={(e) => setLongitude(e.target.value)}
              placeholder="e.g. 125.09254"
            />
          </FormField>
        </div>

        <FormField label="Priority">
          <select className={inputClass} value={priority} onChange={(e) => setPriority(e.target.value)}>
            <option value="Critical">🔴 Critical</option>
            <option value="High">🟡 High</option>
            <option value="Medium">🔵 Medium</option>
            <option value="Low">🟢 Low</option>
          </select>
        </FormField>
        <Button className="w-full" onClick={() => void handleSubmit()}>
          🚨 DISPATCH ALERT
        </Button>
      </div>
    </Panel>
  )
}
