import KeyboardArrowDown from '@mui/icons-material/KeyboardArrowDown'
import KeyboardArrowUp from '@mui/icons-material/KeyboardArrowUp'
import { Box, Collapse, ListItemButton, Stack, Typography } from '@mui/material'
import { useState } from 'react'
import LabeledValue from '../../components/LabeledValue'
import { formatMoney } from '../shipments/format'
import ItemsTable from '../shipments/ItemsTable'
import { StatusChip } from '../shipments/ShipmentChips'
import type { Shipment } from '../shipments/types'
import ShipmentDetails from './ShipmentDetails'
import { failedColor } from '../shipments/colors'

// short summary of a shipment on phones, tap to see more
function ShipmentListItem({ shipment }: { shipment: Shipment }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <ListItemButton
        divider
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
        sx={{
          display: 'block',
          py: 1.5,
          bgcolor: shipment.status === 'Failed' ? failedColor : 'background.paper',
        }}
      >
        <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
            {shipment.recipientName}
          </Typography>
          <StatusChip status={shipment.status} />
        </Stack>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 1fr 24px',
            gap: 1,
            mt: 0.5,
            alignItems: 'end',
          }}
        >
          <LabeledValue label="Tracking ID">{shipment.trackingId}</LabeledValue>
          <LabeledValue label="City">{shipment.city}</LabeledValue>
          <LabeledValue label="Cash">{formatMoney(shipment.codAmount)}</LabeledValue>
          {isOpen ? <KeyboardArrowUp /> : <KeyboardArrowDown />}
        </Box>
      </ListItemButton>

      <Collapse in={isOpen} unmountOnExit>
        <Box sx={{ px: 2, py: 1.5, bgcolor: 'grey.100' }}>
          <ShipmentDetails shipment={shipment} />
          <ItemsTable items={shipment.items} />
        </Box>
      </Collapse>
    </>
  )
}

export default ShipmentListItem
