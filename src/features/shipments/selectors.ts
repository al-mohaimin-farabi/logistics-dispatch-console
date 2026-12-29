import { createSelector } from '@reduxjs/toolkit'
import type { RootState } from '../../app/store'
import { driverId } from './driver'
import { selectAllShipments } from './shipmentsSlice'
import type { Shipment } from './types'

const selectFilters = (state: RootState) => state.filters

// true when the text is in the tracking ID or the recipient name
export function matchesSearch(shipment: Shipment, search: string) {
  const text = search.trim().toLowerCase()
  return (
    shipment.trackingId.toLowerCase().includes(text) ||
    shipment.recipientName.toLowerCase().includes(text)
  )
}

// shipments that match the search box and the three filters
export const selectFilteredShipments = createSelector(
  [selectAllShipments, selectFilters],
  (shipments, filters) =>
    shipments.filter((shipment) => {
      const matchesStatus = filters.status === 'All' || shipment.status === filters.status
      const matchesPriority = filters.priority === 'All' || shipment.priority === filters.priority
      const matchesCity = filters.city === 'All' || shipment.city === filters.city

      return (
        matchesSearch(shipment, filters.search) && matchesStatus && matchesPriority && matchesCity
      )
    }),
)

// shipments waiting for a driver
export const selectPool = createSelector([selectAllShipments], (shipments) =>
  shipments.filter((shipment) => shipment.status === 'Unassigned'),
)

// shipments the driver has, in route order
export const selectDriverQueue = createSelector([selectAllShipments], (shipments) =>
  shipments
    .filter((shipment) => shipment.assignedDriverId === driverId)
    .sort((first, second) => first.routeOrder - second.routeOrder),
)

// every city once, a to z, for the city filter
export const selectCities = createSelector([selectAllShipments], (shipments) => {
  const cities = shipments.map((shipment) => shipment.city)
  return [...new Set(cities)].sort()
})
