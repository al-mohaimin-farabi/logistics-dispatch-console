import BoltIcon from '@mui/icons-material/Bolt'
import Inventory2Icon from '@mui/icons-material/Inventory2Outlined'
import WineBarIcon from '@mui/icons-material/WineBar'
import { Chip } from '@mui/material'
import { amber, blue, green, grey, red } from '@mui/material/colors'
import type { ShipmentPriority, ShipmentStatus } from './types'

// usual traffic light meaning: waiting, on the way, done, problem
const statusStyles = {
  Unassigned: { bgcolor: grey[300], color: grey[900] },
  'Out for Delivery': { bgcolor: amber[200], color: grey[900] },
  Delivered: { bgcolor: green[100], color: green[900] },
  Failed: { bgcolor: red[100], color: red[900] },
}

const priorityStyles = {
  Standard: { bgcolor: grey[300], color: grey[900] },
  Express: { bgcolor: blue[100], color: blue[900] },
  Fragile: { bgcolor: red[100], color: red[900] },
}

// the wine glass is the packaging symbol for fragile
const priorityIcons = {
  Standard: <Inventory2Icon />,
  Express: <BoltIcon />,
  Fragile: <WineBarIcon />,
}

// coloured label for the delivery status
export function StatusChip({ status }: { status: ShipmentStatus }) {
  return <Chip size="small" label={status} sx={{ ...statusStyles[status], fontWeight: 600 }} />
}

// coloured label with a symbol for the priority
export function PriorityChip({ priority }: { priority: ShipmentPriority }) {
  return (
    <Chip
      size="small"
      label={priority}
      icon={priorityIcons[priority]}
      sx={{
        ...priorityStyles[priority],
        fontWeight: 600,
        // small chips leave only 4px before the icon by default
        '& .MuiChip-icon': { color: 'inherit', fontSize: 16, ml: 1 },
      }}
    />
  )
}
