// saves in the browser, the app keeps working if the browser refuses
export function saveToStorage(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch (error) {
    console.warn('storage: could not save', { key, error })
  }
}
