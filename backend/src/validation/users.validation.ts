import z from 'zod'
import objectIdSchema from '../lib/zod-types/objectIdSchema.js'

export const UpdateSchema = z.object({
  type: z.literal(['individual', 'legal']),
  name: z.string(),
  phone: z.string(),
  inn: z.string().optional()
})
export type Update = z.infer<typeof UpdateSchema>

export const UpdateRoleSchema = z.object({
  userId: objectIdSchema,
  newRole: z.literal(['user', 'manager'], 'Доступные роли: user и manager')
})
export type UpdateRole = z.infer<typeof UpdateRoleSchema>

export const DeleteSchema = z.object({
  userId: objectIdSchema
})
export type Delete = z.infer<typeof DeleteSchema>
