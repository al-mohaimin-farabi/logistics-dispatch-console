import { Box, Stack } from '@mui/material'
import LabeledValue from '../../components/LabeledValue'
import { getDriverName } from '../shipments/driver'
import type { Shipment } from '../shipments/types'
import { PrioritySelect, StatusSelect } from './ShipmentSelects'

// address, contact and the two dropdowns, used by the phone card and list
function ShipmentDetails({ shipment }: { shipment: Shipment }) {
  return (
    <Stack spacing={1.5}>
      <LabeledValue label="Address">
        {shipment.street}, {shipment.city}, {shipment.state} {shipment.postalCode}
      </LabeledValue>
      <LabeledValue label="Contact">
        {shipment.company}, {shipment.phone}
      </LabeledValue>
      <LabeledValue label="Driver">{getDriverName(shipment.assignedDriverId)}</LabeledValue>
      <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1.5 }}>
        <LabeledValue label="Priority">
          <PrioritySelect shipment={shipment} />
        </LabeledValue>
        <LabeledValue label="Status">
          <StatusSelect shipment={shipment} />
        </LabeledValue>
      </Box>
    </Stack>
  )
}

export default ShipmentDetails
