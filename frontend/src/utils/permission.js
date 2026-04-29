export function hasPermission(userRole, requiredRoles) {
  if (!requiredRoles || requiredRoles.length === 0) {
    return true
  }
  return requiredRoles.includes(userRole)
}

export function hasAnyRole(userRole, roles) {
  if (!userRole || !roles || roles.length === 0) {
    return false
  }
  return roles.includes(userRole)
}

export function hasAllRoles(userRole, roles) {
  if (!userRole || !roles || roles.length === 0) {
    return false
  }
  if (roles.length > 1) {
    return false
  }
  return roles.includes(userRole)
}
