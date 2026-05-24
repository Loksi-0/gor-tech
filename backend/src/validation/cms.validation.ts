import z from 'zod'
import { stringSchema } from '../lib/zod-types/stringSchema.js'
import CmsDto from '../dtos/cmsDto.js'
import Cms from '../models/Cms.js'
import fileSchema from '../lib/zod-types/fileSchema.js'

export const ParamsSchema = z.object({
  content: stringSchema().refine(
    (val) => Object.keys(Cms.schema.obj).includes(val),
    'Указан несуществующий параметр'
  )
})
export type Params = z.infer<typeof ParamsSchema> & {
  content: keyof CmsDto
}

export const ChangeContentSchema = z.object({
  value: stringSchema('Значение не указано или должно быть строкой')
})
export type ChangeContent = z.infer<typeof ChangeContentSchema>

export const ImageFormSchema = z.object({
  image: fileSchema('image', 10_000_000),
  imageName: stringSchema('Название изображения не указано')
})
export type ImageForm = z.infer<typeof ImageFormSchema>
