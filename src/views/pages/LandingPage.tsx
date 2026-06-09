import { useEffect } from 'react'
import { CTASection } from '../components/landing/CTASection'
import { EmergencyBanner } from '../components/landing/EmergencyBanner'
import { EmergencyServicesSection } from '../components/landing/EmergencyServicesSection'
import { FeaturesSection } from '../components/landing/FeaturesSection'
import { FloatingEmergencyButton } from '../components/landing/FloatingEmergencyButton'
import { HeroSection } from '../components/landing/HeroSection'
import { HotlineSection } from '../components/landing/HotlineSection'
import { HowItWorksSection } from '../components/landing/HowItWorksSection'
import { LandingFooter } from '../components/landing/LandingFooter'
import { LandingNavbar } from '../components/landing/LandingNavbar'
import { LiveIncidentCounter } from '../components/landing/LiveIncidentCounter'
import { MapPreview } from '../components/landing/MapPreview'
import { PreparednessCarousel } from '../components/landing/PreparednessCarousel'
import { StatisticsSection } from '../components/landing/StatisticsSection'
import { TestimonialsSection } from '../components/landing/TestimonialsSection'
import { useTheme } from '../components/landing/useTheme'

export function LandingPage() {
  useTheme()

  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth'
    return () => {
      document.documentElement.style.scrollBehavior = ''
    }
  }, [])

  return (
    <div className="landing-page min-h-screen bg-landing-bg text-landing-text">
      <LandingNavbar />
      <EmergencyBanner />
      <main id="main-content">
        <HeroSection />
        <FeaturesSection />
        <EmergencyServicesSection />
        <HowItWorksSection />
        <MapPreview />
        <StatisticsSection />
        <PreparednessCarousel />
        <HotlineSection />
        <TestimonialsSection />
        <CTASection />
      </main>
      <LandingFooter />
      <FloatingEmergencyButton />
      <LiveIncidentCounter />
    </div>
  )
}
