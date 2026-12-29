import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { ShipmentPriority, ShipmentStatus } from './types'

export type Filters = {
  search: string
  status: ShipmentStatus | 'All'
  priority: ShipmentPriority | 'All'
  city: string
}

const initialState: Filters = { search: '', status: 'All', priority: 'All', city: 'All' }

// keeps what is typed or picked above the table
const filtersSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    filtersChanged(state, action: PayloadAction<Partial<Filters>>) {
      return { ...state, ...action.payload }
    },
    filtersCleared() {
      return initialState
    },
  },
})

export const { filtersChanged, filtersCleared } = filtersSlice.actions
export default filtersSlice.reducer
