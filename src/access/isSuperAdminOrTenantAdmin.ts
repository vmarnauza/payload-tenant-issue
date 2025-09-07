import { getUserTenantIDs } from '@/utilities/getUserTenantIDs'
import { isSuperAdmin } from './isSuperAdmin'
import { Access, FieldAccess } from 'payload'
import { User } from '@/payload-types'

export const superAdminOrTenantAdminAccess: Access = ({ req }) => {
  if (!req.user) {
    return false
  }

  if (isSuperAdmin(req.user)) {
    return true
  }

  return {
    tenant: {
      in: getUserTenantIDs(req.user, 'admin'),
    },
  }
}

export const isSuperAdminOrTenantAdminFieldLevel: FieldAccess<User> = ({ req: { user } }) => {
  if (!user) {
    return false
  }

  if (isSuperAdmin(user)) {
    return true
  }

  return false
}
