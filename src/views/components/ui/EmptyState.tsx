export function EmptyState({ message = 'NO INCIDENTS FOUND' }: { message?: string }) {
  return (
    <div className="py-12 text-center text-muted-aid">
      <div className="text-4xl mb-3">📭</div>
      <div className="font-display text-base tracking-widest">{message}</div>
    </div>
  )
}
