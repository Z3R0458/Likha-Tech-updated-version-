import { useEffect } from 'react'
import { useAppState } from '../../context/AppContext'
import { ToastContainer } from '../components/layout/ToastContainer'
import { CitizenLayout } from '../components/citizen/layout/CitizenLayout'
import { CitizenOverviewPage } from './citizen/CitizenOverviewPage'
import { CitizenReportPage } from './citizen/CitizenReportPage'
import { CitizenMyReportsPage } from './citizen/CitizenMyReportsPage'
import { CitizenUpdatesPage } from './citizen/CitizenUpdatesPage'
import { CitizenHotlinesPage } from './citizen/CitizenHotlinesPage'
import { CitizenSafetyPage } from './citizen/CitizenSafetyPage'
import { CitizenCommunityPage } from './citizen/CitizenCommunityPage'
import { CitizenSettingsPage } from './citizen/CitizenSettingsPage'

function CitizenPageContent() {
  const app = useAppState()

  switch (app.citizenPage) {
    case 'overview':
      return <CitizenOverviewPage />
    case 'report':
      return <CitizenReportPage />
    case 'my-reports':
      return <CitizenMyReportsPage />
    case 'updates':
      return <CitizenUpdatesPage />
    case 'hotlines':
      return <CitizenHotlinesPage />
    case 'safety':
      return <CitizenSafetyPage />
    case 'community':
      return <CitizenCommunityPage />
    case 'settings':
    case 'notifications':
      return <CitizenSettingsPage />
    default:
      return <CitizenOverviewPage />
  }
}

export function CitizenDashboard() {
  const app = useAppState()

  const citizenPage = app.citizenPage

  useEffect(() => {
    const interval = setInterval(() => {
      if (citizenPage === 'overview' || citizenPage === 'my-reports') {
        void app.refreshIncidents()
      }
    }, 30000)
    return () => clearInterval(interval)
  }, [app, citizenPage])

  return (
    <>
      <CitizenLayout pageKey={app.citizenPage}>
        <CitizenPageContent />
      </CitizenLayout>
      <ToastContainer />
    </>
  )
}
