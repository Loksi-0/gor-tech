import * as z from 'zod'

const objectIdSchema = z.string().refine((val) => val.length >= 24, {
  message: 'Невалидный формат ObjectId'
})

export default objectIdSchema
