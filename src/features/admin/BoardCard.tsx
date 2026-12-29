import { useDraggable } from '@dnd-kit/core'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import DragIndicatorIcon from '@mui/icons-material/DragIndicator'
import { Box, IconButton, Paper, Tooltip, Typography } from '@mui/material'
import type { ReactNode } from 'react'
import { PriorityChip, StatusChip } from '../shipments/ShipmentChips'
import type { Shipment } from '../shipments/types'

type BoardCardContentProps = {
  shipment: Shipment
  handle?: ReactNode
  action?: ReactNode
}

// what a board card shows, also used for the copy under the mouse
export function BoardCardContent({ shipment, handle, action }: BoardCardContentProps) {
  return (
    <Paper variant="outlined" sx={{ display: 'flex', alignItems: 'center', gap: 1, p: 1 }}>
      {handle ?? <DragIndicatorIcon sx={{ color: 'grey.500' }} />}
      <Box sx={{ flexGrow: 1, minWidth: 0 }}>
        <Typography variant="body2" noWrap sx={{ fontWeight: 700 }}>
          {shipment.recipientName}
        </Typography>
        <Typography variant="caption" noWrap sx={{ display: 'block', color: 'text.secondary' }}>
          {shipment.trackingId} | {shipment.street}, {shipment.city}
        </Typography>
      </Box>
      {shipment.status === 'Unassigned' ? (
        <PriorityChip priority={shipment.priority} />
      ) : (
        <StatusChip status={shipment.status} />
      )}
      {action}
    </Paper>
  )
}

// a card that can be dragged, or moved with its arrow button
function BoardCard({ shipment, onMove }: { shipment: Shipment; onMove: () => void }) {
  const isInPool = shipment.status === 'Unassigned'
  // delivered and failed parcels are finished, so they stay where they are
  const canMove = isInPool || shipment.status === 'Out for Delivery'
  const { setNodeRef, setActivatorNodeRef, attributes, listeners, isDragging } = useDraggable({
    id: shipment.id,
    disabled: !canMove,
  })
  const moveLabel = isInPool ? 'Assign to driver' : 'Return to pool'

  return (
    // the mouse can drag the whole card, the keyboard uses the handle
    <Box
      ref={setNodeRef}
      {...listeners}
      sx={{
        cursor: canMove ? 'grab' : 'default',
        opacity: isDragging ? 0.4 : 1,
        touchAction: 'manipulation',
      }}
    >
      <BoardCardContent
        shipment={shipment}
        handle={
          <Box
            ref={setActivatorNodeRef}
            {...attributes}
            aria-label={`Drag ${shipment.trackingId}`}
            sx={{ display: 'flex', color: canMove ? 'grey.500' : 'grey.300' }}
          >
            <DragIndicatorIcon />
          </Box>
        }
        action={
          canMove && (
            <Tooltip title={moveLabel}>
              <IconButton
                size="small"
                aria-label={`${moveLabel}: ${shipment.trackingId}`}
                onClick={onMove}
              >
                {isInPool ? <ArrowForwardIcon /> : <ArrowBackIcon />}
              </IconButton>
            </Tooltip>
          )
        }
      />
    </Box>
  )
}

export default BoardCard
