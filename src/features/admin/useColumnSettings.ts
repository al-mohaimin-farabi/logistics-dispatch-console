import { useEffect, useState } from 'react'
import { saveToStorage } from '../../lib/storage'
import { columns, type ColumnId } from './columns'

const storageKey = 'dispatch-columns'

type ColumnSettings = {
  order: ColumnId[]
  widths: Record<ColumnId, number>
}

// order and widths as they are first shown
function getDefaultSettings(): ColumnSettings {
  const order = Object.keys(columns) as ColumnId[]
  const widths = {} as Record<ColumnId, number>
  order.forEach((id) => {
    widths[id] = columns[id].width
  })
  return { order, widths }
}

// true when nothing was moved or resized
function isSameAsDefault(settings: ColumnSettings) {
  return JSON.stringify(settings) === JSON.stringify(getDefaultSettings())
}

// reads saved settings, default ones if nothing usable is saved
function loadSettings(): ColumnSettings {
  const defaults = getDefaultSettings()
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) ?? 'null')
    const hasEveryColumn = defaults.order.every((id) => saved?.order.includes(id))
    return hasEveryColumn && saved.order.length === defaults.order.length ? saved : defaults
  } catch {
    return defaults
  }
}

// column order and widths, remembered in the browser
export function useColumnSettings() {
  const [settings, setSettings] = useState(loadSettings)

  // localStorage is outside React, so it is updated in an effect
  useEffect(() => {
    // only real changes are saved, so new default widths can reach everyone else
    if (isSameAsDefault(settings)) {
      localStorage.removeItem(storageKey)
    } else {
      saveToStorage(storageKey, settings)
    }
  }, [settings])

  // puts the dragged column where the other column is
  function moveColumn(moved: ColumnId, target: ColumnId) {
    setSettings((current) => {
      const order = current.order.filter((id) => id !== moved)
      order.splice(current.order.indexOf(target), 0, moved)
      return { ...current, order }
    })
  }

  // saves the new width of one column
  function resizeColumn(id: ColumnId, width: number) {
    setSettings((current) => ({ ...current, widths: { ...current.widths, [id]: width } }))
  }

  // back to the first order and widths
  function resetColumns() {
    setSettings(getDefaultSettings())
  }

  const isChanged = !isSameAsDefault(settings)

  return { ...settings, isChanged, moveColumn, resizeColumn, resetColumns }
}
