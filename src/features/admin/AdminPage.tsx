import { Alert, Box, Button, CircularProgress, Typography } from '@mui/material'
import { useAppDispatch, useAppSelector } from '../../app/hooks'
import { seedShipments } from '../shipments/seedShipments'
import { selectFilteredShipments } from '../shipments/selectors'
import { selectAllShipments } from '../shipments/shipmentsSlice'
import ShipmentFilters from './ShipmentFilters'
import ShipmentTable from './ShipmentTable'

// admin page, shows loading, error or the shipment table
function AdminPage() {
  const dispatch = useAppDispatch()
  const allShipments = useAppSelector(selectAllShipments)
  const shipments = useAppSelector(selectFilteredShipments)
  const loadStatus = useAppSelector((state) => state.shipments.loadStatus)

  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h5">Dispatch Manager</Typography>

      {loadStatus === 'loading' && <CircularProgress aria-label="Loading shipments" />}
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
          <Typography variant="h6" component="h2" sx={{ mt: 2, mb: 1 }}>
            All shipments ({shipments.length} of {allShipments.length})
          </Typography>
          <ShipmentFilters />
          <ShipmentTable shipments={shipments} />
        </>
      )}
    </Box>
  )
}

export default AdminPage
