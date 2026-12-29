import KeyboardArrowDown from '@mui/icons-material/KeyboardArrowDown'
import KeyboardArrowUp from '@mui/icons-material/KeyboardArrowUp'
import VisibilityIcon from '@mui/icons-material/Visibility'
import { Box, Collapse, IconButton, TableCell, TableRow, Tooltip, Typography } from '@mui/material'
import { useState, type MouseEvent } from 'react'
import ItemsTable from '../shipments/ItemsTable'
import type { Shipment } from '../shipments/types'
import { columns, type ColumnId } from './columns'
import ShipmentDialog from './ShipmentDialog'
import { failedColor, hoverColor } from '../shipments/colors'
import { pinnedLeft, pinnedRight } from './tableStyles'

// failed rows are red, the others take turns between grey and white
function getRowColor(isFailed: boolean, isStriped: boolean) {
  if (isFailed) {
    return failedColor
  }
  if (isStriped) {
    return 'grey.100'
  }
  return 'background.paper'
}

// true for clicks on the row itself, not on a button, dropdown or its open menu
function isPlainRowClick(event: MouseEvent<HTMLTableRowElement>) {
  const target = event.target as Element
  return event.currentTarget.contains(target) && !target.closest('button, .MuiInputBase-root')
}

type ShipmentRowProps = {
  shipment: Shipment
  order: ColumnId[]
  isStriped: boolean
  onRowClick: (clickCount: number) => void
}

// one shipment row, and its items when opened
function ShipmentRow({ shipment, order, isStriped, onRowClick }: ShipmentRowProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  // set on the cells, so pinned cells get the same colour as the row
  const cellColor = { '& > td': { bgcolor: getRowColor(shipment.status === 'Failed', isStriped) } }

  return (
    <>
      <TableRow
        sx={{ ...cellColor, '&:hover > td': { bgcolor: hoverColor } }}
        onClick={(event) => {
          if (isPlainRowClick(event)) {
            onRowClick(event.detail)
          }
        }}
        onDoubleClick={(event) => {
          if (isPlainRowClick(event)) {
            setIsDialogOpen(true)
          }
        }}
        // stops the second click from selecting a word
        onMouseDown={(event) => {
          if (event.detail > 1 && isPlainRowClick(event)) {
            event.preventDefault()
          }
        }}
      >
        <TableCell sx={{ ...pinnedLeft, px: { xs: 1, sm: 2 }, fontWeight: 600 }}>
          {shipment.trackingId}
        </TableCell>
        {order.map((id) => (
          <TableCell key={id} align={columns[id].align}>
            {columns[id].render(shipment)}
          </TableCell>
        ))}
        <TableCell align="center" sx={{ ...pinnedRight, px: 0.5, whiteSpace: 'nowrap' }}>
          {/* phones have less room, their list and card views show the same details */}
          <Tooltip title="View cart">
            <IconButton
              size="small"
              aria-label={`View details of ${shipment.trackingId}`}
              onClick={() => setIsDialogOpen(true)}
              sx={{
                display: { xs: 'none', sm: 'inline-flex' },
                mr: 0.5,
                bgcolor: 'grey.300',
                '&:hover': { bgcolor: 'grey.400' },
              }}
            >
              <VisibilityIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <IconButton
            size="small"
            aria-label={`${isOpen ? 'Hide' : 'Show'} items of ${shipment.trackingId}`}
            aria-expanded={isOpen}
            onClick={() => setIsOpen(!isOpen)}
            sx={{ bgcolor: 'grey.300', '&:hover': { bgcolor: 'grey.400' } }}
          >
            {isOpen ? <KeyboardArrowUp /> : <KeyboardArrowDown />}
          </IconButton>
        </TableCell>
      </TableRow>

      <ShipmentDialog
        shipment={shipment}
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
      />

      <TableRow sx={cellColor}>
        <TableCell colSpan={order.length + 2} sx={{ p: 0, borderBottom: isOpen ? undefined : 0 }}>
          <Collapse in={isOpen} unmountOnExit>
            {/* stays visible when scrolled sideways, left 0 stops a jump while opening */}
            <Box sx={{ position: 'sticky', left: 0, width: { xs: 300, sm: 580 }, px: 2, py: 1 }}>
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
