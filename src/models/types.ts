export type IncidentPriority = 'Critical' | 'High' | 'Medium' | 'Low'
export type IncidentStatus = 'Pending' | 'Active' | 'Dispatched' | 'Resolved'
export type IncidentType =
  | 'Fire'
  | 'Medical'
  | 'Accident'
  | 'Flood'
  | 'Earthquake'
  | 'Chemical'
  | 'Crime'
  | 'Other'

export type UnitType = 'Fire' | 'Medical' | 'Police' | 'Rescue' | 'Other'
export type UnitStatus = 'Available' | 'Deployed' | 'Offline'

export type PageId = 'dashboard' | 'incidents' | 'report' | 'units' | 'config'
export type CitizenPageId =
  | 'overview'
  | 'report'
  | 'my-reports'
  | 'updates'
  | 'hotlines'
  | 'safety'
  | 'community'
  | 'notifications'
  | 'settings'
export type AppViewMode = 'landing' | 'login' | 'app'
export type LoginRole = 'citizen' | 'responder' | 'administrator'

export interface UserSession {
  email: string
  fullName: string
  role: LoginRole
  token: string
  expiresAt: number
  rememberMe: boolean
}

export interface Incident {
  id: number
  title: string
  type: IncidentType | string
  priority: IncidentPriority | string
  status: IncidentStatus | string
  location: string
  latitude?: number | null
  longitude?: number | null
  reporter_name?: string | null
  contact?: string | null
  description?: string | null
  created_at: string
  updated_at?: string
}

export interface IncidentInput {
  title: string
  type: string
  priority: string
  status: string
  location: string
  latitude?: number
  longitude?: number
  reporter_name?: string
  contact?: string
  description?: string
}

export interface ResponseUnit {
  id: number
  unit_name: string
  unit_type: UnitType | string
  status: UnitStatus | string
  location?: string | null
  personnel: number
  created_at?: string
}

export interface IncidentFilters {
  status?: string
  priority?: string
}

export interface IncidentStats {
  critical: number
  active: number
  resolved: number
  unitsDeployed: number
  unitsTotal: number
}

export interface ToastMessage {
  id: number
  title: string
  message: string
  isError?: boolean
}

export interface ActivityItem {
  icon: string
  iconClass: string
  text: string
  time: string
}
