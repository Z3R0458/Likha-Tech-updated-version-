import type {
  AppViewMode,
  CitizenPageId,
  IncidentInput,
  PageId,
  ToastMessage,
  UserSession,
} from '../models/types'
import {
  citizenNotifications as defaultNotifications,
  emergencyAlerts as defaultAlerts,
} from '../models/citizenData'
import type { CitizenNotification, EmergencyAlert } from '../models/citizenData'
import {
  clearSession,
  getRoleDashboardPage,
  getStoredSession,
  login,
  register,
  type LoginCredentials,
  type RegisterCredentials,
} from '../services/authService'
import { IncidentController } from './IncidentController'
import { SupabaseController } from './SupabaseController'
import { UnitController } from './UnitController'

type Listener = () => void

export class AppController {
  readonly supabase = new SupabaseController()
  readonly units: UnitController
  readonly incidents: IncidentController

  viewMode: AppViewMode = 'landing'
  currentPage: PageId = 'dashboard'
  citizenPage: CitizenPageId = 'overview'
  session: UserSession | null = null
  toasts: ToastMessage[] = []
  alerts: EmergencyAlert[] = [...defaultAlerts]
  notifications: CitizenNotification[] = [...defaultNotifications]
  sidebarOpen = false
  revision = 0
  private toastId = 0
  private listeners = new Set<Listener>()

