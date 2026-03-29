import z from 'zod'
import objectIdSchema from '../lib/zod-types/objectIdSchema.js'
import fileSchema from '../lib/zod-types/fileSchema.js'
import { jsonParse } from '../lib/zod-types/jsonParse.js'
import validateImageName from '../lib/zod-types/validateImageName.js'

const CreateJSONSchema = z.object({
  name: z.string('Название категории не указано')
})

export const CreateFormSchema = z.object({
  image: fileSchema('image', 5_000_000),
  imageName: z.string('Название изображения не указано'),
  data: z
    .string('Данные не указаны')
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
    data: z
      .string('Данные не указаны')
      .transform(jsonParse)
      .pipe(UpdateJSONSchema)
  })
  .superRefine(validateImageName)
export type UpdateForm = z.infer<typeof UpdateFormSchema>
