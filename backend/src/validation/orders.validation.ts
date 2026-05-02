import z from 'zod'
import objectIdSchema from '../lib/zod-types/objectIdSchema.js'
import timestampSchema from '../lib/zod-types/timestampSchema.js'
import fileSchema from '../lib/zod-types/fileSchema.js'
import { stringSchema } from '../lib/zod-types/stringSchema.js'

export const CreateSchema = z.object({
  address: stringSchema('Адрес не указан'),
  workDate: timestampSchema,
  workingTime: z
    .number('Число не указано')
    .int('Только положительные числа')
    .positive('Часы работы могут быть только положительными'),
  urgently: z.boolean(),
  comment: z.string().optional(),
  location: z.object(
    {
      lat: z
        .number()
        .min(-90, 'Неверный формат координат')
        .max(90, 'Неверный формат координат'),
      lng: z
        .number()
        .min(-180, 'Неверный формат координат')
        .max(180, 'Неверный формат координат')
    },
    'Укажите локацию работ'
  ),
  products: z.array(
    z.object({
      id: objectIdSchema,
      amount: z
        .number('Количество техники не указано')
        .int('Только положительные числа')
        .positive('Количество техники может быть только положительным')
    })
  )
})
export type Create = z.infer<typeof CreateSchema>

export const ConfirmSchema = z.object({
  orderId: objectIdSchema
})
export type Confirm = z.infer<typeof ConfirmSchema>

export const CancelSchema = z.object({
  orderId: objectIdSchema
})
export type Cancel = z.infer<typeof CancelSchema>

export const ChangeSchema = z.object({
  orderId: objectIdSchema,
  updates: z.object({
    address: stringSchema().optional(),
    workDate: timestampSchema.optional()
  })
})
export type Change = z.infer<typeof ChangeSchema>

export const ChangeStatusSchema = z.object({
  orderId: objectIdSchema,
  status: z.literal([
    'new',
    'confirmed',
    'waiting-for-payment',
    'paid',
    'working',
    'finished',
    'canceled'
  ])
})
export type ChangeStatus = z.infer<typeof ChangeStatusSchema>

export const ChangeManagerSchema = z.object({
  managerId: objectIdSchema,
  orderId: objectIdSchema
})
export type ChangeManager = z.infer<typeof ChangeManagerSchema>

export const SetDocumentSchema = z.object({
  orderId: objectIdSchema,
  file: fileSchema('pdf', 20_000_000),
  fileName: stringSchema('Название файла не указано')
})
export type SetDocument = z.infer<typeof SetDocumentSchema>
