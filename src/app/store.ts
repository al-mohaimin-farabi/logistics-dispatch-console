import { configureStore } from '@reduxjs/toolkit'
import authReducer from '../features/auth/authSlice'
import shipmentsReducer, { selectAllShipments } from '../features/shipments/shipmentsSlice'
import { saveShipments } from '../features/shipments/shipmentsStorage'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    shipments: shipmentsReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

// runs after every change in the store
store.subscribe(() => {
  saveShipments(selectAllShipments(store.getState()))
})
