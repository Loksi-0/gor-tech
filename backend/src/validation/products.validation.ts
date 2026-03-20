import z from 'zod'
import objectIdSchema from '../lib/zod-types/objectIdSchema.js'

export const CreateSchema = z.object({
  name: z.string('Название товара не указано'),
  category: objectIdSchema,
  value: z.number('Базовая стоимость не указана'),
  specs: z.array(
    z.object({
      name: z.string('Навзание характеристики не указано'),
      value: z.string('Значение характеристики не указано')
    })
  ),
  amount: z.number('Количество техники не указано')
})
export type Create = z.infer<typeof CreateSchema>

export const UpdateSchema = z.object({
  productId: objectIdSchema,
  updates: z.object(
    {
      name: z.string().optional(),
      category: objectIdSchema.optional(),
      value: z.number().optional(),
      specs: z
        .array(
          z.object({
            name: z.string('Навзание характеристики не указано'),
            value: z.string('Значение характеристики не указано')
          })
        )
        .optional(),
      amount: z.number().optional()
    },
    'Поля для обновления не указаны'
  )
})
export type Update = z.infer<typeof UpdateSchema>

export const DeleteSchema = z.object({
  productId: objectIdSchema
})
export type Detele = z.infer<typeof DeleteSchema>
