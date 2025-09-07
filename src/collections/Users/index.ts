import type { CollectionConfig } from 'payload'
import { tenantsArrayField } from '@payloadcms/plugin-multi-tenant/fields'
import { createAccess } from './access/create'
import { updateAndDeleteAccess } from './access/updateAndDelete'
import { readAccess } from './access/read'
import { isSuperAdminOrTenantAdminFieldLevel } from '@/access/isSuperAdminOrTenantAdmin'

const defaultTenantArrayField = tenantsArrayField({
  tenantsArrayFieldName: 'partners',
  tenantsArrayTenantFieldName: 'partner',
  tenantsCollectionSlug: 'tenants',
  arrayFieldAccess: {},
  tenantFieldAccess: {},
  rowFields: [
    {
      name: 'roles',
      type: 'select',
      defaultValue: ['viewer'],
      hasMany: true,
      options: [
        {
          label: 'Admin',
          value: 'admin',
        },
        {
          label: 'Viewer',
          value: 'viewer',
        },
      ],
      required: true,
    },
  ],
})

export const Users: CollectionConfig = {
  slug: 'users',
  admin: {
    useAsTitle: 'email',
    hideAPIURL: process.env.NODE_ENV === 'production',
  },
  access: {
    create: createAccess,
    delete: updateAndDeleteAccess,
    read: readAccess,
    update: updateAndDeleteAccess,
  },
  auth: true,
  fields: [
    {
      name: 'roles',
      type: 'select',
      saveToJWT: true,
      defaultValue: ['user'],
      hasMany: true,
      access: {
        create: isSuperAdminOrTenantAdminFieldLevel,
        update: () => true,
      },
      options: [
        {
          label: 'Super Admin',
          value: 'super-admin',
        },
        {
          label: 'User',
          value: 'user',
        },
      ],
    },
    {
      ...defaultTenantArrayField,
      admin: {
        ...(defaultTenantArrayField?.admin || {}),
        position: 'sidebar',
      },
    },
  ],
}
