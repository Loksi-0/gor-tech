import z from 'zod'
import objectIdSchema from '../lib/zod-types/objectIdSchema.js'

export const CreateSchema = z.object({
  phone: z.string('Телефон не указан')
})
export type Create = z.infer<typeof CreateSchema>

export const SetIsDoneSchema = z.object({
  id: objectIdSchema,
  isDone: z.boolean('Значение не указано')
})
export type SetIsDone = z.infer<typeof SetIsDoneSchema>
