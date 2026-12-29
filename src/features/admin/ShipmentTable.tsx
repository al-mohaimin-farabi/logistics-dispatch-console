import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material'
import type { Shipment } from '../shipments/types'
import ShipmentRow from './ShipmentRow'
import { pinnedLeft, pinnedRight } from './tableStyles'

// all shipments, scrolls sideways on small screens
function ShipmentTable({ shipments }: { shipments: Shipment[] }) {
  return (
    <TableContainer component={Paper} variant="outlined">
      {/* fixed layout, so long text can not stretch a column */}
      {/* separate borders let pinned columns keep their edge while scrolling */}
      <Table size="small" sx={{ tableLayout: 'fixed', minWidth: 1320, borderCollapse: 'separate' }}>
        <TableHead>
          <TableRow>
            <TableCell sx={{ ...pinnedLeft, width: 110 }}>Tracking ID</TableCell>
            <TableCell sx={{ width: 160 }}>Recipient</TableCell>
            <TableCell sx={{ width: 200 }}>Street Address</TableCell>
            <TableCell sx={{ width: 180 }}>City / Postal Code</TableCell>
            <TableCell sx={{ width: 240 }}>Items</TableCell>
            <TableCell align="right" sx={{ width: 120 }}>
              COD Total
            </TableCell>
            <TableCell sx={{ width: 110 }}>Priority</TableCell>
            <TableCell sx={{ width: 150 }}>Status</TableCell>
            <TableCell align="center" sx={{ ...pinnedRight, width: 80 }}>
              Actions
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {shipments.map((shipment) => (
            <ShipmentRow key={shipment.id} shipment={shipment} />
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  )
}

export default ShipmentTable
