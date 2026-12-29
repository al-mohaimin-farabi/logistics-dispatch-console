import {
  DndContext,
  DragOverlay,
  KeyboardSensor,
  MouseSensor,
  TouchSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core'
import { Grid, Stack } from '@mui/material'
import { useState } from 'react'
import { useAppDispatch, useAppSelector } from '../../app/hooks'
import { demoAccounts } from '../auth/demoAccounts'
import { matchesSearch, selectDriverQueue, selectPool } from '../shipments/selectors'
import { PriorityChip } from '../shipments/ShipmentChips'
import { statusChanged } from '../shipments/shipmentsSlice'
import { priorities, type Shipment, type ShipmentPriority } from '../shipments/types'
import BoardCard, { BoardCardContent } from './BoardCard'
import BoardColumn from './BoardColumn'
import FilterSelect from './FilterSelect'
import SearchField from './SearchField'

// unassigned parcels on the left, the driver queue on the right
function DispatchBoard() {
  const dispatch = useAppDispatch()
  const pool = useAppSelector(selectPool)
  const queue = useAppSelector(selectDriverQueue)
  const [dragged, setDragged] = useState<Shipment | null>(null)
  const [search, setSearch] = useState('')
  const [priority, setPriority] = useState('All')

  // true when the card passes the board search and priority
  function isShown(shipment: Shipment) {
    const matchesPriority = priority === 'All' || shipment.priority === priority
    return matchesSearch(shipment, search) && matchesPriority
  }
  const shownPool = pool.filter(isShown)
  const shownQueue = queue.filter(isShown)

  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 5 } }),
    // a short press starts a drag on phones, so swiping still scrolls
    useSensor(TouchSensor, { activationConstraint: { delay: 200, tolerance: 5 } }),
    useSensor(KeyboardSensor),
  )

  // gives a parcel to the driver
  function assign(shipment: Shipment) {
    dispatch(statusChanged({ id: shipment.id, status: 'Out for Delivery' }))
  }

  // takes a parcel back from the driver
  function unassign(shipment: Shipment) {
    dispatch(statusChanged({ id: shipment.id, status: 'Unassigned' }))
  }

  // assigns or returns the parcel, depending on where it was dropped
  function handleDragEnd({ over }: DragEndEvent) {
    setDragged(null)
    if (!dragged) {
      return
    }
    if (over?.id === 'queue' && dragged.status === 'Unassigned') {
      assign(dragged)
    }
    if (over?.id === 'pool' && dragged.status === 'Out for Delivery') {
      unassign(dragged)
    }
  }

  return (
    <DndContext
      sensors={sensors}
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
            emptyText="Every shipment has a driver"
          >
            {shownPool.map((shipment) => (
              <BoardCard key={shipment.id} shipment={shipment} onMove={() => assign(shipment)} />
            ))}
          </BoardColumn>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <BoardColumn
            id="queue"
            title={`Active Driver Queue (${demoAccounts.driver.email})`}
            shown={shownQueue.length}
            total={queue.length}
            emptyText="Drag a shipment here to assign it"
          >
            {shownQueue.map((shipment) => (
              <BoardCard key={shipment.id} shipment={shipment} onMove={() => unassign(shipment)} />
            ))}
          </BoardColumn>
        </Grid>
      </Grid>

      {/* the copy that follows the mouse, so the lists do not clip it */}
      <DragOverlay>{dragged && <BoardCardContent shipment={dragged} />}</DragOverlay>
    </DndContext>
  )
}

export default DispatchBoard
