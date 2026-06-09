import { useCallback, useId, useState } from 'react'
import { motion } from 'framer-motion'
import { useAppState } from '../../../context/AppContext'
import { getLoginAttemptState } from '../../../services/authService'
import { MoonIcon, SunIcon } from '../landing/icons'
import { useTheme } from '../landing/useTheme'
import {
  EmailIcon,
  EyeIcon,
  EyeOffIcon,
  GoogleIcon,
  LockIcon,
  SpinnerIcon,
} from './icons'

interface FieldErrors {
  email?: string
  password?: string
  captcha?: string
  form?: string
}

function validateEmail(email: string): string | undefined {
  if (!email.trim()) return 'Email address is required.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    return 'Please enter a valid email address.'
  }
  return undefined
}

function validatePassword(password: string): string | undefined {
  if (!password) return 'Password is required.'
  if (password.length < 8) return 'Password must be at least 8 characters.'
  return undefined
}

export function LoginFormPanel() {
  const app = useAppState()
  const { isDark, toggle } = useTheme()
  const formId = useId()

  const [isRegistering, setIsRegistering] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [captchaVerified, setCaptchaVerified] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [touched, setTouched] = useState<Record<string, boolean>>({})

  const attemptState = getLoginAttemptState()
  const isLocked = Boolean(attemptState.lockedUntil)

  const validateForm = useCallback((): FieldErrors => {
    const next: FieldErrors = {}
    const emailError = validateEmail(email)
    const passwordError = validatePassword(password)
    if (emailError) next.email = emailError
    if (passwordError) next.password = passwordError
    if (!captchaVerified) next.captcha = 'Please complete the security verification.'
    return next
  }, [email, password, captchaVerified])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setTouched({ email: true, password: true, captcha: true })

    const validationErrors = validateForm()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    if (isLocked) return

    setErrors({})
    setLoading(true)

    const credentials = {
      email: email.trim(),
      password,
      rememberMe,
      captchaVerified,
    }

    const success = isRegistering
      ? await app.registerUser(credentials)
      : await app.authenticateUser({ ...credentials, role: 'citizen' })

    setLoading(false)
    if (!success) {
      setErrors({
        form: isRegistering
          ? 'Registration failed. Please check your details and try again.'
          : 'Sign in failed. Please check your credentials and try again.',
      })
    }
  }

  const handleGoogleLogin = () => {
    app.showToast('Coming soon', 'Google sign-in will be available in a future release.')
  }

  const handleForgotPassword = () => {
    app.showToast('Password reset', 'A reset link will be sent to your registered email.')
  }

  const toggleAuthMode = () => {
    setIsRegistering((prev) => !prev)
    setErrors({})
    setTouched({})
  }

  return (
    <div className="flex flex-col justify-center h-full px-6 py-10 sm:px-10 lg:px-12 xl:px-16">
      <div className="flex items-center justify-end mb-6 lg:mb-0 lg:absolute lg:top-6 lg:right-6">
        <button
          type="button"
          onClick={toggle}
          className="p-2.5 rounded-xl text-login-muted hover:text-login-text hover:bg-login-surface transition-colors"
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {isDark ? <SunIcon /> : <MoonIcon />}
        </button>
      </div>

      <motion.div
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="w-full max-w-md mx-auto"
      >
        <div className="login-glass-card rounded-2xl p-6 sm:p-8 shadow-xl">
          <div className="mb-8">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-login-text">
              {isRegistering ? 'Create Account' : 'Welcome Back'}
            </h2>
            <p className="mt-2 text-sm text-login-muted">
              {isRegistering
                ? 'Register as a citizen to report emergencies with RapidAid'
                : 'Sign in to continue to RapidAid'}
            </p>
          </div>

          {errors.form && (
            <div
              role="alert"
              className="mb-5 rounded-xl border border-emergency-red/30 bg-emergency-red/10 px-4 py-3 text-sm text-emergency-red"
            >
              {errors.form}
            </div>
          )}

          {isLocked && (
            <div
              role="alert"
              className="mb-5 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-600 dark:text-amber-400"
            >
              Account temporarily locked. Please try again later.
            </div>
          )}

          <form id={formId} onSubmit={handleSubmit} noValidate className="space-y-5">
            {/* Email */}
            <div>
              <label htmlFor={`${formId}-email`} className="block text-sm font-medium text-login-text mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-login-muted pointer-events-none">
                  <EmailIcon />
                </span>
                <input
                  id={`${formId}-email`}
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (errors.email) setErrors((err) => ({ ...err, email: undefined }))
                  }}
                  onBlur={() => {
                    setTouched((t) => ({ ...t, email: true }))
                    const emailError = validateEmail(email)
                    if (emailError) setErrors((e) => ({ ...e, email: emailError }))
                  }}
                  aria-invalid={Boolean(touched.email && errors.email)}
                  aria-describedby={errors.email ? `${formId}-email-error` : undefined}
                  className="login-input w-full pl-11 pr-4 py-3 rounded-xl text-sm"
                  placeholder="you@example.com"
                />
              </div>
              {touched.email && errors.email && (
                <p id={`${formId}-email-error`} className="mt-1.5 text-xs text-emergency-red" role="alert">
                  {errors.email}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label htmlFor={`${formId}-password`} className="block text-sm font-medium text-login-text mb-1.5">
                Password
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-login-muted pointer-events-none">
                  <LockIcon />
                </span>
                <input
                  id={`${formId}-password`}
                  type={showPassword ? 'text' : 'password'}
                  autoComplete={isRegistering ? 'new-password' : 'current-password'}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value)
                    if (errors.password) setErrors((err) => ({ ...err, password: undefined }))
                  }}
                  onBlur={() => {
                    setTouched((t) => ({ ...t, password: true }))
                    const passwordError = validatePassword(password)
                    if (passwordError) setErrors((e) => ({ ...e, password: passwordError }))
                  }}
                  aria-invalid={Boolean(touched.password && errors.password)}
                  aria-describedby={errors.password ? `${formId}-password-error` : undefined}
                  className="login-input w-full pl-11 pr-12 py-3 rounded-xl text-sm"
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-lg text-login-muted hover:text-login-text transition-colors"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOffIcon /> : <EyeIcon />}
                </button>
              </div>
              {touched.password && errors.password && (
                <p id={`${formId}-password-error`} className="mt-1.5 text-xs text-emergency-red" role="alert">
                  {errors.password}
                </p>
              )}
            </div>

            {/* Remember & Forgot */}
            <div className="flex items-center justify-between gap-4">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="login-checkbox w-4 h-4 rounded"
                />
                <span className="text-sm text-login-muted group-hover:text-login-text transition-colors">
                  Remember Me
                </span>
              </label>
              <button
                type="button"
                onClick={handleForgotPassword}
                className="text-sm font-medium text-emergency-red hover:text-emergency-red-dark transition-colors"
              >
                Forgot Password?
              </button>
            </div>

            {/* CAPTCHA placeholder */}
            <div
              className={`login-captcha rounded-xl p-4 border ${
                touched.captcha && errors.captcha ? 'border-emergency-red/50' : 'border-login-border'
              }`}
            >
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={captchaVerified}
                  onChange={(e) => {
                    setCaptchaVerified(e.target.checked)
                    setTouched((t) => ({ ...t, captcha: true }))
                    if (errors.captcha) setErrors((err) => ({ ...err, captcha: undefined }))
                  }}
                  className="login-checkbox w-4 h-4 rounded mt-0.5"
                  aria-describedby={`${formId}-captcha-desc`}
                />
                <div>
                  <span className="text-sm font-medium text-login-text block">
                    Verify you&apos;re human
                  </span>
                  <span id={`${formId}-captcha-desc`} className="text-xs text-login-muted mt-0.5 block">
                    Security verification placeholder — reCAPTCHA integration ready
                  </span>
                </div>
              </label>
              {touched.captcha && errors.captcha && (
                <p className="mt-2 text-xs text-emergency-red" role="alert">
                  {errors.captcha}
                </p>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading || isLocked}
              className="login-btn-primary w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-display font-bold tracking-wider uppercase text-sm transition-all disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <SpinnerIcon />
                  <span>{isRegistering ? 'Creating Account...' : 'Signing In...'}</span>
                </>
              ) : isRegistering ? (
                'Create Citizen Account'
              ) : (
                'Sign In'
              )}
            </button>

            <div className="relative flex items-center gap-4 py-1">
              <div className="flex-1 h-px bg-login-border" />
              <span className="text-xs text-login-muted uppercase tracking-wider">or</span>
              <div className="flex-1 h-px bg-login-border" />
            </div>

            <button
              type="button"
              onClick={handleGoogleLogin}
              disabled={loading}
              className="login-btn-secondary w-full flex items-center justify-center gap-3 py-3 rounded-xl text-sm font-medium transition-all disabled:opacity-60"
            >
              <GoogleIcon />
              Login with Google
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-login-border space-y-3 text-center">
            <p className="text-sm text-login-muted">
              {isRegistering ? (
                <>
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={toggleAuthMode}
                    className="font-semibold text-emergency-red hover:text-emergency-red-dark transition-colors"
                  >
                    Sign in
                  </button>
                </>
              ) : (
                <>
                  Don&apos;t have an account?{' '}
                  <button
                    type="button"
                    onClick={toggleAuthMode}
                    className="font-semibold text-emergency-red hover:text-emergency-red-dark transition-colors"
                  >
                    Register
                  </button>
                </>
              )}
            </p>
            <button
              type="button"
              onClick={() => app.showLanding()}
              className="text-sm text-login-muted hover:text-login-text transition-colors"
            >
              ← Return to Home
            </button>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-login-muted">
          Demo: <span className="font-mono">demo@rapidaide.com</span> /{' '}
          <span className="font-mono">RapidAid2024!</span>
        </p>
      </motion.div>
    </div>
  )
}
