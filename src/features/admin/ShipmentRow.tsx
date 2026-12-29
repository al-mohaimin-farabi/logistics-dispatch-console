import KeyboardArrowDown from '@mui/icons-material/KeyboardArrowDown'
import KeyboardArrowUp from '@mui/icons-material/KeyboardArrowUp'
import { Box, Collapse, IconButton, TableCell, TableRow, Typography } from '@mui/material'
import { useState } from 'react'
import TruncatedText from '../../components/TruncatedText'
import { formatMoney } from '../shipments/formatMoney'
import ItemsTable from '../shipments/ItemsTable'
import type { Shipment } from '../shipments/types'
import { PrioritySelect, StatusSelect } from './ShipmentSelects'
import { pinnedLeft, pinnedRight } from './tableStyles'

// one shipment row, and its items when opened
function ShipmentRow({ shipment }: { shipment: Shipment }) {
  const [isOpen, setIsOpen] = useState(false)
  const itemsSummary = shipment.items.map((item) => `${item.quantity} x ${item.title}`).join(', ')

  return (
    <>
      <TableRow>
        <TableCell sx={{ ...pinnedLeft, px: { xs: 1, sm: 2 } }}>{shipment.trackingId}</TableCell>
        <TableCell>
          <TruncatedText text={shipment.recipientName} />
        </TableCell>
        <TableCell>
          <TruncatedText text={shipment.street} />
        </TableCell>
        <TableCell>
          <TruncatedText text={`${shipment.city}, ${shipment.postalCode}`} />
        </TableCell>
        <TableCell>
          <TruncatedText text={itemsSummary} />
        </TableCell>
        <TableCell align="right">{formatMoney(shipment.codAmount)}</TableCell>
        <TableCell>
          <PrioritySelect shipment={shipment} />
        </TableCell>
        <TableCell>
          <StatusSelect shipment={shipment} />
        </TableCell>
        <TableCell align="center" sx={{ ...pinnedRight, px: 0.5 }}>
          <IconButton
            size="small"
            aria-label={`${isOpen ? 'Hide' : 'Show'} items of ${shipment.trackingId}`}
            aria-expanded={isOpen}
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <KeyboardArrowUp /> : <KeyboardArrowDown />}
          </IconButton>
        </TableCell>
      </TableRow>

      <TableRow>
        <TableCell colSpan={9} sx={{ py: 0, borderBottom: isOpen ? undefined : 0 }}>
          <Collapse in={isOpen} unmountOnExit>
            {/* stays visible even when the table is scrolled sideways */}
            <Box sx={{ position: 'sticky', left: 16, width: { xs: 280, sm: 560 }, py: 1 }}>
              <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1 }}>
                {shipment.company} | {shipment.phone}
              </Typography>
              <ItemsTable items={shipment.items} />
            </Box>
          </Collapse>
        </TableCell>
      </TableRow>
    </>
  )
}

export default ShipmentRow
