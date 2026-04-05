import z from 'zod'
import objectIdSchema from './zod-types/objectIdSchema'
import timestampSchema from './zod-types/timestampSchema'
import fileSchema from './zod-types/fileSchema'
import { stringSchema } from './zod-types/stringSchema'

export const CreateSchema = z.object({
  address: stringSchema('Введите адрес'),
  workDate: timestampSchema,
  workingTime: z
    .number('Число не указано')
    .int('Только целые числа')
    .positive('Часы работы могут быть только положительными'),
  urgently: z.boolean(),
  comment: z.string().optional(),
  location: z.tuple([z.number(), z.number()]),
  products: z.array(
    z.object({
      id: objectIdSchema,
      amount: z
        .number('Количество техники не указано')
        .int('Только целые числа')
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
    address: z.string().optional(),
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
  fileName: stringSchema('Введите название файла')
})
export type SetDocument = z.infer<typeof SetDocumentSchema>
