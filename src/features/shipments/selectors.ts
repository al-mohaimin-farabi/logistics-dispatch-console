import { createSelector } from '@reduxjs/toolkit'
import type { RootState } from '../../app/store'
import { selectAllShipments } from './shipmentsSlice'

const selectFilters = (state: RootState) => state.filters

// shipments that match the search box and the three filters
export const selectFilteredShipments = createSelector(
  [selectAllShipments, selectFilters],
  (shipments, filters) => {
    const search = filters.search.trim().toLowerCase()

    return shipments.filter((shipment) => {
      const matchesSearch =
        shipment.trackingId.toLowerCase().includes(search) ||
        shipment.recipientName.toLowerCase().includes(search)
      const matchesStatus = filters.status === 'All' || shipment.status === filters.status
      const matchesPriority = filters.priority === 'All' || shipment.priority === filters.priority
      const matchesCity = filters.city === 'All' || shipment.city === filters.city

      return matchesSearch && matchesStatus && matchesPriority && matchesCity
    })
  },
)

// every city once, a to z, for the city filter
export const selectCities = createSelector([selectAllShipments], (shipments) => {
  const cities = shipments.map((shipment) => shipment.city)
  return [...new Set(cities)].sort()
})
