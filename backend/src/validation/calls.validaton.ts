import z from 'zod'
import objectIdSchema from '../lib/zod-types/objectIdSchema.js'
import { stringSchema } from '../lib/zod-types/stringSchema.js'

export const CreateSchema = z.object({
  phone: stringSchema('Телефон не указан')
})
export type Create = z.infer<typeof CreateSchema>

export const SetIsDoneSchema = z.object({
  id: objectIdSchema,
  isDone: z.boolean('Значение не указано')
})
export type SetIsDone = z.infer<typeof SetIsDoneSchema>
