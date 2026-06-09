import { useState } from 'react'
import { useAppController } from '../../context/AppContext'
import { Button } from '../components/ui/Button'
import { FormField, inputClass } from '../components/ui/FormField'
import { Panel } from '../components/ui/Panel'
import { CommunityMap } from '../components/citizen/CommunityMap'

export function ReportPage() {
  const app = useAppController()
  const [type, setType] = useState('Fire')
  const [priority, setPriority] = useState('Critical')
  const [title, setTitle] = useState('')
  const [location, setLocation] = useState('')
  const [latitude, setLatitude] = useState('')
  const [longitude, setLongitude] = useState('')
  const [reporter, setReporter] = useState('')
  const [contact, setContact] = useState('')
  const [description, setDescription] = useState('')

  const clearForm = () => {
    setTitle('')
    setLocation('')
    setLatitude('')
    setLongitude('')
    setReporter('')
    setContact('')
    setDescription('')
  }

  const handleSubmit = async () => {
    const latNum = latitude ? Number(latitude) : undefined
    const lngNum = longitude ? Number(longitude) : undefined

    const ok = await app.submitIncident({
      title,
      type,
      priority,
      status: 'Pending',
      location,
      latitude: latNum,
      longitude: lngNum,
      reporter_name: reporter,
      contact,
      description,
    })
    if (ok) clearForm()
  }

  return (
    <div className="max-w-[1200px] mx-auto space-y-4">
      <h2 className="font-display text-lg font-extrabold tracking-widest uppercase mb-4">
        Report New Incident
      </h2>

      <div className="grid lg:grid-cols-5 gap-6">
        {/* Form Column */}
        <div className="lg:col-span-3">
          <Panel>
            <div className="p-7">
              <div className="grid grid-cols-2 gap-4 max-sm:grid-cols-1">
                <FormField label="Incident Type *">
                  <select className={inputClass} value={type} onChange={(e) => setType(e.target.value)}>
                    <option value="Fire">🔥 Fire</option>
                    <option value="Medical">🚑 Medical Emergency</option>
                    <option value="Accident">🚗 Traffic Accident</option>
                    <option value="Flood">🌊 Flood / Water</option>
                    <option value="Earthquake">🌍 Earthquake</option>
                    <option value="Chemical">☣ Chemical Hazard</option>
                    <option value="Crime">🚔 Crime in Progress</option>
                    <option value="Other">⚠ Other</option>
                  </select>
                </FormField>
                <FormField label="Priority *">
                  <select className={inputClass} value={priority} onChange={(e) => setPriority(e.target.value)}>
                    <option value="Critical">🔴 Critical — Immediate threat to life</option>
                    <option value="High">🟡 High — Serious risk</option>
                    <option value="Medium">🔵 Medium — Moderate risk</option>
                    <option value="Low">🟢 Low — Minor incident</option>
                  </select>
                </FormField>
              </div>

              <FormField label="Incident Title *">
                <input
                  className={inputClass}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Brief description of the incident…"
                />
              </FormField>

              <FormField label="Location / Address *">
                <input
                  className={inputClass}
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Street, Barangay, City…"
                />
              </FormField>

              {/* Coordinates location row */}
              <div className="grid grid-cols-2 gap-4 max-sm:grid-cols-1">
                <FormField label="Latitude * (Click map to select)">
                  <input
                    className={inputClass}
                    type="number"
                    step="any"
                    value={latitude}
                    onChange={(e) => setLatitude(e.target.value)}
                    placeholder="7.90789"
                  />
                </FormField>
                <FormField label="Longitude * (Click map to select)">
                  <input
                    className={inputClass}
                    type="number"
                    step="any"
                    value={longitude}
                    onChange={(e) => setLongitude(e.target.value)}
                    placeholder="125.09254"
                  />
                </FormField>
              </div>

              <div className="grid grid-cols-2 gap-4 max-sm:grid-cols-1">
                <FormField label="Reporter Name">
                  <input
                    className={inputClass}
                    value={reporter}
                    onChange={(e) => setReporter(e.target.value)}
                    placeholder="Your name…"
                  />
                </FormField>
                <FormField label="Contact Number">
                  <input
                    className={inputClass}
                    type="tel"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="+63 9XX XXX XXXX"
                  />
                </FormField>
              </div>

              <FormField label="Description">
                <textarea
                  className={`${inputClass} min-h-20 resize-y`}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Provide additional details about the incident, number of casualties, current situation…"
                />
              </FormField>

              <div className="flex gap-3 mt-2">
                <Button onClick={() => void handleSubmit()}>🚨 SUBMIT INCIDENT REPORT</Button>
                <Button variant="secondary" onClick={clearForm}>
                  Clear
                </Button>
              </div>
            </div>
          </Panel>
        </div>

        {/* Map Column */}
        <div className="lg:col-span-2">
          <Panel title="📍 Interactive Location Picker">
            <div className="p-4 bg-surface-2">
              <p className="text-xs text-muted-aid mb-3 leading-relaxed">
                Click on the map to pin the exact coordinates for the incident. This updates the Latitude and Longitude fields.
              </p>
              <CommunityMap
                showLegend={false}
                className="border border-border-aid rounded-lg overflow-hidden shadow-inner"
                selectedLocation={latitude && longitude ? `${latitude}, ${longitude}` : ''}
                onMapClick={(lat, lng) => {
                  setLatitude(lat.toFixed(5))
                  setLongitude(lng.toFixed(5))
                  if (!location.trim()) {
                    setLocation(`Valencia City (${lat.toFixed(5)}, ${lng.toFixed(5)})`)
                  }
                }}
              />
            </div>
          </Panel>
        </div>
      </div>
    </div>
  )
}
