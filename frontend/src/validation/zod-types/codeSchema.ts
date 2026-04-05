import { stringSchema } from '@/validation/zod-types/stringSchema'

export const codeSchema = stringSchema('Код не указан').length(
  6,
  'Код неверной длины'
)
