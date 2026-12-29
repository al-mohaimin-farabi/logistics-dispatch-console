import { createEntityAdapter, createSlice } from '@reduxjs/toolkit'
import type { RootState } from '../../app/store'
import { seedShipments } from './seedShipments'
import { loadSavedShipments } from './shipmentsStorage'
import type { Shipment } from './types'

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
  reducers: {},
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

// returns all shipments as a list
export const { selectAll: selectAllShipments } = shipmentsAdapter.getSelectors(
  (state: RootState) => state.shipments,
)

export default shipmentsSlice.reducer
