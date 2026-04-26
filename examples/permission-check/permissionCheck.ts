export type Role = "owner" | "admin" | "support" | "viewer"

const permissionsByRole: Record<Role, string[]> = {
  owner: ["users:write", "servers:write", "tickets:write", "billing:write"],
  admin: ["users:write", "servers:read", "tickets:write"],
  support: ["users:read", "tickets:write"],
  viewer: ["users:read", "tickets:read"],
}

export function can(role: Role, permission: string): boolean {
  return permissionsByRole[role].includes(permission)
}
