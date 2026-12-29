export type Role = 'admin' | 'user'

const rolesByEmail: Record<string, Role> = {
  'admin@dispatch.demo': 'admin',
  'driver@dispatch.demo': 'user',
}

export function getRole(email: string): Role | null {
  return rolesByEmail[email] ?? null
}
