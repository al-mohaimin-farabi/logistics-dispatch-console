import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlined'
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutlineOutlined'
import Inventory2Icon from '@mui/icons-material/Inventory2Outlined'
import { useSortable } from '@dnd-kit/sortable'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import DragIndicatorIcon from '@mui/icons-material/DragIndicator'
import KeyboardArrowDown from '@mui/icons-material/KeyboardArrowDown'
import KeyboardArrowUp from '@mui/icons-material/KeyboardArrowUp'
import ReplayIcon from '@mui/icons-material/Replay'
import { Avatar, Box, Button, Card, Collapse, Stack, Typography } from '@mui/material'
import { useState } from 'react'
import MoveArrows from '../../components/MoveArrows'
import TruncatedText from '../../components/TruncatedText'
import { deliveredColor, failedColor, hoverColor } from '../shipments/colors'
import { formatMoney } from '../shipments/format'
import ItemsTable from '../shipments/ItemsTable'
import { PriorityChip, StatusChip } from '../shipments/ShipmentChips'
import type { Shipment, ShipmentStatus } from '../shipments/types'

const cardColors: Partial<Record<ShipmentStatus, string>> = {
  Delivered: deliveredColor,
  Failed: failedColor,
}

type StopCardProps = {
  stop: Shipment
  position: number
  onDeliver: () => void
  onFail: () => void
  onReopen: () => void
  // missing when there is no place to move to
  onMoveUp?: () => void
  onMoveDown?: () => void
}

// one stop on the route, can be dragged while it is still to be delivered
function StopCard({
  stop,
  position,
  onDeliver,
  onFail,
  onReopen,
  onMoveUp,
  onMoveDown,
}: StopCardProps) {
  const [isOpen, setIsOpen] = useState(false)
  const isWaiting = stop.status === 'Out for Delivery'
  const {
    setNodeRef,
    setActivatorNodeRef,
    attributes,
    listeners,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: stop.id, disabled: !isWaiting })

  return (
    <Card
      ref={setNodeRef}
      variant="outlined"
      data-testid="stop"
      // only up and down, the list has one column
      style={{
        transform: transform ? `translateY(${transform.y}px)` : undefined,
        transition,
      }}
      sx={{
        bgcolor: cardColors[stop.status] ?? 'background.paper',
        position: 'relative',
        zIndex: isDragging ? 1 : 0,
        boxShadow: isDragging ? 4 : 0,
        '&:hover': isWaiting ? { borderColor: 'primary.main', bgcolor: hoverColor } : undefined,
      }}
    >
      <Stack
        direction={{ xs: 'column', md: 'row' }}
        spacing={1.5}
        sx={{ p: 1.5, alignItems: { md: 'center' } }}
      >
        <Stack
          direction="row"
          spacing={1.5}
          sx={{ flexGrow: 1, minWidth: 0, alignItems: 'center' }}
        >
          <Box
            ref={setActivatorNodeRef}
            {...attributes}
            {...listeners}
            aria-label={`Reorder ${stop.trackingId}`}
            sx={{
              display: 'flex',
              touchAction: 'none',
              cursor: isWaiting ? 'grab' : 'default',
              color: isWaiting ? 'grey.600' : 'grey.300',
            }}
          >
            <DragIndicatorIcon />
          </Box>
          {/* finished stops stay where they are */}
          <MoveArrows
            trackingId={stop.trackingId}
            onMoveUp={isWaiting ? onMoveUp : undefined}
            onMoveDown={isWaiting ? onMoveDown : undefined}
          />
          <Avatar
            sx={{
              width: 32,
              height: 32,
              fontSize: 14,
              bgcolor: isWaiting ? 'primary.main' : 'grey.500',
            }}
          >
            {position}
          </Avatar>

          <Box sx={{ minWidth: 0 }}>
            <Stack
              direction="row"
              spacing={1}
              useFlexGap
              sx={{ flexWrap: 'wrap', alignItems: 'center' }}
            >
              <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                {stop.trackingId} | {stop.recipientName}
              </Typography>
              <PriorityChip priority={stop.priority} />
              <StatusChip status={stop.status} />
              <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                COD: {formatMoney(stop.codAmount)}
              </Typography>
            </Stack>
            <TruncatedText
              text={`${stop.street}, ${stop.city}, ${stop.state} ${stop.postalCode} | ${stop.phone} | ${stop.company}`}
            />
            {/* inside the text column, so the result lines up with the lines above */}
            {stop.status === 'Delivered' && (
              <Stack direction="row" spacing={0.75} sx={{ mt: 0.5, color: 'success.dark' }}>
                <CheckCircleIcon fontSize="small" />
                <Typography variant="body2">
                  Delivered, COD collected ({formatMoney(stop.codAmount)})
                </Typography>
              </Stack>
            )}
            {stop.status === 'Failed' && (
              <Typography variant="body2" sx={{ mt: 0.5, color: 'error.dark' }}>
                Failed: {stop.driverNote || 'no reason given'}
              </Typography>
            )}
          </Box>
        </Stack>

        {/* on phones the buttons share the row and their text stays on one line */}
        <Stack
          direction="row"
          spacing={1}
          useFlexGap
          sx={{
            flexShrink: 0,
            flexWrap: 'wrap',
            '& .MuiButton-root': {
              whiteSpace: 'nowrap',
              flexGrow: { xs: 1, md: 0 },
              px: { xs: 1, sm: 2 },
            },
          }}
        >
          <Button
            variant="outlined"
            color="inherit"
            // the arrow already shows what this button does, so phones skip the first icon
            sx={{ '& .MuiButton-startIcon': { display: { xs: 'none', sm: 'inherit' } } }}
            aria-expanded={isOpen}
            startIcon={<Inventory2Icon />}
            endIcon={isOpen ? <KeyboardArrowUp /> : <KeyboardArrowDown />}
            onClick={() => setIsOpen(!isOpen)}
          >
            Items ({stop.items.length})
          </Button>
          {isWaiting ? (
            <>
              <Button
                variant="contained"
                color="success"
                disableElevation
                startIcon={<CheckCircleOutlineIcon />}
                onClick={onDeliver}
              >
                Deliver
              </Button>
              <Button
                variant="outlined"
                color="error"
                startIcon={<ErrorOutlineIcon />}
                onClick={onFail}
              >
                Fail
              </Button>
            </>
          ) : (
            // for a wrong tap noticed later
            <Button variant="outlined" startIcon={<ReplayIcon />} onClick={onReopen}>
              Reopen
            </Button>
          )}
        </Stack>
      </Stack>

      <Collapse in={isOpen} unmountOnExit>
        <Box sx={{ px: 1.5, pb: 1.5 }}>
          <ItemsTable items={stop.items} />
        </Box>
      </Collapse>
    </Card>
  )
}

export default StopCard
