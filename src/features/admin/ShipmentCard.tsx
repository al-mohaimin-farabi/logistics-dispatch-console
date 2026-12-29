import Inventory2Icon from '@mui/icons-material/Inventory2Outlined'
import KeyboardArrowDown from '@mui/icons-material/KeyboardArrowDown'
import KeyboardArrowUp from '@mui/icons-material/KeyboardArrowUp'
import { Box, Button, Card, CardContent, Collapse, Divider, Stack, Typography } from '@mui/material'
import { useState } from 'react'
import LabeledValue from '../../components/LabeledValue'
import { formatMoney } from '../shipments/format'
import ItemsTable from '../shipments/ItemsTable'
import type { Shipment } from '../shipments/types'
import ShipmentDetails from './ShipmentDetails'
import { failedColor } from '../shipments/colors'

// one shipment as a card, used on phones
function ShipmentCard({ shipment }: { shipment: Shipment }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <Card
      variant="outlined"
      sx={{ bgcolor: shipment.status === 'Failed' ? failedColor : 'background.paper' }}
    >
      <CardContent>
        <Stack direction="row" sx={{ justifyContent: 'space-between', gap: 2 }}>
          <Box>
            <Typography variant="subtitle1" sx={{ fontWeight: 700, lineHeight: 1.3 }}>
              {shipment.recipientName}
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
              Tracking ID {shipment.trackingId}
            </Typography>
          </Box>
          <Box sx={{ textAlign: 'right' }}>
            <LabeledValue label="Cash to collect">
              <Typography variant="subtitle1" sx={{ fontWeight: 700, lineHeight: 1.3 }}>
                {formatMoney(shipment.codAmount)}
              </Typography>
            </LabeledValue>
          </Box>
        </Stack>

        <Divider sx={{ my: 1.5 }} />
        <ShipmentDetails shipment={shipment} />

        <Button
          fullWidth
          variant="contained"
          color="inherit"
          disableElevation
          aria-expanded={isOpen}
          startIcon={<Inventory2Icon />}
          endIcon={isOpen ? <KeyboardArrowUp /> : <KeyboardArrowDown />}
          onClick={() => setIsOpen(!isOpen)}
          sx={{ mt: 1.5 }}
        >
          {isOpen ? 'Hide' : 'Show'} items ({shipment.items.length})
        </Button>

        <Collapse in={isOpen} unmountOnExit>
          <ItemsTable items={shipment.items} />
        </Collapse>
      </CardContent>
    </Card>
  )
}

export default ShipmentCard
