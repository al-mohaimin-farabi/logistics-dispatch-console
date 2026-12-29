import { demoAccounts } from './demoAccounts'

export type Role = 'admin' | 'user'

export const homePaths = {
  admin: '/admin',
  user: '/workspace',
}

// widest the page gets on big screens, the admin table needs about 1550px
export const pageWidths = {
  admin: 1600,
  user: 1200,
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
