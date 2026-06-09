import { createContext, useContext, useEffect, useMemo, useSyncExternalStore } from 'react'
import { AppController } from '../controllers/AppController'

const AppContext = createContext<AppController | null>(null)

export function AppProvider({ children }: { children: React.ReactNode }) {
  const controller = useMemo(() => new AppController(), [])

  useEffect(() => {
    void controller.init()
  }, [controller])

  return <AppContext.Provider value={controller}>{children}</AppContext.Provider>
}

export function useAppController(): AppController {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useAppController must be used within AppProvider')
  return ctx
}

export function useAppState(): AppController {
  const controller = useAppController()
  useSyncExternalStore(
    (cb) => controller.subscribe(cb),
    () => controller.revision,
    () => controller.revision,
  )
  return controller
}
