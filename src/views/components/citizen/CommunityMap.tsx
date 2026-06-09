import { useEffect, useRef } from 'react'
import L from 'leaflet'
import { useAppState } from '../../../context/AppContext'
import { mapMarkers, type MapMarker } from '../../../models/citizenData'

const markerStyles: Record<string, { color: string; icon: string; classes: string }> = {
  incident: { color: '#EF4444', icon: '🚨', classes: 'border-2 border-red-500 bg-red-950/80 incident-marker-pulse' },
  'safe-zone': { color: '#10B981', icon: '🛡️', classes: 'border-2 border-green-500 bg-green-950/80' },
  evacuation: { color: '#F59E0B', icon: '🏕️', classes: 'border-2 border-amber-500 bg-amber-950/80' },
  hospital: { color: '#3B82F6', icon: '🏥', classes: 'border-2 border-blue-500 bg-blue-950/80' },
  fire: { color: '#EF4444', icon: '🚒', classes: 'border-2 border-red-500 bg-red-950/80' },
  police: { color: '#6366F1', icon: '🚔', classes: 'border-2 border-indigo-500 bg-indigo-950/80' },
}

// Helper to resolve string locations to Valencia City, Bukidnon coordinates
function getCoords(locationStr: string): [number, number] {
  const clean = locationStr.trim()
  
  // Check for GPS coordinates like "7.90789, 125.09254"
  const match = clean.match(/^(-?\d+\.\d+),\s*(-?\d+\.\d+)/)
  if (match) {
    return [parseFloat(match[1]), parseFloat(match[2])]
  }

  const normalized = clean.toLowerCase()
  if (normalized.includes('police station')) {
    return [7.903505, 125.0891612]
  }
  if (normalized.includes('police patrol')) {
    return [7.931249, 125.097800]
  }
  if (normalized.includes('medidas')) {
    return [7.904943, 125.084606]
  }
  if (normalized.includes('laviña') || normalized.includes('lavina')) {
    return [7.907890, 125.092540]
  }
  if (normalized.includes('adventist')) {
    return [7.941040, 124.984892]
  }
  if (normalized.includes('esther')) {
    return [7.911220, 125.093040]
  }
  if (normalized.includes('poblacion') || normalized.includes('station 1')) {
    return [7.9064, 125.0892]
  }
  if (normalized.includes('bagontaas') || normalized.includes('station 2') || normalized.includes('precinct 5')) {
    return [7.9350, 125.0990]
  }
  if (normalized.includes('lumbo') || normalized.includes('station 3')) {
    return [7.8920, 125.0910]
  }
  if (normalized.includes('mailag')) {
    return [7.9620, 125.1050]
  }
  if (normalized.includes('pinatilan')) {
    return [7.8540, 125.0720]
  }
  if (normalized.includes('sayre highway')) {
    return [7.9080, 125.0930]
  }

  // Deterministic hash fallback around Valencia City center (7.90789, 125.09254)
  let hash = 0
  for (let i = 0; i < clean.length; i++) {
    hash = clean.charCodeAt(i) + ((hash << 5) - hash)
  }
  const latOffset = ((hash % 100) / 1000) * 0.02
  const lngOffset = (((hash >> 8) % 100) / 1000) * 0.02
  return [7.90789 + latOffset, 125.09254 + lngOffset]
}

interface CommunityMapProps {
  className?: string
  showLegend?: boolean
  onMarkerClick?: (marker: MapMarker) => void
  onMapClick?: (lat: number, lng: number) => void
  selectedLocation?: string
}

