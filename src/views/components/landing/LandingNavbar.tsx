import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAppState } from '../../../context/AppContext'
import { CloseIcon, MenuIcon, MoonIcon, SunIcon } from './icons'
import { useTheme } from './useTheme'

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#features', label: 'Features' },
  { href: '#services', label: 'Emergency Services' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]

export function LandingNavbar() {
  const app = useAppState()
  const { isDark, toggle } = useTheme()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNav = (href: string) => {
    setMobileOpen(false)
    const el = document.querySelector(href)
    el?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'landing-nav-scrolled py-3' : 'py-5'
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:bg-emergency-red focus:text-white focus:rounded"
      >
        Skip to main content
      </a>

      <nav
        className="landing-glass mx-4 sm:mx-6 lg:mx-8 max-w-7xl lg:mx-auto rounded-2xl px-4 sm:px-6 h-16 flex items-center justify-between"
        aria-label="Main navigation"
      >
        <button
          type="button"
          onClick={() => handleNav('#home')}
          className="font-display text-2xl font-black tracking-wide text-landing-text hover:opacity-90 transition-opacity"
          aria-label="RapidAid home"
        >
          RAPID<span className="text-emergency-red">AID</span>
        </button>

        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.href}
              type="button"
              onClick={() => handleNav(link.href)}
              className="text-sm font-medium text-landing-muted hover:text-landing-text transition-colors"
            >
              {link.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={toggle}
            className="p-2.5 rounded-xl text-landing-muted hover:text-landing-text hover:bg-white/10 transition-colors"
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDark ? <SunIcon /> : <MoonIcon />}
          </button>

          <button
            type="button"
            onClick={() => app.showLogin()}
            className="hidden sm:inline-flex text-sm font-semibold text-landing-muted hover:text-landing-text px-4 py-2 transition-colors"
          >
            Login
          </button>

          <button
            type="button"
            onClick={() => app.enterApp('report')}
            className="hidden sm:inline-flex items-center gap-2 bg-emergency-red hover:bg-emergency-red-dark text-white text-sm font-display font-bold tracking-wider uppercase px-5 py-2.5 rounded-xl transition-all hover:shadow-lg hover:shadow-emergency-red/25 active:scale-[0.98]"
          >
            <span className="w-2 h-2 rounded-full bg-white animate-pulse-dot" aria-hidden />
            Emergency Report
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2.5 rounded-xl text-landing-text"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="lg:hidden landing-glass mx-4 mt-2 rounded-2xl p-4"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  type="button"
                  onClick={() => handleNav(link.href)}
                  className="text-left px-4 py-3 rounded-xl text-landing-text hover:bg-white/10 transition-colors"
                >
                  {link.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => { setMobileOpen(false); app.showLogin() }}
                className="text-left px-4 py-3 rounded-xl text-landing-muted hover:bg-white/10"
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => { setMobileOpen(false); app.enterApp('report') }}
                className="mt-2 bg-emergency-red text-white font-display font-bold tracking-wider uppercase px-4 py-3 rounded-xl"
              >
                Emergency Report
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
