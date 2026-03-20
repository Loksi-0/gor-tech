import z from 'zod'

export const CreateSchema = z.object({
  name: z.string('Имя не указано'),
  content: z.string('Отзыв не указан'),
  rating: z
    .number('Рейтинг не указан')
    .int('Только целые числа')
    .gte(1, 'Минимальный рейтинг - 1')
    .lte(5, 'Максимальный рейтинг - 5')
})
export type Create = z.infer<typeof CreateSchema>
