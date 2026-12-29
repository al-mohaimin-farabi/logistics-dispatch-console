import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { saveToStorage } from '../../lib/storage'

const storageKey = 'dispatch-settings'

type Settings = { showRowHint: boolean }

// reads saved settings, the tip is on if nothing is saved
function loadSettings(): Settings {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) ?? '{}')
    return { showRowHint: saved.showRowHint ?? true }
  } catch {
    return { showRowHint: true }
  }
}

// saves settings in the browser
export function saveSettings(settings: Settings) {
  saveToStorage(storageKey, settings)
}

// keeps the choices from the account menu
const settingsSlice = createSlice({
  name: 'settings',
  initialState: loadSettings,
  reducers: {
    rowHintChanged(state, action: PayloadAction<boolean>) {
      state.showRowHint = action.payload
    },
  },
})

export const { rowHintChanged } = settingsSlice.actions
export default settingsSlice.reducer
