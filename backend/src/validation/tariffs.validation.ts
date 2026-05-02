import z from 'zod'
import objectIdSchema from '../lib/zod-types/objectIdSchema.js'

export const GetByLocationSchema = z.object({
  lat: z.coerce
    .number()
    .min(-90, 'Неверный формат координат')
    .max(90, 'Неверный формат координат'),
  lng: z.coerce
    .number()
    .min(-180, 'Неверный формат координат')
    .max(180, 'Неверный формат координат')
})

export const UpdateSchema = z.object({
  tariffId: objectIdSchema,
  updates: z.object(
    {
      coefficient: z.number().optional(),
      deliveryValue: z.number().optional(),
      urgentValue: z.number().optional()
    },
    'Поля для обновления не указаны'
  )
})
export type Update = z.infer<typeof UpdateSchema>
