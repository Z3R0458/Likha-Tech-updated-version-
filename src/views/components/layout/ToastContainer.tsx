import { useAppState } from '../../../context/AppContext'

export function ToastContainer() {
  const app = useAppState()

  return (
    <div className="fixed bottom-8 right-8 z-[999] flex flex-col gap-2">
      {app.toasts.map((toast) => (
        <div
          key={toast.id}
          className={`bg-surface-3 border border-border-aid min-w-[280px] px-5 py-3.5 text-sm animate-slide-in ${
            toast.isError ? 'border-l-4 border-l-red-aid' : 'border-l-4 border-l-green-aid'
          }`}
        >
          <div className="font-display font-bold text-sm tracking-wide mb-1">{toast.title}</div>
          <div className="text-muted-aid text-xs">{toast.message}</div>
        </div>
      ))}
    </div>
  )
}
