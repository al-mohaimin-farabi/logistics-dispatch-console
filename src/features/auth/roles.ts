import { demoAccounts } from './demoAccounts'

export type Role = 'admin' | 'user'

export const homePaths = {
  admin: '/admin',
  user: '/workspace',
}

// returns role of the email, null if not found
export function getRole(email: string): Role | null {
  if (email === demoAccounts.admin.email) {
    return 'admin'
  }
  if (email === demoAccounts.driver.email) {
    return 'user'
  }
  return null
}
