import { createEntityAdapter, createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from '../../app/store'
import { driverId } from './driver'
import { seedShipments } from './seedShipments'
import { loadSavedShipments } from './shipmentsStorage'
import type { Shipment, ShipmentPriority, ShipmentStatus } from './types'

type LoadStatus = 'idle' | 'loading' | 'done' | 'failed'

const shipmentsAdapter = createEntityAdapter<Shipment>()

// starts with the saved shipments, if there are any
function getStartState() {
  const saved = loadSavedShipments()
  const loadStatus = (saved.length > 0 ? 'done' : 'idle') as LoadStatus
  return shipmentsAdapter.setAll(shipmentsAdapter.getInitialState({ loadStatus }), saved)
}

// keeps the shipments and their loading status
const shipmentsSlice = createSlice({
  name: 'shipments',
  initialState: getStartState,
  reducers: {
    priorityChanged(state, action: PayloadAction<{ id: number; priority: ShipmentPriority }>) {
      const shipment = state.entities[action.payload.id]
      shipment.priority = action.payload.priority
    },
    statusChanged(state, action: PayloadAction<{ id: number; status: ShipmentStatus }>) {
      const { id, status } = action.payload
      const shipment = state.entities[id]

      if (status === 'Unassigned') {
        // back to the pool, so no driver and no place in the route
        shipment.assignedDriverId = null
        shipment.routeOrder = 0
      } else if (!shipment.assignedDriverId) {
        // other status needs a driver, so it goes to the end of the route
        const orders = Object.values(state.entities).map((item) => item.routeOrder)
        shipment.assignedDriverId = driverId
        shipment.routeOrder = Math.max(...orders) + 1
      }

      // old failure note does not belong to a new status
      if (status !== 'Failed') {
        shipment.driverNote = ''
      }
      shipment.status = status
    },
    stopFailed(state, action: PayloadAction<{ id: number; note: string }>) {
      const shipment = state.entities[action.payload.id]
      shipment.status = 'Failed'
      shipment.driverNote = action.payload.note
    },
    // the ids come in the new order of the driver's route
    routeReordered(state, action: PayloadAction<number[]>) {
      action.payload.forEach((id, index) => {
        state.entities[id].routeOrder = index + 1
      })
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(seedShipments.pending, (state) => {
        state.loadStatus = 'loading'
      })
      .addCase(seedShipments.fulfilled, (state, action) => {
        shipmentsAdapter.setAll(state, action.payload)
        state.loadStatus = 'done'
      })
      .addCase(seedShipments.rejected, (state) => {
        state.loadStatus = 'failed'
      })
  },
})

export const { priorityChanged, statusChanged, stopFailed, routeReordered } = shipmentsSlice.actions

// returns all shipments as a list
export const { selectAll: selectAllShipments } = shipmentsAdapter.getSelectors(
  (state: RootState) => state.shipments,
)

export default shipmentsSlice.reducer
