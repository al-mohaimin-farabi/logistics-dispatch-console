import {
  closestCenter,
  defaultKeyboardCoordinateGetter,
  DndContext,
  DragOverlay,
  KeyboardSensor,
  MouseSensor,
  rectIntersection,
  TouchSensor,
  useSensor,
  useSensors,
  type CollisionDetection,
  type DragEndEvent,
  type KeyboardCoordinateGetter,
  type UniqueIdentifier,
} from '@dnd-kit/core'
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import LocalShippingIcon from '@mui/icons-material/LocalShippingOutlined'
import TaskAltIcon from '@mui/icons-material/TaskAlt'
import { Grid, Stack } from '@mui/material'
import { useState } from 'react'
import { useAppDispatch, useAppSelector } from '../../app/hooks'
import UndoSnackbar from '../../components/UndoSnackbar'
import { demoAccounts } from '../auth/demoAccounts'
import {
  matchesSearch,
  selectDriverQueue,
  selectDriverSummary,
  selectPool,
  selectPoolCod,
} from '../shipments/selectors'
import { PriorityChip } from '../shipments/ShipmentChips'
import { routeReordered, statusChanged } from '../shipments/shipmentsSlice'
import {
  priorities,
  type Shipment,
  type ShipmentPriority,
  type ShipmentStatus,
} from '../shipments/types'
import PoolCard, { BoardCardContent, QueueCard } from './BoardCard'
import BoardColumn from './BoardColumn'
import FilterSelect from './FilterSelect'
import SearchField from './SearchField'

type LastMove = { id: number; previousStatus: ShipmentStatus; message: string }

