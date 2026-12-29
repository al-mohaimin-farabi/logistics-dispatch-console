import { Box, Paper, Typography } from '@mui/material'
import { useAppSelector } from '../../app/hooks'
import { selectFilteredShipments } from '../shipments/selectors'
import ShipmentsGate from '../shipments/ShipmentsGate'
import { selectAllShipments } from '../shipments/shipmentsSlice'
import DispatchBoard from './DispatchBoard'
import ShipmentFilters from './ShipmentFilters'
import ShipmentView from './ShipmentView'

// admin page, the dispatch board and the shipment table
function AdminPage() {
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

      <ShipmentsGate>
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
      </ShipmentsGate>
    </Box>
  )
}

export default AdminPage
