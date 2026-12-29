import { useDraggable } from '@dnd-kit/core'
import { useSortable } from '@dnd-kit/sortable'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import DragIndicatorIcon from '@mui/icons-material/DragIndicator'
import { Avatar, Box, IconButton, Paper, Tooltip, Typography } from '@mui/material'
import type { ReactNode } from 'react'
import MoveArrows from '../../components/MoveArrows'
import { hoverColor } from '../shipments/colors'
import { PriorityChip, StatusChip } from '../shipments/ShipmentChips'
import type { Shipment } from '../shipments/types'

type BoardCardContentProps = {
  shipment: Shipment
  // place in the driver's route, only for the queue
  position?: number
  handle?: ReactNode
  action?: ReactNode
}

// what a board card shows, also used for the copy under the mouse
export function BoardCardContent({ shipment, position, handle, action }: BoardCardContentProps) {
  const isWaiting = shipment.status === 'Out for Delivery'

  return (
    <Paper
      variant="outlined"
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 1,
        p: 1,
        transition: 'border-color 150ms, background-color 150ms',
        '&:hover': { borderColor: 'primary.main', bgcolor: hoverColor },
      }}
    >
      {handle ?? <DragIndicatorIcon sx={{ color: 'grey.500' }} />}
      {position !== undefined && (
        <Avatar sx={{ width: 24, height: 24, fontSize: 12, bgcolor: 'primary.main' }}>
          {position}
        </Avatar>
      )}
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
        // phones need the room for the name, only a finished parcel says so there
        <Box sx={{ display: { xs: isWaiting ? 'none' : 'block', sm: 'block' } }}>
          <StatusChip status={shipment.status} />
        </Box>
      )}
      {action}
    </Paper>
  )
}

// arrow button that moves a card to the other side
function MoveButton({ shipment, onMove }: { shipment: Shipment; onMove: () => void }) {
  const isInPool = shipment.status === 'Unassigned'
  const label = isInPool ? 'Assign to driver' : 'Return to pool'

  return (
    <Tooltip title={label}>
      <IconButton size="small" aria-label={`${label}: ${shipment.trackingId}`} onClick={onMove}>
        {isInPool ? <ArrowForwardIcon /> : <ArrowBackIcon />}
      </IconButton>
    </Tooltip>
  )
}

type CardProps = {
  shipment: Shipment
  onMove: () => void
}

// a parcel in the pool, can be dragged or moved with its arrow
function PoolCard({ shipment, onMove }: CardProps) {
  const { setNodeRef, setActivatorNodeRef, attributes, listeners, isDragging } = useDraggable({
    id: shipment.id,
  })

  return (
    // the mouse can drag the whole card, the keyboard uses the handle
    <Box
      ref={setNodeRef}
      {...listeners}
      sx={{ cursor: 'grab', opacity: isDragging ? 0.4 : 1, touchAction: 'manipulation' }}
    >
      <BoardCardContent
        shipment={shipment}
        handle={
          <Box
            ref={setActivatorNodeRef}
            {...attributes}
            aria-label={`Drag ${shipment.trackingId}`}
            sx={{ display: 'flex', color: 'grey.500' }}
          >
            <DragIndicatorIcon />
          </Box>
        }
        action={<MoveButton shipment={shipment} onMove={onMove} />}
      />
    </Box>
  )
}

type QueueCardProps = CardProps & {
  position: number
  // missing when there is no place to move to
  onMoveUp?: () => void
  onMoveDown?: () => void
}

// a stop in the driver queue, moved by dragging or with its arrows
export function QueueCard({ shipment, position, onMove, onMoveUp, onMoveDown }: QueueCardProps) {
  // delivered and failed parcels are finished, so they stay where they are
  const canMove = shipment.status === 'Out for Delivery'
  const {
    setNodeRef,
    setActivatorNodeRef,
    attributes,
    listeners,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: shipment.id,
    disabled: { draggable: !canMove, droppable: false },
    // the other cards slide out of the way faster than the default 200ms
    transition: { duration: 120, easing: 'ease' },
  })

  return (
    <Box
      ref={setNodeRef}
      {...listeners}
      // only up and down, the queue has one column
      style={{
        transform: transform ? `translateY(${transform.y}px)` : undefined,
        transition,
      }}
      sx={{
        cursor: canMove ? 'grab' : 'default',
        opacity: isDragging ? 0.4 : 1,
        touchAction: 'manipulation',
      }}
    >
      <BoardCardContent
        shipment={shipment}
        position={position}
        handle={
          <>
            <Box
              ref={setActivatorNodeRef}
              {...attributes}
              aria-label={`Drag ${shipment.trackingId}`}
              sx={{ display: 'flex', color: canMove ? 'grey.500' : 'grey.300' }}
            >
              <DragIndicatorIcon />
            </Box>
            <MoveArrows
              trackingId={shipment.trackingId}
              onMoveUp={canMove ? onMoveUp : undefined}
              onMoveDown={canMove ? onMoveDown : undefined}
            />
          </>
        }
        action={canMove && <MoveButton shipment={shipment} onMove={onMove} />}
      />
    </Box>
  )
}

export default PoolCard
