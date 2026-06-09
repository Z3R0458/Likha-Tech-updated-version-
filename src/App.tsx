import { AppProvider, useAppState } from './context/AppContext'
import { isCitizenRole } from './services/authService'
import { Header } from './views/components/layout/Header'
import { Nav } from './views/components/layout/Nav'
import { Ticker } from './views/components/layout/Ticker'
import { ToastContainer } from './views/components/layout/ToastContainer'
import { CitizenDashboard } from './views/pages/CitizenDashboard'
import { ConfigPage } from './views/pages/ConfigPage'
import { DashboardPage } from './views/pages/DashboardPage'
import { IncidentsPage } from './views/pages/IncidentsPage'
import { LandingPage } from './views/pages/LandingPage'
import { LoginPage } from './views/pages/LoginPage'
import { ReportPage } from './views/pages/ReportPage'
import { UnitsPage } from './views/pages/UnitsPage'

function AppDashboard() {
  const app = useAppState()

  return (
    <>
      <Ticker />
      <Header />
      <Nav />
      <main className="p-8 max-w-[1400px] mx-auto max-sm:p-4">
        {app.currentPage === 'dashboard' && <DashboardPage />}
        {app.currentPage === 'incidents' && <IncidentsPage />}
        {app.currentPage === 'report' && <ReportPage />}
        {app.currentPage === 'units' && <UnitsPage />}
        {app.currentPage === 'config' && <ConfigPage />}
      </main>
      <ToastContainer />
    </>
  )
}

function AppContent() {
  const app = useAppState()

  if (app.viewMode === 'app' && app.session && isCitizenRole(app.session.role)) {
    return <CitizenDashboard />
  }

  if (app.viewMode === 'landing') {
    return (
      <>
        <LandingPage />
        <ToastContainer />
      </>
    )
  }

  if (app.viewMode === 'login') {
    return (
      <>
        <LoginPage />
        <ToastContainer />
      </>
    )
  }

  return <AppDashboard />
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  )
}
