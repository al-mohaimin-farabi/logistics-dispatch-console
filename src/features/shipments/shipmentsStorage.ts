import type { Shipment } from './types'

const storageKey = 'dispatch-shipments'

// reads saved shipments, empty list if nothing is saved or data is broken
export function loadSavedShipments(): Shipment[] {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) ?? '[]')
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

// saves shipments in the browser
export function saveShipments(shipments: Shipment[]) {
  localStorage.setItem(storageKey, JSON.stringify(shipments))
}
