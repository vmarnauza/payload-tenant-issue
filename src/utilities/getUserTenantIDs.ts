import type { Tenant, User } from '../payload-types'
import { extractID } from './extractID'

/**
 * Returns array of all tenant IDs assigned to a user
 *
 * @param user - User object with tenants field
 * @param role - Optional role to filter by
 */
export const getUserTenantIDs = (
  user: null | User,
  role?: NonNullable<User['partners']>[number]['roles'][number],
): Tenant['id'][] => {
  if (!user) {
    return []
  }

  return (
    user?.partners?.reduce<Tenant['id'][]>((acc, { roles, partner }) => {
      if (role && !roles.includes(role)) {
        return acc
      }

      if (partner) {
        acc.push(extractID(partner))
      }

      return acc
    }, []) || []
  )
}
