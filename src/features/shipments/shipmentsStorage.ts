import { saveToStorage } from '../../lib/storage'
import type { Shipment } from './types'

// v2 added product pictures, so older saved shipments are loaded fresh
const storageKey = 'dispatch-shipments-v2'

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
  saveToStorage(storageKey, shipments)
}
