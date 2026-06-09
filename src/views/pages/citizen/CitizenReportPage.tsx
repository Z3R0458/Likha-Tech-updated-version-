import { useCallback, useState } from 'react'
import { motion } from 'framer-motion'
import { EMERGENCY_TYPES } from '../../../models/citizenData'
import { useAppController, useAppState } from '../../../context/AppContext'
import { CommunityMap } from '../../components/citizen/CommunityMap'
import { GlassCard } from '../../components/citizen/ui/GlassCard'

export function CitizenReportPage() {
  const app = useAppState()
  const controller = useAppController()
  const [type, setType] = useState('Fire')
  const [priority, setPriority] = useState('Critical')
  const [location, setLocation] = useState('')
  const [latitude, setLatitude] = useState('')
  const [longitude, setLongitude] = useState('')
  const [contact, setContact] = useState('')
  const [description, setDescription] = useState('')
  const [gpsLoading, setGpsLoading] = useState(false)
  const [files, setFiles] = useState<FileList | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const detectGps = useCallback(() => {
    if (!navigator.geolocation) {
      controller.showToast('GPS unavailable', 'Geolocation is not supported on this device.', true)
      return
    }
    setGpsLoading(true)
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude: lat, longitude: lng } = pos.coords
        setLatitude(lat.toFixed(5))
        setLongitude(lng.toFixed(5))
        setLocation(`${lat.toFixed(5)}, ${lng.toFixed(5)} — Auto-detected`)
        setGpsLoading(false)
        controller.showToast('Location detected', 'GPS coordinates captured successfully.')
      },
      () => {
        setGpsLoading(false)
        controller.showToast('GPS failed', 'Unable to detect location. Please enter manually.', true)
      },
      { enableHighAccuracy: true, timeout: 10000 },
    )
  }, [controller])

  const handleSubmit = async () => {
    if (!location.trim()) {
      controller.showToast('Location required', 'Please provide or detect your location.', true)
      return
    }
    setSubmitting(true)
    const latNum = latitude ? Number(latitude) : undefined
    const lngNum = longitude ? Number(longitude) : undefined
    const title = `${type} Emergency Report`
    const ok = await controller.submitIncident({
      title,
      type: type === 'Traffic Accident' ? 'Accident' : type === 'Police Assistance' ? 'Crime' : type === 'Chemical Hazard' ? 'Chemical' : type === 'Rescue Operation' ? 'Other' : type,
      priority,
      status: 'Pending',
      location,
      latitude: latNum,
      longitude: lngNum,
      reporter_name: app.session?.fullName ?? '',
      contact,
      description: description + (files?.length ? `\n[${files.length} file(s) attached]` : ''),
    })
    setSubmitting(false)
    if (ok) {
      setLocation('')
      setLatitude('')
      setLongitude('')
      setContact('')
      setDescription('')
      setFiles(null)
    }
  }

  return (
    <div className="max-w-[1200px] mx-auto space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold tracking-wide text-citizen-text">Report Emergency</h1>
        <p className="text-citizen-muted text-sm mt-1">Submit a detailed emergency report for immediate dispatch.</p>
      </div>

      <div className="grid lg:grid-cols-5 gap-6">
        <GlassCard className="lg:col-span-3 p-6 sm:p-8" hover={false}>
          <form
            onSubmit={(e) => { e.preventDefault(); void handleSubmit() }}
            className="space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="emergency-type" className="block text-xs font-semibold uppercase tracking-widest text-citizen-muted mb-1.5">
                  Emergency Type *
                </label>
                <select
                  id="emergency-type"
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className="citizen-input w-full px-3 py-2.5 rounded-lg text-sm"
                >
                  {EMERGENCY_TYPES.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="priority" className="block text-xs font-semibold uppercase tracking-widest text-citizen-muted mb-1.5">
                  Priority Level *
                </label>
                <select
                  id="priority"
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                  className="citizen-input w-full px-3 py-2.5 rounded-lg text-sm"
                >
                  <option value="Critical">Critical — Life threatening</option>
                  <option value="High">High — Serious risk</option>
                  <option value="Medium">Medium — Moderate risk</option>
                  <option value="Low">Low — Minor incident</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="location" className="block text-xs font-semibold uppercase tracking-widest text-citizen-muted mb-1.5">
                Location *
              </label>
              <div className="flex gap-2">
                <input
                  id="location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Street, Barangay, City or GPS coordinates…"
                  className="citizen-input flex-1 px-3 py-2.5 rounded-lg text-sm"
                />
                <button
                  type="button"
                  onClick={detectGps}
                  disabled={gpsLoading}
                  className="shrink-0 px-4 py-2.5 rounded-lg bg-navy-dark text-white text-sm font-semibold hover:bg-navy-dark/90 disabled:opacity-60 transition-colors"
                >
                  {gpsLoading ? '…' : '📍 GPS'}
                </button>
              </div>
            </div>

            {/* Coordinates location row */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="latitude" className="block text-xs font-semibold uppercase tracking-widest text-citizen-muted mb-1.5">
                  Latitude (Click map to select)
                </label>
                <input
                  id="latitude"
                  type="number"
                  step="any"
                  value={latitude}
                  onChange={(e) => setLatitude(e.target.value)}
                  placeholder="e.g. 7.90789"
                  className="citizen-input w-full px-3 py-2.5 rounded-lg text-sm"
                />
              </div>
              <div>
                <label htmlFor="longitude" className="block text-xs font-semibold uppercase tracking-widest text-citizen-muted mb-1.5">
                  Longitude (Click map to select)
                </label>
                <input
                  id="longitude"
                  type="number"
                  step="any"
                  value={longitude}
                  onChange={(e) => setLongitude(e.target.value)}
                  placeholder="e.g. 125.09254"
                  className="citizen-input w-full px-3 py-2.5 rounded-lg text-sm"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact" className="block text-xs font-semibold uppercase tracking-widest text-citizen-muted mb-1.5">
                Contact Number
              </label>
              <input
                id="contact"
                type="tel"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="+63 9XX XXX XXXX"
                className="citizen-input w-full px-3 py-2.5 rounded-lg text-sm"
              />
            </div>

            <div>
              <label htmlFor="description" className="block text-xs font-semibold uppercase tracking-widest text-citizen-muted mb-1.5">
                Description
              </label>
              <textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={4}
                placeholder="Describe the emergency situation, number of people affected, hazards present…"
                className="citizen-input w-full px-3 py-2.5 rounded-lg text-sm resize-y min-h-[100px]"
              />
            </div>

            <div>
              <label htmlFor="media" className="block text-xs font-semibold uppercase tracking-widest text-citizen-muted mb-1.5">
                Upload Photos / Videos
              </label>
              <input
                id="media"
                type="file"
                accept="image/*,video/*"
                multiple
                onChange={(e) => setFiles(e.target.files)}
                className="citizen-input w-full px-3 py-2 rounded-lg text-sm file:mr-3 file:py-1.5 file:px-3 file:rounded file:border-0 file:bg-emergency-red file:text-white file:text-xs file:font-semibold"
              />
              {files && files.length > 0 && (
                <p className="text-xs text-citizen-muted mt-1">{files.length} file(s) selected</p>
              )}
            </div>

            <motion.button
              type="submit"
              disabled={submitting}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-emergency-red to-emergency-red-dark text-white font-display font-extrabold text-sm tracking-widest uppercase shadow-lg shadow-emergency-red/30 hover:shadow-emergency-red/50 disabled:opacity-60 transition-shadow"
              whileTap={{ scale: 0.98 }}
            >
              {submitting ? 'Submitting…' : '🚨 Submit Emergency Report'}
            </motion.button>
          </form>
        </GlassCard>

        <div className="lg:col-span-2 space-y-4">
          <GlassCard className="p-4" hover={false} delay={0.1}>
            <h3 className="font-display font-bold text-sm tracking-widest uppercase mb-3">Interactive Map</h3>
            <p className="text-xs text-citizen-muted mb-3">Select location and view nearby emergency services</p>
            <CommunityMap
              showLegend={false}
              className="rounded-lg"
              selectedLocation={latitude && longitude ? `${latitude}, ${longitude}` : location}
              onMapClick={(lat, lng) => {
                setLatitude(lat.toFixed(5))
                setLongitude(lng.toFixed(5))
                setLocation(`Valencia City (${lat.toFixed(5)}, ${lng.toFixed(5)})`)
              }}
            />
          </GlassCard>
          <GlassCard className="p-4" delay={0.15}>
            <h3 className="font-display font-bold text-sm tracking-widest uppercase mb-2">Nearby Services</h3>
            <ul className="space-y-2 text-sm">
              {['Valencia Police Patrol Unit — 1.2 km', 'Laviña General Hospital — 2.4 km', 'Valencia City Police Station — 3.1 km'].map((s) => (
                <li key={s} className="flex items-center gap-2 text-citizen-muted">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-aid" />
                  {s}
                </li>
              ))}
            </ul>
          </GlassCard>
        </div>
      </div>
    </div>
  )
}
