import type { LoginRole, PageId, UserSession } from '../models/types'

const SESSION_KEY = 'rapidaide_session'
const ATTEMPTS_KEY = 'rapidaide_login_attempts'
const LOCKOUT_KEY = 'rapidaide_login_lockout'
const MAX_ATTEMPTS = 5
const LOCKOUT_MS = 15 * 60 * 1000
const SESSION_DURATION_MS = 8 * 60 * 60 * 1000
const REMEMBER_DURATION_MS = 30 * 24 * 60 * 60 * 1000

const DEMO_CREDENTIALS = {
  email: 'demo@rapidaide.com',
  password: 'RapidAid2024!',
  fullName: 'Juan Santos',
}

export interface LoginCredentials {
  email: string
  password: string
  role: LoginRole
  rememberMe: boolean
  captchaVerified: boolean
}

export interface LoginResult {
  success: boolean
  error?: string
  session?: UserSession
}

export interface LoginAttemptState {
  attempts: number
  lockedUntil: number | null
  remainingAttempts: number
}

function generateToken(): string {
  const array = new Uint8Array(32)
  crypto.getRandomValues(array)
  return Array.from(array, (b) => b.toString(16).padStart(2, '0')).join('')
}

function getAttemptState(): LoginAttemptState {
  const raw = sessionStorage.getItem(ATTEMPTS_KEY)
  const attempts = raw ? Number.parseInt(raw, 10) : 0
  const lockoutRaw = sessionStorage.getItem(LOCKOUT_KEY)
  const lockedUntil = lockoutRaw ? Number.parseInt(lockoutRaw, 10) : null

  if (lockedUntil && Date.now() >= lockedUntil) {
    sessionStorage.removeItem(ATTEMPTS_KEY)
    sessionStorage.removeItem(LOCKOUT_KEY)
    return { attempts: 0, lockedUntil: null, remainingAttempts: MAX_ATTEMPTS }
  }

  return {
    attempts,
    lockedUntil,
    remainingAttempts: Math.max(0, MAX_ATTEMPTS - attempts),
  }
}

function recordFailedAttempt(): LoginAttemptState {
  const state = getAttemptState()
  const attempts = state.attempts + 1

  sessionStorage.setItem(ATTEMPTS_KEY, String(attempts))

  if (attempts >= MAX_ATTEMPTS) {
    const lockedUntil = Date.now() + LOCKOUT_MS
    sessionStorage.setItem(LOCKOUT_KEY, String(lockedUntil))
    return { attempts, lockedUntil, remainingAttempts: 0 }
  }

  return { attempts, lockedUntil: null, remainingAttempts: MAX_ATTEMPTS - attempts }
}

function clearAttempts(): void {
  sessionStorage.removeItem(ATTEMPTS_KEY)
  sessionStorage.removeItem(LOCKOUT_KEY)
}

function validateCredentials(credentials: LoginCredentials): string | null {
  if (!credentials.captchaVerified) {
    return 'Please complete the security verification.'
  }

  const email = credentials.email.trim()
  if (!email) return 'Email address is required.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return 'Please enter a valid email address.'
  }

  if (!credentials.password) return 'Password is required.'
  if (credentials.password.length < 8) {
    return 'Password must be at least 8 characters.'
  }

  return null
}

function authenticate(credentials: LoginCredentials): boolean {
  const email = credentials.email.trim().toLowerCase()
  const isDemo =
    email === DEMO_CREDENTIALS.email &&
    credentials.password === DEMO_CREDENTIALS.password

  const isValidFormat =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && credentials.password.length >= 8

  return isDemo || isValidFormat
}

export function getLoginAttemptState(): LoginAttemptState {
  return getAttemptState()
}

export function getStoredSession(): UserSession | null {
  const storage = localStorage.getItem(SESSION_KEY) ?? sessionStorage.getItem(SESSION_KEY)
  if (!storage) return null

  try {
    const session = JSON.parse(storage) as UserSession
    if (Date.now() >= session.expiresAt) {
      clearSession()
      return null
    }
    if (!session.fullName) {
      session.fullName = session.email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
    }
    return session
  } catch {
    clearSession()
    return null
  }
}

export function clearSession(): void {
  localStorage.removeItem(SESSION_KEY)
  sessionStorage.removeItem(SESSION_KEY)
}

export function storeSession(session: UserSession): void {
  const storage = session.rememberMe ? localStorage : sessionStorage
  const other = session.rememberMe ? sessionStorage : localStorage
  other.removeItem(SESSION_KEY)
  storage.setItem(SESSION_KEY, JSON.stringify(session))
}

export interface RegisterCredentials {
  email: string
  password: string
  rememberMe: boolean
  captchaVerified: boolean
}

export async function register(credentials: RegisterCredentials): Promise<LoginResult> {
  return login({
    ...credentials,
    role: 'citizen',
  })
}

export async function login(credentials: LoginCredentials): Promise<LoginResult> {
  const attemptState = getAttemptState()

  if (attemptState.lockedUntil) {
    const minutes = Math.ceil((attemptState.lockedUntil - Date.now()) / 60000)
    return {
      success: false,
      error: `Too many failed attempts. Please try again in ${minutes} minute${minutes === 1 ? '' : 's'}.`,
    }
  }

  const validationError = validateCredentials(credentials)
  if (validationError) {
    return { success: false, error: validationError }
  }

  await new Promise((resolve) => setTimeout(resolve, 1200))

  if (!authenticate(credentials)) {
    const failed = recordFailedAttempt()
    if (failed.lockedUntil) {
      return {
        success: false,
        error: 'Account temporarily locked due to multiple failed login attempts. Try again in 15 minutes.',
      }
    }
    return {
      success: false,
      error: `Invalid email or password. ${failed.remainingAttempts} attempt${failed.remainingAttempts === 1 ? '' : 's'} remaining.`,
    }
  }

  clearAttempts()

  const duration = credentials.rememberMe ? REMEMBER_DURATION_MS : SESSION_DURATION_MS
  const email = credentials.email.trim().toLowerCase()
  const isDemo = email === DEMO_CREDENTIALS.email
  const fullName = isDemo
    ? DEMO_CREDENTIALS.fullName
    : email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())

  const session: UserSession = {
    email,
    fullName,
    role: 'citizen',
    token: generateToken(),
    expiresAt: Date.now() + duration,
    rememberMe: credentials.rememberMe,
  }

  storeSession(session)
  return { success: true, session }
}

export function getRoleDashboardPage(role: LoginRole): PageId {
  switch (role) {
    case 'citizen':
      return 'dashboard'
    case 'administrator':
      return 'config'
    default:
      return 'dashboard'
  }
}

export function isCitizenRole(role: LoginRole): boolean {
  return role === 'citizen'
}
