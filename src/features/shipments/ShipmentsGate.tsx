import { Alert, Button } from '@mui/material'
import type { ReactNode } from 'react'
import { useAppDispatch, useAppSelector } from '../../app/hooks'
import { ShipmentsSkeleton } from '../../components/Skeletons'
import { seedShipments } from './seedShipments'

// shows a skeleton or a retry message until the shipments are ready
function ShipmentsGate({ children }: { children: ReactNode }) {
  const dispatch = useAppDispatch()
  const loadStatus = useAppSelector((state) => state.shipments.loadStatus)

  if (loadStatus === 'loading') {
    return <ShipmentsSkeleton />
  }

  if (loadStatus === 'failed') {
    return (
      <Alert
        severity="error"
        action={<Button onClick={() => dispatch(seedShipments())}>Retry</Button>}
      >
        Could not load shipments
      </Alert>
    )
  }

  return children
}

export default ShipmentsGate
