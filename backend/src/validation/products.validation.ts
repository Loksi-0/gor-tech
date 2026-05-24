import z from 'zod'
import objectIdSchema from '../lib/zod-types/objectIdSchema.js'
import fileSchema from '../lib/zod-types/fileSchema.js'
import { jsonParse } from '../lib/zod-types/jsonParse.js'
import validateImageName from '../lib/zod-types/validateImageName.js'
import { stringSchema } from '../lib/zod-types/stringSchema.js'

export const QuerySchema = z.object({
  category: stringSchema()
    .regex(/[a-z0-9\-_]+$/)
    .optional(),
  select: stringSchema()
    .transform((val) => val.replace(' ', '').split(','))
    .optional()
})
export type Query = z.infer<typeof QuerySchema>

const CreateJSONSchema = z.object({
  name: stringSchema('Название товара не указано'),
  category: objectIdSchema,
  value: z.number('Базовая стоимость не указана'),
  specs: z.array(
    z.object({
      name: stringSchema('Название характеристики не указано'),
      value: stringSchema('Значение характеристики не указано')
    })
  ),
  amount: z.number('Количество техники не указано')
})

export const CreateFormSchema = z.object({
  image: fileSchema('image', 10_000_000),
  imageName: stringSchema('Название изображения не указано'),
  data: stringSchema('Данные не указаны')
    .transform(jsonParse)
    .pipe(CreateJSONSchema)
})
export type CreateForm = z.infer<typeof CreateFormSchema>

const UpdateJSONSchema = z.object({
  productId: objectIdSchema,
  updates: z
    .object({
      name: stringSchema().optional(),
      category: objectIdSchema.optional(),
      value: z.number().optional(),
      specs: z
        .array(
          z.object({
            name: stringSchema('Название характеристики не указано'),
            value: stringSchema('Значение характеристики не указано')
          })
        )
        .optional(),
      amount: z.number().optional()
    })
    .optional()
})

export const UpdateFormSchema = z
  .object({
    image: fileSchema('image', 10_000_000).optional(),
    imageName: stringSchema().optional(),
    data: stringSchema('Данные не указаны')
      .transform(jsonParse)
      .pipe(UpdateJSONSchema)
  })
  .superRefine(validateImageName)
export type UpdateForm = z.infer<typeof UpdateFormSchema>
