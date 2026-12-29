import { demoAccounts } from './demoAccounts'

export type Role = 'admin' | 'user'

const rolesByEmail: Record<string, Role> = {
  [demoAccounts.admin.email]: 'admin',
  [demoAccounts.driver.email]: 'user',
}

export const homePaths: Record<Role, string> = {
  admin: '/admin',
  user: '/workspace',
}

// returns role of the email, null if not found
export function getRole(email: string): Role | null {
  return rolesByEmail[email] ?? null
}
