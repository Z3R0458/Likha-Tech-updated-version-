import { useAppState } from '../../context/AppContext'
import { UnitsGrid } from '../components/units/UnitsGrid'

export function UnitsPage() {
  const app = useAppState()

  return (
    <>
      <h2 className="font-display text-lg font-extrabold tracking-widest uppercase mb-4">
        Response Units
      </h2>
      <UnitsGrid units={app.units.units} />
    </>
  )
}
