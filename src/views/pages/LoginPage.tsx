import { useEffect } from 'react'
import { useTheme } from '../components/landing/useTheme'
import { EmergencyHotlineBanner } from '../components/login/EmergencyHotlineBanner'
import { LoginBrandingPanel } from '../components/login/LoginBrandingPanel'
import { LoginFooter } from '../components/login/LoginFooter'
import { LoginFormPanel } from '../components/login/LoginFormPanel'
import { LoginIllustration } from '../components/login/LoginIllustration'

export function LoginPage() {
  useTheme()

  useEffect(() => {
    document.title = 'Sign In — RapidAid Emergency Response Management System'
    return () => {
      document.title = 'RapidAid — Emergency Response Management System'
    }
  }, [])

  return (
    <div className="login-page min-h-screen flex flex-col">
      <a
        href="#login-form"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-emergency-red focus:text-white focus:rounded"
      >
        Skip to login form
      </a>

      <EmergencyHotlineBanner />

      <div className="flex-1 flex flex-col lg:flex-row">
        {/* Left branding panel — hidden on small mobile, shown from md */}
        <div className="login-branding-panel hidden md:flex lg:w-[52%] xl:w-1/2 relative">
          <LoginBrandingPanel />
        </div>

        {/* Mobile branding header */}
        <div className="md:hidden login-branding-panel px-6 pt-8 pb-4 text-center">
          <p className="font-display text-2xl font-black tracking-wide text-white">
            RAPID<span className="text-emergency-red">AID</span>
          </p>
          <p className="mt-2 text-sm text-slate-300">
            Emergency Response Management System
          </p>
          <div className="mt-6 max-w-xs mx-auto">
            <LoginIllustration />
          </div>
        </div>

        {/* Right form panel */}
        <div
          id="login-form"
          className="login-form-panel flex-1 lg:w-[48%] xl:w-1/2 relative bg-login-bg"
        >
          <LoginFormPanel />
        </div>
      </div>

      <LoginFooter />
    </div>
  )
}
