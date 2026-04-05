import z from 'zod'
import objectIdSchema from './zod-types/objectIdSchema'
import fileSchema from './zod-types/fileSchema'
import { jsonParse } from './zod-types/jsonParse'
import validateImageName from './zod-types/validateImageName'
import { stringSchema } from './zod-types/stringSchema'

const CreateJSONSchema = z.object({
  name: stringSchema('Введите название товара'),
  category: objectIdSchema,
  value: z.number('Базовая стоимость не указана'),
  specs: z.array(
    z.object({
      name: stringSchema('Навзание характеристики не указано'),
      value: stringSchema('Значение характеристики не указано')
    })
  ),
  amount: z.number('Количество техники не указано')
})

export const CreateFormSchema = z.object({
  image: fileSchema('image', 5_000_000),
  imageName: stringSchema('Введите название изображения'),
  data: z
    .string('Данные не указаны')
    .transform(jsonParse)
    .pipe(CreateJSONSchema)
})
export type CreateForm = z.infer<typeof CreateFormSchema>

const UpdateJSONSchema = z.object({
  productId: objectIdSchema,
  updates: z
    .object({
      name: z.string().optional(),
      category: objectIdSchema.optional(),
      value: z.number().optional(),
      specs: z
        .array(
          z.object({
            name: stringSchema('Навзание характеристики не указано'),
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
    image: fileSchema('image', 5_000_000).optional(),
    imageName: z.string().optional(),
    data: stringSchema('Данные не указаны')
      .transform(jsonParse)
      .pipe(UpdateJSONSchema)
  })
  .superRefine(validateImageName)
export type UpdateForm = z.infer<typeof UpdateFormSchema>
