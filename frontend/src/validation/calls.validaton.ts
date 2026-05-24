import z from 'zod'
import objectIdSchema from './zod-types/objectIdSchema'
import { phoneSchema } from './zod-types/phoneSchema'

export const CreateSchema = z.object({
  phone: phoneSchema
})
export type Create = z.infer<typeof CreateSchema>

export const SetIsDoneSchema = z.object({
  id: objectIdSchema(),
  isDone: z.boolean('Значение не указано')
})
export type SetIsDone = z.infer<typeof SetIsDoneSchema>
