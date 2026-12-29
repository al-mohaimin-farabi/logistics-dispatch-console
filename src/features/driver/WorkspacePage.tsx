import { Box, Typography } from '@mui/material'
import ShipmentsGate from '../shipments/ShipmentsGate'
import RouteSummary from './RouteSummary'

// driver page, the route summary on top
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

      <ShipmentsGate>
        <RouteSummary />
      </ShipmentsGate>
    </Box>
  )
}

export default WorkspacePage
