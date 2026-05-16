import z from 'zod'
import objectIdSchema from '../lib/zod-types/objectIdSchema.js'
import { stringSchema } from '../lib/zod-types/stringSchema.js'

export const UpdateSchema = z.object({
  type: z.literal(['individual', 'legal']).optional(),
  name: stringSchema().optional(),
  phone: stringSchema().optional(),
  inn: stringSchema().optional()
})
export type Update = z.infer<typeof UpdateSchema>

export const UpdateRoleSchema = z.object({
  userId: objectIdSchema,
  newRole: z.literal(['user', 'manager'], 'Доступные роли: user и manager')
})
export type UpdateRole = z.infer<typeof UpdateRoleSchema>
