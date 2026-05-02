import z from 'zod'

const timestampSchema = z
  .number()
  .int()
  .min(Date.now() - 86_400_000, 'Дата слишком старая')
  .max(2147483647000, 'Дата из будущего')

export default timestampSchema
