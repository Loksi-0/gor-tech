import z from 'zod'
import objectIdSchema from '../lib/zod-types/objectIdSchema.js'

export const CreateSchema = z.object({
  name: z.string('Название категории не указано')
})
export type Create = z.infer<typeof CreateSchema>

export const UpdateSchema = z.object({
  categoryId: objectIdSchema,
  newName: z.string('Новое название не указано')
})
export type Update = z.infer<typeof UpdateSchema>

export const DeleteSchema = z.object({
  categoryId: objectIdSchema
})
export type Delete = z.infer<typeof DeleteSchema>
