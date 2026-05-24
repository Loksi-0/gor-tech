import z from 'zod'
import objectIdSchema from './zod-types/objectIdSchema'
import fileSchema from './zod-types/fileSchema'
import validateImageName from './zod-types/validateImageName'
import { stringSchema } from './zod-types/stringSchema'

const CreateJSONSchema = z.object({
  name: stringSchema('Введите название товара'),
  category: objectIdSchema('Выберите категорию'),
  value: z.number('Базовая стоимость не указана'),
  specs: z.array(
    z.object({
      name: stringSchema('Навзание характеристики не указано'),
      value: stringSchema('Значение характеристики не указано')
    }),
    'Заполните характеристики'
  ),
  amount: z.number('Количество техники не указано')
})

export const CreateFormSchema = z.object({
  imageInput: z.object(
    {
      image: fileSchema('image', 5_000_000),
      imageName: stringSchema('Введите название изображения')
    },
    'Загрузите картинку'
  ),
  data: CreateJSONSchema
})
export type CreateForm = z.infer<typeof CreateFormSchema>

const UpdateJSONSchema = z.object({
  productId: objectIdSchema(),
  updates: z
    .object({
      name: z.string().optional(),
      category: objectIdSchema().optional(),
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
    imageInput: z
      .object({
        image: fileSchema('image', 5_000_000),
        imageName: stringSchema('Введите название изображения')
      })
      .optional(),
    data: UpdateJSONSchema
  })
  .superRefine(validateImageName)
export type UpdateForm = z.infer<typeof UpdateFormSchema>
