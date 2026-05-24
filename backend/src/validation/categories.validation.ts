import z from 'zod'
import objectIdSchema from '../lib/zod-types/objectIdSchema.js'
import fileSchema from '../lib/zod-types/fileSchema.js'
import { jsonParse } from '../lib/zod-types/jsonParse.js'
import validateImageName from '../lib/zod-types/validateImageName.js'
import { stringSchema } from '../lib/zod-types/stringSchema.js'

const CreateJSONSchema = z.object({
  name: stringSchema('Название категории не указано')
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
  categoryId: objectIdSchema,
  name: stringSchema().optional()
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
