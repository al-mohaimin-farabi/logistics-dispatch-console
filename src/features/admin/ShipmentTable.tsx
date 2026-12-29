import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material'
import type { Shipment } from '../shipments/types'
import ShipmentRow from './ShipmentRow'
import { pinnedLeft, pinnedRight } from './tableStyles'

// all shipments, scrolls sideways on small screens
function ShipmentTable({ shipments }: { shipments: Shipment[] }) {
  return (
    // phones scroll the whole page instead of a small box inside it
    <TableContainer component={Paper} variant="outlined" sx={{ maxHeight: { sm: '70vh' } }}>
      {/* fixed layout, so long text can not stretch a column */}
      <Table stickyHeader size="small" sx={{ tableLayout: 'fixed', minWidth: 1280 }}>
        <TableHead>
          <TableRow>
            {/* corner cells stay above both the header and the pinned column */}
            <TableCell
              sx={{ ...pinnedLeft, zIndex: 3, px: { xs: 1, sm: 2 }, width: { xs: 90, sm: 115 } }}
            >
              Tracking ID
            </TableCell>
            <TableCell sx={{ width: 150 }}>Recipient</TableCell>
            <TableCell sx={{ width: 170 }}>Street Address</TableCell>
            <TableCell sx={{ width: 170 }}>City / Postal Code</TableCell>
            <TableCell sx={{ width: 210 }}>Items</TableCell>
            <TableCell align="right" sx={{ width: 120 }}>
              COD Total
            </TableCell>
            <TableCell sx={{ width: 125 }}>Priority</TableCell>
            <TableCell sx={{ width: 175 }}>Status</TableCell>
            <TableCell
              align="center"
              sx={{ ...pinnedRight, zIndex: 3, px: 0.5, width: { xs: 60, sm: 72 } }}
            >
              Actions
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {shipments.map((shipment) => (
            <ShipmentRow key={shipment.id} shipment={shipment} />
          ))}

          {shipments.length === 0 && (
            <TableRow>
              <TableCell colSpan={9}>
                <Typography
                  variant="body2"
                  sx={{ position: 'sticky', left: 16, width: 'fit-content', py: 3 }}
                >
                  No shipments match these filters
                </Typography>
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </TableContainer>
  )
}

export default ShipmentTable
