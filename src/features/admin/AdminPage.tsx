import { Box, Paper, Stack, Typography } from '@mui/material'
import { useAppSelector } from '../../app/hooks'
import { AdminSkeleton } from '../../components/Skeletons'
import { selectFilteredShipments } from '../shipments/selectors'
import ShipmentsGate from '../shipments/ShipmentsGate'
import { selectAllShipments } from '../shipments/shipmentsSlice'
import AdminSummary from './AdminSummary'
import DispatchBoard from './DispatchBoard'
import JumpButtons from './JumpButtons'
import ResetDataButton from './ResetDataButton'
import ShipmentFilters from './ShipmentFilters'
import ShipmentView from './ShipmentView'
import StatusButtons from './StatusButtons'

// admin page, the dispatch board and the shipment table
function AdminPage() {
  const allShipments = useAppSelector(selectAllShipments)
  const shipments = useAppSelector(selectFilteredShipments)
  const loadStatus = useAppSelector((state) => state.shipments.loadStatus)

  return (
    <Box sx={{ p: { xs: 1.5, sm: 3 } }}>
      <Stack
        direction="row"
        spacing={1}
        useFlexGap
        sx={{ flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}
      >
        {/* title and count belong together */}
        <Box>
          <Typography variant="h5" component="h1">
            Dispatch Manager
          </Typography>
          {loadStatus === 'done' && (
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Showing {shipments.length} of {allShipments.length} shipments
            </Typography>
          )}
        </Box>
        {loadStatus === 'done' && <JumpButtons />}
      </Stack>

      <ShipmentsGate skeleton={<AdminSkeleton />}>
        <AdminSummary />

        <Typography id="board" variant="h6" component="h2" sx={{ mb: 1, scrollMarginTop: 12 }}>
          Dispatch Board
        </Typography>
        <DispatchBoard />

        <Typography
          id="table"
          variant="h6"
          component="h2"
          sx={{ mt: 3, mb: 1, scrollMarginTop: 12 }}
        >
          Master Shipment Table
        </Typography>
        <Paper
          variant="outlined"
          sx={{ p: 1, mb: 1, display: 'flex', flexWrap: 'wrap', gap: 1, alignItems: 'center' }}
        >
          <Box sx={{ flexGrow: 1, minWidth: 0 }}>
            <StatusButtons />
            <ShipmentFilters />
          </Box>
          <ResetDataButton />
        </Paper>
        <ShipmentView shipments={shipments} />
      </ShipmentsGate>
    </Box>
  )
}

export default AdminPage
