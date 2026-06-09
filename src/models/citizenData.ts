import type { IncidentStatus } from './types'

export type AlertCategory =
  | 'weather'
  | 'flood'
  | 'earthquake'
  | 'road'
  | 'community'

export type AlertPriority = 'critical' | 'high' | 'medium' | 'low'

export interface EmergencyAlert {
  id: number
  title: string
  category: AlertCategory
  priority: AlertPriority
  message: string
  issuedAt: string
  read: boolean
  region: string
}

export interface HotlineContact {
  id: number
  name: string
  number: string
  icon: string
  location: string
  description: string
  available: string
}

export interface SafetyResource {
  id: number
  title: string
  category: string
  description: string
  icon: string
  type: 'guide' | 'video' | 'infographic' | 'download'
  duration?: string
}

export interface CitizenNotification {
  id: number
  title: string
  message: string
  type: 'status' | 'warning' | 'community' | 'safety'
  read: boolean
  createdAt: string
}

export interface MapMarker {
  id: number
  type: 'incident' | 'safe-zone' | 'evacuation' | 'hospital' | 'fire' | 'police'
  label: string
  lat: number
  lng: number
}

export const TRACKING_STEPS: { key: IncidentStatus | string; label: string }[] = [
  { key: 'Pending', label: 'Report Submitted' },
  { key: 'verification', label: 'Verification' },
  { key: 'review', label: 'Dispatcher Review' },
  { key: 'assigned', label: 'Responder Assigned' },
  { key: 'Dispatched', label: 'Team En Route' },
  { key: 'Resolved', label: 'Incident Resolved' },
]

export const EMERGENCY_TYPES = [
  'Fire',
  'Medical',
  'Police Assistance',
  'Rescue Operation',
  'Flood',
  'Earthquake',
  'Traffic Accident',
  'Chemical Hazard',
  'Other',
] as const

export const emergencyAlerts: EmergencyAlert[] = [
  {
    id: 1,
    title: 'Heavy Rainfall Warning — Bukidnon',
    category: 'weather',
    priority: 'high',
    message: 'PAGASA has issued a yellow rainfall warning. Expect moderate to heavy rains in the next 6 hours.',
    issuedAt: new Date(Date.now() - 3600000).toISOString(),
    read: false,
    region: 'Valencia City',
  },
  {
    id: 2,
    title: 'Flood Watch — Pulangi River Basin',
    category: 'flood',
    priority: 'critical',
    message: 'Water levels rising rapidly. Residents in low-lying areas should prepare for evacuation.',
    issuedAt: new Date(Date.now() - 7200000).toISOString(),
    read: false,
    region: 'Valencia City',
  },
  {
    id: 3,
    title: 'Magnitude 4.2 Earthquake Advisory',
    category: 'earthquake',
    priority: 'medium',
    message: 'Minor earthquake recorded. No tsunami threat. Check structures for damage.',
    issuedAt: new Date(Date.now() - 14400000).toISOString(),
    read: true,
    region: 'Valencia City',
  },
  {
    id: 4,
    title: 'Sayre Highway Lane Closure',
    category: 'road',
    priority: 'high',
    message: 'Two lanes closed due to ongoing rescue operation. Use alternate routes.',
    issuedAt: new Date(Date.now() - 1800000).toISOString(),
    read: false,
    region: 'Valencia City',
  },
  {
    id: 5,
    title: 'Community Drill — Barangay Poblacion',
    category: 'community',
    priority: 'low',
    message: 'Scheduled emergency evacuation drill this Saturday, 8:00 AM. Participation encouraged.',
    issuedAt: new Date(Date.now() - 86400000).toISOString(),
    read: true,
    region: 'Valencia City',
  },
]

export const hotlineContacts: HotlineContact[] = [
  {
    id: 1,
    name: 'National Emergency Hotline',
    number: '911',
    icon: '🚨',
    location: 'Nationwide',
    description: '24/7 unified emergency response hotline',
    available: '24/7',
  },
  {
    id: 2,
    name: 'Philippine National Police',
    number: '117',
    icon: '🚔',
    location: 'Nationwide',
    description: 'Police assistance and crime reporting',
    available: '24/7',
  },
  {
    id: 3,
    name: 'Bureau of Fire Protection',
    number: '(02) 8426-0219',
    icon: '🚒',
    location: 'Metro Manila',
    description: 'Fire emergencies and rescue operations',
    available: '24/7',
  },
  {
    id: 4,
    name: 'Ambulance Services',
    number: '143',
    icon: '🚑',
    location: 'Nationwide',
    description: 'Medical emergencies and ambulance dispatch',
    available: '24/7',
  },
  {
    id: 5,
    name: 'PDRRMC Bukidnon',
    number: '(088) 813-2947',
    icon: '🏛️',
    location: 'Malaybalay City, Bukidnon',
    description: 'Provincial disaster risk reduction and management',
    available: '24/7',
  },
  {
    id: 6,
    name: 'Valencia City LGU Emergency',
    number: '(088) 828-5678',
    icon: '🏙️',
    location: 'Valencia City Hall',
    description: 'Local government emergency response unit',
    available: 'Mon–Sun 24/7',
  },
]

