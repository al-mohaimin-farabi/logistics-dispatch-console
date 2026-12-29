import { MenuItem, Select } from '@mui/material'
import { useAppDispatch } from '../../app/hooks'
import { PriorityChip, StatusChip } from '../shipments/ShipmentChips'
import { priorityChanged, statusChanged } from '../shipments/shipmentsSlice'
import { priorities, statuses, type Shipment } from '../shipments/types'

// dropdown to change the priority inside the table
export function PrioritySelect({ shipment }: { shipment: Shipment }) {
  const dispatch = useAppDispatch()

  return (
    <Select
      variant="standard"
      disableUnderline
      value={shipment.priority}
      inputProps={{ 'aria-label': `Priority of ${shipment.trackingId}` }}
      onChange={(event) =>
        dispatch(priorityChanged({ id: shipment.id, priority: event.target.value }))
      }
    >
      {priorities.map((priority) => (
        <MenuItem key={priority} value={priority}>
          <PriorityChip priority={priority} />
        </MenuItem>
      ))}
    </Select>
  )
}

// dropdown to change the status inside the table
export function StatusSelect({ shipment }: { shipment: Shipment }) {
  const dispatch = useAppDispatch()

  return (
    <Select
      variant="standard"
      disableUnderline
      value={shipment.status}
      inputProps={{ 'aria-label': `Status of ${shipment.trackingId}` }}
      onChange={(event) => dispatch(statusChanged({ id: shipment.id, status: event.target.value }))}
    >
      {statuses.map((status) => (
        <MenuItem key={status} value={status}>
          <StatusChip status={status} />
        </MenuItem>
      ))}
    </Select>
  )
}
