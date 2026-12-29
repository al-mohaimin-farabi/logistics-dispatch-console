import { MenuItem, Select } from '@mui/material'
import { useAppDispatch } from '../../app/hooks'
import { demoAccounts } from '../auth/demoAccounts'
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

// dropdown to give the parcel to the driver or take it back
export function DriverSelect({ shipment }: { shipment: Shipment }) {
  const dispatch = useAppDispatch()
  // a delivered or failed parcel keeps its driver, the record would be lost
  const isFinished = shipment.status === 'Delivered' || shipment.status === 'Failed'

  return (
    <Select
      variant="standard"
      disableUnderline
      disabled={isFinished}
      value={shipment.assignedDriverId ? 'driver' : 'none'}
      inputProps={{ 'aria-label': `Driver of ${shipment.trackingId}` }}
      sx={{ maxWidth: '100%', typography: 'body2' }}
      onChange={(event) => {
        const status = event.target.value === 'driver' ? 'Out for Delivery' : 'Unassigned'
        dispatch(statusChanged({ id: shipment.id, status }))
      }}
    >
      <MenuItem value="none">Not assigned</MenuItem>
      <MenuItem value="driver">{demoAccounts.driver.email}</MenuItem>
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