// unassigned parcels on the left, the driver queue on the right
function DispatchBoard() {
  const dispatch = useAppDispatch()
  const pool = useAppSelector(selectPool)
  const queue = useAppSelector(selectDriverQueue)
  const poolCod = useAppSelector(selectPoolCod)
  const { cashToCollect } = useAppSelector(selectDriverSummary)
  const [dragged, setDragged] = useState<Shipment | null>(null)
  const [search, setSearch] = useState('')
  const [priority, setPriority] = useState('All')
  const [lastMove, setLastMove] = useState<LastMove | null>(null)

  // true when the card passes the board search and priority
  function isShown(shipment: Shipment) {
    const matchesPriority = priority === 'All' || shipment.priority === priority
    return matchesSearch(shipment, search) && matchesPriority
  }
  const shownPool = pool.filter(isShown)
  const shownQueue = queue.filter(isShown)

  // true when the dragged card comes from the driver queue
  function isStop(id: UniqueIdentifier) {
    return queue.some((shipment) => shipment.id === id)
  }

  // arrow keys: queue cards jump from stop to stop, pool cards move in small steps
  const moveByKeyboard: KeyboardCoordinateGetter = (event, args) => {
    const getter = isStop(args.active)
      ? sortableKeyboardCoordinates
      : defaultKeyboardCoordinateGetter
    return getter(event, args)
  }

  // while reordering the nearest card wins, like on the driver page
  const findDropTarget: CollisionDetection = (args) => {
    if (!isStop(args.active.id)) {
      return rectIntersection(args)
    }
    // the queue column behind the cards must not compete with them
    const droppableContainers = args.droppableContainers.filter((item) => item.id !== 'queue')
    return closestCenter({ ...args, droppableContainers })
  }

  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 5 } }),
    // a short press starts a drag on phones, so swiping still scrolls
    useSensor(TouchSensor, { activationConstraint: { delay: 200, tolerance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: moveByKeyboard }),
  )

  // gives a parcel to the driver
  function assign(shipment: Shipment) {
    dispatch(statusChanged({ id: shipment.id, status: 'Out for Delivery' }))
    const message = `${shipment.trackingId} assigned to the driver`
    setLastMove({ id: shipment.id, previousStatus: shipment.status, message })
  }

  // takes a parcel back from the driver
  function unassign(shipment: Shipment) {
    dispatch(statusChanged({ id: shipment.id, status: 'Unassigned' }))
    const message = `${shipment.trackingId} returned to the pool`
    setLastMove({ id: shipment.id, previousStatus: shipment.status, message })
  }

  // takes back the last move on the board
  function undoMove() {
    if (lastMove) {
      dispatch(statusChanged({ id: lastMove.id, status: lastMove.previousStatus }))
      setLastMove(null)
    }
  }

  // assigns, returns or reorders, depending on where the card was dropped
  function handleDragEnd({ over }: DragEndEvent) {
    setDragged(null)
    if (!dragged || !over) {
      return
    }
    const queueIds = queue.map((shipment) => shipment.id)
    // the drop can land on the queue itself or on one of its cards
    const overPosition = queueIds.indexOf(Number(over.id))

    if (dragged.status === 'Unassigned') {
      if (over.id === 'queue' || overPosition !== -1) {
        assign(dragged)
      }
    } else if (over.id === 'pool') {
      if (dragged.status === 'Out for Delivery') {
        unassign(dragged)
      }
    } else if (overPosition !== -1 && over.id !== dragged.id) {
      moveStop(queueIds.indexOf(dragged.id), overPosition)
    }
  }

  // saves the driver's route with one stop moved, used by dragging and the arrows
  function moveStop(from: number, to: number) {
    const ids = queue.map((shipment) => shipment.id)
    dispatch(routeReordered(arrayMove(ids, from, to)))
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={findDropTarget}
      onDragStart={({ active }) =>
        setDragged([...pool, ...queue].find((shipment) => shipment.id === active.id) ?? null)
      }
      onDragEnd={handleDragEnd}
      onDragCancel={() => setDragged(null)}
    >
      <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap', mb: 1.5 }}>
        <SearchField label="Search the board" value={search} onChange={setSearch} />
        <FilterSelect
          label="Board priority"
          value={priority}
          options={priorities}
          renderOption={(option) => <PriorityChip priority={option as ShipmentPriority} />}
          onChange={setPriority}
        />
      </Stack>

      <Grid container spacing={1.5}>
        <Grid size={{ xs: 12, md: 6 }}>
          <BoardColumn
            id="pool"
            title="Unassigned Shipments Pool"
            shown={shownPool.length}
            total={pool.length}
            cod={poolCod}
            emptyIcon={<TaskAltIcon />}
            emptyTitle="All assigned"
            emptyText="Every shipment has a driver."
          >
            {shownPool.map((shipment) => (
              <PoolCard key={shipment.id} shipment={shipment} onMove={() => assign(shipment)} />
            ))}
          </BoardColumn>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <BoardColumn
            id="queue"
            title={`Active Driver Queue (${demoAccounts.driver.email})`}
            shown={shownQueue.length}
            total={queue.length}
            cod={cashToCollect}
            emptyIcon={<LocalShippingIcon />}
            emptyTitle="No stops assigned"
            emptyText="Drag a shipment here, or press its arrow, to give it to the driver."
          >
            <SortableContext
              items={shownQueue.map((shipment) => shipment.id)}
              strategy={verticalListSortingStrategy}
            >
              {shownQueue.map((shipment, index) => {
                const place = queue.indexOf(shipment)
                // the neighbour on screen, a search can hide the ones in between
                const above = shownQueue[index - 1]
                const below = shownQueue[index + 1]

                return (
                  <QueueCard
                    key={shipment.id}
                    shipment={shipment}
                    position={place + 1}
                    onMove={() => unassign(shipment)}
                    onMoveUp={above && (() => moveStop(place, queue.indexOf(above)))}
                    onMoveDown={below && (() => moveStop(place, queue.indexOf(below)))}
                  />
                )
              })}
            </SortableContext>
          </BoardColumn>
        </Grid>
      </Grid>

      {/* the copy that follows the mouse, so the lists do not clip it */}
      <DragOverlay>{dragged && <BoardCardContent shipment={dragged} />}</DragOverlay>

      <UndoSnackbar
        message={lastMove?.message ?? null}
        onUndo={undoMove}
        onClose={() => setLastMove(null)}
      />
    </DndContext>
  )
}

export default DispatchBoard