  constructor() {
    this.units = new UnitController(this.supabase)
    this.incidents = new IncidentController(this.supabase, this.units)
  }

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener)
    return () => this.listeners.delete(listener)
  }

  private notify(): void {
    this.revision++
    this.listeners.forEach((l) => l())
  }

  async init(): Promise<void> {
    this.session = getStoredSession()
    await Promise.all([this.incidents.load(), this.units.load()])
    this.notify()
  }

  showLogin(): void {
    this.viewMode = 'login'
    this.notify()
  }

  private async completeAuth(
    result: Awaited<ReturnType<typeof login>>,
    welcomeTitle: string,
    welcomeMessage: string,
  ): Promise<boolean> {
    if (!result.success) {
      this.showToast('Authentication failed', result.error ?? 'Unable to sign in.', true)
      return false
    }

    this.session = result.session ?? null
    const role = result.session?.role ?? 'citizen'
    const page = getRoleDashboardPage(role)
    this.viewMode = 'app'
    this.currentPage = page
    if (role === 'citizen') {
      this.citizenPage = 'overview'
    }
    this.showToast(welcomeTitle, welcomeMessage)
    this.notify()
    void this.refreshIncidents()
    if (role !== 'citizen') {
      void this.refreshUnits()
    }
    return true
  }

  async authenticateUser(credentials: LoginCredentials): Promise<boolean> {
    const result = await login({ ...credentials, role: 'citizen' })
    return this.completeAuth(result, 'Welcome back', 'You are signed in to your citizen account.')
  }

  async registerUser(credentials: RegisterCredentials): Promise<boolean> {
    const result = await register(credentials)
    return this.completeAuth(result, 'Account created', 'Your citizen account is ready.')
  }

  logout(): void {
    clearSession()
    this.session = null
    this.viewMode = 'login'
    this.notify()
    this.showToast('Signed out', 'Your session has been ended securely.')
  }

  enterApp(page: PageId = 'dashboard'): void {
    if (!this.session) {
      this.showLogin()
      return
    }
    this.viewMode = 'app'
    if (this.session.role === 'citizen') {
      const citizenMap: Partial<Record<PageId, CitizenPageId>> = {
        report: 'report',
        dashboard: 'overview',
        incidents: 'my-reports',
      }
      this.citizenPage = citizenMap[page] ?? 'overview'
    } else {
      this.currentPage = page
    }
    this.notify()
    void this.refreshIncidents()
    if (this.session.role !== 'citizen') {
      void this.refreshUnits()
    }
  }

  showLanding(): void {
    this.viewMode = 'landing'
    this.notify()
  }

  setPage(page: PageId): void {
    this.currentPage = page
    this.notify()
    if (page === 'incidents' || page === 'dashboard') {
      void this.refreshIncidents()
    }
    if (page === 'units' || page === 'dashboard') {
      void this.refreshUnits()
    }
  }

  setCitizenPage(page: CitizenPageId): void {
    this.citizenPage = page
    this.sidebarOpen = false
    this.notify()
    if (page === 'overview' || page === 'my-reports' || page === 'report') {
      void this.refreshIncidents()
    }
  }

  toggleSidebar(): void {
    this.sidebarOpen = !this.sidebarOpen
    this.notify()
  }

  closeSidebar(): void {
    this.sidebarOpen = false
    this.notify()
  }

  markNotificationRead(id: number): void {
    this.notifications = this.notifications.map((n) =>
      n.id === id ? { ...n, read: true } : n,
    )
    this.notify()
  }

  markAllNotificationsRead(): void {
    this.notifications = this.notifications.map((n) => ({ ...n, read: true }))
    this.notify()
  }

  markAlertRead(id: number): void {
    this.alerts = this.alerts.map((a) => (a.id === id ? { ...a, read: true } : a))
    this.notify()
  }

  getMyIncidents() {
    const name = this.session?.fullName ?? ''
    const email = this.session?.email ?? ''
    return this.incidents.incidents.filter(
      (i) =>
        i.reporter_name === name ||
        i.contact === email ||
        i.reporter_name?.toLowerCase().includes(name.split(' ')[0]?.toLowerCase() ?? ''),
    )
  }

  get unreadNotificationCount(): number {
    return this.notifications.filter((n) => !n.read).length
  }

  get unreadAlertCount(): number {
    return this.alerts.filter((a) => !a.read).length
  }

  async refreshIncidents(filters?: { status?: string; priority?: string }): Promise<void> {
    try {
      await this.incidents.load(filters)
    } catch (e) {
      this.showToast('Fetch error', e instanceof Error ? e.message : 'Unknown error', true)
    }
    this.notify()
  }

  async refreshUnits(): Promise<void> {
    try {
      await this.units.load()
    } catch {
      // demo fallback handled in model
    }
    this.notify()
  }

  connectDatabase(url: string, key: string): void {
    if (!url || !key) {
      this.showToast('Missing credentials', 'Enter both Project URL and Anon Key.', true)
      return
    }
    try {
      this.supabase.connect(url, key)
      this.showToast('Connected!', 'Supabase database connected successfully.')
      void this.init()
    } catch (e) {
      this.showToast('Connection failed', e instanceof Error ? e.message : 'Unknown error', true)
    }
  }

  disconnectDatabase(): void {
    this.supabase.disconnect()
    this.showToast('Disconnected', 'Now running in demo mode.')
    void this.init()
  }

  async submitIncident(input: IncidentInput): Promise<boolean> {
    if (!input.title.trim() || !input.location.trim()) {
      this.showToast('Required fields', 'Please fill in title and location.', true)
      return false
    }
    try {
      await this.incidents.create(input)
      this.showToast('Incident Reported!', `${input.type} incident at ${input.location} has been logged.`)
      await this.refreshIncidents()
      if (this.session?.role === 'citizen') {
        this.setCitizenPage('my-reports')
      } else {
        this.setPage('incidents')
      }
      return true
    } catch (e) {
      this.showToast('Save failed', e instanceof Error ? e.message : 'Unknown error', true)
      return false
    }
  }

  async quickReport(type: string, priority: string, location: string, latitude?: number, longitude?: number): Promise<boolean> {
    if (!location.trim()) {
      this.showToast('Location required', 'Enter incident location.', true)
      return false
    }
    try {
      await this.incidents.create({
        title: `${type} Incident`,
        type,
        priority,
        status: 'Pending',
        location,
        latitude,
        longitude,
      })
      this.showToast('Alert Dispatched!', `${type} — ${location}`)
      await this.refreshIncidents()
      return true
    } catch (e) {
      this.showToast('Save failed', e instanceof Error ? e.message : 'Unknown error', true)
      return false
    }
  }

  async updateIncidentStatus(id: number, status: string): Promise<void> {
    try {
      await this.incidents.updateStatus(id, status)
      this.showToast('Status Updated', `Incident #${String(id).padStart(4, '0')} → ${status}`)
      await this.refreshIncidents()
    } catch (e) {
      this.showToast('Update failed', e instanceof Error ? e.message : 'Unknown error', true)
    }
  }

  viewIncident(id: number): void {
    const inc = this.incidents.findById(id)
    if (!inc) return
    this.showToast(
      `#${String(id).padStart(4, '0')} — ${inc.type}`,
      `${inc.location} | Priority: ${inc.priority} | ${inc.description ?? 'No description.'}`,
    )
  }

  showToast(title: string, message: string, isError = false): void {
    const id = ++this.toastId
    this.toasts = [...this.toasts, { id, title, message, isError }]
    this.notify()
    setTimeout(() => {
      this.toasts = this.toasts.filter((t) => t.id !== id)
      this.notify()
    }, 4000)
  }
}
