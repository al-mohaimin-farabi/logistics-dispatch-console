import { Box, Typography } from '@mui/material'
import { DriverSkeleton } from '../../components/Skeletons'
import ShipmentsGate from '../shipments/ShipmentsGate'
import RouteList from './RouteList'
import RouteSummary from './RouteSummary'

// driver page, the route summary and the list of stops
function WorkspacePage() {
  return (
    <Box sx={{ p: { xs: 1.5, sm: 3 } }}>
      <Box sx={{ mb: 2 }}>
        <Typography variant="h5" component="h1">
          Driver Workspace
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          Your route for today
        </Typography>
      </Box>

      <ShipmentsGate skeleton={<DriverSkeleton />}>
        <RouteSummary />
        <RouteList />
      </ShipmentsGate>
    </Box>
  )
}

export default WorkspacePage
