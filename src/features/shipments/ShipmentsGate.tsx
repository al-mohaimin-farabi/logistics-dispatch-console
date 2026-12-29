import RefreshIcon from '@mui/icons-material/Refresh'
import { Alert, Button } from '@mui/material'
import type { ReactNode } from 'react'
import { useAppDispatch, useAppSelector } from '../../app/hooks'
import { seedShipments } from './seedShipments'

// shows the page's skeleton or a retry message until the shipments are ready
function ShipmentsGate({ skeleton, children }: { skeleton: ReactNode; children: ReactNode }) {
  const dispatch = useAppDispatch()
  const loadStatus = useAppSelector((state) => state.shipments.loadStatus)

  if (loadStatus === 'loading') {
    return skeleton
  }

  if (loadStatus === 'failed') {
    return (
      <Alert
        severity="error"
        action={
          <Button startIcon={<RefreshIcon />} onClick={() => dispatch(seedShipments())}>
            Retry
          </Button>
        }
      >
        Could not load shipments
      </Alert>
    )
  }

  return children
}

export default ShipmentsGate
