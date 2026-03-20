import z from 'zod'
import objectIdSchema from '../lib/zod-types/objectIdSchema.js'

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