export function CommunityMap({
  className = '',
  showLegend = true,
  onMarkerClick,
  onMapClick,
  selectedLocation,
}: CommunityMapProps) {
  const app = useAppState()
  const mapContainerRef = useRef<HTMLDivElement | null>(null)
  const mapRef = useRef<L.Map | null>(null)
  const markersLayerRef = useRef<L.LayerGroup | null>(null)

  // Use refs for callbacks to avoid re-initializing map on parent re-renders
  const onMapClickRef = useRef(onMapClick)
  const onMarkerClickRef = useRef(onMarkerClick)

  useEffect(() => {
    onMapClickRef.current = onMapClick
  }, [onMapClick])

  useEffect(() => {
    onMarkerClickRef.current = onMarkerClick
  }, [onMarkerClick])

  // 1. Initialize Map
  useEffect(() => {
    if (!mapContainerRef.current) return

    if (!mapRef.current) {
      // Determine initial center: if there's a selected location, center there
      let initialCenter: [number, number] = [7.907890, 125.092540] // Valencia City (Laviña General Hospital)
      if (selectedLocation) {
        const match = selectedLocation.trim().match(/^(-?\d+\.\d+),\s*(-?\d+\.\d+)/)
        if (match) {
          initialCenter = [parseFloat(match[1]), parseFloat(match[2])]
        }
      }

      const map = L.map(mapContainerRef.current, {
        center: initialCenter,
        zoom: 13,
        zoomControl: true,
      })

      // Add CartoDB Dark Matter tile layer
      L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
        maxZoom: 20,
      }).addTo(map)

      mapRef.current = map
      markersLayerRef.current = L.layerGroup().addTo(map)

      // Bind map click handler
      map.on('click', (e: L.LeafletMouseEvent) => {
        if (onMapClickRef.current) {
          onMapClickRef.current(e.latlng.lat, e.latlng.lng)
        }
      })
    }

    return () => {
      if (mapRef.current) {
        mapRef.current.remove()
        mapRef.current = null
        markersLayerRef.current = null
      }
    }
  }, []) // Empty dependency array ensures initialization runs exactly once on mount

  // 2. Synchronize markers when incidents list or selected location updates
  useEffect(() => {
    const map = mapRef.current
    const layer = markersLayerRef.current
    if (!map || !layer) return

    // Clear previous markers
    layer.clearLayers()

    // A. Render Static Emergency Facilities and Safe Zones
    mapMarkers.forEach((marker) => {
      if (marker.type === 'incident') return // Skip mock incidents, we draw real active ones

      const style = markerStyles[marker.type]
      if (!style) return
      
      const coords: [number, number] = [marker.lat, marker.lng]

      const icon = L.divIcon({
        html: `<div class="flex items-center justify-center w-8 h-8 rounded-full text-base shadow-lg ${style.classes}">${style.icon}</div>`,
        className: 'custom-leaflet-marker',
        iconSize: [32, 32],
        iconAnchor: [16, 16],
        popupAnchor: [0, -16],
      })

      const lMarker = L.marker(coords, { icon })
        .bindPopup(`
          <div class="text-slate-100 font-sans">
            <div class="font-bold text-sm text-sky-400 mb-0.5">${marker.label}</div>
            <div class="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">${marker.type.replace('-', ' ')}</div>
          </div>
        `)

      if (onMarkerClickRef.current) {
        lMarker.on('click', () => {
          onMarkerClickRef.current?.(marker)
        })
      }

      layer.addLayer(lMarker)
    })

    // B. Render Live Active Incidents
    const activeIncidents = app.incidents.incidents.filter((i) => i.status !== 'Resolved')
    activeIncidents.forEach((incident) => {
      const coords: [number, number] = (incident.latitude !== undefined && incident.latitude !== null) &&
                                        (incident.longitude !== undefined && incident.longitude !== null)
        ? [Number(incident.latitude), Number(incident.longitude)]
        : getCoords(incident.location)
      const typeLower = incident.type.toLowerCase()
      
      let emoji = '🚨'
      if (typeLower.includes('fire')) emoji = '🔥'
      else if (typeLower.includes('medical') || typeLower.includes('cardiac')) emoji = '🩹'
      else if (typeLower.includes('accident') || typeLower.includes('collision')) emoji = '💥'
      else if (typeLower.includes('flood')) emoji = '🌊'
      else if (typeLower.includes('crime') || typeLower.includes('police')) emoji = '👮'
      else if (typeLower.includes('chemical')) emoji = '⚠️'

      const style = markerStyles.incident

      const icon = L.divIcon({
        html: `<div class="flex items-center justify-center w-8 h-8 rounded-full text-base shadow-lg ${style.classes}">${emoji}</div>`,
        className: 'custom-leaflet-marker',
        iconSize: [32, 32],
        iconAnchor: [16, 16],
        popupAnchor: [0, -16],
      })

      const formattedTime = new Date(incident.created_at).toLocaleString()
      const priorityColor =
        incident.priority === 'Critical'
          ? 'text-red-500 font-bold'
          : incident.priority === 'High'
            ? 'text-amber-500 font-semibold'
            : incident.priority === 'Medium'
              ? 'text-yellow-400'
              : 'text-slate-300'

      const lMarker = L.marker(coords, { icon })
        .bindPopup(`
          <div class="text-slate-100 font-sans min-w-[200px]">
            <div class="font-bold text-sm text-red-500 mb-0.5">${incident.title}</div>
            <div class="text-[11px] text-slate-400 mb-2 border-b border-slate-700/50 pb-1.5">${incident.location}</div>
            <div class="space-y-1 text-xs">
              <div class="flex justify-between">
                <span class="text-slate-400">Priority:</span>
                <span class="${priorityColor}">${incident.priority}</span>
              </div>
              <div class="flex justify-between">
                <span class="text-slate-400">Status:</span>
                <span class="text-emerald-400 font-semibold">${incident.status}</span>
              </div>
              ${incident.description ? `
                <div class="mt-1 pt-1 border-t border-slate-800 text-slate-300 italic text-[11px]">
                  "${incident.description}"
                </div>
              ` : ''}
              <div class="text-[10px] text-slate-500 pt-1 text-right">${formattedTime}</div>
            </div>
          </div>
        `)

      if (onMarkerClickRef.current) {
        lMarker.on('click', () => {
          onMarkerClickRef.current?.({
            id: incident.id,
            type: 'incident',
            label: incident.title,
            lat: coords[0],
            lng: coords[1],
          })
        })
      }

      layer.addLayer(lMarker)
    })

    // C. Render Selected Location Pin (from Geolocation or Click)
    if (selectedLocation) {
      const match = selectedLocation.trim().match(/^(-?\d+\.\d+),\s*(-?\d+\.\d+)/)
      if (match) {
        const lat = parseFloat(match[1])
        const lng = parseFloat(match[2])
        const coords: [number, number] = [lat, lng]

        const icon = L.divIcon({
          html: `<div class="flex items-center justify-center w-8 h-8 rounded-full text-base bg-sky-950 border-2 border-sky-400 shadow-lg shadow-sky-500/20 animate-bounce">📍</div>`,
          className: 'custom-leaflet-marker',
          iconSize: [32, 32],
          iconAnchor: [16, 16],
          popupAnchor: [0, -16],
        })

        const lMarker = L.marker(coords, { icon })
          .bindPopup(`
            <div class="text-slate-100 font-sans text-xs">
              <div class="font-bold text-sky-400 mb-0.5">Selected Location</div>
              <div class="text-[10px] text-slate-400">${lat.toFixed(5)}, ${lng.toFixed(5)}</div>
            </div>
          `)

        layer.addLayer(lMarker)
        map.setView(coords, map.getZoom())
      }
    }
  }, [app.incidents.incidents, selectedLocation])

  return (
    <div className={`relative rounded-xl overflow-hidden border border-citizen-border ${className}`}>
      <div
        ref={mapContainerRef}
        className="w-full aspect-[16/10] min-h-[300px]"
        style={{ zIndex: 1 }}
      />

      {showLegend && (
        <div className="flex flex-wrap gap-4 p-3 bg-citizen-surface border-t border-citizen-border" style={{ zIndex: 2 }}>
          {Object.entries(markerStyles).map(([type, s]) => (
            <span key={type} className="flex items-center gap-1.5 text-xs text-citizen-muted">
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: s.color }} />
              {type.replace('-', ' ')}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}
