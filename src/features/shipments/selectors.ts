import { createSelector } from '@reduxjs/toolkit'
import type { RootState } from '../../app/store'
import { driverId } from './driver'
import { selectAllShipments } from './shipmentsSlice'
import type { Shipment } from './types'

const selectFilters = (state: RootState) => state.filters

// cash of all these shipments together
function sumCod(shipments: Shipment[]) {
  return shipments.reduce((total, shipment) => total + shipment.codAmount, 0)
}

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

// cash of the shipments waiting for a driver
export const selectPoolCod = createSelector([selectPool], (shipments) => sumCod(shipments))

// shipments the driver has, in route order
export const selectDriverQueue = createSelector([selectAllShipments], (shipments) =>
  shipments
    .filter((shipment) => shipment.assignedDriverId === driverId)
    .sort((first, second) => first.routeOrder - second.routeOrder),
)

// the three numbers on top of the driver page
export const selectDriverSummary = createSelector([selectDriverQueue], (stops) => {
  const delivered = stops.filter((stop) => stop.status === 'Delivered')
  // cash is left only on stops that are still to be done
  const waiting = stops.filter((stop) => stop.status === 'Out for Delivery')

  return {
    assigned: stops.length,
    completed: delivered.length,
    cashToCollect: sumCod(waiting),
  }
})

// how many shipments have each status, for the status buttons
export const selectStatusCounts = createSelector([selectAllShipments], (shipments) => {
  const counts = {
    All: shipments.length,
    Unassigned: 0,
    'Out for Delivery': 0,
    Delivered: 0,
    Failed: 0,
  }
  shipments.forEach((shipment) => {
    counts[shipment.status] += 1
  })
  return counts
})

// the numbers on top of the admin page
export const selectFleetSummary = createSelector([selectAllShipments], (shipments) => {
  const out = shipments.filter((shipment) => shipment.status === 'Out for Delivery')
  const delivered = shipments.filter((shipment) => shipment.status === 'Delivered')

  return {
    total: shipments.length,
    unassigned: shipments.filter((shipment) => shipment.status === 'Unassigned').length,
    out: out.length,
    express: out.filter((shipment) => shipment.priority === 'Express').length,
    fragile: out.filter((shipment) => shipment.priority === 'Fragile').length,
    delivered: delivered.length,
    failed: shipments.filter((shipment) => shipment.status === 'Failed').length,
    toCollect: sumCod(out),
    collected: sumCod(delivered),
  }
})

// every city once, a to z, for the city filter
export const selectCities = createSelector([selectAllShipments], (shipments) => {
  const cities = shipments.map((shipment) => shipment.city)
  return [...new Set(cities)].sort()
})
