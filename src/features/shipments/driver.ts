import { demoAccounts } from '../auth/demoAccounts'

// user id of the demo driver, comes from .env.local
export const driverId: string = import.meta.env.VITE_DRIVER_UID ?? ''

// who has the parcel, there is only the one demo driver
export function getDriverName(assignedDriverId: string | null) {
  return assignedDriverId ? demoAccounts.driver.email : 'Not assigned'
}
