import { Alert, Box, Button, Paper, Typography } from '@mui/material'
import { useAppDispatch, useAppSelector } from '../../app/hooks'
import { ShipmentsSkeleton } from '../../components/Skeletons'
import { seedShipments } from '../shipments/seedShipments'
import { selectFilteredShipments } from '../shipments/selectors'
import { selectAllShipments } from '../shipments/shipmentsSlice'
import DispatchBoard from './DispatchBoard'
import ShipmentFilters from './ShipmentFilters'
import ShipmentView from './ShipmentView'

// admin page, shows loading, error or the shipments
function AdminPage() {
  const dispatch = useAppDispatch()
  const allShipments = useAppSelector(selectAllShipments)
  const shipments = useAppSelector(selectFilteredShipments)
  const loadStatus = useAppSelector((state) => state.shipments.loadStatus)

  return (
    <Box sx={{ p: { xs: 1.5, sm: 3 } }}>
      {/* title and count belong together */}
      <Box sx={{ mb: 2 }}>
        <Typography variant="h5" component="h1">
          Dispatch Manager
        </Typography>
        {loadStatus === 'done' && (
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Showing {shipments.length} of {allShipments.length} shipments
          </Typography>
        )}
      </Box>

      {loadStatus === 'loading' && <ShipmentsSkeleton />}
      {loadStatus === 'failed' && (
        <Alert
          severity="error"
          action={<Button onClick={() => dispatch(seedShipments())}>Retry</Button>}
        >
          Could not load shipments
        </Alert>
      )}
      {loadStatus === 'done' && (
        <>
          <Typography variant="h6" component="h2" sx={{ mb: 1 }}>
            Dispatch board
          </Typography>
          <DispatchBoard />

          <Typography variant="h6" component="h2" sx={{ mt: 3, mb: 1 }}>
            Master shipment table
          </Typography>
          <Paper variant="outlined" sx={{ p: 1, mb: 1 }}>
            <ShipmentFilters />
          </Paper>
          <ShipmentView shipments={shipments} />
        </>
      )}
    </Box>
  )
}

export default AdminPage
