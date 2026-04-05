import z from 'zod'
import objectIdSchema from './zod-types/objectIdSchema'
import fileSchema from './zod-types/fileSchema'
import { jsonParse } from './zod-types/jsonParse'
import validateImageName from './zod-types/validateImageName'
import { stringSchema } from './zod-types/stringSchema'

const CreateJSONSchema = z.object({
  name: stringSchema('Введите название категории')
})

export const CreateFormSchema = z.object({
  image: fileSchema('image', 5_000_000),
  imageName: stringSchema('Введите название изображения'),
  data: stringSchema('Данные не указаны')
    .transform(jsonParse)
    .pipe(CreateJSONSchema)
})
export type CreateForm = z.infer<typeof CreateFormSchema>

const UpdateJSONSchema = z.object({
  categoryId: objectIdSchema,
  name: z.string().optional()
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
