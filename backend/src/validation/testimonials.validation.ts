import z from 'zod'
import { stringSchema } from '../lib/zod-types/stringSchema.js'

export const CreateSchema = z.object({
  name: stringSchema('Имя не указано'),
  content: stringSchema('Отзыв не указан'),
  rating: z
    .number('Рейтинг не указан')
    .int('Только целые числа')
    .gte(1, 'Минимальный рейтинг - 1')
    .lte(5, 'Максимальный рейтинг - 5')
})
export type Create = z.infer<typeof CreateSchema>
