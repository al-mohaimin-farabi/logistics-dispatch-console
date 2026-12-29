import { Chip } from '@mui/material'
import type { ShipmentPriority, ShipmentStatus } from './types'

const statusColors = {
  Unassigned: 'default',
  'Out for Delivery': 'info',
  Delivered: 'success',
  Failed: 'error',
} as const

const priorityColors = {
  Standard: 'default',
  Express: 'secondary',
  Fragile: 'warning',
} as const

// coloured label for the delivery status
export function StatusChip({ status }: { status: ShipmentStatus }) {
  return <Chip size="small" label={status} color={statusColors[status]} />
}

// coloured label for the priority
export function PriorityChip({ priority }: { priority: ShipmentPriority }) {
  return <Chip size="small" variant="outlined" label={priority} color={priorityColors[priority]} />
}