export const safetyResources: SafetyResource[] = [
  {
    id: 1,
    title: 'First Aid Essentials',
    category: 'Medical',
    description: 'Step-by-step guide for treating common injuries during emergencies.',
    icon: '🩹',
    type: 'guide',
  },
  {
    id: 2,
    title: 'Disaster Preparedness Kit',
    category: 'Preparedness',
    description: 'Complete checklist for building your family go-bag.',
    icon: '🎒',
    type: 'download',
  },
  {
    id: 3,
    title: 'Emergency Evacuation Procedures',
    category: 'Evacuation',
    description: 'Know your routes, assembly points, and evacuation protocols.',
    icon: '🚪',
    type: 'guide',
  },
  {
    id: 4,
    title: 'Fire Safety at Home',
    category: 'Fire Safety',
    description: 'Prevention tips, extinguisher use, and escape planning.',
    icon: '🔥',
    type: 'infographic',
  },
  {
    id: 5,
    title: 'CPR & AED Instructions',
    category: 'Medical',
    description: 'Video demonstration of hands-only CPR and AED usage.',
    icon: '❤️',
    type: 'video',
    duration: '8 min',
  },
  {
    id: 6,
    title: 'Community Safety Programs',
    category: 'Community',
    description: 'Join local barangay safety initiatives and training sessions.',
    icon: '🤝',
    type: 'guide',
  },
]

export const citizenNotifications: CitizenNotification[] = [
  {
    id: 1,
    title: 'Report Status Updated',
    message: 'Your fire incident report #0001 is now Active — responders dispatched.',
    type: 'status',
    read: false,
    createdAt: new Date(Date.now() - 300000).toISOString(),
  },
  {
    id: 2,
    title: 'Flood Warning Issued',
    message: 'Heavy rainfall expected in your area. Stay alert and avoid low-lying roads.',
    type: 'warning',
    read: false,
    createdAt: new Date(Date.now() - 3600000).toISOString(),
  },
  {
    id: 3,
    title: 'Community Alert',
    message: 'Barangay evacuation drill scheduled for Saturday at 8:00 AM.',
    type: 'community',
    read: true,
    createdAt: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: 4,
    title: 'Safety Advisory',
    message: 'Updated fire safety guidelines available in Safety Resources.',
    type: 'safety',
    read: true,
    createdAt: new Date(Date.now() - 172800000).toISOString(),
  },
]

export const mapMarkers: MapMarker[] = [
  { id: 1, type: 'police', label: 'Valencia City Police Station', lat: 7.903505, lng: 125.0891612 },
  { id: 2, type: 'police', label: 'Valencia Police Patrol Unit', lat: 7.931249, lng: 125.097800 },
  { id: 3, type: 'hospital', label: 'Medidas Medical Center', lat: 7.904943, lng: 125.084606 },
  { id: 4, type: 'hospital', label: 'Laviña General Hospital, Inc.', lat: 7.907890, lng: 125.092540 },
  { id: 5, type: 'hospital', label: 'Adventist Medical Center-Valencia City', lat: 7.941040, lng: 124.984892 },
  { id: 6, type: 'hospital', label: 'Esther Hospital', lat: 7.911220, lng: 125.093040 },
]

export const monthlyReportData = [
  { month: 'Jan', count: 12 },
  { month: 'Feb', count: 18 },
  { month: 'Mar', count: 15 },
  { month: 'Apr', count: 22 },
  { month: 'May', count: 28 },
  { month: 'Jun', count: 19 },
]

export const categoryReportData = [
  { category: 'Fire', count: 24, color: '#DC2626' },
  { category: 'Medical', count: 38, color: '#16A34A' },
  { category: 'Accident', count: 31, color: '#F59E0B' },
  { category: 'Flood', count: 18, color: '#3B82F6' },
  { category: 'Other', count: 12, color: '#94A3B8' },
]
