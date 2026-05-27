import z from 'zod'
import { stringSchema } from '../lib/zod-types/stringSchema.js'
import CmsDto from '../dtos/cmsDto.js'
import Cms from '../models/Cms.js'
import fileSchema from '../lib/zod-types/fileSchema.js'
import validateImageName from '../lib/zod-types/validateImageName.js'
import { jsonParse } from '../lib/zod-types/jsonParse.js'

export const ParamsSchema = z.object({
  content: stringSchema().refine(
    (val) => Object.keys(Cms.schema.obj).includes(val),
    'Указан несуществующий параметр'
  )
})
export type Params = z.infer<typeof ParamsSchema> & {
  content: keyof CmsDto
}

const UpdateJSONSchema = z.object({
  cities: z.array(z.string()).optional(),
  phone: stringSchema().optional(),
  email: z.email().optional(),
  advantages: z.array(z.string()).optional()
})

export const UpdateSchema = z
  .object({
    image: fileSchema('image', 10_000_000).optional(),
    imageName: stringSchema().optional(),
    data: stringSchema('Данные не указаны')
      .transform(jsonParse)
      .pipe(UpdateJSONSchema)
      .optional()
  })
  .superRefine(validateImageName)
export type Update = z.infer<typeof UpdateSchema>
