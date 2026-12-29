import {
  closestCenter,
  DndContext,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core'
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import LocalShippingIcon from '@mui/icons-material/LocalShippingOutlined'
import { Alert, Box, Paper, Stack, Typography } from '@mui/material'
import { useState } from 'react'
import { useAppDispatch, useAppSelector } from '../../app/hooks'
import EmptyState from '../../components/EmptyState'
import UndoSnackbar from '../../components/UndoSnackbar'
import { selectDriverQueue } from '../shipments/selectors'
import { routeReordered, statusChanged } from '../shipments/shipmentsSlice'
import type { Shipment } from '../shipments/types'
import FailDialog from './FailDialog'
import StopCard from './StopCard'

// the driver's stops, in the order they will be visited
function RouteList() {
  const dispatch = useAppDispatch()
  const stops = useAppSelector(selectDriverQueue)
  const [failingStop, setFailingStop] = useState<Shipment | null>(null)
  const [lastDone, setLastDone] = useState<{ id: number; message: string } | null>(null)

  const isRouteDone = stops.length > 0 && stops.every((stop) => stop.status !== 'Out for Delivery')

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  )

  // saves the new order after a stop is dropped
  function handleDragEnd({ active, over }: DragEndEvent) {
    if (!over || active.id === over.id) {
      return
    }
    const ids = stops.map((stop) => stop.id)
    moveStop(ids.indexOf(Number(active.id)), ids.indexOf(Number(over.id)))
  }

  // saves the route with one stop moved to another place, used by dragging and the arrows
  function moveStop(from: number, to: number) {
    const ids = stops.map((stop) => stop.id)
    dispatch(routeReordered(arrayMove(ids, from, to)))
  }

  // marks a stop delivered
  function deliver(stop: Shipment) {
    dispatch(statusChanged({ id: stop.id, status: 'Delivered' }))
    setLastDone({ id: stop.id, message: `${stop.trackingId} marked delivered` })
  }

  // puts a finished stop back on the route, used by Undo and Reopen
  function reopen(id: number) {
    dispatch(statusChanged({ id, status: 'Out for Delivery' }))
    setLastDone(null)
  }

  return (
    <Box sx={{ mt: 3 }}>
      <Typography variant="h6" component="h2">
        My Route
      </Typography>
      {stops.length > 0 && (
        <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1 }}>
          Drag a stop by its handle, or use the arrows, to change the order
        </Typography>
      )}

      {isRouteDone && (
        <Alert severity="success" sx={{ mb: 1.5 }}>
          Route complete. Every stop is done.
        </Alert>
      )}

      {stops.length === 0 && (
        <Paper variant="outlined" sx={{ mt: 1 }}>
          <EmptyState
            icon={<LocalShippingIcon />}
            title="No stops yet"
            message="Parcels show up here as soon as the dispatch manager assigns them to you."
          />
        </Paper>
      )}

      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext
          items={stops.map((stop) => stop.id)}
          strategy={verticalListSortingStrategy}
        >
          <Stack spacing={1.5}>
            {stops.map((stop, index) => (
              <StopCard
                key={stop.id}
                stop={stop}
                position={index + 1}
                onDeliver={() => deliver(stop)}
                onFail={() => setFailingStop(stop)}
                onReopen={() => reopen(stop.id)}
                // the first stop can not go up and the last can not go down
                onMoveUp={index > 0 ? () => moveStop(index, index - 1) : undefined}
                onMoveDown={index < stops.length - 1 ? () => moveStop(index, index + 1) : undefined}
              />
            ))}
          </Stack>
        </SortableContext>
      </DndContext>

      {failingStop && (
        <FailDialog
          stop={failingStop}
          onClose={() => setFailingStop(null)}
          onSaved={() => {
            setLastDone({ id: failingStop.id, message: `${failingStop.trackingId} marked failed` })
            setFailingStop(null)
          }}
        />
      )}

      <UndoSnackbar
        message={lastDone?.message ?? null}
        onUndo={() => lastDone && reopen(lastDone.id)}
        onClose={() => setLastDone(null)}
      />
    </Box>
  )
}

export default RouteList
